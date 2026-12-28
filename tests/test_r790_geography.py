"""Separate PEP catalogue/page labels from visible folios and R789 PDF matches."""
import hashlib
import html
import json
import os
from pathlib import Path
import re
import unittest
from urllib.parse import parse_qs, urljoin, urlsplit
import xml.etree.ElementTree as ET

HERE = Path(__file__).resolve().parents[1] / 'handoff'
EVIDENCE = os.getenv('R790_EVIDENCE')
RECORD = json.loads((HERE / 'R790/geography.json').read_bytes())
BOOKS = {book['book']: book for book in RECORD['books']}
LABELS = {3: ['66', '76'], 5: ['063']}
ADDITIONAL = {3: [14, 26], 5: [2, 25, 31, 38, 56]}


def sources(book):
    for key in ('copyright', 'contents', 'catalog', 'navigation'):
        yield book[key]
    for item in book['checks']:
        yield item['page']
        yield item['scan']
        yield item['lookup']
    yield from book['additional']


class Geography(unittest.TestCase):
    def test_three_unmatched_scans_and_seven_other_openings(self):
        self.assertIs(RECORD['counts_as_original_page'], False)
        self.assertEqual([b['book'] for b in RECORD['books']], [3, 5])
        old = json.loads((HERE / 'R789/originals.json').read_bytes())
        tour = json.loads((HERE / 'R789/tour.json').read_bytes())
        missing = {(b['book'], f['image']): f for b in old for f in b['folios'] if not f['pdf']}
        for n, book in BOOKS.items():
            self.assertEqual(book['title'], old[n-1]['title'])
            self.assertEqual(book['copyright']['isbn'], {3: '7-107-18665-5', 5: '7-107-17878-4'}[n])
            self.assertEqual([s['web_label'] for s in book['checks']], LABELS[n])
            self.assertEqual([s['printed'] for s in book['additional']], ADDITIONAL[n])
            self.assertTrue(set(ADDITIONAL[n]).isdisjoint({s['printed'] for s in old[n-1]['folios']}))
            for s in book['additional']:
                self.assertIn('页脚 ' + str(s['printed']), s['locator'])
                self.assertNotIn('pdf', s)
            for item in book['checks']:
                image = int(item['web_label'])
                scan = missing.pop((n, image))
                for key in ('url', 'sha256'):
                    self.assertEqual(item['scan'][key], scan[key])
                self.assertIsNone(item['pdf'])
                self.assertEqual(item['printed'], scan['printed'])
                if n == 3:
                    entry = next(e for e in tour['entries'] if e['image'] == image)
                    self.assertEqual(item['chapter'], entry['chapter'])
                    self.assertEqual(scan['contents_page'], image)
                    self.assertIsNone(item['printed'])
                else:
                    self.assertEqual(item['printed'], 63)
                self.assertEqual(parse_qs(urlsplit(item['lookup']['url']).query)['url'],
                                 [item['publisher_image']])
        self.assertFalse(missing)
        for key in ('contents', 'copyright'):
            s = BOOKS[3][key]
            self.assertIn((s['url'], s['sha256']), {(t['url'], t['sha256']) for t in tour['sources']})

    def test_sources_and_optional_local_replay(self):
        seen = set()
        for n, book in BOOKS.items():
            for src in sources(book):
                self.assertRegex(src['sha256'], r'^[0-9a-f]{64}$')
                self.assertRegex(src['file'], r'^geo/[A-Za-z0-9.]+$')
                self.assertNotIn(src['file'], seen)
                seen.add(src['file'])
                if 'archive' in src:
                    self.assertEqual(urlsplit(src['url']).netloc, 'www.pep.com.cn')
                    self.assertRegex(src['archive'], r'^https://web\.archive\.org/web/\d{14}id_/'
                                     + re.escape(src['url']) + '$')
                if EVIDENCE:
                    buf = (Path(EVIDENCE) / src['file']).read_bytes()
                    self.assertEqual(hashlib.sha256(buf).hexdigest(), src['sha256'], src['file'])
                    if src['file'].startswith('geo/m'):
                        # The old .jpg URLs actually served WebP.
                        self.assertEqual(buf[:4] + buf[8:12], b'RIFFWEBP')
                    elif src['file'].endswith(('.gif', '.jpg')):
                        self.assertTrue(buf.startswith((b'GIF89a', b'\xff\xd8\xff')))
            if EVIDENCE:
                self.check_archives(n, book)

    def check_archives(self, n, book):
        def text(src):
            return (Path(EVIDENCE) / src['file']).read_bytes().decode('gb18030')

        anchors = re.findall(r'<a\b[^>]*?href="([^"]+)"[^>]*>(.*?)</a>', text(book['catalog']), re.I | re.S)
        by_url = {urljoin(book['catalog']['url'], url):
                  ' '.join(html.unescape(re.sub('<[^>]+>', '', body)).split()) for url, body in anchors}
        index = ET.fromstring(text(book['navigation']))
        labels = [item.text for item in index.findall('.//D/T')]
        for left, right in ({3: [('64', '67'), ('75', '77')], 5: [('061', '064')]})[n]:
            self.assertEqual(labels[labels.index(left)+1], right)
        for row in book['checks']:
            label = row['web_label']
            self.assertNotIn(label, labels)
            page = row['page']
            self.assertEqual(by_url[page['url']], row['chapter'])
            raw = text(page)
            self.assertIn(f'<title>{label}</title>', raw)
            self.assertIn(f'<div class=title>{label}</div>', raw)
            self.assertIn(row['publisher_image'], [urljoin(page['url'], link)
                          for link in re.findall(r'<img\b[^>]*?src="([^"]+)"', raw, re.I)])
            query = json.loads(text(row['lookup']))
            self.assertEqual(query['url'], row['publisher_image'])
            self.assertEqual(query['archived_snapshots'], {})


if __name__ == '__main__':
    unittest.main()
