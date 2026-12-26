"""Keep R751's source identity, grade boundaries and offline worksheets reproducible."""
from collections import Counter
import csv
from html import escape
from io import StringIO
import json
from pathlib import Path
from runpy import run_path
import unittest
from zipfile import ZipFile


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R751'
BUILD = run_path(str(HERE / 'build.py'))
load = BUILD['load']


def rows(data):
    return list(csv.reader(StringIO(data.decode('utf-8-sig'))))


class R751Review(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.files = BUILD['documents']()
        cls.groups = {p['id']: p for p in load('pages') + load('alternates')}

    def test_download(self):
        with ZipFile(BUILD['PACK']) as archive:
            self.assertEqual(archive.namelist(), sorted(self.files))
            for name, data in self.files.items():
                self.assertEqual(archive.read(name), data, name)
                if name.endswith('.csv'):
                    head, *body = rows(data)
                    self.assertTrue(body and all(len(r) == len(head) for r in body), name)
        self.assertEqual((HERE / 'review.csv').read_bytes(), self.files['review.csv'])
        self.assertEqual({k for k in self.files if k.startswith('student/')},
                         {'student/index.html', 'student/review.html'})

    def test_article_and_alternates_have_separate_columns(self):
        with ZipFile(HERE.parent / 'R750/Knowhow-R750-handoff.zip') as archive:
            old = rows(archive.read('teacher/originals.csv'))
        new = rows(self.files['teacher/originals.csv'])
        self.assertEqual({b[0] for a, b in zip(old, new, strict=True) if a != b}, self.groups.keys())
        self.assertEqual([r[0] for r in new[1:] if not r[10]], [p['id'] for p in load('remaining')])
        self.assertEqual(sum(bool(r[16]) and not r[10] for r in new[1:]), 35)
        for a, b in zip(old[1:], new[1:], strict=True):
            if b[0] in self.groups:
                p = self.groups[b[0]]
                if b[0] == 'V132':
                    self.assertEqual((a[:5], a[8], a[12:]), (b[:5], b[8], b[12:]))
                    self.assertEqual(b[5:8], ['已配同页题组', '2293', p['location']])
                    self.assertEqual(b[9:12], [p['reference'], 'R751', '1'])
                else:
                    self.assertEqual(a[:12], b[:12])
                    self.assertEqual(b[12:], [p['name'], p['volume'], str(p['printed']),
                                              p['reference'], 'R751', p['location']])

    def test_biology_original_and_synthetic_data(self):
        p = self.groups['V132']
        evidence = load('evidence')
        self.assertEqual((evidence['first'], evidence['last'], evidence['pages']), (2293, 2302, 10))
        self.assertEqual(evidence['pdf_sha256'], 'cfe05d7f9761a978c66d176861321a9de3a9a626253a33d1837ed76765214a5e')
        self.assertEqual(evidence['abstract']['sha256'],
                         '416ba0e76bf91bbb5729b87b879f52a20be51faf167c5de97168275287effe34')
        self.assertEqual(p['reference'], 'https://esajournals.onlinelibrary.wiley.com/doi/pdf/10.1002/ecy.1460#page=1')
        self.assertIn('27859077', p['reader'])
        self.assertIn('10.1002/ecy.1679', p['sources'][4]['url'])
        self.assertFalse(evidence['erratum']['printed_page_verified'])
        clause, = p['standard_sources']
        self.assertEqual((clause['printed'], clause['pdf']), (25, 28))
        self.assertIn('2.3.1', p['section'])
        clauses = json.loads((ROOT / 'content/standards/biology.json').read_bytes())[p['standard']]
        match, = [c for c in clauses if c['section'] == p['section']]
        self.assertTrue(set(p['questions']) <= set(match['questions']))
        pack = json.loads((ROOT / 'content/subjects/biology.json').read_bytes())
        topic, = [t for t in pack['topics'] if t['id'] == p['topic']]
        placements = [e for e in topic['editions'] if e.get('diagnostic_questions') == p['questions']]
        self.assertEqual(len(placements), 2)
        self.assertEqual(sum(e.get('reference') == p['reference'] for e in placements), 1)
        basic, transfer = [r for r in rows(self.files['teacher/answers.csv']) if r[0] == 'V132']
        self.assertEqual([basic[13], transfer[13]], p['questions'])
        self.assertIn('相同', basic[14])
        self.assertIn('较接近甲地块', basic[16])
        self.assertIn('虚构', transfer[14])
        self.assertIn('另一项需单独判断', transfer[16])

    def test_review_grade_and_separate_keys(self):
        main = rows(self.files['teacher/answers.csv'])[1:]
        review = rows(self.files['teacher/review-answers.csv'])[1:]
        self.assertEqual(len({r[7] for r in review} | {r[13] for r in main}), 30)
        self.assertEqual(Counter(r[2] for r in review), {'同科': 10, '跨科': 10})
        self.assertEqual(Counter(r[6] for r in review), {'单选': 16, '数值': 4})
        self.assertEqual({tuple(r[10:12]) for r in review if r[6] == '数值'},
                         {('60', '%'), ('0.3', 'mol/L'), ('10', 'J'), ('5', '小时')})
        teacher = self.files['index.html'].decode()
        for code in self.groups:
            self.assertEqual(teacher.count(f'href="student/review.html#{code}"'), 1)
            subset = [r for r in review if r[0] == code]
            self.assertEqual(Counter(r[2] for r in subset), {'同科': 2, '跨科': 2})
            self.assertEqual({r[1] for r in subset}, {'11' if code == 'V132' else '12'})
        for name, key, col, size in [('index', main, 13, 10), ('review', review, 7, 20)]:
            html = self.files[f'student/{name}.html'].decode()
            self.assertEqual(html.count('<fieldset>'), size)
            self.assertEqual(len(key), size)
            self.assertNotRegex(html, r'答案|teacher/|https?://|<script src| checked\b')
            for r in key:
                self.assertIn(escape(r[col + 1]), html)
                self.assertNotIn(r[col], html)
                self.assertNotIn(escape(r[17 if name == 'index' else 13]), html)
        page = self.files['student/review.html'].decode()
        self.assertEqual(page.count('type="number"'), 4)
        self.assertEqual(page.count('<svg'), 2)


if __name__ == '__main__':
    unittest.main()
