"""V055 keeps its USGS abstract and two questions; Wiley page markers are leads only."""
import hashlib
from html import unescape
import json
import os
from pathlib import Path
import re
import unittest


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R768'
DOI = '10.1111/gcb.17408'
TOPIC = 'geography.climate-warming-ecosystem-phenology-range-and-controls'
PAIR = [TOPIC + '.r230-paper-' + role for role in ('basic', 'transfer')]


def read(path):
    return json.loads(path.read_bytes())


def gap(release):
    row, = [r for r in read(HERE.parent / release / 'remaining.json') if r['id'] == 'V055']
    return row


def plain(text):
    return ' '.join(unescape(re.sub('<[^>]+>', ' ', text)).split())


class Geography(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.report = read(HERE / 'geography.json')

    def test_bibliography_and_scope(self):
        r = self.report
        old = read(HERE.parent / 'R760/article.json')
        row = gap('R768')
        self.assertEqual(row, gap('R767'))
        self.assertEqual((row['kind'], row['status']), ('index', '仅目录或索引'))
        for key in ('id', 'topic', 'edition', 'volume', 'reference'):
            self.assertEqual(r[key], row[key])
        for key in ('id', 'topic', 'grade', 'volume', 'reference', 'doi', 'questions'):
            self.assertEqual(r[key], old[key])
        self.assertEqual((r['publisher'], r['date'], r['doi']), ('Wiley', '2024-07-10', DOI))
        self.assertEqual((r['journal'], r['journal_volume'], r['issue'], r['article'], r['page_count']),
                         ('Global Change Biology', 30, 7, 'e17408', 14))
        self.assertEqual(r['authors'], ['Evan J. Parker', 'Sarah R. Weiskopf', 'Ruth Y. Oliver',
                                        'Madeleine A. Rubenstein', 'Walter Jetz'])
        api, page = r['sources']
        for k in ('url', 'sha256'):
            self.assertEqual(api[k], old['metadata'][k])
        self.assertEqual(page['url'], r['reference'])
        self.assertEqual(r['abstract_sha256'], old['metadata']['abstract_sha256'])
        self.assertEqual([api['file'], page['file']], ['usgs.json', 'usgs.html'])
        for src in r['sources']:
            self.assertRegex(src['sha256'], r'^[0-9a-f]{64}$')
        for src in [r, *r['sources'], *r['index']]:
            self.assertIsNone(src['printed'])
            self.assertIsNone(src['pdf'])
        self.assertIs(r['counts_as_original_page'], False)
        self.assertIn('未取得同版原刊 PDF 或页图', r['scope'])
        for name in ('pages', 'alternates'):
            self.assertNotIn('V055', {p['id'] for p in read(HERE / (name + '.json'))})

    def test_indexed_text_and_original_questions(self):
        r = self.report
        prior = read(HERE.parent / 'R765/geography.json')
        first, result = r['index']
        for item, marker in ((first, 1), (result, 8)):
            self.assertEqual(item['url'], prior['article']['index'] + f'#page={marker}')
            self.assertIn(f'{marker} of 14', item['locator'])
            self.assertIn(f'{marker + 1} of 14', item['locator'])
            self.assertIsNone(item['sha256'])
        self.assertIn('§3.4', result['locator'])
        self.assertIn('图 S5', result['locator'])
        self.assertEqual((result['percent'], first['percent']), (7.8, 8))
        self.assertEqual(round(result['percent']), first['percent'])
        self.assertEqual(result['percent'], prior['article']['percent'])
        self.assertIn('不能解作迁移率', r['basic'])
        self.assertIn('课堂设例', r['transfer'])
        self.assertEqual((r['topic'], r['grade'], r['questions']), (TOPIC, 12, PAIR))
        data = read(ROOT / 'content/subjects/geography.json')
        topic, = [t for t in data['topics'] if t['id'] == TOPIC]
        book, = [e for e in topic['editions'] if e['reference'] == r['reference']]
        self.assertEqual((book['name'], book['volume'], book['grade']), (r['edition'], r['volume'], 12))
        self.assertEqual(book['diagnostic_questions'], PAIR)
        self.assertIn('作者摘要', book['location'])
        self.assertNotIn('印刷第', book['location'])
        bank = {q['id']: q for q in data['questions']}
        for i, key in enumerate(PAIR):
            q = bank[key]
            self.assertEqual((q['topic'], q['textbook_only'], q['transfer']), (TOPIC, True, bool(i)))
            self.assertIn(('摘要的8%', '低海拔另加')[i], q['prompt'])
            self.assertIn(('纬度和海拔两个维度都覆盖高低两端', '在共有范围使用同口径比较')[i],
                          q['options'][q['correct']])
        rules = read(ROOT / 'content/standards/geography.json')['moe-senior-geography-2025']
        rule, = [s for s in rules if s['section'] == '高中选修4 · 环境保护 · 4.6']
        self.assertEqual(rule['printed_pages'], [21])
        self.assertIn(TOPIC, rule['topics'])
        self.assertTrue(set(PAIR) <= set(rule['questions']))

    @unittest.skipUnless(os.environ.get('R768_EVIDENCE'), 'Optional USGS metadata and HTML snapshots')
    def test_usgs_snapshots(self):
        r = self.report
        folder = Path(os.environ['R768_EVIDENCE']) / 'v055'
        api, page = r['sources']
        for src in (api, page):
            raw = (folder / src['file']).read_bytes()
            self.assertEqual(hashlib.sha256(raw).hexdigest(), src['sha256'])
        meta = read(folder / api['file'])
        html = (folder / page['file']).read_text(encoding='utf-8')
        self.assertEqual((meta['id'], meta['title'], meta['doi']), (70256048, r['volume'], DOI))
        self.assertEqual((meta['seriesTitle']['text'], meta['publicationDate'], meta['publisher']),
                         (r['journal'], r['date'], r['publisher']))
        self.assertEqual((meta['volume'], meta['issue'], meta['productDescription']),
                         (str(r['journal_volume']), str(r['issue']), f"{r['article']}, {r['page_count']} p."))
        self.assertEqual([a['family'] for a in meta['contributors']['authors']],
                         [name.split()[-1] for name in r['authors']])
        self.assertEqual([(x['type']['text'], x['url']) for x in meta['links']], [
            ('Open Access Publisher Index Page', 'https://doi.org/' + DOI),
            ('Thumbnail', 'https://pubs.usgs.gov/thumbnails/outside_thumb.jpg')])
        self.assertIn(meta['usgsCitation'], plain(html))
        section = html.split('id="abstract">', 1)[1].split('</section>', 1)[0]
        abstract = plain(meta['docAbstract'])
        self.assertEqual(plain(section), 'Abstract ' + abstract)
        self.assertEqual(hashlib.sha256(abstract.encode()).hexdigest(), r['abstract_sha256'])
        for term in ('12,009', '33,016', '8%'):
            self.assertIn(term, abstract)


if __name__ == '__main__':
    unittest.main()
