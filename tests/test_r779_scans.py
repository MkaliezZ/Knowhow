"""R779 scan evidence and the exact catalog changes since R777."""
from collections import Counter
from hashlib import sha256
import json
import os
from pathlib import Path
import re
import unittest
from urllib.parse import urljoin, urlsplit

from page_reference import page_numbers
from r761_placements import before_r780


ROOT = Path(__file__).resolve().parents[1]
CACHE = os.getenv('R779_EVIDENCE')
DIRECTORIES = {1: 431, 2: 430, 3: 429, 4: 435, 5: 428, 6: 427, 7: 426}


def read(path):
    return json.loads((ROOT / path).read_bytes())


def article_image(html, mobile):
    # Both layouts contain unrelated navigation and recommendation thumbnails.
    section = b'article-content' if mobile else b'content'
    pattern = (rb'<div class="' + section + rb'"[^>]*>\s*(?:</p>\s*)?(?:<center>\s*)?'
               rb'<img\b[^>]*?\ssrc="([^"]+)"')
    src, = re.findall(pattern, html)
    url = urlsplit(urljoin('https://www.dljs.net/', src.decode('ascii')))
    if url.scheme not in ('http', 'https') or url.netloc != 'www.dljs.net':
        raise ValueError('Unexpected source of article image')
    return url._replace(scheme='https').geturl()


class Scans(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.old = read('handoff/R777/scans.json')
        cls.current = read('handoff/R779/scans.json')

    def test_each_scan_and_its_provenance(self):
        self.assertEqual(len(self.current), 202)
        self.assertEqual(len({r['reference'] for r in self.current}), 202)
        self.assertEqual(Counter(r['book'] for r in self.current),
                         {1: 42, 2: 41, 3: 35, 4: 27, 5: 19, 6: 20, 7: 18})
        for old, row in zip(self.old, self.current, strict=True):
            book, image = row['book'], row['image']
            with self.subTest(book=book, image=image):
                self.assertEqual(row.keys(), (old.keys() - {'placements'}) | {'footer', 'position'})
                for name in ('book', 'image', 'reference'):
                    self.assertEqual(row[name], old[name])
                if old['image_sha256']:
                    self.assertEqual(row['image_sha256'], old['image_sha256'])
                self.assertRegex(row['image_sha256'], r'^[a-f0-9]{64}$')
                if not old['reader'] and row['reader']:
                    self.assertEqual(row['verified_in'], 'R779')
                    self.assertRegex(row['reader_sha256'], r'^[a-f0-9]{64}$')
                    self.assertRegex(row['reader'], rf'^https://(?:www|m)\.dljs\.net/dlkb/{DIRECTORIES[book]}/'
                                                    r'\d+(?:_\d+)?\.html$')
                else:
                    for name in ('reader', 'reader_sha256', 'verified_in'):
                        self.assertEqual(row[name], old[name])
                if row['printed'] is None:
                    self.assertEqual((row['footer'], row['position']), (None, None))
                else:
                    self.assertIs(type(row['printed']), int)
                    self.assertEqual(row['printed'], image)
                    self.assertIsNotNone(row['image_sha256'])
                    self.assertTrue(row['footer'].strip())
                    self.assertEqual(row['position'], '右下' if image % 2 else '左下')
        readers = [r['reader'] for r in self.current if r['reader']]
        self.assertEqual(len(set(readers)), 202)
        self.assertEqual(Counter(urlsplit(url).hostname for url in readers),
                         {'www.dljs.net': 179, 'm.dljs.net': 23})
        self.assertEqual(Counter(r['verified_in'] for r in self.current),
                         {'R779': 92, 'R777': 108, 'R773': 1, 'R758': 1})
        # These are the individual folios read on the supplied scans. Book 4
        # mixes complete and cropped scans, including within the same chapter.
        numbered = {(r['book'], r['image']) for r in self.current if r['printed'] is not None}
        self.assertEqual(numbered, {(4, 59), (4, 60)} |
                         {(r['book'], r['image']) for r in self.old if r['book'] in (5, 6, 7)})

    def test_328_original_placements_and_only_the_verified_prefixes(self):
        books = {}
        for stem in ('geography', 'science'):
            for topic in read(f'content/subjects/{stem}.json')['topics']:
                for i, entry in enumerate(before_r780(topic)):
                    if 'dljs.net' in (entry.get('reference') or ''):
                        books[topic['id'], i] = entry
        self.assertEqual(len(books), 328)
        prior = []
        linked = numbered = paired = 0
        for old, row in zip(self.old, self.current, strict=True):
            printed = row['printed']
            prefix = '' if printed is None else f'印刷第{printed}页（入口书影页脚） · '
            for slot in old['placements']:
                key = slot['topic'], slot['index']
                book = dict(books.pop(key))
                self.assertEqual((book['reference'], book.get('reader')), (row['reference'], row['reader']), key)
                self.assertEqual('reader' in book, bool(row['reader']))
                self.assertTrue(book['location'].startswith(prefix), key)
                self.assertEqual(page_numbers(book)[0], str(printed or ''), key)
                linked += not old['reader']
                if printed is not None:
                    numbered += 1
                    paired += bool(book.get('diagnostic_questions'))
                book['location'] = book['location'][len(prefix):]
                self.assertNotIn('入口书影页脚', book['location'])
                book.pop('reader', None)
                if old['reader']:
                    book['reader'] = old['reader']
                prior.append([*key, book])
        self.assertFalse(books)
        self.assertEqual((linked, numbered, paired), (135, 88, 56))
        # All original fields, including chapter, source, unnumbered captions and question order.
        raw = json.dumps(sorted(prior), sort_keys=True, ensure_ascii=False, separators=(',', ':'))
        self.assertEqual(sha256(raw.encode()).hexdigest(),
                         'a9baa90fe989c5241f1df7fe7c8deb5a6d90172d22262e5c94d5ed8948ed8650')

    if CACHE:
        def test_original_images_and_first_article_images(self):
            root = Path(CACHE)
            for old, row in zip(self.old, self.current, strict=True):
                book = row['book']
                filename = row['reference'].rsplit('/', 1)[1]
                if old['image_sha256']:
                    file = root / 'legacy' / f"b{book}_{row['image']}.jpg"
                elif book <= 2:
                    file = root / 'geo12' / f'rjxx{book}_{filename}'
                else:
                    file = root / 'geo37' / f'www.dljs.net-uploads-allimg-rjxx{book}-{filename}'
                data = file.read_bytes()
                self.assertEqual(sha256(data).hexdigest(), row['image_sha256'], file)
                self.assertTrue(data.startswith((b'\xff\xd8\xff', b'\x89PNG', b'GIF8')) or
                                (data[:4] == b'RIFF' and data[8:12] == b'WEBP'), file)
                if row['verified_in'] == 'R779':
                    url = urlsplit(row['reader'])
                    mobile = url.hostname == 'm.dljs.net'
                    if book <= 2:
                        folder = root / 'geo12'
                        if mobile:
                            folder /= 'mobile'
                        file = folder / Path(url.path).name
                    else:
                        file = root / 'geo37' / (url.netloc + url.path.replace('/', '-'))
                    data = file.read_bytes()
                    self.assertEqual(sha256(data).hexdigest(), row['reader_sha256'], file)
                    self.assertEqual(article_image(data, mobile), row['reference'], file)


if __name__ == '__main__':
    unittest.main()
