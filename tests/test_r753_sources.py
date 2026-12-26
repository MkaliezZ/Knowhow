"""Keep source comparisons separate from verified pages of the requested edition."""
from datetime import date
import json
from pathlib import Path
import unittest


HERE = Path(__file__).resolve().parents[1] / 'handoff/R753'


def read(name):
    return json.loads((HERE / (name + '.json')).read_bytes())


class GeographySources(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.pending = {r['id']: r for r in read('../R751/remaining')}

    def check_original(self, code, source):
        row = self.pending[code]
        self.assertEqual(row['reference'], source['url'])
        self.assertEqual(row['sources'][0]['sha256'], source['sha256'])

    def test_cloud_edition(self):
        cloud = read('cloud')
        self.check_original('V036', cloud['current'])
        self.assertIn('/zh-hans/', cloud['translation']['url'])
        self.assertFalse(cloud['counts_as_original_page'])
        self.assertIsNone(cloud['printed'])
        self.assertEqual(cloud['topic'], self.pending['V036']['topic'])
        live = read('../../content/subjects/geography')
        pairs = {q['id']: q for q in live['questions'] if q['topic'] == cloud['topic']}
        self.assertEqual(len(cloud['questions']), 2)
        for q in cloud['questions']:
            self.assertEqual(q['correct'], 'ABCD'[pairs[q['id']]['correct']])

    def test_marine_and_disaster_records(self):
        items = read('marine')
        self.assertEqual([r['id'] for r in items], ['V039', 'V040', 'V041', 'V042'])
        for row in items:
            self.check_original(row['id'], row['original'])
            self.assertFalse(row['same_edition_printed'])
            self.assertIsNone(row['original']['printed'])
        comparison = items[0]['comparison']
        self.assertEqual((comparison['printed'], comparison['pdf']), (83, 2))
        self.assertEqual(items[2]['match']['full_sha256'], items[3]['match']['full_sha256'])
        self.assertEqual(items[2]['match']['sections_2_3_chars'], 934)

    def test_environment_reprints(self):
        data = read('environment')
        web = data['web']
        self.assertEqual([r['id'] for r in web], ['V046', 'V047', 'V048', 'V049'])
        for r in web:
            self.check_original(r['id'], r['original'])
            self.assertNotEqual(r['original']['url'], r['copy']['url'])
            self.assertIsNone(r['printed'])
            self.assertTrue(r['matches'])
        self.assertEqual(web[0]['full'], web[1]['full'])
        self.assertNotEqual(web[0]['matches'], web[1]['matches'])
        self.assertEqual([(r['printed'], r['pdf']) for r in data['excluded'] if r['printed']], [(4, 1)])

    def test_fieldwork_bulletin_is_not_the_checklist(self):
        info = read('field-checklist')
        original = self.pending['V061']
        self.assertEqual(info['original']['url'], original['reference'])
        self.assertEqual(info['previous_response_sha256'], original['sources'][0]['sha256'])
        self.assertEqual(info['sections'][2]['sha256'], info['original']['sha256'])
        self.assertFalse(info['counts_as_original_page'])
        self.assertIsNone(info['original']['printed'])
        self.assertEqual((info['bulletin']['printed'], info['bulletin']['pdf']), (5, 4))

    def test_tulare_dates_and_instruments(self):
        info = read('tulare')
        self.assertEqual(info['previous_response_sha256'], self.pending['V053']['sources'][0]['sha256'])
        self.assertEqual(info['article']['url'], self.pending['V053']['reference'])
        self.assertFalse(info['counts_as_original_page'])
        self.assertIsNone(info['printed'])
        for row, (day, satellite, sensor) in zip(info['observations'], [
            ('2023-02-01', '9', 'OLI-2'), ('2023-04-30', '8', 'OLI')
        ], strict=True):
            self.assertEqual((row['date'], row['platform'], row['instrument_in_caption']),
                             (day, 'LANDSAT_' + satellite, sensor))
            self.assertEqual(row['utc'][:10], day)
            self.assertEqual((row['wrs_path'], row['wrs_row']), ('042', '035'))
            self.assertIn(date.fromisoformat(day).strftime('%Y%j'), row['nasa_figure'])
            self.assertTrue(row['product'].startswith('LC0' + satellite + '_L2SP_042035_' + day.replace('-', '')))
            self.assertTrue(row['source']['url'].endswith('/' + row['product']))
            self.assertIsNone(row['source']['printed'])


if __name__ == '__main__':
    unittest.main()
