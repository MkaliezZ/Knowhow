"""Replay the Quarry Bay hourly series without borrowing a page from the annual report."""
import csv
import hashlib
import json
import os
import unittest
from datetime import datetime, timedelta, timezone
from decimal import Decimal
from pathlib import Path
from zipfile import ZipFile

HANDOFF = Path(__file__).resolve().parents[1] / 'handoff'
TIDE = json.loads((HANDOFF / 'R767/tide.json').read_bytes())
START = datetime(2023, 6, 1, tzinfo=timezone.utc)
HK = timezone(timedelta(hours=8))
ANNUAL = TIDE['annual']


def utc(t):
    return t.strftime('%Y-%m-%dT%H:%M:%SZ')


def local(t):
    return t.astimezone(HK).strftime('%Y-%m-%d %H:%M')


def csv_rows(path):
    with path.open(encoding='utf-8-sig', newline='') as f:
        return list(csv.reader(f))


class Tide(unittest.TestCase):
    def test_provenance(self):
        prior = json.loads((HANDOFF / 'R766/remaining.json').read_bytes())
        old, = [r for r in prior if r['id'] == 'V206']
        self.assertEqual((TIDE['id'], TIDE['topic']), ('V206', old['topic']))
        self.assertEqual(TIDE['station'], dict(name='Quarry Bay', uhslc_id=329, record_id=3292,
                         version='B', gloss_id=77, ssc_id='quar', reference_datum='station zero',
                         time='UTC', unit='mm', hkt_offset_hours=8))
        sources = {r['file']: r for r in TIDE['sources']}
        for i, r in enumerate(old['sources']):
            src = sources[f'raw{i}.csv']
            self.assertEqual((src['url'], src['sha256']), (r['url'], r['sha256']))
        self.assertEqual(sources['h329b.zip']['url'],
                         'https://uhslc.soest.hawaii.edu/rqds/pacific/hourly/h329b.zip')
        self.assertEqual(ANNUAL['member'], 'i329b23.dat')
        self.assertEqual(ANNUAL['sha256'], 'be0d6d8cf7692815349d8d8b474c7fda523efeae720ba90c9bd960e7425b0562')
        article, = json.loads((HANDOFF / 'R749/tides.json').read_bytes())
        self.assertEqual(sources['full.csv']['sha256'], article['hourly']['sha256'])
        report = article['sources'][0]
        pages = []
        for src in TIDE['sources']:
            if src['file'] == 'smo.pdf':
                pages.append(src['printed'])
                self.assertEqual(src['printed'], src['pdf'])
                self.assertEqual(src['sha256'], report['sha256'])
                self.assertEqual(src['url'], report['url'].split('#')[0] + '#page=' + str(src['pdf']))
            else:
                self.assertEqual((src['printed'], src['pdf']), (None, None))
        self.assertEqual(pages, [9, 16, 126])

    def test_samples_and_times(self):
        sample = csv_rows(HANDOFF / 'R753/tide.csv')[2:]
        self.assertEqual(len(sample), 73)
        values = [int(r[1]) for r in sample]
        for i, row in enumerate(sample):
            t = START + timedelta(hours=i)
            self.assertEqual(row, [utc(t), str(values[i]), 'Quarry Bay', '3292'])
        peaks = [i for i in range(1, 72) if values[i-1] < values[i] > values[i+1]]
        self.assertEqual(peaks, [11, 22, 37, 47, 62])
        self.assertEqual(TIDE['peaks'], [dict(utc=sample[i][0], mm=values[i]) for i in peaks])
        self.assertEqual(ANNUAL['lines'], [304, 310])
        self.assertEqual(len(TIDE['comparison']), 13)
        matches = []
        for i, r in enumerate(TIDE['comparison']):
            t = START + timedelta(hours=i)
            self.assertEqual((r['utc'], r['hkt'], r['mm']), (utc(t), local(t), values[i]))
            self.assertEqual((r['line'], r['slot']), (304 + i // 12, 1 + i % 12))
            if Decimal(r['hko_m']) * 1000 == values[i]:
                matches.append(r['hkt'])
        self.assertEqual(matches, ['2023-06-01 13:00'])

    @unittest.skipUnless(os.environ.get('R767_EVIDENCE'), 'Optional local replay of R767 source files')
    def test_original_files(self):
        root = Path(os.environ['R767_EVIDENCE']) / 'tide'
        for r in TIDE['sources'] + TIDE['comparison']:
            self.assertEqual(hashlib.sha256((root / r['file']).read_bytes()).hexdigest(), r['sha256'], r['file'])
        self.assertEqual(csv_rows(root / 'station.csv')[2],
                         [utc(START), 'Quarry Bay', '3292', '329', 'B', '77', 'quar', 'station zero'])
        self.assertIn('Tide gauge zero (TGZ) = Admiralty chart datum', (root / 'gloss.html').read_text())
        self.assertIn('Admiralty charts (called as Chart Datum later)', (root / 'datum.html').read_text())
        with ZipFile(root / 'h329b.zip') as archive:
            dat = archive.read(ANNUAL['member'])
        self.assertEqual(hashlib.sha256(dat).hexdigest(), ANNUAL['sha256'])
        header, *rows = dat.decode('ascii').splitlines()
        self.assertTrue(header.startswith('329B Quarry Bay-B') and header.rstrip().endswith('MM'))
        hours = {}
        first = START.replace(month=1)
        for i, row in enumerate(rows):
            t = first + timedelta(hours=12*i)
            fields = row.split()
            self.assertEqual(fields[:3], ['329B', 'Quar', t.strftime('%Y%m%d') + str(i % 2 + 1)])
            self.assertEqual(len(fields), 15)
            for j, value in enumerate(fields[3:]):
                hours[t + timedelta(hours=j)] = int(value)
        missing = [t for t, v in hours.items() if v == ANNUAL['missing_flag']]
        self.assertEqual([utc(t) for t in missing], [ANNUAL['missing_utc']])
        self.assertEqual(local(missing[0]), ANNUAL['missing_hkt'])
        self.assertEqual((len(hours), len(hours)-len(missing)), (ANNUAL['slots'], ANNUAL['valid']))
        self.assertEqual((ANNUAL['valid'], ANNUAL['june_valid']), (8759, 719))
        month = csv_rows(root / 'full.csv')[2:]
        self.assertEqual(len(month), ANNUAL['june_slots'])
        valid = [int(r[1]) for r in month if r[1] != 'NaN']
        self.assertEqual(len(valid), ANNUAL['june_valid'])
        self.assertEqual((min(valid), max(valid)),
                         (ANNUAL['june_hourly_low_mm'], ANNUAL['june_hourly_high_mm']))
        self.assertEqual(f'{Decimal(sum(valid)) / (1000 * len(valid)):.2f}', ANNUAL['june_mean_m'])
        for i, row in enumerate(month):
            t = START + timedelta(hours=i-8)
            self.assertEqual(row, [utc(t), 'NaN' if t in missing else str(hours[t]), 'Quarry Bay', '3292'])
        self.assertEqual(month[8:81], csv_rows(root / 'raw1.csv')[2:])
        self.assertEqual(month[8:21], csv_rows(root / 'raw0.csv')[2:])
        versions = json.loads((root / 'history.json').read_bytes())['timestamps']
        for r in TIDE['comparison']:
            stamp = Path(r['file']).stem
            self.assertIn(stamp, versions)
            self.assertTrue(r['url'].endswith('&time=' + stamp))
            row, = [x for x in csv_rows(root / r['file']) if x[0] == 'Quarry Bay']
            self.assertEqual(row, ['Quarry Bay', *r['hkt'].split(), r['hko_m']])


if __name__ == '__main__':
    unittest.main()
