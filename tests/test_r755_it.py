"""R755 computing. Verify alternate sources, grade boundaries and both answers per page."""
from collections import Counter
import json
from pathlib import Path
import re
import unittest

from check_r772_sessions import before_r772
from page_reference import has_page, page_numbers


ROOT = Path(__file__).resolve().parents[1]
STANDARD = 'moe-senior-information-technology-2025'
STANDARD_SHA = 'bcbc9c5d7e07b1941c52fd8280ea194fbf4d923700c2ddcd36906ebd9c453d73'
TOPICS = {
    'V020': 'it.senior-bound-time-and-auxiliary-space',
    'V022': 'it.senior-combine-divide-and-conquer-subproblems',
    'V027': 'it.senior-check-mobile-privacy-across-permission-storage-and-export',
}
# Edition index, printed page, platform image, section, clause, original image SHA-256.
PAGES = {
    'V020': (3, 112, 119, '4.1.3 算法分析', '1.6',
             '9e0feb5332884978ab96d1f6df8ebee593fec1bc68d4e9ccf2bd723e3c1b983b'),
    'V022': (6, 131, 138, '4.3.2 递归法的应用', '1.5',
             '4934254583e75a766d4a8fb22decf0bd76e5bcbf30c2c9716d0867afdf581b9e'),
    'V027': (5, 131, 140, '第二节 了解信息系统的风险与防范措施', '2.8',
             '6b3c1342a45fda202202761339a5d956d20b671936e5f0ca03797800cd104cbf'),
}


def read(path):
    return json.loads((ROOT / path).read_bytes())


class ComputingR755(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.bank = read('content/subjects/information-technology-senior.json')
        cls.clauses = read('content/standards/information-technology-senior.json')[STANDARD]
        rows = [r for r in read('handoff/R755/alternates.json') if r['subject'] == '信息科技']
        cls.codes = [r['id'] for r in rows]
        cls.rows = {r['id']: r for r in rows}
        cls.topics = {t['id']: t for t in cls.bank['topics']}
        cls.bank_ids = {q['id']: q for q in cls.bank['questions']}

    def pair(self, code):
        return [self.bank_ids[q] for q in self.rows[code]['questions']]

    def answer(self, q, correct):
        self.assertEqual(q['options'].count(correct), 1)
        self.assertEqual(q['correct'], q['options'].index(correct))

    def test_publisher_covers_do_not_establish_chapter_pages(self):
        folder = ROOT / 'handoff'
        evidence = json.loads((folder / 'R755/electives.json').read_bytes())
        catalog = json.loads((folder / 'R754/electives.json').read_bytes())
        self.assertFalse(evidence['counts_as_original_page'])
        images = [s for s in evidence['sources'] if s['url'].endswith(('.jpg', '.png'))]
        self.assertEqual([e['ids'] for e in images], [['V020', 'V022'], ['V027']])
        for cover, old in zip(images, catalog, strict=True):
            self.assertEqual((cover['volume'], cover['isbn']), (old['volume'], old['isbn']))
            self.assertIn(cover['volume'], cover['locator'])
        for source in evidence['sources']:
            self.assertTrue(source['url'].startswith('https://www.sste.com/'))
            self.assertRegex(source['sha256'], r'^[0-9a-f]{64}$')
            self.assertIsNone(source['printed'])
            self.assertIsNone(source['pdf'])

    def test_original_catalogs_and_other_volumes(self):
        self.assertCountEqual(self.codes, TOPICS)
        old = {r['id']: r for r in read('handoff/R754/remaining.json')}
        for code, key in TOPICS.items():
            with self.subTest(code=code):
                row, topic = self.rows[code], self.topics[key]
                mobile = code == 'V027'
                original = old[code]
                entries = topic['editions']
                book, = [e for e in entries if e['name'] == original['edition']
                         and e['volume'] == original['volume']]
                book = before_r772(code, key, book)
                self.assertEqual((original['topic'], book['grade'], book['reference']),
                                 (key, 12, original['reference']))
                self.assertEqual(book['volume'], '选修2 移动应用设计' if mobile else '选修1 算法初步')
                self.assertIn('出版社目录', book['location'])
                self.assertFalse(has_page(book))
                self.assertFalse(book.get('diagnostic_questions'))
                self.assertEqual((row['topic'], row['title'], row['topic_grade'], topic['grade']),
                                 (key, topic['title'], 12, 12))
                index, page, leaf, chapter, _, digest = PAGES[code]
                if mobile:
                    grade, name, volume = 10, '华东师大版普通高中信息技术', '必修2 信息系统与社会'
                    asset = '3c15ae63-4744-4983-afbd-1fd4f43ddc73'
                    self.assertIn('2026年1月第9次印刷', row['cover'])
                    self.assertIn('978-7-5760-0548-6', row['cover'])
                else:
                    grade, name, volume = 11, '人教中图版普通高中信息技术', '选择性必修1 数据与数据结构'
                    asset = '8cac5778-82b9-4e9d-b6ed-c488da9d230b'
                    self.assertIn('2019', row['cover'])
                    self.assertIn('未见具体版次', row['cover'])
                self.assertEqual((row['grade'], row['end_grade'], row['band'], row['name'], row['volume']),
                                 (grade, grade, '高中', name, volume))
                self.assertEqual((row['index'], row['printed'], row['leaf'], row['format']),
                                 (index, page, leaf, '平台原图'))
                self.assertFalse(any((e['name'], e['volume']) == (name, volume) for e in entries[:index]))
                entry = entries[index]
                for k in ('name', 'volume', 'chapter', 'unit', 'location', 'reference', 'reader', 'grade', 'band'):
                    self.assertEqual(entry[k], row[k], k)
                self.assertIn(f'{chapter} · 印刷第{page}页', row['chapter'])
                self.assertTrue(has_page(entry))
                self.assertEqual(page_numbers(entry), (str(page), str(leaf)))
                self.assertIn('contentId=' + asset, entry['reader'])
                proof, = row['sources']
                self.assertEqual((proof['url'], proof['sha256'], proof['printed'], proof['image'], proof['pdf']),
                                 (entry['reference'], digest, page, leaf, None))
                self.assertEqual([p['image'] for p in row['cover_sources']], [1, 2, 3, 8 if mobile else 7])
                for p in [proof, *row['cover_sources']]:
                    self.assertIn(f'/{asset}.t/', p['url'])
                    self.assertTrue(p['url'].endswith(f"/transcode/image/{p['image']}.jpg"))
                    self.assertRegex(p['sha256'], r'^[0-9a-f]{64}$')

    def test_each_pair_registered_once_under_existing_clause(self):
        uses = Counter(q for t in self.bank['topics'] for e in t['editions']
                       for q in e.get('diagnostic_questions', []))
        counts = Counter(q['id'] for q in self.bank['questions'])
        for code, key in TOPICS.items():
            with self.subTest(code=code):
                row = self.rows[code]
                index, page, _, _, clause_no, _ = PAGES[code]
                module, printed = ('2 移动应用设计', 35) if code == 'V027' else ('1 算法初步', 33)
                section = f'选修模块 {module} · 内容要求 {clause_no} · 印刷第{printed}页'
                self.assertEqual((row['standard'], row['section'], row['standard_kind']),
                                 (STANDARD, section, 'page'))
                ref, = row['standard_sources']
                self.assertEqual((ref['printed'], ref['pdf'], ref['sha256']), (printed, printed + 3, STANDARD_SHA))
                self.assertEqual(ref['url'], self.bank['sources'][STANDARD]['url'] + f'#page={printed + 3}')
                clause, = [r for r in self.clauses if r['section'] == section]
                self.assertFalse(clause.get('preparation_only'))
                self.assertIn(key, clause['topics'])
                ids = [f'{key}.r755-p{page}-{suffix}' for suffix in ('basic', 'transfer')]
                self.assertIs(row['new'], True)
                self.assertEqual(row['questions'], ids)
                self.assertEqual(self.topics[key]['editions'][index]['diagnostic_questions'], ids)
                self.assertCountEqual([q for q in counts if q.startswith(key + '.r755-')], ids)
                for i, qid in enumerate([key + '.q1', key + '.q2', *ids]):
                    q = self.bank_ids[qid]
                    self.assertEqual((q['topic'], counts[qid], clause['questions'].count(qid)), (key, 1, 1))
                    self.assertIs(q['transfer'], bool(i % 2))
                    self.assertIs(q.get('textbook_only', False), i >= 2)
                    if i >= 2:
                        self.assertEqual((uses[qid], q['type']), (1, 'choice'))
                        self.assertEqual(len(q['options']), len(set(q['options'])))
                        self.assertEqual(len(q['options']), 3)
                        self.assertTrue(all(v.strip() for v in [q['prompt'], *q['options'], q['hint'], q['feedback']]))

    def test_time_and_peak_storage(self):
        basic, other = self.pair('V020')
        a, b, slots, c, d, extra = map(int, re.findall(r'\d+', basic['prompt']))
        self.assertIn('n²', basic['prompt'])
        self.assertIn('n＋1 个存储格', basic['prompt'])
        def costs(n):
            return a*n*n + b*n, slots, c*n + d, n + extra
        for n in (8, 16, 64):
            t1, s1, t2, s2 = costs(n)
            x1, y1, x2, y2 = costs(2*n)
            self.assertGreater(x1 / t1, x2 / t2)
            self.assertLess(y1 / s1, y2 / s2)
        self.answer(basic, '甲的时间增长得更快，乙的辅助空间增长得更快')
        self.assertIn('每轮恰好减半', other['prompt'])
        self.assertIn('直到结束才统一释放', other['prompt'])
        for exponent in range(1, 10):
            remaining, saved = 2**exponent, []
            while remaining > 1:
                remaining //= 2
                saved.append(remaining)
            self.assertEqual(len(saved), exponent)
        self.answer(other, '时间和辅助空间都按对数增长')
        self.assertIn('log₂n', other['feedback'])

    def test_hanoi_bridge_move_and_four_disk_count(self):
        basic, other = self.pair('V022')
        self.assertIn('两个小盘移到乙柱', basic['prompt'])
        self.assertIn('从乙柱移到丙柱', basic['prompt'])
        # Simulate each move and verify legality before counting a completed transfer.
        def move(n, a, b, c):
            if n:
                yield from move(n - 1, a, c, b)
                yield a, b
                yield from move(n - 1, c, b, a)
        counts = {}
        for n in (3, 4):
            stack = list(range(n, 0, -1))
            towers = {'甲': stack.copy(), '乙': [], '丙': []}
            actions = list(move(n, '甲', '丙', '乙'))
            for i, (a, b) in enumerate(actions):
                if i == len(actions) // 2:
                    self.assertEqual(towers, {'甲': [n], '乙': stack[1:], '丙': []})
                    if n == 3:
                        self.answer(basic, f'把{a}柱底盘移到{b}柱')
                disk = towers[a].pop()
                self.assertTrue(not towers[b] or disk < towers[b][-1])
                towers[b].append(disk)
            self.assertEqual(towers['丙'], stack)
            counts[n] = len(actions)
        self.assertIn(f"搬 3 个盘要 {counts[3]} 步", other['prompt'])
        self.assertIn(f"搬 4 个盘要 {2 * counts[3]} 步", other['prompt'])
        self.answer(other, f"不正确，还要单独搬一次底盘，共 {counts[4]} 步")

    def test_mobile_access_and_preexisting_copy(self):
        basic, other = self.pair('V027')
        self.assertIn('组员能在线查看但不能下载，访客不能查看', basic['prompt'])
        matches = [option for option in basic['options'] if
                   ('组员能查看' in option, '下载被拒' in option, '访客查看被拒' in option) == (True, True, True)]
        self.assertEqual(len(matches), 1)
        self.answer(basic, matches[0])
        for phrase in ('重新下载被拒', '旧文件断网时仍能打开', '交出的文件不含姓名'):
            self.assertIn(phrase, other['prompt'])
        self.answer(other, '新下载已被拦住。把旧副本去掉姓名后另存，核对后只交新文件')
        self.assertIn('旧副本', other['feedback'])


if __name__ == '__main__':
    unittest.main()
