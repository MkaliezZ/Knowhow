"""Reconcile R770 source records and replay local raw responses without network access."""
from collections import Counter
import gzip
import hashlib
from html.parser import HTMLParser
import json
import os
from pathlib import Path
import unittest
from urllib.parse import urldefrag, urlsplit

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R770'
CACHE = os.getenv('R770_EVIDENCE')
SUBJECTS = {'信息科技': 'information-technology-senior', '化学': 'chemistry',
            '地理': 'geography', '生物': 'biology', '科学': 'science'}
SHARED = {'V015': 'V012', 'V032': 'V031', 'V042': 'V041',
          'V047': 'V046', 'V060': 'V059', 'V125': 'V124'}
RULES = {
    'V012': 'bcbc9c5d7e07b1941c52fd8280ea194fbf4d923700c2ddcd36906ebd9c453d73',
    'V030': 'f731543b5cd3fe3dc95657d410ab92d91fe081b31045ee62693cdad8eebeef7f',
    'V035': '1f3df5aca5c8d55e8528c6496ab76a7c8c8546424b80402c1f62d2ee88f8df9e',
    'V124': 'f5924aedf3b776a8031f159c90893384a876891f261d8eb00a5b8b7840199cbf',
    'V135': '7085de949f5431e307d75ec267948ce8743c6a1a4e020fc05f62bc96bd3dc7ad',
    'V206': '084226a2f30ab147e9f920b21d0a83cbc206ea484b9ba3f52621d0f71eeef0e5',
}


def read(path):
    return json.loads(path.read_bytes())


def normalized(text):
    return ''.join(text.split()).casefold()


class VisibleText(HTMLParser):
    skip = {'script', 'style', 'svg'}

    def __init__(self):
        super().__init__()
        self.depth, self.parts = 0, []

    def handle_starttag(self, tag, attrs):
        if tag in self.skip:
            self.depth += 1

    def handle_endtag(self, tag):
        if tag in self.skip and self.depth:
            self.depth -= 1

    def handle_data(self, data):
        if not self.depth:
            self.parts.append(data)


def searchable(raw):
    if raw.startswith(b'\x1f\x8b'):
        raw = gzip.decompress(raw)
    parser = VisibleText()
    parser.feed(raw.decode('utf-8', errors='replace'))
    parser.close()
    return normalized(' '.join(parser.parts))


class Native(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = read(HERE / 'native.json')
        cls.first = {}
        for row in cls.rows:
            for field in ('source', 'curriculum'):
                cls.first.setdefault(urldefrag(row[field]['url']).url, row['id'])

    def test_source_forms_and_first_occurrences(self):
        old = {r['id']: r for r in read(HERE.parent / 'R769/remaining.json')
               if r['subject'] in SUBJECTS and r['kind'] in ('web', 'data')}
        self.assertEqual([r['id'] for r in self.rows], sorted(old))
        self.assertEqual(len(self.rows), 49)
        self.assertEqual(len({r['topic'] for r in self.rows}), 47)
        self.assertEqual(Counter(r['grade'] for r in self.rows), {6: 1, 8: 1, 10: 2, 11: 9, 12: 36})
        self.assertEqual(Counter(r['source']['form'] for r in self.rows),
                         {'网页正文': 35, '网页存档': 7, '课程源稿': 5, '词典接口': 1, '观测数据': 1})
        self.assertEqual(sum(len(r['source']['markers']) for r in self.rows), 114)
        digests = {}
        for row in self.rows:
            code, src = row['id'], row['source']
            original = old[code]
            for field in ('topic', 'subject', 'reference'):
                self.assertEqual(row[field], original[field], code)
            ref = original['sources'][0]
            self.assertEqual(src['url'], ref['url'], code)
            self.assertEqual((src['printed'], src['pdf']), (None, None))
            url = urldefrag(src['url']).url
            self.assertEqual(self.first[url], SHARED.get(code, code))
            self.assertRegex(src['sha256'], '^[0-9a-f]{64}$')
            self.assertEqual(digests.setdefault(url, src['sha256']), src['sha256'])
            form = {'raw.githubusercontent.com': '课程源稿', 'web.archive.org': '网页存档',
                    'webapis.cancer.gov': '词典接口', 'uhslc.soest.hawaii.edu': '观测数据'}
            self.assertEqual(src['form'], form.get(urlsplit(url).hostname, '网页正文'))
            locator = ref['locator'].replace('（摘要按原始 gzip 响应）', '')
            expected = {'V035': 'Google Maps Android 帮助 · Use offline maps · 路线覆盖范围与离线功能提示',
                        'V131': locator + ' · Bioethics 与 Bioinformatics',
                        'V140': 'MedlinePlus · PCR Tests · What are PCR tests? 首段'}
            self.assertEqual(src['locator'], expected.get(code, locator))
            markers = {normalized(s) for s in src['markers']}
            self.assertGreaterEqual(len(markers), 2)
            self.assertEqual(len(markers), len(src['markers']))
            self.assertNotIn('', markers)
        self.assertEqual((len(digests), len(set(digests.values()))), (43, 43))

    def test_curriculum_sections_and_pages(self):
        standards = {k: read(ROOT / 'content/standards' / (v + '.json')) for k, v in SUBJECTS.items()}
        chem = {r['id']: r for batch in ('R751', 'R755')
                for r in read(HERE.parent / batch / 'alternates.json') if r['subject'] == '化学'}
        pages, sections, files = set(), set(), set()
        for row in self.rows:
            code, rule = row['id'], row['curriculum']
            name, fragment = urldefrag(rule['url'])
            file = self.first[name]
            files.add(file)
            self.assertEqual(rule['sha256'], RULES[file], code)
            clauses = standards[row['subject']][rule['standard']]
            clause, = [c for c in clauses if c['section'] == rule['section']]
            self.assertIn(row['topic'], clause['topics'])
            self.assertTrue(set(row['questions']) <= set(clause['questions']), code)
            if row['subject'] == '化学':
                # These four older entries keep their page references in the handoff records.
                entry = chem[code]
                self.assertEqual(rule['section'], entry['section'])
                self.assertEqual([(s['printed'], s['pdf'], s['url'], s['sha256']) for s in entry['standard_sources']],
                                 [(p, leaf, f'{name}#page={leaf}', rule['sha256'])
                                  for p, leaf in zip(rule['printed'], rule['pdf'], strict=True)])
            else:
                self.assertEqual((rule['url'], rule['printed']), (clause['reference'], clause['printed_pages']))
            if code == 'V206':
                self.assertEqual((fragment, rule['printed'], rule['pdf']), ('', [12], None))
                self.assertTrue(name.endswith('.webp'))
            else:
                self.assertEqual(rule['pdf'], [p + 3 for p in rule['printed']], code)
                self.assertEqual(fragment, 'page=' + str(rule['pdf'][0]))
            sections.add((file, rule['section']))
            pages.update((file, p) for p in rule['printed'])
        self.assertEqual(files, set(RULES))
        self.assertEqual((len(sections), len(pages)), (34, 20))

    @unittest.skipUnless(CACHE, 'Set R770_EVIDENCE to replay the 43 local source files')
    def test_cached_source_bytes_and_markers(self):
        texts = {}
        for row in self.rows:
            src = row['source']
            file = self.first[urldefrag(src['url']).url]
            if file not in texts:
                data = (Path(CACHE) / 'main/raw' / file).read_bytes()
                self.assertEqual(hashlib.sha256(data).hexdigest(), src['sha256'], file)
                texts[file] = searchable(data)
            for marker in src['markers']:
                self.assertTrue(normalized(marker) in texts[file], (row['id'], file, marker))
        self.assertEqual(len(texts), 43)

    @unittest.skipUnless(CACHE, 'Set R770_EVIDENCE to replay the six curriculum files')
    def test_cached_standards(self):
        for file, digest in RULES.items():
            with (Path(CACHE) / 'main/rules' / file).open('rb') as stream:
                header = stream.read(12)
                stream.seek(0)
                self.assertEqual(hashlib.file_digest(stream, 'sha256').hexdigest(), digest, file)
            if file == 'V206':
                self.assertEqual(header[:4] + header[8:], b'RIFFWEBP')
            else:
                self.assertEqual(header[:5], b'%PDF-')


if __name__ == '__main__':
    unittest.main()
