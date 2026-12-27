"""Separate the CGS and IOCAS web entries from their newspaper and conference comparisons."""
from hashlib import sha256
from html import unescape
import json
import os
from pathlib import Path
import re
import unittest

from page_reference import has_page


ROOT = Path(__file__).resolve().parents[1]
LOCAL = os.environ.get('R769_EVIDENCE')


def read(path):
    return json.loads((ROOT / path).read_bytes())


def plain(markup):
    return re.sub(r'\s+', '', unescape(re.sub('<[^>]+>', '', markup)))


class Reports(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = read('handoff/R769/reports.json')

    def test_web_registrations_and_original_pairs(self):
        self.assertEqual([row['id'] for row in self.rows], ['V039', 'V040'])
        remaining = {r['id']: r for r in read('handoff/R768/remaining.json')}
        bank = read('content/subjects/geography.json')
        topics = {t['id']: t for t in bank['topics']}
        clauses = read('content/standards/geography.json')['moe-senior-geography-2025']
        for i, row in enumerate(self.rows, start=5):
            original = remaining[row['id']]
            for k in ('topic', 'edition', 'volume', 'reference'):
                self.assertEqual(row[k], original[k])
            self.assertEqual(original['kind'], 'web')
            self.assertIs(row['counts_as_original_page'], False)
            self.assertEqual((row['printed'], row['pdf']), (None, None))
            first = row['sources'][0]
            self.assertEqual((first['url'], first['sha256']), (row['reference'], original['sources'][0]['sha256']))
            for src in row['sources']:
                self.assertRegex(src['sha256'], r'^[a-f0-9]{64}$')
            topic = topics[row['topic']]
            book, = [e for e in topic['editions'] if e.get('reference') == row['reference']
                     and e.get('diagnostic_questions')]
            self.assertFalse(has_page(book))
            self.assertEqual((topic['grade'], row['grade'], book['grade']), (12, 12, 12))
            self.assertEqual(book['diagnostic_questions'], row['questions'])
            self.assertEqual([q.rsplit('-', 1)[-1] for q in row['questions']], ['basic', 'transfer'])
            self.assertEqual(row['standard'], 'moe-senior-geography-2025')
            self.assertEqual(row['section'], f'高中选修2 · 海洋地理 · 2.{i}')
            clause, = [c for c in clauses if c['section'] == row['section']]
            self.assertIn(row['topic'], clause['topics'])
            self.assertTrue(set(row['questions']) <= set(clause['questions']))

    def test_same_heading_different_chronologies(self):
        original, issue, same, adjacent, later = self.rows[0]['sources']
        self.assertEqual(original['title'], same['title'])
        self.assertNotEqual(original['text_sha256'], same['text_sha256'])
        self.assertEqual((original['characters'], same['characters']), (873, 616))
        self.assertEqual((len(original['years']), len(same['years'])), (14, 11))
        self.assertEqual([y for y in original['years'] if y not in same['years']], [2014, 2018, 2019])
        self.assertEqual((issue['date'], later['date']), ('2020-03-30', '2020-04-01'))
        for entry in (issue, later):
            self.assertEqual(entry['url'], 'https://api.iziran.net/epaper/getLayouts?id=1&date=' + entry['date'])
        for entry, num in ((same, 97171), (adjacent, 97170)):
            self.assertEqual((entry['article'], entry['layout'], entry['edition_label']), (num, 17571, '07版'))
            self.assertEqual(entry['url'], f'https://api.iziran.net/epaper/getArticle?id={num}')
            self.assertEqual(entry['reader'], f'https://www.iziran.net/h5/enews.html?content={num}')
        self.assertEqual(round(86.14 / 30, 2), 2.87)
        for src in self.rows[0]['sources']:
            self.assertEqual((src['printed'], src['pdf']), (None, None))

    def test_photo_and_report_cover(self):
        sources = self.rows[1]['sources']
        original, slides, index, caption, front = sources
        self.assertEqual([(s['printed'], s['pdf']) for s in sources],
                         [(None, None), (None, 21), (None, None), (None, None), (1, 1)])
        self.assertEqual(slides['execution'], ['2017-08-07', '2017-09-03'])
        self.assertEqual(original['departure'], slides['execution'][0])
        self.assertEqual(original['return_to_sanya'], '2017-09-05')
        self.assertTrue(slides['url'].endswith('/IRSO2017_MGT-RV-ENG_DIAO_LO_RES.pdf#page=21'))
        self.assertEqual(slides['sha256'], 'd258a9ad46834321c78b6a853a18c3f9a68d34f674637568e0058c01a653d83f')
        self.assertEqual(index['edition_label'], '第01版:要闻')
        self.assertEqual(caption['title'], front['title'])
        for src in (front, caption):
            self.assertEqual((src['event'], src['date']), ('2017-08-14', '2017-08-15'))
        self.assertTrue(front['url'].endswith('/2017-08/15/01/rmrbhwb2017081501.pdf#page=1'))
        self.assertEqual(front['sha256'], 'd9cc73cc7078009ca8a803b3bb91e151444822f7b6c46f97c4e46d83762ee8b8')

    def snapshots(self, row, names):
        for source, name in zip(row['sources'], names, strict=True):
            raw = (Path(LOCAL) / 'china' / name).read_bytes()
            self.assertEqual(sha256(raw).hexdigest(), source['sha256'], name)
            if name.endswith('.pdf'):
                self.assertTrue(raw.startswith(b'%PDF-'))
                yield None
            else:
                yield json.loads(raw) if name.endswith('.json') else raw.decode()

    @unittest.skipUnless(LOCAL, 'Optional R769_EVIDENCE/china archives')
    def test_local_comparison(self):
        row = self.rows[0]
        web, issue, same, adjacent, later = self.snapshots(
            row, ['cgs.html', 'iz2020-03-30.json', '97171.json', '97170.json', 'iz2020-04-01.json'])
        self.assertEqual(issue['paperDate'], '2020-03-30')
        page, = [p for p in issue['layouts'] if p['layoutID'] == 17571]
        self.assertEqual([p['id'] for p in page['articles']], [97170, 97171, 97172])
        for paper, src in zip((same, adjacent), row['sources'][2:4], strict=True):
            self.assertEqual((paper['layoutName'], paper['layoutID']), (page['layoutName'], page['layoutID']))
            self.assertEqual(paper['publishTime'], issue['paperDate'])
            self.assertEqual((paper['id'], paper['title']), (src['article'], src['title']))
            self.assertIn({'id': paper['id'], 'title': paper['title']}, page['articles'])
        self.assertEqual((later['paperDate'], len(later['layouts'])), ('2020-04-01', 8))
        titles = [a['title'] for p in later['layouts'] for a in p['articles']]
        self.assertEqual(len(titles), 46)
        self.assertNotIn(same['title'], titles)
        body = plain(web.split('<div class="ArtBody">')[1].split('</article>')[0])
        article = plain(same['content'])
        for src, text in ((row['sources'][0], body), (row['sources'][2], article)):
            self.assertEqual(len(text), src['characters'])
            self.assertEqual(sha256(text.encode()).hexdigest(), src['text_sha256'])
            self.assertEqual([int(y) for y in re.findall(r'(\d{4})年', text)], src['years'])
            self.assertIn('30天，累计产气86.14万立方米', text.split('2020年')[1])
        for datum in ('3月18日', '2.87万立方米'):
            self.assertIn(datum, body)
            self.assertNotIn(datum, article)
        self.assertIn('1个月产气总量86.14万立方米、日均产气量2.87万立方米', plain(adjacent['content']))

    @unittest.skipUnless(LOCAL, 'Optional R769_EVIDENCE/china archives')
    def test_local_cruise(self):
        row = self.rows[1]
        web, _, index, caption, _ = self.snapshots(
            row, ['qdio.html', 'irso.pdf', 'layout.html', 'content_1797975.html', 'rmrb.pdf'])
        text = plain(web)
        self.assertIn('8月7日从深圳起航，9月5日返回三亚', text)
        for datum in ('22个站位', '下潜15次', '41块岩石', '12个站位的沉积物'):
            self.assertIn(datum, text.split('卡罗琳海山地形')[1])
        for datum in ('第01版:要闻', 'content_1797975.htm', 'rmrbhwb2017081501.pdf', row['sources'][3]['title']):
            self.assertIn(datum, index)
        for datum in ('8月14日', '“科学”号搭载的“发现”号', '吊出船舷外', '张旭东摄'):
            self.assertIn(datum, plain(caption))


if __name__ == '__main__':
    unittest.main()
