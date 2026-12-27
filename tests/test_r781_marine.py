"""R781 marine reports. R781_EVIDENCE points to the directory containing marine/."""
from check_r781_sources import index_digest
from datetime import date
from decimal import Decimal
from hashlib import sha256
from html import unescape
import json
import os
from pathlib import Path
import re
import struct
import unittest
from urllib.parse import urljoin

ROOT = Path(__file__).resolve().parents[1]
LOCAL = os.environ.get('R781_EVIDENCE')
PRINTS = {
    'V038': ('macau04.gif', 4, None, '2025-05-05',
             'https://www.macautimes.mo/upfile/upload_pic/2025550154068.gif',
             'fa3661799644b7632573d61fe3be41179890099f3eafa8559fc37e753fac11fb'),
    'V039': ('cnmine.pdf', 4, 2, '2021-01',
             'https://tkgc.ijournals.cn/tkgcen/article/pdf/20200424#page=2',
             '1f2acb4d22f9634d699876afd957b5b95a1435abd377bf756cef788cd9e68a8c'),
    'V040': ('nav.pdf', 12, 10, '2017-09-06',
             'https://epaper.navhindtimes.in/PageImages/pdf/NAVHINDTIMEPDFMERGER/Merged/06092017-md-ga-all.pdf#page=10',
             'c1775a3329f6de4f76cacaac2ab715a7c6875e7db46e7fe428312804d3cedda1'),
}


def read(name):
    return json.loads((ROOT / name).read_bytes())


def plain(html):
    return re.sub(r'\s+', '', unescape(re.sub(r'<[^>]*>', '', html)))


class MarineReports(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.data = read('handoff/R781/marine.json')
        cls.rows = {r['id']: r for r in cls.data}

    def test_web_questions_remain_on_originals(self):
        gaps = {x['id']: x for x in read('handoff/R780/remaining.json')}
        prior = {x['id']: x for x in read('handoff/R776/web.json') + read('handoff/R769/reports.json')}
        bank = read('content/subjects/geography.json')
        topics = {t['id']: t for t in bank['topics']}
        questions = {q['id']: q for q in bank['questions']}
        clauses = read('content/standards/geography.json')['moe-senior-geography-2025']
        self.assertEqual([r['id'] for r in self.data], list(PRINTS))
        for code, r in self.rows.items():
            with self.subTest(code=code):
                old, original = gaps[code], r['original']
                for key in ('topic', 'subject', 'edition', 'volume', 'reference', 'kind', 'status'):
                    self.assertEqual(r[key], old[key])
                self.assertEqual((r['kind'], r['status']), ('web', '网页未见分页'))
                self.assertIs(r['counts_as_original_page'], False)
                self.assertIsNone(original['printed'])
                self.assertIsNone(original['pdf'])
                self.assertEqual(original['url'], r['reference'])
                evidence, = old['sources']
                for k, v in evidence.items():
                    self.assertEqual(original[k], v)
                self.assertNotEqual(r['sha256'], original['sha256'])
                self.assertEqual(tuple(r[k] for k in ('file', 'printed', 'pdf', 'date', 'primary', 'sha256')),
                                 PRINTS[code])
                for key in ('title', 'tip', 'locator', 'reason', 'comparison'):
                    self.assertRegex(r[key], '[一-龥]')
                self.assertIn('？', r['tip'])
                for key in ('topic', 'grade', 'questions', 'section', 'standard', 'reference'):
                    self.assertEqual(r[key], prior[code][key])
                topic = topics[r['topic']]
                edition, = [e for e in topic['editions'] if e['reference'] == r['reference']
                            and e.get('diagnostic_questions') == r['questions']]
                self.assertEqual((edition['name'], edition['volume']), (r['edition'], r['volume']))
                self.assertEqual((r['grade'], topic['grade'], edition['grade']), (12, 12, 12))
                self.assertEqual([questions[q]['topic'] for q in r['questions']], [r['topic']] * 2)
                self.assertEqual(r['standard'], 'moe-senior-geography-2025')
                clause, = [c for c in clauses if c['section'] == r['section']]
                self.assertLessEqual(set(r['questions']), set(clause['questions']))

    def test_attribution_time_and_units(self):
        notice, gas, sea = self.data
        self.assertEqual(notice['original']['date'], '2025-05-04')
        self.assertEqual(notice['publication'], '澳門時報')
        self.assertEqual(notice['index']['url'], 'https://www.macautimes.mo/history.asp?year=2025&month=5&day=5')
        self.assertEqual(notice['report']['url'], 'https://www.macautimes.mo/news-cd.asp?id=76627')
        self.assertEqual([notice[k]['characters'] for k in ('original', 'report', 'shared_suffix')], [114, 127, 93])
        self.assertIn('国防部', notice['reason'])
        self.assertIsNone(gas['original']['date'])
        self.assertEqual((gas['publication'], gas['byline'], gas['doi']),
                         ('钻探工程', '本刊编辑部', '10.12143/j.ztgc.2021.01.002'))
        self.assertEqual((date(2020, 3, 18) - date(2020, 2, 17)).days, 30)
        self.assertEqual(round(Decimal('86.14') / 30, 2), Decimal('2.87'))
        for unit in ('30 天', '1 个月', '60 天指第一轮', '86.14 万立方米', '2.87 万立方米', '储量'):
            self.assertIn(unit, gas['reason'])
        self.assertEqual((sea['original']['date'], sea['original']['byline']), ('2017-09-26', '徐奎栋'))
        self.assertLess(sea['date'], sea['original']['date'])
        self.assertEqual((sea['publication'], sea['byline']), ('The Navhind Times', 'IANS'))
        for count in ('近 400 个', '170 多种', '22 个断面站位', '15 次下潜', '41 块岩石', '12 个沉积物站位'):
            self.assertIn(count, sea['reason'])
        self.assertEqual([r['original']['characters'] for r in self.data], [114, 873, 279])
        self.assertEqual([r['region_pt'] for r in (gas, sea)], [[59, 573, 300, 734], [463, 655, 582, 1013]])

    def local(self, item):
        file = item['file']
        self.assertEqual(Path(file).name, file)
        path = Path(LOCAL) / 'marine' / file
        raw = path.read_bytes()
        if file == 'macau0505.html':
            self.assertEqual(index_digest(raw), item['stable_sha256'])
            self.assertNotEqual(index_digest(raw.replace(b'76627', b'76628')), item['stable_sha256'])
        else:
            self.assertEqual((len(raw), sha256(raw).hexdigest()), (item['bytes'], item['sha256']), file)
        return raw

    def excerpt(self, item):
        lines = self.local(item).decode().splitlines()
        start, end = item['lines']
        return plain(''.join(lines[start - 1:end]))

    def check_digest(self, item, text):
        self.assertEqual((len(text), sha256(text.encode()).hexdigest()), (item['characters'], item['text_sha256']))

    @unittest.skipUnless(LOCAL, 'Set R781_EVIDENCE to check the archived web and print files.')
    def test_originals_and_report_files(self):
        notice, gas, sea = self.data
        for row in self.data:
            item = row['original']
            self.assertIn(item['title'], plain(self.local(item).decode()))
            text = self.excerpt(item)
            if row is gas:
                self.assertEqual(len(re.findall(r'(?:19|20)\d{2}年，', text)), 14)
                self.assertRegex(text, r'2020年，3月18日.*30天.*86\.14万立方米.*2\.87万立方米')
            elif row is sea:
                self.assertIn('作者：徐奎栋', text)
                text = text[text.index('卡罗琳海山地形'):text.index('海山上的珊瑚林')]
                for count in ('22个站位', '下潜15次', '近400个', '170多种', '41块岩石', '12个站位'):
                    self.assertIn(count, text)
            self.check_digest(item, text)
        for row in (gas, sea):
            self.assertTrue(self.local(row).startswith(b'%PDF-'))
        gif = self.local(notice)
        self.assertEqual(gif[:3], b'GIF')
        self.assertEqual(list(struct.unpack('<HH', gif[6:10])), notice['pixels'])
        self.assertEqual(notice['pixels'], [410, 620])
        self.assertIn('2025年5月5日', self.excerpt(notice['index']))
        archive = self.local(notice['index']).decode()
        panels = archive.split("class='kuan-pic'")[1:]
        image = re.search(r"src='([^']+)'", panels[3])[1]
        self.assertEqual(urljoin(notice['index']['url'], image), notice['primary'])
        article, = [href for href, name in re.findall(r"href='([^']+)'>([^<]+)</a>", panels[3])
                    if unescape(name) == notice['article']]
        self.assertEqual(urljoin(notice['index']['url'], article), notice['report']['url'])
        report = notice['report']
        raw = self.local(report).decode().splitlines()
        self.assertIn('國防部新聞發言人', plain(raw[report['lines'][1]]))
        original, published = self.excerpt(notice['original']), self.excerpt(report)
        self.check_digest(report, published)
        self.assertIn('據新華社北京', published)
        same = notice['shared_suffix']
        suffix = published[published.index('就日本'):].translate(str.maketrans(same['traditional'], same['simplified']))
        self.assertEqual(suffix, original[original.index('就日本'):])
        self.check_digest(same, suffix)

    @unittest.skipUnless(LOCAL, 'Set R781_EVIDENCE and install pypdfium2 to read both printed columns.')
    def test_pdf_printed_numbers_and_article_columns(self):
        try:
            import pypdfium2 as pdf
        except ImportError:
            self.skipTest('pypdfium2 is optional for PDF text extraction.')
        for row in self.data[1:]:
            with self.subTest(code=row['id']), pdf.PdfDocument(self.local(row)) as doc:
                self.assertEqual(len(doc), row['pdf_pages'])
                page = doc[row['pdf'] - 1]
                text = page.get_textpage()
                w, h = page.get_size()
                header = text.get_text_bounded(0, h - 90, w, h)
                self.assertRegex(header, rf"\b{row['printed']}\b")
                region = re.sub(r'\s+', '', text.get_text_bounded(*row['region_pt']).replace('\x02', ''))
                if row['id'] == 'V039':
                    self.assertIn('钻探工程2021年1月', plain(header))
                    title_page = plain(doc[0].get_textpage().get_text_bounded())
                    self.assertIn(row['article'] + row['byline'], title_page)
                    self.assertIn(row['doi'], title_page)
                    for term in ('2月17日', '3月18日', '1个月产气总量86.14万m3', '日均产气量2.87万m3', '第一轮60天'):
                        self.assertIn(term, region)
                    self.assertNotIn('30天', region)
                else:
                    self.assertIn('Wednesday September 6, 2017', header)
                    self.assertTrue(region.startswith(plain(row['article'])))
                    self.assertTrue(region.endswith('IANS'))
                    for term in ('Xinhua', 'ShenzhenonAugust7', 'XuKuidong', '15timestoCarolineSeamount',
                                 '400marinesamplesfrom170species'):
                        self.assertIn(term, region)
                    self.assertNotIn('stations', region)


if __name__ == '__main__':
    unittest.main()
