"""Check R736 page evidence, live graph, reading sheets and grade exports."""
from collections import Counter
from hashlib import sha256
import json
import unittest
from zipfile import ZipFile

from archive_placements import before_r735
from export_grade_practice import curriculum_entries
from test_r735_workbook import ROOT, page, read, table

HERE = ROOT / 'handoff/R736'
PACK = HERE / 'Knowhow-R736-handoff.zip'
GRADES = HERE / 'Knowhow-R736-grades-1-9.zip'


class ShanghaiUpperPractice(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = read(HERE / 'lessons.json')
        cls.english = read(HERE / 'english.json')
        cls.edges = read(HERE / 'links.json')
        with ZipFile(PACK) as z:
            cls.teacher = page(z, 'index.html')
            cls.student = page(z, 'student/数学.html')
            cls.routes = table(z, 'teacher/英语关联练习.csv')
        ids = {r['topic'] for r in cls.rows + cls.english}
        ids.update(p['key'] for r in cls.teacher['rows'] for p in r['paths'])
        ids.update(r[4] for r in cls.routes)
        ids.update(e[k] for e in cls.edges for k in ('prerequisite', 'unlocks'))
        cls.topics, cls.bank, cls.links, cls.directed = {}, {}, {}, {}
        content = ROOT / 'content'
        for path in [content / 'curriculum.json', *sorted((content / 'subjects').glob('*.json'))]:
            data = read(path)
            cls.topics.update((r['id'], r) for r in data['topics'] if r['id'] in ids)
            cls.bank.update((q['id'], q) for q in data['questions'] if q['topic'] in ids and not q.get('preview'))
            for e in data['links']:
                a, b = e['prerequisite'], e['unlocks']
                if a in ids and b in ids and e['reason'].strip():
                    cls.directed[a, b] = e
                    cls.links[frozenset((a, b))] = e['reason']
            del data
        cls.entries = curriculum_entries()
        cls.math = {r['section']: r for r in read(content / 'standards/math.json')['moe-math-2025']}

    def test_book_pages_and_pairs(self):
        sources = read(HERE / 'sources.json')
        self.assertEqual(len(sources), 156)
        cards = self.teacher['rows']
        self.assertEqual(len(cards), 147)
        self.assertEqual(len({r['topic'] for r in self.rows}), 144)
        self.assertEqual([r['code'] for r in self.rows if not r['added']], [f'A{i:03}' for i in range(1, 43)])
        self.assertEqual([r['code'] for r in self.rows if r['new']], ['A051', 'A054', 'A145', 'A148', 'A150'])
        self.assertEqual([r['id'] for r in cards if r['page'] == 149], ['A149A', 'A149B'])
        self.assertEqual({r['page'] for r in cards}, set(range(1, 151)) - {56, 80, 111, 143})
        self.assertEqual(Counter(r['grade'] for r in cards), {3: 6, 4: 8, 5: 7, 6: 21, 7: 105})
        seen = set()
        for r, card in zip(self.rows, cards, strict=True):
            code, t, b = r['code'], self.topics[r['topic']], r['edition']
            self.assertEqual(b, t['editions'][r['index']])
            self.assertEqual((card['id'], card['topic'], card['grade']), (code, t['id'], t['grade']))
            self.assertEqual((b['grade'], b['band'], b['volume']), (6, '初中', '六年级上册'))
            self.assertEqual(r['index'] >= len(before_r735(t['id'], t['editions'])), r['added'])
            ref = sources[b['reference']]
            self.assertRegex(ref['sha256'], '^[0-9a-f]{64}$')
            if code == 'A001':
                self.assertIsNone(ref['printed'])
                self.assertEqual(ref['sequence'], 1)
                self.assertIn('无页脚', b['location'])
            else:
                self.assertIn(f"印刷第 {ref['printed']} 页", b['location'])
            self.assertEqual((card['page'], card['image']), (ref['printed'] or ref['sequence'], ref['image']))
            self.assertEqual(ref['image'], card['page'] + 7)
            self.assertTrue(b['reference'].endswith(f"/{ref['image']}.jpg"))
            self.assertIn(f"第 {ref['image']} 图", b['location'])
            s = self.math[r['section']]
            self.assertIn(t['id'], s['topics'])
            self.assertEqual((card['section'], card['url']), (s['section'], self.entries['数学', s['section']][2]))
            self.assertEqual(len(b['diagnostic_questions']), 2)
            for i, qid in enumerate(b['diagnostic_questions']):
                q = self.bank[qid]
                self.assertEqual((q['topic'], bool(q.get('transfer'))), (t['id'], bool(i)))
                self.assertEqual(self.teacher['solutions'][card['pair'][i]]['bankId'], qid)
                self.assertIn(qid, s['questions'])
                if r['added']:
                    self.assertEqual(not q.get('textbook_only'), r['new'])
                seen.add(qid)
        self.assertEqual(len(seen), 294)

    def test_links_and_public_math(self):
        self.assertEqual(len({(e['prerequisite'], e['unlocks']) for e in self.edges}), 118)
        for e in self.edges:
            self.assertEqual(self.directed[e['prerequisite'], e['unlocks']], e)
        self.assertNotIn('solutions', self.student)
        self.assertEqual(self.student['questions'], self.teacher['questions'])
        self.assertEqual(len(self.student['questions']), 696)
        for card, public in zip(self.teacher['rows'], self.student['rows'], strict=True):
            self.assertEqual(set(public), {'id', 'title', 'page', 'unit', 'pair', 'links', 'note'})
            self.assertEqual({k: card[k] for k in public}, public)
            self.assertEqual([p['label'] for p in card['paths']], ['同科', '跨科'])
            for p, peer in zip(card['paths'], public['links'], strict=True):
                self.assertFalse(p['via'])
                self.check_route(card['topic'], 6, p['label'], p['key'], p['first'], p['pair'])
                self.assertEqual([self.teacher['solutions'][short]['bankId'] for short in peer['pair']], p['pair'])

    def check_route(self, origin, grade, label, key, reason, pair):
        self.assertEqual(self.links[frozenset((origin, key))], reason)
        self.assertLessEqual(self.topics[key]['grade'], grade)
        self.assertEqual(self.topics[key]['subject'] == self.topics[origin]['subject'], label == '同科')
        self.assertEqual(len(pair), 2)
        for i, qid in enumerate(pair):
            q = self.bank[qid]
            self.assertFalse(q.get('textbook_only'))
            self.assertEqual((q['topic'], bool(q.get('transfer'))), (key, bool(i)))

    def test_reading_and_evidence(self):
        standards = {s['section']: s for s in read(ROOT/'content/standards/english.json')['en-comp-2025']}
        sources = read(HERE / 'english-sources.json')
        self.assertEqual(len(sources), 30)
        self.assertEqual(Counter(r['grade'] for r in self.english), {8: 2, 9: 30})
        self.assertEqual({r[k] for r in self.english for k in ('reference', 'direct')}, set(sources))
        self.assertEqual(sum(r['reference'] != r['direct'] for r in self.english), 6)
        lookup = {r['id']: r for r in self.english}
        self.assertEqual(len(lookup), 32)
        with ZipFile(PACK) as z:
            teacher = z.read('teacher/英语阅读与评分.md').decode()
            student = z.read('student/英语阅读.md').decode()
            rows = table(z, 'teacher/英语教材与课标.csv')
            self.assertEqual(len(rows), 32)
            self.assertEqual(len(table(z, 'teacher/关联练习.csv')), 294)
            catalog = table(z, 'teacher/教材与课标.csv')
            self.assertEqual(len(catalog), 147)
            self.assertEqual(catalog[0][:3], ['A001', '', '8'])
            self.assertEqual(json.loads(z.read('teacher/英语原件索引.json')), sources)
        seen = set()
        for row in rows:
            r = lookup[row[0]]
            self.assertIn(r['topic'], standards[r['section']]['topics'])
            self.assertEqual(sources[r['reference']]['printed'], r['printed'])
            title = self.topics[r['topic']]
            self.assertLessEqual(title['grade'], r['grade'])
            goal, first, url = self.entries['英语', r['section']]
            self.assertEqual(row[1:10], [str(r['grade']), r['edition'], r['volume'], r['chapter'],
                                         str(r['printed']), r['reference'], str(sources[r['direct']]['printed']),
                                         r['direct'], r['evidence']])
            self.assertEqual(row[10:], [r['topic'], title['title'], str(title['grade']), r['section'], goal,
                                        str(first), url, r['id'] + '-B', r['id'] + '-T'])
            self.assertIn(r['evidence'], teacher)
            self.assertNotIn(r['evidence'], student)
            for field in ['basic', 'transfer']:
                prompt, answer = r[field]
                self.assertIn(prompt, student)
                self.assertIn(prompt, teacher)
                self.assertIn(answer, teacher)
                self.assertNotIn(answer, student)
                seen.add(prompt)
        self.assertEqual(len(seen), 64)
        self.assertEqual(len(self.routes), 64)
        self.assertEqual({(r[0], r[1]) for r in self.routes}, {(k, v) for k in lookup for v in ['同科', '跨科']})
        for code, label, subject, grade, key, name, via, reason, second, *pair in self.routes:
            r = lookup[code]
            t = self.topics[key]
            self.assertEqual((subject, int(grade), name), (t['subject'], t['grade'], t['title']))
            self.assertFalse(via or second)
            self.check_route(r['topic'], r['grade'], label, key, reason, pair)

    def test_archives_and_stage_guidance(self):
        state = read(HERE / 'state.json')
        for path, field in [(PACK, 'sha256'), (GRADES, 'grades_sha256')]:
            self.assertEqual(sha256(path.read_bytes()).hexdigest(), state[field])
        with ZipFile(PACK) as z:
            manifest = json.loads(z.read('sha256.json'))
            self.assertEqual(manifest, {k: sha256(z.read(k)).hexdigest() for k in z.namelist() if k != 'sha256.json'})
        with ZipFile(GRADES) as z:
            def entries(name):
                return [r for fn in z.namelist() if fn.endswith('/'+name) for r in table(z, fn)]
            pairs = entries('teacher/同页课标.csv')
            self.assertEqual(Counter(r[4] for r in pairs), {'教材两题同条登记': 9482, '预备级课堂观察': 82})
            ids = {r[0] for r in entries('student/题目.csv')}
            other = {r[1] for r in entries('student/分册补充题.csv')}
            self.assertEqual((len(ids), len(other), len(ids | other)), (23289, 1050, 24339))
            by_key = {r[0]: r for r in pairs}
            for r in self.rows:
                if r['new']:
                    row = by_key[r['topic']]
                    self.assertEqual(row[2:4], r['edition']['diagnostic_questions'])
                    self.assertEqual(row[5], r['section'])
                    self.assertTrue(set(row[2:4]) <= ids)
            self.assertEqual(len(by_key), 9564)
            guide = entries('teacher/年级与学段.csv')
            self.assertEqual(len(guide), 9564)
            self.assertEqual(sum(r[9] == '分条查阅' for r in guide), 235)
            loop = next(r for r in self.rows if r['code'] == 'A054')
            entry = next(r for r in guide if r[0] == loop['topic'])
            self.assertEqual(entry[5], '五四衔接')
            self.assertIn('六三学制', entry[6])
            self.assertEqual(entry[16], loop['section'])


if __name__ == '__main__':
    unittest.main()
