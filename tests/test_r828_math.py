"""Regression checks for the corrected questions, grade guidance, and R828 math additions."""
from collections import Counter, defaultdict
import csv
from decimal import Decimal
from graphlib import TopologicalSorter
from io import TextIOWrapper
from itertools import product
import json
from math import isqrt
from pathlib import Path
import re
import unittest
from zipfile import ZipFile


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R828'
BOXES = 'math.select-an-equal-group-plan-by-testing-two-limits-on-table-fact-candidates.q2'
POWERS = 'math.write-small-nonzero-numbers-in-normalized-scientific-notation.q4'
ORDINAL = 'math.ordinal-start-side-reference.q2'
ANGLE = 'math.bnu-eight-lower-shrink.r340-p12-transfer'
PRISM = 'math.identify-prism-parts-from-bases'
REVIEWED = {
    'math.reconstruct-an-original-unit-price-from-paid-total-and-batch-savings': '人民币与购物计算',
    'math.estimate-decimal-sum-or-difference-with-one-sided-tenths-bounds': '近似数与估算',
    'math.bnu-four-upper-area-law': '运算律与简算',
    'math.square-badge-axis': '轴对称',
    'math.smallest-square-tiles': '公因数与公倍数',
    'math.bnu-five-lower-cubic-chain': '体积与容积',
    'math.bnu-five-upper-floor-notch': '图形的分割与拼补',
    'math.compare-two-map-scales': '比例尺',
    'math.fractional-product-between': '分数乘除法',
    'math.bnu-seven-upper-f-rounding': '统计图的读法和选择',
    'math.distinguish-marginal-tier-pricing-from-all-unit-discounts': '一次函数与斜率',
    'math.compare-optimal-integer-price-changes-under-different-upward-and-downward-demand-rates': '二次函数的图像',
    'math.price-cut-product': '二次函数的图像',
}


def rows(archive, name):
    with TextIOWrapper(archive.open('核验/' + name + '.csv'), encoding='utf-8-sig') as file:
        yield from csv.DictReader(file, strict=True)


class MathRevision(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        bank = json.loads((ROOT / 'content/subjects/math.json').read_bytes())['questions']
        cls.questions = {a['id']: a for a in bank if a['id'] in {BOXES, POWERS, ORDINAL, ANGLE, PRISM + '.r664.basic'}}
        cls.prompts = {a['prompt'] for a in bank}
        cls.changes = json.loads((HERE / 'math.json').read_bytes())
        cls.links = json.loads((HERE / 'math-links.json').read_bytes())
        with ZipFile(HERE.parent / 'R827/Knowhow-R827.zip') as z:
            junior = [r for r in rows(z, '条目') if 1 <= int(r['主年级']) <= 9]
            cls.junior = {r['原编号'] for r in junior}
            cls.before = {r['原编号']: r for r in junior if r['学科'] == '数学'}
            cls.old_links = list(rows(z, '推荐关联'))
        catalog = json.loads((ROOT / 'content/concepts.json').read_bytes())
        cls.main = {e[0]: e for c in catalog['cards'] for e in c['examples'] if e[0] in cls.before}
        cls.extra = {k: e for k, e in catalog['linked'].items() if k in cls.before}
        cls.revised = {k: r['知识点'] for k, r in cls.before.items() if r['知识点']}
        cls.revised.update({k: '数学/' + v for k, v in cls.changes['moves'].items()})

    def test_uniform_box_count_is_unique(self):
        q = self.questions[BOXES]
        self.assertIn('每盒装得同样多', q['prompt'])
        toys, a, b, maximum = map(int, re.findall(r'\d+', q['prompt']))
        solutions = [(x, y) for x, y in product(range(maximum + 1), repeat=2)
                     if a*x + b*y == toys and x+y <= maximum]
        self.assertEqual({x+y for x, y in solutions}, {6, 7})
        self.assertEqual([x+y for x, y in solutions if not (x and y)], [q['value']])
        self.assertEqual((q['type'], q['tolerance']), ('number', 0))
        self.assertIn('18÷2＝9', q['feedback'])
        self.assertIn('18÷3＝6', q['feedback'])

    def test_scientific_notation_feedback_names_the_coefficient(self):
        q = self.questions[POWERS]
        terms = re.findall(r'(\d+(?:\.\d+)?)×10⁻([⁶⁷])', q['prompt'])
        values = [Decimal(a).scaleb(-int(p.translate(str.maketrans('⁶⁷', '67')))) for a, p in terms]
        self.assertEqual(values, [Decimal('8.1e-6')] * 2)
        self.assertEqual([1 <= Decimal(a) < 10 for a, _ in terms], [True, False])
        self.assertIn('81超界', q['options'][q['correct']].replace(' ', ''))
        self.assertNotIn('前者', q['feedback'])
        self.assertIn('8.1符合要求', q['feedback'])
        self.assertIn('81超过上限', q['feedback'])

    def test_number_only_and_exterior_angle_feedback(self):
        ordinal = self.questions[ORDINAL]
        self.assertIn('请填数字', ordinal['prompt'])
        self.assertEqual((ordinal['value'], ordinal['unit']), (6 + 1 - 2, ''))
        angle = self.questions[ANGLE]
        self.assertEqual(angle['value'], 360 - 272)
        self.assertIn('第四个外角', angle['feedback'])
        self.assertNotIn('余角', angle['feedback'])

    def test_prism_model_uses_the_same_colours_as_the_question(self):
        notes = json.loads((ROOT / 'content/practice/math-stage-notes.json').read_bytes())
        self.assertIn('红色和蓝色', self.questions[PRISM + '.r664.basic']['prompt'])
        self.assertIn('红色和蓝色', notes[PRISM])
        self.assertNotIn('同色', notes[PRISM])

    def test_reviewed_classifications(self):
        moves = self.changes['moves']
        self.assertEqual({k: moves[k] for k in REVIEWED}, REVIEWED)
        self.assertEqual(moves.keys(), self.changes['why'].keys())
        allowed = {r['知识点'] for r in self.before.values()} | {'数学/' + s for s in self.changes['rules']}
        for k in moves:
            self.assertNotEqual(self.before[k]['知识点'], self.revised[k], k)
            self.assertIn(self.revised[k], allowed)
            self.assertTrue(self.changes['why'][k].strip())
        self.assertFalse(set(moves) & {e[f] for e in self.old_links for f in ('依据起点', '依据终点')})

    def test_all_six_goal_only_examples_have_distinct_quizzes(self):
        quizzes = self.changes['practice']
        self.assertEqual(set(quizzes), {k for k, e in (self.main | self.extra).items() if not e[4]})
        self.assertEqual(len({p for p, _, _ in quizzes.values()}), 6)
        expected = {
            'math.bearing-scale-origin': f'南偏东25°，相距{4 * 5000 // 100}米。',
            'math.bnu-eight-lower-shrink': f'{180 - 112}°。',
            'math.overpass-lines-not-parallel': '不相交，也不平行。',
            'math.compute-two-point-distance-from-coordinate-differences': f'{isqrt(5**2 + 12**2)}个单位。',
            'math.rectangle-area-unit-squares-rows-columns': f'{7 * 9 * 2**2}平方厘米。',
            'math.bearing-from-reference-and-measured-distance': f'从营地向北偏西{90 - 35}°走600米。',
        }
        for key, (prompt, answer, feedback) in quizzes.items():
            self.assertNotIn(prompt, self.prompts)
            self.assertEqual(answer, expected[key])
            self.assertTrue(prompt.strip() and feedback.strip())

    def test_links_between_displayed_examples_cover_every_math_card(self):
        graph = defaultdict(set)
        pairs = set()
        count = Counter()
        self.assertEqual(len(self.links), 51)
        local = Counter()
        for edge in self.old_links:
            a, b = edge['起点'], edge['终点']
            if {edge['依据起点'], edge['依据终点']} <= self.junior:
                local.update((a, b))
            graph[a].add(b)
            pairs.add(frozenset((a, b)))
            count.update((a, b))
        slots = Counter((v, self.before[k]['主年级']) for k, v in self.revised.items())
        for left, right, note in self.links:
            a, b = self.revised[left], self.revised[right]
            self.assertTrue(note.strip() and a != b)
            self.assertNotIn(frozenset((a, b)), pairs)
            self.assertLessEqual(int(self.before[left]['主年级']), int(self.before[right]['主年级']))
            for k in (left, right):
                if k not in self.main:
                    self.assertEqual(slots[self.revised[k], self.before[k]['主年级']], 1)
            graph[a].add(b)
            pairs.add(frozenset((a, b)))
            count.update((a, b))
            local.update((a, b))
        list(TopologicalSorter(graph).static_order())
        self.assertEqual(len(set(self.revised.values())), 128)
        self.assertEqual(set(self.revised.values()) - local.keys(), set())
        for title in set(self.revised.values()):
            self.assertIn(count[title], range(1, 5), title)


if __name__ == '__main__':
    unittest.main()
