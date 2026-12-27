"""Check three R756 economic readings, including the original R740 IMF pair."""
from collections import Counter
import json
from pathlib import Path
import re
import unittest

from page_reference import has_page, page_numbers
from r761_placements import before_r788


ROOT = Path(__file__).resolve().parents[1]
STANDARD = 'moe-senior-politics-2025'
STANDARD_URL = ('https://whty-ypt-public-source-1256736654-cdn.huijiaoyun.com/'
                '999999/uploads/ue/2025/12/19/6945054a3b52b/1766131018_2429_51743.pdf')
STANDARD_SHA = '5c5f3aee70d449e1ea12d77a602a102583ba3c8cc6c994fb3294b42ab755b07a'
# Grade, edition index, printed page, PDF leaf, curriculum section and its printed page.
LESSONS = {
    'V078': (12, 3, 20, 20, '选修1 财经与生活 · 内容要求 3.3', 34),
    'V079': (10, 4, 38, 1, '必修2 经济与社会 · 内容要求 1.3', 15),
    'V081': (12, 3, 4, 4, '选修1 财经与生活 · 内容要求 1.1', 33),
}
DOCUMENTS = {
    'V078': ('https://www.ifrs.org/content/dam/ifrs/supporting-implementation/smes/2025-modules/module-7.pdf',
             'd8be4fabd302faf0a1f28164cfce72d4ac06c6a53ef16b448183b75f1d1093fd',
             [(None, 1), (None, 2), (None, 3)], 'IFRS for SMEs', '7.8(a)'),
    'V079': ('https://www.imf.org/external/pubs/ft/fandd/basics/pdf/helbling-externalities.pdf',
             'f06265b1e92d00f137c5c480e19682a3b183cec4fadf6f69e679a8ccbf6d7e6e',
             [(38, 1), (39, 2)], 'Thomas Helbling', '税收与补贴'),
    'V081': ('https://fraser.stlouisfed.org/files/docs/publications/pageone/frbsl-pageone-201303-money-inflation.pdf',
             '59b693df80be0c4438d8de9d665f44990762c387d609d774d4fef10461070d73',
             [(None, 1)], 'Scott A. Wolla', 'Barter'),
}


def read(path):
    return json.loads((ROOT / path).read_bytes())


class EconomicReadingsR756(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.old = {r['id']: r for r in read('handoff/R754/remaining.json')}
        cls.rows = {r['id']: r for r in read('handoff/R756/alternates.json') if r['id'] in LESSONS}
        cls.clauses = read('content/standards/politics.json')[STANDARD]
        bank = read('content/subjects/politics.json')
        cls.topics = {t['id']: t for t in bank['topics']}
        cls.questions = {q['id']: q for q in bank['questions']}
        cls.ids = Counter(q['id'] for q in bank['questions'])
        cls.uses = Counter(k for t in bank['topics'] for e in t['editions']
                           for k in e.get('diagnostic_questions', []))

    def pair(self, code):
        return [self.questions[k] for k in self.rows[code]['questions']]

    def answer(self, question, expected):
        self.assertEqual(question['options'].count(expected), 1)
        self.assertEqual(question['correct'], question['options'].index(expected))

    def test_original_websites_and_separate_printed_sources(self):
        for code, (grade, index, page, leaf, _, _) in LESSONS.items():
            with self.subTest(code=code):
                old, row = self.old[code], self.rows[code]
                topic = self.topics[old['topic']]
                self.assertEqual((row['subject'], row['topic'], row['title']),
                                 ('思想政治', topic['id'], topic['title']))
                self.assertEqual((row['grade'], row['end_grade'], row['topic_grade'], topic['grade']),
                                 (grade,) * 4)
                original = before_r788(topic)[1]
                self.assertEqual((original['name'], original['volume'], original['reference']),
                                 (old['edition'], old['volume'], old['reference']))
                self.assertFalse(has_page(original))
                self.assertFalse(original.get('diagnostic_questions'))
                self.assertNotEqual(original['volume'], row['volume'])
                self.assertEqual((row['index'], row['printed'], row['leaf'], row['format']),
                                 (index, page, leaf, 'PDF'))
                book = topic['editions'][index]
                for field in ('name', 'volume', 'grade', 'band', 'unit', 'chapter', 'location', 'reference', 'reader'):
                    self.assertEqual(book[field], row[field], field)
                self.assertEqual(book['diagnostic_questions'], row['questions'])
                self.assertTrue(has_page(book))
                self.assertEqual(page_numbers(book), (str(page), ''))
                url, digest, covers, credit, landmark = DOCUMENTS[code]
                self.assertEqual(book['reference'], f'{url}#page={leaf}')
                body, = row['sources']
                self.assertIn(landmark, body['locator'])
                self.assertIn(credit, row['cover'])
                sources = [body, *row['cover_sources']]
                self.assertEqual([(s['printed'], s['pdf']) for s in sources], [(page, leaf), *covers])
                for s in sources:
                    self.assertEqual((s['url'], s['sha256']), (f"{url}#page={s['pdf']}", digest))

    def test_curriculum_and_eligible_textbook_pairs(self):
        for code, (_, _, page, _, section, printed) in LESSONS.items():
            with self.subTest(code=code):
                row = self.rows[code]
                topic = row['topic']
                self.assertEqual((row['standard'], row['section'], row['standard_kind']),
                                 (STANDARD, section, 'page'))
                clause, = [c for c in self.clauses if c['section'] == section]
                self.assertFalse(clause.get('preparation_only'))
                self.assertIn(topic, clause['topics'])
                url = f'{STANDARD_URL}#page={printed + 3}'
                self.assertEqual((clause['printed_pages'], clause['reference']), ([printed], url))
                proof, = row['standard_sources']
                self.assertEqual((proof['printed'], proof['pdf'], proof['url'], proof['sha256']),
                                 (printed, printed + 3, url, STANDARD_SHA))
                prefix = 'r740-imf-p38' if code == 'V079' else f'r756-p{page}'
                self.assertIs(row['new'], code != 'V079')
                self.assertEqual(row['questions'], [f'{topic}.{prefix}-{k}' for k in ('basic', 'transfer')])
                for i, q in enumerate(self.pair(code)):
                    key = q['id']
                    self.assertEqual((self.ids[key], self.uses[key], clause['questions'].count(key)), (1, 1, 1))
                    self.assertEqual((q['topic'], q['type']), (topic, 'choice'))
                    self.assertIs(q['textbook_only'], True)
                    self.assertIs(q['transfer'], bool(i))
                    self.assertFalse(q.get('preview'))
                    self.assertEqual((len(q['options']), len(set(q['options']))), (3, 3))
                    self.assertTrue(all(x.strip() for x in [q['prompt'], q['hint'], q['feedback'], *q['options']]))

    def test_confirmed_amounts_and_actual_receipts(self):
        basic, transfer = self.pair('V078')
        self.assertIn('IAS 7', self.rows['V078']['reason'])
        income, received, paid = map(int, re.findall(r'(\d+)元', basic['prompt']))
        self.assertEqual((income, received, paid), (900, 600, 400))
        self.assertIn('余款下月收', basic['prompt'])
        self.answer(basic, f'{income-paid}元、{received-paid}元')
        self.assertIn(f'{income-received}元', basic['feedback'])
        result, collected, deferred = map(int, re.findall(r'(\d+)元', transfer['prompt']))
        self.assertIn(f'六月收到五月已确认的货款{collected}元', transfer['prompt'])
        self.assertIn(f'{deferred}元要到七月才收', transfer['prompt'])
        cash = result + collected - deferred
        self.assertEqual(cash, 350)
        self.answer(transfer, f'{cash}元')
        self.assertIn(f'{result}加{collected}再减{deferred}得{cash}元', transfer['feedback'])

    def test_imf_reuse_and_direction_of_external_effects(self):
        row = self.rows['V079']
        old, = [r for r in read('handoff/R740/pages.json') if r['topic'] == row['topic']]
        self.assertEqual(old['edition'], self.topics[row['topic']]['editions'][4])
        self.assertEqual(old['questions'], row['questions'])
        self.assertEqual(old['sha256'], row['sources'][0]['sha256'])
        basic, transfer = self.pair('V079')
        self.assertIn('邻店只好自费清扫', basic['prompt'])
        self.answer(basic, '把邻店原先承担的部分清扫代价纳入甲选择包装时的成本。')
        self.assertIn('免费学到新做法', transfer['prompt'])
        self.answer(transfer, '补助会增加作坊得到的回报，使它更愿意提供对别人也有益的成果。')

    def test_price_comparison_and_barter(self):
        basic, transfer = self.pair('V081')
        self.assertIn('延期清偿', self.rows['V081']['standard_note'])
        self.assertIn('8元现金交给店员', basic['prompt'])
        self.answer(basic, '先作计价单位，再作交换媒介')
        for term in ('用元估价', '交出画册', '交出两支笔', '没有付钱'):
            self.assertIn(term, transfer['prompt'])
        self.answer(transfer, '用元比较了价值，成交时直接以物换物')
        self.assertIn('没有在这笔交换中充当媒介', transfer['feedback'])


if __name__ == '__main__':
    unittest.main()
