"""Check three newspaper readings. Set R756_EVIDENCE to recheck archived originals with pypdfium2."""
import csv
from decimal import Decimal
from hashlib import sha256
from html import unescape
import json
import os
from pathlib import Path
import re
import unittest

from page_reference import has_page


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R756'
ORIGINALS = {
    'V039': 'eaeb772eb68289fba6ead76ad89dec4a4ced9de75be81d1b836d088f35ed2164',
    'V065': None,  # The access challenge is not the requested document.
    'V074': 'a31917baacaf91da92da4cdd348dee3f3822a8cc07260156a8b201a93e1a4f94',
}
ENTRY_SHA = '9849450a1cd7564fc07c0fde9c9ec111d4cf2b570f0df8cf3f4f728213e6af1c'
# The June 28 and 29 PDFs each contain just one newspaper page.
PAPERS = {
    'V065': [
        (28, 11, '47e5a64025d238b334e941ce49e60dda7d92ee7d4fbdd8e8accfd82d9474fe99'),
        (28, 10, '4031e967a38ca4b982727918f5031e4328d9dd484c287b3b07a98c40ba73c74e'),
        (28, 1, 'fe0d1a6268e8a5a686ca813e47649ca9e9ede233f1f1fe9f12c7203cebc3f88b')],
    'V074': [
        (29, 4, 'b7f956c8f20d5458ec4e2144c4ad8a2887180ff2717ee5118cfd55fc8cf51bb4'),
        (29, 1, '5ee1c08cf5c0145d20550cca8a6da16985b076461948d66d24c9709ef34d2be7')],
}
GMW = [
    ('gm39.jpg', 'images/2020-03/27/10/gmrb2020032710_b.jpg',
     '5f7ab80b4f28cdf3ff1aba082010b112fa554427044d28ff423bfec1951c5c02'),
    ('news39g.html', 'html/2020-03/27/nw.D110000gmrb_20200327_2-10.htm',
     '6543375ed8eab4d109eca1d1e2254022e16f5b55028c2126cc4683b4fb37bef7'),
    ('gm39p.html', 'html/2020-03/27/nbs.D110000gmrb_10.htm',
     '5abcf770ec308e7018e80e9f4e0d192c001bb43f199bf9d0e5639a36e23fc9b8'),
]
STANDARDS = {
    'V039': ('geography', 12, '高中选修2 · 海洋地理 · 2.5', 19),
    'V065': ('politics', 10, '必修1 中国特色社会主义 · 内容要求 2.1', 12),
    'V074': ('politics', 10, '必修1 中国特色社会主义 · 内容要求 2.3', 13),
}


def read(path):
    return json.loads(path.read_bytes())


def extract_entry(text, entry):
    """The year is a heading. Preserve the full-width dash and every punctuation mark."""
    text = ''.join(text.split())
    start = text.index(entry['start_literal'], text.index('1978年'))
    return text[start:text.index(entry['stop_literal'], start)]


class R756Newspapers(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.audit = {r['id']: r for r in read(HERE / 'newspapers.json')}
        cls.rows = {r['id']: r for r in read(HERE / 'alternates.json') if r['id'] in ORIGINALS}
        cls.old = {r['id']: r for r in read(HERE.parent / 'R754/remaining.json')}
        with (HERE / 'source-check.csv').open(encoding='utf-8-sig', newline='') as src:
            cls.csv = {r['组号']: r for r in csv.DictReader(src)}
        cls.questions, cls.topics, cls.standards = {}, {}, {}
        for stem in ('geography', 'politics'):
            bank = read(ROOT / f'content/subjects/{stem}.json')
            ids = {cls.old[k]['topic'] for k, (subject, *_) in STANDARDS.items() if subject == stem}
            cls.questions.update((q['id'], q) for q in bank['questions'] if q['topic'] in ids)
            cls.topics.update((t['id'], t) for t in bank['topics'] if t['id'] in ids)
            cls.standards.update(read(ROOT / f'content/standards/{stem}.json'))
            del bank

    def pair(self, code):
        return [self.questions[k] for k in self.rows[code]['questions']]

    def answer(self, q, text):
        self.assertEqual(q['options'].count(text), 1)
        self.assertEqual(q['correct'], q['options'].index(text))

    def test_web_and_print_registrations_remain_distinct(self):
        self.assertEqual(self.audit.keys(), ORIGINALS.keys())
        for code, digest in ORIGINALS.items():
            with self.subTest(code=code):
                web, row, old, csv_row = self.audit[code], self.rows[code], self.old[code], self.csv[code]
                self.assertEqual((web['reference'], web['sha256']), (old['reference'], digest))
                self.assertIsNone(web['printed'])
                self.assertIs(web['counts_as_original_page'], False)
                self.assertEqual(csv_row['原登记链接'], old['reference'])
                self.assertEqual(csv_row['原链接文件SHA-256'], digest or '')
                self.assertIn(web['decision'], csv_row['原件核查结果'])
                self.assertEqual((csv_row['另册原页'], csv_row['另册印刷页']), (row['reference'], str(row['printed'])))
                topic = self.topics[old['topic']]
                self.assertEqual((row['topic'], row['title']), (topic['id'], topic['title']))
                prior = [b for b in topic['editions'][:row['index']] if b.get('reference') == old['reference']]
                self.assertTrue(prior)
                for edition in prior:
                    self.assertEqual((edition['name'], edition['volume']), (old['edition'], old['volume']))
                    self.assertFalse(has_page(edition))
                edition = topic['editions'][row['index']]
                self.assertTrue(has_page(edition))
                for k in ('grade', 'chapter', 'location', 'name', 'volume', 'reference', 'reader'):
                    self.assertEqual(edition[k], row[k], k)
                self.assertEqual(row['reference'], row['sources'][0]['url'])
                self.assertEqual(row['questions'], edition['diagnostic_questions'])
        self.assertEqual(self.old['V065']['kind'], 'index')
        self.assertIn('未取得正文', self.audit['V065']['decision'])
        self.assertNotIn('entry', self.audit['V065'])

    def test_both_questions_match_the_registered_standard(self):
        for code, (stem, grade, section, page) in STANDARDS.items():
            with self.subTest(code=code):
                row = self.rows[code]
                source = f'moe-senior-{stem}-2025'
                topic = self.topics[row['topic']]
                self.assertEqual((topic['source'], row['standard'], row['section']), (source, source, section))
                self.assertEqual((topic['grade'], row['topic_grade'], row['grade']), (grade, grade, grade))
                proof, = row['standard_sources']
                digest = ('1f3df5aca5c8d55e8528c6496ab76a7c8c8546424b80402c1f62d2ee88f8df9e' if stem == 'geography'
                          else '5c5f3aee70d449e1ea12d77a602a102583ba3c8cc6c994fb3294b42ab755b07a')
                self.assertEqual((proof['printed'], proof['pdf'], proof['sha256']), (page, page+3, digest))
                self.assertTrue(proof['url'].endswith(f'.pdf#page={page+3}'))
                clause, = [c for c in self.standards[source] if c['section'] == section]
                self.assertIn(row['topic'], clause['topics'])
                self.assertFalse(clause.get('preparation_only'))
                self.assertEqual(row['questions'], [f"{topic['id']}.r756-p{row['printed']}-{kind}"
                                                     for kind in ('basic', 'transfer')])
                for n, q in enumerate(self.pair(code)):
                    self.assertEqual(clause['questions'].count(q['id']), 1)
                    self.assertEqual((q['topic'], q['type']), (row['topic'], 'choice'))
                    self.assertIs(q['transfer'], bool(n))
                    self.assertIs(q['textbook_only'], True)
                    self.assertEqual(len(q['options']), len(set(q['options'])))

    def test_guangming_page_and_rounding(self):
        row = self.rows['V039']
        self.assertEqual((row['volume'], row['format'], row['printed'], row['leaf']),
                         ('2020年3月27日 · 教科文新闻', '版面图', 10, 10))
        for src, (_, path, digest) in zip(row['sources'], GMW, strict=True):
            self.assertEqual((src['url'], src['sha256']), ('https://epaper.gmw.cn/gmrb/'+path, digest))
            self.assertEqual((src['printed'], src['pdf']), (10, None))
        self.assertEqual(row['sources'][0]['image'], 10)
        self.assertEqual(row['reader'], row['sources'][1]['url'])
        basic, transfer = self.pair('V039')
        days, total, daily = map(Decimal, re.search(r'按(\d+)天统计，共产气约([\d.]+)万立方米，日均约([\d.]+)万立方米',
                                                   basic['prompt']).groups())
        self.assertEqual((days, total, daily), (30, Decimal('86.14'), Decimal('2.87')))
        self.assertEqual((total/days).quantize(Decimal('0.01')), daily)
        self.assertIn(f'{daily}乘{days}得到{days*daily}', basic['prompt'])
        self.assertIn(f'{total-days*daily}万立方米', basic['feedback'])
        self.answer(basic, '日均量只保留两位小数，乘回天数会放大舍入差')
        self.assertIn('每年', transfer['prompt'])
        self.answer(transfer, '比较更长时期各阶段的实际产量、可作业时间与环境监测记录')

    def test_daily_editions_and_geographic_scope(self):
        for code, pages in PAPERS.items():
            row = self.rows[code]
            day, printed, _ = pages[0]
            self.assertEqual((row['name'], row['printed'], row['leaf'], row['format']),
                             ('人民日报海外版（专题阅读）', printed, 1, 'PDF'))
            self.assertIn(f'2021年6月{day}日', row['volume'])
            self.assertIn('课堂概括', row['cover'])
            self.assertIn('课堂概括', self.csv[code]['原件核查结果'])
            for src, (issue, number, digest) in zip(row['sources'], pages, strict=True):
                url = (f'https://paper.people.com.cn/rmrbhwb/images/2021-06/{issue}/{number:02d}/'
                       f'rmrbhwb202106{issue}{number:02d}.pdf#page=1')
                self.assertEqual((src['url'], src['printed'], src['pdf'], src['sha256']), (url, number, 1, digest))
        self.assertIn('1949年年题', self.rows['V065']['sources'][1]['locator'])
        basic, transfer = self.pair('V065')
        self.assertIn('1949年10月中央人民政府成立', basic['prompt'])
        self.assertIn('1956年', basic['prompt'])
        self.answer(basic, '国家政权何时建立、生产资料所有制何时发生重要转变')
        self.assertIn('1月北京', transfer['prompt'])
        self.answer(transfer, '把照片标为1月北京的活动，旁列年底全国基本完成改造的资料')

    def test_one_matching_entry_including_punctuation(self):
        entry = self.audit['V074']['entry']
        self.assertEqual((entry['start_literal'], entry['stop_literal']), ('12月18日－22日', '12月23日'))
        self.assertEqual((entry['characters'], entry['sha256']), (273, ENTRY_SHA))
        self.assertIn('保留日期和标点', entry['normalization'])
        self.assertIn('全文范围不同', self.audit['V074']['decision'])
        self.assertIn('1959年', self.rows['V074']['cover'])
        self.assertIn('1978年1月至2012年9月', self.rows['V074']['cover'])
        basic, transfer = self.pair('V074')
        self.assertIn('1978年12月', basic['prompt'])
        self.assertIn('上海一座钢铁厂动工', basic['prompt'])
        self.answer(basic, '选甲，会议决策直接说明了工作中心和政策的变化')
        self.answer(transfer, '把改造基本完成放在1956年，把改革开放决策放在1978年')
        # Normal CI uses the reviewed hashes. The optional local replay never downloads source documents.
        if os.environ.get('R756_EVIDENCE'):
            self.check_local(Path(os.environ['R756_EVIDENCE']), entry)

    def check_local(self, folder, entry):
        import pypdfium2 as pdf
        files = {k: v for k, v in ORIGINALS.items() if v}
        files.update({name: digest for name, _, digest in GMW})
        for pages in PAPERS.values():
            files.update({f'p{d}{p:02d}.pdf': digest for d, p, digest in pages})
        for name, digest in files.items():
            self.assertEqual(sha256((folder / name).read_bytes()).hexdigest(), digest, name)
        web = unescape(re.sub(r'<[^>]+>', '', (folder / 'V074').read_text(encoding='utf-8')))
        with pdf.PdfDocument(folder / 'p2904.pdf') as paper:
            page = paper[0]
            article = page.get_textpage().get_text_range()
        a, b = extract_entry(web, entry), extract_entry(article, entry)
        self.assertTrue(a == b, 'The online and printed excerpts differ')
        self.assertEqual((len(a), sha256(a.encode('utf-8')).hexdigest()), (273, ENTRY_SHA))


if __name__ == '__main__':
    unittest.main()
