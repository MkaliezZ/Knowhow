"""R770 public catalogs. Set R770_EVIDENCE to replay the eight local source files."""
from hashlib import sha256
from html import unescape
import json
import os
from pathlib import Path
import re
import unittest

from page_reference import has_page


ROOT = Path(__file__).resolve().parents[1]
LOCAL = os.environ.get('R770_EVIDENCE')
IT = (
    ('it/tapmain', 'https://api.github.com/repos/TapXWorld/ChinaTextbook/git/trees/master?recursive=1',
     'ad4e3c5550f772e540ba6674ed57b6fcfecb8620dd466ee53917c2f7e1f04667'),
    ('it/hf', 'https://huggingface.co/api/datasets/RainPPR/china-textbook-2021-hf',
     '15c7472d20109585e5b057ec057a6776b8324a6a959b8b55e8050697ce749185'),
    ('it/ecnu.pdf', 'https://data2.ecnupress.com.cn/files/6709905e7dab6d/resource/4103086125adb3/162985994899116.pdf#page=2',
     '57344406f12e6025d2a705e9a4e29b9af31863e2efa0d2c4744bd22959903f10'),
    ('it/etextbook', 'https://2020sh.etextbook.cn/index.html',
     'b32d23b202e1585de65e49f07ef29ac9d6ae462d717ac9058f5078d493fbb79f'),
    ('it/faq', 'https://2020sh.etextbook.cn/view/faq/faq.html',
     '79f324c018619b87b042ca3c7c3d3d97827f1cb558b01d8b0c0e07e4c4744751'),
)
JOURNAL = (
    ('doi/jetz', 'https://jetzlab.yale.edu/publications',
     '2afa7fc5694eef5dddec42f1ac567f8c9e3baa01cc91bb9aa847a72d5e1eee32'),
    ('doi/bgc', 'https://bgc.yale.edu/publications',
     '35b0af7464cb23de1dd4a506997b0c5a3b7a5f5ad30c15ffffb49e2cbd92b7e6'),
    ('doi/oliver', 'https://www.oliverlab.org/publications.html',
     '276d6136a206bdd0b27975fead39a5fd0f5eaf1d22924d182c97ffbd1c82dc4d'),
)


def read(path):
    return json.loads((ROOT / path).read_bytes())


class Catalogs(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.it = read('handoff/R770/it.json')
        cls.paper = read('handoff/R770/journal.json')
        cls.pending = {r['id']: r for r in read('handoff/R769/remaining.json')}

    def test_two_elective_volumes(self):
        editions = read('handoff/R758/information-technology.json')['books']
        targets = read('content/subjects/information-technology-senior.json')['topics']
        topics = {t['id']: t for t in targets}
        self.assertEqual(self.it['new_original_pages'], 0)
        self.assertIn('十项均保留待核', self.it['scope'])
        self.assertEqual([b['isbn'] for b in self.it['books']], ['9787542878250', '9787542871411'])
        self.assertEqual([c for b in self.it['books'] for c in b['ids']], [f'V{i:03}' for i in range(20, 30)])
        for book, known in zip(self.it['books'], editions, strict=True):
            self.assertEqual((book['publisher'], book['chief_editor']), ('上海科技教育出版社', '郑骏'))
            self.assertEqual((book['title'], book['isbn'], book['catalog']),
                             (known['title'], known['isbn13'], known['source']['url']))
            for code, project in zip(book['ids'], known['projects'], strict=True):
                row = self.pending[code]
                self.assertEqual((code, row['topic']), (project['id'], project['topic']))
                self.assertEqual((row['kind'], row['reference'], '信息技术 ' + row['volume']),
                                 ('index', book['catalog'], book['title']))
                self.assertIsNone(project['printed'])
                self.assertIsNone(project['pdf'])
                entry, = [e for e in topics[row['topic']]['editions'] if e.get('reference') == row['reference']]
                self.assertEqual((entry['name'], entry['volume'], entry['grade']),
                                 (row['edition'], row['volume'], 12))
                self.assertFalse(has_page(entry))

    def test_catalogs_not_textbook_pages(self):
        git, hf, ecnu, platform, faq = self.it['checks']
        self.assertEqual([git['revision'], hf['revision']], [
            'e2b3f62213c77bb8c33c5be355f97625ea1b8b61', '16a3ac956f503d473ecd5d8fc53ce2a6b07402e0'])
        self.assertEqual(git['books'], hf['books'])
        for index in (git, hf):
            self.assertEqual(index['directory'], '高中/信息技术/沪科教版-上海科技教育出版社/')
            self.assertEqual([name.split(' ')[0] for name in index['books']],
                             ['普通高中教科书·信息技术' + kind + str(n)
                              for kind, count in [('必修', 2), ('选择性必修', 6)] for n in range(1, count + 1)])
        self.assertEqual((ecnu['printed'], ecnu['pdf']), (1, 2))
        for phrase in ('华东师大版', '李晓明', '郑骏', '教材不同'):
            self.assertIn(phrase, ecnu['locator'])
        self.assertIn('登录', faq['locator'])
        for row in (git, hf, platform, faq):
            self.assertIsNone(row.get('printed'))
            self.assertIsNone(row.get('pdf'))

    def test_author_listings_are_not_article_copies(self):
        paper = self.paper
        earlier = read('handoff/R768/geography.json')
        for key in 'id topic grade volume reference doi journal journal_volume issue article'.split():
            self.assertEqual(paper[key], earlier[key], key)
        self.assertEqual((paper['id'], paper['doi'], paper['article']), ('V055', '10.1111/gcb.17408', 'e17408'))
        for key in ('topic', 'volume', 'reference'):
            self.assertEqual(paper[key], self.pending['V055'][key])
        self.assertEqual(self.pending['V055']['kind'], 'index')
        self.assertIsNone(paper['printed'])
        self.assertIsNone(paper['pdf'])
        self.assertIs(paper['counts_as_original_page'], False)
        self.assertIn('未见可核页脚', paper['scope'])
        self.assertEqual([r['entry_hrefs'] for r in paper['checks']], [
            ['https://onlinelibrary.wiley.com/doi/' + paper['doi']], ['https://doi.org/' + paper['doi']], []])
        for row in paper['checks']:
            self.assertIsNone(row.get('printed'))
            self.assertIsNone(row.get('pdf'))

    def test_recorded_digests(self):
        for source, expected in ((self.it, IT), (self.paper, JOURNAL)):
            self.assertEqual([(r['url'], r['sha256']) for r in source['checks']],
                             [(url, digest) for _, url, digest in expected])

    @unittest.skipUnless(LOCAL, 'Optional R770_EVIDENCE/it and doi snapshots')
    def test_local_catalogs_and_article_links(self):
        for (filename, _, digest), row in zip(IT + JOURNAL, self.it['checks'] + self.paper['checks'], strict=True):
            with self.subTest(filename=filename):
                data = (Path(LOCAL) / filename).read_bytes()
                self.assertEqual(sha256(data).hexdigest(), digest)
                if filename in ('it/tapmain', 'it/hf'):
                    source = json.loads(data)
                    self.assertEqual(source['sha'], row['revision'])
                    if filename == 'it/tapmain':
                        self.assertIs(source['truncated'], False)
                        paths = [e['path'] for e in source['tree']]
                    else:
                        paths = [e['rfilename'] for e in source['siblings']]
                    prefix = row['directory']
                    self.assertEqual([p[len(prefix):] for p in paths if p.startswith(prefix) and p.endswith('.pdf')],
                                     row['books'])
                elif filename == 'it/ecnu.pdf':
                    self.assertTrue(data.startswith(b'%PDF-'))
                elif filename.startswith('it/'):
                    self.assertIn('上海中小学数字教材平台', data.decode())
                    if filename == 'it/faq':
                        self.assertIn('如何下载数字教材', data.decode())
                else:
                    entries = re.findall(r'<p(?: [^>]*)?>(.*?)</p>', data.decode(), re.S | re.I)
                    entries = [p for p in entries if self.paper['volume'].lower() in unescape(p).lower()]
                    self.assertTrue(entries)
                    for paragraph in entries:
                        self.assertIn(self.paper['doi'], paragraph)
                        self.assertEqual(re.findall(r'href="([^"]+)"', paragraph), row['entry_hrefs'])


if __name__ == '__main__':
    unittest.main()
