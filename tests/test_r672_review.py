import csv
import json
from pathlib import Path
import unittest
import runpy

ROOT = Path(__file__).resolve().parents[1]
REVIEW = ROOT / 'handoff/R672'
check = runpy.run_path(str(REVIEW / 'verify.py'))['check']


class ReviewTests(unittest.TestCase):
    def setUp(self):
        self.rows = json.loads((REVIEW / 'review.json').read_bytes())
        from zipfile import ZipFile
        import io
        with ZipFile(ROOT / 'handoff/R671/Knowhow-R671-handoff.zip') as z:
            with z.open('review/smartedu.csv') as source:
                self.inventory = list(csv.reader(io.TextIOWrapper(source, encoding='utf-8-sig')))

    def test_inventory_and_page_choices(self):
        from collections import Counter
        check(self.rows, self.inventory)
        self.assertEqual(Counter((r['subject'], r['stage']) for r in self.rows), {
            ('地理', '初中'): 4,
            ('地理图册', '初中'): 16, ('地理图册', '初中（五•四学制）'): 2,
            ('生物学', '初中'): 8, ('生物学', '初中（五•四学制）'): 2,
        })
        self.assertEqual(Counter(r['slide'] for r in self.rows), {10: 22, 11: 8, 12: 2})
        self.assertEqual(len({r['sha256'] for r in self.rows}), 32)
        for row in self.rows:
            if row['edition'] == '济南版':
                self.assertEqual((row['slide'], row['printed']), (12, 3))
            if row['subject'] == '地理图册':
                self.assertEqual(row['printed'], row['slide'] - 4)

    def test_matching_page_numbers_cannot_replace_another_atlas(self):
        books = [r for r in self.rows if r['subject'] == '地理图册' and r['slide'] == 11]
        self.assertEqual(len(books), 6)
        books[0]['reference'] = books[1]['reference']
        with self.assertRaisesRegex(ValueError, 'Wrong asset'):
            check(self.rows, self.inventory)

    def test_reject_duplicate_catalog_id(self):
        self.rows[1].update(self.rows[0])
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
        for field, bad in [('first_slide', 2), ('printed', 0), ('printed', 3), ('slide', 11),
                           ('sha256', 'bad'), ('observation', '')]:
            with self.subTest(field=field), self.assertRaises(ValueError):
                check([{**self.rows[0], field: bad}, *self.rows[1:]], self.inventory)
