"""Check the five Cumulus viewers and their own synoptic charts and soundings."""
from hashlib import sha256
import json
import os
from pathlib import Path
import re
import struct
import unittest
from urllib.parse import urljoin

HANDOFF = Path(__file__).resolve().parents[1] / 'handoff'
ATLAS = json.loads((HANDOFF / 'R794/atlas.json').read_bytes())
EVIDENCE = os.environ.get('R794_EVIDENCE')


class Atlas(unittest.TestCase):
    def test_source_chain(self):
        old = next(r for r in json.loads((HANDOFF / 'R760/world.json').read_bytes())['checks']
                   if r['id'] == 'V036')
        self.assertEqual((ATLAS['id'], ATLAS['topic'], ATLAS['questions']),
                         ('V036', old['topic'], old['original']['questions']))
        self.assertEqual((ATLAS['printed'], ATLAS['pdf'], ATLAS['counts_as_original_page']),
                         (None, None, False))
        for k in ('url', 'sha256'):
            self.assertEqual(ATLAS['source'][k], old['original'][k])
        figures = json.loads((HANDOFF / 'R748/clouds.json').read_bytes())['image_records']
        charts = {5841: ('94866', '00'), 5953: ('94866', '00'), 4896: ('02963', '12')}
        hashes = set()
        for item, orig in zip(ATLAS['figures'], figures, strict=True):
            for k in ('code', 'image_id', 'author', 'place'):
                self.assertEqual(item[k], orig[k])
            self.assertEqual(item['local'][:10], orig['taken'])
            for k in ('url', 'sha256'):
                self.assertEqual(item['viewer'][k], orig[k])
            self.assertEqual(item['photo']['url'], orig['img_url'])
            i = item['image_id']
            if i in charts:
                station, hour = charts[i]
                self.assertEqual(item['chart_utc'], orig['taken'] + 'T' + hour + ':00Z')
                self.assertEqual(item['station'].split()[0], station)
            for k, part in [('photo', 'compressed'), ('synoptic', 'original/syn'), ('sounding', 'original/upper')]:
                self.assertEqual(k in item, k == 'photo' or i in charts)
                if k in item:
                    img = item[k]
                    self.assertTrue(img['url'].startswith(f'https://cloudatlas.wmo.int/images/{part}/{i}_'))
                    self.assertRegex(img['sha256'], r'^[0-9a-f]{64}$')
                    hashes.add(img['sha256'])
        self.assertEqual(len(hashes), 11)

    @unittest.skipUnless(EVIDENCE, 'set R794_EVIDENCE for original image checks')
    def test_originals(self):
        def verify(item):
            path = Path(EVIDENCE) / item['file']
            self.assertEqual(sha256(path.read_bytes()).hexdigest(), item['sha256'], path)
            return path

        html = verify(ATLAS['source']).read_text(encoding='utf-8')
        for fig in ATLAS['figures']:
            viewer = fig['viewer']
            self.assertIn(viewer['url'].split('/')[-1], html)
            text = verify(viewer).read_text(encoding='utf-8')
            for s in (fig['code'], fig['author'], fig['local'][-5:].replace(':', '') + ' (Local Time)'):
                self.assertIn(s, text)
            urls = re.findall(r'<img id="img\d+" src="([^"]+)"', text)
            for idx, key in enumerate(('photo', 'synoptic', 'sounding')):
                if key in fig:
                    record = fig[key]
                    self.assertEqual(urljoin(viewer['url'], urls[idx]), record['url'])
                    image = verify(record).read_bytes()
                    if key == 'photo':
                        # The five WMO photographs have baseline JPEG frames (SOF0).
                        self.assertTrue(image.startswith(b'\xff\xd8') and image.endswith(b'\xff\xd9'))
                        frame = image.index(b'\xff\xc0\x00\x11\x08')
                        height, width = struct.unpack_from('>HH', image, frame + 5)
                    else:
                        self.assertIn(image[:6], (b'GIF87a', b'GIF89a'))
                        width, height = struct.unpack_from('<HH', image, 6)
                    self.assertEqual((width, height), (record['width'], record['height']))


if __name__ == '__main__':
    unittest.main()
