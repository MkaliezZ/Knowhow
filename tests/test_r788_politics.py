"""Check R788 politics readings, the two numerical examples and the 2025 syllabus."""
from collections import Counter
import csv
from decimal import Decimal
from hashlib import sha256
import json
import os
from pathlib import Path
import re
import unittest


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R788'
STANDARD = 'moe-senior-politics-2025'
PDF = ('https://whty-ypt-public-source-1256736654-cdn.huijiaoyun.com/999999/uploads/ue/'
       '2025/12/19/6945054a3b52b/1766131018_2429_51743.pdf')
SHA = '5c5f3aee70d449e1ea12d77a602a102583ba3c8cc6c994fb3294b42ab755b07a'
EVIDENCE = os.environ.get('R788_EVIDENCE')

# Name both expected conclusions independently of the order in which choices appear.
ANSWERS = {
    'V062': ('甲重在避罚，乙表现出内在判断', '迟还会妨碍下一组使用'),
    'V063': ('器壁围出空腔', '有合适通孔的木套'),
    'V070': ('孔子生于鲁地及其家世', '生平栏引《孔子世家》篇首，观点栏引《为政》'),
    'V071': ('身份、学术取向与表达方式', '从《有度》的绳墨和赏罚语句说明统一尺度'),
    'V072': ('异说分列并标明引述语', '另查第十一章怎样用器壁和空处解释容纳作用'),
    'V074': ('12 月 18 日至 22 日的会议条目及其决策内容', '按事件日期和内容列出，另记网页发布日期'),
    'V075': ('前者明确采哪种商品的价格', '按给定的支出份额计入'),
    'V081': ('双方不必恰好都想要对方提供的服务', '统一表示价值，当场付款使服务交换完成'),
    'V086': ('朱熹据程子之意所作的补传', '逐件追问其中的道理'),
    'V088': ('感觉和反省', '把判断能否确定作为另一个问题检验'),
    'V089': ('还要看是否落实于行动', '第一张还需另找讨论心与理的原文'),
    'V100': ('还本付息的债权', '甲是债权凭据，乙是股权凭据'),
    'V101': ('及时变现且价格让步较小', '申请时间不能代替到账时间'),
    'V103': ('本年该项决算数比预算数多', '决算比预算高约 0.7%，比上年决算高约 5.7%'),
    'V106': ('不因提交者身份而更换尺度', '对相同结果执行同一评分规则'),
}
MODULES = (
    ('必修1 中国特色社会主义', 13, 16, {'2.3': ['V074']}),
    ('选修1 财经与生活', 33, 36, {
        '1.1': ['V081'], '2.1': ['V075'], '2.3': ['V103'], '3.1': ['V100'], '3.2': ['V101']}),
    ('选修3 历史上的哲学家', 35, 38, {
        '1.1': ['V063', 'V072'], '1.2': ['V062', 'V070'], '1.3': ['V071', 'V106'],
        '2.1': ['V086'], '2.2': ['V089'], '4.1': ['V088']}),
)


def load(path):
    return json.loads(path.read_bytes())


def selected(question):
    return question['options'][question['correct']]


class Politics(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        rows = load(HERE / 'anchors.json')
        cls.rows = {x['id']: x for x in rows if x['id'] in ANSWERS}
        content = load(ROOT / 'content/subjects/politics.json')
        cls.topics = {t['id']: t for t in content['topics']}
        cls.questions = [q for q in content['questions'] if '.r788-' in q['id']]
        cls.bank = {q['id']: q for q in cls.questions}

    def test_pairs_and_correct_choices(self):
        self.assertEqual(self.rows.keys(), ANSWERS.keys())
        self.assertEqual(len(self.questions), 30)
        self.assertEqual(self.bank.keys(), {qid for r in self.rows.values() for qid in r['questions']})
        self.assertEqual(Counter(q['correct'] for q in self.questions), {0: 10, 1: 10, 2: 10})
        self.assertEqual(len({q['prompt'].strip() for q in self.questions}), 30)
        for code, row in self.rows.items():
            with self.subTest(code=code):
                topic = self.topics[row['topic']]
                edition = topic['editions'][row['index']]
                grade = 10 if code in ('V074', 'V075') else 12
                self.assertEqual((topic['grade'], edition['grade'], row['grade']), (grade,) * 3)
                self.assertEqual(edition['diagnostic_questions'], row['questions'])
                for index, kind in enumerate(('basic', 'transfer')):
                    qid = f"{topic['id']}.r788-{code.lower()}-{kind}"
                    self.assertEqual(row['questions'][index], qid)
                    q = self.bank[qid]
                    self.assertEqual((q['type'], q['topic']), ('choice', topic['id']))
                    self.assertIs(q['textbook_only'], True)
                    self.assertIs(q['transfer'], bool(index))
                    self.assertTrue(all(q[f].strip() for f in ('prompt', 'hint', 'feedback')))
                    options = q['options']
                    self.assertEqual(len(options), 3)
                    self.assertEqual(len({x.strip() for x in options if x.strip()}), 3)
                    hits = [i for i, text in enumerate(options) if ANSWERS[code][index] in text]
                    self.assertEqual(hits, [q['correct']])

    def test_common_clauses_and_printed_pages(self):
        rules = load(ROOT / 'content/standards/politics.json')[STANDARD]
        touched = [r for r in rules if any('.r788-' in q for q in r['questions'])]
        self.assertEqual(len(touched), 12)
        actual = {r['section']: r for r in touched}
        expected_rows = []
        for module, printed, leaf, clauses in MODULES:
            for number, codes in clauses.items():
                section = f'{module} · 内容要求 {number}'
                rule = actual[section]
                self.assertEqual(rule['printed_pages'], [printed])
                self.assertEqual(rule['reference'], f'{PDF}#page={leaf}')
                self.assertCountEqual([q for q in rule['questions'] if '.r788-' in q],
                                      [q for code in codes for q in self.rows[code]['questions']])
                for code in codes:
                    row = self.rows[code]
                    self.assertIn(row['topic'], rule['topics'])
                    expected_rows.append([code, STANDARD, '题组', section, rule['reference'], *row['questions']])
        with (HERE / 'standards.csv').open(encoding='utf-8-sig', newline='') as stream:
            self.assertCountEqual([r for r in csv.reader(stream) if r[0] in ANSWERS], expected_rows)

    def test_fixed_basket_uses_expenditure_shares(self):
        q = self.bank[self.rows['V075']['questions'][1]]
        values = [Decimal(x) for x in re.findall(r'(\d+(?:\.\d+)?)%', q['prompt'])]
        self.assertEqual(values, [80, 20, 2, 8])
        a, b, rate_a, rate_b = values
        self.assertEqual(a + b, 100)
        contributions = [a * rate_a / 100, b * rate_b / 100]
        self.assertEqual(contributions, [Decimal('1.6')] * 2)
        self.assertIn(f'上涨 {sum(contributions)}%', selected(q))
        self.assertEqual(q['feedback'].count('1.6 个百分点'), 2)

    def test_education_expense_has_two_distinct_denominators(self):
        basic, transfer = (self.bank[q] for q in self.rows['V103']['questions'])
        values = [Decimal(x) for x in re.findall(r'\d+\.\d+', basic['prompt'])]
        self.assertEqual(values, list(map(Decimal, ('1649.36', '1660.71', '100.7'))))
        budget, actual, ratio = values
        self.assertEqual(round(100 * actual / budget, 1), ratio)
        self.assertIn(f'多 {actual - budget} 亿元', selected(basic))
        self.assertIn('本年预算数的 100.7%，为上年决算数的 105.7%', transfer['prompt'])
        ratios = [Decimal(x) for x in re.findall(r'(\d+\.\d+)%', transfer['prompt'])]
        self.assertEqual(ratios, [ratio, Decimal('105.7')])
        self.assertEqual(selected(transfer), f'决算比预算高约 {ratio - 100}%，比上年决算高约 {ratios[1] - 100}%')

    @unittest.skipUnless(EVIDENCE, 'Set R788_EVIDENCE for the 2025 politics standard')
    def test_local_syllabus(self):
        pdf = (Path(EVIDENCE) / 'main/politics.pdf').read_bytes()
        self.assertTrue(pdf.startswith(b'%PDF-'))
        self.assertEqual(sha256(pdf).hexdigest(), SHA)


if __name__ == '__main__':
    unittest.main()
