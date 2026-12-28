"""Keep IT image URLs, catalogue registrations and verified body pages distinct."""
from collections import Counter, defaultdict
import csv
import json
import os
from pathlib import Path
from runpy import run_path
import unittest

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R793'
VERIFY = run_path(str(HERE / 'verify.py'))
ORIGINALS = os.getenv('R793_ORIGINALS')


class ITSources(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.tables = []
        for name in ('books', 'folios', 'contents'):
            with (HERE / (name + '.csv')).open(encoding='utf-8-sig', newline='') as f:
                cls.tables.append(list(csv.DictReader(f)))
        cls.books, cls.folios, cls.contents = cls.tables
        cls.scans = {r['平台原图']: r for r in cls.folios}
        cls.pages, cls.readings = (json.loads((ROOT / 'content/textbooks' / name).read_bytes())
                                   for name in ('it-pages.json', 'it-contents.json'))
        cls.topics = {}
        for suffix in ('', '-senior'):
            path = ROOT / 'content/subjects' / f'information-technology{suffix}.json'
            for topic in json.loads(path.read_bytes())['topics']:
                cls.topics[topic['id']] = topic

    def test_rebuild_runtime(self):
        generated = VERIFY['indexes'](*self.tables)
        self.assertEqual(generated, (self.pages, self.readings))
        for name, data in zip(('it-pages.json', 'it-contents.json'), generated, strict=True):
            encoded = (json.dumps(data, ensure_ascii=False, indent=2, sort_keys=True) + '\n').encode()
            self.assertEqual((ROOT / 'content/textbooks' / name).read_bytes(), encoded)

    def test_books_and_scans(self):
        books = {b['教材编号']: b for b in self.books}
        self.assertEqual((len(self.books), len(books)), (39, 39))
        guides = {uid for uid, b in books.items() if b['教材'] == '义务教育信息科技教学指南（国家平台）'}
        self.assertEqual(sorted(int(books[k]['年级']) for k in guides), list(range(1, 10)))
        for uid, book in books.items():
            if uid in guides:
                self.assertTrue(book['平台题名'])
                self.assertTrue(book['原件'].startswith(VERIFY['GUIDE']))
            else:
                self.assertEqual(book['原件'], VERIFY['BOOK'] + uid)
        refs, paired = Counter(), Counter()
        for topic in self.topics.values():
            for entry in topic['editions']:
                ref = entry.get('reference', '')
                if '/transcode/image/' not in ref or '数学' in entry['name']:
                    continue
                refs[ref] += 1
                paired[ref] += bool(entry.get('diagnostic_questions'))
        self.assertEqual((sum(refs.values()), sum(paired.values())), (1389, 800))
        self.assertEqual((len(self.folios), len(self.scans), len(self.pages)), (714, 714, 677))
        self.assertEqual(self.scans.keys(), refs.keys())
        images, hosts = defaultdict(set), set()
        for ref, row in self.scans.items():
            uid, n = row['教材编号'], row['平台图号']
            self.assertIn('/' + uid + '.t/', ref)
            self.assertTrue(ref.endswith('/transcode/image/' + n + '.jpg'))
            hosts.add((ref.split('/')[2], uid, n))
            images[uid, n].add((row['原图SHA-256'], row['印刷页'], row['PDF页']))
            self.assertEqual((int(row['引用数']), int(row['有题入口数'])), (refs[ref], paired[ref]))
            if not row['印刷页']:
                self.assertNotIn(ref, self.pages)
                self.assertEqual(paired[ref], 0)
                continue
            page = self.pages[ref]
            self.assertEqual(page['printed'], int(row['印刷页']))
            if uid in guides:
                self.assertEqual((page['pdf'], page['url'], row['整册对应页']), (None, None, ''))
            else:
                leaf = int(row['PDF页'])
                self.assertEqual((page['pdf'], page['url']), (leaf, books[uid]['原件'] + f'#page={leaf}'))
        self.assertEqual((len(hosts), len(images)), (713, 669))
        # Two revisions of a single platform image share the host and page number.
        special = ('d8c10eaf-beef-4a47-a3fa-b8bd297f2f50', '82')
        self.assertEqual([key for key, values in images.items() if len(values) > 1], [special])
        self.assertEqual(images[special], {
            ('bc10f013ee04aef7c6d895df9e0bbee11cb1929804d3be1dc503b8336ac4a94d', '75', '82'),
            ('2317cb1c2217d4503f725c2d300e6619c03366c6e5c56861fefe9bf4f3f645c2', '75', '82'),
        })
        self.assertEqual(Counter(uid for uid, _ in images),
                         {uid: int(b['核对图数']) for uid, b in books.items()})

    def test_page_caveats(self):
        self.assertEqual(list(VERIFY['printed_pages']('印刷第47、49–50页（正文）')), [47, 49, 50])
        for ref, page in self.pages.items():
            if 'note' in page:
                self.assertEqual(page['note'], self.scans[ref]['人工复核'])
        for uid, n, text in [('a9b4af5a', '65', '未印页码'), ('ddecd339', '144', '漫画')]:
            row, = [r for r in self.folios if r['教材编号'].startswith(uid) and r['平台图号'] == n]
            self.assertIn(text, self.pages[row['平台原图']]['note'])

    def test_catalogue_uses_topic_and_index_not_the_image_number(self):
        self.assertEqual((len(self.contents), len(self.readings)), (64, 41))
        self.assertEqual(len({r['教材编号'] for r in self.contents}), 16)
        self.assertEqual(Counter(r['教材'] for r in self.contents),
                         {'沪科教版普通高中信息技术': 32, '粤教版普通高中信息技术': 32})
        keys = {(r['知识点编号'], r['登记索引']) for r in self.contents}
        self.assertEqual(len(keys), 64)
        self.assertEqual(keys, {(t, k) for t, entries in self.readings.items() for k in entries})
        refs = {r['目录原图'] for r in self.contents}
        self.assertEqual(len(refs), 37)
        self.assertEqual(set(self.scans) - self.pages.keys(), refs)
        self.assertFalse(refs.intersection(self.pages))
        for row in self.contents:
            topic, key = row['知识点编号'], row['登记索引']
            ref = row['目录原图']
            book = self.topics[topic]['editions'][int(key)]
            self.assertEqual(row['知识点'], self.topics[topic]['title'])
            self.assertEqual((book['reference'], book['location']), (ref, row['原登记']))
            self.assertFalse(book.get('diagnostic_questions'))
            self.assertEqual(row['目录图号'], self.scans[ref]['平台图号'])
            self.assertIn('目录', book['location'])
            leaf = int(row['正文PDF页'])
            self.assertGreater(leaf, int(row['目录图号']))
            self.assertEqual(self.readings[topic][key],
                             dict(reference=ref, printed=int(row['正文印刷页']), pdf=leaf,
                                  url=VERIFY['BOOK'] + row['教材编号'] + f'#page={leaf}', note=row['阅读提示']))

    def test_footer_requires_a_complete_number(self):
        matches = VERIFY['footer_has_number']
        for footer, printed in [('130 第五章', '130'), ('3.1 术语 75', '75'),
                                ('90\u2003电子控制技术', '90'), ('118118', '118'), ('3131', '31'), ('75 75', '75')]:
            self.assertTrue(matches(footer, printed))
            self.assertFalse(matches(footer, printed[:-1]))
        self.assertFalse(matches('11', '1'))
        self.assertFalse(matches('22X2204.indd 9 2023/1/3 14:04', '9'))

    def test_reject_broken_evidence(self):
        def reject(table, row, **changes):
            with self.subTest(fields=changes), self.assertRaises(ValueError):
                data = self.tables.copy()
                data[table] = [r | changes if r is row else r for r in data[table]]
                VERIFY['indexes'](*data)

        for i in range(3):
            with self.subTest(missing=i), self.assertRaises(ValueError):
                data = self.tables.copy()
                data[i] = data[i][:-1]
                VERIFY['indexes'](*data)
        reject(0, self.books[0], 年级='99')
        reject(0, self.books[0], **{'原件SHA-256': 'invalid'})
        image = next(r for r in self.folios if r['印刷页'] and r['PDF页'])
        guide = next(r for r in self.folios if not r['PDF页'])
        reject(1, image, 印刷页='9999')
        reject(1, image, 整册对应页='https://example.org/wrong.pdf#page=1')
        reject(1, image, 整页相关系数='0.2', 人工复核='')
        reject(1, image, 有题入口数='9999')
        reject(1, guide, PDF页='1')
        reject(1, self.scans[self.contents[0]['目录原图']], 印刷页='1')
        aliases = Counter(r['平台原图'].split('/esp/')[1] for r in self.folios)
        alias = next(r for r in self.folios if aliases[r['平台原图'].split('/esp/')[1]] > 1)
        reject(1, alias, **{'原图SHA-256': '0' * 64})
        target = self.contents[0]
        reject(1, image, 页码核查='忽略核查')
        reject(2, target, 目录图号='99')
        reject(2, target, 正文定位词='')
        reject(2, target, 原登记='其他章节')
        reject(2, target, 正文印刷页='0')
        reject(2, target, 正文PDF页=target['目录图号'],
               正文原件=VERIFY['BOOK'] + target['教材编号'] + '#page=' + target['目录图号'])

    @unittest.skipUnless(ORIGINALS, 'Set R793_ORIGINALS to the local folder of IT sources')
    def test_physical_sources(self):
        VERIFY['check_sources'](Path(ORIGINALS), *self.tables)


if __name__ == '__main__':
    unittest.main()
