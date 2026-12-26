"""Cross-check the R740 page workbook, its student files and the R739 carry-over."""
from collections import Counter, defaultdict
import csv
from hashlib import sha256
import io
import json
from pathlib import Path, PurePosixPath
import unittest
from zipfile import ZipFile

from export_core_practice import KEY, SHEET, TYPES, figure_svg, safe
from grade_nine_routes import CORE
from page_reference import has_page, page_numbers


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R740'
CONTENT = ROOT / 'content'
PACK = HERE / 'Knowhow-R740-handoff.zip'


def read(path):
    return json.loads(path.read_bytes())


def cells(values):
    return [str(safe(v)) for v in values]


def table(data):
    return list(csv.reader(io.StringIO(data.decode('utf-8-sig'), newline='')))


def unique_pairs(entries):
    obj = dict(entries)
    if len(obj) != len(entries):
        raise ValueError('Duplicate key in workbook JSON')
    return obj


class PageWorkbook(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.state = read(HERE / 'state.json')
        cls.pages = read(HERE / 'pages.json')
        cls.additions = read(HERE / 'topics.json')
        with ZipFile(PACK) as archive:
            cls.names = archive.namelist()
            cls.files = {name: archive.read(name) for name in cls.names}
        head, tail = (HERE / 'workbook.html.in').read_bytes().split(b'<!--data-->')

        def payload(name):
            data = cls.files[name]
            if not data.startswith(head) or not data.endswith(tail):
                raise ValueError(f'Expected the shared offline template in {name}')
            raw = data[len(head):-len(tail)]
            if b'<' in raw:
                raise ValueError(f'Unescaped HTML in {name}')
            return json.loads(raw, object_pairs_hook=unique_pairs)

        cls.teacher = payload('index.html')
        cls.student = payload('student/练习.html')
        cls.cards = cls.teacher['rows']
        cls.questions, cls.solutions = cls.teacher['questions'], cls.teacher['solutions']
        keys = {k for r in cls.cards for k in (r['topic'], *(p['key'] for p in r['paths']))}
        wanted = {s['bankId'] for s in cls.solutions.values()}
        cls.topics, cls.bank, cls.reasons = {}, {}, defaultdict(set)
        for path in [CONTENT / 'curriculum.json', *sorted((CONTENT / 'subjects').glob('*.json'))]:
            data = read(path)
            cls.topics.update((t['id'], t) for t in data['topics'] if t['id'] in keys)
            cls.bank.update((q['id'], q) for q in data['questions'] if q['id'] in wanted)
            for link in data['links']:
                u, v = link['prerequisite'], link['unlocks']
                if u in keys and v in keys:
                    cls.reasons[frozenset((u, v))].add(link['reason'])
            del data
        cls.sections = defaultdict(set)
        cls.clauses = {}
        for path in sorted((CONTENT / 'standards').glob('*.json')):
            data = read(path)
            if not isinstance(data, dict):
                continue
            for source, entries in data.items():
                if not isinstance(entries, list):
                    continue
                for entry in entries:
                    if not isinstance(entry, dict) or 'topics' not in entry or 'section' not in entry:
                        continue
                    for qid in wanted.intersection(entry.get('questions', [])):
                        if cls.bank[qid]['topic'] in entry['topics']:
                            cls.sections[qid].add(entry['section'])
                            cls.clauses[source, entry['section']] = entry

    def test_manifest_and_teacher_evidence(self):
        self.assertEqual(len(self.names), len(self.files))
        for name in self.names:
            path = PurePosixPath(name)
            self.assertFalse(path.is_absolute() or '..' in path.parts or '\\' in name)
            self.assertEqual(name, str(path))
        self.assertEqual(self.state['sha256'], sha256(PACK.read_bytes()).hexdigest())
        self.assertEqual(self.state['by_subject'], Counter(r['subject'] for r in self.cards))
        for field, expected in (('groups', 26), ('main', 52), ('review', 98), ('questions', 150),
                                ('paths', 52), ('sections', 19), ('images', 1), ('recordings', 0)):
            self.assertEqual(self.state[field], expected, field)
        self.assertEqual(json.loads(self.files['sha256.json'], object_pairs_hook=unique_pairs),
                         {n: sha256(b).hexdigest() for n, b in self.files.items() if n != 'sha256.json'})
        for filename in ('pages.json', 'topics.json', 'remaining.json'):
            self.assertEqual(self.files['teacher/' + filename], (HERE / filename).read_bytes())
        self.assertEqual(self.files['使用说明.txt'], (HERE / '使用说明.txt').read_bytes())

    def test_remaining_placements(self):
        # Keep the R739 IDs. A different volume for the same topic cannot close an old entry.
        old = [(v['subject'], v['edition'], v['volume'], key)
               for v in read(HERE.parent / 'R739/volumes.json') for key in v['missing_practice_topic_ids']]
        self.assertEqual((len(old), len(set(old))), (243, 243))
        resolved = {(r['subject'], r['edition']['name'], r['edition']['volume'], r['topic']) for r in self.pages}
        self.assertEqual(len(resolved), 17)
        self.assertEqual(len(set(old) & resolved), 16)
        separate, = resolved.difference(old)
        self.assertEqual(separate[-1], 'politics.externality-cost-incidence')
        remaining = read(HERE / 'remaining.json')
        self.assertEqual(len(remaining), 227)
        self.assertEqual(len({r['subject'] for r in remaining}), 11)
        self.assertEqual(len({(r['edition'], r['volume']) for r in remaining}), 127)
        self.assertEqual(len({r['topic'] for r in remaining}), 206)
        expected = {f'V{i:03d}': entry for i, entry in enumerate(old, 1) if entry not in resolved}
        self.assertCountEqual([r['id'] for r in remaining], expected.keys())
        imf, = [r for r in remaining if (r['edition'], r['topic']) == (separate[1], separate[-1])]
        self.assertEqual((imf['id'], imf['status']), ('V079', '同名异册待核'))
        self.assertEqual(Counter(r['status'] for r in remaining), {
            '网页未见分页': 88, '正文依据不足': 48, '仅课标对照': 31, '新版样本未覆盖': 20,
            '同版印本待核': 17, '仅出版社目录': 10, '学段不符': 9, '同名异册待核': 1,
            '仅文献索引': 1, '书影页码待核': 1, '仅观测数据': 1,
        })
        for item in remaining:
            self.assertEqual(tuple(item[f] for f in ('subject', 'edition', 'volume', 'topic')), expected[item['id']])
            self.assertTrue(item['reason'].strip())
            self.assertTrue(item['reference'].startswith('https://'))

    def test_student_fields_and_short_ids(self):
        self.assertEqual(set(self.teacher), {'rows', 'questions', 'solutions'})
        fields = ('id', 'subject', 'grade', 'end', 'edition', 'volume', 'printed', 'chapter', 'title', 'pair', 'links')
        public = [{f: row[f] for f in fields} for row in self.cards]
        self.assertEqual(self.student, {'rows': public, 'questions': self.questions})
        self.assertEqual([r['id'] for r in self.cards], [f'P{i:03d}' for i in range(1, 27)])
        expected = [[q['id'] for q in r['questions']] for r in self.additions] + [r['questions'] for r in self.pages]
        self.assertEqual([[self.solutions[s]['bankId'] for s in r['pair']] for r in self.cards], expected)
        used = [short for row in self.cards for view in (row, *row['links']) for short in view['pair']]
        self.assertEqual(len(used), 156)
        self.assertEqual(set(used), set(self.questions))
        self.assertEqual(len(self.questions), 150)
        self.assertEqual(self.questions.keys(), self.solutions.keys())
        self.assertCountEqual([s['bankId'] for s in self.solutions.values()], self.bank.keys())
        self.assertEqual(set(used), {f'S{i:04d}' for i in range(1, len(self.bank) + 1)})
        for row in public:
            for peer in row['links']:
                self.assertEqual(set(peer), {'subject', 'grade', 'title', 'pair'})
        for item in self.questions.values():
            self.assertEqual(set(item), {'prompt', 'options', 'mode', 'type', 'caption', 'unit', 'figure', 'audio'})

    def check_pair(self, key, pair, restricted):
        self.assertEqual(len(pair), 2)
        ids = tuple(self.solutions[short]['bankId'] for short in pair)
        for qid, transfer in zip(ids, (False, True)):
            q = self.bank[qid]
            self.assertFalse(q.get('preview'))
            self.assertEqual(q['topic'], key)
            self.assertIs(q.get('transfer', False), transfer)
            self.assertIs(q.get('textbook_only', False), restricted)
        return ids

    def test_student_questions_teacher_answers_and_assets(self):
        header, *sheets = table(self.files['student/题目.csv'])
        self.assertEqual(header, ['练习号', *SHEET])
        header, *answers = table(self.files['teacher/答案解析.csv'])
        self.assertEqual(header, ['练习号', *KEY])
        self.assertCountEqual([r[0] for r in sheets], self.solutions.keys())
        allowed = {'student/题目.csv', 'student/练习.html'}
        for sheet, key in zip(sheets, answers, strict=True):
            short, qid = sheet[:2]
            with self.subTest(short=short, qid=qid):
                q = self.bank[qid]
                topic = self.topics[q['topic']]
                item, solution = self.questions[short], self.solutions[short]
                self.assertEqual(solution['bankId'], qid)
                self.assertEqual(solution['feedback'], q['feedback'])
                self.assertEqual(solution['sections'], sorted(set(solution['sections'])))
                self.assertLessEqual(set(solution['sections']), self.sections[qid])
                figure, caption, audio = '', '', ''
                if q.get('figure'):
                    figure = f'figures/{short}.svg'
                    caption = q['figure']['caption']
                    allowed.add('student/' + figure)
                    self.assertEqual(self.files['student/' + figure], figure_svg(q['figure']))
                self.assertFalse(q.get('audio'))
                self.assertEqual(solution['transcript'], '')
                mode = '迁移' if q.get('transfer') else '基础'
                options, unit = q.get('options', []), q.get('unit', '')
                self.assertEqual(item, dict(mode=mode, type=TYPES[q['type']], prompt=q['prompt'],
                                            options=options, unit=unit, caption=caption, figure=figure, audio=audio))
                self.assertEqual(sheet, cells([short, qid, q['topic'], topic['grade'], item['type'], mode,
                                               '是' if q.get('textbook_only') else '否', q['prompt'],
                                               *options, *([''] * (4 - len(options))), unit, caption, figure, audio, '']))
                if q['type'] == 'choice':
                    letter, option = 'ABCD'[q['correct']], options[q['correct']]
                    expected, answer = [letter, option, '', '', ''], letter + ' · ' + option
                elif q['type'] == 'number':
                    expected = ['', q['value'], unit, q['tolerance'], '']
                    answer = f"{q['value']:g} {unit}".strip()
                else:
                    self.assertEqual(q['type'], 'text')
                    expected = ['', json.dumps(q['accepted'], ensure_ascii=False), '', '',
                                '是' if q.get('case_sensitive') else '否']
                    answer = ' 或 '.join(q['accepted'])
                self.assertEqual(solution['answer'], answer)
                self.assertEqual(key, cells([short, qid, q['topic'], topic['title'], *expected, q['hint'], q['feedback']]))
        self.assertEqual(table(self.files['teacher/录音.csv']), [['练习号', '题库题号', '录音', '原文', 'SHA-256']])
        self.assertEqual({n for n in self.files if n.startswith('student/')}, allowed)
        self.assertEqual(sum(name.endswith('.svg') for name in allowed), 1)

    def test_lesson_pairs_and_registered_pages(self):
        # Match on the ordered question IDs. One philosophy topic has two distinct books.
        expected = {tuple(r['questions']): r for r in self.pages}
        expected.update((tuple(q['id'] for q in r['questions']), r) for r in self.additions)
        self.assertEqual(len(expected), 26)
        lesson_ids = {qid for pair in expected for qid in pair}
        self.assertEqual(len(lesson_ids), 52)
        self.assertEqual(Counter(row['subject'] for row in self.cards),
                         {'数学': 5, '英语': 4, '体育与健康': 8, '艺术': 1, '信息科技': 2, '思想政治': 6})
        activities = read(HERE / 'activities.json')
        self.assertEqual(activities.keys(), {r['topic']['id'] for r in self.additions})
        catalog = table(self.files['teacher/教材与课标.csv'])[1:]
        for card, line in zip(self.cards, catalog, strict=True):
            with self.subTest(group=card['id']):
                topic = self.topics[card['topic']]
                old = topic['subject'] not in ('数学', '英语')
                pair = self.check_pair(topic['id'], card['pair'], old)
                record = expected.pop(pair)
                if old:
                    self.assertEqual(record['topic'], topic['id'])
                    book, printed = record['edition'], record['printed']
                    evidence = record['book_evidence'] + record.get('standard_status', '')
                    activity = record['classroom_observation'] + record['grade_note']
                else:
                    self.assertEqual(record['topic']['id'], topic['id'])
                    book, = record['topic']['editions']
                    printed = record['originals'][0]['printed']
                    evidence, activity = record['evidence'], activities[topic['id']]
                self.assertIn(book, topic['editions'])
                self.assertEqual(tuple(book['diagnostic_questions']), pair)
                self.assertTrue(has_page(book))
                self.assertEqual(page_numbers(book)[0], str(printed))
                self.assertEqual(card['printed'], str(printed))
                self.assertEqual(card['grade'], topic['grade'])
                self.assertEqual([card['grade'], card['end']], book.get('grade_range', [book.get('grade')] * 2))
                self.assertEqual((card['title'], card['subject']), (topic['title'], topic['subject']))
                self.assertEqual(card['edition'], book['name'])
                for field in ('volume', 'chapter', 'reference', 'location'):
                    self.assertEqual(card[field], book[field])
                self.assertEqual(card['source'], record['standard'])
                self.assertEqual(card['section'], record['section'])
                self.assertTrue(card['activity'].strip() and card['evidence'].strip())
                self.assertEqual((card['activity'], card['evidence']), (activity, evidence))
                clause = self.clauses[card['source'], card['section']]
                self.assertEqual(card['outcome'], record['outcome'])
                self.assertEqual(card['outcome'], clause['outcome'])
                self.assertIn(topic['id'], clause['topics'])
                for short, qid in zip(card['pair'], pair):
                    self.assertEqual(clause['questions'].count(qid), 1)
                    self.assertIn(card['section'], self.solutions[short]['sections'])
                self.assertEqual(line, cells([card['id'], topic['subject'], card['grade'], card['end'],
                                              topic['grade'], book['name'], book['volume'], book['chapter'],
                                              printed, book['location'], book['reference'], topic['id'], topic['title'],
                                              card['source'], card['section'], card['outcome'], evidence, activity,
                                              *card['pair']]))
        self.assertFalse(expected)

    def test_same_and_cross_subject_reviews(self):
        chosen = read(HERE / 'review.json')
        reached = set()
        new = {r['topic']['id']: {e['prerequisite'] for e in r['links']} for r in self.additions}
        with ZipFile(HERE.parent / 'R739/Knowhow-R739-handoff.zip') as archive:
            page = archive.read('index.html').split(b'<script id="data" type="application/json">')[1]
            prior = json.loads(page.split(b'</script>')[0])
        old = {(r['topic'], r['edition'], r['volume']): r for r in prior['rows']}
        prior_rows = {}
        for record in self.pages:
            book = record['previous_edition']
            prior_rows[tuple(record['questions'])] = old[record['topic'], book['name'], book['volume']]
        routes, review_ids = [], set()
        for card in self.cards:
            key = card['topic']
            main = tuple(self.solutions[s]['bankId'] for s in card['pair'])
            self.assertEqual(len(card['links']), 2)
            self.assertEqual(len(card['paths']), 2)
            for i, (peer, path) in enumerate(zip(card['links'], card['paths'], strict=True)):
                with self.subTest(group=card['id'], review=i):
                    target = path['key']
                    topic = self.topics[target]
                    self.assertNotEqual(key, target)
                    self.assertEqual(peer['subject'] == card['subject'], i == 0)
                    self.assertGreaterEqual(peer['grade'], 1)
                    self.assertLessEqual(peer['grade'], card['grade'])
                    for field in ('title', 'subject', 'grade'):
                        self.assertEqual(peer[field], topic[field])
                    self.assertTrue(path['first'].strip())
                    self.assertIn(path['first'], self.reasons[frozenset((target, key))])
                    ids = self.check_pair(target, peer['pair'], False)
                    review_ids.update(ids)
                    if key in new:
                        self.assertIn(target, new[key])
                        self.assertIn(peer['subject'], CORE)
                    else:
                        original = prior_rows[main]
                        self.assertEqual(target, original['paths'][i]['key'])
                        self.assertEqual(ids, tuple(prior['solutions'][s]['bankId'] for s in original['links'][i]['pair']))
                    if target in chosen:
                        self.assertEqual(list(ids), chosen[target])
                        reached.add(target)
                    routes.append(cells([card['id'], ('同科', '跨科')[i], topic['subject'], topic['grade'],
                                         topic['title'], target, path['first'], *peer['pair']]))
        self.assertEqual(reached, chosen.keys())
        self.assertEqual(len(review_ids), 98)
        self.assertEqual(table(self.files['teacher/关联练习.csv'])[1:], routes)


if __name__ == '__main__':
    unittest.main()
