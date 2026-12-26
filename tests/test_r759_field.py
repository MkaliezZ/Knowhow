"""Cross-check four fieldwork web entries and their independently paginated books."""
import hashlib
import json
import os
from pathlib import Path
import unittest
from urllib.parse import urldefrag

from page_reference import has_page


ROOT = Path(__file__).resolve().parents[1]
LOCAL = os.environ.get('R759_FIELD_EVIDENCE')
# Fragment, web pair suffix, shared curriculum clause, book page, PDF leaf.
FIELD = {
    'V058': ('post-125120', 'r230-dunes', '9.4', 33, 33),
    'V059': ('cross', 'r230-upland-cross', '9.5', 30, 30),
    'V060': ('sketch', 'r230-upland-sketch', '9.4', 9, 15),
    'V061': ('richTextde3', 'r227-checklist', '9.1', 2, 2),
}
# Local names are deliberately kept out of the public evidence file.
WEB = {'V058': 'V058-archive', 'V059': 'V059-archive', 'V060': 'V059-archive', 'V061': 'V061'}
BOOK = {'V058': 'V058', 'V059': 'V058', 'V060': 'V060', 'V061': 'V061'}
RELATED = {
    'FSC-Digital-Hub-Web-Subscription-List-of-Contents.pdf': ('hub', [3], ['V058']),
    'Biology-and-Environmental-Science-Hub_list-of-contents_v3.pdf': ('bio-hub', [2, 3], ['V058']),
    '1.-Enhancement-module_16-18-bio_big-data-and-GIS.pdf': ('data', [2], ['V058']),
    'Geography-Hub_list-of-contents_v3.pdf': ('geo-hub', [3], ['V059', 'V060']),
    'Geography-16-18-Coasts-Worksheet-Beach-Profiling.pdf': ('coast0', [1], ['V059']),
    'Geo-16-18-Coasts-Worksheet-Annotations-for-Field-Sketches-or-Photographs.pdf': ('coast1', [1], ['V060']),
    'rgs-ibg-spring-bulletin-2023.pdf': ('bulletin', [4], ['V061']),
}


def read(path):
    return json.loads((ROOT / path).read_bytes())


class FieldworkR759(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.data = read('handoff/R759/field.json')
        cls.gaps = {r['id']: r for r in read('handoff/R754/remaining.json') if r['id'] in FIELD}
        cls.books = {r['id']: r for batch in ('R753', 'R756')
                     for r in read(f'handoff/{batch}/alternates.json') if r['id'] in FIELD}
        geo = read('content/subjects/geography.json')
        cls.topics = {t['id']: t for t in geo['topics']}
        cls.questions = {q['id']: q for q in geo['questions']}
        cls.clauses = read('content/standards/geography.json')['moe-senior-geography-2025']

    def test_web_and_book_keep_distinct_pairs_under_one_clause(self):
        self.assertCountEqual([r['id'] for r in self.data['checks']], FIELD)
        self.assertEqual(self.data['standard'], 'moe-senior-geography-2025')
        seen = set()
        for row in self.data['checks']:
            code = row['id']
            with self.subTest(code=code):
                fragment, suffix, clause, printed, leaf = FIELD[code]
                gap, prior = self.gaps[code], self.books[code]
                web, book = row['original'], row['existing_alternate']
                topic = self.topics[row['topic']]
                self.assertEqual((topic['id'], topic['grade'], topic['source']),
                                 (gap['topic'], 12, self.data['standard']))
                self.assertIs(row['counts_as_original_page'], False)
                self.assertEqual((web['printed'], web['pdf']), (None, None))
                self.assertEqual(web['url'], gap['reference'])
                self.assertEqual(web['captured_url'], gap['sources'][0]['url'])
                self.assertEqual(urldefrag(web['url']).fragment, fragment)
                if code == 'V058':
                    self.assertEqual(web['canonical'], web['url'].replace('succession./', 'succession/'))
                    self.assertTrue(web['captured_url'].endswith(web['canonical']))
                self.assertRegex(web['section_sha256'], r'^[0-9a-f]{64}$')
                self.assertRegex(web['sha256'], r'^[0-9a-f]{64}$')
                self.assertEqual((book['printed'], book['pdf']), (printed, leaf))
                self.assertEqual(book['release'], 'R756' if code == 'V061' else 'R753')
                self.assertEqual(book['title'], prior['volume'])
                for key in ('url', 'sha256', 'printed', 'pdf'):
                    self.assertEqual(book[key], prior['sources'][0][key])
                self.assertEqual(row['section'], '高中选修9 · 地理野外实习 · ' + clause)
                self.assertEqual(row['section'], prior['section'])
                standard, = [s for s in self.clauses if s['section'] == row['section']]
                self.assertFalse(standard.get('preparation_only'))
                self.assertIn(topic['id'], standard['topics'])
                web_pair = [f"{topic['id']}.{suffix}-{kind}" for kind in ('basic', 'transfer')]
                for evidence, volume, pair in ((web, gap['volume'], web_pair),
                                               (book, prior['volume'], prior['questions'])):
                    place, = [e for e in topic['editions'] if e.get('reference') == evidence['url']]
                    self.assertEqual((place['volume'], place['grade']), (volume, 12))
                    self.assertEqual(has_page(place), evidence is book)
                    self.assertEqual(place['diagnostic_questions'], pair)
                    self.assertEqual(evidence['questions'], pair)
                    self.assertLessEqual(set(pair), set(standard['questions']))
                    for transfer, key in zip((False, True), pair, strict=True):
                        q = self.questions[key]
                        self.assertNotIn(key, seen)
                        seen.add(key)
                        self.assertEqual((q['topic'], q['transfer'], q['type']), (topic['id'], transfer, 'choice'))
        self.assertEqual(len(seen), 16)

    def test_related_resources_are_not_original_placements(self):
        self.assertNotRegex(json.dumps(self.data), r'target/|/Users/|file://|"(?:file|image)":')
        pages = []
        for entry in self.data['related_only']:
            url, fragment = urldefrag(entry['url'])
            name = url.rsplit('/', 1)[-1]
            key, _, ids = RELATED[name]
            self.assertEqual(entry['ids'], ids)
            self.assertEqual(fragment, f"page={entry['pdf']}")
            self.assertRegex(entry['sha256'], r'^[0-9a-f]{64}$')
            self.assertNotIn('questions', entry)
            if key == 'bulletin':
                self.assertEqual(entry['printed'], 5)
                ref = read('handoff/R753/field-checklist.json')['bulletin']
                self.assertEqual((entry['url'], entry['sha256']), (ref['url'], ref['sha256']))
            else:
                self.assertTrue(url.startswith('https://www.field-studies-council.org/wp-content/uploads/'))
                self.assertIsNone(entry['printed'])
            pages.append((name, entry['pdf']))
        self.assertCountEqual(pages, [(n, p) for n, (_, leaves, _) in RELATED.items() for p in leaves])

    def test_evidence_digests_and_html_sections(self):
        originals = [row['original'] for row in self.data['checks']]
        self.assertEqual(len({w['sha256'] for w in originals}), 3)
        self.assertEqual(len({w['section_sha256'] for w in originals}), 4)
        checklist, = [w for w in originals if 'richTextde3' in w['url']]
        earlier = read('handoff/R753/field-checklist.json')['original']
        for key in ('url', 'sha256', 'section_sha256'):
            self.assertEqual(checklist[key], earlier[key])
        if LOCAL:
            self.check_local_files()

    def check_local_files(self):
        folder = Path(LOCAL)
        digests = {}

        def check_pdf(name, source):
            if name not in digests:
                with (folder / (name + '.pdf')).open('rb') as stream:
                    digests[name] = hashlib.file_digest(stream, 'sha256').hexdigest()
            self.assertEqual(digests[name], source['sha256'], name)

        for row in self.data['checks']:
            code, web = row['id'], row['original']
            raw = (folder / (WEB[code] + '.html')).read_bytes()
            self.assertEqual(hashlib.sha256(raw).hexdigest(), web['sha256'])
            start = raw.index(web['start_inclusive'].encode())
            end = raw.index(web['end_exclusive'].encode(), start)
            anchor = f'id="{FIELD[code][0]}"'.encode()
            self.assertIn(anchor, raw[:start + len(web['start_inclusive'].encode())])
            self.assertEqual(end - start, web['section_bytes'])
            self.assertEqual(hashlib.sha256(raw[start:end]).hexdigest(), web['section_sha256'])
            check_pdf(BOOK[code], row['existing_alternate'])
        for entry in self.data['related_only']:
            name = urldefrag(entry['url']).url.rsplit('/', 1)[-1]
            check_pdf(RELATED[name][0], entry)
        self.assertEqual(len(digests), 10)


if __name__ == '__main__':
    unittest.main()
