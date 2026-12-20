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


class SeniorBiologyGeography(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.pages = read('handoff/R686/pages.json')
        cls.review = read('handoff/R684/review.json')
        subjects = ('biology', 'geography')
        packs = [read(f'content/subjects/{name}.json') for name in ('math', 'geography', 'biology', 'chinese')]
        cls.topics = {a['id']: a for pack in packs for a in pack['topics']}
        cls.questions = {q['id']: q for pack in packs for q in pack['questions']}
        cls.links = [link for pack in packs for link in pack['links']]
        cls.standards = {k: v for name in subjects
                         for k, v in read(f'content/standards/{name}.json').items()}

    def test_previous_catalog(self):
        with ZipFile(ROOT / 'handoff/R685/Knowhow-R685-handoff.zip') as z:
            with z.open('review/smartedu.csv') as f:
                rows = list(csv.reader(io.TextIOWrapper(f, encoding='utf-8-sig')))
        pending = {r[0]: r for r in rows if r[1] in ('生物学', '地理', '地理图册') and r[4] == '高中年级' and r[7] == '0'}
        self.assertEqual({p['book'] for p in self.pages}, pending.keys())
        self.assertEqual(len(self.pages), 60)
        before = {p['book']: p for p in self.review if p['subject'] in ('生物学', '地理', '地理图册')}
        self.assertEqual(before.keys(), pending.keys())
        for p in self.pages:
            row = pending[p['book']]
            for k, v in before[p['book']].items():
                if 'toc' in p and k == 'printed':
                    self.assertIsNone(v)
                    continue
                if p['book'] == self.review[33]['book'] and k in {'printed', 'slide', 'sha256', 'reference', 'observation'}:
                    continue
                if k != 'grade':
                    self.assertEqual(p[k], v)
                else:
                    self.assertIsNone(v)
            self.assertEqual([p['subject'], p['stage'], p['edition']], row[1:4])

    def test_edition_question_and_standard(self):
        from collections import Counter
        self.assertEqual(Counter((p['subject'], p['grade']) for p in self.pages),
                         {('生物学', 10): 8, ('生物学', 11): 12, ('地理', 10): 7,
                          ('地理', 11): 8, ('地理图册', 10): 10, ('地理图册', 11): 15})
        for p in self.pages:
            with self.subTest(book=p['book']):
                topic = self.topics[p['topic']]
                self.assertEqual(topic['grade'], p['grade'])
                self.assertEqual(p['catalog_grade'], '高中年级')
                self.assertEqual(topic['source'], p['standard'])
                self.assertEqual(topic['subject'], p['practice_subject'])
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
                pages = p['standard_pages']
                self.assertTrue(p['standard_pdf'].endswith(f'#page={pages[0]+3}'))
                self.assertRegex(p['standard_sha256'], '^[a-f0-9]{64}$')
                if topic['subject'] == '生物':
                    self.assertEqual(pages, row['printed_pages'])
                else:
                    section = p['section'].split(' · ')[-1]
                    module = p['section'].split(' · ')[0]
                    self.assertEqual(pages, [self.geography_pages[module, section]])
                if 'toc' in p:
                    self.assertIn('目录', entry['location'])

    def test_new_questions_and_links(self):
        self.assertEqual(len({k for p in self.pages for k in p['questions']}), 120)
        new = {k for p in self.pages if p['new'] for k in p['questions']}
        self.assertEqual(len(new), 120)
        self.assertEqual(new, {k for k in self.questions if '.r686.' in k})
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
                self.assertEqual(peer['subject'] == p['practice_subject'], kind == 'same')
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

    geography_pages = {
        ('高中必修', '1.1'): 10,
        ('高中必修', '1.12'): 11,
        ('高中必修', '1.2'): 10,
        ('高中必修', '2.1'): 12,
        ('高中必修', '2.4'): 12,
        ('高中选择性必修1', '1.1'): 13,
        ('高中选择性必修1', '1.4'): 14,
        ('高中选择性必修2', '2.1'): 15,
        ('高中选择性必修2', '2.2'): 15,
        ('高中选择性必修2', '2.5'): 15,
        ('高中选择性必修3', '3.1'): 16,
        ('高中选择性必修3', '3.2'): 16,
        ('高中选择性必修3', '3.6'): 17,
    }

    def test_chapter_pages(self):
        chapters = [p for p in self.pages if 'toc' in p]
        self.assertEqual([(p['toc_slide'], p['slide'], p['printed']) for p in chapters],
                         [(4, 6, 1), (4, 6, 1), (7, 9, 1)])
        for p in chapters:
            self.assertIn(p['book'], p['toc'])
            self.assertTrue(p['toc'].endswith(f"/{p['toc_slide']}.jpg"))
            self.assertRegex(p['toc_sha256'], '^[a-f0-9]{64}$')
        other, = [p for p in self.pages if p['book'] == self.review[33]['book']]
        self.assertEqual((other['printed'], other['slide']), (31, 36))
        self.assertTrue(other['reference'].endswith('/36.jpg'))

    def test_diagrams_and_solutions(self):
        def pair(slug):
            page, = (p for p in self.pages if p['topic'].endswith('.' + slug))
            for key in page['questions']:
                q = self.questions[key]
                yield q['figure']['marks'], q['options'][q['correct']]

        for i, (marks, answer) in enumerate(pair('population-axes')):
            points = [m['at'] for m in marks if m['type'] == 'dot']
            self.assertEqual([x for x, y in points], [90, 145, 200, 255])
            self.assertEqual([(175-y)*10//14 for x, y in points],
                             [[60, 80, 80, 100], [20, 60, 80, 80]][i])
            self.assertEqual(answer, ['80 只', '第 1 年到第 2 年'][i])
        for i, (marks, answer) in enumerate(pair('latitude-band-totals')):
            bars = [m for m in marks if m['type'] == 'rectangle']
            self.assertEqual([(m['to'][0]-m['from'][0])//5 for m in bars], [[20, 50, 30], [30, 40, 30]][i])
            self.assertEqual(answer, ['B 带', '2∶1'][i])
        for i, (marks, answer) in enumerate(pair('cyclone-inflow')):
            for arrow in marks[-12::3]:
                x, y = arrow['from']
                u, v = arrow['to']
                x, y, u, v = x-162, y-109, u-162, v-109
                self.assertLess(u*u + v*v, x*x + y*y)
                self.assertEqual(x*v - y*u > 0, bool(i))
            self.assertEqual(answer, ['逆时针向中心旋入', '南半球'][i])
        for i, (marks, answer) in enumerate(pair('polar-view-rotation')):
            top, bottom = marks[-6::3]
            self.assertEqual(top['from'][0] < top['to'][0], bool(i))
            self.assertEqual(bottom['from'][0] > bottom['to'][0], bool(i))
            self.assertEqual(answer, ['北极', '图面逆时针，实际仍自西向东'][i])


class GradePagePairs(unittest.TestCase):
    def setUp(self):
        self.topic = {'grade': 6, 'id': 'math.topic', 'editions': []}
        self.row = [''] * 6 + ['first', 'next'] + [''] * 3 + ['a', 'b']
        self.questions = {key: {'topic': 'math.topic', 'transfer': key in ('b', 'next')}
                          for key in ('a', 'b', 'first', 'next')}

    def placement(self, *ids, grade=6, name='人教版', url='https://example.org/book.pdf#page=10'):
        entry = dict(grade=grade, name=name, reference=url, diagnostic_questions=ids)
        self.topic['editions'].append(entry)
        return entry

    def choose(self):
        from export_grade_practice import page_pair
        return page_pair(self.topic, self.questions, self.row)

    def test_disallow_later_grade_and_split_pairs(self):
        self.placement('a', 'b', grade=7)
        self.placement('a', 'b', name='高中校本课程')
        self.placement('first')
        self.placement('next', url='https://example.org/book.pdf#page=20')
        self.placement('a', 'b', url='https://example.org/book.pdf')
        with self.assertRaisesRegex(ValueError, 'No page pair'):
            self.choose()
        review = self.placement('b', 'a', grade=5)
        self.assertEqual(self.choose(), (review, ['a', 'b']))

    def test_grade_and_source_preference(self):
        self.placement('first', 'next', name='义务教育英语课程标准')
        self.placement('first', 'next', grade=4)
        nearest = self.placement('a', 'next', grade=5)
        self.assertEqual(self.choose(), (nearest, ['a', 'next']))
        primary = self.placement('a', 'b')
        self.assertEqual(self.choose(), (primary, ['a', 'b']))

    def test_reject_foreign_or_preview_question(self):
        self.placement('first', 'next')
        self.placement('a', 'b')
        self.questions['first']['topic'] = 'math.other'
        self.questions['b']['preview'] = True
        with self.assertRaisesRegex(ValueError, 'No page pair'):
            self.choose()

    def test_worksheets_retain_existing_questions_and_guides(self):
        import runpy
        folder = ROOT / 'handoff/R686'
        verify = runpy.run_path(str(folder / 'verify.py'))['verify_grades']
        grades = folder / 'Knowhow-R686-grades-1-9.zip'
        self.assertEqual(len(verify(grades)), 16930)
        with ZipFile(ROOT / 'handoff/R685/Knowhow-R685-grades-1-9.zip') as before, ZipFile(grades) as after:
            def answers(z, name):
                with z.open(name) as f:
                    rows = csv.reader(io.TextIOWrapper(f, encoding='utf-8-sig', newline=''))
                    next(rows)
                    return {r[0]: r[1:] for r in rows}

            additions = {'数学': 0, '英语': 0}
            for name in before.namelist():
                if name.endswith(('选练.csv', '原创任务.csv', '原创任务参考.csv')):
                    self.assertEqual(before.read(name), after.read(name))
                elif name.endswith('答案.csv'):
                    old, new = answers(before, name), answers(after, name)
                    self.assertEqual(old, {qid: new[qid] for qid in old})
                    additions[name.split('/')[1]] += len(new) - len(old)
            self.assertEqual(additions, {'数学': 116, '英语': 349})
