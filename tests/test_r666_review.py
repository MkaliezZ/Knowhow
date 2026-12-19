import csv
import json
from pathlib import Path
import unittest
import runpy

ROOT = Path(__file__).resolve().parents[1]
REVIEW = ROOT / 'handoff/R666'
check = runpy.run_path(str(REVIEW / 'verify.py'))['check']


class ReviewTests(unittest.TestCase):
    def setUp(self):
        self.rows = json.loads((REVIEW / 'review.json').read_bytes())
        from zipfile import ZipFile
        import io
        with ZipFile(ROOT / 'handoff/R665/Knowhow-R665-handoff.zip') as z:
            with z.open('review/smartedu.csv') as source:
                self.inventory = list(csv.reader(io.TextIOWrapper(source, encoding='utf-8-sig')))

    def test_inventory_and_page_choices(self):
        from collections import Counter
        check(self.rows, self.inventory)
        self.assertEqual(Counter((r['subject'], r['stage']) for r in self.rows), {
            ('英语', '小学'): 31, ('英语', '初中（五•四学制）'): 7,
            ('地理', '初中（五•四学制）'): 2, ('地理图册', '初中（五•四学制）'): 2,
        })
        self.assertCountEqual([(r['subject'], r['printed']) for r in self.rows if r['slide'] == 11],
                              [('地理', 7), ('地理图册', 7), ('英语', 2), ('英语', 2)])
        self.assertCountEqual([r['book'][:8] for r in self.rows if r['book'] not in r['reference']],
                              ['befa8908', 'cdee1c54'])

    def test_same_title_cannot_replace_a_record(self):
        books = [r for r in self.rows if r['edition'] == '鲁教版' and r['volume'] == '上册']
        self.assertEqual(len(books), 3)
        books[1].update(books[0])
        with self.assertRaises(ValueError):
            check(self.rows, self.inventory)

    def test_require_exact_catalog_url(self):
        index = {(r['book'], r[key]): r[field] for r in self.rows
                 for key, field in [('first_slide', 'first'), ('slide', 'reference')]}
        check(self.rows, self.inventory, index=index)
        row = next(r for r in self.rows if r['book'].startswith('befa8908'))
        row['reference'] = row['reference'].replace('3b9217f1', 'befa8908')
        with self.assertRaisesRegex(ValueError, 'Catalog mismatch'):
            check(self.rows, self.inventory, index=index)

    def test_page_metadata(self):
        for field, bad in [('first_slide', 2), ('printed', 0), ('slide', 11),
                           ('sha256', 'bad'), ('observation', '')]:
            with self.subTest(field=field), self.assertRaises(ValueError):
                check([{**self.rows[0], field: bad}, *self.rows[1:]], self.inventory)
