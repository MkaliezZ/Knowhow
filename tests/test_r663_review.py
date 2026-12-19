import csv
import json
from pathlib import Path
import unittest
import runpy

ROOT = Path(__file__).resolve().parents[1]
REVIEW = ROOT / 'handoff/R663'
check = runpy.run_path(str(REVIEW / 'verify.py'))['check']


class ReviewTests(unittest.TestCase):
    def setUp(self):
        self.rows = json.loads((REVIEW / 'review.json').read_bytes())
        ids = {r['book'] for r in self.rows}
        with (ROOT / 'content/textbooks/smartedu-core-493379552.csv').open(encoding='utf-8-sig') as f:
            self.inventory = [r + ['0'] for r in csv.reader(f) if r[0] in ids]

    def test_inventory_and_exceptions(self):
        check(self.rows, self.inventory)
        self.assertEqual(sum(r['grade'] == 6 for r in self.rows), 13)
        self.assertEqual(sum('五•四' in r['stage'] for r in self.rows), 3)
        spread = next(r for r in self.rows if r['book'].startswith('48f56576'))
        self.assertEqual(spread['printed'], 10)

    def test_same_title_cannot_replace_a_record(self):
        pair = [r for r in self.rows if r['edition'] == '北京版' and
                r['grade'] == 5 and r['volume'] == '上册']
        self.assertEqual(len(pair), 2)
        pair[1].update(pair[0])
        with self.assertRaises(ValueError):
            check(self.rows, self.inventory)

    def test_page_metadata(self):
        for field, bad in [('first_slide', 2), ('printed', 0), ('slide', 11),
                           ('sha256', 'bad'), ('observation', '')]:
            with self.subTest(field=field), self.assertRaises(ValueError):
                check([{**self.rows[0], field: bad}, *self.rows[1:]], self.inventory)
