"""Offline checks for the V206 hourly series, SVGs and teacher answers."""
from base64 import b64decode
import csv
from datetime import datetime, timedelta, timezone
from hashlib import sha256
from html import unescape
import json
from pathlib import Path
import re
from runpy import run_path
import unittest
from xml.etree import ElementTree as ET


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R753'
TIDE = run_path(str(HERE / 'tide.py'))


class QuarryBay(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.raw = (HERE / 'tide.csv').read_bytes().replace(b'\r\n', b'\n')
        cls.page = TIDE['render']().decode()
        cls.records = list(csv.reader(cls.raw.decode().splitlines()))[2:]
        cls.heights = [int(r[1]) for r in cls.records]

    def test_queries_and_attribution(self):
        old, = [v for v in json.loads((ROOT / 'handoff/R751/remaining.json').read_bytes()) if v['id'] == 'V206']
        self.assertEqual(old['reference'], old['sources'][0]['url'])
        self.assertTrue(all(s['printed'] is None and s['pdf'] is None for s in old['sources']))
        station = (b'time,station_name,record_id,uhslc_id,version\nUTC,,,,\n'
                   b'2023-06-01T00:00:00Z,Quarry Bay,3292,329,B\n')
        datum = (b'time,sea_level,station_name,record_id,uhslc_id,version,reference_datum\nUTC,millimeters,,,,,\n'
                 b'2023-06-01T00:00:00Z,1960,Quarry Bay,3292,329,B,station zero\n')
        payloads = (b''.join(self.raw.splitlines(True)[:15]), self.raw, station, datum)
        sources = TIDE['SOURCES']
        self.assertEqual([(url, sha) for _, url, sha in sources[:3]],
                         [(r['url'], r['sha256']) for r in old['sources']])
        self.assertEqual(sources[3][1], sources[2][1].replace('time,station', 'time,sea_level,station')
                         .replace('version&', 'version,reference_datum&'))
        for (_, url, digest), data in zip(sources, payloads, strict=True):
            self.assertEqual(sha256(data).hexdigest(), digest)
            self.assertIn(url, unescape(self.page))
            self.assertIn(digest, self.page)
        self.assertEqual(self.raw, (ROOT / 'handoff/R745/tides/quarry-bay.csv').read_bytes().replace(b'\r\n', b'\n'))
        csv_data, = re.findall('href="data:text/csv;base64,([^"]+)"', self.page)
        self.assertEqual(b64decode(csv_data, validate=True), self.raw)
        for note in ('站号 329 · 记录编号 3292 · 版本 B', 'station zero', '不能直接相减', '没有印刷页码',
                     '免费使用和再分发', '不作法律用途', 'Caldwell', 'Merrifield', 'Thompson',
                     '10.7289/V5V40S7W', 'https://uhslc.soest.hawaii.edu/erddap/info/global_hourly_rqds/index.html',
                     'href="index.html"', '打印教师页', '教师参考答案', '预报下次高潮'):
            self.assertIn(note, self.page)
        self.assertNotRegex(self.page, r'<(?:script|img|iframe)[^>]*\bsrc=|\bfetch\(')

    def test_every_time_and_height(self):
        self.assertEqual(self.raw.splitlines()[:2], [b'time,sea_level,station_name,record_id', b'UTC,millimeters,,'])
        start = datetime(2023, 6, 1, tzinfo=timezone.utc)
        hkt = timezone(timedelta(hours=8))
        self.assertEqual(len(self.records), 73)
        table = ET.fromstring(re.search(r'<tbody>.*?</tbody>', self.page.split('id="values"', 1)[1], re.S).group())
        for i, (r, tr) in enumerate(zip(self.records, table, strict=True)):
            when = start + timedelta(hours=i)
            self.assertEqual((r[0], r[2], r[3]), (when.strftime('%Y-%m-%dT%H:%M:%SZ'), 'Quarry Bay', '3292'))
            self.assertEqual([cell.text for cell in tr], [str(i), when.strftime('%m/%d %H:%M'),
                             when.astimezone(hkt).strftime('%m/%d %H:%M'), r[1]])
        charts = [ET.fromstring(s) for s in re.findall(r'<svg .*?</svg>', self.page, re.S)]
        for chart, span in zip(charts, (72, 12), strict=True):
            self.assertEqual(int(chart.get('data-hours')), span)
            line = chart.find('{*}polyline').get('points').split()
            self.assertEqual(len(line), span + 1)
            for i, (pair, dot) in enumerate(zip(line, chart.findall('{*}circle'), strict=True)):
                x, y = map(int, pair.split(','))
                self.assertEqual((int(dot.get('cx')), int(dot.get('cy')), int(dot.get('data-i'))), (x, y, i))
                self.assertEqual((x - 62) * span, 864 * i)
                self.assertEqual((272 - y) * 10, self.heights[i])

    def test_intervals_exclude_the_endpoints(self):
        heights = self.heights
        times = [datetime.fromisoformat(r[0].replace('Z', '+00:00')) for r in self.records]
        peaks = [i for i in range(1, 72) if heights[i - 1] < heights[i] > heights[i + 1]]
        self.assertEqual(peaks, [11, 22, 37, 47, 62])
        self.assertEqual(max(heights), heights[-1])
        self.assertEqual(heights[-1], 2440)
        self.assertEqual(heights[10:13], [1600, 1680, 1640])
        table = ET.fromstring(re.search(r'<tbody>.*?</tbody>', self.page, re.S).group())
        for row, i, gap in zip(table, peaks, ['—', '11', '15', '10', '15'], strict=True):
            self.assertEqual([''.join(cell.itertext()) for cell in row],
                             [times[i].strftime('%m/%d %H:%M'), (times[i] + timedelta(hours=8)).strftime('%m/%d %H:%M'),
                              ' → '.join(map(str, heights[i-1:i+2])), gap])
        for pos in [82, len(self.raw) - 5]:
            altered = bytearray(self.raw)
            altered[pos] = ord('X')
            with self.assertRaises(ValueError):
                TIDE['readings'](bytes(altered))


if __name__ == '__main__':
    unittest.main()
