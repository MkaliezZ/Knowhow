"""Check two web citations against later or earlier printings without borrowing their pages."""
import hashlib
from html import unescape
import json
import os
from pathlib import Path
import re
import unittest

HERE = Path(__file__).resolve().parents[1] / 'handoff/R771'
CACHE = os.getenv('R771_EVIDENCE')
SCANS = {
    '0.pdf': (3, 4, 250, 243, '712d71f6dad2ea7a9c42258a939d91b700c9d84eabba30a26486141ca24cddb1'),
    '2.pdf': (13, 14, 74, 68, 'd3953f81f170867c991558bb62869a7cefc06bb6a68e0112aef2b93f167e9c4d'),
    '3.pdf': (1, 2, 66, 68, 'b7dbb882933454ce9d353e55da49f092afe9030e8491780b69ac2c2f2ba453db'),
}
PASSAGES = {
    'V104': (166, '29e452328f0f38dc41954e5b27a4183094b376146841565d0cf2fd7fe36e68d6'),
    'V108': (565, 'edf029bf067a2a86898ae8f6e78f416f696b6efc711391b9f8c658adf1017577'),
}


def normalize(s):
    return re.sub('[^a-z]', '', s.casefold())


def passage(text, markers, occurrence=1):
    start, end = (normalize(markers[key]) for key in ('start', 'end'))
    starts = [m.start() for m in re.finditer(start, text)]
    assert len(starts) == occurrence
    offset = starts[-1]
    return text[offset:text.index(end, offset) + len(end)]


def digest(text):
    return hashlib.sha256(text.encode('ascii')).hexdigest()


class Editions(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = json.loads((HERE / 'editions.json').read_bytes())
        cls.files = {s['file']: s for row in cls.rows for s in row['sources']}

    def test_registered_web_editions_stay_unpaginated(self):
        old = {r['id']: r for r in json.loads((HERE.parent / 'R769/remaining.json').read_bytes())}
        self.assertEqual([r['id'] for r in self.rows], ['V104', 'V108'])
        self.assertEqual(len({r['topic'] for r in self.rows}), 1)
        for row, expected in zip(self.rows, [
            ['V104', 'future', '0.pdf', '0.txt'],
            ['V108', 'phindex', 'loc', 'harper', '2.pdf', '2.txt', '3.pdf', '3.txt'],
        ], strict=True):
            key = row['id']
            self.assertEqual([s['file'] for s in row['sources']], expected)
            self.assertEqual((row['topic'], row['reference']), (old[key]['topic'], old[key]['reference']))
            self.assertEqual(row['reference'], self.files[key]['url'])
            self.assertEqual(self.files[key]['sha256'], old[key]['sources'][0]['sha256'])
            self.assertFalse(row['assigns_page_to_web_text'])
            self.assertEqual((row['printed'], row['pdf']), (None, None))
            self.assertIn('未核到', row['scope'])
            match = row['comparison']
            self.assertEqual((match['letters'], match['sha256']), PASSAGES[key])
        for file, src in self.files.items():
            if file not in SCANS:
                self.assertEqual((src['printed'], src['pdf']), (None, None))
                continue
            self.assertEqual(tuple(src[k] for k in ('title_pdf', 'copyright_pdf', 'pdf', 'printed', 'sha256')),
                             SCANS[file])
            ocr = self.files[file.replace('.pdf', '.txt')]
            self.assertTrue(src['url'].startswith('https://archive.org/download/'))
            self.assertEqual(src['url'].rsplit('/', 1)[0], ocr['url'].rsplit('/', 1)[0])
        self.assertEqual(self.files['future']['url'], old['V104']['sources'][1]['url'])
        self.assertEqual(self.files['phindex']['url'], 'https://www.marxists.org/reference/archive/hegel/phindex.htm')
        self.assertEqual(self.files['loc']['url'], 'https://lccn.loc.gov/67008659/marcxml')
        self.assertIn('Anchor Books 1972', self.rows[0]['scope'])
        self.assertIn('Harper 1967', self.rows[1]['scope'])

    @unittest.skipUnless(CACHE, 'Set R771_EVIDENCE to verify local scans, web pages and OCR')
    def test_original_files_and_paragraphs(self):
        folder = Path(CACHE) / 'main'
        texts = {}
        for file, src in self.files.items():
            path = folder / file
            with path.open('rb') as f:
                self.assertEqual(hashlib.file_digest(f, 'sha256').hexdigest(), src['sha256'], file)
            if file in SCANS:
                continue
            raw = path.read_text(encoding='utf-8', errors='replace')
            if not file.endswith('.txt'):
                raw = unescape(re.sub('<[^>]*>', '', raw))
            texts[file] = normalize(raw)
        for file, words in {'future': ['The Fiery Brook', 'Zawar Hanfi, 1972'],
                            'phindex': ['Torchbooks edition 1967', 'J B Baillie'],
                            'loc': ['r19671931', 'Reprint of the 2d rev. ed. published 1931'],
                            'harper': ['TB 1303', 'Reprint of the 2nd rev. ed. published 1931']}.items():
            # Edition years and series numbers are significant in the bibliographic notes.
            raw = unescape(re.sub('<[^>]*>', '', (folder / file).read_text()))
            compact = re.sub('[^a-z0-9]', '', raw.casefold())
            for term in words:
                self.assertTrue(re.sub('[^a-z0-9]', '', term.casefold()) in compact, (file, term))
        for row in self.rows:
            key, spec = row['id'], row['comparison']
            web = passage(texts[key], spec)
            self.assertEqual((len(web), digest(web)), PASSAGES[key])
            for src in row['sources']:
                name = src['file']
                if name.endswith('.txt'):
                    self.assertEqual(passage(texts[name], spec, 2 if name == '0.txt' else 1), web)
        para = self.rows[1]['comparison']['paragraph']
        variants = {name: passage(texts[name], para) for name in ('V108', '2.txt', '3.txt')}
        self.assertEqual({name: digest(p) for name, p in variants.items()}, para['sha256'])
        self.assertEqual(variants['V108'].replace('recognise', 'recognize'), variants['3.txt'])
        self.assertEqual(variants['2.txt'].replace('iagaleries', 'inthatvariety'), variants['3.txt'])


if __name__ == '__main__':
    unittest.main()
