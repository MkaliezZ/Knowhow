"""Verify R743 against live course data, the two workbooks and the R742 review index."""
from collections import Counter, defaultdict
import csv
from hashlib import sha256
import json
import re
import unittest
from zipfile import ZipFile

from r811_archive import historical_edge
from export_core_practice import TYPES, figure_svg, listening_scripts, safe
from export_grade_practice import curriculum_entries
from grade_nine_routes import CONTENT, CORE, SOURCES
from test_r735_workbook import ROOT, page, read, table

HERE = ROOT / 'handoff/R743'
PACK = HERE / 'Knowhow-R743-handoff.zip'
GRADES = HERE / 'Knowhow-R743-grades-1-9.zip'
PREVIOUS = HERE.parent / 'R742/Knowhow-R742-handoff.zip'
BASELINE = 'e1911f81367823ecf9dff9c9189713b88b4f019b'
# Sorted source URL and SHA-256 pairs, independent of page order and group assignments.
ORIGINALS = '055fd69a90af61ab6a38586c085c4701caea4ddb60fdeb86db683b2ccae29ac4'
YEARS = (3, 4, 5, 7, 8)
SEQUENCES = {'M0603': 39, 'M0740': 24, 'M0746': 1, 'M0753': 145, 'M0972': 123}
UNNUMBERED = SEQUENCES.keys() | {'M0076', 'M0325'}


def cells(values):
    return ['' if v is None else str(safe(v)) for v in values]


def digest(stream):
    h = sha256()
    for chunk in iter(lambda: stream.read(1 << 20), b''):
        h.update(chunk)
    return h.hexdigest()


class DirectWorkbook(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.state = read(HERE / 'state.json')
        cls.tasks = read(HERE / 'tasks.json')
        cls.edges = read(HERE / 'links.json')
        cls.new = read(HERE / 'topics.json')
        cls.entries = curriculum_entries()
        # The new routes can no longer identify the former two-step groups.
        with ZipFile(PREVIOUS) as z:
            old = page(z, 'teacher/全年级复习.html')['rows']
            cls.old_keys = {r['key'] for r in old}
            cls.previous = {}
            for prefix, subject in [('M', '数学'), ('E', '英语')]:
                group = [r for r in old if r['subject'] == subject and len(r['route']) == 2]
                cls.previous.update((f'{prefix}{i:04d}', r) for i, r in enumerate(group, 1))
            del old
        with ZipFile(PACK) as z:
            cls.teacher = page(z, 'index.html')
            cls.student = page(z, 'student/练习.html')
            cls.review = page(z, 'teacher/全年级复习.html')['rows']
            cls.catalog = table(z, 'teacher/教材与课标.csv')
            cls.paths = table(z, 'teacher/关联练习.csv')
            cls.scores = table(z, 'teacher/跨科追问与解析.csv')
        cls.by_key = {r['key']: r for r in cls.review}
        cls.cards = {r['id']: r for r in cls.teacher['rows']}
        cls.solutions = cls.teacher['solutions']
        wanted = {s['bankId'] for s in cls.solutions.values()}
        owners = {c['topic'] for c in cls.cards.values()}
        new_keys = {r['topic']['id'] for r in cls.new}
        targets = {p['key'] for r in cls.review for p in (r, r['same'], *r['route'])}
        # Keep full records only for the new lessons and the questions actually exported.
        cls.topics, cls.books, cls.items, cls.bank, cls.created = {}, {}, {}, {}, {}
        cls.links, cls.directed = defaultdict(set), {}
        for path in [CONTENT / 'curriculum.json', *sorted((CONTENT / 'subjects').glob('*.json'))]:
            data = read(path)
            for t in data['topics']:
                key = t['id']
                if key in targets:
                    cls.topics[key] = t['subject'], t.get('grade'), t['title']
                if key in owners:
                    cls.books[key] = t['editions']
                if key in new_keys:
                    cls.created[key] = t
            for q in data['questions']:
                if q.get('preview') or q['topic'] not in targets:
                    continue
                cls.items[q['id']] = q['topic'], bool(q.get('transfer')), bool(q.get('textbook_only'))
                if q['id'] in wanted:
                    cls.bank[q['id']] = q
            for edge in data['links']:
                edge = historical_edge(edge)
                a, b = edge['prerequisite'], edge['unlocks']
                if (a in cls.by_key or b in cls.by_key) and edge['reason'].strip():
                    cls.links[frozenset((a, b))].add(edge['reason'])
                    if a in owners or b in owners:
                        cls.directed[a, b] = edge
            del data
        cls.sections = defaultdict(set)
        for filename, source in SOURCES.values():
            for clause in read(CONTENT / f'standards/{filename}.json')[source]:
                keys = set(clause['topics'])
                for qid in clause['questions']:
                    if qid in cls.items and cls.items[qid][0] in keys:
                        cls.sections[qid].add(clause['section'])

    def test_sources_and_printed_pages(self):
        files = {}
        with ZipFile(PACK) as z:
            for path, name, n in [('sources', '原件索引', 1101), ('standards', '课标原件', 60)]:
                data = z.read(f'teacher/{name}.json')
                self.assertEqual(data, (HERE / (path + '.json')).read_bytes())
                sources = json.loads(data)
                self.assertEqual(len(sources), n)
                self.assertCountEqual([c for e in sources.values() for c in e['codes']], self.cards.keys())
                for url, entry in sources.items():
                    base = url.partition('#')[0]
                    self.assertRegex(entry['sha256'], r'^[a-f0-9]{64}$')
                    self.assertEqual(files.setdefault(base, entry['sha256']), entry['sha256'])
                    if 'pdf' in entry:
                        self.assertEqual(url, f"{base}#page={entry['pdf']}")
                    for code in entry['codes']:
                        c = self.cards[code]
                        if path == 'standards':
                            self.assertEqual((url, entry['book']), (c['url'], c['subject'] + '课标'))
                            self.assertEqual(entry['printed'], self.entries[c['subject'], c['section']][1])
                            self.assertEqual(entry['pdf'], entry['printed'] + 3)
                            continue
                        self.assertEqual((url, entry['book'], entry['printed']),
                                         (c['reference'], c['edition'] + ' · ' + c['volume'], c['page']))
                        if 'image' in entry:
                            self.assertIn(f"/image/{entry['image']}.jpg", url)
                            label = f"国家平台第 {entry['image']} 图"
                        elif 'pdf' in entry:
                            label = f"PDF 文件第 {entry['pdf']} 页"
                        else:
                            self.assertEqual((code, c['page']), ('E0181', 75))
                            label = '教材书影'
                        self.assertEqual(c['evidence'], label)
                        self.assertEqual(c['page'] is None, code in UNNUMBERED)
                        self.assertEqual(entry.get('sequence'), SEQUENCES.get(code))
                        self.assertEqual(entry.get('end'), 27 if code == 'E0149' else None)
                        if code in UNNUMBERED:
                            self.assertEqual(c['locator'], label)
                            if code in SEQUENCES:
                                seq = SEQUENCES[code]
                                self.assertRegex(c['location'], rf'^(章首页序 {seq}（|书中第{seq}页.*推定)')
                            else:
                                self.assertEqual(entry['pdf'], 3)
                                self.assertTrue(c['location'].startswith('编者寄语'))
                        else:
                            self.assertNotIn('locator', c)
                            match = re.search(r'第\s*(\d+)(?:[–—、-](\d+))?\s*页', c['location'])
                            self.assertIsNotNone(match, code)
                            self.assertEqual(int(match[1]), c['page'])
                            if code == 'E0149':
                                self.assertEqual((c['page'], int(match[2])), (26, 27))
        self.assertEqual((len(files), len(set(files.values()))), (831, 829))
        self.assertEqual(sha256(json.dumps(sorted(files.items())).encode()).hexdigest(), ORIGINALS)

    def test_cohorts_and_page_selection(self):
        self.assertEqual(Counter((k[0], r['grade']) for k, r in self.previous.items()),
                         {(p, y): n for p, values in [('M', (117, 204, 113, 214, 391)), ('E', (21, 19, 27, 46, 76))]
                          for y, n in zip(YEARS, values, strict=True)})
        self.assertEqual(self.previous.keys(), {f'{p}{i:04d}' for p, n in [('M', 1039), ('E', 189)]
                                                for i in range(1, n+1)})
        new = {f'N{i:04d}': ('数学' if i <= 5 else '英语', YEARS[(i-1) % 5]) for i in range(1, 11)}
        self.assertCountEqual([r['code'] for r in self.new], new.keys())
        for record in self.new:
            code, key = record['code'], record['topic']['id']
            self.assertEqual(self.created[key], record['topic'])
            self.assertEqual(self.topics[key][:2], new[code])
            card = self.cards[code]
            self.assertEqual((card['topic'], card['section']), (key, record['section']))
            self.assertEqual(card['reference'], self.cards[record['source']]['reference'])
            self.assertEqual((card['activity'], card['rubric']), (record['activity'], record['rubric']))
            self.assertEqual([self.bank[q] for q in self.by_key[key]['ids']], record['questions'])
            for edge in record['links']:
                self.assertEqual(edge, self.directed[edge['prerequisite'], edge['unlocks']])
        self.assertCountEqual([c['id'] for c in self.teacher['rows']], self.previous.keys() | new.keys())
        self.assertEqual(self.cards.keys(), self.tasks.keys())
        self.assertEqual(len({c['topic'] for c in self.cards.values()}), 1238)
        self.assertEqual(self.by_key.keys() - self.old_keys, {self.cards[k]['topic'] for k in new})
        self.assertEqual(self.old_keys - self.by_key.keys(), set())
        self.assertCountEqual([r[0] for r in self.catalog], self.cards.keys())
        sources = read(HERE / 'sources.json')
        for line in self.catalog:
            code = line[0]
            card = self.cards[code]
            key = card['topic']
            row = self.by_key[key]
            year, subject, ids = row['grade'], row['subject'], row['ids']
            self.assertEqual((card['subject'], card['year'], card['title']), (subject, year, row['title']))
            self.assertEqual((row['code'], self.tasks[code]['topic']), (code, key))
            self.assertIn(year, YEARS)
            if code in self.previous:
                old = self.previous[code]
                for field in ('key', 'grade', 'subject', 'ids', 'section', 'standardUrl', 'book', 'source', 'location'):
                    self.assertEqual(row[field], old[field], (code, field))
            book = self.books[key][card['index']]
            pool = book['diagnostic_questions']
            self.assertEqual(card['token'], ['page', year, *(book[k] for k in
                             ('name', 'volume', 'unit', 'chapter', 'reference', 'location')), sorted(pool)])
            self.assertEqual((card['edition'], card['volume'], card['unit']),
                             (book['name'], book['volume'], book['unit']))
            self.assertEqual((card['reference'], card['location']), (row['source'], row['location']))
            self.assertEqual((book['reference'], book['location']), (row['source'], row['location']))
            self.assertEqual(book.get('grade', year), year)
            self.assertCountEqual(ids, pool)
            self.assertEqual([self.solutions[q]['bankId'] for q in card['pair']], ids)
            self.assertEqual([self.items[q][:2] for q in ids], [(key, False), (key, True)])
            section = row['section']
            goal, number, url = self.entries[subject, section]
            self.assertEqual((card['section'], card['outcome'], card['url']), (section, goal, url))
            self.assertFalse(section.startswith('预备级 '))
            for qid in ids:
                self.assertIn(section, self.sections[qid])
            source = sources[book['reference']]
            self.assertEqual(line, cells([code, subject, year, book['name'], book['volume'], book['chapter'],
                                          card['page'], source.get('image'), source.get('pdf'), book['location'],
                                          book['reference'], source['sha256'], key, row['title'], section, goal,
                                          number, url, *ids, card['index']]))

    def test_classroom_materials_and_links(self):
        fields = ('id', 'title', 'subject', 'year', 'edition', 'volume', 'unit', 'page', 'note', 'pair', 'links', 'activity')
        public = [{k: c[k] for k in (*fields, 'locator') if k in c} for c in self.teacher['rows']]
        self.assertEqual(self.student, {'rows': public, 'questions': self.teacher['questions']})
        self.assertEqual(len({t['activity'] for t in self.tasks.values()}), 1238)
        self.assertCountEqual([r[0] for r in self.scores], self.cards.keys())
        self.assertEqual(len(self.edges), 1248)
        added = {}
        for edge in self.edges:
            a, b = edge['prerequisite'], edge['unlocks']
            self.assertEqual(edge, self.directed[a, b])
            self.assertEqual(edge['strength'], 'helpful')
            self.assertGreaterEqual(len(edge['reason'].strip()), 13)
            added[frozenset((a, b))] = edge['reason']
        self.assertEqual(len(added), 1248)
        paths = {(r[0], r[1]): r for r in self.paths}
        self.assertEqual((len(paths), len(self.paths)), (2476, 2476))
        main, review = set(), set()
        for score in self.scores:
            code = score[0]
            card, task = self.cards[code], self.tasks[code]
            row = self.by_key[card['topic']]
            same, cross = row['same'], row['route'][0]
            self.assertEqual([r['key'] for r in row['route']], [task['peer']])
            self.assertEqual((card['activity'], card['rubric']), (task['activity'], task['rubric']))
            self.assertGreaterEqual(len(task['activity'].strip()), 20)
            self.assertGreaterEqual(len(task['rubric'].strip()), 10)
            self.assertEqual(card['note'], card['subject'] + ' × ' + cross['subject'])
            self.assertEqual(score, cells([code, card['title'], cross['subject'], cross['grade'], cross['title'],
                                           cross['reason'], task['activity'], task['rubric']]))
            main.update(card['pair'])
            for label, peer, path, link in zip(('同科', '跨科'), (same, cross), card['paths'], card['links'], strict=True):
                subject, year, title = self.topics[peer['key']]
                reason, pair = peer['reason'], peer['ids']
                self.assertEqual(path, dict(label=label, subject=subject, grade=year, name=title, key=peer['key'],
                                            via='', first=reason, second='', pair=pair))
                self.assertEqual(paths[code, label], cells([code, label, subject, year, peer['key'], title,
                                                            '', reason, '', *pair]))
                self.assertEqual((link['subject'], link['grade'], link['title']), (subject, year, title))
                self.assertEqual([self.solutions[q]['bankId'] for q in link['pair']], pair)
                if code.startswith('N') or label == '跨科':
                    self.assertEqual(added.pop(frozenset((row['key'], peer['key']))), reason)
                review.update(link['pair'])
        self.assertFalse(added)
        self.assertEqual(len(main), 2476)
        self.assertEqual(main | review, self.solutions.keys())
        self.assertEqual(self.state['review'], len(review - main))

    def test_bank_answers_and_media(self):
        self.assertEqual(self.solutions.keys(), self.student['questions'].keys())
        self.assertEqual(len(self.solutions), len(self.bank))
        scripts = listening_scripts(CONTENT)
        with (CONTENT / 'audio/english-listening-notes.csv').open(encoding='utf-8-sig') as f:
            notes = {r['文件']: (r['SHA256'], r['文本']) for r in csv.DictReader(f)}
        with ZipFile(PACK) as z:
            sheets = table(z, 'student/题目.csv')
            keys = table(z, 'teacher/答案解析.csv')
            self.assertCountEqual([r[0] for r in sheets], self.solutions.keys())
            figures, audio_files, recordings = set(), set(), []
            for row, key in zip(sheets, keys, strict=True):
                short, qid = row[:2]
                q = self.bank[qid]
                topic = q['topic']
                _, grade, title = self.topics[topic]
                mode = '迁移' if q.get('transfer') else '基础'
                opts, unit = q.get('options', []), q.get('unit', '')
                caption = q.get('figure', {}).get('caption', '')
                image = audio = transcript = ''
                if q.get('figure'):
                    image = f'figures/{short}.svg'
                    figures.add('student/' + image)
                    self.assertEqual(z.read('student/' + image), figure_svg(q['figure']))
                if name := q.get('audio'):
                    data = (CONTENT / 'audio' / name).read_bytes()
                    digest = sha256(data).hexdigest()
                    audio = f'audio/{digest[:16]}.wav'
                    audio_files.add('student/' + audio)
                    self.assertEqual(z.read('student/' + audio), data)
                    transcript = scripts.get(name) or q['feedback'].partition('录音原文：')[2].strip()
                    if not transcript:
                        expected, transcript = notes[name]
                        self.assertEqual(expected, digest)
                    self.assertTrue(transcript.strip())
                    recordings.append(cells([short, qid, '../student/' + audio, transcript, digest]))
                self.assertEqual(self.student['questions'][short],
                                 dict(prompt=q['prompt'], type=TYPES[q['type']], mode=mode, options=opts,
                                      caption=caption, unit=unit, figure=image, audio=audio))
                self.assertEqual(row, cells([short, qid, topic, grade, TYPES[q['type']], mode,
                                             '是' if q.get('textbook_only') else '否', q['prompt'],
                                             *opts, *([''] * (4-len(opts))), unit, caption, image, audio, '']))
                if q['type'] == 'choice':
                    letter, value = 'ABCD'[q['correct']], opts[q['correct']]
                    parts, answer = [letter, value, '', '', ''], letter + ' · ' + value
                elif q['type'] == 'number':
                    parts = ['', q['value'], unit, q['tolerance'], '']
                    answer = f"{q['value']:g} {unit}".strip()
                else:
                    parts = ['', json.dumps(q['accepted'], ensure_ascii=False), '', '',
                             '是' if q.get('case_sensitive') else '否']
                    answer = ' 或 '.join(q['accepted'])
                self.assertEqual(key, cells([short, qid, topic, title, *parts, q['hint'], q['feedback']]))
                sol = self.solutions[short]
                self.assertEqual(sol['sections'], sorted(self.sections[qid]))
                self.assertEqual((sol['bankId'], sol['answer'], sol['feedback'], sol['transcript']),
                                 (qid, answer, q['feedback'], transcript))
            self.assertEqual(table(z, 'teacher/录音.csv'), recordings)
            self.assertEqual({n for n in z.namelist() if n.startswith('student/')},
                             figures | audio_files | {'student/练习.html', 'student/题目.csv'})
            self.assertEqual((self.state['images'], self.state['recordings']), (len(figures), len(audio_files)))

    def test_archives_and_counts(self):
        self.assertEqual((self.state['revision'], self.state['baseline']), ('R743', BASELINE))
        with PREVIOUS.open('rb') as stream:
            self.assertEqual(digest(stream), read(PREVIOUS.parent / 'state.json')['sha256'])
        for path, field in [(PACK, 'sha256'), (GRADES, 'grades_sha256')]:
            with path.open('rb') as stream:
                self.assertEqual(digest(stream), self.state[field])
            with ZipFile(path) as z:
                self.assertEqual(len(z.namelist()), len(set(z.namelist())))
                if path == GRADES:
                    self.assertIsNone(z.testzip())
                    continue
                self.assertEqual(z.read('teacher/分年级核对.csv'), (HERE / 'grades.csv').read_bytes())
                self.assertEqual(z.read('使用说明.txt'), (HERE / '使用说明.txt').read_bytes())
                expected = json.loads(z.read('sha256.json'))
                self.assertEqual(set(expected), set(z.namelist()) - {'sha256.json'})
                for name, value in expected.items():
                    with z.open(name) as stream:
                        self.assertEqual(digest(stream), value, name)
        for key, value in dict(groups=1238, main=2476, paths=2476, activities=1238, questions=len(self.solutions),
                               pages=len({c['reference'] for c in self.cards.values()}),
                               sections=len({c['section'] for c in self.cards.values()}),
                               by_subject=Counter(r[2] for r in self.scores), grade_topics=9601,
                               direct_routes=9601, via_routes=0).items():
            self.assertEqual(self.state[key], value, key)

    def test_grade_index_and_all_routes(self):
        self.assertEqual((len(self.review), len(self.by_key)), (9601, 9601))
        with ZipFile(GRADES) as z:
            def rows(name):
                for path in z.namelist():
                    if path.endswith('/' + name):
                        yield from table(z, path)
            groups = table(z, 'summary.csv')
            self.assertEqual(len(groups), 18)
            regular = [r[0] for r in rows('student/题目.csv')]
            extra = [r[1] for r in rows('student/分册补充题.csv')]
            self.assertEqual((len(regular), len(extra), len(set(regular + extra))), (23363, 1050, 24413))
            self.assertEqual([sum(int(r[i]) for r in groups) for i in (2, 3, 6)], [9601, len(regular), 82])
            self.assertEqual((len(regular), len(extra), len(regular) + len(extra)),
                             tuple(self.state[k] for k in ('grade_questions', 'grade_supplementary', 'grade_total')))
            self.assertCountEqual(regular, [r[0] for r in rows('teacher/答案.csv')])
            self.assertCountEqual(extra, [r[0] for r in rows('teacher/分册补充答案.csv')])
            regular = set(regular)
            pairs = list(rows('teacher/同页课标.csv'))
            self.assertEqual(Counter(r[4] for r in pairs), {'教材两题同条登记': 9519, '预备级课堂观察': 82})
            self.assertCountEqual([r[0] for r in pairs], self.by_key.keys())
            for r in pairs:
                item = self.by_key[r[0]]
                self.assertEqual((r[2:4], r[5]), (item['ids'], item['section']))
                self.assertEqual(r[4] == '预备级课堂观察', item['subject'] == '英语' and item['grade'] <= 2)
                if r[4] != '预备级课堂观察':
                    self.assertEqual(r[6:8], item['ids'])
                    for qid in item['ids']:
                        self.assertIn(item['section'], self.sections[qid], qid)
            del pairs
            choices = {r[2]: r for r in rows('teacher/选练.csv')}
            guide = {r[0]: r for r in rows('teacher/年级与学段.csv')}
            self.assertEqual(choices.keys(), self.by_key.keys())
            self.assertEqual(guide.keys(), self.by_key.keys())
        with ZipFile(PACK) as z:
            detail = table(z, 'teacher/全年级复习题号.csv')
            summary = table(z, 'teacher/分年级核对.csv')
        counts = defaultdict(Counter)
        guidance = Counter()
        codes = {task['topic']: code for code, task in self.tasks.items()}
        for item, line in zip(self.review, detail, strict=True):
            key, subject, year = item['key'], item['subject'], item['grade']
            same, route = item['same'], item['route']
            self.assertEqual(len(route), 1, key)
            group = counts[year, subject]
            group['total'] += 1
            group['early'] += item['section'].startswith('预备级 ')
            code = codes.get(key, '')
            self.assertEqual(item.get('code', ''), code)
            if code:
                # These are the same-page recommendations, not the selected-pair columns.
                use, advice = guide[key][5:7]
                self.assertTrue(advice.strip(), code)
                self.assertEqual(self.cards[code]['guidance'], dict(use=use, advice=advice), code)
                guidance[use] += 1
            self.assertEqual(self.topics[key], (subject, year, item['title']))
            self.assertTrue(set(item['ids']) <= regular)
            self.assertEqual([self.items[q][:2] for q in item['ids']], [(key, False), (key, True)])
            self.assertEqual([item['location'], item['source'], *item['ids'], item['section'], item['standardUrl']],
                             guide[key][12:18])
            self.assertEqual(item['standardUrl'], self.entries[subject, item['section']][2])
            self.assertEqual(same['key'], choices[key][8])
            self.assertEqual([key] + [p['key'] for p in route], choices[key][9].split(' → '))
            self.assertEqual(route[0]['subject'], choices[key][10])
            self.assertEqual(choices[key][13:17], cells([same['title'], same['reason'],
                             item['title'] + ' → ' + route[0]['title'], route[0]['reason']]))
            expected = [code, subject, year, key, item['title'], item['book'], item['location'], item['source'],
                        item['section'], item['standardUrl'], *item['ids'], '直接']
            for peer in (same, None, route[0]):
                if not peer:
                    expected.extend([''] * 7)
                    continue
                target = peer['key']
                self.assertIn(peer['reason'], self.links[frozenset((key, target))])
                self.assertEqual((peer['subject'], peer['grade'], peer['title']), self.topics[target])
                self.assertIn(peer['subject'], CORE)
                self.assertEqual(peer['subject'] == subject, peer is same)
                self.assertTrue(1 <= peer['grade'] <= year)
                self.assertEqual([self.items[q] for q in peer['ids']], [(target, False, False), (target, True, False)])
                expected.extend([peer['subject'], peer['grade'], target, peer['title'], peer['reason'], *peer['ids']])
            self.assertEqual(line, cells(expected))
        self.assertEqual(guidance, {'同段选练': 1021, '同级选练': 150, '分年级技能': 41, '后段体验': 17,
                                    '五四衔接': 6, '语音参考': 1, '词表参考': 1, '语法参考': 1})
        self.assertEqual(len(summary), 18)
        for row in summary:
            c = counts.pop((int(row[0]), row[1]))
            self.assertEqual(list(map(int, row[2:])), [c['total'], c['total']-c['early'], c['early'],
                                                       c['total'], 0])
        self.assertFalse(counts)


if __name__ == '__main__':
    unittest.main()
