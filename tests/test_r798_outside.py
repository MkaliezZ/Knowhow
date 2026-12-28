"""Check the non-textbook biology register and the separate V135 source lists."""
from collections import defaultdict
import csv
import hashlib
import json
import os
from pathlib import Path
import unittest
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R798'
EVIDENCE = os.environ.get('R798_EVIDENCE')


def table(name):
    with (HERE / name).open(encoding='utf-8-sig', newline='') as f:
        return list(csv.DictReader(f))


class OutsideReadings(unittest.TestCase):
    rows = table('outside.csv')
    fujian = json.loads((HERE / 'v135.json').read_bytes())

    def test_register_and_pairs(self):
        data = json.loads((ROOT / 'content/subjects/biology.json').read_bytes())
        bank = {q['id']: q for q in data['questions'] if not q.get('preview')}
        expected = {(t['id'], i): (t, e) for t in data['topics'] for i, e in enumerate(t['editions'])
                    if e.get('grade', t['grade']) in (6, 7, 8)
                    and not urlsplit(e['reference']).hostname.endswith(('cbern.com.cn', 'bdfz.net'))}
        books, pairs = defaultdict(list), {}
        for row in table('review.csv'):
            books[row['知识点编号']].append(row['题组'])
        self.assertEqual((len(expected), len({k for k, i in expected})), (31, 13))
        for row in self.rows:
            key = row['知识点编号']
            t, e = expected.pop((key, int(row['登记索引'])))
            self.assertEqual((row['知识点'], int(row['用书年级'])), (t['title'], e.get('grade', t['grade'])))
            self.assertEqual((row['资料'], row['章节'], row['登记网址']), (e['name'], e['chapter'], e['reference']))
            self.assertEqual(row['同点教材题组'].split('、'), books[key])
            pair, code = (row['基础题'], row['迁移题']), row['拓展组']
            self.assertEqual(pair, tuple(e.get('diagnostic_questions') or ('', '')))
            self.assertEqual(bool(code), all(pair))
            if code:
                self.assertEqual(pairs.setdefault(code, pair), pair)
                for n, q in enumerate(pair):
                    self.assertEqual((bank[q]['topic'], bool(bank[q].get('transfer'))), (key, bool(n)))
        self.assertFalse(expected)
        self.assertEqual(list(pairs), [f'X{i:02d}' for i in range(1, 15)])
        unique = {q for pair in pairs.values() for q in pair}
        main = {r[k] for r in table('readings.csv') for k in ('基础题', '迁移题')}
        self.assertEqual((len(unique), len(main & unique)), (28, 5))
        self.assertEqual(sum(bool(x['拓展组']) for x in self.rows), 18)

    def test_sources_and_page_boundaries(self):
        pages = {'doc0': '52/58', 'doc2': '3/3', 'doc4': '1/1', 'doc5': '38/41 43/46',
                 'doc6': '2/2 4/4', 'guide': '4/5 15/16', 'size': '/1', 'food': '/3',
                 'survey': '3-11/190', 'traits': '3/3', 'humanity': '/3'}
        usgs, = [x for x in self.rows if x['拓展组'] == 'X05']
        self.assertEqual((usgs['校验文件'], urlsplit(usgs['登记网址']).hostname), ('special/doc2.pdf', 'www.freshwater-science.org'))
        for row in self.rows:
            ref, url, f = row['登记网址'], row['核对资料'], Path(row['校验文件'])
            self.assertTrue(row['核查说明'].strip())
            if urlsplit(ref).hostname == 'www.usgs.gov':
                self.assertEqual((url, f.name, row['拓展组']), ('https://pubs.usgs.gov/publication/70274529', 'doc1-catalog.html', ''))
                self.assertIn('官方书目', row['核查说明'])
            else:
                self.assertEqual(url, ref.removesuffix('#detailCont').replace('://conservationstandards.', '://www.conservationstandards.'))
            p, leaf = row['书中页码'], row['PDF文件页']
            if f.suffix == '.pdf':
                self.assertIn(f'{p}/{leaf}', pages[f.stem].split())
                self.assertEqual(urlsplit(url).fragment, 'page=' + leaf)
            else:
                self.assertEqual((p, leaf), ('', ''))
        self.assertEqual([len({x[k] for x in self.rows}) for k in ('登记网址', '核对资料', '校验文件', 'SHA256')], [21, 20, 18, 17])
        self.assertEqual([sum(bool(x[k]) for x in self.rows) for k in ('书中页码', 'PDF文件页')], [19, 23])

    def test_faq_and_dated_lists(self):
        v = self.fujian
        prior, = [r for r in json.loads((HERE.parent / 'R792/remaining.json').read_bytes()) if r['id'] == 'V135']
        for k in ('id', 'topic', 'status'):
            self.assertEqual(v[k], prior[k])
        faq = [r for r in self.rows if r['知识点编号'] == v['topic']]
        self.assertEqual([r['拓展组'] for r in faq], ['', 'X12'])
        self.assertEqual(faq[1]['登记网址'], prior['reference'])
        self.assertEqual({r['SHA256'] for r in faq}, {prior['sources'][0]['sha256']})
        self.assertIs(v['counts_as_original_page'], False)
        expected = [('1993-08-26', None, 3, None), ('2023-06-26', 11, 11, 262), ('2024-01-29', 4, 4, 37)]
        for item, coordinates in zip(v['lists'], expected, strict=True):
            self.assertEqual(tuple(item[k] for k in ('signed', 'printed', 'pdf', 'item')), coordinates)
            self.assertEqual(item['entry'], '戴胜 Upupa epops')
            self.assertEqual(item['reader'], item['url'] + '#page=' + str(item['pdf']))
            self.assertIs(item['counts_as_original_page'], False)
            self.assertEqual(urlsplit(item['url']).hostname, urlsplit(item['portal']['url']).hostname)

    def test_digests(self):
        files, sources = {}, [(x['校验文件'], x['SHA256']) for x in self.rows]
        for x in self.fujian['lists']:
            sources.extend((a['file'], a['sha256']) for a in (x, x['portal']))
        for name, digest in sources:
            self.assertRegex(digest, r'^[a-f0-9]{64}$')
            self.assertEqual(files.setdefault(name, digest), digest)
        self.assertEqual(len(files), 24)
        if EVIDENCE:
            for name, digest in files.items():
                self.assertEqual(hashlib.sha256((Path(EVIDENCE) / name).read_bytes()).hexdigest(), digest, name)
            self.assertIn(b'10.1086/738617', (Path(EVIDENCE) / 'special/doc1-catalog.html').read_bytes())
            for x in self.fujian['lists']:
                self.assertIn(Path(x['url']).name.encode(), (Path(EVIDENCE) / x['portal']['file']).read_bytes())


if __name__ == '__main__':
    unittest.main()
