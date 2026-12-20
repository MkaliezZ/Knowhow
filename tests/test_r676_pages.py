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


class GradeEightMath(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.pages = read('handoff/R676/pages.json')
        cls.review = read('handoff/R675/review.json')
        pack = read('content/subjects/math.json')
        cls.topics = {a['id']: a for a in pack['topics']}
        cls.questions = {q['id']: q for q in pack['questions']}
        cls.links = pack['links']
        cls.standards = read('content/standards/math.json')['moe-math-2025']

    def test_previous_catalog(self):
        with ZipFile(ROOT / 'handoff/R674/Knowhow-R674-handoff.zip') as z:
            with z.open('review/smartedu.csv') as f:
                rows = list(csv.reader(io.TextIOWrapper(f, encoding='utf-8-sig')))
        grade_books = [r for r in rows if r[1] == "数学" and r[4] == "八年级"]
        self.assertEqual(len(grade_books), 23)
        self.assertEqual(sum(int(r[9]) > 0 for r in grade_books), 5)
        pending = {r[0]: r for r in rows if r[1] == '数学' and r[4] == '八年级' and r[7] == '0'}
        self.assertEqual({p['book'] for p in self.pages}, pending.keys())
        self.assertEqual(len(self.pages), 18)
        before = {p['book']: p for p in self.review if p['subject'] == '数学'}
        self.assertEqual(before.keys(), pending.keys())
        for p in self.pages:
            row = pending[p['book']]
            for k, v in before[p['book']].items():
                self.assertEqual(p[k], '八年级' + v if k == 'volume' else v)
            self.assertEqual([p['subject'], p['stage'], p['edition']], row[1:4])

    def test_edition_question_and_standard(self):
        self.assertEqual(sum('五四' in p['name'] for p in self.pages), 2)
        for p in self.pages:
            with self.subTest(book=p['book']):
                topic = self.topics[p['topic']]
                self.assertEqual(topic['grade'], p['grade'])
                self.assertEqual(p['grade'], 8)
                entry, = [v for v in topic['editions'] if v['reference'] == p['reference']]
                band = '初中'
                self.assertEqual((topic['band'], entry['band']), (band, band))
                for k in ('grade', 'volume', 'name'):
                    self.assertEqual(entry[k], p[k])
                self.assertEqual('五四' in entry['name'], '五•四' in p['stage'])
                self.assertEqual(parse_qs(urlsplit(entry['reader']).query)['contentId'], [p['book']])
                self.assertTrue(entry['location'].startswith(
                    f"印刷第 {p['printed']} 页（国家平台第 {p['slide']} 图，本册原图）"))
                self.assertEqual(entry['diagnostic_questions'], p['questions'])
                pair = [self.questions[k] for k in p['questions']]
                self.assertEqual([(q['topic'], q.get('transfer', False)) for q in pair],
                                 [(topic['id'], False), (topic['id'], True)])
                self.assertEqual(p['standard'], 'moe-math-2025')
                self.assertTrue(p['section'].startswith('第四学段'))
                self.assertRegex(p['section'], r'印刷第(?:54|55|56|64|65–66|66|67|69|73)页$')
                self.assertTrue(any(r['section'] == p['section'] and p['topic'] in r['topics']
                                    and set(p['questions']) <= set(r['questions']) for r in self.standards))

    def test_new_questions_and_links(self):
        self.assertEqual(len({k for p in self.pages for k in p['questions']}), 36)
        new = {k for p in self.pages if p['new'] for k in p['questions']}
        self.assertEqual(len(new), 28)
        self.assertEqual(new, {k for k in self.questions if '.r676.' in k})
        for topic in {self.questions[k]['topic'] for k in new}:
            sources = {l['prerequisite'].split('.')[0] for l in self.links if l['unlocks'] == topic}
            self.assertTrue({'math', 'chinese'} <= sources)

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

    def test_five_four_neighbors_have_usable_exercises(self):
        chinese = read('content/subjects/chinese.json')
        topics = {**self.topics, **{t['id']: t for t in chinese['topics']}}
        for p in self.pages:
            if not p['new'] or '五•四' not in p['stage']:
                continue
            with self.subTest(book=p['book']):
                neighbors = [topics[l['prerequisite']] for l in self.links
                             if l['unlocks'] == p['topic'] and l['prerequisite'] in topics]
                available = {t['subject'] for t in neighbors for e in t['editions']
                             if '五四' in e['name'] and e.get('grade', t['grade']) <= p['grade']
                             and len(e.get('diagnostic_questions', [])) == 2}
                self.assertEqual(available, {'数学', '语文'})

    def test_illustrations_and_page_identity(self):
        groups = {}
        illustrated = set()
        for p in self.pages:
            group = groups.setdefault(p['observation'], (p['topic'], p['questions']))
            self.assertEqual(group, (p['topic'], p['questions']))
            for key in p['questions']:
                fig = self.questions[key].get('figure')
                if not fig:
                    continue
                illustrated.add(key)
                self.assertTrue(fig['caption'] and fig['marks'])
                for mark in fig['marks']:
                    for field in ('from', 'to', 'at'):
                        if field in mark:
                            x, y = mark[field]
                            self.assertTrue(0 <= x < fig['width'] and 0 <= y < fig['height'])
        self.assertEqual(len(illustrated), 3)
        self.assertEqual(len(groups), 18)
        self.assertEqual(len({p['reference'] for p in self.pages}), 18)
        self.assertEqual(len({p['sha256'] for p in self.pages}), 18)


    def test_triangle_counts_match_diagrams(self):
        from math import comb
        for mode, expected in [('basic', 3), ('transfer', 6)]:
            item = self.questions['math.triangle-shared-apex-count.r676.' + mode]
            marks = item['figure']['marks']
            segments = [m for m in marks if m['type'] == 'line']
            base, *rays = segments
            self.assertEqual(base['from'][1], base['to'][1])
            self.assertEqual(len({tuple(r['from']) for r in rays}), 1)
            self.assertLess(rays[0]['from'][1], base['from'][1])
            xs = {r['to'][0] for r in rays}
            self.assertEqual((min(xs), max(xs)), (base['from'][0], base['to'][0]))
            self.assertTrue(all(r['to'][1] == base['to'][1] for r in rays))
            self.assertEqual(comb(len(xs), 2), expected)
            self.assertEqual(item['options'][item['correct']], f'{expected}个')
