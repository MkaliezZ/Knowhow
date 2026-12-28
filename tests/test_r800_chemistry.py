"""Cross-check senior chemistry against the two original registration lists."""
from collections import Counter, defaultdict
import csv
import json
import os
from pathlib import Path
from runpy import run_path
import unittest

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R800'
V = run_path(str(HERE / 'verify.py'))
EVIDENCE = os.getenv('R800_EVIDENCE')


def rows(name):
    with (HERE / name).open(encoding='utf-8-sig', newline='') as f:
        return list(csv.DictReader(f))


class ChemistryEvidence(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.books = rows('books.csv')
        cls.folios = rows('folios.csv')
        cls.index = json.loads(V['INDEX'].read_bytes())
        cls.leaves = defaultdict(list)
        for r in cls.folios:
            cls.leaves[r['教材编号'][:6], int(r['文件页或图号'])].append(r)

    def test_distinct_pages_and_links(self):
        self.assertEqual(V['index'](self.books, self.folios), self.index)
        self.assertEqual((len(self.books), len(self.folios), len(self.leaves)), (19, 1615, 1300))
        self.assertEqual(sum(bool(r['整册地址']) for r in self.books), 11)
        self.assertEqual(Counter(map(len, self.leaves.values())), {1: 1022, 2: 242, 3: 35, 4: 1})
        self.assertEqual(Counter(v[0]['页码核查'] for v in self.leaves.values()),
                         {'PDF页边': 1252, '书影目视': 8, '目录与邻页': 35, '卷末独立图版': 5})
        self.assertEqual(len({r['补充书影'] or r['原登记'] for r in self.folios}), 1330)
        self.assertEqual(len(V['support'](self.books, self.folios)), 17)
        self.assertEqual(sum(int(r['有题入口数']) for r in self.folios), 1437)
        self.assertEqual(sum(int(r['引用数']) for r in self.folios), 1886)
        for (_, n), group in self.leaves.items():
            for r in group:
                p = self.index[r['原登记']]
                self.assertEqual(p['pdf'], n if p['url'] else None)
                self.assertEqual(p['printed'], int(r['书中页'] or 0))
                self.assertEqual(p.get('note', ''), r['复核说明'])
                self.assertTrue(p.get('scan', r['原登记']).endswith(f'/image/{n}.jpg'))

    def test_original_sources_and_supplementary_readings(self):
        counts = Counter()
        matched = set()
        for file in ('subjects/chemistry.json', 'curriculum.json'):
            data = json.loads((ROOT / 'content' / file).read_bytes())
            for t in data['topics']:
                if t['subject'] != '化学':
                    continue
                for e in t.get('editions', []):
                    ref = e.get('reference', '')
                    if e.get('grade', t['grade']) < 10:
                        self.assertNotIn(ref, self.index)
                        continue
                    if '.ykt.cbern.com.cn/' in ref or ref.startswith('https://jks-ai.bdfz.net/'):
                        kind = 'scan' if '/image/' in ref else 'package' if '/pdf.pdf#' in ref else 'mirror'
                    elif e['name'] == '人教版（2017课标）':
                        kind = 'printing'
                    else:
                        self.assertNotIn(ref, self.index)
                        continue
                    page = self.index[ref]
                    matched.add(ref)
                    counts[kind] += 1
                    if kind in ('printing', 'package'):
                        self.assertNotEqual(page['url'], ref)
                        self.assertEqual(int(ref.split('#page=')[1]), page['pdf'])
                        self.assertIn('403' if kind == 'package' else '节起页', page['note'])
                    if kind == 'printing':
                        self.assertFalse(e.get('diagnostic_questions'))
        self.assertEqual(matched, set(self.index))
        self.assertEqual(counts, {'scan': 1188, 'mirror': 620, 'package': 28, 'printing': 50})
        V['previous'](self.books, self.folios)
        printings = rows('printings.csv')
        self.assertEqual(len({r['原文件SHA-256'] for r in printings}), 3)
        self.assertEqual(sum(int(r['引用数']) for r in printings), 50)

    def test_unnumbered_plates_are_not_file_pages(self):
        empty = {k for k, group in self.leaves.items() if not group[0]['书中页']}
        self.assertEqual(empty, {('3502fe', 138), ('5cd190', 138), ('07f7d6', 138),
                                 ('b82cef', 114), ('c561d8', 162)})
        for key, number in [(('604993', 171), '164'), (('ec8efb', 141), '135')]:
            row = self.leaves[key][0]
            self.assertEqual((row['书中页'], row['页码核查']), (number, '目录与邻页'))
            self.assertIn('横排元素周期表未印页码', row['复核说明'])
        original = self.leaves['ea2d16', 9][0]
        self.assertEqual((original['书中页'], original['页码核查']), ('2', 'PDF页边'))
        self.assertIn('缺页脚', original['复核说明'])

    def test_reject_false_anchors(self):
        for key, change in [(('5cd190', 138), {'书中页': '138'}),
                            (('604993', 171), {'页码核查': 'PDF页边', '复核说明': ''}),
                            (('b82cef', 14), {'复核说明': ''}),
                            (('ea2d16', 9), {'整册对应页': ''})]:
            original = self.leaves[key][0]
            with self.subTest(key=key), self.assertRaises(ValueError):
                V['index'](self.books, [r | change if r is original else r for r in self.folios])

    if EVIDENCE:
        def test_replay(self):
            V['previous'](self.books, self.folios, Path(EVIDENCE))
            V['BASE']['check_files'](Path(EVIDENCE), self.books, self.folios, V['support'](self.books, self.folios))


if __name__ == '__main__':
    unittest.main()
