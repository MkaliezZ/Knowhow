"""Exercise the downloaded R756 workbook, including version and grade boundaries."""
from collections import Counter
import csv
from html import escape
from io import StringIO
from pathlib import Path
from runpy import run_path
import unittest
from zipfile import ZipFile

from check_r756_sessions import ANCHORS, read, records


HERE = Path(__file__).resolve().parents[1] / 'handoff/R756'
BUILD = run_path(str(HERE / 'build.py'))


def rows(data):
    return list(csv.reader(StringIO(data.decode('utf-8-sig'))))


class ThreeSubjectWorkbook(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.files = BUILD['documents']()
        cls.groups, _, cls.bank = records()
        cls.main = rows(cls.files['teacher/answers.csv'])[1:]
        cls.review = rows(cls.files['teacher/review-answers.csv'])[1:]

    def test_download(self):
        with ZipFile(BUILD['PACK']) as archive:
            self.assertEqual(archive.namelist(), sorted(self.files))
            for name, data in self.files.items():
                self.assertEqual(archive.read(name), data, name)
                if name.endswith('.csv'):
                    head, *body = rows(data)
                    self.assertTrue(body and all(len(r) == len(head) for r in body), name)
        self.assertEqual(self.files['review.csv'], (HERE / 'review.csv').read_bytes())
        self.assertEqual({name for name in self.files if name.startswith('student/')},
                         {'student/index.html', 'student/review.html'})
        teacher = self.files['index.html'].decode()
        self.assertEqual(teacher.count('href="light.html"'), 2)
        self.assertEqual(teacher.count('href="field.html"'), 2)
        self.assertIn('href="teacher/source-check.csv"', teacher)
        for name in ('light', 'field'):
            self.assertIn('href="index.html"', self.files[name + '.html'].decode())

    def test_originals_and_alternates(self):
        name = 'teacher/originals.csv'
        with ZipFile(BUILD['PREV'] / 'Knowhow-R755-handoff.zip') as archive:
            previous = rows(archive.read(name))
        current = rows(self.files[name])
        self.assertEqual(len(current) - 1, 227)
        self.assertEqual([b[0] for a, b in zip(previous, current, strict=True) if a != b], sorted(ANCHORS))
        groups = {p['id']: p for p in self.groups}
        data = self.files['teacher/source-check.csv']
        self.assertEqual(data, (HERE / 'source-check.csv').read_bytes())
        checks = rows(data)[1:]
        self.assertEqual([r[0] for r in checks], sorted(ANCHORS))
        for a, b in zip(previous, current, strict=True):
            self.assertEqual(a[:12], b[:12])
            if b[0] in groups:
                p = groups[b[0]]
                self.assertFalse(any(a[12:]))
                self.assertFalse(b[10])
                self.assertEqual(b[12:], [p['name'], p['volume'], str(p['printed']),
                                          p['reference'], 'R756', p['location']])
                check, = [r for r in checks if r[0] == p['id']]
                self.assertEqual(check[:6], b[:5] + [b[8]])
                self.assertEqual(check[9:], b[12:16])
                if p['id'] == 'V065':
                    self.assertEqual(check[8], '')
                    self.assertIn('验证页', check[7])
                    continue
                self.assertRegex(check[8], r'^[0-9a-f]{64}$')
                self.assertNotEqual(check[8], p['sources'][0]['sha256'])
        pending = {b[0]: b for b in current[1:] if not b[10]}
        self.assertEqual(set(pending), {p['id'] for p in read(HERE.parent / 'R754/remaining.json')})
        self.assertEqual(len(pending), 194)
        self.assertEqual(sum(bool(r[16]) for r in pending.values()), 71)

    def test_pages_and_standards(self):
        sources = rows(self.files['teacher/sources.csv'])[1:]
        teacher = self.files['index.html'].decode()
        for group in self.groups:
            code = group['id']
            page, leaf, grade, main = ANCHORS[code]
            self.assertIn('student/review.html#' + code, teacher)
            first, *rest = [r for r in sources if r[0] == code]
            self.assertEqual(first[3:6], [str(page), str(leaf), ''] if code != 'V039'
                             else [str(page), '', str(leaf)])
            self.assertEqual(first[6:], [group['reference'], group['sources'][0]['sha256']])
            clauses = [r[3:] for r in rest if r[1] == '课标']
            self.assertEqual(clauses, [[str(src['printed']), str(src['pdf'] or ''), '',
                                        src['url'], src['sha256']] for src in group['standard_sources']])
            pair = [r for r in self.main if r[0] == code]
            self.assertEqual([r[13] for r in pair], group['questions'])
            for r in pair:
                self.assertEqual(r[2:6], [str(grade)] * 2 + [str(main), str(max(main, grade))])
                self.assertEqual(r[8], str(page))
                self.assertEqual(r[14], self.bank[r[13]]['prompt'])
                self.assertEqual(r[22], group['reference'])

    def test_science_lesson_index(self):
        data = self.files['teacher/science.csv']
        self.assertEqual(data, (HERE / 'science.csv').read_bytes())
        lessons = rows(data)[1:]
        self.assertEqual(len(lessons), 8)
        self.assertEqual(Counter(r[18] for r in self.main), {'本次新增': 16, '沿用原题': 18})
        teacher = self.files['index.html'].decode()
        for row in lessons:
            page, leaf, grade, main = ANCHORS[row[0]]
            self.assertEqual(row[1:3], [str(grade), str(max(grade, main))])
            block = teacher.split('<article id="' + row[0] + '"')[1].split('</article>')[0]
            for prompt in row[4:8]:
                self.assertIn(escape(prompt), block)
            self.assertIn(escape(row[-1]), block)
        self.assertEqual(teacher.count('<svg'), 1)

    def test_linked_practice(self):
        routes = rows(self.files['teacher/routes.csv'])[1:]
        self.assertEqual(Counter(r[2] for r in routes), {'同科': 15, '跨科': 8})
        self.assertEqual(Counter(r[4] for r in self.review), {
            '科学': 16, '地理': 8, '思想政治': 8, '语文': 4,
            '化学': 2, '生物': 2, '劳动': 2, '历史': 2, '道德与法治': 2})
        self.assertEqual(len({r[13] for r in self.main} | {r[7] for r in self.review}), 80)
        for route in routes:
            assigned = [r for r in self.review if r[:3] == route[:3]]
            self.assertEqual([r[7] for r in assigned], route[17:19])
            for r in assigned:
                self.assertEqual(int(r[1]), ANCHORS[r[0]][3])
                self.assertLessEqual(max(int(r[17]), int(r[18])), int(r[1]))

    def test_student_prompts_and_diagrams(self):
        self.assertEqual(Counter(r[6] for r in self.review), {'单选': 44, '数值': 2})
        self.assertEqual([r[0] for r in self.review if r[14]], ['V154', 'V158'])
        for name, key, prompt, note in [('index', self.main, 14, 17), ('review', self.review, 8, 13)]:
            html = self.files[f'student/{name}.html'].decode()
            self.assertNotRegex(html, r'答案|teacher/|(?:light|field)\.html|https?://|<script src| checked\b')
            blocks = [b.partition('</fieldset>')[0] for b in html.split('<fieldset>')[1:]]
            self.assertEqual(len(blocks), len(key))
            for r, block in zip(key, blocks, strict=True):
                self.assertIn(escape(r[prompt]), block)
                self.assertNotIn(escape(r[note]), html)
                if name == 'index':
                    figure = self.bank[r[13]].get('figure')
                    self.assertEqual(block.count('<svg'), int(bool(figure)))
                    if figure:
                        self.assertEqual(r[0], 'V158')
                        self.assertIn(escape(figure['caption']), block)
                else:
                    self.assertEqual(block.count('<svg'), int(bool(r[14])))
                    self.assertEqual('type="number"' in block, r[6] == '数值')
                    if r[6] == '数值':
                        expected = {'V079': ['300', '', '0'], 'V055': ['3', '种', '0']}
                        self.assertEqual(r[10:13], expected[r[0]])


if __name__ == '__main__':
    unittest.main()
