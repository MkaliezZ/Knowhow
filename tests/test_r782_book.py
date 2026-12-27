"""Keep the two optional IT books separate from compulsory exercises and teacher previews."""
from hashlib import sha256
import json
import os
from pathlib import Path
import re
import unittest


HERE = Path(__file__).resolve().parents[1] / 'handoff'
DATA = json.loads((HERE / 'R782/book.json').read_bytes())
CACHE = os.getenv('R782_EVIDENCE')
SITE = 'https://sste.com/index.php/'
SOURCES = {
    'book/professional4.html': SITE + 'Tsub2.html?materials=4&orderway=desc',
    'book/professional3.html': SITE + 'Tsub2.html?materials=3&orderway=desc',
    'book/intro.html': SITE + 'books6/810.html',
}


class Electives(unittest.TestCase):
    def test_catalog_and_pending_topics(self):
        self.assertEqual(DATA['catalog'], 'R775/it.json')
        old = json.loads((HERE / DATA['catalog']).read_bytes())['books']
        pending = {r['id']: r for r in json.loads((HERE / 'R781/remaining.json').read_bytes())}
        self.assertEqual(DATA['ids'], [f'V{i:03}' for i in range(20, 30)])
        self.assertEqual(DATA['ids'], [code for book in DATA['books'] for code in book['ids']])
        self.assertEqual([b['isbn'] for b in DATA['books']], ['978-7-5428-7825-0', '978-7-5428-7141-1'])
        for book, prior in zip(DATA['books'], old, strict=True):
            self.assertEqual(book, {k: prior[k] for k in ('ids', 'title', 'isbn', 'published', 'url')})
            self.assertIn(book['title'].split()[-1], DATA['title'])
            for code in book['ids']:
                row = pending[code]
                self.assertEqual((row['kind'], row['reference'], '信息技术 ' + row['volume']),
                                 ('index', book['url'], book['title']))

    def test_public_materials_are_unpaginated(self):
        self.assertIs(DATA['counts_as_original_page'], False)
        practice, training, _ = DATA['sources']
        self.assertEqual(DATA['primary'], practice['url'])
        self.assertIn('评价练习', DATA['locator'])
        self.assertEqual(practice['counts'], {'必修1': 9, '必修2': 9})
        self.assertEqual(len(set(training['courses'])), 4)
        self.assertIn('未核视频内容', training['locator'])
        self.assertIn('必修题', DATA['reason'])
        self.assertIn('未取得', DATA['reason'])
        self.assertIn('目录起页', DATA['tip'])
        self.assertEqual({s['file']: s['url'] for s in DATA['sources']}, SOURCES)
        for row in [DATA, *DATA['sources']]:
            self.assertIsNone(row['printed'])
            self.assertIsNone(row['pdf'])
            self.assertTrue(row['locator'])
        for source in DATA['sources']:
            self.assertRegex(source['sha256'], '^[0-9a-f]{64}$')

    @unittest.skipUnless(CACHE, 'R782_EVIDENCE 未指定')
    def test_publisher_lists_and_sample_panels(self):
        def html(source):
            raw = (Path(CACHE) / source['file']).read_bytes()
            self.assertEqual(sha256(raw).hexdigest(), source['sha256'])
            return raw.decode('utf-8')

        def items(source):
            page = html(source)
            block, _, related = page.split('id="itemContainer">', 1)[1].partition('id="materials5"')
            for book in DATA['books']:
                path = '/index.php/books1/' + book['url'].split('/')[-1]
                self.assertIn('href="' + path + '"', related)
                self.assertIn(book['title'], ' '.join(related.split()))
                self.assertNotIn(book['title'].split()[-1], block)
            return block

        practice, training, intro = DATA['sources']
        block = items(practice)
        self.assertEqual(block.count('同步练习'), sum(practice['counts'].values()))
        for i, title in enumerate(('数据与计算', '信息系统与社会'), 1):
            for j in range(1, 10):
                self.assertIn(f'[必修{i}] {title} 项目{j} 同步练习', block)
                self.assertIn(f'href="/download/gzxxjs/pjlx/{i}-{j}/index.html"', block)
        block = items(training)
        self.assertEqual(re.findall(r'<big>([^（<]+)（', block), training['courses'])
        self.assertEqual(len(re.findall(r'href="[^"]+\.mp4"[^>]*>\s*<button[^>]*>预览', block)), 4)
        page = html(intro)
        self.assertIn('<strong>ISBN</strong>：</li>', page)
        for panel in ('messages', 'profile'):
            self.assertRegex(page, rf'id="{panel}">\s*</div>')
        self.assertRegex(page, r'id="fujian">\s*<ul[^>]*>\s*</ul>')


if __name__ == '__main__':
    unittest.main()
