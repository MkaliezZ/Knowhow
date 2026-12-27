"""Check R774 edition identity, standard pages and the two different EIA time periods."""
import hashlib
import json
import os
from pathlib import Path
import unittest

BASE = Path(__file__).resolve().parents[1]
HERE = BASE / 'handoff/R774'
CACHE = os.environ.get('R774_EVIDENCE')
ENERGY = json.loads((HERE / 'energy.json').read_bytes())
ROWS = {p['id']: p for key in ('alternates', 'data', 'pages')
        for p in json.loads((HERE / (key + '.json')).read_bytes())}
# Check a distinctive phrase on each physical curriculum page, not just the page offset.
MARKERS = {
    ('chemistry', 59): '作为交叉学科的化学',
    ('chemistry', 60): '二次电池和超级电容器等电化学能量储存与转化系统',
    ('geography', 19): '2.5说明主要海洋资源的基本特点和应用前景',
    ('geography', 20): '3.9以地震等自然灾害为例',
    ('politics', 33): '2.1归纳影响个人收入和消费水平的主要因素',
    ('politics', 34): '理解成本、收益和利润',
}


class Readings(unittest.TestCase):
    def test_years_and_units(self):
        p = ROWS['V033']
        self.assertEqual(ENERGY['id'], p['id'])
        self.assertEqual((p['printed'], p['leaf']), (11, 12))
        self.assertEqual(p['reference'], ENERGY['book']['url'] + '#page=12')
        self.assertEqual(p['reader'], ENERGY['web']['url'])
        self.assertEqual(p['sources'][0]['sha256'], ENERGY['book']['sha256'])
        bank = json.loads((BASE / 'content/subjects/chemistry.json').read_bytes())
        group = {q['id']: q for q in bank['questions'] if q['id'] in p['questions']}
        basic, transfer = [group[k] for k in p['questions']]
        self.assertEqual(ENERGY['regions'], [
            {'region': 'PJM', 'mw': 10.8, 'minutes': 45},
            {'region': 'CAISO', 'mw': 6, 'minutes': 210},
        ])
        self.assertIn('2018 年', basic['prompt'])
        self.assertIn('2016 年', transfer['feedback'])
        self.assertEqual([basic['correct'], transfer['correct']], [1, 2])
        rows = {r['row']: (r['mw'], r['mwh']) for r in json.loads((HERE / 'power.json').read_bytes())['units']}
        self.assertEqual([rows[n] for n in (3, 36, 72)], [(30, 20), (20, 4), (10, 40)])
        self.assertEqual([n for n in (3, 36, 72) if min(rows[n]) >= 15], [3])

    def test_source_identity(self):
        prior = {r['id']: r for r in json.loads((HERE.parent / 'R773/remaining.json').read_bytes())}
        open_rows = json.loads((HERE / 'remaining.json').read_bytes())
        self.assertEqual(open_rows, [r for k, r in prior.items() if k != 'V077'])
        self.assertEqual(set(ROWS), {'V033', 'V039', 'V045', 'V076', 'V077'})
        for k, r in ROWS.items():
            self.assertEqual(r['reader'], prior[k]['reference'])
            self.assertEqual(r['topic'], prior[k]['topic'])
            self.assertEqual(r['grade'], 12)
            self.assertEqual((r['name'], r['volume']) == (prior[k]['edition'], prior[k]['volume']),
                             k in ('V076', 'V077'))
            self.assertEqual(r['printed'] is None, k in ('V076', 'V077'))
            self.assertEqual(r['leaf'] is None, k == 'V076')
            if r['leaf']:
                self.assertTrue(r['reference'].endswith('#page=' + str(r['leaf'])))

    def page(self, name, digest, number):
        import pypdfium2 as pdf
        path = Path(CACHE) / 'main' / name
        self.assertEqual(hashlib.sha256(path.read_bytes()).hexdigest(), digest)
        with pdf.PdfDocument(path) as doc:
            return ''.join(doc[number - 1].get_textpage().get_text_bounded().split())

    @unittest.skipUnless(CACHE, 'Set R774_EVIDENCE for the curriculum PDFs')
    def test_curriculum_documents(self):
        seen = set()
        for row in ROWS.values():
            stem = row['topic'].split('.')[0]
            for src in row['standard_sources']:
                key = (stem, src['printed'])
                seen.add(key)
                self.assertTrue(src['url'].endswith('#page=' + str(src['pdf'])))
                text = self.page(stem + '.pdf', src['sha256'], src['pdf'])
                self.assertIn(str(src['printed']), text[:14])
                self.assertIn(MARKERS[key], text)
        self.assertEqual(seen, MARKERS.keys())

    @unittest.skipUnless(CACHE, 'Set R774_EVIDENCE for the EIA source and report')
    def test_original_annual_report_reference_and_data(self):
        raw = (Path(CACHE) / 'main/V033').read_bytes()
        self.assertEqual(hashlib.sha256(raw).hexdigest(), ENERGY['web']['sha256'])
        self.assertIn(b'2016 edition', raw)
        self.assertIn(b'https://www.eia.gov/electricity/data/eia860/', raw)
        text = self.page('033.pdf', ENERGY['book']['sha256'], 12)
        self.assertTrue(text.startswith('July2020'))
        self.assertIn('MarketTrends11', text)
        self.assertIn('10.8MWandanaveragedurationof45minutes', text)
        self.assertIn('6MWanddurationof3.5hours', text)
        self.assertLess(text.index('10.8MW'), text.index('Figure3.'))
        self.assertLess(text.index('Figure3.'), text.index('6MWandduration'))


if __name__ == '__main__':
    unittest.main()
