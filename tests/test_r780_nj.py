"""V056 station index, its mismatched link, and the separate NJ-05-3 report."""
import hashlib
import html
import json
import os
from pathlib import Path
import re
import unittest
from urllib.parse import parse_qs, urlsplit


ROOT = Path(__file__).resolve().parents[1]
REPORT = 'https://pubs.usgs.gov/wdr/2005/wdr-nj-05-3/'
STATIONS = {
    # Start dates come from the web table. Figure and page numbers belong to NJ-05-3.
    '01379580': ('9/15/2005', 28, 111, 1),
    '01382000': ('9/1/2005', 29, 121, 3),
    '01393960': ('9/1/2005', 34, 185, 1),
    '01396800': ('9/8/2005', 35, 204, 1),
    '01408710': ('9/30/2005', 36, 283, 1),
    '01464020': ('9/8/2005', 39, 406, 3),
}


def read(path):
    return json.loads((ROOT / path).read_bytes())


class NewJersey(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.doc = read('handoff/R780/nj.json')

    def test_original_remains_unpaginated(self):
        d = self.doc
        original, = [r for r in read('handoff/R779/remaining.json') if r['id'] == 'V056']
        previous = read('handoff/R769/water.json')
        for key in ('id', 'subject', 'topic', 'edition', 'volume', 'status', 'kind', 'reference'):
            self.assertEqual(d[key], original[key])
        for key in ('grade', 'questions', 'standard', 'section', 'reference'):
            self.assertEqual(d[key], previous[key])
        self.assertFalse(d['counts_as_original_page'])
        self.assertEqual(d['primary'], previous['sources'][0]['url'])
        overview, site, target, lookup = d['sources']
        self.assertEqual((overview['url'], overview['sha256']),
                         (d['primary'], previous['sources'][0]['sha256']))
        for row in [d, *d['sources']]:
            self.assertIsNone(row['printed'])
            self.assertIsNone(row['pdf'])
        for line, number in [(site, '01405003'), (target, '01400500')]:
            self.assertEqual(line['url'], 'https://api.waterdata.usgs.gov/ogcapi/v0/collections/'
                             f'monitoring-locations/items/USGS-{number}?f=json')
        self.assertEqual(parse_qs(urlsplit(lookup['url']).query)['title'], [d['locator'].split(' · ')[0]])
        inventory = d['inventory']
        self.assertEqual((inventory['reported'], inventory['distinct'], inventory['years']),
                         (94, 90, [[2000, 2003], [2005, 2010]]))
        self.assertEqual(inventory['outside'], [
            {'id': station, 'dates': ['7/19/2012', '8/9/2012']} for station in ('01408950', '01409281')
        ])
        mismatch = d['mismatch']
        self.assertEqual((mismatch['displayed'], mismatch['linked'], mismatch['date']),
                         ('01405003', '01400500', '9/22/2009'))
        self.assertEqual(urlsplit(mismatch['href']).path, '/monitoring-location/USGS-01400500/')
        self.assertEqual(mismatch['correct_station'], 'https://waterdata.usgs.gov/monitoring-location/USGS-01405003/')

    def test_separate_annual_volume(self):
        c = self.doc['comparison']
        self.assertFalse(c['counts_as_original_page'])
        self.assertEqual((c['doi'], c['report_id'], c['index']), ('10.3133/wdrNJ053', 'NJ-05-3', REPORT))
        self.assertEqual((c['url'], c['printed'], c['pdf']), (REPORT + 'pdf/intro.05.pdf#page=5', 5, 5))
        self.assertEqual([row['id'] for row in c['stations']], list(STATIONS))
        for row in c['stations']:
            self.assertEqual(tuple(row[k] for k in ('date', 'figure', 'printed', 'pdf')), STATIONS[row['id']])
            self.assertEqual(row['file'], row['id'] + '.2005.wq.pdf')
            self.assertEqual(row['url'], f"{REPORT}pdf/{row['file']}#page={row['pdf']}")
        evidence = [*self.doc['sources'], c, *c['stations']]
        self.assertEqual(len(set(row['sha256'] for row in evidence)), 11)
        for row in evidence:
            self.assertRegex(row['sha256'], '^[0-9a-f]{64}$')
            if os.getenv('R780_EVIDENCE'):
                path = Path(os.environ['R780_EVIDENCE']) / 'nj' / row['file']
                self.assertEqual(hashlib.sha256(path.read_bytes()).hexdigest(), row['sha256'], row['file'])

    if os.getenv('R780_EVIDENCE'):
        def test_replay_station_table(self):
            base = Path(os.environ['R780_EVIDENCE']) / 'nj'
            source = (base / 'raw.html').read_text(encoding='utf-8')
            self.assertIn('94 stations during water years 2000-03, and 2005-10', source)
            self.assertIn('deployed for 3 to 6 days', source)
            records = re.findall(
                r'<td data-label="Station Number"><a href="([^"]+)"><u>(\d+)</u></a></td>'
                r'<td data-label="Station Name">([^<]+)</td>'
                r'<td data-label="Start Dates of Records Collected">([^<]+)</td>', source)
            self.assertEqual(len(records), source.count('<td data-label="Station Number">'))
            self.assertEqual(len(records), 180)
            self.assertEqual(records[:90], records[90:])
            rows = {number: (html.unescape(url), name, dates.split(', '))
                    for url, number, name, dates in records[:90]}
            self.assertEqual(len(rows), self.doc['inventory']['distinct'])
            years = {year for first, last in self.doc['inventory']['years'] for year in range(first, last + 1)}
            outside = {n: [t for t in ds if int(t[-4:]) not in years] for n, (_, _, ds) in rows.items()}
            self.assertEqual({n: dates for n, dates in outside.items() if dates},
                             {s['id']: s['dates'] for s in self.doc['inventory']['outside']})
            self.assertEqual([(n, t) for n, (_, _, ds) in rows.items() for t in ds if t.endswith('/2005')],
                             [(s['id'], s['date']) for s in self.doc['comparison']['stations']])
            m = self.doc['mismatch']
            self.assertEqual([(n, url) for n, (url, _, _) in rows.items()
                              if not urlsplit(url).path.endswith('-' + n + '/')],
                             [(m['displayed'], m['href'])])
            self.assertEqual(rows[m['displayed']][2], [m['date']])
            for station in self.doc['sources'][1:3]:
                info = json.loads((base / station['file']).read_bytes())['properties']
                number = info['monitoring_location_number']
                self.assertIn('USGS-' + number + '?', station['url'])
                self.assertEqual(info['monitoring_location_name'].upper(), rows[number][1])
            self.assertEqual(json.loads((base / 'title.json').read_bytes())['recordCount'], 0)


if __name__ == '__main__':
    unittest.main()
