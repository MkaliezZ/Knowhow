"""Cross-check junior physics editions, reader links and evidence failure cases."""
from collections import Counter, defaultdict
import json
from pathlib import Path
import re
from runpy import run_path
import unittest

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R794'
VERIFY = run_path(str(HERE / 'verify.py'))
INDEX = ROOT / 'content/textbooks/physics-pages.json'
SHA256 = r'^[0-9a-f]{64}$'


class PhysicsSources(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.books, cls.folios = (VERIFY['table'](HERE / name) for name in ('books.csv', 'folios.csv'))
        cls.by_id = {r['教材编号']: r for r in cls.books}
        cls.by_ref = {r['原登记']: r for r in cls.folios}
        cls.pages = json.loads(INDEX.read_bytes())

    def test_rebuild_and_inventory(self):
        pages = VERIFY['index'](self.books, self.folios)
        self.assertEqual(pages, self.pages)
        encoded = (json.dumps(pages, ensure_ascii=False, sort_keys=True, indent=2) + '\n').encode()
        self.assertEqual(encoded, INDEX.read_bytes())
        self.assertEqual((len(self.books), len(self.by_id), len(self.folios), len(self.by_ref)),
                         (34, 34, 1743, 1743))
        self.assertEqual(sum(bool(b['整册地址']) for b in self.books), 14)
        self.assertEqual(sum(b['核对页数'] == '1' for b in self.books), 16)
        for uid, book in self.by_id.items():
            if uid.startswith('old'):
                self.assertIn('huggingface.co/datasets/RainPPR/', book['整册地址'])
                self.assertFalse(any(book[k] for k in ('平台记录', '记录SHA-256', '平台文件标识')))
            else:
                self.assertTrue(book['平台记录'].endswith('/' + uid + '.json'))
                self.assertTrue(book['平台题名'])
                self.assertRegex(book['记录SHA-256'], SHA256)
                self.assertGreater(int(book['平台PDF字节']), 0)
                self.assertRegex(book['平台文件标识'], r'^[0-9a-f]{32}(-[1-9]\d*)?$')
                if book['整册地址']:
                    self.assertEqual(book['整册地址'], 'https://jks-ai.bdfz.net/pdf/' + uid)
            if book['整册地址']:
                self.assertRegex(book['整册SHA-256'], SHA256)
            else:
                self.assertFalse(book['整册SHA-256'])

    def test_match_each_registration(self):
        topics = json.loads((ROOT / 'content/subjects/physics.json').read_bytes())['topics']
        refs, pairs = Counter(), Counter()
        for topic in topics:
            for e in topic['editions']:
                grade = e.get('grade', topic['grade'])
                if grade not in (8, 9):
                    continue
                ref = e['reference']
                row = self.by_ref[ref]
                book = self.by_id[row['教材编号']]
                self.assertEqual((book['教材'], book['册次'], int(book['年级'])), (e['name'], e['volume'], grade))
                self.assertEqual(re.search(r'第\s*(\d+)', e['location'])[1], row['书中页'], ref)
                # This historical platform URL identifies the book only through its reader.
                if '/assets_document.t/' in ref:
                    self.assertIn('contentId=' + row['教材编号'], e['reader'])
                refs[ref] += 1
                pairs[ref] += bool(e.get('diagnostic_questions'))
        self.assertEqual((sum(refs.values()), sum(pairs.values())), (2196, 1778))
        self.assertEqual(refs.keys(), self.by_ref.keys())
        self.assertEqual(refs.keys(), self.pages.keys())
        leaves = defaultdict(list)
        for ref, row in self.by_ref.items():
            uid, n = row['教材编号'], int(row['文件页或图号'])
            book, page = self.by_id[uid], self.pages[ref]
            self.assertEqual((int(row['引用数']), int(row['有题入口数'])), (refs[ref], pairs[ref]))
            self.assertTrue(1 <= n <= int(book['文件页数']))
            self.assertEqual(page['printed'], int(row['书中页']))
            self.assertEqual(page.get('note', ''), row['复核说明'])
            self.assertEqual(page.get('scan', ''), row['补充书影'])
            self.assertEqual(page['url'] or '', row['整册对应页'])
            self.assertEqual(page['pdf'], n if page['url'] else None)
            if ref.endswith('.jpg'):
                self.assertTrue(ref.endswith(f'/image/{n}.jpg'))
                self.assertRegex(row['原图SHA-256'], SHA256)
                url = book['整册地址'] + f'#page={n}' if book['整册地址'] else None
                self.assertEqual(page['url'], url)
            else:
                self.assertFalse(row['原图SHA-256'])
                self.assertEqual(page['url'], ref)
                self.assertTrue(ref.endswith(f'#page={n}'))
            if row['补充书影']:
                self.assertIn('/' + uid + '.t/', row['补充书影'])
                self.assertTrue(row['补充书影'].endswith(f'/image/{n}.jpg'))
                self.assertNotEqual(row['补充书影'], ref)
                self.assertRegex(row['补图SHA-256'], SHA256)
            else:
                self.assertFalse(row['补图SHA-256'])
            leaves[uid, n].append(row['书中页'])
        self.assertTrue(all(len(set(f)) == 1 for f in leaves.values()))
        self.assertEqual(Counter(map(len, leaves.values())), {1: 1417, 2: 151, 3: 8})
        self.assertEqual(Counter(u for u, n in leaves), {u: int(b['核对页数']) for u, b in self.by_id.items()})

    def test_cover_gaps_and_alternate_images(self):
        caveats = Counter()
        for row in self.folios:
            text = row['复核说明']
            if '未印页码' in text or '图面上不可辨' in text:
                mode = '目录与邻页' if '目录' in text else '相邻页'
                self.assertEqual(row['页码核查'], mode)
                caveats[mode] += 1
        self.assertEqual(caveats, {'目录与邻页': 37, '相邻页': 6})
        blurred, = [r for r in self.folios if r['教材编号'].startswith('fb4f5034') and r['文件页或图号'] == '50']
        self.assertEqual((blurred['书中页'], blurred['页码核查']), ('43', '相邻页'))
        for token in ('图面上不可辨', 'PDF 文本层', '42', '44'):
            self.assertIn(token, blurred['复核说明'])
        scans = [r for r in self.folios if r['补充书影']]
        self.assertEqual(len(scans), 646)
        old, = [r for r in scans if r['原图SHA-256']]
        self.assertTrue(old['教材编号'].startswith('7d279671'))
        self.assertEqual((old['书中页'], old['文件页或图号'], old['整册对应页']), ('32', '39', ''))
        self.assertEqual(old['补充书影'], old['原登记'].replace('/1754905654175/', '/1787020597290/'))

    def test_pdf_and_image_on_the_same_page(self):
        # Several server names can identify one scan. A PDF registered on the
        # same page keeps its own URL and uses the scan as a supplementary link.
        paired, shared = Counter(), 0
        for row in self.folios:
            if not row['原登记'].startswith('https://jks-ai.bdfz.net/pdf/'):
                continue
            scan = row['补充书影']
            self.assertTrue(scan)
            self.assertEqual(row['整册对应页'], row['原登记'])
            self.assertFalse(row['原图SHA-256'])
            original = self.by_ref.get(scan)
            if original:
                shared += 1
                for field in ('教材编号', '文件页或图号', '书中页', '整册对应页'):
                    self.assertEqual(original[field], row[field])
                self.assertEqual(original['原图SHA-256'], row['补图SHA-256'])
            paired[row['教材编号'][:8]] += 1
        self.assertEqual(shared, 141)
        self.assertEqual(paired, {'7ba92096': 113, '8cafb75b': 141, '90a0ff0c': 109, 'fb4f5034': 129,
                                  'e5618f17': 83, 'ed5f6a59': 43, 'aec6de38': 27})

    def test_reject_invalid_evidence(self):
        def reject(rows, row, **fields):
            altered = [r | fields if r is row else r for r in rows]
            with self.subTest(fields=fields), self.assertRaises(ValueError):
                VERIFY['index'](altered if rows is self.books else self.books,
                                altered if rows is self.folios else self.folios)

        for books, sheets in ((self.books[:-1], self.folios), (self.books + self.books[:1], self.folios),
                              (self.books, self.folios[:-1]), (self.books, self.folios + self.folios[:1])):
            with self.subTest(books=len(books), sheets=len(sheets)), self.assertRaises(ValueError):
                VERIFY['index'](books, sheets)
        book = next(r for r in self.books if r['平台记录'] and r['整册地址'])
        reject(self.books, book, 年级='12')
        reject(self.books, book, 教材='其他版本')
        reject(self.books, book, **{'整册SHA-256': 'bad'})
        reject(self.books, book, 核对页数='0')
        pdf = next(r for r in self.folios if r['教材编号'].startswith('7ba92096')
                   and r['文件页或图号'] == '9')
        other = next(r for r in self.folios if r['补充书影'] and r['教材编号'] != pdf['教材编号']
                     and r['文件页或图号'] == pdf['文件页或图号'])
        another_page = next(r for r in self.folios if r['教材编号'] == pdf['教材编号'] and r is not pdf)
        jpg = next(r for r in self.folios if not r['整册对应页'])
        reject(self.folios, pdf, 书中页=str(int(pdf['书中页']) + 1))
        reject(self.folios, pdf, 文件页或图号='0')
        reject(self.folios, pdf, 教材编号=other['教材编号'])
        for wrong in (other, another_page):
            reject(self.folios, pdf, **{k: wrong[k] for k in ('补充书影', '补图SHA-256')})
        reject(self.folios, pdf, **{'补充书影': '', '补图SHA-256': ''})
        reject(self.folios, pdf, **{'补图SHA-256': 'bad'})
        reject(self.folios, pdf, 整册对应页=other['整册对应页'])
        reject(self.folios, pdf, 整页相关系数='0.1')
        reject(self.folios, pdf, 有题入口数='9999')
        reject(self.folios, pdf, 引用数='0')
        reject(self.folios, pdf, 页码核查='不核')
        reject(self.folios, jpg, **{'原图SHA-256': 'bad'})
        reject(self.folios, jpg, 整册对应页=pdf['整册对应页'])
        updated, = [r for r in self.folios if r['原图SHA-256'] and r['补图SHA-256']]
        reject(self.folios, updated, 补充书影=updated['原登记'])
        alias = next(r for r in self.folios if r['补充书影'] in self.by_ref)
        reject(self.folios, alias, **{'补图SHA-256': '0' * 64})
        inferred = next(r for r in self.folios if r['页码核查'] == '相邻页')
        reject(self.folios, inferred, 页码核查='目录与邻页')
        reject(self.folios, inferred, 复核说明='')
        historical = next(r for r in self.folios if r['教材编号'] == 'old0')
        reject(self.folios, historical, **{k: pdf[k] for k in ('补充书影', '补图SHA-256')})


if __name__ == '__main__':
    unittest.main()
