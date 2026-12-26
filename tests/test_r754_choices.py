"""Verify the R754 teacher demonstration against every subset, tree edge and marked answer."""
from itertools import product
import json
from pathlib import Path
import re
from runpy import run_path
import unittest
from xml.etree import ElementTree as ET


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R754'


class TeacherChoices(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.page = run_path(str(HERE / 'choices.py'))['render']().decode('utf-8')
        cls.data = json.loads(re.search(r'<script id="data" type="application/json">(.*?)</script>',
                                        cls.page, re.S).group(1))
        with (ROOT / 'content/subjects/information-technology-senior.json').open(encoding='utf-8') as f:
            bank = json.load(f)
        cls.questions = {q['id']: q for q in bank['questions']}
        cls.rows = {r['id']: r for r in json.loads((HERE / 'alternates.json').read_bytes())}

    def answers(self, code, page):
        row = self.rows[code]
        self.assertEqual((row['topic_grade'], row['grade'], row['printed'], row['leaf']), (12, 11, page, page+7))
        self.assertIn(f'印刷第{page}页', self.page)
        self.assertEqual(row['questions'], [f"{row['topic']}.r754-p{page}-{k}" for k in ('basic', 'transfer')])
        pair = [self.questions[q] for q in row['questions']]
        self.assertEqual([q['transfer'] for q in pair], [False, True])
        self.assertTrue(all(q['textbook_only'] for q in pair))
        return [q['options'][q['correct']] for q in pair]

    def test_all_subsets_and_counterexamples(self):
        names, weights, values = '甲乙丙丁戊', (3, 2, 4, 7, 6), (9, 8, 7, 16, 15)
        options = re.findall(r'value="([甲乙丙丁戊])"><b>.<\/b><span>(\d+) 千克</span><span>(\d+) ', self.page)
        self.assertEqual([(n, int(w), int(v)) for n, w, v in options], list(zip(names, weights, values)))
        actual = self.data['subsets']
        self.assertEqual(len(actual), 32)
        packs = {}
        for bits in product((0, 1), repeat=5):
            label = ''.join(n for n, chosen in zip(names, bits) if chosen)
            packs[label] = [sum(x*y for x, y in zip(bits, column)) for column in (weights, values)]
        self.assertEqual({name: [w, v] for name, w, v in actual}, packs)
        self.assertEqual(set(self.data['limits']), {'8', '10'})
        for limit, light, high in [(10, '乙甲丙', '丁甲'), (8, '乙甲', '丁')]:
            case = self.data['limits'][str(limit)]
            valid = {key: v for key, v in packs.items() if v[0] <= limit}
            self.assertEqual(case['count'], len(valid))
            peak = max(v[1] for v in valid.values())
            self.assertEqual(case['winners'], [[k, w, v] for k, (w, v) in valid.items() if v == peak])
            for order, rule in zip((light, high), case['rules'], strict=True):
                self.assertEqual(rule, [order, *valid[''.join(n for n in names if n in order)]])
                self.assertIn('→'.join(order), self.page)
        self.assertEqual(self.answers('V021', 89),
                         ['不能，装乙、甲、丙共24元，改装甲、丁可得25元', '乙和戊，共8千克、23分'])

    def test_tree_orders_and_branches(self):
        orders = [['KACDBE', 'CADKEB', 'CDAEBK'], ['KBEACD', 'EBKCAD', 'EBCDAK'],
                  ['TMPQNR', 'PMQTRN', 'PQMRNT'], ['TNRMPQ', 'RNTPMQ', 'RNPQMT']]
        self.assertEqual(self.data['orders'], orders)
        self.assertEqual(self.answers('V026', 88), [' '.join(orders[0][0]), ' '.join(orders[3][2])])
        charts = re.findall(r'<svg .*?</svg>', self.page, re.S)
        self.assertEqual(len(charts), 4)
        for svg, (pre, middle, post) in zip(charts, orders, strict=True):
            chart = ET.fromstring(svg)
            coords = {}
            for node in chart.findall('g'):
                self.assertEqual(node.get('data-node'), node.findtext('text'))
                x, y = map(int, re.fullmatch(r'translate\((\d+) (\d+)\)', node.get('transform')).groups())
                self.assertTrue(19 <= x <= 290 and 19 <= y <= 166)
                coords[x, y] = node.get('data-node')
            self.assertEqual(len(coords), 6)
            edges = set()
            for line in chart.findall('line'):
                x, y, u, v = [int(line.get(k)) for k in ('x1', 'y1', 'x2', 'y2')]
                self.assertLess(y, v)
                edges.add((coords[x, y], coords[u, v], x < u))
            # Recover each child from the independent pre-order and in-order strings.
            def links(p, m):
                if not p:
                    return set()
                cut = m.index(p[0])
                a, b = p[1:cut+1], p[cut+1:]
                return ({(p[0], sub[0], right) for sub, right in ((a, False), (b, True)) if sub}
                        | links(a, m[:cut]) | links(b, m[cut+1:]))
            self.assertEqual(edges, links(pre, middle))
            for word in (pre, middle, post):
                self.assertIn('<td>' + ' '.join(word) + '</td>', self.page)

    def test_teacher_page_has_no_external_dependencies(self):
        for s in ('href="index.html"', '教师页', '高三', '图4-12', '图4-11', '参考答案',
                  'window.print()', '@media print', 'size:A4', 'id="step"', 'id="capacity"'):
            self.assertIn(s, self.page)
        self.assertNotRegex(self.page, r'<(?:script|img|iframe|link)\b[^>]*\b(?:src|href)=|\bfetch\(')


if __name__ == '__main__':
    unittest.main()
