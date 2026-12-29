"""Independent counts for textbook leaves, references and evidence in R798."""
from collections import Counter, defaultdict
import csv
import json
import os
from pathlib import Path
from runpy import run_path
import unittest

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R798'
V = run_path(str(HERE / 'verify.py'))
EVIDENCE = os.environ.get('R798_EVIDENCE')


def rows(name):
    with (HERE / name).open('r', encoding='utf-8-sig', newline='') as f:
        return list(csv.DictReader(f))


class BiologySources(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.books = rows('books.csv')
        cls.folios = rows('folios.csv')
        cls.index = json.loads((ROOT / 'content/textbooks/biology-pages.json').read_bytes())
        cls.leaves = defaultdict(list)
        for f in cls.folios:
            cls.leaves[f['教材编号'], int(f['文件页或图号'])].append(f)

    def test_unique_pages_and_materials(self):
        self.assertEqual((len(self.books), len(self.folios), len(self.leaves)), (38, 1787, 1649))
        self.assertEqual(len({r['教材编号'] for r in self.books}), 38)
        self.assertEqual(sum(bool(r['整册地址']) for r in self.books), 11)
        self.assertEqual(V['index'](self.books, self.folios), self.index)
        self.assertEqual(sum(bool(p['url']) for p in self.index.values() if p.get('scan')), 965)
        self.assertEqual(sum(int(r['有题入口数']) for r in self.folios), 1806)
        self.assertEqual(sum(int(r['引用数']) for r in self.folios), 2066)
        self.assertEqual(sum(len(group) > 1 for group in self.leaves.values()), 138)
        self.assertEqual(sum(bool(group[0]['整册对应页']) for group in self.leaves.values()), 1308)
        for (uid, n), group in self.leaves.items():
            with self.subTest(uid=uid, n=n):
                hashes = {x['补图SHA-256'] or x['原图SHA-256'] for x in group}
                self.assertEqual(len(hashes), 1)
                self.assertNotIn('', hashes)
                self.assertTrue(any(int(x['有题入口数']) for x in group))
                for x in group:
                    page = self.index[x['原登记']]
                    self.assertEqual(page['printed'], int(x['书中页'] or 0))
                    self.assertEqual(page['pdf'], n if x['整册对应页'] else None)
                    self.assertEqual(page['url'], x['整册对应页'] or None)
                    self.assertIn(f'/{uid}.t/', page.get('scan', x['原登记']))
                    self.assertTrue(page.get('scan', x['原登记']).endswith(f'/image/{n}.jpg'))

    def test_openings_and_differences(self):
        V['check_contents'](self.folios, None)
        openings = {(uid[:6], n) for (uid, n), group in self.leaves.items()
                    if group[0]['页码核查'] == '目录后导问'}
        self.assertEqual(openings, {('405270', 9), ('75de4c', 5), ('f4e7eb', 5)})
        distinct = {(uid[:6], n): group[0] for (uid, n), group in self.leaves.items()}
        self.assertEqual(len(distinct), 1649)
        for key, row in distinct.items():
            mode = row['页码核查']
            if mode == '目录后导问':
                self.assertEqual(row['书中页'], '')
                self.assertIn('未印页码', row['复核说明'])
            elif mode in ('目录与邻页', '相邻页'):
                next_row = distinct[key[0], key[1] + 1]
                self.assertEqual(int(next_row['书中页']), int(row['书中页']) + 1)
                self.assertIn(next_row['页码核查'], ('PDF页边', '书影目视'))
            else:
                self.assertIn(mode, ('书影目视', 'PDF页边'))
                self.assertGreater(int(row['书中页']), 0)
        for n, p, term in [(17, 12, '玉米'), (87, 82, '消化系统'), (99, 94, '支气管')]:
            row = distinct['75de4c', n]
            self.assertIn(term, row['复核说明'])
            self.assertEqual(int(row['书中页']), p)
            self.assertTrue(row['整册对应页'].endswith(f'#page={n}'))

    def test_reject_wrong_leaf_grade_or_scan(self):
        for column, value in [('书中页', '199'), ('原登记', 'https://example.org/a'),
                              ('文件页或图号', '1'), ('引用数', '1000'), ('页码核查', '附图序号')]:
            with self.subTest(column=column), self.assertRaises(ValueError):
                V['index'](self.books, [self.folios[0] | {column: value}, *self.folios[1:]])
        with self.assertRaises(ValueError):
            V['index']([self.books[0] | {'年级': '10'}, *self.books[1:]], self.folios)
        with self.assertRaises(ValueError):
            V['index'](self.books, self.folios[:-1])
        left, _ = next(group for group in self.leaves.values() if len(group) == 2)
        bad = left | {'原图SHA-256' if left['原图SHA-256'] else '补图SHA-256': 'a' * 64}
        with self.assertRaises(ValueError):
            V['index'](self.books, [bad if x is left else x for x in self.folios])

    def test_unscored_passages(self):
        items = json.loads(V['PASSAGES'].read_bytes())
        self.assertEqual(json.loads(json.dumps(V['passages']())), items)
        self.assertEqual(len(items), 11)
        entries = [entry for book in items.values() for entry in book.values()]
        self.assertEqual(Counter(row['scope'] for row in entries), {'direct': 12, 'context': 1})
        self.assertEqual(sum(len(row['supplements']) for row in entries), 4)
        science = items['science.control-variables']['0']
        self.assertEqual([(p['printed'], p['pdf']) for p in [science, *science['supplements']]],
                         [(60, 62), (59, 61), (61, 63)])
        self.assertTrue(all(not row['previous'].get('diagnostic_questions') for row in entries))

    @unittest.skipUnless(EVIDENCE, 'Optional local source comparison')
    def test_all_original_files(self):
        V['check_contents'](self.folios, Path(EVIDENCE))
        V['PREV']['check_files'](Path(EVIDENCE), self.books, self.folios)


if __name__ == '__main__':
    unittest.main()
