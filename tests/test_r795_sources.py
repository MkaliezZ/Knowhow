"""Rebuild the R795 junior chemistry index and reject inconsistent evidence offline."""
from collections import Counter, defaultdict
import json
from pathlib import Path
import re
from runpy import run_path
import unittest
from unittest.mock import patch


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R795'
VERIFY = run_path(str(HERE / 'verify.py'))
INDEX = ROOT / 'content/textbooks/chemistry-pages.json'


class JuniorChemistrySources(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.books, cls.folios = (VERIFY['table'](HERE / name) for name in ('books.csv', 'folios.csv'))
        cls.by_id = {r['教材编号']: r for r in cls.books}
        cls.by_ref = {r['原登记']: r for r in cls.folios}
        cls.pages = json.loads(INDEX.read_bytes())

    def test_rebuild_and_books(self):
        pages = VERIFY['chemistry'](self.books, self.folios)
        self.assertEqual(pages, self.pages)
        text = json.dumps(pages, ensure_ascii=False, sort_keys=True, indent=2) + '\n'
        self.assertEqual(text.encode(), INDEX.read_bytes())
        self.assertEqual((len(self.books), len(self.by_id), len(self.folios), len(self.by_ref)),
                         (18, 18, 1371, 1371))
        self.assertEqual(Counter(b['年级'] for b in self.books), {'8': 3, '9': 15})
        self.assertEqual(sum(int(b['核对页数']) for b in self.books), 1271)
        self.assertEqual(sum(bool(b['整册地址']) for b in self.books), 8)
        for uid, b in self.by_id.items():
            self.assertTrue(b['平台记录'].endswith('/' + uid + '.json'))
            self.assertRegex(b['记录SHA-256'], r'^[0-9a-f]{64}$')
            if b['整册地址']:
                self.assertEqual(b['整册地址'], 'https://jks-ai.bdfz.net/pdf/' + uid)
                self.assertRegex(b['整册SHA-256'], r'^[0-9a-f]{64}$')
            else:
                self.assertEqual((b['核对页数'], b['整册SHA-256']), ('1', ''))

    def test_both_banks_and_book_grades(self):
        refs, paired, counts = Counter(), Counter(), Counter()
        topics, questions = set(), set()
        for path in ('content/subjects/chemistry.json', 'content/curriculum.json'):
            pack = json.loads((ROOT / path).read_bytes())
            bank = {q['id']: q for q in pack['questions'] if not q.get('preview')}
            total, assigned = 0, 0
            for t in pack['topics']:
                if t['subject'] != '化学':
                    continue
                for e in t['editions']:
                    grade = e.get('grade', t['grade'])
                    if grade > 9:
                        continue
                    ref = e['reference']
                    row = self.by_ref[ref]
                    b = self.by_id[row['教材编号']]
                    self.assertEqual((b['教材'], b['册次'], int(b['年级'])), (e['name'], e['volume'], grade))
                    self.assertEqual(re.search(r'第\s*(\d+)', e['location'])[1], row['书中页'], ref)
                    ids = e.get('diagnostic_questions', [])
                    self.assertEqual([bank[i]['topic'] for i in ids], [t['id']] * len(ids))
                    self.assertEqual([bool(bank[i].get('transfer')) for i in ids], [False, True] * (len(ids) // 2))
                    self.assertEqual(len(set(ids)), len(ids))
                    counts[grade, len(ids)] += 1
                    refs[ref] += 1
                    paired[ref] += bool(ids)
                    total += 1
                    assigned += bool(ids)
                    topics.add(t['id'])
                    questions.update(ids)
            self.assertEqual((total, assigned), (16, 12) if path.endswith('curriculum.json') else (1508, 1380))
        self.assertEqual(counts, {(8, 2): 188, (9, 0): 132, (9, 2): 1190, (9, 4): 14})
        self.assertEqual((len(topics), len(questions)), (788, 2203))
        self.assertEqual(refs.keys(), self.by_ref.keys())
        for ref, row in self.by_ref.items():
            self.assertEqual((int(row['引用数']), int(row['有题入口数'])), (refs[ref], paired[ref]))

    def test_aliases_and_image_only_readings(self):
        leaves = defaultdict(list)
        for ref, row in self.by_ref.items():
            uid, n = row['教材编号'], int(row['文件页或图号'])
            b = self.by_id[uid]
            leaves[uid, n].append(row)
            url = b['整册地址'] + f'#page={n}' if b['整册地址'] else ''
            self.assertEqual(row['整册对应页'], url)
            expected = dict(printed=int(row['书中页']), pdf=n if url else None, url=url or None)
            if row['复核说明']:
                expected['note'] = row['复核说明']
            if ref.endswith('.jpg'):
                self.assertEqual((row['补充书影'], row['补图SHA-256']), ('', ''))
                image, digest = ref, row['原图SHA-256']
            else:
                self.assertEqual((ref, row['原图SHA-256']), (url, ''))
                image, digest = row['补充书影'], row['补图SHA-256']
                expected['scan'] = image
            self.assertIn('/assets/' + uid + '.t/', image)
            self.assertTrue(image.endswith(f'/image/{n}.jpg'))
            self.assertRegex(digest, r'^[0-9a-f]{64}$')
            self.assertEqual(self.pages[ref], expected, ref)
        self.assertEqual(len(leaves), 1271)
        self.assertEqual(Counter(u for u, _ in leaves), {u: int(b['核对页数']) for u, b in self.by_id.items()})
        self.assertEqual(Counter(map(len, leaves.values())), {1: 1173, 2: 96, 3: 2})
        self.assertEqual(sum('scan' in v for v in self.pages.values()), 953)
        self.assertEqual(sum(not v['url'] for v in self.pages.values()), 10)
        for key, rows in leaves.items():
            self.assertTrue(any(int(r['有题入口数']) for r in rows), key)
            self.assertEqual(len({(r['书中页'], r['页码核查'], r['复核说明'], r['整页相关系数'],
                                   r['原图SHA-256'] or r['补图SHA-256']) for r in rows}), 1, key)

    def test_indirect_page_numbers(self):
        for r in self.folios:
            note = r['复核说明']
            if '未印页码' in note or '图面上不可辨' in note:
                self.assertEqual(r['页码核查'], '目录与邻页' if '目录' in note else '相邻页')
            elif not r['整册对应页']:
                self.assertEqual(r['页码核查'], '书影目视')
        table, = [r for r in self.folios if r['教材编号'].startswith('4269fa54') and r['文件页或图号'] == '203']
        self.assertEqual((table['书中页'], table['页码核查']), ('195', '目录与邻页'))
        self.assertIn('元素周期表', table['复核说明'])
        for uid in ('1998204c', '85fcce9b'):
            for leaf, number in (('34', '29'), ('64', '59')):
                row, = [r for r in self.folios if r['教材编号'].startswith(uid) and r['文件页或图号'] == leaf]
                self.assertEqual((row['书中页'], row['页码核查']), (number, '目录与邻页'))
                self.assertIn('图面上不可辨', row['复核说明'])
                self.assertIn('文本层有 ' + number, row['复核说明'])

    def test_reject_changed_or_missing_records(self):
        # Read the live catalogue once. Mutations below affect only the CSV inputs.
        verify = VERIFY['chemistry']
        registry = VERIFY['registry']()

        def reject(rows, old, **fields):
            changed = [r | fields if r is old else r for r in rows]
            with self.subTest(changes=fields), self.assertRaises(ValueError):
                verify(changed if rows is self.books else self.books, changed if rows is self.folios else self.folios)

        with patch.dict(verify.__globals__, registry=lambda: registry):
            for books, folios in ((self.books[:-1], self.folios), (self.books + self.books[:1], self.folios),
                                  (self.books, self.folios[:-1]), (self.books, self.folios + self.folios[:1])):
                with self.subTest(books=len(books), folios=len(folios)), self.assertRaises(ValueError):
                    verify(books, folios)
            book = next(b for b in self.books if b['整册地址'])
            other = next(b for b in self.books if b['整册地址'] and b is not book)
            for field, value in [('年级', '12'), ('教材', '其他版本'), ('核对页数', '0'),
                                 ('整册地址', other['整册地址']), ('平台记录', other['平台记录']),
                                 ('平台文件标识', 'bad'), ('整册SHA-256', ''), ('记录SHA-256', 'bad')]:
                reject(self.books, book, **{field: value})
            pdf = next(r for r in self.folios if r['补充书影'] and not r['复核说明'])
            wrong_book = next(r for r in self.folios if r['补充书影'] and r['教材编号'] != pdf['教材编号'])
            wrong_leaf = next(r for r in self.folios if r['补充书影'] and r['教材编号'] == pdf['教材编号'] and r is not pdf)
            for wrong in (wrong_book, wrong_leaf):
                reject(self.folios, pdf, **{k: wrong[k] for k in ('补充书影', '补图SHA-256')})
            for field, value in [('书中页', str(int(pdf['书中页']) + 1)), ('文件页或图号', '0'),
                                 ('原登记', pdf['原登记'] + '0'), ('整册对应页', wrong_leaf['整册对应页']),
                                 ('补充书影', ''), ('补图SHA-256', 'bad'), ('原图SHA-256', pdf['补图SHA-256']),
                                 ('有题入口数', '9999'), ('引用数', '0'), ('整页相关系数', '0.1'),
                                 ('整页相关系数', '1.01'), ('页码核查', '不核')]:
                reject(self.folios, pdf, **{field: value})
            alias = next(r for r in self.folios if r['补充书影'] in self.by_ref)
            reject(self.folios, alias, **{'补图SHA-256': '0' * 64})
            jpg = next(r for r in self.folios if not r['整册对应页'])
            reject(self.folios, jpg, **{'原图SHA-256': ''})
            reject(self.folios, jpg, 整册对应页=pdf['整册对应页'])
            reject(self.folios, jpg, 页码核查='PDF页边')
            indirect = next(r for r in self.folios if r['页码核查'] == '目录与邻页')
            reject(self.folios, indirect, 复核说明='')
            reject(self.folios, indirect, 页码核查='相邻页')


if __name__ == '__main__':
    unittest.main()
