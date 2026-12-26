"""Verify that the published teacher and pupil files agree with the source bank."""
import csv
from html import escape
from io import StringIO
import json
from pathlib import Path
import re
import unittest
from zipfile import ZipFile


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R761'


def table(data):
    return list(csv.DictReader(StringIO(data.decode('utf-8-sig'))))


def articles(raw):
    return re.findall(r'<article id="(V[0-9]+)"(.*?)</article>', raw.decode(), flags=re.S)


class Workbook(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(HERE / 'Knowhow-R761-handoff.zip') as z:
            cls.files = {key: z.read(key) for key in z.namelist()}
        cls.review = table(cls.files['review.csv'])
        cls.answers = table(cls.files['teacher/answers.csv'])
        cls.groups = {r['id']: r for r in json.loads(cls.files['teacher/pages.json'])}
        cls.questions = {}
        for stem in ('science', 'biology', 'politics'):
            raw = json.loads((ROOT / 'content/subjects' / (stem + '.json')).read_bytes())
            cls.questions.update({q['id']: q for q in raw['questions'] if '.r761-' in q['id']})

    def test_queue_and_sources(self):
        for name in ('review.csv', 'remaining.csv', 'pond.html'):
            self.assertEqual(self.files[name], (HERE / name).read_bytes())
        for name in ('pages', 'remaining', 'information-technology'):
            self.assertEqual(self.files[f'teacher/{name}.json'], (HERE / (name + '.json')).read_bytes())
        pending = table(self.files['remaining.csv'])
        self.assertEqual(len(pending), 186)
        self.assertEqual([r['登记号'] for r in pending],
                         [r['id'] for r in json.loads(self.files['teacher/remaining.json'])])
        self.assertTrue(set(self.groups).isdisjoint(r['登记号'] for r in pending))
        self.assertEqual(len(self.review), 8)
        self.assertEqual({r['组号'] for r in self.review}, self.groups.keys())
        for r in self.review:
            p = self.groups[r['组号']]
            with self.subTest(id=p['id']):
                self.assertEqual([r['基础题号'], r['迁移题号']], p['questions'])
                self.assertEqual(r['原页链接'], p['reference'])
                self.assertEqual(r['课标链接'], p['standard_sources'][0]['url'])
                self.assertEqual(int(r['建议复习年级']), max(p['grade'], p['topic_grade']))
                self.assertEqual(r['题设范围'], p['reason'])

    def test_printable_pairs(self):
        paths = self.files.keys()
        self.assertEqual([s for s in paths if s.startswith('student/')], ['student/index.html'])
        student = self.files['student/index.html']
        self.assertNotRegex(student.decode(), r'答案[ ：][A-H]|teacher/|<script src| checked\b|data-(answer|correct)|href="https?://')
        teacher = self.files['index.html']
        for target in ('student/index.html', 'pond.html', 'review.csv', 'remaining.csv', 'teacher/answers.csv'):
            self.assertIn(f'href="{target}"', teacher.decode())
        order = ['V189', 'V194', 'V195', 'V201', 'V091', 'V092', 'V094', 'V133']
        for raw in (teacher, student):
            self.assertEqual([code for code, text in articles(raw)], order)
        teachers, pupils = dict(articles(teacher)), dict(articles(student))
        self.assertEqual(len(self.answers), 16)
        self.assertEqual({r['题号'] for r in self.answers}, self.questions.keys())
        for r in self.answers:
            key, code = r['题号'], r['组号']
            q = self.questions[key]
            with self.subTest(id=key):
                self.assertIn(key, self.groups[code]['questions'])
                options = [f'{chr(65+i)}. {s}' for i, s in enumerate(q['options'])]
                self.assertEqual([r[k] for k in ('题干', '选项', '答案', '讲解')],
                                 [q['prompt'], '  '.join(options), options[q['correct']], q['feedback']])
                self.assertIn(escape(q['feedback']), teachers[code])
                self.assertIn(escape(self.groups[code]['reference']), teachers[code])
                fields = re.findall(r'<fieldset>(.*?)</fieldset>', pupils[code], re.S)
                self.assertEqual(len(fields), 2)
                field = fields[int(q['transfer'])]
                self.assertIn(escape(q['prompt']), field)
                self.assertEqual(field.count('type="radio"'), len(options))
                for opt in q['options']:
                    self.assertIn(escape(opt), field)
                for hidden in (key, q['hint'], q['feedback']):
                    self.assertNotIn(escape(hidden), pupils[code])

    def test_sample_grid(self):
        page = self.files['pond.html'].decode()
        self.assertIn(self.groups['V195']['reference'], page)
        self.assertIn('index.html#V195', page)
        counts = json.loads(re.search(r'const counts = (\[.*?\]);', page)[1])
        self.assertEqual(len(counts), 24)
        self.assertEqual(sum(counts), 52)
        self.assertEqual(sum(sorted(counts)[-6:]), 34)
        self.assertIn('由课堂另设', page)


if __name__ == '__main__':
    unittest.main()
