"""Compare the coverage of hourly samples and observed tides, without subtracting heights."""
from datetime import datetime, timedelta
from decimal import Decimal
import hashlib
import json
import os
from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[1]
HKO = 'https://www.hko.gov.hk/'
LABELS = ('高高潮', '低高潮', '高低潮', '低低潮')


def read(path):
    return json.loads(path.read_bytes())


class QuarryBay(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.data = read(ROOT / 'handoff/R780/tide.json')
        cls.old = read(ROOT / 'handoff/R767/tide.json')

    def test_hourly_sample_and_hkt_window(self):
        d = self.data
        gap, = [r for r in read(ROOT / 'handoff/R779/remaining.json') if r['id'] == 'V206']
        for k in ('id', 'topic', 'status', 'kind', 'reference'):
            self.assertEqual(d[k], gap[k])
        self.assertEqual(d['topic'], self.old['topic'])
        self.assertFalse(d['counts_as_original_page'])
        self.assertEqual(d['primary'], HKO + 'tc/cis/dailyTide.htm?stn=QUB&y=2023&m=6')
        self.assertEqual([s['url'] for s in d['sources']], [
            d['primary'], HKO + 'cis/aws/tideInfo_uc.xml', HKO + 'cis/aws/tide/daily_QUB_TIDE_2023.xml'])
        for s in [d, *d['sources']]:
            self.assertIsNone(s['printed'])
            self.assertIsNone(s['pdf'])
            self.assertTrue(s['locator'])
        for s in d['sources']:
            self.assertRegex(s['sha256'], r'^[0-9a-f]{64}$')
        for k in ('uhslc_id', 'record_id', 'version', 'name', 'hkt_offset_hours'):
            self.assertEqual(d['station'][k], self.old['station'][k])
        self.assertEqual((d['station']['code'], d['station']['name']), ('QUB', 'Quarry Bay'))
        hourly = self.old['comparison']
        self.assertEqual(len(hourly), 13)
        self.assertEqual(d['hourly'], [{k: h[k] for k in ('utc', 'hkt', 'mm')} for h in hourly[10:13]])
        self.assertEqual([h['mm'] for h in d['hourly']], [1600, 1680, 1640])
        for hour, sample in enumerate(hourly):
            utc = datetime(2023, 6, 1, hour)
            self.assertEqual(sample['utc'], utc.isoformat() + 'Z')
            local = utc + timedelta(hours=d['station']['hkt_offset_hours'])
            self.assertEqual(sample['hkt'], local.strftime('%Y-%m-%d %H:%M'))
        self.assertEqual([t['label'] for t in d['day']], list(LABELS))
        self.assertEqual([(t['hkt'], t['metres']) for t in d['day']], [
            ('2023-06-01 07:01', '2.15'), ('2023-06-01 20:05', '1.69'),
            ('2023-06-01 00:26', '1.06'), ('2023-06-01 13:29', '1.01')])
        self.assertLess(d['day'][0]['hkt'], hourly[0]['hkt'])
        self.assertGreater(d['day'][1]['hkt'], hourly[-1]['hkt'])

    def test_monthly_agreement_with_hko_table_26a(self):
        table, = [s for s in self.old['sources'] if s['printed'] == 126]
        self.assertIn('26(a)', table['locator'])
        self.assertEqual([t['label'] for t in self.data['monthly']], [LABELS[0], LABELS[-1]])
        for event in self.data['monthly']:
            self.assertTrue(event['hkt'].startswith('2023-06-'))
            self.assertIn(f"{int(event['hkt'][8:10])}日{event['hkt'][11:]}的{event['metres']}米", table['locator'])

    if os.getenv('R780_EVIDENCE'):
        def test_hko_archive(self):
            folder = Path(os.environ['R780_EVIDENCE']) / 'gauge'
            page, stations, daily = [folder / s['file'] for s in self.data['sources']]
            for path, s in zip((page, stations, daily), self.data['sources']):
                self.assertEqual(hashlib.sha256(path.read_bytes()).hexdigest(), s['sha256'], path.name)
            markup = page.read_text(encoding='utf-8')
            self.assertIn('tideInfo_uc.xml', markup)
            self.assertIn('daily_" + stn + "_TIDE_" + y_val + ".xml', markup)
            offsets = [markup.index("html('" + label + "')") for label in LABELS]
            self.assertEqual(offsets, sorted(offsets))
            self.assertIn("html('潮高').appendTo(header2)", markup)
            self.assertIn("html('時間').appendTo(header2)", markup)
            station, = [s for s in read(stations)['tide'] if s['code'] == self.data['station']['code']]
            self.assertEqual((station['eng'], station['chi']), ('Quarry Bay', self.data['station']['local_name']))
            tide = read(daily)['tide']
            self.assertEqual(tide['year'], '2023')
            month, = [m for m in tide['data'] if m['month'] == '6']
            rows = month['dayData']
            self.assertEqual([int(r[0]) for r in rows], list(range(1, 31)))

            def event(row, i):
                height, time = row[2 + i * 2:4 + i * 2]
                return dict(label=LABELS[i], metres=height,
                            hkt=f'2023-06-{int(row[0]):02} {time[:2]}:{time[2:]}')

            self.assertEqual(self.data['day'], [event(rows[0], i) for i in range(4)])
            highest = max((r for r in rows if r[2] != '-'), key=lambda r: Decimal(r[2]))
            lowest = min((r for r in rows if r[8] != '-'), key=lambda r: Decimal(r[8]))
            self.assertEqual(self.data['monthly'], [event(highest, 0), event(lowest, 3)])


if __name__ == '__main__':
    unittest.main()
