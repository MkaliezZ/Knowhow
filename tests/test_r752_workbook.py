"""Check R752 source boundaries, curriculum entries and printable exercises."""
from collections import Counter
import csv
from html import escape
from io import StringIO
from pathlib import Path
from runpy import run_path
import unittest
from zipfile import ZipFile

from check_r752_sessions import records


HERE = Path(__file__).resolve().parents[1] / 'handoff/R752'
BUILD = run_path(str(HERE / 'build.py'))


def rows(data):
    return list(csv.reader(StringIO(data.decode('utf-8-sig'))))


class GeographyWorkbook(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.files = BUILD['documents']()
        cls.reports, _, cls.questions = records()

    def test_download(self):
        with ZipFile(BUILD['PACK']) as z:
            self.assertEqual(z.namelist(), sorted(self.files))
            for name, data in self.files.items():
                self.assertEqual(z.read(name), data, name)
                if name.endswith('.csv'):
                    head, *body = rows(data)
                    self.assertTrue(body and all(len(row) == len(head) for row in body), name)
        self.assertEqual(self.files['review.csv'], (HERE / 'review.csv').read_bytes())

    def test_separate_page_and_edition(self):
        key = 'teacher/originals.csv'
        with ZipFile(BUILD['PREV'] / 'Knowhow-R751-handoff.zip') as archive:
            previous = rows(archive.read(key))
        current = rows(self.files[key])
        self.assertEqual([r[:12] for r in current], [r[:12] for r in previous])
        self.assertEqual([b[0] for a, b in zip(previous, current, strict=True) if a != b], ['V051', 'V056'])
        self.assertEqual(sum(bool(r[16]) and not r[10] for r in current[1:]), 37)
        self.assertEqual(sum(not r[10] for r in current[1:]), 200)
        self.assertEqual([r[1] for r in rows(self.files['teacher/sources.csv'])[1:]],
                         ['另册报告', '讲稿截图', '原网页', '课标', '另册年报', '原网页存档', '课标'])
        a, b = BUILD['load']('evidence')
        slide = a['same_text']['source']
        self.assertEqual((slide['printed'], slide['pdf']), (None, 37))
        self.assertIn('94站', b['archive']['locator'])
        for group, authority, source, page, pdf, standard in zip(
            self.reports, [a, b], [a['alternate']['source'], b['alternate']],
            [6, 18], [7, 30], [20, 21], strict=True
        ):
            self.assertEqual(group['id'], authority['id'])
            self.assertEqual(group['reference'], source['url'])
            self.assertTrue(source['url'].endswith(f'#page={pdf}'))
            self.assertEqual((source['printed'], source['pdf']), (page, pdf))
            self.assertEqual(source['sha256'], group['sources'][0]['sha256'])
            clause, = group['standard_sources']
            self.assertEqual((clause['printed'], clause['pdf']), (standard, standard + 3))

    def test_measurements_and_answer_scope(self):
        for group, fragments in zip(self.reports, [('气象、农业、水文', '七月农田'), ('最高201%，最低53%', '连续记录多个昼夜')], strict=True):
            for qid, text in zip(group['questions'], fragments, strict=True):
                q = self.questions[qid]
                self.assertIn(text, q['options'][q['correct']])
                self.assertEqual(len(set(q['options'])), 4)
        oxygen = self.questions[self.reports[1]['questions'][0]]
        self.assertEqual(oxygen['prompt'].count('01398000'), 3)
        self.assertIn('201%、150%、130%', oxygen['prompt'])
        self.assertIn('47%、53%、10%', oxygen['prompt'])

    def test_offline_practice_and_review(self):
        teacher = self.files['index.html'].decode()
        self.assertIn('teacher/mobile.csv', teacher)
        for code in ['V051', 'V056']:
            self.assertIn('student/review.html#' + code, teacher)
        main = rows(self.files['teacher/answers.csv'])[1:]
        review = rows(self.files['teacher/review-answers.csv'])[1:]
        self.assertEqual(Counter(r[4] for r in review), {'地理': 4, '生物': 2})
        self.assertEqual(len({r[13] for r in main} | {r[7] for r in review}), 10)
        for name, key, size, prompt, note in [('index', main, 4, 14, 17), ('review', review, 6, 8, 13)]:
            html = self.files[f'student/{name}.html'].decode()
            self.assertEqual(html.count('<fieldset>'), size)
            self.assertEqual(len(key), size)
            self.assertNotRegex(html, r'答案|teacher/|https?://|<script src| checked\b')
            for r in key:
                self.assertIn(escape(r[prompt]), html)
                self.assertNotIn(escape(r[note]), html)

    def test_mobile_activity_identifiers(self):
        mobile = rows(self.files['teacher/mobile.csv'])[1:]
        self.assertEqual([r[0] for r in mobile], [f'V{i:03}' for i in range(12, 17)])
        self.assertEqual(len({r[4] for r in mobile}), 4)
        for r, identifier in zip(mobile, ['Delete Locations', 'mcsp-7-6-3', 'lookupinpairs.png', '3.9.4.5', 'Emulator'], strict=True):
            self.assertIn(identifier, r[2])
            self.assertIn(BUILD['load']('mobile')['commit'], r[3])
            self.assertRegex(r[4], r'^[0-9a-f]{64}$')


if __name__ == '__main__':
    unittest.main()
