"""Independently solve the six R754 IT questions and check their alternate books."""
from collections import Counter
from itertools import combinations
import json
from pathlib import Path
import re
import unittest

from check_r772_sessions import before_r772, catalog as r772_catalog
from page_reference import has_page, page_numbers


ROOT = Path(__file__).resolve().parents[1]
STANDARD = 'moe-senior-information-technology-2025'
STANDARD_SHA = 'bcbc9c5d7e07b1941c52fd8280ea194fbf4d923700c2ddcd36906ebd9c453d73'
PUBLISHER = '沪科教版普通高中信息技术'
TOPICS = {
    'V021': 'it.senior-check-a-greedy-choice-against-an-optimum',
    'V026': 'it.senior-trace-binary-tree-visits',
    'V028': 'it.senior-evaluate-a-mobile-workflow-at-the-place-of-use',
}
# Printed page and platform leaf were checked separately against the three scans.
PAGES = {
    'V021': (3, 89, 96, '单元挑战 使用二叉树解简单背包问题', '图4-12',
             '82e9ff206f81018cf38a47f6dd3ff88f779f322c6c651c04e7d348bc500d8d58'),
    'V026': (5, 88, 95, '项目七 探究计算机中算术表达式的计算', '图4-11',
             'e98e227f6a9e9333afc1355506a513617e1a67739fce35daabb1e41946bf3b79'),
    'V028': (4, 37, 44, '项目三 分析电子点餐信息系统', '图2-5',
             '43a889bad30cf929907a956ee5d198324b44920411454aa65e0a459f58bdac36'),
}


def read(path):
    return json.loads((ROOT / path).read_bytes())


def visit(node, order):
    """Insert the root before, between or after the two child traversals."""
    if isinstance(node, str):
        return node
    root, left, right = node
    parts = [visit(left, order), visit(right, order)]
    parts.insert(order, root)
    return ''.join(parts)


class InformationTechnologyR754(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.bank = read('content/subjects/information-technology-senior.json')
        cls.clauses = read('content/standards/information-technology-senior.json')[STANDARD]
        cls.rows = {row['id']: row for row in read('handoff/R754/alternates.json')}
        cls.by_id = {q['id']: q for q in cls.bank['questions']}

    def pair(self, code):
        return [self.by_id[key] for key in self.rows[code]['questions']]

    def answer(self, q, result):
        self.assertEqual(q['options'].count(result), 1)
        self.assertEqual(q['correct'], q['options'].index(result))

    def test_documented_modules_and_publishers(self):
        text = (ROOT / 'content/textbooks/information-technology-senior.md').read_text(encoding='utf-8')

        def table(header):
            block = text.split(header, 1)[1].split('\n\n', 1)[0]
            pairs = [line.strip('|').split('|') for line in block.splitlines()[2:]]
            return {row[0].strip(): tuple(map(int, row[1:])) for row in pairs}

        modules = table('| 模块 | 知识点 | 已有教材定位 | 正文定位 | 目录定位 |')
        publishers = table('| 教材版本或补充读本 | 定位数 |')
        books, counts = Counter(), {}
        projects = {row['topic']: code for code, row in r772_catalog().items()}
        for topic in self.bank['topics']:
            rows = topic['editions']
            # R772 added exercises to the catalogue, without supplying textbook pages.
            if topic['id'] in projects:
                first = before_r772(projects[topic['id']], topic['id'], rows[0])
                rows = [first, *rows[1:]]
            books.update(row['name'] for row in rows)
            # The verified p. 58 activity also mentions the contents page.
            catalog = sum('目录' in r['location'] and not r.get('diagnostic_questions') for r in rows)
            tally = counts.setdefault(topic['unit'], [0, 0, 0, 0])
            for i, value in enumerate([1, bool(rows), len(rows) - catalog, catalog]):
                tally[i] += value
        counts['合计'] = [sum(column) for column in zip(*counts.values(), strict=True)]
        self.assertEqual(modules, {k: tuple(v) for k, v in counts.items()})
        self.assertEqual(publishers, {k: (v,) for k, v in books.items()})

    def test_original_catalogs_and_alternate_pages(self):
        self.assertCountEqual([r['id'] for r in read('handoff/R754/alternates.json')
                               if r['subject'] == '信息科技'], TOPICS.keys())
        old, current = (read(f'handoff/{release}/remaining.json') for release in ('R751', 'R754'))
        for code, topic in TOPICS.items():
            with self.subTest(code=code):
                row = self.rows[code]
                item, = [t for t in self.bank['topics'] if t['id'] == topic]
                self.assertEqual((item['subject'], item['grade'], item['band'], item['source']),
                                 ('信息科技', 12, '高中', STANDARD))
                self.assertEqual((row['topic'], row['title'], row['topic_grade']), (topic, item['title'], 12))
                self.assertEqual((row['subject'], row['band'], row['name']), ('信息科技', '高中', PUBLISHER))
                mobile = code == 'V028'
                original = '选修2 移动应用设计' if mobile else '选修1 算法初步'
                catalog, = [r for r in current if r['id'] == code]
                self.assertEqual([r for r in old if r['id'] == code], [catalog])
                self.assertEqual((catalog['topic'], catalog['edition'], catalog['volume'], catalog['kind']),
                                 (topic, PUBLISHER, original, 'index'))
                first = before_r772(code, topic, item['editions'][0])
                self.assertEqual((first['name'], first['volume'], first['reference'], first['grade']),
                                 (PUBLISHER, original, catalog['reference'], 12))
                self.assertFalse(has_page(first))
                self.assertFalse(first.get('diagnostic_questions'))

                grade, volume, unit, isbn, asset = (
                    (10, '必修2 信息系统与社会', '第二单元 信息系统的硬件和软件',
                     '978-7-5428-7731-4', '8a1f197c-c148-4d49-a12c-75d2777171ad') if mobile else
                    (11, '选择性必修1 数据与数据结构', '第四单元 二叉树',
                     '978-7-5428-7732-1', 'a9b4af5a-f005-479b-a5b2-ab2524954488'))
                index, page, leaf, chapter, figure, digest = PAGES[code]
                self.assertEqual((row['grade'], row['end_grade'], row['volume'], row['unit']),
                                 (grade, grade, volume, unit))
                self.assertEqual((row['index'], row['printed'], row['leaf'], row['format']),
                                 (index, page, leaf, '平台原图'))
                book = item['editions'][index]
                for key in ('name', 'volume', 'unit', 'band', 'grade', 'chapter', 'location', 'reader', 'reference'):
                    self.assertEqual(book[key], row[key], key)
                self.assertTrue(has_page(book))
                self.assertEqual(page_numbers(book), (str(page), str(leaf)))
                self.assertIn(f'{chapter} · 印刷第{page}页', row['chapter'])
                self.assertIn(f'国家中小学智慧教育平台图{leaf}', row['location'])
                self.assertIn('contentId=' + asset, row['reader'])
                proof, = row['sources']
                self.assertEqual((proof['url'], proof['printed'], proof['image'], proof['pdf'], proof['sha256']),
                                 (book['reference'], page, leaf, None, digest))
                self.assertIn(figure, proof['locator'])
                self.assertIn(figure, row['reason'])
                self.assertIn(isbn, row['cover'])
                self.assertIn(isbn, row['cover_sources'][0]['locator'])
                self.assertIn(chapter, row['cover_sources'][-1]['locator'])
                for src in [proof, *row['cover_sources']]:
                    self.assertIn(f'/{asset}.t/', src['url'])
                    self.assertTrue(src['url'].endswith(f"/transcode/image/{src['image']}.jpg"))
                    self.assertRegex(src['sha256'], r'^[0-9a-f]{64}$')

    def test_original_and_textbook_only_pairs_share_the_reviewed_clause(self):
        bank = self.bank
        ids = Counter(q['id'] for q in bank['questions'])
        uses = Counter(k for t in bank['topics'] for b in t['editions'] for k in b.get('diagnostic_questions', []))
        for code, topic in TOPICS.items():
            with self.subTest(code=code):
                row = self.rows[code]
                index, page = PAGES[code][:2]
                original = [f'{topic}.q{n}' for n in (1, 2)]
                pair = [f'{topic}.r754-p{page}-{s}' for s in ('basic', 'transfer')]
                self.assertIs(row['new'], True)
                self.assertEqual(row['questions'], pair)
                item, = [t for t in bank['topics'] if t['id'] == topic]
                self.assertEqual(item['editions'][index]['diagnostic_questions'], pair)
                self.assertEqual([uses[k] for k in pair], [1, 1])
                self.assertCountEqual([k for k in ids if k.startswith(topic + '.r754-')], pair)
                module = '2 移动应用设计' if code == 'V028' else '1 算法初步'
                clause_no = {'V021': '1.5', 'V026': '1.4', 'V028': '2.1'}[code]
                printed, pdf = (34, 37) if code == 'V028' else (33, 36)
                section = f'选修模块 {module} · 内容要求 {clause_no} · 印刷第{printed}页'
                self.assertEqual((row['standard'], row['section'], row['standard_kind']), (STANDARD, section, 'page'))
                source, = row['standard_sources']
                self.assertEqual(source['url'], bank['sources'][STANDARD]['url'] + f'#page={pdf}')
                self.assertEqual((source['printed'], source['pdf'], source['sha256']), (printed, pdf, STANDARD_SHA))
                self.assertIn(section, source['locator'])
                clause, = [c for c in self.clauses if c['section'] == section]
                self.assertFalse(clause.get('preparation_only'))
                self.assertIn(topic, clause['topics'])
                for n, key in enumerate(original + pair):
                    q = self.by_id[key]
                    self.assertEqual((ids[key], clause['questions'].count(key)), (1, 1))
                    self.assertEqual((q['topic'], q['type']), (topic, 'choice'))
                    self.assertIs(q['transfer'], bool(n % 2))
                    self.assertIs(q.get('textbook_only', False), n >= 2)
                    if n >= 2:
                        self.assertEqual(len(q['options']), 3)
                        self.assertEqual(len(set(q['options'])), 3)
                        self.assertTrue(all(s.strip() for s in [q['prompt'], *q['options'], q['hint'], q['feedback']]))

    def test_knapsack_greedy_choices_and_counterexamples(self):
        basic, transfer = self.pair('V021')
        goods = {k: (int(w), int(v)) for k, w, v in
                 re.findall(r'([甲乙丙丁戊])(\d+)千克(\d+)元', basic['prompt'])}
        self.assertEqual(list(goods.values()), [(3, 9), (2, 8), (4, 7), (7, 16), (6, 15)])
        self.assertEqual(''.join(goods), '甲乙丙丁戊')
        self.assertIn('最轻一件', basic['prompt'])
        self.assertIn('得分最高的', transfer['prompt'])
        self.assertIn('甲、乙、丙、丁、戊', transfer['prompt'])
        for label, values in zip(('重量', '展示分'), zip(*goods.values()), strict=True):
            self.assertIn(label + '依次是' + '、'.join(map(str, values)), transfer['prompt'])

        def totals(names):
            return tuple(sum(goods[k][i] for k in names) for i in (0, 1))

        # Include the empty selection and all 31 nonempty subsets.
        subsets = {''.join(c): totals(c) for n in range(6) for c in combinations(goods, n)}
        for q, limit, priority, greedy, optimum in (
            (basic, 10, lambda k: goods[k][0], '乙甲丙', '甲丁'),
            (transfer, 8, lambda k: -goods[k][1], '丁', '乙戊'),
        ):
            self.assertIn(f'限重{limit}千克', q['prompt'])
            chosen = ''
            for k in sorted(goods, key=priority):
                if totals(chosen + k)[0] <= limit:
                    chosen += k
            self.assertEqual(chosen, greedy)
            valid = {k: v for k, (w, v) in subsets.items() if w <= limit}
            self.assertEqual([k for k in valid if valid[k] == max(valid.values())], [optimum])
            self.assertLess(totals(chosen)[1], valid[optimum])

        self.assertEqual((totals('乙甲丙'), totals('甲丁'), totals('丁戊')), ((9, 24), (10, 25), (13, 31)))
        self.answer(basic, '不能，装乙、甲、丙共24元，改装甲、丁可得25元')
        counterexamples = []
        for option in transfer['options']:
            a, b, weight, points = re.fullmatch(r'(.)和(.)，共(\d+)千克、(\d+)分', option).groups()
            w, v = subsets[a + b]
            self.assertEqual((w, v), (int(weight), int(points)))
            if w <= 8 and v > totals('丁')[1]:
                counterexamples.append(option)
        self.assertEqual(counterexamples, ['乙和戊，共8千克、23分'])
        self.answer(transfer, counterexamples[0])
        self.assertIn(f"多得{totals('乙戊')[1] - totals('丁')[1]}分", transfer['feedback'])

    def test_tree_traversal_and_whole_subtree_swap(self):
        basic, transfer = self.pair('V026')
        self.assertIn('根是 K，左、右孩子分别是 A 和 B。A 的左、右孩子分别是 C 和 D，B 只有左孩子 E', basic['prompt'])
        self.assertIn('按先序遍历', basic['prompt'])
        self.answer(basic, ' '.join(visit(('K', ('A', 'C', 'D'), ('B', 'E', '')), 0)))
        self.assertIn('根 T 有左孩子 M 和右孩子 N。M 的左、右孩子是 P 和 Q，N 只有左孩子 R', transfer['prompt'])
        self.assertIn('只交换 T 下的两棵子树，子树内部不变', transfer['prompt'])
        tree = ('T', ('M', 'P', 'Q'), ('N', 'R', ''))
        recorded = re.search(r'得到 ([A-Z ]+)。', transfer['prompt'])[1].replace(' ', '')
        orders = [n for n in range(3) if visit(tree, n) == recorded]
        self.assertEqual(orders, [2])
        root, left, right = tree
        self.answer(transfer, ' '.join(visit((root, right, left), orders[0])))
        self.assertIn('后序', transfer['feedback'])

    def test_mobile_ordering_and_pickup(self):
        basic, transfer = self.pair('V028')
        for text in ('去固定点餐机选菜下单', '坐在桌边用手机扫码下单', '服务员送餐', '顾客餐后去收银台付款'):
            self.assertIn(text, basic['prompt'])
        old = {'下单': '固定点餐机', '用餐': '餐桌', '付款': '收银台'}
        new = dict(old, 下单='餐桌')
        removed, = set(old.values()) - set(new.values())
        self.answer(basic, f'免去了去{removed}下单的路')
        self.assertIn('每人先到登记台选书，再到领书台取书', transfer['prompt'])
        self.assertIn('所有人都亲自到领书台取书', transfer['prompt'])
        counts = re.findall(r'(\d+) 人([^，。]+)', transfer['prompt'])
        self.assertEqual(counts, [('30', '在座位上直接向领书台提交订单'), ('12', '在手机上选好后还要到登记台换票'),
                                  ('6', '仍到登记台选书')])
        self.assertIn('凭手机取书，无须到登记台', transfer['prompt'])
        direct, ticket, desk = (int(n) for n, _ in counts)
        arrivals = direct + ticket + desk
        skipped = arrivals - (ticket + desk)
        self.answer(transfer, f'{skipped} 人省去登记台一站，{arrivals} 人仍去领书台')
        self.assertIn(f'{direct}＋{ticket}＋{desk}＝{arrivals}', transfer['feedback'])


if __name__ == '__main__':
    unittest.main()
