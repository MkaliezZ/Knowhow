"""Reconstruct both V206 ERDDAP responses offline from the R753 observations."""
import csv
from hashlib import sha256
import json
from pathlib import Path
import unittest


HANDOFF = Path(__file__).resolve().parents[1] / 'handoff'
TIDE = json.loads((HANDOFF / 'R755/tide.json').read_bytes())
EXTRA = ['uhslc_id', 'version', 'gloss_id', 'ssc_id', 'reference_datum']


def csv_digest(rows):
    # These ERDDAP fields contain no quoting characters. Preserve the final LF.
    return sha256(''.join(','.join(row) + '\n' for row in rows).encode('utf-8')).hexdigest()


class QuarryBayIdentity(unittest.TestCase):
    def test_same_observations_in_both_queries(self):
        original, = [r for r in json.loads((HANDOFF / 'R754/remaining.json').read_bytes())
                     if r['id'] == 'V206']
        self.assertEqual((TIDE['id'], TIDE['topic']), ('V206', original['topic']))
        self.assertEqual(TIDE['source'], original['reference'])
        self.assertEqual(TIDE['projection_sha256'], original['sources'][0]['sha256'])
        self.assertEqual((TIDE['begin'], TIDE['end'], TIDE['count']),
                         ('2023-06-01T00:00:00Z', '2023-06-01T12:00:00Z', 13))
        station = TIDE['identity']
        self.assertEqual(station, dict(station_name='Quarry Bay', record_id='3292',
                                      uhslc_id='329', version='B', gloss_id='77',
                                      ssc_id='quar', reference_datum='station zero'))
        with (HANDOFF / 'R753/tide.csv').open(encoding='utf-8', newline='') as stream:
            header, units, *rows = csv.reader(stream)
        self.assertEqual(header, ['time', 'sea_level', 'station_name', 'record_id'])
        self.assertEqual(units, ['UTC', TIDE['unit'], '', ''])
        samples = rows[:TIDE['count']]
        self.assertEqual([r[0] for r in samples], [f'2023-06-01T{h:02d}:00:00Z' for h in range(13)])
        for sample in samples:
            self.assertEqual(sample[2:], [station['station_name'], station['record_id']])
        expanded = TIDE['sources'][0]
        self.assertEqual(expanded['url'], TIDE['source'].replace(
            ','.join(header) + '&', ','.join(header + EXTRA) + '&'))
        full = [header + EXTRA, units + [''] * len(EXTRA)]
        full.extend(row + [station[k] for k in EXTRA] for row in samples)
        self.assertEqual(csv_digest(full), expanded['sha256'])
        self.assertEqual(csv_digest([r[:4] for r in full]), TIDE['projection_sha256'])

    def test_station_references_do_not_establish_a_printed_page_or_conversion(self):
        self.assertEqual(TIDE['kind'], 'data')
        self.assertIs(TIDE['counts_as_original'], False)
        _, metadata, gloss, psmsl = TIDE['sources']
        self.assertTrue(metadata['url'].endswith('/info/global_hourly_rqds/index.csv'))
        self.assertTrue(gloss['url'].endswith('/gloss_handbook/stations/77/'))
        self.assertTrue(psmsl['url'].endswith('/data/obtaining/stations/1674.php'))
        self.assertIn('1997-12-04', gloss['locator'])
        self.assertIn('UHSLC 329', psmsl['locator'])
        for source in TIDE['sources']:
            self.assertRegex(source['sha256'], r'^[0-9a-f]{64}$')
        for record in [TIDE, *TIDE['sources']]:
            self.assertIsNone(record['printed'])
            self.assertIsNone(record['pdf'])
        for note in ('同一组实测记录', '不能单独证明', '不作跨基准水位换算', '不能确定精确高潮时刻'):
            self.assertIn(note, TIDE['boundary'])


if __name__ == '__main__':
    unittest.main()
