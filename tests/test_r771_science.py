"""Recheck the twelve source requests without mistaking metadata for a page."""
import csv
from hashlib import sha256
import json
import os
from pathlib import Path
import re
import unittest

HERE = Path(__file__).resolve().parents[1] / 'handoff/R771'
LOCAL = os.environ.get('R771_EVIDENCE')


def load(name):
    return json.loads((HERE / name).read_bytes())


class ScienceRecords(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.data = load('science.json')
        cls.it = cls.data['it']
        cls.tide = cls.data['tide']
        cls.article = cls.data['journal']

    def test_no_catalog_is_a_page(self):
        self.assertEqual(self.data['new_original_pages'], 0)
        self.assertEqual(self.it['books'], load('../R770/it.json')['books'])
        self.assertEqual(self.it['new_original_pages'], 0)
        self.assertEqual(len(self.it['checks']), 4)
        self.assertEqual([len(row['catalog']) for row in self.it['checks'][-2:]], [4, 5])
        self.assertEqual(self.article['doi'], load('../R770/journal.json')['doi'])
        self.assertEqual((self.article['article'], self.article['extent']), ('e17408', 14))
        self.assertEqual((self.tide['record'], self.tide['registration'], self.tide['call_number']),
                         (201, '2102111121', '37222-88-1'))
        originals = self.it['checks'] + self.article['sources'] + self.tide['sources']
        self.assertEqual(len({s['sha256'] for s in originals}), 9)
        for row in originals:
            self.assertEqual((row['printed'], row['pdf']), (None, None))
            self.assertRegex(row['sha256'], r'^[0-9a-f]{64}$')

    def test_records_are_still_open(self):
        ids = [f'V{n:03}' for n in range(20, 30)] + ['V055', 'V205']
        old, new = ({r['id']: r for r in load(path)} for path in ('../R769/remaining.json', 'remaining.json'))
        with (HERE / 'science.csv').open(encoding='utf-8-sig', newline='') as f:
            rows = list(csv.DictReader(f))
        self.assertEqual([r['登记号'] for r in rows], ids)
        for i, row in zip(ids, rows):
            self.assertEqual(old[i], new[i])
            self.assertEqual(row['知识点编号'], new[i]['topic'])
            self.assertEqual(row['原登记链接'], new[i]['reference'])
            self.assertEqual(row['印刷页'], '')
            if i == 'V205':
                self.assertEqual(row['复核入口'], self.tide['sources'][0]['url'] + '#high_school')
            elif i == 'V055':
                self.assertEqual(row['复核入口'], self.article['sources'][0]['url'])
            else:
                book, = [b for b in self.it['books'] if i in b['ids']]
                j = self.it['books'].index(book)
                self.assertEqual(row['复核入口'], self.it['checks'][j + 2]['url'])
                self.assertIn(book['isbn'], row['复核内容'])

    @unittest.skipUnless(LOCAL, 'Optional R771_EVIDENCE snapshots')
    def test_original_catalogs(self):
        def source(row, sub='main'):
            data = (Path(LOCAL) / sub / row['file']).read_bytes()
            self.assertEqual(sha256(data).hexdigest(), row['sha256'])
            return data.decode('utf-8')

        for row in self.it['checks']:
            text = source(row, 'it')
            for term in row['catalog']:
                self.assertIn(''.join(term.split()), ''.join(text.split()))
        t = self.tide
        raw = source(t['sources'][0]).split('id="high_school"', 1)[1]
        record = raw.split('class="no">201</td>', 1)[1].split('</tr>')[0]
        self.assertEqual(re.findall('<td>([^<]+)</td>', record),
                         [t['title'], t['author'], t['publisher'], str(t['year']), t['registration'], t['call_number']])
        a = self.article
        usgs, crossref, openaire, alex = [json.loads(source(r)) for r in a['sources']]
        self.assertEqual(usgs['productDescription'], 'e17408, 14 p.')
        self.assertEqual(usgs['title'], a['title'])
        item = crossref['message']
        self.assertEqual((item['article-number'], item['DOI'], item['volume'], item['issue']),
                         (a['article'], a['doi'], a['volume'], a['issue']))
        result, = openaire['results']
        self.assertEqual({url for i in result['instances'] for url in i['urls']},
                         {'https://doi.org/' + a['doi'], 'https://pubmed.ncbi.nlm.nih.gov/38984769'})
        self.assertFalse(alex['has_content']['pdf'])
        self.assertFalse(alex['open_access']['any_repository_has_fulltext'])


if __name__ == '__main__':
    unittest.main()
