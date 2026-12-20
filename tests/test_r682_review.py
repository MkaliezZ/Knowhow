import csv
import json
from pathlib import Path
import unittest
import runpy

ROOT = Path(__file__).resolve().parents[1]
REVIEW = ROOT / 'handoff/R682'
check = runpy.run_path(str(REVIEW / 'verify.py'))['check']


class ReviewTests(unittest.TestCase):
    def setUp(self):
        self.rows = json.loads((REVIEW / 'review.json').read_bytes())
        from zipfile import ZipFile
        import io
        with ZipFile(ROOT / 'handoff/R681/Knowhow-R681-handoff.zip') as z:
            with z.open('review/smartedu.csv') as source:
                self.inventory = list(csv.reader(io.TextIOWrapper(source, encoding='utf-8-sig')))

    def test_review_scope(self):
        from collections import Counter
        check(self.rows, self.inventory)
        self.assertEqual(Counter((r['subject'], r['volume'].split()[0]) for r in self.rows),
                         {('数学', '必修'): 12, ('数学', '选择性必修'): 14,
                          ('英语', '必修'): 17, ('英语', '选择性必修'): 24})
        self.assertEqual(Counter(r['slide'] for r in self.rows), {10: 47, 11: 19, 12: 1})
        for key in ('first_sha256', 'sha256', 'observation'):
            self.assertEqual(len({r[key] for r in self.rows}), 67)
        for row in self.rows:
            self.assertEqual(row['catalog_grade'], '高中年级')
            self.assertIsNone(row['grade'])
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
        self.assertEqual(len(shared), 10)
        self.assertTrue(all(r['subject'] == '英语' for r in shared))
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
