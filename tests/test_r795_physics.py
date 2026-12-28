"""Reconcile the core physics entries without changing the archived R794 book list."""
from collections import Counter
from contextlib import ExitStack
import json
import os
from pathlib import Path
from runpy import run_path
import unittest

ROOT = Path(__file__).resolve().parents[1]
PREV = ROOT / 'handoff/R794'
CORE = run_path(str(ROOT / 'handoff/R795/physics.py'))
EVIDENCE = os.environ.get('R795_EVIDENCE')


class CorePhysics(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = CORE['records']()
        cls.pages = CORE['pages']()

    def test_edition_and_pairs(self):
        data = json.loads((ROOT / 'content/curriculum.json').read_bytes())
        topics = {t['id']: t for t in data['topics'] if t['subject'] == '物理'}
        bank = {q['id']: q for q in data['questions'] if not q.get('preview')}
        self.assertEqual(len(self.rows), 54)
        self.assertEqual(len({r['知识点'] for r in self.rows}), 11)
        pairs = {}
        for r in self.rows:
            topic = r['知识点']
            e = topics[topic]['editions'][int(r['登记序号'])]
            if not r['题组']:
                self.assertFalse(e.get('diagnostic_questions'))
                continue
            self.assertTrue(e['unit'] and e['chapter'])
            self.assertIn(e['reference'], self.pages)
            pair = (r['基础题'], r['迁移题'])
            self.assertEqual(pair, pairs.setdefault(r['题组'], pair))
            self.assertEqual([(bank[q]['topic'], bank[q]['transfer']) for q in pair],
                             [(topic, False), (topic, True)])
        self.assertEqual(len(set(pairs.values())), 23)
        ids = {q for pair in pairs.values() for q in pair}
        self.assertEqual(Counter(bank[q]['type'] for q in ids), {'choice': 34, 'number': 9})
        self.assertEqual(Counter((bool(r['题组']), r['原登记'] in self.pages) for r in self.rows),
                         {(True, True): 30, (False, True): 12, (False, False): 12})

    def test_packet_numbers(self):
        _, table = run_path(str(PREV.parent / 'R795/build.py'))['collect']()
        records = (dict(zip(table[0], row, strict=True)) for row in table[1:])
        packed = {(r['知识点编号'], str(r['登记索引'])): (r['题组'], r['基础题'], r['迁移题'])
                  for r in records if r['学科'] == '物理'}
        self.assertEqual(packed, {(r['知识点'], r['登记序号']): (r['题组'], r['基础题'], r['迁移题'])
                                  for r in self.rows if r['题组']})

    def test_same_books_and_new_pages(self):
        self.assertEqual(self.pages, json.loads((ROOT / 'content/textbooks/core-pages.json').read_bytes())['physics'])
        old = json.loads((ROOT / 'content/textbooks/physics-pages.json').read_bytes())
        shared = self.pages.keys() & old.keys()
        self.assertEqual((len(self.pages), len(shared)), (34, 19))
        for ref in shared:
            self.assertEqual(self.pages[ref], old[ref])

        def sheets(rows):
            return {(r['教材编号'][:8], int(r['文件页或图号']), int(r['书中页']))
                    for r in rows if r['书中页']}

        found = sheets(self.rows)
        self.assertEqual(len(found), 31)
        self.assertEqual(len(found - sheets(CORE['records'](PREV / 'folios.csv'))), 13)
        additions = {
            'old0': [(119, 114)], 'old1': [(22, 18), (57, 53), (62, 58)],
            'e5618f17': [(14, 7), (30, 23)], 'aec6de38': [(40, 35), (45, 40), (79, 74)],
            '63886adb': [(5, 1), (20, 16), (27, 23), (47, 43), (53, 49), (60, 56)],
        }
        self.assertEqual(sheets(r for r in self.rows if r['原登记'] not in shared),
                         {(u, n, p) for u, items in additions.items() for n, p in items})
        for r in self.rows:
            if not r['书中页']:
                continue
            p = self.pages[r['原登记']]
            self.assertEqual(p['pdf'] is None, r['教材编号'].startswith('63886adb'))
            self.assertEqual('未印页码' in p.get('note', ''), r['题组'] == 'P1659')
            mode = {'old1': 'PDF目视', '63886adb': '目录与邻页' if r['书中页'] == '1' else '书影目视'}
            self.assertEqual(r['页码核查'], mode.get(r['教材编号'][:8], 'PDF页边'))
            if 'scan' in p:
                self.assertNotEqual(p['scan'], r['原登记'])
                self.assertEqual(p['scan'], r['平台原图'])

    @unittest.skipUnless(EVIDENCE, 'set R795_EVIDENCE to replay book scans')
    def test_documents(self):
        from PIL import Image
        import pypdfium2
        path = Path(EVIDENCE) / 'physics'
        self.assertEqual(CORE['verify'](EVIDENCE), 36)
        check = run_path(str(PREV / 'verify.py'))
        seen = set()
        with ExitStack() as stack:
            docs = {}
            for r in self.rows:
                uid, n = r['教材编号'], r['文件页或图号']
                if not n or (uid, n) in seen:
                    continue
                seen.add((uid, n))
                key = uid[:8]
                page = None
                if r['整册对应页']:
                    if key not in docs:
                        docs[key] = stack.enter_context(pypdfium2.PdfDocument(path / f'{key}.pdf'))
                    page = docs[key][int(n) - 1]
                    stack.callback(page.close)
                    if r['页码核查'] == 'PDF页边':
                        self.assertTrue(check['stamped'](page, r['书中页']), (key, n))
                if r['平台原图']:
                    meta = json.loads((path / f'{key}.json').read_bytes())
                    self.assertEqual(meta['id'], uid)
                    images = next(t for t in meta['ti_items'] if t['ti_file_flag'] == 'image')
                    self.assertTrue(r['平台原图'].endswith(
                        '/edu_product/' + images['ti_storage'].split('/edu_product/')[-1] + f'/{n}.jpg'))
                    with Image.open(path / f'{key}-{n}.jpg') as scan:
                        scan.load()
                        self.assertEqual(scan.format, 'JPEG')
                        if page:
                            self.assertGreater(check['SCIENCE']['compare'](scan, page), .80, (key, n))
        self.assertEqual(len(seen), 31)


if __name__ == '__main__':
    unittest.main()
