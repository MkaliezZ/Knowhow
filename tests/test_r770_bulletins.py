"""Check the limits of the Chinese geography bulletins and their secondary citations."""
import gzip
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


def read(path):
    return json.loads((ROOT / path).read_bytes())


def clean(markup):
    markup = re.sub(r'<(script|style)\b.*?</\1>', '', markup, flags=re.S | re.I)
    return re.sub(r'\s+', '', unescape(re.sub('<[^>]+>', '', markup)))


class Bulletins(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.hazards, cls.water = read('handoff/R770/bulletins.json')['records']

    def test_web_sources_remain_unpaginated(self):
        pending = {r['id']: r for r in read('handoff/R769/remaining.json')}
        topics = {t['id']: t for t in read('content/subjects/geography.json')['topics']}
        for row, ids in ((self.hazards, ['V041', 'V042']), (self.water, ['V044'])):
            self.assertEqual(row['ids'], ids)
            self.assertEqual(list(row['excerpts']), ids)
            self.assertIs(row['counts_as_original_page'], False)
            self.assertEqual((row['printed'], row['pdf']), (None, None))
            for code in ids:
                gap = pending[code]
                self.assertEqual((gap['subject'], gap['kind']), ('地理', 'web'))
                self.assertEqual(row['sources'][0]['url'], gap['reference'])
                books = [e for e in topics[gap['topic']]['editions']
                         if (e['name'], e['volume'], e.get('reference')) ==
                         (gap['edition'], gap['volume'], gap['reference'])]
                self.assertTrue(any(len(b.get('diagnostic_questions', [])) == 2 for b in books))
                self.assertFalse(any(map(has_page, books)))
            for src in row['sources']:
                self.assertTrue(src['url'].startswith('https://') and src['locator'])
                self.assertRegex(src['sha256'], r'^[0-9a-f]{64}$')
                if src['role'] != '书目':
                    self.assertEqual((src['printed'], src['pdf']), (None, None))

    def test_titles_dates_and_bibliography(self):
        row = self.hazards
        original, index, reprint, pdf, citation = row['sources']
        self.assertEqual([s['role'] for s in row['sources']], ['原稿', '目录', '转载', '书目', '书目'])
        self.assertEqual(original['title'], '国家防灾减灾救灾委员会办公室 应急管理部发布2025年全国自然灾害情况')
        self.assertEqual(row['title'], original['title'])
        self.assertEqual(row['short_title'], '2025年全国自然灾害情况发布')
        self.assertEqual(index['title'], reprint['title'])
        self.assertEqual(reprint['title'], row['short_title'])
        self.assertEqual(index['url'], 'https://www.ndrcc.org.cn/zqtj/index_2.jhtml')
        self.assertEqual(index['list_times'], ['2026-01-16 16:37', '2026-01-15 16:58'])
        self.assertEqual((original['date'], reprint['date']), ('2026-01-16 15:15:00', '2026-01-16 17:21:37'))
        self.assertEqual(reprint['url'], 'https://finance.sina.cn/2026-01-16/detail-inhhnzav3939728.d.html?vt=4')
        previous = [r for r in read('handoff/R753/marine.json') if r['id'] in row['ids']]
        self.assertEqual(len(previous), 2)
        for prior in previous:
            self.assertEqual(prior['original']['sha256'], original['sha256'])
            for key, old in (('comparison', 'full'), ('sections_2_3', 'sections_2_3')):
                self.assertEqual(row[key]['characters'], prior['match'][old + '_chars'])
                self.assertEqual(row[key]['sha256'], prior['match'][old + '_sha256'])
        self.assertEqual((pdf['printed'], pdf['pdf']), (1174, 10))
        self.assertTrue(pdf['url'].endswith('.pdf#page=10'))
        self.assertEqual(pdf['sha256'], '1045acd21188a2a27f0e49c6e501178cac817f71f086de69f28237c3de4545ef')
        self.assertIn('参考文献[3]', pdf['locator'])
        self.assertIn('参考文献[8]', citation['locator'])
        self.assertEqual((citation['printed'], citation['pdf']), (None, None))

    def test_water_release_is_not_the_annual_report(self):
        row = self.water
        old, = [r for r in read('handoff/R748/geography.json') if r['id'] == 'V044']
        for src, prior in zip(row['sources'][:2], old['sources'], strict=True):
            for k in ('url', 'sha256', 'title', 'date'):
                self.assertEqual(src[k], prior[k])
        self.assertEqual(row['comparison']['sha256'], old['sources'][1]['comparison_sha256'])
        self.assertEqual(row['comparison']['characters'], 757)
        self.assertEqual([s['role'] for s in row['sources']], ['原登记转载', '原稿', '转载'])
        self.assertEqual({s['title'] for s in row['sources']}, {row['title']})
        self.assertEqual(row['sources'][2]['date'], '2026-07-01 14:36')
        self.assertTrue(row['sources'][2]['url'].startswith('https://jd.jswater.org.cn/jdsl/'))

    def local_files(self, row, names):
        for src, name in zip(row['sources'], names, strict=True):
            data = (Path(LOCAL) / 'china' / name).read_bytes()
            self.assertEqual(sha256(data).hexdigest(), src['sha256'], name)
            if name.endswith('.pdf'):
                self.assertTrue(data.startswith(b'%PDF-'))
                yield None
                continue
            text = (gzip.decompress(data) if name.endswith('.gz') else data).decode()
            if 'date' in src:
                self.assertIn(src['date'], text)
                self.assertIn(src['title'], text)
            yield text

    def compare(self, expected, *pages):
        texts = []
        for page in pages:
            full = clean(page)
            start = full.index(expected['start'])
            if 'end_before' in expected:
                stop = full.index(expected['end_before'], start)
            else:
                stop = full.index(expected['end'], start) + len(expected['end'])
            texts.append(full[start:stop])
        self.assertEqual(len(set(texts)), 1)
        self.assertEqual(len(texts[0]), expected['characters'])
        self.assertEqual(sha256(texts[0].encode()).hexdigest(), expected['sha256'])
        return texts[0]

    @unittest.skipUnless(LOCAL, 'Optional R770_EVIDENCE/china snapshots')
    def test_local_disaster_report(self):
        row = self.hazards
        web, index, repost, _, references = self.local_files(
            row, ['em.gz', 'index_2.html', 'sina.html', 'journal.pdf', 'catalog.html'])
        links = [s for s in re.findall(r'<li class="laws-item">(.*?)</li>', index, re.S)
                 if row['short_title'] in s]
        for entry, date in zip(links, row['sources'][1]['list_times'], strict=True):
            self.assertEqual(re.findall(r'href="([^"]+)"', entry)[0], row['sources'][0]['url'])
            self.assertIn(date, entry)
        self.assertIn('转自：中国应急管理', clean(repost))
        self.assertIn('[8]本报记者.2025年全国自然灾害情况发布[N].中国应急管理报,2026-01-17(1).', clean(references))
        text = self.compare(row['comparison'], web, repost)
        sections = self.compare(row['sections_2_3'], web, repost)
        self.assertIn(sections, text)
        for token in ('北方主汛期', '秋台风频繁影响华南', '起数约占全国地质灾害的四成', '死亡失踪人数和直接经济损失约占全国地质灾害的八成'):
            self.assertIn(token, sections)

    @unittest.skipUnless(LOCAL, 'Optional R770_EVIDENCE/china snapshots')
    def test_local_water_release(self):
        pages = self.local_files(self.water, ['yt.html', 'water.html', 'waterjs.html'])
        text = self.compare(self.water['comparison'], *pages)
        for token in ('27229.3', '26034.0', '1195.3', '5944.5', '3683.8', '62.0%'):
            self.assertIn(token, text)


if __name__ == '__main__':
    unittest.main()
