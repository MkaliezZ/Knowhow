"""Check the senior geography source register independently of the workbook."""
from collections import Counter, defaultdict
import csv
import json
import os
from pathlib import Path
from runpy import run_path
import unittest

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R800'
VERIFY = run_path(str(HERE / 'geography.py'))


def table(name):
    with (HERE / name).open(encoding='utf-8-sig', newline='') as source:
        return list(csv.DictReader(source))


class GeographySources(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.books = table('geo-books.csv')
        cls.rows = table('geo-folios.csv')
        cls.pages = json.loads((ROOT / 'content/textbooks/geography-senior-pages.json').read_bytes())
        cls.leaves = defaultdict(list)
        for row in cls.rows:
            cls.leaves[row['教材编号'], int(row['文件页或图号'])].append(row)

    def test_catalog(self):
        self.assertEqual(VERIFY['index'](self.books, self.rows), self.pages)
        self.assertEqual((len(self.books), len(self.rows), len(self.leaves)), (50, 925, 741))
        self.assertEqual(sum('图册' in b['平台题名'] for b in self.books), 25)
        self.assertEqual(sum(bool(b['整册地址']) for b in self.books), 10)
        self.assertEqual(sum(int(r['引用数']) for r in self.rows), 1127)
        self.assertEqual(sum(int(r['有题入口数']) for r in self.rows), 896)
        self.assertEqual(Counter(map(len, self.leaves.values())), {1: 566, 2: 166, 3: 9})
        self.assertTrue(all(any(int(r['有题入口数']) for r in g) for g in self.leaves.values()))
        topics, bank = VERIFY['catalog']()
        es = list(VERIFY['senior'](topics))
        self.assertEqual(Counter(g for _, _, _, g in es), {10: 375, 11: 702, 12: 50})
        self.assertEqual(sum(t['grade'] < 10 for t, _, _, _ in es), 27)
        self.assertEqual(len({t['id'] for t, _, _, _ in es}), 696)
        pairs = set()
        for t, i, e, _ in es:
            self.assertIs(t['editions'][i], e)
            self.assertIn(e['reference'], self.pages)
            if ids := e.get('diagnostic_questions'):
                self.assertEqual([bank[q]['topic'] for q in ids], [t['id']] * 2)
                self.assertNotEqual(*ids)
                pairs.add(tuple(ids))
        self.assertEqual((len(pairs), len({q for pair in pairs for q in pair})), (831, 1649))

    def test_distinct_urls_same_version(self):
        scans, legacy = set(), {}
        for (uid, n), group in self.leaves.items():
            self.assertEqual(len({r['原图SHA-256'] or r['补图SHA-256'] for r in group}), 1)
            for r in group:
                ref = r['原登记']
                page = self.pages[ref]
                self.assertEqual(page['printed'], int(r['书中页']))
                self.assertEqual(page['url'], r['整册对应页'] or None)
                self.assertEqual(page['pdf'], n if page['url'] else None)
                self.assertEqual(page.get('scan', ''), r['补充书影'])
                self.assertEqual(page.get('note', ''), r['复核说明'])
                url = page.get('scan', ref)
                self.assertTrue(url.endswith(f'/image/{n}.jpg'))
                scans.add(url)
                if 'assets_document.t/' in url:
                    self.assertEqual(n, 10)
                    legacy[uid] = url.split('/zh-CN/')[1].split('/')[0]
                else:
                    self.assertIn(uid, url)
        self.assertEqual((len(scans), len(legacy), len(set(legacy.values()))), (775, 5, 5))
        blocked = [page for ref, page in self.pages.items() if '.pkg/pdf.pdf' in ref]
        self.assertEqual(sorted(p['pdf'] for p in blocked), [55, 56, 60])
        for page in blocked:
            self.assertIn('403', page['note'])
            self.assertIn('b3a159', page['scan'])
            self.assertTrue(page['url'].startswith('https://jks-ai.bdfz.net/pdf/b3a159'))

    def test_page_evidence_and_missing_art(self):
        modes = Counter(group[0]['页码核查'] for group in self.leaves.values())
        self.assertEqual(modes, {'PDF页边': 656, '书影目视': 40, '双版目视': 7,
                                 '目录与邻页': 3, '相邻页': 35})
        for (uid, n), group in self.leaves.items():
            r = group[0]
            note = r['复核说明']
            if r['页码核查'] in ('相邻页', '目录与邻页'):
                self.assertTrue('未印页码' in note or '图面上不可辨' in note)
                self.assertEqual('目录' in note, r['页码核查'] == '目录与邻页')
                self.assertTrue(any((uid, n + d) in self.leaves
                                    and self.leaves[uid, n + d][0]['页码核查'] == 'PDF页边'
                                    and int(self.leaves[uid, n + d][0]['书中页']) == int(r['书中页']) + d
                                    for d in (-1, 1)))
            if r['页码核查'] == '书影目视':
                self.assertFalse(r['整册对应页'])
                self.assertFalse(r['整页相关系数'])
                self.assertTrue(r['原图SHA-256'])
            if r['整页相关系数'] and float(r['整页相关系数']) < .75:
                self.assertIn('书影', note)
                self.assertIn('PDF', note)
        expected = {('e2c5fb', 21): '前寒武纪', ('e2c5fb', 24): '新生代',
                    ('373d48', 64): '湿季', ('8452d2', 92): '京杭运河',
                    ('f07377', 93): '粉色区域', ('283ad3', 34): '目录',
                    ('db7e6c', 60): '图面上不可辨', ('e720c3', 109): '图面上不可辨'}
        for (prefix, number), phrase in expected.items():
            leaf = next(g for (u, n), g in self.leaves.items() if u.startswith(prefix) and n == number)
            for r in leaf:
                self.assertIn(phrase, r['复核说明'])

    def test_reject_missing_duplicate_mislabelled_or_mixed_records(self):
        from unittest.mock import patch
        index = VERIFY['index']
        registry = VERIFY['registry']()
        # Parse the large topic files once. Only the CSV input varies in this test.
        with patch.dict(index.__globals__, registry=lambda: registry):
            for books, rows in [(self.books[1:], self.rows), (self.books + self.books[:1], self.rows),
                                (self.books, self.rows[:-1]), (self.books, self.rows + self.rows[-1:])]:
                with self.assertRaises(ValueError):
                    index(books, rows)
            for key, value in [('年级', '8'), ('记录SHA-256', 'bad'), ('平台题名', '必修'),
                               ('核对页数', '100'), ('平台记录', self.books[1]['平台记录'])]:
                with self.subTest(field=key), self.assertRaises(ValueError):
                    index([self.books[0] | {key: value}] + self.books[1:], self.rows)
            original = next(r for r in self.rows if r['补充书影'] and r['复核说明'])
            for key, value in [('有题入口数', '19'), ('教材编号', self.books[0]['教材编号']),
                               ('文件页或图号', '999'), ('书中页', '0'), ('复核说明', ''),
                               ('整册对应页', ''), ('补图SHA-256', ''), ('补充书影', ''),
                               ('补充书影', original['补充书影'].replace('/image/', '/img/'))]:
                with self.subTest(field=key), self.assertRaises(ValueError):
                    index(self.books, [r | {key: value} if r is original else r for r in self.rows])
            legacy = [r for r in self.rows if 'assets_document.t' in r['原登记']]
            with self.assertRaises(ValueError):
                index([b | {'书影版本': legacy[1]['原登记'].split('/zh-CN/')[1].split('/')[0]}
                       if b['教材编号'] == legacy[0]['教材编号'] else b for b in self.books], self.rows)

    if os.environ.get('R800_EVIDENCE'):
        def test_originals(self):
            VERIFY['check_files'](Path(os.environ['R800_EVIDENCE']) / 'geo', self.books, self.rows)


if __name__ == '__main__':
    unittest.main()
