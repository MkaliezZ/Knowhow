"""Offline comparison of V206 with UHSLC and a versioned NOAA station record."""
import csv
import hashlib
from importlib.util import find_spec
import json
import os
from pathlib import Path
from datetime import datetime, timedelta
import unittest
import zipfile

ROOT = Path(__file__).resolve().parents[1]
CACHE = os.environ.get('R803_EVIDENCE')


def record(release):
    return json.loads((ROOT / f'handoff/{release}/tide.json').read_text(encoding='utf-8'))


T = record('R803')
C = T['check']
S = {Path(e['file']).name: e for e in T['sources']}
START = datetime(2023, 6, 1)
HOUR = timedelta(hours=1)


def path(name):
    return Path(CACHE) / S[name]['file']


class StationCheck(unittest.TestCase):
    def test_origin_and_positions(self):
        base = record('R792')
        for key in ('id', 'reference', 'topic', 'kind', 'printed', 'pdf', 'counts_as_original_page'):
            self.assertEqual(T[key], base[key])
        self.assertEqual(T['station']['record_id'], base['station']['rq_record'])
        self.assertEqual(T['station']['uhslc_id'], 329)
        self.assertEqual(T['station']['version'], 'B')
        self.assertEqual(T['station']['datum'], 'station zero')
        self.assertEqual(T['citation']['doi'], '10.7289/V5V40S7W')
        self.assertEqual((T['citation']['archive'], T['citation']['version']), ('0308688', '1.1'))
        self.assertEqual(T['primary'], S['i329b23.dat']['url'])
        self.assertTrue(T['primary'].endswith('/0308688/1.1/data/0-data/2025/hourly/i329b23.dat'))
        self.assertEqual(len(S), len(T['sources']))
        for name, s in S.items():
            self.assertEqual(s['file'], 'tide/' + name)
            self.assertRegex(s['sha256'], '^[0-9a-f]{64}$')
            self.assertTrue(s['url'].startswith('https://'))
        self.assertEqual(S['329Bmeta.yaml']['sha256'], S['ncmeta.yaml']['sha256'])
        self.assertEqual(len(T['comparison']), 13)
        for i, (row, ref) in enumerate(zip(T['comparison'], base['comparison'], strict=True)):
            at = START + HOUR * i
            self.assertEqual(row['utc'], at.isoformat() + 'Z')
            self.assertEqual(row['hkt'], (at + 8 * HOUR).isoformat(' ', timespec='minutes'))
            self.assertEqual((row['utc'], row['hkt'], row['mm']), (ref['utc'], ref['hkt'], ref['rq_mm']))
            self.assertEqual(row['noaa_line'], 2 + 2 * (at.timetuple().tm_yday - 1) + i // 12)
            self.assertEqual(row['slot'], 1 + i % 12)
            self.assertEqual(row['station_line'], 1 + (at - datetime(1986, 1, 1)) // HOUR)
        self.assertEqual(T['comparison'][-2]['mm'] - T['comparison'][-1]['mm'], 40)
        self.assertEqual(C['missing'], record('R767')['annual']['missing_utc'])
        self.assertEqual(round(100 * C['valid'] / C['annual_slots'], 3), 99.989)


@unittest.skipUnless(CACHE, 'Set R803_EVIDENCE to the local source directory')
class Replay(unittest.TestCase):
    def test_sources(self):
        for name, src in S.items():
            with self.subTest(file=name):
                self.assertEqual(hashlib.sha256(path(name).read_bytes()).hexdigest(), src['sha256'])
        meta = path('329Bmeta.yaml').read_text()
        for token in ('Hong Kong-B,Quarry Bay', 'JASL_Number: 329B', 'Hong Kong Observatory',
                      '329A (North Point)', 'Year: 2023\n  Percent_Complete: 100'):
            self.assertIn(token, meta)
        station = path('rq.html').read_text().split('id="000329b"')[1].split('</tr>')[0]
        for name in ('h329b.nc', 'h329b.csv', '329Bmeta.yaml', 'h329b.zip'):
            self.assertIn(S[name]['url'], station)
        self.assertIn('0308688 v1.1 was published', path('archive.html').read_text())
        self.assertIn('2019-07-30', path('NCEI.html').read_text())
        self.assertIn('attribute,sea_level,_FillValue,short,-32767', path('global.csv').read_text())

    def test_year_files_and_station(self):
        annual = path('i329b23.dat').read_bytes().splitlines()
        with zipfile.ZipFile(path('h329b.zip')) as z:
            member = z.read('i329b23.dat')
        self.assertEqual(hashlib.sha256(member).hexdigest(), record('R767')['annual']['sha256'])
        other = member.splitlines()
        for source, method in [(annual, C['noaa_method']), (other, C['uhslc_zip_method'])]:
            self.assertEqual(len(source), 731)
            self.assertEqual(source[0][64:], f'0000 {method} 00000R MM'.encode())
        self.assertEqual((annual[0][69], other[0][69]), (ord('3'), ord('1')))
        values = []
        for pos, (line, old) in enumerate(zip(annual[1:], other[1:], strict=True)):
            self.assertEqual(line[11:], old[11:])
            self.assertEqual(line[:4], b'329B')
            self.assertEqual(tuple(map(int, (line[11:15], line[15:17], line[17:19]))),
                             (datetime(2023, 1, 1) + timedelta(days=pos // 2)).timetuple()[:3])
            self.assertEqual(int(line[19:20]), 1 + pos % 2)
            values.extend(int(line[i:i+5]) for i in range(20, 80, 5))
        self.assertEqual(len(values), C['annual_slots'])
        self.assertEqual(sum(v != C['dat_flag'] for v in values), C['valid'])
        with path('h329b.csv').open() as f:
            by_time = [(n, *map(int, row)) for n, row in enumerate(csv.reader(f), 1) if row[0] == '2023']
        missing = []
        for i, ((n, y, m, d, h, mm), value) in enumerate(zip(by_time, values, strict=True)):
            dt = datetime(y, m, d, h)
            self.assertEqual(dt, datetime(2023, 1, 1) + HOUR * i)
            if value == C['dat_flag']:
                missing.append((dt.isoformat() + 'Z', n, 2 + i // 12))
                self.assertEqual(mm, C['netcdf_fill'])
            else:
                self.assertEqual(mm, value)
        self.assertEqual(missing, [(C['missing'], C['station_line'], C['noaa_line'])])
        erddap = list(csv.reader(path('hourly.csv').read_text().splitlines()))[2:]
        for row, api in zip(T['comparison'], erddap, strict=True):
            self.assertEqual(api, [row['utc'], str(row['mm']), 'Quarry Bay', '3292', '329', 'B', 'station zero'])
            i = (row['noaa_line'] - 2) * 12 + row['slot'] - 1
            self.assertEqual((values[i], by_time[i][0]), (row['mm'], row['station_line']))
        self.assertEqual(path('missing.csv').read_text().splitlines()[3].split(',')[:2], [C['missing'], 'NaN'])

    @unittest.skipUnless(find_spec('h5py'), 'Optional h5py for full NetCDF replay')
    def test_netcdf_values(self):
        import h5py
        import numpy as np
        with h5py.File(path('h329b.nc')) as f:
            self.assertEqual(f['sea_level'].shape, (1, C['station_rows']))
            self.assertEqual(f['sea_level'].attrs['_FillValue'][0], C['netcdf_fill'])
            self.assertEqual(f['sea_level'].attrs['units'], b'millimeters')
            for field in ['record_id', 'uhslc_id', 'gloss_id']:
                self.assertEqual(f[field][0], T['station'][field])
            for field in ['station_name', 'version', 'ssc_id', 'reference_datum']:
                key = {'station_name':'name', 'reference_datum':'datum'}.get(field, field)
                self.assertEqual(f[field][...].tobytes().decode(), T['station'][key])
            self.assertEqual(f['time'].attrs['units'], b'days since 1800-01-01 00:00:00')
            hours = f['time'][...] * 24
            first = (datetime.fromisoformat(C['station_start'][:-1]) - datetime(1800, 1, 1)) // HOUR
            np.testing.assert_allclose(hours, first + np.arange(C['station_rows']), rtol=0, atol=1e-7)
            np.testing.assert_array_equal(f['sea_level'][0], np.loadtxt(path('h329b.csv'), delimiter=',', usecols=4, dtype=int))


if __name__ == '__main__':
    unittest.main()
