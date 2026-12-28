"""Check page evidence independently of the senior physics reader."""
from collections import Counter, defaultdict
import csv
import json
import os
from pathlib import Path
from runpy import run_path
import unittest

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R799'
V = run_path(str(HERE / 'verify.py'))
EVIDENCE = os.environ.get('R799_EVIDENCE')


def rows(name):
    with (HERE / name).open(encoding='utf-8-sig', newline='') as f:
        return list(csv.DictReader(f))


class SeniorPhysicsSources(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.books, cls.folios = rows('books.csv'), rows('folios.csv')
        cls.pages = json.loads((ROOT / 'content/textbooks/physics-senior-pages.json').read_bytes())
        cls.leaves = defaultdict(list)
        for r in cls.folios:
            cls.leaves[r['教材编号'], int(r['文件页或图号'])].append(r)

    def test_index_and_registration_counts(self):
        self.assertEqual(V['index'](self.books, self.folios), self.pages)
        self.assertEqual((len(self.books), len(self.folios), len(self.leaves)), (41, 1838, 1541))
        self.assertEqual(sum(bool(b['整册地址']) for b in self.books), 15)
        self.assertEqual(sum(bool(g[0]['整册对应页']) for g in self.leaves.values()), 1513)
        self.assertEqual(sum(int(r['引用数']) for r in self.folios), 2423)
        self.assertEqual(sum(int(r['有题入口数']) for r in self.folios), 1790)
        self.assertEqual(Counter(map(len, self.leaves.values())), {1: 1281, 2: 224, 3: 35, 4: 1})
        self.assertEqual({(uid[:6], n) for (uid, n), group in self.leaves.items()
                          if not any(int(r['有题入口数']) for r in group)}, {('73d776', 18), ('a7c660', 11)})
        images = set()
        for (uid, n), group in self.leaves.items():
            self.assertEqual(len({r['原图SHA-256'] or r['补图SHA-256'] for r in group}), 1)
            for r in group:
                page = self.pages[r['原登记']]
                self.assertEqual(page['printed'], int(r['书中页']))
                self.assertEqual(page['url'], r['整册对应页'] or None)
                self.assertEqual(page['pdf'], n if r['整册对应页'] else None)
                self.assertEqual(page.get('scan', ''), r['补充书影'])
                for url in [r['原登记'], r['补充书影']]:
                    if '/image/' in url:
                        self.assertTrue(url.endswith(f'/image/{n}.jpg'))
                        self.assertIn(uid if uid != V['LEGACY_PATH'] else 'assets_document', url)
                        images.add(url)
        self.assertEqual(len(images), 1636)

    def test_visible_numbers_and_inferred_pages(self):
        counts = Counter(group[0]['页码核查'] for group in self.leaves.values())
        self.assertEqual(counts, {'PDF页边': 1432, '书影目视': 37, '目录与邻页': 24, '相邻页': 47, '目录与重号': 1})
        extra = {(i['book'], i['leaf']) for i in V['extra_pages'](self.books, self.folios)}
        self.assertEqual(len(extra), 18)
        for (uid, n), group in self.leaves.items():
            r = group[0]
            if r['页码核查'] == '目录与邻页':
                self.assertTrue(any(u == uid and m < n for u, m in extra))
            if r['页码核查'] in ('相邻页', '目录与邻页'):
                self.assertTrue(any((uid, n+d) in self.leaves
                                    and int(self.leaves[uid, n+d][0]['书中页']) == int(r['书中页'])+d
                                    and self.leaves[uid, n+d][0]['页码核查'] in ('书影目视', 'PDF页边')
                                    for d in (-2, -1, 1, 2)), (uid, n))

    def test_duplicate_folio_and_revised_scan(self):
        intro = V['INTRO']
        for n, number, text in [(4, '1', '绪论单独编页'), (14, '1', '页脚实印 3'), (16, '3', '')]:
            row = self.leaves[intro, n][0]
            self.assertEqual(row['书中页'], number)
            self.assertIn(text, row['复核说明'])
        old = self.leaves[V['HARDWARE'], 11][0]
        self.assertNotEqual(old['原图SHA-256'], old['补图SHA-256'])
        self.assertIn('选择性必修6', old['复核说明'])
        self.assertIn('图 1-3', old['复核说明'])
        for change in [{'补充书影': '', '补图SHA-256': ''}, {'书中页': '35'}, {'有题入口数': '1'}]:
            with self.assertRaises(ValueError):
                V['index'](self.books, [r | change if r is old else r for r in self.folios])

    def test_ranges_and_cross_file_questions(self):
        topics, bank = V['catalog']()
        self.assertIn('physics.inertia.q4', bank)
        self.assertIn(bank['physics.inertia.q4']['topic'], topics)
        for (prefix, n), number in {('2de54e', 114): 109, ('2109c2', 132): 127,
                                    ('2ee7d7', 103): 98, ('427544', 56): 47}.items():
            matching = [r for r in self.folios if r['教材编号'].startswith(prefix)
                        and int(r['文件页或图号']) == n]
            self.assertEqual({int(r['书中页']) for r in matching}, {number})

    @unittest.skipUnless(EVIDENCE, 'set R799_EVIDENCE to replay original files')
    def test_original_files(self):
        V['check_files'](Path(EVIDENCE), self.books, self.folios, V['extra_pages'](self.books, self.folios))


if __name__ == '__main__':
    unittest.main()
