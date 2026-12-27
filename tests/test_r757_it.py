"""Check eight algorithm and mobile readings. Set R757_EVIDENCE to a folder of PDFs
to verify the three algorithm documents and the curriculum. Filenames may vary.
"""
from collections import Counter
from hashlib import sha256
import json
import os
from pathlib import Path
import re
import unittest

from check_r772_sessions import before_r772
from page_reference import has_page, page_numbers


ROOT = Path(__file__).resolve().parents[1]
STANDARD = 'moe-senior-information-technology-2025'
STANDARD_URL = ('https://whty-ypt-public-source-1256736654-cdn.huijiaoyun.com/'
                '999999/uploads/ue/2025/12/19/6945045625ea9/1766130774_1552_68070.pdf')
STANDARD_SHA = 'bcbc9c5d7e07b1941c52fd8280ea194fbf4d923700c2ddcd36906ebd9c453d73'
# Edition index, printed and PDF page, curriculum requirement, page landmark, URL and digest.
READINGS = {
    'V023': (3, 13, '1.3', '（4.1）', 'https://www.tup.tsinghua.edu.cn/upload/books/yz/025731-06.pdf',
             '84ce43c2e9473a9290218c2a98332be084b8069ec7ab0cb243294e619c410482'),
    'V024': (5, 20, '1.5', 'Knapsack Problem',
             'https://www.cs.princeton.edu/~wayne/cs423/lectures/dynamic-programming.pdf',
             'df9564e430250e0f877df4896dec40145335eae1da80182ffa25b037fd96652f'),
    'V025': (3, 6, '1.5', 'RemoveQueen',
             'https://see.stanford.edu/materials/icspacs106b/H19-RecBacktrackExamples.pdf',
             '7cc58032f28969c854ecb64ca726440cc582b2a7baf19485ab144959d7a67e49'),
}
# Archive, edition index, textbook grade, printed page, PDF leaf or image, curriculum requirement.
MOBILE = {
    'V012': ('R694', 1, 12, 9, 10, '2.6'), 'V013': ('R694', 1, 12, 17, 18, '2.7'),
    'V014': ('R690', 3, 11, 119, 126, '2.7'), 'V015': ('R690', 3, 11, 69, 76, '2.6'),
    'V016': ('R694', 1, 12, 8, 8, '2.3'),
}


def read(path):
    return json.loads((ROOT / path).read_bytes())


class InformationTechnologyR757(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.gaps = {r['id']: r for r in read('handoff/R754/remaining.json')}
        cls.rows = {r['id']: r for r in read('handoff/R757/alternates.json') if r['subject'] == '信息科技'}
        cls.originals = {r['id']: r for r in read('handoff/R757/originals.json')}
        bank = read('content/subjects/information-technology-senior.json')
        cls.topics = {t['id']: t for t in bank['topics']}
        cls.questions = {q['id']: q for q in bank['questions']}
        cls.ids = Counter(q['id'] for q in bank['questions'])
        cls.uses = Counter(k for t in bank['topics'] for e in t['editions']
                           for k in e.get('diagnostic_questions', []))
        cls.clauses = read('content/standards/information-technology-senior.json')[STANDARD]

    def pair(self, code):
        return [self.questions[k] for k in self.rows[code]['questions']]

    def answer(self, q, value):
        self.assertEqual(q['options'].count(value), 1)
        self.assertEqual(q['correct'], q['options'].index(value))

    def test_distinct_sources_and_pages(self):
        self.assertEqual(self.rows.keys(), READINGS.keys() | MOBILE.keys())
        for code, (index, page, _, mark, url, digest) in READINGS.items():
            with self.subTest(code=code):
                row, old = self.rows[code], self.gaps[code]
                topic = self.topics[old['topic']]
                self.assertEqual((row['subject'], row['topic'], row['title']),
                                 ('信息科技', topic['id'], topic['title']))
                original = before_r772(code, topic['id'], topic['editions'][0])
                self.assertEqual((old['kind'], old['volume']), ('index', '选修1 算法初步'))
                audit = self.originals[code]
                self.assertEqual((audit['reference'], audit['topic']), (old['reference'], old['topic']))
                self.assertIn('978-7-5428-7825-0', audit['locator'])
                self.assertRegex(audit['sha256'], r'^[0-9a-f]{64}$')
                self.assertEqual((original['name'], original['volume'], original['reference']),
                                 (old['edition'], old['volume'], old['reference']))
                self.assertFalse(has_page(original))
                self.assertFalse(original.get('diagnostic_questions'))
                self.assertNotEqual(row['volume'], original['volume'])
                self.assertEqual((row['index'], row['grade'], row['end_grade'], row['topic_grade'], topic['grade']),
                                 (index, 12, 12, 12, 12))
                book = topic['editions'][index]
                for k in ('name', 'volume', 'grade', 'band', 'unit', 'chapter', 'location', 'reference', 'reader'):
                    self.assertEqual(row[k], book[k], k)
                self.assertEqual((row['printed'], row['leaf'], row['format']), (page, page, 'PDF'))
                self.assertEqual(row['reference'], f'{url}#page={page}')
                self.assertTrue(has_page(book))
                self.assertEqual(page_numbers(book), (str(page), ''))
                self.assertEqual(book['diagnostic_questions'], row['questions'])
                body, = row['sources']
                self.assertIn(mark, body['locator'])
                for proof, printed, leaf in [(body, page, page), (row['cover_sources'][0], None, 1)]:
                    self.assertEqual((proof['printed'], proof['pdf'], proof['url'], proof['sha256']),
                                     (printed, leaf, f'{url}#page={leaf}', digest))

    def test_mobile_web_and_fixed_revision_source(self):
        history = read('handoff/R752/mobile.json')
        revision = history['commit']
        self.assertEqual(revision, 'a2a17347b9619df8728594b17bb83af2a78a7d1e')
        self.assertEqual(self.gaps['V015']['topic'], self.gaps['V029']['topic'])
        self.assertNotIn('V029', self.rows)
        for code in MOBILE:
            with self.subTest(code=code):
                row, old, audit = self.rows[code], self.gaps[code], self.originals[code]
                previous, = [a for a in history['rows'] if a['id'] == code]
                self.assertEqual((audit['topic'], row['topic']), (old['topic'], old['topic']))
                self.assertEqual((audit['reference'], previous['reference']), (old['reference'],) * 2)
                self.assertTrue(old['reference'].startswith('https://runestone.academy/'))
                self.assertTrue(old['reference'].endswith('.html'))
                self.assertTrue(audit['source_url'].startswith(
                    f'https://raw.githubusercontent.com/MobileCSP/MobileCSP/{revision}/_sources/'))
                self.assertTrue(audit['source_url'].endswith('.rst'))
                for item in (previous, old):
                    src, = item['sources']
                    self.assertEqual((src['url'], src['sha256'], src['printed'], src['pdf']),
                                     (audit['source_url'], audit['sha256'], None, None))
                original, = [e for e in self.topics[old['topic']]['editions'] if e['reference'] == old['reference']]
                self.assertEqual((original['name'], original['volume']), (old['edition'], old['volume']))
                self.assertFalse(has_page(original))

    def test_mobile_archive_pairs_and_companion_pages(self):
        archives = {v: read(f'handoff/{v}/pages.json') for v in ('R690', 'R694')}
        for code, (version, index, grade, page, leaf, number) in MOBILE.items():
            with self.subTest(code=code):
                row = self.rows[code]
                topic = self.topics[row['topic']]
                book = topic['editions'][index]
                previous, = [a for a in archives[version] if a['topic'] == topic['id']
                             and a['reference'] == book['reference']]
                self.assertEqual((topic['grade'], row['topic_grade'], row['grade'], row['end_grade'], row['index']),
                                 (12, 12, grade, grade, index))
                for k in ('name', 'volume', 'grade', 'band', 'unit', 'chapter', 'location', 'reader', 'reference'):
                    self.assertEqual(row[k], book[k], k)
                image = version == 'R690'
                self.assertEqual((row['printed'], row['leaf'], row['format']),
                                 (page, leaf, '平台原图' if image else 'PDF'))
                self.assertEqual(page_numbers(book), (str(page), str(leaf) if image else ''))
                source, = row['sources']
                self.assertEqual((source['url'], source['printed'], source['sha256']),
                                 (previous['reference'], page, previous['sha256']))
                self.assertEqual(source['image' if image else 'pdf'], leaf)
                if image:
                    self.assertIsNone(source['pdf'])
                    self.assertEqual([s['image'] for s in row['cover_sources']], [1, 2, 3])
                    self.assertEqual(row['cover_sources'][0]['sha256'], previous['first_sha256'])
                else:
                    self.assertEqual(row['cover_sources'][0]['sha256'], source['sha256'])
                self.assertIs(row['new'], False)
                self.assertEqual(row['questions'], book['diagnostic_questions'])
                self.assertEqual(row['questions'], previous['questions'])
                pages = [34, 35] if code == 'V016' else [35]
                self.assertEqual((row['standard'], row['section']), (STANDARD, previous['section']))
                self.assertIn(f'内容要求 {number} ·', row['section'])
                clause, = [c for c in self.clauses if c['section'] == row['section']]
                self.assertIn(topic['id'], clause['topics'])
                self.assertEqual([(s['printed'], s['pdf'], s['url'], s['sha256']) for s in row['standard_sources']],
                                 [(p, p+3, f'{STANDARD_URL}#page={p+3}', STANDARD_SHA) for p in pages])
                for i, q in enumerate(self.pair(code)):
                    self.assertEqual((q['topic'], q['type']), (topic['id'], 'choice'))
                    self.assertIs(q['textbook_only'], True)
                    self.assertIs(q['transfer'], bool(i))
                    self.assertEqual(clause['questions'].count(q['id']), 1)
                    self.assertFalse(q.get('preview'))

    def test_mobile_response_selection_and_readback(self):
        basic, transfer = self.pair('V012')
        self.answer(basic, '按选中序号 2 读取地址表第二项“南楼”')
        self.answer(transfer, '按编号 D2 找到原表第二项，两表同删该项并分别写回，重开后核对 F1 配 6、D1 配 9')
        basic, transfer = self.pair('V013')
        self.answer(basic, '等本轮 AfterGettingText 触发且结果有效，再取它的 result 发送')
        self.answer(transfer, '收到细笔 23 时显示青色，后两条均不改动')
        basic, transfer = self.pair('V014')
        self.answer(basic, '实况下的温度18')
        self.answer(transfer, '东站0，西站缺测')
        basic, transfer = self.pair('V015')
        self.answer(basic, '彻底关闭应用，离线重开后按编号从本地表读回原值')
        self.answer(transfer, '同时传入甲和8时，检查返回19度')
        basic, transfer = self.pair('V016')
        self.answer(basic, '连接模拟器，重置后记下“未选”，按“蓝队”再核对“已选蓝队”')
        self.answer(transfer, '重置后确认甲图，再选乙图并取消，核对预览和保存结果均为甲图，暗光拍摄另用真机测')

    def test_all_seventeen_elective_locators(self):
        sections = {}
        for prefix, spans, end in (
            ('选修模块 1 算法初步', [[33]] * 7, 34),
            ('选修模块 2 移动应用设计', [[34], [34], [34, 35]] + [[35]] * 5, 36),
        ):
            module = prefix.split()[1]
            for i, pages in enumerate(spans, 1):
                label = '–'.join(map(str, pages))
                sections[f'{prefix} · 内容要求 {module}.{i} · 印刷第{label}页'] = pages
            sections[f'{prefix} · 学业要求 · 印刷第{end}页'] = [end]
        actual = [c for c in self.clauses if c['section'].startswith(('选修模块 1 ', '选修模块 2 '))]
        self.assertEqual(len(actual), 17)
        for clause in actual:
            pages = sections[clause['section']]
            self.assertEqual(clause['printed_pages'], pages)
            self.assertEqual(clause['reference'], f'{STANDARD_URL}#page={pages[0]+3}')

    def test_curriculum_and_textbook_only_pairs(self):
        for code, (_, page, number, *_) in READINGS.items():
            with self.subTest(code=code):
                row = self.rows[code]
                topic = row['topic']
                section = f'选修模块 1 算法初步 · 内容要求 {number} · 印刷第33页'
                self.assertEqual((row['standard'], row['section'], row['standard_kind']),
                                 (STANDARD, section, 'page'))
                self.assertEqual(self.topics[topic]['source'], STANDARD)
                clause, = [c for c in self.clauses if c['section'] == section]
                self.assertIn(topic, clause['topics'])
                self.assertFalse(clause.get('preparation_only'))
                url = STANDARD_URL + '#page=36'
                self.assertEqual((clause['printed_pages'], clause['reference']), ([33], url))
                proof, = row['standard_sources']
                self.assertEqual((proof['printed'], proof['pdf'], proof['url'], proof['sha256']),
                                 (33, 36, url, STANDARD_SHA))
                self.assertIs(row['new'], True)
                self.assertEqual(row['questions'], [f'{topic}.r757-p{page}-{k}' for k in ('basic', 'transfer')])
                for i, q in enumerate(self.pair(code)):
                    key = q['id']
                    self.assertEqual((self.ids[key], self.uses[key], clause['questions'].count(key)), (1, 1, 1))
                    self.assertEqual((q['type'], q['topic']), ('choice', topic))
                    self.assertIs(q['textbook_only'], True)
                    self.assertIs(q['transfer'], bool(i))
                    self.assertFalse(q.get('preview'))
                    self.assertEqual((len(q['options']), len(set(q['options']))), (3, 3))
                    self.assertTrue(all(s.strip() for s in [q['prompt'], q['hint'], q['feedback'], *q['options']]))

    def test_horner_trace_and_missing_quadratic_term(self):
        basic, transfer = self.pair('V023')
        self.assertIn('x³－4x²＋2x＋3', basic['prompt'])
        self.assertIn('s＝1', basic['prompt'])
        self.assertIn('系数－4、2、3', basic['prompt'])
        self.assertIn('x＝3', basic['prompt'])
        trace = [1]
        for coefficient in (-4, 2, 3):
            trace.append(3 * trace[-1] + coefficient)
        self.answer(basic, '、'.join(map(str, trace[1:])).replace('-', '－'))
        self.assertIn('2x³－x＋4', transfer['prompt'])
        self.assertIn('x＝－2', transfer['prompt'])
        self.assertIn('读入－1、4', transfer['prompt'])
        x = -2
        self.assertEqual((2*x - 1)*x + 4, 14)
        value = 2*x**3 - x + 4
        self.answer(transfer, f'随后读入0、－1、4，结果为－{abs(value)}')
        self.assertIn('2、－4、7、－10', transfer['feedback'])

    def test_knapsack_capacity_and_skip_branch(self):
        basic, transfer = self.pair('V024')
        limit, cost, column = map(int, re.findall(r'(\d+)分钟', basic['prompt']))
        self.assertEqual(limit, column)
        self.assertGreater(cost, limit)
        self.assertIn('每个最多选一次', basic['prompt'])
        self.answer(basic, '0、0')
        limit, keep, left, subtotal, cost, score, column, proposed = map(int, re.findall(r'\d+', transfer['prompt']))
        self.assertEqual(limit, column)
        self.assertEqual(limit - cost, left)
        self.assertEqual(subtotal + score, proposed)
        self.assertGreater(keep, proposed)
        self.answer(transfer, f'改为{keep}分，因为不选新活动的旧方案得分更高')

    def test_backtracking_and_preserving_the_first_success(self):
        basic, transfer = self.pair('V025')
        self.assertIn('第1列已放在第1行，第2列试放第3行', basic['prompt'])

        def candidates(rows):
            col = len(rows) + 1
            return [r for r in range(1, 5) if all(r != y and abs(r - y) != col - x
                                                 for x, y in enumerate(rows, 1))]

        self.assertEqual(candidates([1, 3]), [])
        self.assertEqual(candidates([1]), [3, 4])
        self.answer(basic, '保留第1列，撤掉第2列的皇后，再检查第2列第4行')
        self.assertIn('找到第一份完整排班就停止', transfer['prompt'])
        self.assertIn('直接显示当前表', transfer['prompt'])
        self.assertIn('甲周一、乙周二、丙周三', transfer['prompt'])
        self.answer(transfer, '先检查结果，成功就保留记录并返回，失败才撤销本层记录并继续尝试')

    def test_original_pdf_hashes(self):
        expected = {info[-1]: code for code, info in READINGS.items()}
        expected[STANDARD_SHA] = '课标第33页'
        self.assertEqual(len(expected), 4)
        if os.environ.get('R757_EVIDENCE'):
            folder = Path(os.environ['R757_EVIDENCE'])
            self.assertTrue(folder.is_dir(), folder)
            for file in folder.rglob('*'):
                if file.is_file() and file.suffix.lower() == '.pdf':
                    expected.pop(sha256(file.read_bytes()).hexdigest(), None)
            self.assertFalse(expected, f'Missing or changed PDFs: {list(expected.values())}')


if __name__ == '__main__':
    unittest.main()
