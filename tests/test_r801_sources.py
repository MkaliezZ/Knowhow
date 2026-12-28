"""Audit the senior biology folios without re-rendering the original books."""
from collections import Counter, defaultdict
import csv
import json
from pathlib import Path
from runpy import run_path
import unittest
from unittest.mock import patch


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R801'
CHECK = run_path(str(HERE / 'verify.py'))
PDF = 'https://jks-ai.bdfz.net/pdf/'


def table(name):
    with (HERE / name).open(encoding='utf-8-sig', newline='') as file:
        return list(csv.DictReader(file))


class SeniorBiologySources(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.books = table('books.csv')
        cls.rows = table('folios.csv')
        cls.extra = json.loads((HERE / 'support.json').read_bytes())
        cls.pages = json.loads((ROOT / 'content/textbooks/biology-senior-pages.json').read_bytes())
        cls.registry = CHECK['registry']()
        cls.leaves = defaultdict(list)
        for r in cls.rows:
            cls.leaves[r['教材编号'][:6], int(r['文件页或图号'])].append(r)

    def test_catalog_and_cross_volume_reading_names(self):
        self.assertEqual(CHECK['index'](self.books, self.rows), self.pages)
        self.assertEqual((len(self.books), len(self.rows), len(self.leaves)), (30, 889, 774))
        self.assertEqual(len({b['整册SHA-256'] for b in self.books}), 30)
        self.assertEqual(len({b['记录SHA-256'] for b in self.books}), 30)
        for b in self.books:
            self.assertEqual(b['平台题名'], '普通高中教科书·生物学' + b['册次'])
            self.assertEqual(b['整册地址'], PDF + b['教材编号'])
        alias = '人教版（高中选修跨册阅读）'
        self.assertEqual({b['教材编号'][:6]: b['年级'] for b in self.books if b['教材'] == '人教版、' + alias},
                         {'9d5225': '10、12', 'f89f03': '10、12', '825baa': '11、12', 'ec6ab1': '11、12'})
        # A cross-volume reading is not necessarily a grade 12 registration.
        grades, cross, refs = Counter(), Counter(), Counter()
        for path in ('curriculum.json', 'subjects/biology.json'):
            for t in json.loads((ROOT / 'content' / path).read_bytes())['topics']:
                if t['subject'] != '生物':
                    continue
                for e in t.get('editions', []):
                    grade, ref = e.get('grade', t['grade']), e.get('reference') or ''
                    if grade < 10 or '年级' in e['volume'] or '数学' in e['name']:
                        continue
                    if not (ref.startswith(PDF) or '.ykt.cbern.com.cn/' in ref):
                        continue
                    grades[grade] += 1
                    refs[ref] += 1
                    if e['name'] == alias:
                        cross[self.pages[ref]['url'][len(PDF):][:6], grade] += 1
        self.assertEqual(grades, {10: 439, 11: 719, 12: 34})
        self.assertEqual(refs, {r['原登记']: int(r['引用数']) for r in self.rows})
        self.assertEqual(cross, {('825baa', 12): 16, ('9d5225', 12): 10, ('f89f03', 12): 6,
                                 ('ec6ab1', 12): 2, ('ec6ab1', 11): 2})

    def test_scan_and_pdf_point_to_the_same_leaf(self):
        self.assertEqual(Counter(map(len, self.leaves.values())), {1: 660, 2: 113, 3: 1})
        scans, versions = {}, defaultdict(set)
        for (_, n), rows in self.leaves.items():
            self.assertEqual(len({r['原图SHA-256'] or r['补图SHA-256'] for r in rows}), 1)
            for r in rows:
                ref, uid = r['原登记'], r['教材编号']
                link = f'{PDF}{uid}#page={n}'
                self.assertEqual(r['整册对应页'], link)
                page = self.pages[ref]
                self.assertEqual((page['url'], page['pdf'], page['printed']), (link, n, int(r['书中页'])))
                self.assertEqual(page.get('note', ''), r['复核说明'])
                self.assertEqual(page.get('scan', ''), r['补充书影'])
                self.assertEqual(bool(r['原图SHA-256']), ref != link)
                self.assertEqual(bool(r['补图SHA-256']), ref == link)
                scan = page.get('scan', ref)
                self.assertIn('/assets/' + uid + '.t/zh-CN/', scan)
                self.assertTrue(scan.endswith(f'/transcode/image/{n}.jpg'))
                versions[uid].add(scan.split('/zh-CN/')[1].split('/')[0])
                scans[scan] = r['原图SHA-256'] or r['补图SHA-256']
        self.assertEqual(sum('scan' in page for page in self.pages.values()), 420)
        self.assertTrue(all(len(stamps) == 1 for stamps in versions.values()))
        self.assertEqual((len(scans), len(set(scans.values()))), (775, 774))
        # File page 95 has an original PDF URL and two mirrors of one image.
        mirrors = {r['原登记'].split('-ndr.')[0] for r in self.leaves['f89f03', 95] if r['原图SHA-256']}
        self.assertEqual(mirrors, {'https://r1', 'https://r3'})
        self.assertEqual(CHECK['support'](self.books, self.rows), self.extra)
        extras = {(x['book'][:6], x['leaf']) for x in self.extra}
        self.assertEqual(len(extras), 25)
        self.assertFalse(extras & self.leaves.keys())
        for x in self.extra:
            self.assertIn(x['url'].split('/zh-CN/')[1].split('/')[0], versions[x['book']])

    def test_opener_evidence_is_distinct_from_visible_pagination(self):
        by_mode = {k: rows[0]['页码核查'] for k, rows in self.leaves.items()}
        self.assertEqual(Counter(by_mode.values()), {'PDF页边': 592, '整册目视': 144, '目录与邻页': 38})
        starts = {'245453': (6, 25, 64, 103), '825baa': (10, 30, 56, 90),
                  '9d5225': (10, 24, 48, 70, 84, 118), 'ec6ab1': (10, 24, 52, 74, 98),
                  'f89f03': (10, 26, 50, 72, 88, 108), '2c09fb': (9, 25, 51, 77, 103),
                  '3a133c': (6,), '72db80': (6,), '4c47b8': (9,)}
        inferred = {(u, n) for u, ns in starts.items() for n in ns}
        inferred.update(('2c09fb', n + 1) for n in starts['2c09fb'])
        self.assertEqual({k for k, v in by_mode.items() if v == '目录与邻页'}, inferred)
        support = {(x['book'][:6], x['leaf']) for x in self.extra}
        for u, n in inferred:
            row = self.leaves[u, n][0]
            self.assertIn('未印页码', row['复核说明'])
            step = 2 if u == '4c47b8' or (u, n + 1) in inferred else 1
            if u in ('3a133c', '72db80', '4c47b8'):
                self.assertEqual(int(row['书中页']), 1)
                self.assertTrue({(u, n - 2), (u, n + step)} <= support)
                self.assertIn(f'第 {n + step} 图实印 {1 + step}', row['复核说明'])
            else:
                nxt = self.leaves[u, n + step][0]
                self.assertEqual(int(nxt['书中页']), int(row['书中页']) + step)
                self.assertNotEqual(nxt['页码核查'], '目录与邻页')
        for key, p in [(('dff90a', 36), 31), (('1b4815', 10), 5),
                       (('290467', 9), 2), (('fd607d', 10), 3)]:
            self.assertEqual(by_mode[key], '整册目视')
            self.assertEqual(int(self.leaves[key][0]['书中页']), p)
        for key, term in [(('245453', 25), '草原'), (('ec6ab1', 81), '箭头'),
                          (('fd607d', 10), '图标'), (('1da143', 10), '图标')]:
            self.assertIn(term, self.leaves[key][0]['复核说明'])

    def test_nonconsecutive_ranges(self):
        jumps, volumes = defaultdict(list), Counter()
        for ref, records in self.registry[1].items():
            uid, n = CHECK['address'](ref)
            u = uid[:6]
            for _, _, pages, _ in records:
                if len(pages) < 2:
                    continue
                volumes[u] += 1
                for p in pages:
                    self.assertEqual(int(self.leaves[u, n + p - pages[0]][0]['书中页']), p)
                if pages != list(range(pages[0], pages[-1] + 1)):
                    jumps[u].append(pages)
        self.assertEqual(volumes, {'9d5225': 44, 'f89f03': 44, 'ec6ab1': 51, '825baa': 57})
        self.assertEqual({u: sorted(pp) for u, pp in jumps.items()}, {
            '9d5225': [[47, 48, 101], [77, 78, 81]], 'ec6ab1': [[6, 9, 10]],
            'f89f03': [[54, 55, 64], [69, 72, 73], [108, 112, 113]],
            '825baa': [[3, 5, 6], [23, 28], [86, 107]]})
        for invalid in ('第 0 页', '第 2–5、5 页', '第 7、5–6 页', '第 10–8 页', '第 201 页', '图号 3'):
            with self.subTest(location=invalid), self.assertRaises(ValueError):
                CHECK['folios'](invalid)

    def test_reject_bad_catalog_and_swapped_images(self):
        index = CHECK['index']
        with patch.dict(index.__globals__, registry=lambda: self.registry):
            for books, rows in [(self.books[1:], self.rows), (self.books + self.books[:1], self.rows),
                                (self.books, self.rows[:-1]), (self.books, self.rows + self.rows[-1:])]:
                with self.assertRaises(ValueError):
                    index(books, rows)
            alias = next(b for b in self.books if b['教材编号'].startswith('825baa'))
            for field, value in [('教材', '人教版'), ('年级', '11'), ('平台文件标识', ''),
                                 ('整册地址', self.books[0]['整册地址']), ('整册SHA-256', 'wrong')]:
                with self.subTest(field=field), self.assertRaises(ValueError):
                    index([b | {field: value} if b is alias else b for b in self.books], self.rows)
            target = next(r for r in self.rows if r['补充书影'] and r['页码核查'] == '目录与邻页')
            for field, value in [('页码核查', 'PDF页边'), ('复核说明', ''), ('文件页或图号', '1'),
                                 ('书中页', '0'), ('整册对应页', self.rows[0]['整册对应页']),
                                 ('补充书影', self.rows[0]['原登记']), ('补图SHA-256', ''),
                                 ('整页相关系数', 'NaN')]:
                with self.subTest(field=field), self.assertRaises(ValueError):
                    index(self.books, [r | {field: value} if r is target else r for r in self.rows])
        support = CHECK['support']
        for bad in (self.extra[1:], self.extra[:1] + self.extra[:-1],
                    [self.extra[0] | {'similarity': .1}] + self.extra[1:]):
            with patch.dict(support.__globals__, read=lambda path: bad), self.assertRaises(ValueError):
                support(self.books, self.rows)


if __name__ == '__main__':
    unittest.main()
