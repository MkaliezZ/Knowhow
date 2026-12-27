"""R782 · LearnChemE's module summary and its two unpaginated readings."""
from hashlib import sha256
from html import unescape
import json
import os
from pathlib import Path
import re
import unittest


ROOT = Path(__file__).resolve().parents[1]
CACHE = os.environ.get('R782_EVIDENCE')
BASE = 'https://learncheme.com/quiz-yourself/interactive-self-study-modules/recycle-mass-balances/recycle-mass-balances-'


def read(path):
    return json.loads((ROOT / path).read_bytes())


ROWS = read('handoff/R782/chem.json')


class RecycleReadings(unittest.TestCase):
    def test_two_topics_and_original_pairs(self):
        self.assertEqual([r['id'] for r in ROWS], ['V031', 'V032'])
        gaps = {r['id']: r for r in read('handoff/R781/remaining.json')}
        previous = {r['id']: r for r in read('handoff/R776/web.json')}
        topics = {t['id']: t for t in read('content/subjects/chemistry.json')['topics']}
        rules = read('content/standards/chemistry.json')
        for row in ROWS:
            code = row['id']
            old = previous[code]
            for field in ('topic', 'subject', 'edition', 'volume', 'kind', 'reference'):
                self.assertEqual(row[field], gaps[code][field])
            for field in ('questions', 'title', 'standard', 'section', 'grade'):
                self.assertEqual(row[field], old[field])
            book = topics[row['topic']]['editions'][old['index']]
            self.assertEqual(book['reference'], row['reference'])
            self.assertEqual(book['diagnostic_questions'], row['questions'])
            rule, = [r for r in rules[row['standard']] if r['section'] == row['section']]
            self.assertIn(row['topic'], rule['topics'])
            self.assertTrue(set(row['questions']) <= set(rule['questions']))
            self.assertEqual(row['primary'], BASE + 'summary/')
            self.assertEqual(row['reference'], BASE + 'screencasts/')
            self.assertIs(row['counts_as_original_page'], False)
            self.assertIn('未核得同版 PDF 或印刷页', row['reason'])
            self.assertTrue(row['tip'])
            self.assertEqual(row['authors'], ['Michelle Medlin', 'John L. Falconer'])
            self.assertIn('University of Colorado Boulder', row['institution'])
            primary, origin = row['sources']
            self.assertEqual(primary['locator'], row['locator'])
            self.assertEqual([primary['url'], origin['url']], [row['primary'], row['reference']])
            self.assertIn('Overall conversion' if code == 'V031' else '首题', origin['locator'])
            for source in [row, primary, origin]:
                self.assertIsNone(source['printed'])
                self.assertIsNone(source['pdf'])
            for source, name in zip(row['sources'], ('Summary', 'Screencasts'), strict=True):
                self.assertEqual(source['title'], 'Recycle Mass Balances: ' + name)
                self.assertEqual(source['file'], 'book/' + name.lower() + '.html')
                self.assertRegex(source['sha256'], r'^[a-f0-9]{64}$')
        for a, b in zip(*(row['sources'] for row in ROWS), strict=True):
            self.assertEqual(a['sha256'], b['sha256'])
            self.assertNotEqual(a['locator'], b['locator'])

    @unittest.skipUnless(CACHE, 'R782_EVIDENCE 未指定')
    def test_official_module_and_screencasts(self):
        def body(source):
            raw = (Path(CACHE) / source['file']).read_bytes()
            self.assertEqual(len(raw), source['bytes'])
            self.assertEqual(sha256(raw).hexdigest(), source['sha256'])
            html = raw.decode('utf-8')
            self.assertIn('rel="canonical" href="' + source['url'] + '"', html)
            self.assertNotRegex(html, r'(?i)href="[^"]+\.pdf')
            _, heading, text = html.partition('>' + source['title'] + '</h4>')
            self.assertTrue(heading)
            return ' '.join(unescape(re.sub('<[^>]*>', ' ', text)).split())

        for row in ROWS:
            summary, lesson = map(body, row['sources'])
            self.assertIn('Prepared by ' + ' and '.join(row['authors']) + ', ' + row['institution'], summary)
            points = summary.split('Key points from this module:', 1)[1].split('. ')
            self.assertIn('downstream unit', points[0])
            self.assertIn('upstream one', points[0])
            self.assertIn('overall balance', points[1])
            self.assertIn('overall conversion', points[2])
            prompt, equations = lesson.split('Important Equations:', 1)
            first = prompt.split('?', 1)[0]
            self.assertRegex(first, 'reactant A.*converted to product B.*separation unit.*recycled.*fresh feed')
            overall, reactor = equations.split('Conversion in reactor (single-pass conversion)', 1)
            self.assertIn('Overall conversion', overall)
            self.assertIn(r'\frac{F_{A0} -F_{A,f}}{F_{A0}}', overall)
            self.assertIn(r'\frac{F_{A,m} – F_{A,outlet}}{F_{A,m}}', reactor)
            self.assertIn('mixing fresh feed with recycle stream', reactor)


if __name__ == '__main__':
    unittest.main()
