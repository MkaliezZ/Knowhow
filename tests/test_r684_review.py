import csv
import json
from pathlib import Path
import unittest
import runpy

ROOT = Path(__file__).resolve().parents[1]
REVIEW = ROOT / 'handoff/R684'
check = runpy.run_path(str(REVIEW / 'verify.py'))['check']


class ReviewTests(unittest.TestCase):
    def setUp(self):
        self.rows = json.loads((REVIEW / 'review.json').read_bytes())
        from zipfile import ZipFile
        import io
        with ZipFile(ROOT / 'handoff/R683/Knowhow-R683-handoff.zip') as z:
            with z.open('review/smartedu.csv') as source:
                self.inventory = list(csv.reader(io.TextIOWrapper(source, encoding='utf-8-sig')))

    def test_review_scope(self):
        from collections import Counter
        check(self.rows, self.inventory)
        self.assertEqual(Counter(r['subject'] for r in self.rows),
                         {'物理': 23, '化学': 9, '生物学': 20, '地理': 15, '地理图册': 25})
        self.assertEqual(Counter(r['slide'] for r in self.rows), {6: 3, 9: 3, 10: 83, 11: 2, 12: 1})
        self.assertEqual(Counter(r['subject'] for r in self.rows if r['printed'] is None),
                         {'生物学': 4, '化学': 1})
        for key in ('first_sha256', 'sha256', 'observation'):
            self.assertEqual(len({r[key] for r in self.rows}), 92)
        for row in self.rows:
            self.assertEqual(row['catalog_grade'], '高中年级')
            self.assertIsNone(row['grade'])
            if row['printed'] is not None:
                self.assertGreater(row['printed'], 0)
            self.assertEqual(row['first_slide'], 1)

    def test_catalog_does_not_assign_a_numeric_grade(self):
        self.rows[0]['grade'] = 10
        with self.assertRaisesRegex(ValueError, 'numeric grade'):
            check(self.rows, self.inventory)

    def test_missing_duplicate_and_wrong_volume(self):
        for rows in [self.rows[:-1], [self.rows[1], *self.rows[1:]],
                     [dict(self.rows[0], volume='必修 第二册'), *self.rows[1:]]]:
            with self.assertRaises(ValueError):
                check(rows, self.inventory)

    def test_shared_asset_substitution(self):
        shared = [r for r in self.rows if '/assets_document.t/' in r['first']]
        self.assertEqual(len(shared), 6)
        self.assertEqual(sorted(r['subject'] for r in shared), ['地理图册'] * 5 + ['物理'])
        for field in ['first', 'reference', 'sha256', 'first_sha256', 'observation']:
            with self.subTest(field=field):
                original = shared[0][field]
                shared[0][field] = shared[1][field]
                with self.assertRaisesRegex(ValueError, 'Changed page evidence'):
                    check(self.rows, self.inventory)
                shared[0][field] = original

    def test_wrong_slide_or_printed_page(self):
        for key in ('printed', 'slide', 'first_slide'):
            with self.subTest(key=key), self.assertRaisesRegex(ValueError, 'Changed page evidence'):
                check([dict(self.rows[0], **{key: self.rows[0][key] + 1}), *self.rows[1:]], self.inventory)

    def test_check_against_directory_index(self):
        index = {(r['book'], r[key]): r[field] for r in self.rows
                 for key, field in [('first_slide', 'first'), ('slide', 'reference')]}
        check(self.rows, self.inventory, index=index)
        index.popitem()
        with self.assertRaisesRegex(ValueError, 'Catalog mismatch'):
            check(self.rows, self.inventory, index=index)

    def test_reject_corrupt_image(self):
        from tempfile import TemporaryDirectory
        with TemporaryDirectory() as directory:
            root = Path(directory)
            (root / (self.rows[0]['book'] + '-1.jpg')).write_bytes(b'wrong')
            with self.assertRaisesRegex(ValueError, 'Image mismatch'):
                check(self.rows, self.inventory, root)

    def test_do_not_infer_printed_numbers_from_image_order(self):
        row = next(r for r in self.rows if r['printed'] is None)
        row['printed'] = row['slide']
        with self.assertRaisesRegex(ValueError, 'Changed page evidence'):
            check(self.rows, self.inventory)

    def test_archive_contains_the_verified_sources(self):
        from zipfile import ZipFile
        with ZipFile(REVIEW / 'Knowhow-R684-handoff.zip') as z:
            self.assertIsNone(z.testzip())
            self.assertEqual(set(z.namelist()), {'README.md', 'review.json', 'verify.py'})
            for name in z.namelist():
                self.assertEqual(z.read(name), (REVIEW / name).read_bytes())
