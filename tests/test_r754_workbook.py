"""Exercise the downloaded R754 workbook, including version and grade boundaries."""
from collections import Counter
import csv
from html import escape
from io import StringIO
from pathlib import Path
from runpy import run_path
import unittest
from zipfile import ZipFile

from check_r754_sessions import BIOLOGY, COMPUTING, SCIENCE, read, records


HERE = Path(__file__).resolve().parents[1] / 'handoff/R754'
ANCHORS = SCIENCE | COMPUTING | BIOLOGY
BUILD = run_path(str(HERE / 'build.py'))


def rows(data):
    return list(csv.reader(StringIO(data.decode('utf-8-sig'))))


class ScienceBiologyComputingWorkbook(unittest.TestCase):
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
        self.assertEqual(teacher.count('href="choices.html"'), 3)
        self.assertIn('href="index.html"', self.files['choices.html'].decode())
        self.assertIn('href="river.html"', teacher)
        self.assertIn('href="index.html"', self.files['river.html'].decode())
        self.assertIn('href="teacher/priority.csv"', teacher)

    def test_originals_and_alternates(self):
        name = 'teacher/originals.csv'
        with ZipFile(BUILD['PREV'] / 'Knowhow-R753-handoff.zip') as archive:
            previous = rows(archive.read(name))
        current = rows(self.files[name])
        self.assertEqual(len(current) - 1, 227)
        self.assertEqual([b[0] for a, b in zip(previous, current, strict=True) if a != b], sorted(ANCHORS))
        for a, b in zip(previous, current, strict=True):
            code = b[0]
            if code in SCIENCE or code in BIOLOGY:
                self.assertEqual(a[:5] + a[8:9] + a[12:], b[:5] + b[8:9] + b[12:])
                self.assertEqual(b[5:7], ['已配同页题组', str(ANCHORS[code][0])])
                self.assertEqual((b[10], b[16]), ('R754', {'V178': 'R750', 'V179': 'R748'}.get(code, '')))
            elif code in COMPUTING:
                self.assertEqual(a[:12], b[:12])
                self.assertEqual((b[6], b[10], b[14], b[16]), ('', '', str(COMPUTING[code][0]), 'R754'))
        pending = {r[0]: r for r in current[1:] if not r[10]}
        self.assertEqual(len(pending), 194)
        self.assertEqual(sum(bool(r[16]) for r in pending.values()), 44)
        self.assertEqual(set(pending), {p['id'] for p in BUILD['load']('remaining')})
        self.assertEqual(sum(bool(r[6]) for r in current[1:]), 28)

    def test_priority_evidence(self):
        data = self.files['teacher/priority.csv']
        self.assertEqual((HERE / 'priority.csv').read_bytes(), data)
        checklist = rows(data)[1:]
        self.assertEqual([r[0] for r in checklist], ['V109'] + [f'V{i}' for i in range(224, 244)])
        catalog = read(HERE.parent / 'R749/priority.json')['items']
        for row, item in zip(checklist, catalog, strict=True):
            self.assertEqual(row[4:6], [item['topic'], item.get('activity', '')])
            self.assertTrue(row[6].startswith('https://') and row[8] and not row[7])
        pep, ratio = BUILD['load']('pep'), BUILD['load']('ratio')
        self.assertEqual(pep['confirmed_activities'], [])
        self.assertFalse(pep['counts_as_original_page'] or ratio['counts_as_original_page'])
        self.assertIsNone(ratio['printed'])
        self.assertTrue(all(not s['printed'] and not s['pdf'] for s in ratio['sources']))
        evidence = [s for record in pep['new_exclusions'] for s in record['sources']]
        self.assertEqual(len(evidence), 11)
        for src in evidence + ratio['sources']:
            self.assertRegex(src['sha256'], r'^[0-9a-f]{64}$')
            self.assertTrue(src['locator'] and src['url'].startswith('https://'))

    def test_primary_review(self):
        data = BUILD['load']('primary')
        original = {r['id']: r for r in BUILD['load']('pages') if r['subject'] == '科学'}
        self.assertEqual({p['id'] for p in data['pages']}, original.keys())
        excluded = {p['id'] for p in data['excluded']}
        self.assertEqual(len(excluded), 15)
        self.assertTrue(excluded <= {r['id'] for r in BUILD['load']('remaining')})
        self.assertEqual(data['scope']['ids'], len(original) + len(excluded))

    def test_pages_and_standards(self):
        sources = rows(self.files['teacher/sources.csv'])[1:]
        teacher = self.files['index.html'].decode()
        for group in self.groups:
            code = group['id']
            page, leaf, grade, main = ANCHORS[code]
            self.assertEqual('student/review.html#' + code in teacher, code != 'V136')
            first, *rest = [r for r in sources if r[0] == code]
            self.assertEqual(first[3:6], [str(page), str(leaf), ''] if code not in COMPUTING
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

    def test_linked_practice(self):
        routes = rows(self.files['teacher/routes.csv'])[1:]
        self.assertEqual(Counter(r[2] for r in routes), {'同科': 7, '跨科': 4})
        self.assertEqual(Counter(r[4] for r in self.review), {'信息科技': 6, '科学': 4, '语文': 4, '生物': 4, '地理': 2, '道德与法治': 2})
        self.assertEqual(len({r[13] for r in self.main} | {r[7] for r in self.review}), 40)
        for route in routes:
            assigned = [r for r in self.review if r[:3] == route[:3]]
            self.assertEqual([r[7] for r in assigned], route[17:19])
            for r in assigned:
                self.assertEqual(int(r[1]), ANCHORS[r[0]][3])
                self.assertLessEqual(max(int(r[17]), int(r[18])), int(r[1]))

    def test_student_prompts_and_diagrams(self):
        self.assertEqual(Counter(r[6] for r in self.review), {'单选': 21, '数值': 1})
        self.assertEqual([r[0] for r in self.review if r[14]], [])
        for name, key, prompt, note in [('index', self.main, 14, 17), ('review', self.review, 8, 13)]:
            html = self.files[f'student/{name}.html'].decode()
            self.assertNotRegex(html, r'答案|teacher/|(?:choices|river)\.html|https?://|<script src| checked\b')
            blocks = [b.partition('</fieldset>')[0] for b in html.split('<fieldset>')[1:]]
            self.assertEqual(len(blocks), len(key))
            for r, block in zip(key, blocks, strict=True):
                self.assertIn(escape(r[prompt]), block)
                self.assertNotIn(escape(r[note]), html)
                if name == 'review':
                    self.assertEqual(block.count('<svg'), int(bool(r[14])))
                    self.assertEqual('type="number"' in block, r[6] == '数值')
                    if r[6] == '数值':
                        self.assertEqual(r[0], 'V139')
                        self.assertEqual(r[10:13], ['18', '条', '0'])


if __name__ == '__main__':
    unittest.main()
