"""R781 keeps the M4 transects and the selected dives distinct from the cruise report."""
from collections import Counter
import hashlib
import json
import os
from pathlib import Path
import re
import unittest


ROOT = Path(__file__).resolve().parents[1] / 'handoff'
CACHE = os.getenv('R781_EVIDENCE')
PAPERS = {
    'V040A': ('7294315.aws.pdf', 3, '10.1002/mbo3.1031',
              'https://pmc-oa-opendata.s3.amazonaws.com/PMC7294315.1/PMC7294315.1.pdf',
              '878391deb42930615e5b1e60adf86abd0831ff9827967ac2d65a2718a917df23'),
    'V040B': ('fd.pdf', 5, '10.3389/fmars.2022.1036914',
              'https://www.frontiersin.org/journals/marine-science/articles/10.3389/fmars.2022.1036914/pdf',
              '6897a97ea62f62f43aa02e9b908e8901b1e531e62fef78bd190348f987dc12e8')
}


def read(path):
    return json.loads((ROOT / path).read_bytes())


class CarolineSeamount(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.map, cls.log = read('R781/stations.json')
        cls.report, = [r for r in read('R769/reports.json') if r['id'] == 'V040']

    def test_pagination_belongs_to_the_papers(self):
        old, = [r for r in read('R780/remaining.json') if r['id'] == 'V040']
        self.assertEqual((old['kind'], self.report['printed'], self.report['pdf']), ('web', None, None))
        self.assertEqual([self.map['id'], self.log['id']], list(PAPERS))
        for row in (self.map, self.log):
            file, page, doi, url, digest = PAPERS[row['id']]
            self.assertEqual((row['file'], row['doi'], row['sha256']), (file, doi, digest))
            self.assertEqual((row['primary'], row['printed'], row['pdf']), (f'{url}#page={page}', page, page))
            aux = row['support']
            self.assertEqual((aux['url'], aux['printed'], aux['pdf']), (url + '#page=2', 2, 2))
            for key in ('topic', 'reference'):
                self.assertEqual(row[key], old[key])
                self.assertEqual(row[key], self.report[key])
            self.assertIs(row['counts_as_original_page'], False)
            for key in ('title', 'tip', 'reason', 'locator', 'comparison'):
                self.assertTrue(row[key].strip())
            if CACHE:
                with (Path(CACHE) / 'plate' / file).open('rb') as stream:
                    self.assertEqual(hashlib.file_digest(stream, 'sha256').hexdigest(), digest)

    def test_transects_share_station_zero(self):
        src = self.report['sources'][0]
        self.assertEqual(self.map['dates'], [src['departure'], src['return_to_sanya']])
        self.assertEqual((self.map['cruise'], self.map['figure']), ('WPOS-M4', 1))
        a, b = (self.map['transects'][k] for k in 'AB')
        self.assertEqual(a, [16, 15, 14, 13, 12, 11, 0, 17, 18, 19, 20, 21])
        self.assertEqual(b, [10, 9, 8, 7, 6, 5, 0, 1, 2, 3, 4])
        self.assertEqual(self.map['shared_station'], 0)
        self.assertEqual(set(a) & set(b), {0})
        self.assertEqual(set(a) | set(b), set(range(22)))
        self.assertEqual(self.map['inside_box'], [0, 1, 2, 3, 5, 6, 11, 12, 17, 18])
        self.assertIn('22个', src['locator'])

    def test_four_records_three_dives(self):
        rows = self.log['records']
        self.assertEqual(rows, [
            {'date': f'2017-08-{day}', 'dive': dive, 'depth_m': m}
            for day, dive, m in [(21, 137, 1309), (21, 137, 1545), (20, 136, 1281), (22, 138, 1103)]
        ])
        start, end = self.map['dates']
        self.assertTrue(all(start <= row['date'] <= end for row in rows))
        self.assertEqual(Counter(r['dive'] for r in rows), {136: 1, 137: 2, 138: 1})
        self.assertIn('15次', self.report['sources'][0]['locator'])

    if CACHE:
        def test_cached_map_and_log_text_if_pdfium_available(self):
            try:
                import pypdfium2 as pdf
            except ImportError:
                return  # File digests are always required above when CACHE is set.
            def page(row, n):
                with pdf.PdfDocument(str(Path(CACHE) / 'plate' / row['file'])) as doc:
                    text = doc[n - 1].get_textpage().get_text_range()
                    return ' '.join(text.split())
            self.assertIn('Twenty-two stations', page(self.map, 2))
            self.assertIn('FIGURE 1 Sampling stations in the Caroline Seamount', page(self.map, 3))
            # Appendix A1 lists station positions. Cross-check the two map reading directions.
            points = re.findall(r'\b(\d+) (10\.\d{4}) (1(?:39|40)\.\d{4}) ', page(self.map, 15))
            coords = {int(k): (float(lat), float(lon)) for k, lat, lon in points}
            self.assertEqual(set(coords), set(range(22)))
            for name, axis, reverse in [('A', 1, False), ('B', 0, True)]:
                line = self.map['transects'][name]
                self.assertEqual(line, sorted(line, key=lambda k: coords[k][axis], reverse=reverse))
            log = page(self.log, 5).split('Etymology')[0]
            rows = re.findall(r'M4 seamount, station FX-Dive (\d+) \([^)]+\), depth ([\d,]+) m, August (\d+), 2017', log)
            self.assertEqual(self.log['records'], [
                dict(date='2017-08-' + day, dive=int(dive), depth_m=int(m.replace(',', '')))
                for dive, m, day in rows
            ])


if __name__ == '__main__':
    unittest.main()
