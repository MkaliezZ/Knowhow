import csv
import io
import json
from pathlib import Path
import unittest
from urllib.parse import parse_qs, urlsplit
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]


def read(path):
    return json.loads((ROOT / path).read_bytes())


class SeniorMathEnglish(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.pages = read('handoff/R683/pages.json')
        cls.review = read('handoff/R682/review.json')
        subjects = ('math', 'english')
        packs = [read(f'content/subjects/{name}.json') for name in ('math', 'english-senior', 'physics', 'chinese')]
        cls.topics = {a['id']: a for pack in packs for a in pack['topics']}
        cls.questions = {q['id']: q for pack in packs for q in pack['questions']}
        cls.links = [link for pack in packs for link in pack['links']]
        cls.standards = {k: v for name in subjects
                         for k, v in read(f'content/standards/{name}.json').items()}

    def test_previous_catalog(self):
        with ZipFile(ROOT / 'handoff/R681/Knowhow-R681-handoff.zip') as z:
            with z.open('review/smartedu.csv') as f:
                rows = list(csv.reader(io.TextIOWrapper(f, encoding='utf-8-sig')))
        pending = {r[0]: r for r in rows if r[1] in ('数学', '英语') and r[4] == '高中年级' and r[7] == '0'}
        self.assertEqual({p['book'] for p in self.pages}, pending.keys())
        self.assertEqual(len(self.pages), 67)
        before = {p['book']: p for p in self.review if p['subject'] in ('数学', '英语')}
        self.assertEqual(before.keys(), pending.keys())
        for p in self.pages:
            row = pending[p['book']]
            for k, v in before[p['book']].items():
                if k != 'grade':
                    self.assertEqual(p[k], v)
                else:
                    self.assertIsNone(v)
            self.assertEqual([p['subject'], p['stage'], p['edition']], row[1:4])

    def test_edition_question_and_standard(self):
        from collections import Counter
        self.assertEqual(Counter((p['subject'], p['grade']) for p in self.pages),
                         {('数学', 10): 12, ('数学', 11): 14, ('英语', 10): 17, ('英语', 11): 24})
        for p in self.pages:
            with self.subTest(book=p['book']):
                topic = self.topics[p['topic']]
                self.assertEqual(topic['grade'], p['grade'])
                module = p['volume'].split()[0]
                self.assertEqual(p['grade'], {'必修': 10, '选择性必修': 11}[module])
                self.assertTrue(p['section'].startswith(module + ' '))
                self.assertEqual(p['catalog_grade'], '高中年级')
                self.assertEqual(topic['source'], p['standard'])
                self.assertEqual(topic['subject'], p['subject'])
                entry, = [v for v in topic['editions'] if v['reference'] == p['reference']]
                band = '高中'
                self.assertEqual((topic['band'], entry['band']), (band, band))
                for k in ('grade', 'volume', 'name'):
                    self.assertEqual(entry[k], p[k])
                self.assertEqual(parse_qs(urlsplit(entry['reader']).query)['contentId'], [p['book']])
                self.assertTrue(entry['location'].startswith(
                    f"印刷第 {p['printed']} 页（国家平台第 {p['slide']} 图，本册原图）"))
                self.assertEqual(entry['diagnostic_questions'], p['questions'])
                pair = [self.questions[k] for k in p['questions']]
                self.assertEqual([(q['topic'], q.get('transfer', False)) for q in pair],
                                 [(topic['id'], False), (topic['id'], True)])
                row, = [r for r in self.standards[p['standard']] if r['section'] == p['section']]
                self.assertIn(p['topic'], row['topics'])
                self.assertTrue(set(p['questions']) <= set(row['questions']))
                self.assertIn(p['observation'], row['outcome'])
                if p['subject'] == '英语':
                    self.assertEqual(p['standard_reference'], row['reference'])
                    self.assertEqual(p['standard_pages'], row['printed_pages'])
                else:
                    self.assertIn(f"（第 {p['standard_pages'][0]} 页）", row['section'])
                    self.assertTrue(p['standard_reference'].endswith(f"#page={p['standard_pages'][0]+3}"))

    def test_new_questions_and_links(self):
        self.assertEqual(len({k for p in self.pages for k in p['questions']}), 134)
        new = {k for p in self.pages if p['new'] for k in p['questions']}
        self.assertEqual(len(new), 134)
        self.assertEqual(new, {k for k in self.questions if '.r683.' in k})
        from collections import defaultdict
        links = defaultdict(set)
        for edge in self.links:
            if edge['strength'] == 'helpful' and edge['reason'].strip():
                links[edge['unlocks']].add(edge['prerequisite'])
        modes = defaultdict(set)
        for q in self.questions.values():
            if not q.get('preview') and not q.get('textbook_only'):
                modes[q['topic']].add(q.get('transfer', False))
        for p in self.pages:
            for kind in ('same', 'cross'):
                key = p[kind]
                peer = self.topics[key]
                self.assertNotEqual(key, p['topic'])
                self.assertIn(key, links[p['topic']])
                self.assertEqual(peer['subject'] == p['subject'], kind == 'same')
                self.assertLessEqual(peer['grade'], p['grade'])
                self.assertEqual(modes[key], {False, True})

    def test_options_are_distinct(self):
        import unicodedata
        for p in self.pages:
            for key in p['questions']:
                q = self.questions[key]
                self.assertFalse(q.get('textbook_only'))
                if q['type'] == 'choice':
                    options = [''.join(unicodedata.normalize('NFKC', x).lower().split()).replace('−', '-')
                               for x in q['options']]
                    self.assertNotIn('', options)
                    self.assertEqual(len(options), len(set(options)), key)
                    self.assertIn(q['correct'], range(len(options)))


    def test_grid_directions_and_route_limits(self):
        illustrated = {k for p in self.pages for k in p['questions'] if self.questions[k].get('figure')}
        self.assertEqual(len(illustrated), 6)
        for mode in ('basic', 'transfer'):
            q = self.questions[f'math.grid-reverse.r683.{mode}']
            marks = q['figure']['marks']
            shaft = [m for m in marks if m['type'] == 'line'][-3]
            dx, dy = (b - a for a, b in zip(shaft['from'], shaft['to']))
            if mode == 'transfer':
                dx, dy = -dx, -dy
            expected = ('右' if dx > 0 else '左') + str(abs(dx) // 36) + '格、'
            expected += ('上' if dy < 0 else '下') + str(abs(dy) // 36) + '格'
            self.assertEqual(q['options'][q['correct']], expected)
            q = self.questions[f'english.fork-route-reason.r683.{mode}']
            labels = [m['text'] for m in q['figure']['marks'] if m['type'] == 'label']
            self.assertEqual(q['options'][q['correct']][0], 'B' if mode == 'transfer' else 'A')
            self.assertIn('no steps' if mode == 'transfer' else '3 km', labels[-1])

    def test_alternating_sequence_and_domain(self):
        from fractions import Fraction
        self.assertEqual([(-1)**(i-1) * Fraction(i, i+1) for i in range(1, 6)],
                         [Fraction(1, 2), Fraction(-2, 3), Fraction(3, 4), Fraction(-4, 5), Fraction(5, 6)])
        seq = self.questions['math.alternating-prefix.r683.transfer']
        self.assertIn('5/6', seq['feedback'])
        q = self.questions['math.radical-denominator.r683.transfer']
        valid = [all(9 - int(v)**2 > 0 for v in opt.replace('−', '-').split('，')) for opt in q['options']]
        self.assertEqual(valid, [i == q['correct'] for i in range(3)])

    def test_senior_index_covers_all_grades_and_both_modes(self):
        from collections import Counter
        from grade_nine_routes import collect
        rows = list(collect(senior=True))
        self.assertEqual(len(rows), len({row[2] for row in rows}))
        counts = Counter((row[0], row[1]) for row in rows)
        for name, minimum in [('数学', [1199, 585, 168]), ('英语', [504, 515, 95])]:
            for grade, size in enumerate(minimum, 10):
                self.assertGreaterEqual(counts[name, grade], size)
        for row in rows:
            self.assertIn(row[1], range(10, 13))
            self.assertIn(row[4], ('普通题组', '含教材专项题'))
            self.assertNotEqual(row[6], row[7])
            self.assertNotEqual(row[11], row[12])
            self.assertTrue(row[9].startswith(row[2] + ' → '))
            self.assertNotEqual(row[0], row[10])
        by_topic = {row[2]: row for row in rows}
        for p in self.pages:
            self.assertEqual(by_topic[p['topic']][5:8], [p['section'], *p['questions']])

    def test_handoff_index_and_source_manifest(self):
        import hashlib
        import runpy
        bundle = ROOT / 'handoff/R683'
        routes = bundle / 'Knowhow-R683-grade-routes.zip'
        state = read('handoff/R683/state.json')
        self.assertEqual(hashlib.sha256(routes.read_bytes()).hexdigest(), state['sha256'][routes.name])
        with ZipFile(routes) as z:
            with io.TextIOWrapper(z.open('grade-routes.csv'), encoding='utf-8-sig', newline='') as stream:
                rows = list(csv.DictReader(stream))
        self.assertEqual(len(rows), state['senior_index'])
        self.assertEqual(len({r['知识点编号'] for r in rows}), 3066)
        verify = runpy.run_path(str(bundle / 'verify.py'))['verify']
        verify(bundle / 'Knowhow-R683-handoff.zip')
