"""V056 joins a USGS station index to the separate NJ-02-3 figures, with optional curve replay."""
import hashlib
import json
import os
from pathlib import Path
import re
import unittest
import zlib


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R769'
REPORT = 'https://pubs.usgs.gov/wdr/WDR-NJ-02-3/pdf/wdr02-3.pdf'
SHA = '08012d0afcf1c661edc0c3ce8643b75a2c870df06f00b3ebc1158cad2f9058ef'
STATIONS = {
    # station: (June index date after June 10, first figure, printed page, PDF page, PDF stream)
    '01388500': (14, 21, 125, 139, 791),
    '01389500': (14, 29, 164, 178, 908),
    '01391500': (24, 34, 175, 189, 941),
}
DATES = [('2002-06-10', '2002-06-14'), ('2002-06-24', '2002-07-01')]
# Per day: 25 pairs of tenths of mg/L and whole percentage points.
DAY_DIGESTS = (
    '622ca6628da1325e5ffb37297bf484d796e199bd597bc220eefaa8241d343cd2',
    '813f64ab8edce73f1c087412d2e81aa022410773dfd5f929665299b3e3b45262',
)


def read(path):
    return json.loads(path.read_bytes())


def graph_stream(raw, number):
    # Object numbers and operators apply only to the SHA-checked NJ-02-3 file.
    match = re.search(rb'\r%d 0 obj<</Length (\d+)/Filter/FlateDecode>>stream\r\n' % number, raw)
    return zlib.decompress(raw[match.end():match.end() + int(match[1])]).decode('latin1')


def trace(stream, bottom, low, high):
    """Sample the two edges of the ink at each hour and scale their midpoint."""
    panel = stream.split(f'141.72 {bottom} 402.48 89.7 re\n', 1)[1]
    ticks = re.findall(rf'^([\d.]+) {re.escape(str(bottom))} 1\.08 10\.68 re$', panel, re.M)
    start, end = (float(v) + .54 for v in ticks[:2])
    paths = re.findall(r'^[\d.]+ [\d.]+ m\n(?:[\d.]+ [\d.]+ l\n)+f$', panel, re.M)
    edges = []
    for path in paths:
        points = [(float(x), float(y)) for x, y in re.findall(r'([\d.]+) ([\d.]+) [ml]', path)]
        if all(bottom < y < bottom + 89.7 for _, y in points):
            edges.extend(zip(points, points[1:] + points[:1]))
    values = []
    for hour in range(25):
        x = start + (end - start) * hour / 24
        hits = [b + (x - a) * (d - b) / (c - a) for (a, b), (c, d) in edges
                if min(a, c) <= x < max(a, c)]
        midpoint = (min(hits) + max(hits)) / 2
        values.append(low + (midpoint - bottom) * (high - low) / 89.7)
    return round(start, 2), round(end, 2), values


class Water(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.data = read(HERE / 'water.json')
        cls.web, *reports = cls.data['sources']
        cls.pages = {r['pdf']: r for r in reports}

    def test_distinct_sources(self):
        r = self.data
        old, = [c for c in read(HERE.parent / 'R760/world.json')['checks'] if c['id'] == 'V056']
        original = old['original']
        for key in ('id', 'topic', 'grade', 'section'):
            self.assertEqual(r[key], old[key])
        self.assertEqual((r['reference'], r['questions']), (original['url'], original['questions']))
        self.assertEqual((self.web['url'], self.web['sha256']), (original['captured_url'], original['sha256']))
        self.assertEqual(self.web['file'], 'overview.html')
        self.assertEqual(r['standard'], 'moe-senior-geography-2025')
        rule, = [s for s in read(ROOT / 'content/standards/geography.json')[r['standard']]
                 if s['section'] == r['section']]
        self.assertTrue(set(r['questions']) <= set(rule['questions']))
        self.assertIs(r['counts_as_original_page'], False)
        for record in (r, self.web):
            self.assertIsNone(record['printed'])
            self.assertIsNone(record['pdf'])
        self.assertEqual((r['report_id'], r['report_date']), ('NJ-02-3', '2003-04'))
        self.assertNotEqual(r['report'], read(HERE.parent / 'R754/river.json')['volume'])
        self.assertEqual([s['pdf'] for s in r['sources'][1:]], [1, 6, 8, 28, 139, 140, 178, 179, 189, 190])
        self.assertEqual([self.pages[i]['printed'] for i in (1, 6, 8, 28)], [None, None, 'ii', 14])
        for leaf, src in self.pages.items():
            self.assertEqual((src['url'], src['file'], src['sha256']),
                             (REPORT + f'#page={leaf}', 'nj02.pdf', SHA))
        self.assertIn('USGS', r['rights']['note'])
        self.assertIn('U.S. Geological Survey', r['credit'])

    def test_station_dates_and_figures(self):
        self.assertCountEqual([s['station'] for s in self.data['stations']], STATIONS)
        for station in self.data['stations']:
            code = station['station']
            last, first, printed, leaf, _ = STATIONS[code]
            self.assertEqual(station['web_june_starts'], [10, last])
            self.assertEqual([(f['start'], f['end']) for f in station['figures']], DATES)
            for i, f in enumerate(station['figures']):
                self.assertEqual((f['figure'], f['printed'], f['pdf']), (first + i, printed + i, leaf + i))
                source = self.pages[f['pdf']]
                self.assertEqual(source['printed'], f['printed'])
                for term in (code, station['name'], f"图 {f['figure']}", f['start'], f['end']):
                    self.assertIn(term, source['locator'])

    def test_hourly_estimates(self):
        self.assertIn('据图估读', self.data['method']['precision'])
        self.assertIn('次日 0 时', self.data['method']['hours'])
        self.assertEqual(self.data['method']['axes_pdf'], {
            'mg_l': {'bottom': 582.48, 'top': 672.18, 'min': 2, 'max': 14},
            'saturation': {'bottom': 474.66, 'top': 564.36, 'min': 30, 'max': 180}})
        days = self.data['days']
        self.assertEqual([d['date'] for d in days], ['2002-06-11', '2002-06-25'])
        for i, day in enumerate(days):
            self.assertEqual((day['station'], day['figure'], day['printed'], day['pdf']),
                             ('01391500', 34 + i, 175 + i, 189 + i))
            points = day['points']
            self.assertEqual([p['hour'] for p in points], list(range(25)))
            self.assertEqual([p['hour'] for p in points if p['saturation'] > 100],
                             list(range(14, 20)) if i else [])
            self.assertAlmostEqual(points[18]['mg_l'] - points[6]['mg_l'], [1.3, 4.5][i])
            self.assertEqual(max(p['saturation'] for p in points), [87, 114][i])
            self.assertTrue(all(2 <= p['mg_l'] <= 14 and 30 <= p['saturation'] <= 180 for p in points))
            self.assertTrue(all(round(p['mg_l'], 1) == p['mg_l'] for p in points))
            packed = bytes(v for p in points for v in (round(p['mg_l'] * 10), p['saturation']))
            self.assertEqual(hashlib.sha256(packed).hexdigest(), DAY_DIGESTS[i])

    @unittest.skipUnless(os.environ.get('R769_EVIDENCE'), 'Optional USGS snapshots and vector data')
    def test_original_curves(self):
        folder = Path(os.environ['R769_EVIDENCE']) / 'world'
        html = (folder / 'overview.html').read_bytes()
        self.assertEqual(hashlib.sha256(html).hexdigest(), self.web['sha256'])
        rows = [re.sub('<[^>]+>', ' ', row) for row in re.findall('<tr.*?</tr>', html.decode(), re.S)]
        raw = (folder / 'nj02.pdf').read_bytes()
        self.assertEqual(hashlib.sha256(raw).hexdigest(), SHA)
        for station in self.data['stations']:
            code = station['station']
            dates = {tuple(map(int, re.findall(r'\b6/(\d+)/2002', row))) for row in rows if code in row}
            self.assertEqual(dates, {tuple(station['web_june_starts'])})
            for i, figure in enumerate(station['figures']):
                stream = graph_stream(raw, STATIONS[code][-1] + 3 * i)
                text = ''.join(re.findall(r'\(([^()]*)\)', stream))
                self.assertTrue(text.startswith(str(figure['printed'])))
                self.assertIn(f"Figure {figure['figure']}.", text)
                self.assertIn(code + ' ' + station['name'], text)
                self.assertIn(['June 10 to 14, 2002', 'June 24 to July 1, 2002'][i], text)
                if code != '01391500':
                    continue
                day = self.data['days'][i]
                for key, bottom, low, high, digits in [('mg_l', 582.48, 2, 14, 1),
                                                        ('saturation', 474.66, 30, 180, 0)]:
                    start, end, values = trace(stream, bottom, low, high)
                    self.assertEqual((start, end), (day['x0'], day['x24']))
                    self.assertEqual([round(v, digits) for v in values], [p[key] for p in day['points']])


if __name__ == '__main__':
    unittest.main()
