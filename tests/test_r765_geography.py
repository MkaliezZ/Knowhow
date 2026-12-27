"""V055. Set R765_GEO_EVIDENCE=target/R765/geo for both Figshare files and API snapshots."""
from collections import Counter
import csv
from hashlib import sha256
import io
import json
import os
from pathlib import Path
import struct
import unittest


ROOT = Path(__file__).resolve().parents[1]
LOCAL = os.environ.get('R765_GEO_EVIDENCE')
SOURCES = {
    'results': (23722038, 41648157, 'results_table.csv',
                'ab2e958bb4cd8e3f717024a7bc4a7da6d4b67d8fb96fdd49aa1d5315dd1d8862'),
    'geography': (26122111, 47292739, 'SpeciesGeography.dbf',
                  '6e3bfbb82b94081fdb0eb774e7fe8067084b9b6c73e66047183fcc8e098cf3d3'),
}


def read(path):
    return json.loads((ROOT / path).read_bytes())


def attributes(data):
    """Read only the two ASCII fields used in the exact-name check."""
    count, start, width = struct.unpack_from('<IHH', data, 4)
    offset = 1  # deletion flag
    fields = {}
    for pos in range(32, start - 1, 32):
        key = data[pos:pos + 11].rstrip(b'\0').decode('ascii')
        size = data[pos + 16]
        fields[key] = slice(offset, offset + size)
        offset += size
    if offset != width or len(data) < start + count * width:
        raise ValueError('Invalid DBF record length')
    for pos in range(start, start + count * width, width):
        row = data[pos:pos + width]
        if row[0] != 32:
            raise ValueError('Unexpected DBF record flag')
        yield tuple(row[fields[k]].decode('ascii').strip() for k in ('species', 'dim'))


class GeographyR765(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.doc = read('handoff/R765/geography.json')

    def test_article_and_registered_pair(self):
        doc = self.doc
        self.assertEqual(doc['prior'], 'handoff/R760/article.json')
        old = read(doc['prior'])
        for field in ('id', 'topic', 'grade', 'volume', 'doi', 'reference', 'questions'):
            self.assertEqual(doc[field], old[field])
        gap, = [r for r in read('handoff/R764/remaining.json') if r['id'] == 'V055']
        self.assertEqual((doc['id'], doc['reference']), (gap['id'], gap['reference']))
        self.assertIs(doc['counts_as_original_page'], False)
        self.assertEqual((doc['printed'], doc['pdf']), (None, None))
        article = doc['article']
        self.assertEqual(article['index'], gap['sources'][0]['url'].split('#')[0])
        self.assertEqual((article['percent'], article['abstract_percent']), (7.8, 8))
        self.assertEqual(round(article['percent']), article['abstract_percent'])
        self.assertIn('§2.5', article['method'])
        self.assertIn('§3.4', article['result'])
        self.assertIn('未复现', doc['conclusion'])
        bank = read('content/subjects/geography.json')
        topic, = [t for t in bank['topics'] if t['id'] == doc['topic']]
        edition, = [e for e in topic['editions'] if e.get('reference') == doc['reference']]
        self.assertEqual((edition['grade'], edition['volume']), (12, doc['volume']))
        self.assertEqual(edition['diagnostic_questions'], doc['questions'])
        by_id = {q['id']: q for q in bank['questions']}
        for qid, transfer, clue in zip(doc['questions'], (False, True), ('纬度和海拔', '共有范围'), strict=True):
            q = by_id[qid]
            self.assertEqual((q['topic'], q['transfer']), (topic['id'], transfer))
            self.assertIn(clue, q['options'][q['correct']])

    def test_sources_and_denominators(self):
        for key, (article, file_id, filename, digest) in SOURCES.items():
            ref = self.doc[key]
            self.assertEqual(ref['doi'], f'10.6084/m9.figshare.{article}.v1')
            self.assertEqual(ref['metadata'], f'https://api.figshare.com/v2/articles/{article}')
            self.assertEqual(ref['download'], f'https://ndownloader.figshare.com/files/{file_id}')
            self.assertEqual((ref['file'], ref['sha256']), (filename, digest))
            self.assertRegex(ref['metadata_sha256'], '^[0-9a-f]{64}$')
        check, join = self.doc['check'], self.doc['join']
        self.assertEqual((check['rows'], check['latitude_present'], check['elevation_present'],
                          check['four_present']), (1319, 1015, 1180, 884))
        self.assertEqual((check['latitude_both'], check['elevation_both'], check['four_covered']),
                         (359, 617, 188))
        for key, base in [('percent_all_rows', 'rows'), ('percent_complete_rows', 'four_present')]:
            self.assertEqual(check[key], round(100 * check['four_covered'] / check[base], 2))
            self.assertNotEqual(round(check[key], 1), self.doc['article']['percent'])
        self.assertEqual((join['rows'], join['matched']), (1919, 1303))
        self.assertEqual(sum(join['dim'].values()), join['rows'])
        self.assertEqual(join['matched'] + join['only_geography'], join['rows'])
        self.assertEqual(join['matched'] + join['only_results'], check['rows'])

    @unittest.skipUnless(LOCAL, 'Optional R765_GEO_EVIDENCE')
    def test_local_figshare_material(self):
        files = {}
        for key, (article, file_id, filename, digest) in SOURCES.items():
            ref = self.doc[key]
            metadata = (Path(LOCAL) / f'{article}.json').read_bytes()
            self.assertEqual(sha256(metadata).hexdigest(), ref['metadata_sha256'])
            meta = json.loads(metadata)
            self.assertEqual((meta['doi'], meta['url_public_html'], meta['title']),
                             (ref['doi'], ref['url'], ref['title']))
            self.assertIn('Evan Parker', [a['full_name'] for a in meta['authors']])
            source, = [f for f in meta['files'] if f['id'] == file_id]
            data = (Path(LOCAL) / filename).read_bytes()
            self.assertEqual((source['name'], source['download_url'], source['size']),
                             (filename, ref['download'], ref['bytes']))
            self.assertEqual((len(data), sha256(data).hexdigest()), (ref['bytes'], digest))
            files[key] = data

        rows = list(csv.DictReader(io.StringIO(files['results'].decode('utf-8-sig'))))
        names = {r['species'] for r in rows}
        check = self.doc['check']
        self.assertEqual(len(rows), check['rows'])
        self.assertEqual(len(names), len(rows))
        lat, elev, lat_both, elev_both = set(), set(), set(), set()
        for r in rows:
            latitude = (r['leading_cov_lat'], r['trailing_cov_lat'])
            self.assertTrue(set(latitude) <= {'Y', 'N', 'NA'})
            if 'NA' not in latitude:
                lat.add(r['species'])
                if latitude == ('Y', 'Y'):
                    lat_both.add(r['species'])
            elevation = (r['difference_min_elev'], r['difference_max_elev'])
            if 'NA' not in elevation:
                elev.add(r['species'])
                if all(0 <= float(x) <= 100 for x in elevation):
                    elev_both.add(r['species'])
        for key, values in [('latitude_present', lat), ('elevation_present', elev),
                            ('four_present', lat & elev), ('latitude_both', lat_both),
                            ('elevation_both', elev_both), ('four_covered', lat_both & elev_both)]:
            self.assertEqual(len(values), check[key], key)

        join = self.doc['join']
        attrs = list(attributes(files['geography']))
        other = {name for name, dim in attrs}
        self.assertEqual(len(attrs), len(other))
        self.assertEqual(len(attrs), join['rows'])
        self.assertEqual(Counter(dim for name, dim in attrs), join['dim'])
        self.assertEqual(len(names & other), join['matched'])
        self.assertEqual(len(names - other), join['only_results'])
        self.assertEqual(len(other - names), join['only_geography'])


if __name__ == '__main__':
    unittest.main()
