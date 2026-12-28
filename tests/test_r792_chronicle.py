"""Keep the compiler's print edition, newswire and original web records distinct."""
from hashlib import sha256
from html import unescape
import json
import os
from pathlib import Path
import re
import unittest


HERE = Path(__file__).resolve().parents[1] / 'handoff'
DATA = json.loads((HERE / 'R792/chronicle.json').read_bytes())
EVIDENCE = os.getenv('R792_EVIDENCE')
BASE = 'https://ebook.dswxyjy.org.cn/dswxbooks/storage/files/20220426/5af9d9d75e48262323723ad48bc2d29046929/'
PARTS = {
    '1949年10月1日': [(69, 62, 104), (70, 63, 279)],
    '1956年1月15日': [(86, 79, 94)],
    '1978年12月18日至22日': [(115, 108, 159), (116, 109, 114)],
}


def clean(line):
    return ''.join(unescape(re.sub('<[^>]*>', '', line)).split())


class Chronicle(unittest.TestCase):
    def test_book_and_scans(self):
        book = DATA['book']
        self.assertEqual((book['editor'], book['publisher'], book['isbn']),
                         ('中共中央党史和文献研究院', '人民出版社', '978-7-01-023528-8'))
        self.assertEqual((book['edition'], book['printing'], book['images']),
                         ('2021年7月第1版', '2021年7月北京第1次印刷', 257))
        self.assertEqual(DATA['detail']['url'], 'https://ebook.dswxyjy.org.cn/detail/322')
        self.assertEqual(DATA['reader']['url'], BASE + 'mobile/index.html')
        self.assertEqual(DATA['announcement']['url'], 'https://www.dswxyjy.org.cn/n1/2021/0628/c428038-32142493.html')
        folios = [(2, None), (256, None), (4, 2), (5, 3)]
        folios.extend((i, page) for parts in PARTS.values() for i, page, _ in parts)
        self.assertEqual([(s['image'], s['printed']) for s in DATA['images']], folios)
        for scan in DATA['images']:
            number = scan['image']
            self.assertEqual(scan['url'], BASE + f'files/mobile/{number}.jpg?220426184925')
            self.assertEqual(scan['file'], f'extra/{number}.jpg')
            self.assertRegex(scan['sha256'], '^[0-9a-f]{64}$')
            self.assertTrue(scan['locator'])

    def test_web_scope_and_wire_matches(self):
        self.assertIs(DATA['counts_as_original_page'], False)
        gaps = {r['id']: r for r in json.loads((HERE / 'R792/remaining.json').read_bytes())}
        prior = json.loads((HERE / 'R778/events.json').read_bytes())
        self.assertEqual([r['id'] for r in DATA['records']], ['V065', 'V074'])
        for row, old in zip(DATA['records'], prior, strict=True):
            source = gaps[row['id']]
            for field in ('id', 'topic', 'reference', 'questions', 'sha256'):
                self.assertEqual(row[field], old[field])
            self.assertEqual((row['topic'], row['reference'], row['sha256']),
                             (source['topic'], source['reference'], source['sources'][0]['sha256']))
            self.assertIsNone(row['printed'])
            self.assertEqual('file' in row, row['id'] == 'V074')
            for key in ('url', 'sha256'):
                self.assertEqual(DATA['wire'][key], old['wire'][key])
            for entry, saved in zip(row['entries'], old['matches'], strict=True):
                for key in ('date', 'wire_line', 'characters', 'sha256'):
                    self.assertEqual(entry[key], saved[key])
                parts = entry['parts']
                self.assertEqual([(s['image'], s['printed'], s['characters']) for s in parts],
                                 PARTS[entry['date']])
                self.assertEqual(sum(s['characters'] for s in parts), entry['characters'])

    @unittest.skipUnless(EVIDENCE, 'Set R792_EVIDENCE to check saved scans and web texts')
    def test_local_sources(self):
        def original(row):
            raw = (Path(EVIDENCE) / row['file']).read_bytes()
            self.assertEqual(sha256(raw).hexdigest(), row['sha256'], row['file'])
            return raw

        for scan in DATA['images']:
            self.assertTrue(original(scan).startswith(b'\xff\xd8\xff'))
        self.assertIn('人民出版社将于近期出版单行本', original(DATA['announcement']).decode('gb18030'))
        detail = original(DATA['detail']).decode()
        self.assertIn(DATA['reader']['url'], detail)
        self.assertIn(DATA['book']['editor'], detail)
        self.assertIn(DATA['book']['title'], original(DATA['reader']).decode())
        wire = original(DATA['wire']).decode().splitlines()
        for row in DATA['records']:
            for entry in row['entries']:
                text = clean(wire[entry['wire_line'] - 1])
                self.assertEqual(sha256(text.encode()).hexdigest(), entry['sha256'])
                if row['id'] == 'V074':
                    period = clean(original(row).decode().splitlines()[67])
                    start = period.index('12月18日－22日', period.index('1978年'))
                    self.assertEqual(period[start:period.index('12月23日', start)], text)
                for part in entry['parts']:
                    n = part['characters']
                    self.assertEqual(sha256(text[:n].encode()).hexdigest(), part['wire_sha256'])
                    text = text[n:]
                self.assertFalse(text)


if __name__ == '__main__':
    unittest.main()
