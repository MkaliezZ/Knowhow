"""Check the R772 catalogue exercises using the item data and independent small examples."""
from collections import Counter
from itertools import combinations, product
import json
from pathlib import Path
import re
import unittest

ROOT = Path(__file__).resolve().parents[1]


def numbers(text):
    return [int(n) for n in re.findall(r'-?[0-9]+', text.replace('−', '-'))]


def postorder(tree):
    if isinstance(tree, str):
        return [tree]
    root, *children = tree
    return [node for child in children for node in postorder(child)] + [root]


class CatalogueQuestions(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.books = json.loads((ROOT / 'handoff/R758/information-technology.json').read_bytes())['books']
        data = json.loads((ROOT / 'content/subjects/information-technology-senior.json').read_bytes())
        cls.topics = {t['id']: t for t in data['topics']}
        cls.bank = {q['id']: q for q in data['questions'] if '.r772-v' in q['id']}
        cls.prompts = Counter(q['prompt'] for q in data['questions'])
        cls.pairs = {int(p['id'][1:]): tuple(cls.bank[f"{p['topic']}.r772-{p['id'].lower()}-{kind}"]
                     for kind in ('basic', 'transfer')) for b in cls.books for p in b['projects']}

    def test_projects_and_difficulty(self):
        self.assertEqual(set(self.pairs), set(range(20, 30)))
        self.assertEqual(len(self.bank), 20)
        self.assertEqual(Counter(q['correct'] for q in self.bank.values()), dict.fromkeys(range(4), 5))
        for book in self.books:
            for p in book['projects']:
                pair = self.pairs[int(p['id'][1:])]
                topic = self.topics[p['topic']]
                entry, = [e for e in topic['editions'] if e.get('diagnostic_questions') == [q['id'] for q in pair]]
                self.assertEqual((topic['grade'], entry['grade'], entry['reference']), (12, 12, book['source']['url']))
                self.assertTrue(entry['unit'].startswith(p['unit']))
                self.assertTrue(entry['chapter'].startswith(p['project'].split('、')[0] + ' '))
                self.assertIn('出版社目录', entry['location'])
                if p['id'] == 'V020':
                    self.assertIn('项目十三', entry['location'])
                for i, q in enumerate(pair):
                    self.assertEqual((q['topic'], q['type']), (p['topic'], 'choice'))
                    self.assertIs(q['textbook_only'], True)
                    self.assertIs(q['transfer'], bool(i))
                    self.assertEqual(self.prompts[q['prompt']], 1)
                    self.assertEqual(len(q['options']), 4)
                    self.assertEqual(len(set(q['options'])), 4)
                    self.assertTrue(q['hint'].strip() and q['feedback'].strip())

    def unique(self, q, predicate):
        matches = [i for i, option in enumerate(q['options']) if predicate(option)]
        self.assertEqual(matches, [q['correct']], q['id'])

    def test_sorting_and_seen_table(self):
        sort, seen = self.pairs[20]
        counts = [sum(range(n)) for n in numbers(sort['prompt'])[-2:]]
        self.unique(sort, lambda s: numbers(s) == counts)
        low, high, slots, first, last = numbers(seen['prompt'])
        self.assertEqual(slots, high - low + 1)
        self.unique(seen, lambda s: numbers(s) == [first, last, slots] and '都用' in s)

    def test_greedy_counterexamples(self):
        coins, stand = self.pairs[21]
        values = numbers(coins['prompt'])

        def counterexample(option):
            amount, = numbers(option)
            remaining, used = amount, 0
            for coin in sorted(values, reverse=True):
                count, remaining = divmod(remaining, coin)
                used += count
            return any(sum(pay) == amount for n in range(1, used) for pay in product(values, repeat=n))

        self.unique(coins, counterexample)
        times = numbers(stand['prompt'])[2:]
        jobs = [times[i:i + 3] for i in range(0, len(times), 3)]
        feasible = [(a[2] + b[2]) for a, b in combinations(jobs, 2) if a[1] <= b[0] or b[1] <= a[0]]
        self.assertEqual(len(feasible), 1)
        self.unique(stand, lambda s: numbers(s) == [max(j[2] for j in jobs), max(feasible)] and '乙和丙' in s)

    def test_divide_and_combine(self):
        fake, scores = self.pairs[22]
        count, _, _, left, end, right, stop, *_ = numbers(fake['prompt'])
        weighed = set(range(left, end + 1)) | set(range(right, stop + 1))
        suspects = set(range(1, count + 1)) - weighed

        def identifies_lightest(s):
            # Both imbalance outcomes and the balance outcome must identify a distinct suspect.
            return set(numbers(s)) == suspects and '较轻' in s and '平衡就选' in s

        self.unique(fake, identifies_lightest)
        a, b, c, d = numbers(scores['prompt'])
        actual = sorted([a, b, c, d])[-2]
        # The tempting rule max(b, d) happens to work here. Change the other winner to check it.
        self.assertNotEqual(max(b, d), sorted([a, b, a - 1, d])[-2])
        self.unique(scores, lambda s: numbers(s) == [actual] and '另一组最高分' in s and '第二高分' in s)

    def test_horner_forward_and_inverse(self):
        forward, log = self.pairs[23]
        a, b, c, d, x, initial, checkpoint = numbers(forward['prompt'])
        self.assertEqual((a, c), (initial, checkpoint))
        self.unique(forward, lambda s: numbers(s) == [a*x*x + b*x + c, a*x**3 + b*x*x + c*x + d])
        x, *states = numbers(log['prompt'])
        coefficients = [states[0]] + [v - u*x for u, v in zip(states, states[1:])]
        self.unique(log, lambda s: numbers(s) == coefficients)

    def test_stairs_and_baskets_by_enumeration(self):
        stairs, basket = self.pairs[24]
        start, goal, short, long, blocked, *_ = numbers(stairs['prompt'])

        def walks(at):
            if at == blocked or at > goal:
                return 0
            return 1 if at == goal else walks(at + short) + walks(at + long)

        self.unique(stairs, lambda s: numbers(s) == [walks(start)])
        values = numbers(basket['prompt'])
        prices, target = values[:5], values[-1]
        count = sum(sum(items) == target for size in range(6) for items in combinations(prices, size))
        self.unique(basket, lambda s: numbers(s)[-1] == count and '相加' in s)

    def test_backtrack_one_level(self):
        queens, paper = self.pairs[25]
        n, _, *coords = numbers(queens['prompt'])
        placed = list(zip(coords[:6:2], coords[1:6:2]))
        for (r, c), (x, y) in combinations(placed, 2):
            self.assertTrue(c != y and abs(r - x) != abs(c - y))
        for col in range(1, n + 1):
            self.assertTrue(any(c == col or abs(col - c) == n - r for r, c in placed))
        r, c = placed.pop()
        self.unique(queens, lambda s: numbers(s) == [c, r + c, r - c])
        red, blue, _, _, new_red, new_blue = numbers(paper['prompt'])
        self.unique(paper, lambda s: numbers(s) == [red - new_red, blue - new_blue])

    def test_postorder(self):
        folders, expr = self.pairs[26]
        order = postorder(('根目录', ('相册', '春.jpg', '秋.jpg'), ('笔记', '草稿.txt')))
        self.unique(folders, lambda s: s.split('、') == order[order.index('草稿.txt') + 1:])
        add, numerator, left, right = numbers(expr['prompt'])
        seq = postorder(('＋', ('÷', str(numerator), ('−', str(left), str(right))), str(add)))
        result = numerator / (left - right) + add
        self.unique(expr, lambda s: s.split('，')[0].split() == seq and float(s.split('值为')[-1]) == result)

    def test_mobile_workflows(self):
        pickup, share = self.pairs[27]
        self.unique(pickup, lambda s: all(k in s for k in ('只写', '取货码', '重开', '同伴收到')))
        self.unique(share, lambda s: all(k in s for k in ('组员身份', '页面', '下载文件', '配送员')))
        queue, laundry = self.pairs[28]
        self.unique(queue, lambda s: '等候' in s and '家中' in s and '仍要到场' in s)
        total, mobile, other = numbers(laundry['prompt'])
        self.assertEqual(total, mobile + other)
        trips_saved = 2*total - (mobile + 2*other)
        self.unique(laundry, lambda s: numbers(s) == [trips_saved, other] and '仍需到场' in s)

    def test_local_readback(self):
        write, read = self.pairs[29]
        store = dict(re.findall('“(.*?)、(.*?)”', write['prompt']))
        self.unique(write, lambda s: s.split('、') == [store['展柜'], store['书箱']])
        # A missing key and a saved value must produce distinguishable observations.
        self.unique(read, lambda s: '不再写入' in s and '仍读甲' in s and '星形' in s
                    and any({}.get('甲', default) != {'甲': '星形'}.get('甲', default)
                            for default in re.findall('默认值改为(..)', s)))


if __name__ == '__main__':
    unittest.main()
