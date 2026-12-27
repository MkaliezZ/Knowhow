"""R772 evidence checks. Set R772_EVIDENCE to replay other/ and geo/ offline."""
from collections import defaultdict
import gzip
from hashlib import sha256
from html import unescape
import json
import os
from pathlib import Path
import re
import unittest
from urllib.parse import urldefrag, urljoin, urlsplit

if __package__:
    from .test_r770_native import normalized, searchable
else:
    from test_r770_native import normalized, searchable

HERE = Path(__file__).resolve().parents[1] / 'handoff/R772'
CACHE = os.getenv('R772_EVIDENCE')
LINKS = {'V030': 1, 'V033': 2, 'V036': 4, 'V052': 1, 'V057': 1, 'V058': 2, 'V059': 1}
ATTR = r"""(?:href|src|content)\s*=\s*["']([^"'\s]+?\.pdf(?:[?#][^"'\s]*)?)["']"""


def read(file):
    return json.loads(file.read_bytes())


def digest(items):
    return sha256(''.join(r['sha256'] for r in items).encode()).hexdigest()


class Sources(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.old = {r['id']: r['source'] for r in read(HERE.parent / 'R770/native.json')}
        cls.review = read(HERE / 'science.json')
        cls.article = read(HERE / 'article.json')
        cls.paper = read(HERE.parent / 'R768/geography.json')

    def test_all_registrations_and_links(self):
        groups = defaultdict(list)
        for code, source in self.old.items():
            groups[urldefrag(source['url']).url].append(code)
        rows = self.review['records']
        self.assertEqual([(r['url'], r['ids']) for r in rows], list(groups.items()))
        self.assertEqual(self.review['counts'], dict(entries=49, files=43, same_bytes=33,
                         matched_markers=114, expected_markers=114, linked_files=7, links=12, new_original_pages=0))
        self.assertEqual((len(self.old), len(rows), sum(r['markers'] for r in rows)), (49, 43, 114))
        changed = [r for r in rows if not r['equal_R770']]
        self.assertEqual(len(changed), 10)
        self.assertEqual(digest(changed), 'b416584df991321006c0da6dfa856cb6df7fbc8cdddcaac9d10ba8074441f7eb')
        self.assertEqual([r['ids'][0] for r in rows if 'fallback' in r], ['V012', 'V013', 'V014'])
        for r in rows:
            first = r['ids'][0]
            self.assertEqual(r['file'], first + ('.csv' if first == 'V206' else '.html'))
            total = sum(len(self.old[k]['markers']) for k in r['ids'])
            self.assertEqual((r['markers'], r['expected']), (total, total))
            for code in r['ids']:
                self.assertIs(r['equal_R770'], r['sha256'] == self.old[code]['sha256'], code)
            if 'fallback' in r:
                base, path = r['url'].split('/_sources/')
                self.assertEqual(r['fallback'], 'https://api.github.com/repos/MobileCSP/MobileCSP/'
                                 'contents/_sources/' + path + '?ref=' + base.rsplit('/', 1)[1])
                self.assertTrue(r['equal_R770'])
            self.assertEqual(len(r['pdf_links']), LINKS.get(first, 0))
            if r['pdf_links']:
                self.assertTrue(r['limit'])
                for url, label in zip(r['pdf_links'], r['link_labels'], strict=True):
                    self.assertTrue(urlsplit(url).path.lower().endswith('.pdf') and label.strip())
        self.assertEqual(sum(len(r['pdf_links']) for r in rows), 12)

    def test_earlier_essay_is_not_the_journal_article(self):
        item = self.article
        self.assertEqual((item['id'], item['doi']), ('V055', self.paper['doi']))
        self.assertNotIn(item['id'], self.old)
        self.assertEqual([s['file'] for s in item['sources']], ['elic.html', 'essay.html', 'oliver.html', 'E', 'O'])
        self.assertEqual(digest(item['sources']), '138b83ae22a4349a8882c49d7acedad69f83f02fedf2a09eb28673d4ea6678d0')
        for s in [item, *item['sources']]:
            self.assertEqual((s['printed'], s['pdf']), (None, None))
        for s in item['sources'][:2]:
            self.assertTrue(urlsplit(s['url']).hostname.endswith('.yale.edu'))
            self.assertIn('2022', s['locator'])
        self.assertIn('独立前作', item['sources'][0]['locator'])
        preview, publisher, essay = item['index']
        self.assertIn('未取得原文件', preview['locator'])
        self.assertTrue(publisher['url'].endswith('/doi/abs/' + item['doi']))
        self.assertIn('未取得补充文件', publisher['locator'])
        self.assertIn('403', essay['locator'])
        self.assertFalse(any(s.get('sha256') or s.get('printed') or s.get('pdf') for s in item['index']))

    def cached(self, folder, row):
        raw = (Path(CACHE) / folder / row['file']).read_bytes()
        self.assertEqual(sha256(raw).hexdigest(), row['sha256'], row['file'])
        return raw

    @unittest.skipUnless(CACHE, 'Set R772_EVIDENCE to replay the 43 source files')
    def test_markers_and_pdf_targets_in_raw_files(self):
        for r in self.review['records']:
            raw = self.cached('other', r)
            text = searchable(raw)
            for code in r['ids']:
                for marker in self.old[code]['markers']:
                    self.assertTrue(normalized(marker) in text, (code, marker))
            if raw.startswith(b'\x1f\x8b'):
                raw = gzip.decompress(raw)
            html = raw.decode('utf-8', errors='replace')
            urls = [urljoin(r['url'], unescape(u)) for u in re.findall(ATTR, html, re.I)]
            self.assertEqual(urls, r['pdf_links'], r['file'])
            labels = [unescape(re.sub('<[^>]*>', '', body)).strip() for attrs, body in
                      re.findall(r'<a\b([^>]*)>(.*?)</a>', html, re.I | re.S) if re.search(ATTR, attrs, re.I)]
            self.assertEqual(labels, r.get('link_labels', []), r['file'])

    @unittest.skipUnless(CACHE, 'Set R772_EVIDENCE to replay the five V055 sources')
    def test_v055_author_records(self):
        raw = {s['file']: self.cached('geo', s) for s in self.article['sources']}
        for name in ('elic.html', 'essay.html'):
            text = searchable(raw[name])
            for term in ('2022', 'Parker', 'Walter Jetz', 'An Assessment of Geographic and Taxonomic Biases'):
                self.assertTrue(normalized(term) in text, (name, term))
            self.assertNotIn(self.article['doi'], text)
        self.assertIn(self.article['index'][2]['url'], unescape(raw['elic.html'].decode()))
        pub, = json.loads(raw['E'])['resultList']['result']
        work = json.loads(raw['O'])
        publication_list = searchable(raw['oliver.html'])
        for key in ('volume', 'doi', 'article'):
            self.assertTrue(normalized(self.paper[key]) in publication_list, key)
        self.assertEqual((pub['title'].rstrip('.'), pub['pubYear'], pub['pageInfo']),
                         (self.paper['volume'], '2024', self.paper['article']))
        self.assertEqual(pub['doi'], self.article['doi'])
        link, = pub['fullTextUrlList']['fullTextUrl']
        self.assertEqual(link['availability'], 'Subscription required')
        self.assertEqual(work['doi'], 'https://doi.org/' + pub['doi'])
        self.assertIs(work['open_access']['any_repository_has_fulltext'], False)


if __name__ == '__main__':
    unittest.main()
