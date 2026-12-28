"""Rebuild the junior geography index and challenge ambiguous page evidence offline."""
from collections import Counter, defaultdict
import hashlib
import json
import os
from pathlib import Path
import re
from runpy import run_path
import tempfile
import unittest
from unittest.mock import patch
from urllib.parse import urlsplit


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R796'
VERIFY = run_path(str(HERE / 'verify.py'))
INDEX = ROOT / 'content/textbooks/geography-pages.json'


def mirror(url):
    return re.sub(r'//r[123]-', '//r2-' if '//r1-' in url else '//r1-', url)


class GeographySources(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.books, cls.folios = (VERIFY['table'](HERE / f) for f in ('books.csv', 'folios.csv'))
        cls.by_id = {b['教材编号']: b for b in cls.books}
        cls.by_ref = {r['原登记']: r for r in cls.folios}
        cls.pages = json.loads(INDEX.read_bytes())
        cls.leaves = defaultdict(list)
        for r in cls.folios:
            cls.leaves[r['教材编号'], int(r['文件页或图号'])].append(r)

    def leaf(self, prefix, number):
        row, = [r for (uid, n), rows in self.leaves.items() if uid.startswith(prefix) and n == number
                for r in rows]
        return row

    def test_rebuild_and_coverage(self):
        pages = VERIFY['index'](self.books, self.folios)
        self.assertEqual(pages, self.pages)
        text = json.dumps(pages, ensure_ascii=False, indent=2, sort_keys=True) + '\n'
        self.assertEqual(text.encode(), INDEX.read_bytes())
        self.assertEqual((len(self.books), len(self.by_id), len(self.folios), len(self.by_ref)),
                         (76, 76, 1671, 1671))
        self.assertEqual(Counter(b['年级'] for b in self.books), {'6': 6, '7': 38, '8': 32})
        self.assertEqual(sum(bool(b['整册地址']) for b in self.books), 14)
        self.assertEqual(Counter(u for u, _ in self.leaves), {u: int(b['核对页数']) for u, b in self.by_id.items()})
        self.assertEqual(Counter(map(len, self.leaves.values())), {1: 1459, 2: 106})
        self.assertEqual(sum('scan' in p for p in pages.values()), 841)
        self.assertEqual(sum(not p['url'] for p in pages.values()), 265)
        for key, rows in self.leaves.items():
            self.assertTrue(any(int(r['有题入口数']) for r in rows), key)
            if len(rows) == 2:
                pdf, jpg = sorted(rows, key=lambda r: r['原登记'].endswith('.jpg'))
                self.assertEqual(urlsplit(pdf['补充书影']).path, urlsplit(jpg['原登记']).path)
                self.assertEqual(pdf['补图SHA-256'], jpg['原图SHA-256'])
                self.assertEqual(pdf['原登记'], jpg['整册对应页'])

    def test_placements_and_grades(self):
        refs, paired, grades = Counter(), Counter(), Counter()
        for file in ('subjects/geography.json', 'curriculum.json'):
            pack = json.loads((ROOT / 'content' / file).read_bytes())
            counts = Counter()
            for t in pack['topics']:
                if t['subject'] != '地理':
                    continue
                for e in t['editions']:
                    g, ref = e.get('grade', t['grade']), e['reference']
                    if g not in (6, 7, 8):
                        self.assertNotIn(ref, self.pages)
                        continue
                    record = self.by_ref[ref]
                    b = self.by_id[record['教材编号']]
                    self.assertEqual((b['教材'], b['册次'], int(b['年级'])), (e['name'], e['volume'], g))
                    pair = bool(e.get('diagnostic_questions'))
                    counts[pair] += 1
                    grades[g, pair] += 1
                    refs[ref] += 1
                    paired[ref] += pair
            self.assertEqual(counts, {True: 6, False: 3} if file == 'curriculum.json'
                             else {True: 1648, False: 167})
        self.assertEqual(grades, {(6, True): 92, (7, True): 814, (8, True): 748,
                                  (7, False): 95, (8, False): 75})
        self.assertEqual(refs.keys(), self.by_ref.keys())
        for ref, row in self.by_ref.items():
            self.assertEqual((int(row['引用数']), int(row['有题入口数'])), (refs[ref], paired[ref]))

    def test_sequence_and_atlas(self):
        atlas = self.leaf('a4bea2ce', 10)
        self.assertEqual(atlas['书中页'], '6')
        self.assertIn('/1772098668776/', atlas['原登记'])
        self.assertIn('/1772437391618/', atlas['补充书影'])
        self.assertEqual(atlas['补图SHA-256'], atlas['原图SHA-256'])
        self.assertEqual(atlas['原图SHA-256'], '0bc57219ec35eb3ea870ba48f1e765199539c8d4795898158d9b97f19291730d')
        hidden = self.leaf('661e0653', 41)
        self.assertEqual((hidden['页码核查'], hidden['整册对应页']), ('相邻页', ''))
        self.assertIn('图面上不可辨', hidden['复核说明'])
        self.assertEqual([self.leaf('661e0653', n)['书中页'] for n in range(40, 43)], ['32', '33', '34'])
        self.assertEqual(VERIFY['position']('图40和42分别为第32、34页，按第33页核序。'), 33)
        for n in (126, 127):
            row = self.leaf('4d045a6b', n)
            self.assertEqual((row['页码核查'], row['书中页']), ('附图序号', str(n - 5)))
            self.assertIn('未印页码', row['复核说明'])
            self.assertIn(f'册内序号 {n - 5}', row['复核说明'])
            self.assertTrue(row['整册对应页'].endswith(f'#page={n}'))
        self.assertEqual(VERIFY['position']('章首页序89（据目录，参照第90页）'), 89)
        self.assertRaises(ValueError, VERIFY['position'], '只有国家平台第41图')

    def test_contents_and_unnumbered_pages(self):
        check = VERIFY['check_contents']
        originals = os.environ.get('R796_EVIDENCE')
        check(self.folios, Path(originals) if originals else None)
        toc = json.loads((HERE / 'contents.json').read_bytes())
        self.assertEqual([r['printed'] for r in toc], [[1, 21], [4, 6, 12, 22, 24], [12, 18, 32, 34, 40]])
        for bad in (toc[:-1], toc + [toc[0]], [toc[0] | {'printed': [1, 22]}, *toc[1:]]):
            with patch.dict(check.__globals__, read=lambda path: bad):
                self.assertRaises(ValueError, check, self.folios)
        modes = Counter(rows[0]['页码核查'] for rows in self.leaves.values())
        self.assertEqual(modes, {'目录与邻页': 75, '相邻页': 9, '附图序号': 2, 'PDF页边': 839, '书影目视': 640})
        for n in (9, 10, 17, 25, 47, 56, 65, 69, 84, 86, 89, 119, 123):
            self.assertIn('未印页码', self.leaf('d12dd595', n)['复核说明'])

    def test_atlas_byte_comparison(self):
        # Exercise only the two-file exception with a controlled preview, not the full PDF loop.
        check = VERIFY['check_sources']
        row = self.leaf('a4bea2ce', 10).copy()
        uid = row['教材编号']
        sample = b'earlier preview'
        row['原图SHA-256'] = row['补图SHA-256'] = hashlib.sha256(sample).hexdigest()
        with tempfile.TemporaryDirectory() as name, patch.dict(VERIFY['PREV'], check_files=lambda *args: None):
            folder = Path(name)
            (folder / 'metadata').mkdir()
            (folder / 'sources').mkdir()
            meta = {'custom_properties': {'preview': {'Slide10': mirror(row['原登记'])}}}
            (folder / 'metadata' / (uid + '.json')).write_text(json.dumps(meta), encoding='utf-8')
            for key in ('原登记', '补充书影'):
                image = folder / 'sources' / VERIFY['scan_path'](uid, 10, row[key])
                image.write_bytes(sample)
            check(folder, [], [row])
            image.write_bytes(b'changed image')
            self.assertRaises(ValueError, check, folder, [], [row])

    def test_reject_corrupt_tables(self):
        verify = VERIFY['index']
        registry = VERIFY['registry']()

        def replace(rows, entry, edits):
            return [r | edits if r is entry else r for r in rows]

        def reject(entry, **edits):
            books = replace(self.books, entry, edits) if '原登记' not in entry else self.books
            folios = replace(self.folios, entry, edits) if '原登记' in entry else self.folios
            with self.subTest(uid=entry['教材编号'], edits=edits), self.assertRaises(ValueError):
                verify(books, folios)

        with patch.dict(verify.__globals__, registry=lambda: registry):
            for books, folios in ((self.books[:-1], self.folios), (self.books + self.books[:1], self.folios),
                                  (self.books, self.folios[:-1]), (self.books, self.folios + self.folios[:1])):
                self.assertRaises(ValueError, verify, books, folios)
            b, other = [r for r in self.books if r['整册地址']][:2]
            for k, v in [('教材', '错误版'), ('册次', '错误册'), ('年级', '9'), ('核对页数', '0'),
                         ('平台记录', other['平台记录']), ('整册地址', other['整册地址']),
                         ('平台文件标识', 'bad'), ('记录SHA-256', 'bad'), ('整册SHA-256', '')]:
                reject(b, **{k: v})
            alias = next(r for r in self.folios if r['补充书影'] in self.by_ref and not r['复核说明'])
            scan = alias['补充书影']
            other = next(r for r in self.folios if r['教材编号'] != alias['教材编号'] and r['补充书影'])
            for k, v in [('书中页', '0'), ('文件页或图号', '0'), ('教材编号', other['教材编号']),
                         ('原登记', alias['原登记'] + '0'), ('整册对应页', other['整册对应页']),
                         ('补充书影', other['补充书影']), ('补充书影', scan.replace('.jpg', '0.jpg')),
                         ('补充书影', scan.replace('/zh-CN/', '/zh-CN/1')), ('补图SHA-256', '0' * 64),
                         ('补图SHA-256', ''), ('整页相关系数', '0.1'), ('引用数', '999'), ('有题入口数', '999')]:
                reject(alias, **{k: v})
            changed = replace(self.folios, alias, {'补充书影': mirror(scan)})
            self.assertEqual(verify(self.books, changed)[alias['原登记']]['scan'], mirror(scan))
            atlas = self.leaf('a4bea2ce', 10)
            reject(atlas, 补充书影=mirror(atlas['原登记']))
            reject(atlas, **{'补图SHA-256': '0' * 64})
            reject(atlas, **{'补充书影': '', '补图SHA-256': ''})
            hidden = self.leaf('661e0653', 41)
            reject(hidden, 书中页='32')
            reject(hidden, 页码核查='书影目视', 复核说明='')
            reject(hidden, 页码核查='PDF页边')
            fold = self.leaf('4d045a6b', 126)
            reject(fold, 页码核查='PDF页边', 复核说明='')
            reject(fold, 复核说明=self.leaf('4d045a6b', 127)['复核说明'])
            reject(fold, 书中页='126')


if __name__ == '__main__':
    unittest.main()
