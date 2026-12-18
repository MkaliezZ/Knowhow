import csv
import json
from pathlib import Path
import unittest
import runpy

ROOT = Path(__file__).resolve().parents[1]
REVIEW = ROOT / 'handoff/R658'
check = runpy.run_path(str(REVIEW / 'verify.py'))['check']


class ReviewTests(unittest.TestCase):
    def setUp(self):
        self.rows = json.loads((REVIEW / 'review.json').read_bytes())
        ids = {r['book'] for r in self.rows}
        with (ROOT / 'content/textbooks/smartedu-core-493379552.csv').open(encoding='utf-8-sig') as f:
            self.inventory = [r + ['0'] for r in csv.reader(f) if r[0] in ids]

    def test_inventory_and_exceptions(self):
        check(self.rows, self.inventory)
        self.assertEqual(sum(r['grade'] == 4 for r in self.rows), 10)
        self.assertEqual(sum('五•四' in r['stage'] for r in self.rows), 4)
        self.assertCountEqual([r['edition'] for r in self.rows if r['slide'] == 14],
                              ['接力社版'] * 3 + ['鲁科版'])

    def test_same_title_cannot_replace_a_record(self):
        self.rows[-1] = self.rows[-2]
        with self.assertRaises(ValueError):
            check(self.rows, self.inventory)

    def test_missing_cover_is_not_inferred(self):
        next(r for r in self.rows if r['first_slide'] == 2)['first_slide'] = 1
        with self.assertRaises(ValueError):
            check(self.rows, self.inventory)
