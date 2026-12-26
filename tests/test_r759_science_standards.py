"""Verify science page citations. R759_SCIENCE_EVIDENCE can point to the WebP originals."""
from collections import Counter
from hashlib import sha256
import json
import os
from pathlib import Path
import re
import unittest


ROOT = Path(__file__).resolve().parents[1]
STANDARD = 'moe-science-2025'
# These hashes bind the registered titles and links and the 68 verified image files,
# without freezing the question lists or outcomes in future subject revisions.
ORIGINALS = '63f0ea3d324267852ce18f8bf5126790106dc1bcafcd75eaae9487385bac041b'
IMAGES = '165e20741d5dcf69c4856253b4fbd31e63d80a86c8b48c579548aa28a3b5cdb7'
CONTINUATIONS = {9, 24, 30, 38, 39, 45, 52, 69, 112, 113, 114, 116}
LAST_ONLY = 'https://img.bim99.cn/ssd/ssd4/103/2026-03-24/103_17743118985778.webp'


def fingerprint(lines):
    return sha256(('\n'.join(sorted(lines)) + '\n').encode()).hexdigest()


class ScienceStandardsR759(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = json.loads((ROOT / 'content/standards/science.json').read_bytes())[STANDARD]
        cls.links = {r['printed_pages'][0]: r['reference'] for r in cls.rows}
        cls.images = {**cls.links, 25: LAST_ONLY}

    def test_every_reference_keeps_its_first_printed_page(self):
        self.assertEqual(len(self.rows), 516)
        self.assertEqual(len({r['section'] for r in self.rows}), 516)
        self.assertEqual(fingerprint(r['section'] + '\t' + r['reference'] for r in self.rows), ORIGINALS)
        self.assertEqual((len(self.links), len(set(self.links.values()))), (67, 67))
        self.assertEqual((len(self.images), len(set(self.images.values()))), (68, 68))
        for row in self.rows:
            with self.subTest(section=row['section']):
                start, end = re.search(r'印刷第(\d+)(?:[–-](\d+))?页', row['section']).groups()
                pages = row['printed_pages']
                self.assertTrue(all(type(p) is int for p in pages))
                self.assertEqual(pages, list(range(int(start), int(end or start) + 1)))
                self.assertEqual(self.links[pages[0]], row['reference'])
                self.assertLessEqual(set(pages), self.images.keys())

    def test_continuations_and_optional_original_images(self):
        spans = {r['section']: r['printed_pages'] for r in self.rows if len(r['printed_pages']) > 1}
        self.assertCountEqual(spans.values(), [[p, p + 1] for p in CONTINUATIONS])
        self.assertEqual(Counter(len(r['printed_pages']) for r in self.rows), {1: 504, 2: 12})
        starts = Counter(r['printed_pages'][0] for r in self.rows)
        entries = Counter(p for r in self.rows for p in r['printed_pages'])
        self.assertEqual(set(entries) - set(starts), {25})
        self.assertEqual(set(entries), self.images.keys())
        folder = os.environ.get('R759_SCIENCE_EVIDENCE')
        summary = ROOT / 'handoff/R759/standard-summary.json'
        if folder:
            cache = Path(folder)
            lines = []
            for page, url in self.images.items():
                raw = (cache / f'{page}.webp').read_bytes()
                self.assertEqual((raw[:4], raw[8:12]), (b'RIFF', b'WEBP'))
                lines.append(f'{page}\t{url}\t{sha256(raw).hexdigest()}')
            self.assertEqual(fingerprint(lines), IMAGES)
            if not summary.exists():
                summary = cache / 'standard-summary.json'
        if folder or summary.exists():
            evidence = json.loads(summary.read_bytes())
            self.assertEqual(evidence['standard'], STANDARD)
            pages = evidence['pages']
            self.assertEqual([p['printed'] for p in pages], sorted(self.images))
            self.assertEqual(fingerprint(f"{p['printed']}\t{p['url']}\t{p['sha256']}" for p in pages), IMAGES)
            for page in pages:
                p = page['printed']
                self.assertEqual((page['url'], page['starts'], page['entries']),
                                 (self.images[p], starts[p], entries[p]))
            self.assertEqual({s['section']: s['printed_pages'] for s in evidence['spans']}, spans)


if __name__ == '__main__':
    unittest.main()
