"""Check V055 without treating a catalog record or a thumbnail as a journal page."""
from hashlib import sha256
from html import unescape
import json
import os
from pathlib import Path
import re
import unittest
from urllib.parse import urljoin


ROOT = Path(__file__).resolve().parents[1]
LOCAL = os.environ.get('R782_EVIDENCE')
ITEM = '6696d7aed34ecb78f609f702'
BASE = 'https://www.sciencebase.gov/catalog/item/'
DOI = '10.1111/gcb.17408'
URLS = {
    'official.html': BASE + ITEM,
    'sciencebase-full.json': BASE + 'download/' + ITEM + '.json',
    'parker.json': 'https://pubs.usgs.gov/pubs-services/publication/70256048',
    'usgs-thumb.jpg': 'https://pubs.usgs.gov/thumbnails/outside_thumb.jpg',
    'openalex.json': 'https://api.openalex.org/works/W4400497415',
    'pubstatus.json': 'https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=EXT_ID:38984769%20AND%20SRC:MED&format=json&resultType=core',
    'ncbi.json': 'https://pmc.ncbi.nlm.nih.gov/tools/idconv/api/v1/articles/?ids=38984769&format=json',
}


def load(path):
    return json.loads((ROOT / path).read_bytes())


def plain(text):
    return ' '.join(unescape(re.sub(r'<[^>]+>', ' ', text)).split())


class JournalRecord(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.row = load('handoff/R782/journal.json')
        cls.previous = load('handoff/R760/article.json')
        cls.sources = {x['file']: x for x in cls.row['sources']}

    def test_record_remains_open(self):
        r = self.row
        old, = [x for x in load('handoff/R781/remaining.json') if x['id'] == 'V055']
        for k in ('id', 'topic', 'subject', 'edition', 'volume', 'reference', 'kind', 'status'):
            self.assertEqual(r[k], old[k])
        for k in ('id', 'topic', 'volume', 'doi', 'reference', 'publisher', 'questions', 'grade'):
            self.assertEqual(r[k], self.previous[k])
        self.assertEqual((r['kind'], r['status']), ('index', '仅目录或索引'))
        self.assertIsNone(r['printed'])
        self.assertIsNone(r['pdf'])
        self.assertIs(r['counts_as_original_page'], False)
        self.assertEqual((r['doi'], r['article_title'], r['published']), (DOI, old['volume'], '2024-07-10'))
        self.assertEqual((r['journal'], r['volume_number'], r['issue'], r['article'], r['extent']),
                         ('Global Change Biology', 30, 7, 'e17408', 14))
        for k in ('title', 'locator', 'reason', 'tip'):
            self.assertRegex(r[k], '[一-龥]')
        for phrase in ('8%', '已研究物种', '纬度和海拔', '课堂设例', '期刊印刷页仍未核实'):
            self.assertIn(phrase, r['reason'])
        self.assertNotRegex(json.dumps(r, ensure_ascii=False), r'@|/Users/|/home/|file:|target/R782')
        self.assertEqual(r['primary'], URLS['official.html'])
        self.assertEqual(len(r['sources']), len(URLS))
        self.assertEqual({k: v['url'] for k, v in self.sources.items()}, URLS)
        self.assertEqual(self.sources['official.html']['sha256'],
                         '069fadb56d2edcd1afb8e968f844201ab252043b61855e19939c5471dae92291')
        self.assertEqual(self.sources['sciencebase-full.json']['sha256'],
                         '13dbbef6fbfccd9c7f529c2f0de5de8598a9903e81dfc5dff4e58c7a4878608a')
        for item in r['sources']:
            self.assertEqual(Path(item['file']).name, item['file'])
            self.assertGreater(item['bytes'], 0)
            self.assertRegex(item['sha256'], r'^[a-f0-9]{64}$')
            self.assertTrue(item['locator'].strip())
        self.assertEqual(self.sources['parker.json']['sha256'], self.previous['metadata']['sha256'])
        a = r['abstract']
        self.assertEqual(a['sha256'], self.previous['metadata']['abstract_sha256'])
        self.assertEqual((a['characters'], a['records'], a['species'], a['coverage_percent']), (1992, 33016, 12009, 8))
        self.assertEqual(a['fields'], {'official.html': 'articleBody', 'sciencebase-full.json': 'body',
                                       'parker.json': 'docAbstract', 'pubstatus.json': 'abstractText'})

    def test_question_pair_and_scope(self):
        r = self.row
        data = load('content/subjects/geography.json')
        topic, = [t for t in data['topics'] if t['id'] == r['topic']]
        book, = [e for e in topic['editions'] if e.get('diagnostic_questions') == r['questions']]
        self.assertEqual((topic['grade'], book['grade'], r['grade']), (12, 12, 12))
        self.assertEqual((book['name'], book['volume'], book['reference']), (r['edition'], r['volume'], r['reference']))
        self.assertIn('官方网页原节', book['location'])
        self.assertEqual((r['standard'], r['section']), ('moe-senior-geography-2025', '高中选修4 · 环境保护 · 4.6'))
        rule, = [c for c in load('content/standards/geography.json')[r['standard']] if c['section'] == r['section']]
        self.assertIn(r['topic'], rule['topics'])
        self.assertLessEqual(set(r['questions']), set(rule['questions']))
        by_id = {q['id']: q for q in data['questions']}
        basic, transfer = [by_id[key] for key in r['questions']]
        self.assertEqual([q['topic'] for q in (basic, transfer)], [r['topic']] * 2)
        self.assertEqual([q['transfer'] for q in (basic, transfer)], [False, True])
        self.assertIn('8%', basic['prompt'])
        self.assertRegex(basic['options'][basic['correct']], r'已研究物种.*纬度和海拔.*高低两端')
        self.assertRegex(transfer['prompt'], r'模拟.*低海拔')
        self.assertRegex(transfer['options'][transfer['correct']], r'共有范围.*同口径.*新增范围')

    def cached(self, file):
        item = self.sources[file]
        raw = (Path(LOCAL) / 'journal' / file).read_bytes()
        self.assertEqual((len(raw), sha256(raw).hexdigest()), (item['bytes'], item['sha256']), file)
        return raw

    @unittest.skipUnless(LOCAL, 'Set R782_EVIDENCE for the ScienceBase and USGS files.')
    def test_official_records_and_files(self):
        r = self.row
        doc = self.cached('official.html').decode()
        lines = doc.splitlines()
        self.assertIn(r['published'], lines[489])
        self.assertIn('itemprop="articleBody"', lines[531])
        self.assertIn('id="attached-files-section"', lines[588])
        panel = doc.split('id="attached-files-section"', 1)[1].split('</section>', 1)[0]
        self.assertEqual(plain(panel.split('class="sb-expander-content">', 1)[1].split('</div>', 1)[0]), '')
        related = doc.split('id="related-external-resources-section"', 1)[1].split('</section>', 1)[0]
        self.assertEqual(re.findall(r'href="([^"]+)"', related), [r['publisher']])
        href = re.search(r'href="([^"]+)"', lines[928])[1]
        self.assertEqual(urljoin(r['primary'], href), URLS['sciencebase-full.json'])
        sb = json.loads(self.cached('sciencebase-full.json'))
        self.assertEqual((sb['id'], sb['title'], sb['link']['url']), (ITEM, r['article_title'], r['primary']))
        self.assertEqual([v['dateString'] for v in sb['dates'] if v['type'] == 'Publication'], [r['published']])
        self.assertEqual(len(sb['contacts']), 5)
        facet, = sb['facets']
        self.assertEqual(facet['journal'], r['journal'])
        self.assertEqual({p['type']: p['value'] for p in facet['parts']},
                         {'Volume': '30', 'Issue': '7', 'DOI': 'https://doi.org/' + DOI})
        self.assertNotIn('files', sb)
        self.assertIs(sb['hasChildren'], False)
        self.assertEqual(sb['distributionLinks'], [])
        self.assertEqual([v['uri'] for v in sb['webLinks']], [r['publisher']])
        usgs = json.loads(self.cached('parker.json'))
        self.assertEqual((usgs['doi'], usgs['title'], usgs['productDescription']), (DOI, r['article_title'], 'e17408, 14 p.'))
        self.assertEqual([v['url'] for v in usgs['links']], ['https://doi.org/' + DOI, URLS['usgs-thumb.jpg']])
        self.assertTrue(self.cached('usgs-thumb.jpg').startswith(b'\xff\xd8\xff'))

    @unittest.skipUnless(LOCAL, 'Set R782_EVIDENCE for the four abstracts and repository status.')
    def test_abstracts_and_repository_checks(self):
        r = self.row
        html = self.cached('official.html').decode()
        europe, = json.loads(self.cached('pubstatus.json'))['resultList']['result']
        self.assertEqual((europe['id'], europe['doi'], europe['inPMC'], europe['hasPDF']), ('38984769', DOI, 'N', 'N'))
        pmc, = json.loads(self.cached('ncbi.json'))['records']
        self.assertEqual((pmc['requested-id'], pmc['errmsg']), (europe['id'], 'Identifier not found in PMC'))
        alex = json.loads(self.cached('openalex.json'))
        self.assertEqual(alex['doi'], 'https://doi.org/' + DOI)
        self.assertIs(alex['has_content']['pdf'], False)
        self.assertIs(alex['open_access']['any_repository_has_fulltext'], False)
        versions = (html.split('itemprop="articleBody">', 1)[1].split('</span>', 1)[0],
                    json.loads(self.cached('sciencebase-full.json'))['body'],
                    json.loads(self.cached('parker.json'))['docAbstract'], europe['abstractText'])
        text, = {plain(v) for v in versions}
        a = r['abstract']
        self.assertEqual((len(text), sha256(text.encode()).hexdigest()), (a['characters'], a['sha256']))
        self.assertRegex(text, r'33,016 .*?12,009 species')
        self.assertRegex(text, r'8% of studied species[^.]*both high and low latitude and elevation')


if __name__ == '__main__':
    unittest.main()
