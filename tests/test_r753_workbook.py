"""Exercise the downloaded R753 workbook, including diagrams on numeric items."""
from collections import Counter
import csv
from html import escape
from io import StringIO
from pathlib import Path
from runpy import run_path
import unittest
from zipfile import ZipFile

from check_r753_sessions import ANCHORS, ROOT, read, records


HERE = Path(__file__).resolve().parents[1] / 'handoff/R753'
BUILD = run_path(str(HERE / 'build.py'))


def rows(data):
    return list(csv.reader(StringIO(data.decode('utf-8-sig'))))


class ScienceGeographyWorkbook(unittest.TestCase):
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
        self.assertIn('href="tide.html"', self.files['index.html'].decode())
        self.assertIn('教师参考答案', self.files['tide.html'].decode())

    def test_originals_stay_open(self):
        name = 'teacher/originals.csv'
        with ZipFile(BUILD['PREV'] / 'Knowhow-R752-handoff.zip') as archive:
            previous = rows(archive.read(name))
        current = rows(self.files[name])
        self.assertEqual(len(current) - 1, 227)
        self.assertEqual([r[:12] for r in current], [r[:12] for r in previous])
        changed = [b for a, b in zip(previous, current, strict=True) if a != b]
        self.assertEqual([r[0] for r in changed], sorted(ANCHORS))
        self.assertTrue(all(not r[10] and r[16] == 'R753' for r in changed))
        pending = {r[0]: r for r in current[1:] if not r[10]}
        self.assertEqual(len(pending), 200)
        self.assertEqual(sum(bool(r[16]) for r in pending.values()), 43)
        protected = read(HERE.parent / 'R749/priority.json')['items']
        self.assertEqual([x['id'] for x in protected], ['V109'] + [f'V{i}' for i in range(224, 244)])
        for item in protected:
            self.assertEqual(pending[item['id']][4], item['topic'])
        self.assertFalse(BUILD['load']('priority')['counts_as_original_page'])
        self.assertEqual(BUILD['load']('priority')['confirmed_activities'], [])
        paper = BUILD['load']('paper')
        self.assertEqual((paper['id'], paper['printed'], paper['pdf']), ('V055', None, None))

    def test_pages_and_standards(self):
        sources = rows(self.files['teacher/sources.csv'])[1:]
        teacher = self.files['index.html'].decode()
        for group in self.groups:
            code = group['id']
            page, leaf, grade = ANCHORS[code]
            self.assertIn('student/review.html#' + code, teacher)
            first, *_, standard = [r for r in sources if r[0] == code]
            self.assertEqual(first[3:5], [str(page), str(leaf)])
            self.assertEqual(first[6:], [group['reference'], group['sources'][0]['sha256']])
            clause, = group['standard_sources']
            self.assertEqual(standard[1], '课标')
            self.assertEqual(standard[3:5], [str(clause['printed']), str(clause['pdf'] or '')])
            pair = [r for r in self.main if r[0] == code]
            self.assertEqual([r[13] for r in pair], group['questions'])
            for r in pair:
                self.assertEqual(r[2:6], [str(grade)] * 4)
                self.assertEqual(r[8], str(page))
                self.assertEqual(r[14], self.bank[r[13]]['prompt'])
                self.assertEqual(r[22], group['reference'])

    def test_linked_practice(self):
        links = BUILD['load']('links')
        self.assertEqual(len(links), 2)
        live = read(ROOT / 'content/subjects/geography.json')['links']
        for link in links:
            self.assertEqual(live.count(link), 1)
        routes = rows(self.files['teacher/routes.csv'])[1:]
        self.assertEqual(Counter(r[2] for r in routes), {'同科': 6, '跨科': 5})
        self.assertEqual(Counter(r[4] for r in self.review), {'地理': 10, '科学': 6, '物理': 4, '生物': 2})
        self.assertEqual(len({r[13] for r in self.main} | {r[7] for r in self.review}), 34)
        for route in routes:
            assigned = [r for r in self.review if r[:3] == route[:3]]
            self.assertEqual([r[7] for r in assigned], route[17:19])
            for r in assigned:
                self.assertEqual(int(r[1]), ANCHORS[r[0]][2])
                self.assertLessEqual(max(int(r[17]), int(r[18])), int(r[1]))

    def test_student_prompts_and_diagrams(self):
        self.assertEqual(Counter(r[6] for r in self.review), {'单选': 21, '数值': 1})
        self.assertEqual([r[0] for r in self.review if r[14]], ['V050', 'V058', 'V059'])
        for name, key, prompt, note in [('index', self.main, 14, 17), ('review', self.review, 8, 13)]:
            html = self.files[f'student/{name}.html'].decode()
            self.assertNotRegex(html, r'答案|teacher/|tide\.html|https?://|<script src| checked\b')
            blocks = [b.partition('</fieldset>')[0] for b in html.split('<fieldset>')[1:]]
            self.assertEqual(len(blocks), len(key))
            for r, block in zip(key, blocks, strict=True):
                self.assertIn(escape(r[prompt]), block)
                self.assertNotIn(escape(r[note]), html)
                if name == 'review':
                    self.assertEqual(block.count('<svg'), int(bool(r[14])))
                    if r[14]:
                        self.assertIn('<title>' + escape(r[14], quote=False) + '</title>', block)
                    if r[6] == '数值':
                        self.assertEqual(r[0], 'V058')
                        self.assertEqual(r[10:13], ['6', '株/m²', '0'])
                        self.assertIn('type="number"', block)


if __name__ == '__main__':
    unittest.main()
