"""Compare three section openers without assigning a printed page to the tide diagram."""
from hashlib import sha256
import json
import os
from pathlib import Path
import unittest

from r761_placements import before_r789


ROOT = Path(__file__).resolve().parents[1]
CACHE = os.environ.get('R785_EVIDENCE')
OPENERS = [
    (38, '第一节 太阳和太阳系', 'zfirst.jpg', 'W020100827393076001761.jpg', 38, 54, 5.98398),
    (49, '第二节 月球和地月系', 'zprev.jpg', 'W020100827393058668647.jpg', 57, 46, 5.90646),
    (56, '第三节 月相和潮汐变化', 'z56.jpg', 'W020100827393052889709.jpg', 39, 53, 7.62658),
]


def read(path):
    return json.loads((ROOT / path).read_bytes())


class TideImages(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.doc = read('handoff/R785/tide.json')
        cls.pages = cls.doc['reference_pages']

    def test_target_remains_unpaginated(self):
        row, = [r for r in read('handoff/R785/remaining.json') if r['id'] == 'V205']
        prior, = [r for r in read('handoff/R782/remaining.json') if r['id'] == 'V205']
        self.assertEqual(row, prior)
        self.assertEqual((self.doc['id'], self.doc['printed'], row['kind']), ('V205', None, 'pending'))
        scan = read('handoff/R773/tide.json')['image']
        image = self.doc['primary']
        self.assertEqual(image, dict(url=row['reference'], file='59.jpg', sha256=scan['sha256']))
        self.assertEqual(scan['url'], row['reference'])
        self.assertIn('不能确定图2.28的印次或页脚', self.doc['note'])
        self.assertIn('日期字段不代表出版时间', self.doc['note'])
        target, = [t for t in read('content/subjects/science.json')['topics'] if t['id'] == row['topic']]
        ed, = [e for e in before_r789(target) if (e['name'], e['volume']) == (row['edition'], row['volume'])]
        self.assertEqual((ed['reference'], ed['grade']), (image['url'], 12))
        self.assertIn('图 2.28', ed['location'])
        self.assertNotIn('diagnostic_questions', ed)

    def test_section_evidence(self):
        self.assertEqual(len(self.pages), 3)
        for record, (page, title, file, name, x, y, error) in zip(self.pages, OPENERS, strict=True):
            with self.subTest(page=page):
                self.assertEqual((record['printed'], record['title']), (page, title))
                self.assertEqual(record['box'], [x, y, x + 560, y + 780])
                self.assertEqual(record['mae'], error)
                full, image = record['full'], record['image']
                self.assertEqual(full['file'], file)
                self.assertEqual(full['url'], 'https://images.szxuexiao.com/uploadimages/keben/' + name)
                self.assertEqual(image['file'], f'{page}.jpg')
                self.assertEqual(image['url'], f'https://www.dljs.net/uploads/allimg/rjxx1/{page}.jpg')
                for src in (full, image):
                    self.assertRegex(src['sha256'], r'^[0-9a-f]{64}$')
        opener, = [r for r in read('handoff/R748/tides.json')['sources'] if r['printed'] == 56]
        scan, = [r for r in read('handoff/R779/scans.json') if (r['book'], r['image']) == (1, 56)]
        self.assertEqual(self.pages[-1]['full']['sha256'], opener['sha256'])
        self.assertEqual(self.pages[-1]['image']['sha256'], scan['image_sha256'])
        self.assertIsNone(scan['printed'])

    if CACHE:
        def test_originals_and_alignment(self):
            # Only the optional image replay needs Pillow with WebP support.
            from PIL import Image, ImageChops

            def decode(item, fmt, size):
                path = Path(CACHE) / 'tide' / item['file']
                self.assertEqual(sha256(path.read_bytes()).hexdigest(), item['sha256'], path.name)
                with Image.open(path) as image:
                    self.assertEqual((image.format, image.size), (fmt, size))
                    return image.convert('L'), image.getexif().get(306)

            decode(self.doc['primary'], 'WEBP', (560, 780))
            for row in self.pages:
                with self.subTest(page=row['printed']):
                    full, stamp = decode(row['full'], 'JPEG', (650, 920))
                    part, _ = decode(row['image'], 'WEBP', (560, 780))
                    self.assertEqual(stamp, row['exif_timestamp'])

                    def difference(x, y):
                        box = [x, y, x + part.width, y + part.height]
                        counts = ImageChops.difference(part, full.crop(box)).histogram()
                        return sum(i * n for i, n in enumerate(counts)), box

                    total, best = min(difference(x, y) for x in range(34, 62) for y in range(42, 59))
                    self.assertEqual(best, row['box'])
                    self.assertEqual(round(total / (part.width * part.height), 5), row['mae'])


if __name__ == '__main__':
    unittest.main()
