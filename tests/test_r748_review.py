"""Check original editions, print evidence and the two views of the R748 workbook."""
from collections import Counter
import csv
import io
import json
from pathlib import Path
import re
import runpy
import unittest
from zipfile import ZipFile

from check_r748_sessions import records, WHO

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R748'
BUILD = runpy.run_path(str(HERE / 'build.py'))
load = BUILD['load']


def table(data):
    return list(csv.DictReader(io.StringIO(data.decode('utf-8-sig'), newline='')))


class R748Review(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.pages, cls.bank = BUILD['selections']()
        cls.files = BUILD['documents']()
        cls.teacher = cls.files['index.html'].decode()
        cls.student = cls.files['student/index.html'].decode()

    def test_originals_and_alternates(self):
        cases, bank = records()
        self.assertEqual((len(cases), len(bank)), (16, 32))
        self.assertEqual(Counter(r['subject'] for r, _, _ in cases), {'科学': 13, '生物': 3})
        mismatches = {p['id']: (grade, wrong) for p, grade, wrong in cases if grade != p['topic_grade']}
        self.assertEqual(mismatches, {'V192': (5, 6), 'V193': (6, 5), 'V196': (4, 3)})
        all_gaps = load('remaining')
        self.assertEqual((len(all_gaps), len({p['topic'] for p in all_gaps})), (204, 187))
        self.assertEqual(len({(p['subject'], p['edition'], p['volume']) for p in all_gaps}), 115)
        original = table(self.files['teacher/originals.csv'])
        self.assertEqual(len(original), 227)
        self.assertEqual(Counter(r['练习包版本'] for r in original),
                         {'R745': 9, 'R746': 6, 'R748': 8, '': 204})
        self.assertEqual({r['组号'] for r in original if r['另册原页']}, {r['id'] for r in load('alternates')})
        for row in original:
            if row['另册原页']:
                self.assertFalse(row['练习包版本'] or row['已配题的印刷页'])
                self.assertNotEqual((row['版本'], row['册次']), (row['R748另册版本'], row['另册册次']))
            if row['组号'] in WHO:
                self.assertFalse(row['已配题的印刷页'])
                self.assertEqual(int(row['配套资料文件页']), WHO[row['组号']][0])

    def test_unnumbered_sources_and_folios(self):
        for p in load('pages') + load('alternates'):
            for src in p['sources'] + p['standard_sources'] + p.get('cover_sources', []):
                self.assertRegex(src['sha256'], '^[0-9a-f]{64}$')
                if src.get('pdf'):
                    self.assertTrue(src['url'].endswith(f"#page={src['pdf']}"), src)
            if p['id'] in WHO:
                pdf, web = p['sources']
                self.assertEqual(pdf['sha256'], '9f5b35d8223b61121f8573cf4c9a66acd80cff7564932826729151e11b0535c5')
                self.assertEqual(web['ascii_length'], {'V126': 486, 'V127': 363, 'V128': 413}[p['id']])
                self.assertRegex(web['ascii_sha256'], '^[0-9a-f]{64}$')
                self.assertIsNone(pdf['printed'])
                self.assertEqual((p['standard_sources'][0]['printed'], p['standard_sources'][0]['pdf']),
                                 (30, 33))
            else:
                self.assertTrue(p['location'].startswith(f"印刷第{p['printed']}页"))
        tide = load('tides')
        self.assertIsNone(tide['printed'])
        self.assertEqual(tide['sources'][-1]['printed'], 56)
        self.assertIn('图2.24', tide['sources'][-1]['locator'])
        self.assertEqual(tide['topic'], next(r['topic'] for r in load('remaining') if r['id'] == 'V205'))
        cloud = load('clouds')
        self.assertFalse(cloud['counts_as_original_page'])
        self.assertIsNone(cloud['printed'])
        self.assertEqual(cloud['topic'], next(r['topic'] for r in load('remaining') if r['id'] == 'V036'))
        old = [v for image in cloud['image_records'] for v in image['older_photos']]
        self.assertEqual([(v['printed'], v['pdf']) for v in old],
                         [(21, 27), (22, 28), (23, 29), (72, 78), (73, 79), (169, 171)])
        self.assertEqual(len([r for r in table(self.files['teacher/reading.csv']) if r['组号'] == 'V036']), 6)

    def test_student_print_and_answers(self):
        rows = table(self.files['teacher/answers.csv'])
        answers = {r['题号']: r for r in rows}
        self.assertEqual(len(rows), 198)
        self.assertEqual(answers.keys(), self.bank.keys())
        self.assertEqual(sum(r['题目来源'] == '本次新增' for r in rows), 32)
        self.assertEqual(len(table(self.files['review.csv'])), 99)
        for html in (self.teacher, self.student):
            self.assertEqual(html.count('<article '), 99)
            self.assertNotRegex(html, r'<(?:script|img|iframe)[^>]+src=')
        self.assertNotRegex(self.student, r'答案\s*[ABCD]|data-correct|class="answer"|feedback|https?://|r748-')
        self.assertEqual(self.student.count('<fieldset>'), 198)
        for p in self.pages:
            card, = re.findall(f'<article id="{p["id"]}"(.*?)</article>', self.student, re.S)
            self.assertIn(f'data-review="{max(p["topic_grade"], p["grade"])}"', card)
            for key in p['questions']:
                q = self.bank[key]
                self.assertIn(key, self.teacher)
                self.assertNotIn(key, self.student)
                self.assertNotIn(q['feedback'], card)
                self.assertEqual(answers[key]['答案'], chr(65 + q['correct']) + '. ' + q['options'][q['correct']])
                self.assertEqual(answers[key]['讲解'], q['feedback'])

    def test_extension_remains_separate(self):
        pending = {p['id']: p['topic'] for p in load('remaining')}
        extra = load('extension')
        self.assertEqual([p['id'] for p in extra], ['V195', 'V201'])
        science = json.loads((ROOT / 'content/subjects/science.json').read_bytes())
        ids = {q['id'] for q in science['questions']}
        for p in extra:
            self.assertEqual(pending[p['id']], p['topic'])
            self.assertFalse(ids.intersection(p['questions']))
            self.assertNotIn(p['id'], self.student)
            self.assertIn(p['id'], self.files['extension.html'].decode())
            self.assertEqual([q['transfer'] for q in p['items']], [False, True])

    def test_teacher_review_links_preserve_direction_and_grade(self):
        rows = table(self.files['teacher/routes.csv'])
        self.assertEqual(Counter(r['关联'] for r in rows), {'同科': 95, '跨科': 33})
        self.assertEqual(len({r['组号'] for r in rows}), 96)
        self.assertEqual(len({(r['基础题号'], r['迁移题号']) for r in rows}), 100)
        self.assertEqual(len({r[k] for r in rows for k in ('基础题号', '迁移题号')}), 200)
        self.assertEqual({r['组号'] for r in rows if r['需配图题号']}, {'PH010', 'PH021'})
        groups = {r['id']: r for r in self.pages}
        routes = {r['id']: r for r in load('routes')}
        for row in rows:
            group = groups[row['组号']]
            peer = routes[group['id']]['same' if row['关联'] == '同科' else 'cross']
            direction = '先学' if peer['link']['prerequisite'] == peer['topic'] else '后续'
            self.assertEqual(row['方向'], direction)
            self.assertNotIn(row['学科'], ('数学', '英语'))
            self.assertEqual(row['学科'] == group['subject'], row['关联'] == '同科')
            self.assertLessEqual(max(int(row['主年级']), int(row['教材年级'])), int(row['建议复习年级']))
            self.assertTrue(row['原页'].startswith('https://'))
            self.assertTrue(row['课标原件'].startswith('https://'))
            self.assertIn(row['基础题号'], self.teacher)
            self.assertNotIn(row['基础题号'], self.student)

    def test_distribution(self):
        with ZipFile(BUILD['PACK']) as z:
            self.assertEqual(z.namelist(), sorted(self.files))
            self.assertEqual([f for f in z.namelist() if f.startswith('student/')], ['student/index.html'])
            for path, data in self.files.items():
                self.assertEqual(z.read(path), data)
                self.assertTrue(path.endswith(('.csv', '.html')))
                self.assertNotRegex(data.decode('utf-8-sig'), r'target/R748|/Users/|file:///')
        self.assertEqual((HERE / 'review.csv').read_bytes(), self.files['review.csv'])


if __name__ == '__main__':
    unittest.main()
