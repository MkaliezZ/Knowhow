"""Check the overlapping UHSLC and GESLA series without attributing a printed page to the observations."""
from datetime import datetime, timedelta
from decimal import Decimal
import csv
import hashlib
import json
import os
from pathlib import Path
import unittest

HERE = Path(__file__).resolve().parents[1] / 'handoff/R792'
EVIDENCE = os.environ.get('R792_EVIDENCE')
TIDE = json.loads((HERE / 'tide.json').read_bytes())
OLD = json.loads((HERE.parent / 'R767/tide.json').read_bytes())
SOURCES = {r['file'].split('/')[-1]: r for r in TIDE['sources']}


class Tide(unittest.TestCase):
    def test_handout_preserves_every_time_and_unit(self):
        lines = (HERE / 'tide.md').read_text(encoding='utf-8').splitlines()
        rows = [[v.strip() for v in line.strip('|').split('|')] for line in lines if line.startswith('|')]
        self.assertEqual(rows[0], ['UTC', '香港时间', '3292（毫米）', '3290（毫米）', '329（米）', '329B（米）'])
        self.assertEqual(len(rows[2:]), 13)
        for row, ref in zip(rows[2:], TIDE['comparison'], strict=True):
            self.assertEqual(row[:4], [ref['utc'][11:16], ref['hkt'][11:16], str(ref['rq_mm']), str(ref['hybrid_mm'])])
            self.assertEqual(list(map(Decimal, row[4:])), [Decimal(ref['gesla_fd_m']), Decimal(ref['gesla_rq_m'])])

    def test_source_identity_and_datum_limits(self):
        entry, = [r for r in json.loads((HERE / 'remaining.json').read_bytes()) if r['id'] == 'V206']
        for key in ('id', 'subject', 'topic', 'kind', 'reference', 'printed', 'pdf'):
            self.assertEqual(TIDE[key], entry.get(key))
        self.assertEqual(TIDE['kind'], 'data')
        self.assertIs(TIDE['counts_as_original_page'], False)
        self.assertEqual(len(TIDE['sources']), 8)
        self.assertEqual(set(SOURCES), {'quarry.csv', 'hybrid.csv', 'hybrid-info.csv', 'gesla.html',
                                        'gesla26.csv', 'gesla_meta.csv', 'hko-layout.pdf', 'hko-layout-tc.pdf'})
        for name, source in SOURCES.items():
            self.assertEqual(source['file'], 'tide/' + name)
            self.assertTrue(source['url'].startswith('https://'))
            self.assertRegex(source['sha256'], r'^[0-9a-f]{64}$')
            self.assertIsNone(source['printed'])
            self.assertEqual(source['pdf'], 1 if name.endswith('.pdf') else None)
        self.assertEqual(SOURCES['quarry.csv']['url'], entry['reference'])
        self.assertEqual(SOURCES['quarry.csv']['sha256'], entry['sources'][0]['sha256'])
        self.assertEqual(SOURCES['gesla26.csv']['url'], TIDE['primary'])
        self.assertIn('/tabledap/global_hourly_gesla.csv?', TIDE['primary'])
        self.assertIn('/tabledap/global_hourly_fast.csv?', SOURCES['hybrid.csv']['url'])
        self.assertEqual(TIDE['station']['rq_datum'], OLD['station']['reference_datum'])
        self.assertEqual(TIDE['station']['gesla_datum'], 'Unspecified')
        self.assertEqual((TIDE['hko']['datum'], TIDE['hko']['below_principal_datum_m']), ('Chart Datum', '0.146'))
        self.assertIn('说明页不作观测表的页码', TIDE['boundary'])

    def test_thirteen_unique_times(self):
        obs = TIDE['comparison']
        self.assertEqual(len(obs), 13)
        self.assertEqual(TIDE['hko']['utc_offset_hours'], 8)
        equal_hkt = []
        for hour, (now, old) in enumerate(zip(obs, OLD['comparison'], strict=True)):
            utc = datetime(2023, 6, 1, hour)
            self.assertEqual(now['utc'], utc.isoformat() + 'Z')
            self.assertEqual(now['hkt'], (utc + timedelta(hours=8)).strftime('%Y-%m-%d %H:%M'))
            self.assertEqual([now[k] for k in ('utc', 'hkt', 'rq_mm', 'hko_m')],
                             [old[k] for k in ('utc', 'hkt', 'mm', 'hko_m')])
            self.assertEqual(now['rq_mm'], now['hybrid_mm'])
            for k in ('gesla_fd_m', 'gesla_rq_m'):
                self.assertEqual(Decimal(now[k]) * 1000, now['rq_mm'])
            if Decimal(now['hko_m']) * 1000 == now['rq_mm']:
                equal_hkt.append(now['hkt'])
        self.assertEqual(equal_hkt, ['2023-06-01 13:00'])

    @unittest.skipUnless(EVIDENCE, 'Set R792_EVIDENCE to replay saved data, definitions and file layouts')
    def test_local_evidence(self):
        docs = {}
        for name, source in SOURCES.items():
            data = (Path(EVIDENCE) / source['file']).read_bytes()
            self.assertEqual(hashlib.sha256(data).hexdigest(), source['sha256'], name)
            if name.endswith('.pdf'):
                self.assertTrue(data.startswith(b'%PDF-'))
            else:
                docs[name] = data.decode('utf-8')
        self.assertIn('RQ data replace FD data', docs['hybrid-info.csv'])
        self.assertIn('global_hourly_gesla.html">GESLA-4.1 API', docs['gesla.html'])
        self.assertIn('DATUM_INFORMATION,String,Unspecified', docs['gesla_meta.csv'])
        self.assertIn('no_quality_control correct_value', docs['gesla_meta.csv'])
        self.assertIn('do_not_use use', docs['gesla_meta.csv'])

        def series(name, unit):
            rows = csv.DictReader(docs[name].splitlines())
            units = next(rows)
            self.assertEqual((units['time'], units['sea_level']), ('UTC', unit))
            return list(rows)

        rq = series('quarry.csv', 'millimeters')
        hybrid = series('hybrid.csv', 'millimeters')
        gesla = series('gesla26.csv', 'm')
        station = TIDE['station']
        self.assertEqual(len(gesla), 26)
        for row, a, b, fd, research in zip(TIDE['comparison'], rq, hybrid, gesla[:13], gesla[13:], strict=True):
            for item in (a, b, fd, research):
                self.assertEqual(item['time'], row['utc'])
            for item, key, value in ((a, 'rq_record', 'rq_mm'), (b, 'hybrid_record', 'hybrid_mm')):
                self.assertEqual(item['station_name'], 'Quarry Bay')
                self.assertEqual(int(item['record_id']), station[key])
                self.assertEqual(int(item['sea_level']), row[value])
            for k in ('uhslc_id', 'gloss_id', 'ssc_id'):
                self.assertEqual(b[k], str(station[k]))
            self.assertEqual((b['reference_datum'], b['quality']), ('station zero', '4'))
            for item, tag, code in ((fd, 'fd', '329'), (research, 'rq', '329B')):
                self.assertEqual(item['record_id'], station['gesla_' + tag])
                self.assertEqual(item['station_name'], 'Hong_Kong')
                self.assertEqual((item['agency_id'], item['station_code']), ('UHSLC_' + tag.upper(), code))
                self.assertEqual((item['flag1'], item['flag2']), ('1', '1'))
                self.assertEqual(item['sea_level'], row['gesla_' + tag + '_m'])


if __name__ == '__main__':
    unittest.main()
