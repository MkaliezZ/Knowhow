"""R755: distinguish the original web readings, four paged alternatives and eight questions."""
from collections import Counter
from fractions import Fraction
import json
from pathlib import Path
import re
import unittest
from urllib.parse import unquote

from page_reference import has_page, page_numbers


ROOT = Path(__file__).resolve().parents[1]
# Subject file, grade, edition index, printed page, PDF leaf, landmark, original question prefix.
READINGS = {
    'V030': ('chemistry', 12, 7, 2, 2, 'Replicability', 'r739-web-chm395'),
    'V142': ('biology', 10, 5, 3, 3, 'Breast screening results', 'r294-nci'),
    'V046': ('geography', 12, 4, 4475, 5, '图4', 'r137-mee-winter-haze'),
    'V047': ('geography', 12, 3, 4480, 10, '图9下方', 'r137-mee-winter-haze'),
}
# The report's unnumbered title page must stay unnumbered. The NHS date is on its last page.
DOCUMENTS = {
    'chemistry': ('https://nap.nationalacademies.org/resource/25303/R%26R.pdf',
                  '831f01c4872cafd6743d49a64434618c961f6400d1744fda6a142558791f7c00',
                  [(None, 1)], '2019 年 5 月', 'Consensus Study Report Highlights'),
    'biology': ('https://phescreening.blog.gov.uk/wp-content/uploads/sites/152/2021/02/'
                'BSP01-plain-text-A4-PDF-Feb-2021.pdf',
                '03f6d7bb41670c67363e121aeca8a4cfb5c11228aec1a45b309998bf1577746a',
                [(1, 1), (7, 7)], '2021 年 2 月', 'Helping you decide · February 2021'),
    'geography': ('https://acp.copernicus.org/articles/21/4471/2021/acp-21-4471-2021.pdf',
                  '6fbf7a7f7f6d5ba3d7947fb52e6a1ea9bc90fff0b66f962309b6896ee075d4ec',
                  [(4471, 1)], '10.5194/acp-21-4471-2021', 'air pollution in Beijing'),
}
STANDARDS = {
    'chemistry': ('化学', '选修系列3 发展中的化学科学 · 系列学业要求3（第 61 页）', [(61, 64)],
                  'f731543b5cd3fe3dc95657d410ab92d91fe081b31045ee62693cdad8eebeef7f'),
    'biology': ('生物', '学业质量 · 水平2（第 51–52 页）', [(51, 54), (52, 55)],
                'f5924aedf3b776a8031f159c90893384a876891f261d8eb00a5b8b7840199cbf'),
    'geography': ('地理', '高中选修4 · 环境保护 · 4.8', [(22, 25)],
                  '1f3df5aca5c8d55e8528c6496ab76a7c8c8546424b80402c1f62d2ee88f8df9e'),
}


def read(path):
    return json.loads((ROOT / path).read_bytes())


class ReadingsR755(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.old = {r['id']: r for r in read('handoff/R754/remaining.json')}
        cls.rows = {r['id']: r for r in read('handoff/R755/alternates.json')}
        cls.topics, cls.questions, cls.clauses = {}, {}, {}
        cls.uses, cls.ids = Counter(), Counter()
        selected = {cls.old[code]['topic'] for code in READINGS}
        for subject in STANDARDS:
            bank = read(f'content/subjects/{subject}.json')
            cls.topics.update((t['id'], t) for t in bank['topics'] if t['id'] in selected)
            cls.questions.update((q['id'], q) for q in bank['questions'] if q['topic'] in selected)
            cls.ids.update(q['id'] for q in bank['questions'] if '.r755-' in q['id'])
            cls.uses.update(k for t in bank['topics'] for e in t['editions']
                            for k in e.get('diagnostic_questions', []) if '.r755-' in k)
            cls.clauses[subject] = read(f'content/standards/{subject}.json')[f'moe-senior-{subject}-2025']
            del bank

    def pair(self, code):
        return [self.questions[k] for k in self.rows[code]['questions']]

    def answer(self, question, expected):
        self.assertEqual(question['options'].count(expected), 1)
        self.assertEqual(question['correct'], question['options'].index(expected))

    def test_alternate_pages_and_original_web_pairs(self):
        for code, (subject, grade, index, page, leaf, mark, suffix) in READINGS.items():
            with self.subTest(code=code):
                row, old = self.rows[code], self.old[code]
                topic = self.topics[old['topic']]
                self.assertEqual((row['topic'], row['title'], row['topic_grade']),
                                 (topic['id'], topic['title'], topic['grade']))
                self.assertEqual((old['kind'], old['subject'], topic['subject'], row['subject']),
                                 ('web', *([STANDARDS[subject][0]] * 3)))
                self.assertEqual((row['index'], row['grade'], row['end_grade'], topic['grade'], row['band']),
                                 (index, grade, grade, grade, '高中'))
                previous = [f"{topic['id']}.{suffix}-{kind}" for kind in ('basic', 'transfer')]
                original, = [e for e in topic['editions'][:index] if e.get('diagnostic_questions') == previous]
                self.assertEqual((original['name'], original['volume'], original['reference']),
                                 (old['edition'], old['volume'], old['reference']))
                self.assertFalse(has_page(original))
                self.assertEqual([self.questions[k]['transfer'] for k in previous], [False, True])
                book = topic['editions'][index]
                for key in ('name', 'volume', 'grade', 'band', 'unit', 'chapter', 'location', 'reader', 'reference'):
                    self.assertEqual(row[key], book[key], key)
                self.assertEqual(book['diagnostic_questions'], row['questions'])
                self.assertTrue(has_page(book))
                self.assertEqual(page_numbers(book), (str(page), ''))
                self.assertIn(f'印刷第{page}页（PDF文件第{leaf}页）', row['location'])
                self.assertEqual((row['printed'], row['leaf'], row['format']), (page, leaf, 'PDF'))
                url, digest, covers, credit, title = DOCUMENTS[subject]
                self.assertEqual(row['reference'], f'{url}#page={leaf}')
                self.assertIn(title, row['volume'])
                self.assertIn(credit, row['cover'])
                body, = row['sources']
                self.assertIn(mark, body['locator'])
                sources = [body, *row['cover_sources']]
                self.assertEqual([(s['printed'], s['pdf']) for s in sources], [(page, leaf), *covers])
                for src in sources:
                    self.assertEqual((src['url'], src['sha256']), (f"{url}#page={src['pdf']}", digest))

    def test_clause_pages_and_question_registration(self):
        registry = read('content/curriculum.json')['sources']
        expected = []
        for code, (subject, _, _, page, *rest) in READINGS.items():
            with self.subTest(code=code):
                row = self.rows[code]
                topic = row['topic']
                name, section, pages, digest = STANDARDS[subject]
                standard = f'moe-senior-{subject}-2025'
                self.assertEqual((row['standard'], row['section'], row['standard_kind']),
                                 (standard, section, 'page'))
                self.assertEqual(self.topics[topic]['source'], standard)
                self.assertIn('2017年版2025年修订', registry[standard]['label'])
                self.assertEqual([(s['printed'], s['pdf']) for s in row['standard_sources']], pages)
                for proof in row['standard_sources']:
                    self.assertEqual(proof['sha256'], digest)
                    self.assertIn(f'普通高中{name}课程标准', unquote(proof['url']))
                    self.assertTrue(proof['url'].endswith(f".pdf#page={proof['pdf']}"))
                clause, = [c for c in self.clauses[subject] if c['section'] == section]
                self.assertFalse(clause.get('preparation_only'))
                self.assertIn(topic, clause['topics'])
                keys = [f'{topic}.r755-p{page}-{kind}' for kind in ('basic', 'transfer')]
                self.assertIs(row['new'], True)
                self.assertEqual(row['questions'], keys)
                expected.extend(keys)
                for i, q in enumerate(self.pair(code)):
                    self.assertEqual((q['topic'], q['type']), (topic, 'choice'))
                    self.assertIs(q['textbook_only'], True)
                    self.assertIs(q['transfer'], bool(i))
                    self.assertEqual(clause['questions'].count(q['id']), 1)
                    self.assertEqual(len(q['options']), 3)
                    self.assertEqual(len(set(q['options'])), 3)
                    self.assertTrue(all(s.strip() for s in [q['prompt'], q['hint'], q['feedback'], *q['options']]))
        self.assertEqual(self.ids, Counter(expected))
        self.assertEqual(self.uses, Counter(expected))

    def test_recalculation_and_independent_evidence(self):
        basic, transfer = self.pair('V030')
        self.assertIn('课堂另设', self.rows['V030']['reason'])
        self.assertIn('作者的原始质量表和计算程序', basic['prompt'])
        self.assertEqual(re.findall(r'[\d.]+克', basic['prompt']), ['12.0克', '12.0克'])
        self.answer(basic, '同一批记录的平均值能复算出来，还缺独立数据的检验')
        self.assertIn('只用了一批记录', basic['feedback'])
        for term in ('甲的熔点低于乙', '独立取得的新数据', '甲、乙熔点相同'):
            self.assertIn(term, transfer['prompt'])
        self.answer(transfer, '独立研究这次未得到相同结论，还要核对条件和测量差异才能解释分歧')
        self.assertIn('还不能确定原因', transfer['feedback'])

    def test_anonymous_counts_and_correct_denominators(self):
        basic, transfer = self.pair('V142')
        self.assertIn('公众读本不分年级', self.rows['V142']['standard_note'])
        self.assertIn('不推断个人情况', self.rows['V142']['reason'])
        total, clear, recalled, subgroup, confirmed = map(int, re.findall(r'(\d+)人', basic['prompt']))
        self.assertEqual((total, clear, recalled, subgroup, confirmed), (100, 96, 4, 4, 1))
        self.assertEqual(clear + recalled, total)
        self.assertIn(f'复查的{subgroup}人中有{confirmed}人', basic['prompt'])
        self.answer(basic, f'先分成{clear}人和{recalled}人，再从{subgroup}人中标出获确认的{confirmed}人')
        self.assertIn('虚构匿名表', transfer['prompt'])
        self.assertIn('复查者中获确认的比例', transfer['prompt'])
        counts = re.findall(r'[甲乙]表共(\d+)人，(\d+)人复查，其中(\d+)人获确认', transfer['prompt'])
        a, b = [tuple(map(int, values)) for values in counts]
        self.assertEqual((a, b), ((200, 20, 4), (100, 10, 3)))
        self.assertEqual(Fraction(a[1], a[0]), Fraction(b[1], b[0]))
        rates = [Fraction(100 * part, group) for _, group, part in (a, b)]
        self.assertGreater(rates[1], rates[0])
        self.answer(transfer, f'乙表更高，甲表为{rates[0]}%，乙表为{rates[1]}%')
        for (_, group, part), rate in zip((a, b), rates, strict=True):
            self.assertIn(f'{part}÷{group}＝{rate}%', transfer['feedback'])

    def test_emission_dates_are_not_monitoring_peaks(self):
        basic, transfer = self.pair('V046')
        self.assertIn('模拟2014年10月', basic['prompt'])
        self.assertIn('远邻地区10月22日、近邻地区23日和北京本地25日的排放', basic['prompt'])
        self.answer(basic, '较早的外地排放和较晚的本地排放可能影响北京同一次污染过程')
        self.assertIn('无法确定各地监测峰值', basic['feedback'])
        self.assertIn('另设课堂观测卡', self.rows['V046']['reason'])
        self.assertIn('25日傍晚', transfer['prompt'])
        self.answer(transfer, '补沿途各站此前几天至25日傍晚的逐时浓度，并把同时段的风向与风速对齐')
        self.assertIn('不能单独确定各来源的贡献', transfer['feedback'])

    def test_model_reductions_with_and_without_fixed_power(self):
        basic, transfer = self.pair('V047')
        self.assertIn('2014年10月24日', self.rows['V047']['reason'])
        self.assertIn('原登记为 2020 年', self.rows['V047']['cover'])
        self.assertIn('交通排放都从原水平减少60%', basic['prompt'])
        self.assertIn('电力排放已减少20%', basic['prompt'])
        pairs = re.findall(r'从(\d+)降至(\d+)', basic['prompt'])
        (base, traffic), (power, both) = [tuple(map(int, values)) for values in pairs]
        self.assertEqual((base, traffic, power, both), (343, 323, 327, 300))
        self.answer(basic, f'两组中的交通减排分别对应浓度下降{base-traffic}和{power-both}微克/立方米')
        self.assertIn('同时改变了交通和电力条件', basic['feedback'])
        for term in ('模型', f'基准情景为{base}', f'交通和电力排放分别减少60%和20%时为{both}',
                     f'{base-both}微克/立方米'):
            self.assertIn(term, transfer['prompt'])
        self.answer(transfer, '写成两部门共同减排情景与基准情景的模拟差值，另查执行记录和可比气象条件下的实测数据')
        self.assertIn('两个部门的排放条件都变了', transfer['feedback'])


if __name__ == '__main__':
    unittest.main()
