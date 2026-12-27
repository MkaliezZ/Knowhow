"""Five geography web sections. R760_WORLD_EVIDENCE can point at local captures."""
from hashlib import sha256
from html import unescape
import json
import os
from pathlib import Path
import re
import unittest

from page_reference import has_page
from r761_placements import before_r788


ROOT = Path(__file__).resolve().parents[1]
LOCAL = os.environ.get('R760_WORLD_EVIDENCE')
# Topic-specific question stem, senior elective clause and normalized section length.
SECTIONS = {
    'V036': ('r137-wmo-cumulus', '9.8', 2749),
    'V050': ('r227-gnss', '8.9', 1924),
    'V051': ('r227-drought', '3.3', 489),
    'V056': ('r234-usgs', '4.1', 1379),
    'V057': ('r234-fao', '3.4', 584),
}


def read(name):
    return json.loads((ROOT / name).read_bytes())


def clean(text):
    return ' '.join(unescape(re.sub(r'<[^>]+>', ' ', text)).split())


def extract(data, part):
    text = data.decode('utf-8')
    text = text[text.index(part['start']):]
    text = text[:text.index(part['end'])]
    if part['paragraphs'] is None:
        return [clean(text)]
    paragraphs = re.findall(r'<p(?:\s[^>]*)?>(.*?)</p>', text, re.S)
    return [clean(p) for p in paragraphs[:part['paragraphs']]]


class WorldR760(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.report = read('handoff/R760/world.json')
        cls.rows = {v['id']: v for v in cls.report['checks']}
        cls.gaps = {v['id']: v for v in read('handoff/R754/remaining.json')}

    def test_five_web_references_and_registered_pairs(self):
        self.assertCountEqual([v['id'] for v in self.report['checks']], SECTIONS)
        self.assertEqual(self.report['standard'], 'moe-senior-geography-2025')
        clauses = read('content/standards/geography.json')[self.report['standard']]
        bank = read('content/subjects/geography.json')
        topics = {t['id']: t for t in bank['topics']}
        questions = {q['id']: q for q in bank['questions']}
        for code, (stem, clause, size) in SECTIONS.items():
            with self.subTest(code=code):
                row, old = self.rows[code], self.gaps[code]
                web, topic = row['original'], topics[row['topic']]
                for field in ('topic', 'edition', 'volume', 'kind', 'status'):
                    self.assertEqual(row[field], old[field])
                self.assertEqual((row['kind'], row['status']), ('web', '网页未见分页'))
                self.assertIs(row['counts_as_original_page'], False)
                self.assertEqual((web['printed'], web['pdf']), (None, None))
                self.assertEqual(web['url'], old['reference'])
                self.assertEqual(web['excerpt']['characters'], size)
                book, = [e for e in before_r788(topic) if e.get('diagnostic_questions')
                         and e['reference'] == web['url']]
                self.assertFalse(has_page(book))
                self.assertEqual((row['grade'], topic['grade'], book['grade']), (12, 12, 12))
                self.assertEqual((row['edition'], row['volume'], web['reader']),
                                 (book['name'], book['volume'], book['reader']))
                ids = [f"{topic['id']}.{stem}-{level}" for level in ('basic', 'transfer')]
                self.assertEqual(ids, web['questions'])
                self.assertEqual(ids, book['diagnostic_questions'])
                self.assertTrue(row['section'].endswith(' · ' + clause))
                standard, = [s for s in clauses if s['section'] == row['section']]
                self.assertLessEqual(set(ids), set(standard['questions']))
                for qid in ids:
                    self.assertEqual(questions[qid]['topic'], topic['id'])
                if code != 'V056':
                    source = old['sources'][0]
                    self.assertEqual((web['captured_url'], web['sha256']),
                                     (source['url'], source['sha256']))
                self.assertTrue(web['scope'] and row['boundary'])
                for item in [web, *row['comparisons']]:
                    self.assertTrue(item['locator'])
                    self.assertRegex(item['sha256'], r'^[0-9a-f]{64}$')
                    if item['pdf'] is None:
                        self.assertRegex(item['excerpt']['sha256'], r'^[0-9a-f]{64}$')

    def test_distinct_editions_and_quoted_slides(self):
        self.assertEqual({k: len(r['comparisons']) for k, r in self.rows.items()},
                         {'V036': 1, 'V050': 1, 'V051': 2, 'V056': 1, 'V057': 0})
        cloud, = self.rows['V036']['comparisons']
        self.assertEqual(self.rows['V036']['original']['sha256'],
                         read('handoff/R753/cloud.json')['current']['sha256'])
        self.assertIn('2.3.9.8', self.rows['V036']['original']['locator'])
        self.assertIn('1956', cloud['title'])
        graph = self.rows['V051']['original']['excerpt']
        prior, = [v for v in read('handoff/R752/evidence.json') if v['id'] == 'V051']
        self.assertEqual(graph['sha256'], prior['same_text']['text_sha256'])
        italian, mit = self.rows['V051']['comparisons']
        for item, printed, leaf, url in (
            (cloud, 39, 58, 'https://cloudatlas.wmo.int/docs/ICA_1956-Vol_I_low_res.pdf'),
            (italian, 13, 13, 'https://www.plsgeo.unimore.it/wp-content/uploads/2023/04/15-03-23-Boccolari.pdf'),
            (mit, None, 3, 'https://cs3.mit.edu/node/file/118222'),
        ):
            self.assertEqual((item['printed'], item['pdf']), (printed, leaf))
            self.assertEqual(item['url'], f'{url}#page={leaf}')

    def test_archive_identity_and_changes(self):
        gps, = self.rows['V050']['comparisons']
        self.assertEqual(gps['url'], 'https://archive.gps.gov/systems/gnss/#intro')
        self.assertIn('2021-10-19', gps['locator'])
        self.assertNotEqual(gps['excerpt']['sha256'], self.rows['V050']['original']['excerpt']['sha256'])
        for code, stamp in [('V056', '20260207191210'), ('V057', '20250913142957')]:
            web = self.rows[code]['original']
            self.assertEqual(web['captured_url'], f"https://web.archive.org/web/{stamp}id_/{web['url']}")
        usgs = self.rows['V056']['original']
        replay, = self.rows['V056']['comparisons']
        self.assertEqual(replay['url'], usgs['reader'])
        self.assertNotEqual(replay['sha256'], usgs['sha256'])
        self.assertEqual(replay['excerpt'], usgs['excerpt'])

    @unittest.skipUnless(LOCAL, 'Set R760_WORLD_EVIDENCE to verify the local source files.')
    def test_local_files_and_excerpts(self):
        texts = {}
        for row in self.rows.values():
            for source in [row['original'], *row['comparisons']]:
                file = source['file']
                data = (Path(LOCAL) / file).read_bytes()
                self.assertEqual(sha256(data).hexdigest(), source['sha256'], file)
                if source['pdf']:
                    self.assertTrue(data.startswith(b'%PDF-'), file)
                    continue
                part = source['excerpt']
                texts[file] = extract(data, part)
                text = ' '.join(texts[file])
                self.assertEqual(len(text), part['characters'], file)
                self.assertEqual(sha256(text.encode()).hexdigest(), part['sha256'], file)
        current, old = texts['V050.html'], texts['gps-archive.html']
        self.assertEqual((len(current), len(old)), (9, 9))
        self.assertEqual([i for i, (x, y) in enumerate(zip(current, old), 1) if x != y], [6, 9])
        for file, markers in {
            'V036.html': ('stable layer', 'open oceans', 'sea breeze'),
            'V050.html': ('positioning, navigation, and timing', 'BeiDou', 'Galileo', 'GLONASS'),
            'V051.html': ('Meteorological Drought', 'Hydrological Drought', 'Agricultural Drought'),
            'raw056.html': ('94 stations', 'milligrams per liter', 'percent of dissolved-oxygen saturation'),
            'old057.html': ('What harm do locusts do?', 'forage', 'food crops and fruit trees'),
        }.items():
            for marker in markers:
                self.assertIn(marker, ' '.join(texts[file]))


if __name__ == '__main__':
    unittest.main()
