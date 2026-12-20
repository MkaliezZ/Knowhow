import csv
import json
from pathlib import Path
import unittest
import runpy

ROOT = Path(__file__).resolve().parents[1]
REVIEW = ROOT / 'handoff/R679'
check = runpy.run_path(str(REVIEW / 'verify.py'))['check']


class ReviewTests(unittest.TestCase):
    def setUp(self):
        self.rows = json.loads((REVIEW / 'review.json').read_bytes())
        from zipfile import ZipFile
        import io
        with ZipFile(ROOT / 'handoff/R678/Knowhow-R678-handoff.zip') as z:
            with z.open('review/smartedu.csv') as source:
                self.inventory = list(csv.reader(io.TextIOWrapper(source, encoding='utf-8-sig')))

    def test_inventory_and_page_choices(self):
        from collections import Counter
        check(self.rows, self.inventory)
        self.assertEqual(Counter((r['subject'], r['stage']) for r in self.rows), {
            ('数学', '初中'): 17, ('数学', '初中（五•四学制）'): 2,
            ('英语', '初中'): 5, ('英语', '初中（五•四学制）'): 1,
            ('物理', '初中'): 8, ('物理', '初中（五•四学制）'): 2,
            ('化学', '初中'): 6, ('化学', '初中（五•四学制）'): 2,
        })
        self.assertEqual(Counter(r['slide'] for r in self.rows), {10: 35, 11: 7, 13: 1})
        self.assertEqual(len({r['sha256'] for r in self.rows}), 43)
        english = next(r for r in self.rows if r['subject'] == '英语'
                       and r['edition'] == '科普版' and r['volume'] == '下册')
        self.assertEqual((english['slide'], english['printed']), (13, 2))

    def test_physics_editions(self):
        books = [r for r in self.rows if r['subject'] == '物理' and r['edition'].startswith('北师大版')]
        self.assertEqual(len(books), 3)
        for key in ('edition', 'book', 'first_sha256', 'sha256', 'observation'):
            self.assertEqual(len({r[key] for r in books}), 3)
        books[0]['first'] = books[1]['first']
        with self.assertRaisesRegex(ValueError, 'Wrong asset'):
            check(self.rows, self.inventory)

    def test_matching_page_numbers_cannot_replace_another_book(self):
        books = [r for r in self.rows if r['subject'] == '数学'
                 and (r['slide'], r['printed']) == (10, 3)]
        self.assertGreaterEqual(len(books), 2)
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
        self.rows[0]['reference'] = self.rows[1]['reference']
        with self.assertRaisesRegex(ValueError, 'Catalog mismatch'):
            check(self.rows, self.inventory, index=index)

    def test_shared_asset_path_requires_exact_catalog_url(self):
        row = next(r for r in self.rows if '闫金铎' in r['edition'])
        for key in ('first', 'reference'):
            original = row[key]
            row[key] = original.replace('1725005785017', '1725005785018')
            with self.subTest(key=key), self.assertRaisesRegex(ValueError, 'Wrong asset'):
                check(self.rows, self.inventory)
            row[key] = original

    def test_page_metadata(self):
        for field, bad in [('first_slide', 2), ('printed', 0), ('printed', 3), ('slide', 11),
                           ('sha256', 'bad'), ('observation', '')]:
            with self.subTest(field=field), self.assertRaises(ValueError):
                check([{**self.rows[0], field: bad}, *self.rows[1:]], self.inventory)

    def test_reject_swapped_image_hashes(self):
        from tempfile import TemporaryDirectory
        import hashlib
        with TemporaryDirectory() as directory:
            images = Path(directory)
            for row in self.rows:
                for n, key in [(1, 'first_sha256'), (row['slide'], 'sha256')]:
                    file = images / f"{row['book']}-{n}.jpg"
                    data = file.name.encode()
                    file.write_bytes(data)
                    row[key] = hashlib.sha256(data).hexdigest()
            check(self.rows, self.inventory, images)
            self.rows[0]['sha256'] = self.rows[1]['sha256']
            with self.assertRaisesRegex(ValueError, 'Image mismatch'):
                check(self.rows, self.inventory, images)
