"""Check all 929 R759 standard locators, including the ends of continuation pages.

R759_STANDARDS_EVIDENCE optionally points to a directory containing the three
PDFs (china, main, mobile subdirectories) and the numbered WebP files in science.
"""
from collections import Counter
from hashlib import sha256
import json
import os
from pathlib import Path
import re
import unittest


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R759'
JUNIOR = 'moe-junior-geography-2025'
SENIOR = 'moe-senior-geography-2025'
IT = 'moe-senior-information-technology-2025'
SCIENCE = 'moe-science-2025'
# File, source digest, PDF leaves, all rows, new rows, all/new two-page rows.
PDFS = {
    JUNIOR: ('china/junior.pdf', 'ae4f7c34ee636745d8dec515b38d4d96037bf174f77c96cb584e0f55e5d27d7e', 61, 98, 98, 8, 8),
    SENIOR: ('main/geo.pdf', '1f3df5aca5c8d55e8528c6496ab76a7c8c8546424b80402c1f62d2ee88f8df9e', 60, 171, 140, 3, 2),
    IT: ('mobile/standard.pdf', 'bcbc9c5d7e07b1941c52fd8280ea194fbf4d923700c2ddcd36906ebd9c453d73', 64, 144, 101, 7, 4),
}
# Bind only the registered labels, first/last printed pages and URLs.
LOCATORS = {
    JUNIOR: 'e13f3721c9a6ecd520a47df4ff9b6136386cb5e623b8f212b26961c8591d64c4',
    SENIOR: '28a5c1d6a2adef27c95c5a3a809b9b4a4fcc5bcf9a2fba3e5afebffa64e32c46',
    IT: 'a579dd7096c01c6566a72ce4761e95438bb9de8ddeb1b5f92f60e7a0f4fc43be',
    SCIENCE: '1766f7a4d63a7a6fd6ce78368ce3610f9015ffc123d84b4712cf93bab5f4bb10',
}
# Senior geography content numbers omit folios. A tuple gives the first and
# last printed page for a single requirement, listed here in module order.
MODULES = {
    '高中必修 · 地理1': [10] * 4 + [11] * 8,
    '高中必修 · 地理2': [12] * 11,
    '高中选择性必修1 · 自然地理基础': [13] * 2 + [14] * 7,
    '高中选择性必修2 · 区域发展': [15] * 9,
    '高中选择性必修3 · 资源、环境与国家安全': [16] * 5 + [17] * 3,
    '高中选修1 · 天文学基础': [18] * 10,
    '高中选修2 · 海洋地理': [19] * 11,
    '高中选修3 · 自然灾害与防治': [20] * 9 + [(20, 21)],
    '高中选修4 · 环境保护': [21] * 6 + [(21, 22)] + [22] * 5,
    '高中选修5 · 旅游地理': [22] * 2 + [23] * 7,
    '高中选修6 · 城乡规划': [23] * 3 + [24] * 7,
    '高中选修7 · 政治地理': [24] + [25] * 9,
    '高中选修8 · 地理信息技术应用': [26] * 10,
    '高中选修9 · 地理野外实习': [27] * 10,
}


def read(path):
    return json.loads(path.read_bytes())


def coverage(rows):
    lines = [f"{r['section']}\t{r['printed_pages'][0]}\t{r['printed_pages'][-1]}\t{r['reference']}"
             for r in rows]
    return sha256(('\n'.join(sorted(lines)) + '\n').encode()).hexdigest()


class StandardPagesR759(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.data = read(HERE / 'standards.json')
        cls.documents = {r['standard']: r for r in cls.data['pdfs']}
        cls.science = read(HERE / 'standard-summary.json')
        cls.images = {p['printed']: p for p in cls.science['pages']}
        cls.rows = {}
        for name in ('geography', 'information-technology-senior', 'science'):
            cls.rows.update(read(ROOT / 'content/standards' / (name + '.json')))

    def test_sources_and_totals(self):
        self.assertEqual(self.data['science'], 'standard-summary.json')
        self.assertEqual(self.science['standard'], SCIENCE)
        self.assertCountEqual([r['standard'] for r in self.data['pdfs']], PDFS)
        fields = ('rows', 'new', 'spanning', 'new_spanning')
        for key, (_, digest, leaves, *counts) in PDFS.items():
            doc = self.documents[key]
            self.assertEqual((doc['sha256'], doc['pdf_pages'], doc['offset']), (digest, leaves, 3))
            self.assertEqual([doc[k] for k in fields], counts)
            self.assertRegex(doc['url'], r'^https://[^#]+\.pdf$')
            self.assertEqual(len(self.rows[key]), doc['rows'])
        self.assertEqual((self.science['rows'], self.science['spanning'], len(self.images)), (516, 12, 68))
        for k, image_count, expected in zip(fields, (516, 516, 12, 12), (929, 855, 30, 26), strict=True):
            self.assertEqual(self.data[k], expected)
            self.assertEqual(sum(d[k] for d in self.documents.values()) + image_count, expected)

    def test_every_first_and_last_page(self):
        numbered = {}
        for module, spans in MODULES.items():
            number, = re.findall(r'\d+', module)
            for i, span in enumerate(spans, 1):
                numbered[f'{module} · {number}.{i}'] = list(span) if isinstance(span, tuple) else [span]
        for key, digest in LOCATORS.items():
            rows = self.rows[key]
            self.assertEqual(len(rows), len({r['section'] for r in rows}))
            doc = self.science if key == SCIENCE else self.documents[key]
            starts, entries = Counter(), Counter()
            for r in rows:
                label = r['section']
                with self.subTest(section=label):
                    match = re.search(r'第\s*(\d+)(?:\s*[–—-]\s*(\d+))?\s*页', label)
                    if match:
                        begin, end = match.groups()
                        pages = list(range(int(begin), int(end or begin) + 1))
                    else:
                        self.assertEqual(key, SENIOR)
                        pages = numbered.pop(label)
                    self.assertTrue(all(type(p) is int for p in r['printed_pages']))
                    self.assertEqual(r['printed_pages'], pages)
                    starts[pages[0]] += 1
                    entries.update(pages)
                    if key == SCIENCE:
                        self.assertEqual(r['reference'], self.images[pages[0]]['url'])
                        self.assertIn(pages[-1], self.images)
                    else:
                        self.assertEqual(r['reference'], f"{doc['url']}#page={pages[0] + doc['offset']}")
                        self.assertLessEqual(pages[-1] + doc['offset'], doc['pdf_pages'])
            self.assertEqual(coverage(rows), digest)
            self.assertEqual(len(entries), doc['distinct_pages'])
            if key == SCIENCE:
                for p, image in self.images.items():
                    self.assertEqual((starts[p], entries[p]), (image['starts'], image['entries']))
                self.assertEqual(set(entries) - set(starts), {25})
        self.assertFalse(numbered)

    def test_continuation_records(self):
        previous = {JUNIOR: set(), SENIOR: {20}, IT: {20, 25, 34}}
        for key in LOCATORS:
            doc = self.science if key == SCIENCE else self.documents[key]
            spans = {r['section']: r['printed_pages'] for r in self.rows[key] if len(r['printed_pages']) > 1}
            self.assertEqual(len(spans), doc['spanning'])
            self.assertCountEqual([r['section'] for r in doc['spans']], spans)
            for item in doc['spans']:
                first, last = spans[item['section']]
                self.assertEqual(item['printed_pages'], [first, last])
                self.assertEqual(last, first + 1)
                self.assertTrue(item['locator'].strip())
                if key != SCIENCE:
                    self.assertIs(item['new'], first not in previous[key])

    def test_optional_source_bytes(self):
        cache = os.environ.get('R759_STANDARDS_EVIDENCE')
        if cache:
            files = {path: digest for path, digest, *_ in PDFS.values()}
            files.update({f'science/{p}.webp': data['sha256'] for p, data in self.images.items()})
            self.assertEqual(len(files), 71)
            for path, digest in files.items():
                with self.subTest(file=path):
                    self.assertEqual(sha256((Path(cache) / path).read_bytes()).hexdigest(), digest)


if __name__ == '__main__':
    unittest.main()
