"""Verify R742 classroom pairs, grade exports and review paths without running the builder."""
from collections import Counter, defaultdict
import csv
from hashlib import sha256
import json
import unittest
from zipfile import ZipFile

from archive_placements import before_r742, R742_TOPICS, R742_EDITS
from r811_archive import historical_edge
from export_core_practice import TYPES, figure_svg, listening_scripts, safe
from export_grade_practice import curriculum_entries
from grade_nine_routes import CONTENT, CORE
from test_r735_workbook import ROOT, page, read, table

HERE = ROOT / 'handoff/R742'
PACK = HERE / 'Knowhow-R742-handoff.zip'
GRADES = HERE / 'Knowhow-R742-grades-1-9.zip'
PREVIOUS = HERE.parent / 'R741/Knowhow-R741-handoff.zip'
BASELINE = '0f1efe9f69558b4be7bbf4500498b4b4e6bdd061'


def cells(values):
    return [str(safe(v)) for v in values]


class PrimaryWorkbook(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.state = read(HERE / 'state.json')
        cls.tasks = read(HERE / 'tasks.json')
        cls.edges = read(HERE / 'links.json')
        cls.entries = curriculum_entries()
        # Derive both historical cohorts independently of the new direct links.
        with ZipFile(PREVIOUS) as z:
            old = page(z, 'teacher/全年级复习.html')['rows']
            cls.old_keys = {r['key'] for r in old}
            cls.old_via = {r['key'] for r in old if len(r['route']) == 2}
            cls.previous = {}
            for prefix, subject in [('M', '数学'), ('E', '英语')]:
                group = [r for r in old if r['grade'] in (1, 2) and r['subject'] == subject
                         and (prefix == 'E' or r['key'] in cls.old_via)]
                cls.previous.update((f'{prefix}{i:03d}', r) for i, r in enumerate(group, 1))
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
        cls.topics, cls.books, cls.items, cls.bank = {}, {}, {}, {}
        cls.links, cls.directed = defaultdict(set), {}
        for path in [CONTENT / 'curriculum.json', *sorted((CONTENT / 'subjects').glob('*.json'))]:
            data = read(path)
            for t in data['topics']:
                cls.topics[t['id']] = t['subject'], t.get('grade'), t['title']
                if t['id'] in owners:
                    cls.books[t['id']] = t['editions']
            for q in data['questions']:
                if q.get('preview'):
                    continue
                cls.items[q['id']] = q['topic'], bool(q.get('transfer')), bool(q.get('textbook_only'))
                if q['id'] in wanted:
                    cls.bank[q['id']] = q
            for edge in data['links']:
                edge = historical_edge(edge)
                a, b = edge['prerequisite'], edge['unlocks']
                if edge['reason'].strip():
                    cls.links[frozenset((a, b))].add(edge['reason'])
                    if a in owners or b in owners:
                        cls.directed[a, b] = edge
            del data

    def test_archive_notes_and_new_placements(self):
        with ZipFile(PACK) as z:
            for path, name in (('changes', '教材说明核对'), ('sources', '原件索引'), ('standards', '课标原件')):
                self.assertEqual(z.read(f'teacher/{name}.json'), (HERE / (path + '.json')).read_bytes())
        self.assertEqual(set(R742_EDITS), {'M038', 'M057', 'M061', 'M064', 'E006', 'E024', 'E047'})
        for code, edit in R742_EDITS.items():
            key, i = edit['topic'], edit['index']
            live = self.books[key]
            saved = self.previous[code]
            self.assertEqual((saved['key'], saved['source']), (key, edit['reference']))
            self.assertEqual(edit['before'], {'location': saved['location']})
            self.assertEqual(edit['after'], {'location': live[i]['location']})
            restored = before_r742(key, live)
            self.assertEqual(restored[i], dict(live[i], location=saved['location']))
            for field in ('reference', 'location'):
                broken = live.copy()
                broken[i] = dict(live[i], **{field: 'changed'})
                with self.assertRaises(ValueError):
                    before_r742(key, broken)
        self.assertEqual(len(R742_TOPICS), 5)
        for key in R742_TOPICS:
            pages = self.books[key]
            self.assertEqual(before_r742(key, pages), [])
            with self.assertRaises(ValueError):
                before_r742(key, [dict(pages[0], diagnostic_questions=[])])
            with self.assertRaises(ValueError):
                before_r742(key, pages + pages)

    def test_cohorts_and_page_selection(self):
        self.assertEqual(Counter((k[0], r['grade']) for k, r in self.previous.items()),
                         {('M', 1): 66, ('M', 2): 127, ('E', 1): 17, ('E', 2): 65})
        new = {f'N{i:03d}' for i in range(1, 6)}
        self.assertCountEqual([c['id'] for c in self.teacher['rows']], self.previous.keys() | new)
        self.assertEqual(self.cards.keys(), self.tasks.keys())
        self.assertEqual(len({c['topic'] for c in self.cards.values()}), 280)
        self.assertEqual(Counter(self.cards[k]['year'] for k in new), {1: 2, 2: 3})
        self.assertEqual(self.by_key.keys() - self.old_keys, {self.cards[k]['topic'] for k in new})
        self.assertEqual(self.old_keys - self.by_key.keys(), set())
        self.assertCountEqual([r[0] for r in self.catalog], self.cards.keys())
        moved = set()
        for line in self.catalog:
            code = line[0]
            card = self.cards[code]
            key = card['topic']
            row = self.by_key[key]
            year, subject, ids = row['grade'], row['subject'], row['ids']
            self.assertEqual((card['subject'], card['year'], card['title']), (subject, year, row['title']))
            self.assertEqual((row['code'], self.tasks[code]['topic']), (code, key))
            self.assertEqual(subject, '英语' if code.startswith('E') else '数学')
            self.assertIn(year, (1, 2))
            if code in self.previous:
                old = self.previous[code]
                for field in ('key', 'grade', 'subject', 'ids', 'section', 'standardUrl', 'book', 'source'):
                    self.assertEqual(row[field], old[field], (code, field))
                if row['location'] != old['location']:
                    moved.add(code)
            book = self.books[key][card['index']]
            pool = book['diagnostic_questions']
            self.assertEqual(card['token'], ['page', year, *(book[k] for k in
                             ('name', 'volume', 'unit', 'chapter', 'reference', 'location')), sorted(pool)])
            self.assertEqual((card['edition'], card['volume'], card['unit']),
                             (book['name'], book['volume'], book['unit']))
            self.assertEqual((card['reference'], card['location']), (row['source'], row['location']))
            self.assertEqual((book['reference'], book['location']), (row['source'], row['location']))
            self.assertEqual(book.get('grade', year), year)
            self.assertTrue(set(ids) <= set(pool), code)
            self.assertEqual([self.solutions[q]['bankId'] for q in card['pair']], ids)
            self.assertEqual([self.items[q][:2] for q in ids], [(key, False), (key, True)])
            section = row['section']
            goal, number, url = self.entries[subject, section]
            self.assertEqual((card['section'], card['outcome'], card['url']), (section, goal, url))
            self.assertEqual(section.startswith('预备级 '), subject == '英语')
            for short in card['pair']:
                if subject == '数学':
                    self.assertIn(section, self.solutions[short]['sections'])
            self.assertEqual(line[:7], cells([code, subject, year, book['name'], book['volume'],
                                              book['chapter'], card['page']]))
            self.assertEqual(line[9:11], cells([book['location'], book['reference']]))
            self.assertEqual(line[12:], cells([key, row['title'], section, goal, number, url, *ids, card['index']]))
        self.assertEqual(moved, {'M038', 'M057', 'M061', 'M064', 'E006', 'E024', 'E047'})

    def test_classroom_materials_and_links(self):
        fields = ('id', 'title', 'subject', 'year', 'edition', 'volume', 'unit', 'page', 'note', 'pair', 'links', 'activity')
        public = [{k: c[k] for k in fields} for c in self.teacher['rows']]
        self.assertEqual(self.student, {'rows': public, 'questions': self.teacher['questions']})
        self.assertEqual(len({t['activity'] for t in self.tasks.values()}), 280)
        self.assertCountEqual([r[0] for r in self.scores], self.cards.keys())
        self.assertEqual(len(self.edges), 203)
        added = {}
        for edge in self.edges:
            a, b = edge['prerequisite'], edge['unlocks']
            self.assertEqual(edge, self.directed[a, b])
            self.assertEqual(edge['strength'], 'helpful')
            added[frozenset((a, b))] = edge['reason']
        self.assertEqual(len(added), 203)
        paths = {(r[0], r[1]): r for r in self.paths}
        self.assertEqual((len(paths), len(self.paths)), (560, 560))
        main, review = set(), set()
        for score in self.scores:
            code = score[0]
            card, task = self.cards[code], self.tasks[code]
            row = self.by_key[card['topic']]
            same, cross = row['same'], row['route'][0]
            self.assertEqual([r['key'] for r in row['route']], [task['peer']])
            self.assertEqual((card['activity'], card['rubric']), (task['activity'], task['rubric']))
            self.assertTrue(task['activity'].strip() and task['rubric'].strip())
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
                if code.startswith('N') or (code.startswith('M') and label == '跨科'):
                    self.assertEqual(added.pop(frozenset((row['key'], peer['key']))), reason)
                review.update(link['pair'])
        self.assertFalse(added)
        self.assertEqual(len(main), 560)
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
                self.assertEqual((sol['bankId'], sol['answer'], sol['feedback'], sol['transcript']),
                                 (qid, answer, q['feedback'], transcript))
            self.assertEqual(table(z, 'teacher/录音.csv'), recordings)
            self.assertEqual({n for n in z.namelist() if n.startswith('student/')},
                             figures | audio_files | {'student/练习.html', 'student/题目.csv'})
            self.assertEqual((self.state['images'], self.state['recordings']), (len(figures), len(audio_files)))

    def test_archives_and_counts(self):
        self.assertEqual((self.state['revision'], self.state['baseline']), ('R742', BASELINE))
        self.assertEqual(sha256(PREVIOUS.read_bytes()).hexdigest(), read(PREVIOUS.parent / 'state.json')['sha256'])
        for path, field in [(PACK, 'sha256'), (GRADES, 'grades_sha256')]:
            self.assertEqual(sha256(path.read_bytes()).hexdigest(), self.state[field])
            with ZipFile(path) as z:
                self.assertEqual(len(z.namelist()), len(set(z.namelist())))
                self.assertIsNone(z.testzip())
        with ZipFile(PACK) as z:
            self.assertEqual(z.read('teacher/分年级核对.csv'), (HERE / 'grades.csv').read_bytes())
            self.assertEqual(json.loads(z.read('sha256.json')),
                             {n: sha256(z.read(n)).hexdigest() for n in z.namelist() if n != 'sha256.json'})
        for key, value in dict(groups=280, main=560, paths=560, activities=280, questions=len(self.solutions),
                               pages=len({c['reference'] for c in self.cards.values()}),
                               sections=len({c['section'] for c in self.cards.values()}),
                               by_subject=Counter(r[2] for r in self.scores), grade_topics=9591,
                               direct_routes=8363, via_routes=1228).items():
            self.assertEqual(self.state[key], value, key)

    def test_grade_index_and_all_routes(self):
        self.assertEqual((len(self.review), len(self.by_key)), (9591, 9591))
        changed = {r['key'] for code, r in self.previous.items() if code.startswith('M')}
        self.assertEqual(self.old_via - changed, {r['key'] for r in self.review if len(r['route']) == 2})
        self.assertEqual(Counter(len(r['route']) for r in self.review), {1: 8363, 2: 1228})
        self.assertTrue(all(len(r['route']) == 1 for r in self.review if r['grade'] in (1, 2, 6, 9)))
        with ZipFile(GRADES) as z:
            def rows(name):
                return [r for n in z.namelist() if n.endswith('/' + name) for r in table(z, n)]
            groups = table(z, 'summary.csv')
            self.assertEqual(len(groups), 18)
            regular = [r[0] for r in rows('student/题目.csv')]
            extra = [r[1] for r in rows('student/分册补充题.csv')]
            self.assertEqual((len(regular), len(extra), len(set(regular + extra))), (23343, 1050, 24393))
            self.assertEqual([sum(int(r[i]) for r in groups) for i in (2, 3, 6)], [9591, len(regular), 82])
            self.assertEqual((len(regular), len(extra), len(regular) + len(extra)),
                             tuple(self.state[k] for k in ('grade_questions', 'grade_supplementary', 'grade_total')))
            regular = set(regular)
            pairs = rows('teacher/同页课标.csv')
            self.assertEqual(Counter(r[4] for r in pairs), {'教材两题同条登记': 9509, '预备级课堂观察': 82})
            self.assertCountEqual([r[0] for r in pairs], self.by_key.keys())
            for r in pairs:
                item = self.by_key[r[0]]
                self.assertEqual((r[2:4], r[5]), (item['ids'], item['section']))
                self.assertEqual(r[4] == '预备级课堂观察', item['subject'] == '英语' and item['grade'] <= 2)
            choices = {r[2]: r for r in rows('teacher/选练.csv')}
            guide = {r[0]: r for r in rows('teacher/年级与学段.csv')}
            self.assertEqual(choices.keys(), self.by_key.keys())
            self.assertEqual(guide.keys(), self.by_key.keys())
        with ZipFile(PACK) as z:
            detail = table(z, 'teacher/全年级复习题号.csv')
            summary = table(z, 'teacher/分年级核对.csv')
        counts = defaultdict(Counter)
        codes = {task['topic']: code for code, task in self.tasks.items()}
        for item, line in zip(self.review, detail, strict=True):
            key, subject, year = item['key'], item['subject'], item['grade']
            same, route = item['same'], item['route']
            direct = len(route) == 1
            group = counts[year, subject]
            group['total'] += 1
            group['early'] += item['section'].startswith('预备级 ')
            group['direct'] += direct
            code = codes.get(key, '')
            self.assertEqual(item.get('code', ''), code)
            self.assertEqual(self.topics[key], (subject, year, item['title']))
            self.assertTrue(set(item['ids']) <= regular)
            self.assertEqual([item['location'], item['source'], *item['ids'], item['section'], item['standardUrl']],
                             guide[key][12:18])
            self.assertEqual(item['standardUrl'], self.entries[subject, item['section']][2])
            self.assertEqual(same['key'], choices[key][8])
            self.assertEqual([key] + [p['key'] for p in route], choices[key][9].split(' → '))
            self.assertEqual(route[-1]['subject'], choices[key][10])
            expected = [code, subject, year, key, item['title'], item['book'], item['location'], item['source'],
                        item['section'], item['standardUrl'], *item['ids'], '直接' if direct else '先复习同科']
            for i, peer in enumerate((same, None if direct else route[0], route[-1])):
                if not peer:
                    expected.extend([''] * 7)
                    continue
                target = peer['key']
                start = route[0]['key'] if i == 2 and not direct else key
                self.assertIn(peer['reason'], self.links[frozenset((start, target))])
                self.assertEqual((peer['subject'], peer['grade'], peer['title']), self.topics[target])
                self.assertIn(peer['subject'], CORE)
                self.assertEqual(peer['subject'] == subject, i != 2)
                self.assertTrue(1 <= peer['grade'] <= year)
                self.assertEqual([self.items[q] for q in peer['ids']], [(target, False, False), (target, True, False)])
                expected.extend([peer['subject'], peer['grade'], target, peer['title'], peer['reason'], *peer['ids']])
            self.assertEqual(line, cells(expected))
        self.assertEqual(len(summary), 18)
        for row in summary:
            c = counts.pop((int(row[0]), row[1]))
            self.assertEqual(list(map(int, row[2:])), [c['total'], c['total']-c['early'], c['early'],
                                                       c['direct'], c['total']-c['direct']])
        self.assertFalse(counts)


if __name__ == '__main__':
    unittest.main()
