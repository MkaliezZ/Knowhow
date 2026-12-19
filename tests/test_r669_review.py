import csv
import json
from pathlib import Path
import unittest
import runpy

ROOT = Path(__file__).resolve().parents[1]
REVIEW = ROOT / 'handoff/R669'
check = runpy.run_path(str(REVIEW / 'verify.py'))['check']


class ReviewTests(unittest.TestCase):
    def setUp(self):
        self.rows = json.loads((REVIEW / 'review.json').read_bytes())
        from zipfile import ZipFile
        import io
        with ZipFile(ROOT / 'handoff/R668/Knowhow-R668-handoff.zip') as z:
            with z.open('review/smartedu.csv') as source:
                self.inventory = list(csv.reader(io.TextIOWrapper(source, encoding='utf-8-sig')))

    def test_inventory_and_page_choices(self):
        from collections import Counter
        check(self.rows, self.inventory)
        self.assertEqual(Counter((r['subject'], r['stage']) for r in self.rows), {
            ('英语', '初中'): 18, ('英语', '初中（五•四学制）'): 5,
            ('数学', '初中'): 14, ('数学', '初中（五•四学制）'): 2,
        })
        self.assertEqual(Counter(r['slide'] for r in self.rows), {10: 23, 11: 15, 14: 1})
        self.assertEqual(len({r['sha256'] for r in self.rows}), 38)

    def test_same_image_cannot_replace_a_record(self):
        books = [r for r in self.rows if r['edition'] == '北师大版' and r['volume'] == '下册']
        self.assertEqual(len(books), 2)
        self.assertEqual(books[0]['sha256'], books[1]['sha256'])
        self.assertNotEqual(books[0]['reference'], books[1]['reference'])
        books[1].update(books[0])
        with self.assertRaises(ValueError):
            check(self.rows, self.inventory)

    def test_require_exact_catalog_url(self):
        index = {(r['book'], r[key]): r[field] for r in self.rows
                 for key, field in [('first_slide', 'first'), ('slide', 'reference')]}
        check(self.rows, self.inventory, index=index)
        self.rows[0]['reference'] = self.rows[2]['reference']
        with self.assertRaisesRegex(ValueError, 'Catalog mismatch'):
            check(self.rows, self.inventory, index=index)

    def test_page_metadata(self):
        for field, bad in [('first_slide', 2), ('printed', 0), ('printed', 3), ('slide', 10),
                           ('sha256', 'bad'), ('observation', '')]:
            with self.subTest(field=field), self.assertRaises(ValueError):
                check([{**self.rows[0], field: bad}, *self.rows[1:]], self.inventory)
