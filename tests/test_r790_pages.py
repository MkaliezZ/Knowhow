"""R790 supplementary readings, printed pages and both questions in each clause."""
from collections import defaultdict
import hashlib
from importlib.util import find_spec
import json
import os
from pathlib import Path
import unittest
from urllib.parse import urldefrag

from page_reference import has_page, page_numbers
from r761_placements import before_r792


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R790'
CACHE = os.getenv('R790_EVIDENCE')
# Edition slot, topic grade, first and last book grades, printed page, PDF leaf.
CASES = {
    'V020': (4, 12, 10, 11, 20, 28),
    'V048': (7, 12, 12, 12, 1, 3),
    'V157': (6, 6, 6, 6, 63, 68),
    'V158': (8, 5, 6, 6, 8, 13),
    'V173': (4, 6, 6, 6, 31, 36),
    'V173B': (5, 6, 6, 6, 78, 83),
    'V174': (4, 6, 6, 6, 119, 124),
    'V174B': (5, 6, 6, 6, 2, 7),
    'V175': (6, 6, 6, 6, 20, 25),
    'V175B': (7, 6, 6, 6, 56, 61),
    'V176': (6, 5, 6, 6, 83, 88),
    'V176B': (7, 5, 6, 6, 51, 56),
    'V177': (7, 6, 6, 6, 53, 58),
    'V177B': (8, 6, 6, 6, 44, 49),
}
# Book filename, clause page and searchable phrase on the primary leaf.
# The two raster-only sources are checked by their file digests and page pairs.
READINGS = {
    'V020': ('previous1', 33, '99次加法'),
    'V048': ('water-full', 21, None),
    'V157': ('b22', 43, '用轮带动轴转动时'),
    'V158': ('b10', 36, '墨子与小孔成像'),
    'V173': ('b35', 91, '苍耳'),
    'V173B': ('b35', 91, '模型的稳定性'),
    'V174': ('b34', 13, '单元评价'),
    'V174B': ('b10', 13, '水蒸发快慢研究计划'),
    'V175': ('b11', 85, None),
    'V175B': ('b34', 85, '滨海砂矿'),
    'V176': ('b70', 44, '风力发电'),
    'V176B': ('b34', 44, '宝贵的能源'),
    'V177': ('b35', 74, '天问一号'),
    'V177B': ('lc', 74, '月球车'),
}
# Mark the correct reasoning even if the option positions change.
ANSWERS = {
    'V020': ('79 次加法、1 格', '只有乙多用 40 格'),
    'V048': ('230、3031、330', '还需10月实测总数'),
    'V157': ('三次所需的拉力都较小', '原来那组钩码和同一根小轴'),
    'V158': ('在蓝点的像下方', '高处的灯'),
    'V173': ('勾住纤维圈', '重复测拉力'),
    'V173B': ('收集到的漏水量', '抗风表现还需另测'),
    'V174': ('比较相等时段的温差', '陌生表独立说明'),
    'V174B': ('改变什么、保持哪些条件相同', '用清单查漏并记录原因'),
    'V175': ('生物、能源', '有生物资源但禁捕'),
    'V175B': ('海盐和滨海砂矿', '只有乙格能确认正在采油'),
    'V176': ('能源是风能', '能源仍是地热能'),
    'V176B': ('太阳能 → 光伏板 → 小灯', '分别是水能和风能'),
    'V177': ('哈勃在地球轨道上', '甲为环绕观测，乙为地表巡视'),
    'V177B': ('航天员登船、在轨工作', '甲是地面遥控的无人巡视'),
}
DIGESTS = {
    'it/previous1.pdf': '17580a42456c10310186ccec37e9cd490d7beb7189a9805b6f64525729dd4239',
    'gov/water-full.pdf': '7df7df6ef6f71dd5a007da06e69843ce799fd48acf48d838e7acadcd3c43fa8c',
    'main/b10.pdf': '8f33c339a17ec9f7b377c7ffb24d086a97838b27749770fd816321bd8b6bdfad',
    'main/b11.pdf': 'c2d57ebc3cb8e649053024a1442fac35365845b123ab47686a660b32584301b2',
    'main/b22.pdf': '658447ab9d4be3f9685db7fdf54bdccdd7a22bd452eca9cb7187b8d050ad59dd',
    'main/b34.pdf': 'bdc4fca63bd27d32082f5096b9fbc52d064a92c5b531f2de22f2cab9d7effebe',
    'main/b35.pdf': 'ae7cd1b5c124e74cee8579330941129af9685a0a1f7cca81664a191ad4edd9c0',
    'main/b70.pdf': '68cc055e42c3afed8f1ee8f0676422f74e970224b242dce192f1436c3e329371',
    'main/lc.pdf': '96ed4485a7a6455b11fb76dbcc9743d66924f5eecac703caa67bb2875e1e658c',
}


def load(path):
    return json.loads(path.read_bytes())


class SupplementaryReadings(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = load(HERE / 'pages.json')
        cls.gaps = {g['id']: g for g in load(HERE.parent / 'R789/remaining.json')}
        cls.topics, cls.bank, cls.rules = {}, {}, {}
        cls.bindings, cls.assigned = defaultdict(list), defaultdict(list)
        cls.ids = []
        for stem in ('science', 'geography', 'information-technology-senior'):
            pack = load(ROOT / f'content/subjects/{stem}.json')
            for topic in pack['topics']:
                cls.topics[topic['id']] = topic
                for i, ed in enumerate(topic['editions']):
                    for qid in ed.get('diagnostic_questions', []):
                        if '.r790-' in qid:
                            cls.bindings[qid].append((topic['id'], i))
            for q in pack['questions']:
                if '.r790-' in q['id']:
                    cls.ids.append(q['id'])
                    cls.bank[q['id']] = q
            for standard, clauses in load(ROOT / f'content/standards/{stem}.json').items():
                for clause in clauses:
                    key = standard, clause['section']
                    cls.rules[key] = clause
                    for qid in clause['questions']:
                        if '.r790-' in qid:
                            cls.assigned[qid].append(key)

    def test_original_and_supplementary_slots(self):
        self.assertEqual([row['id'] for row in self.rows], list(CASES))
        self.assertEqual(len(self.gaps), 142)
        self.assertEqual(len({row['original'] for row in self.rows}), 9)
        for row in self.rows:
            with self.subTest(code=row['id']):
                i, main, start, end, printed, leaf = CASES[row['id']]
                self.assertEqual(row['original'], row['id'][:4])
                gap = self.gaps[row['original']]
                topic = self.topics[gap['topic']]
                self.assertEqual((row['topic'], row['topic_grade'], row['title'], row['subject']),
                                 (topic['id'], topic['grade'], topic['title'], topic['subject']))
                self.assertEqual((row['index'], row['topic_grade'], row['grade'], row['end_grade']),
                                 (i, main, start, end))
                old = [e for e in before_r792(topic)[:i] if (e['name'], e['volume'], e['reference']) ==
                       (gap['edition'], gap['volume'], gap['reference'])]
                self.assertEqual(len(old), 3 if row['id'] == 'V048' else 1)
                self.assertNotEqual((row['name'], row['volume']), (gap['edition'], gap['volume']))
                self.assertNotEqual(row['reference'], gap['reference'])
                self.assertIs(row['new'], True)
                self.assertIs(row['counts_as_original_page'], False)
                self.assertNotIn('items', row)
                self.assertTrue(row['reason'].strip())
                self.assertEqual(row['band'], '小学' if end == 6 else '高中')
                if gap['kind'] == 'standard':
                    self.assertFalse(old[0].get('diagnostic_questions'))
                    self.assertEqual(old[0]['grade'], 8 if row['id'] in ('V157', 'V158') else main)
                ed = topic['editions'][i]
                for field in ('name', 'volume', 'unit', 'chapter', 'band', 'reference', 'location', 'reader'):
                    self.assertEqual(ed[field], row[field])
                self.assertEqual(ed.get('grade_range', [ed.get('grade')]*2), [start, end])
                self.assertEqual(ed['diagnostic_questions'], row['questions'])
                self.assertEqual((row['format'], row['printed'], row['pdf'], row['leaf']),
                                 ('PDF', printed, leaf, leaf))
                self.assertTrue(has_page(ed))
                self.assertEqual(page_numbers(ed), (str(printed), ''))
                self.assertRegex(ed['location'], rf'PDF(?:文件)?第{leaf}页')
                if row['id'] == 'V048':
                    self.assertIn('11月', row['volume'])
                    self.assertIn('12月', topic['editions'][5]['volume'])
                    self.assertNotEqual(ed['reference'], topic['editions'][5]['reference'])

    def test_bound_pair_and_assigned_clause(self):
        wanted = [q for r in self.rows for q in r['questions']]
        self.assertEqual(len(set(wanted)), 2 * len(CASES))
        self.assertCountEqual(self.ids, wanted)
        self.assertEqual(self.bindings.keys(), set(wanted))
        self.assertEqual(self.assigned.keys(), set(wanted))
        for r in self.rows:
            key = r['standard'], r['section']
            rule = self.rules[key]
            self.assertIn(r['topic'], rule['topics'])
            self.assertEqual(r['standard_pages'], rule['printed_pages'])
            self.assertEqual(r['standard_reference'], rule['reference'])
            self.assertEqual(r['standard_sources'][0]['url'], rule['reference'])
            self.assertEqual([s['printed'] for s in r['standard_sources']], rule['printed_pages'])
            for i, role in enumerate(('basic', 'transfer')):
                qid = f"{r['topic']}.r790-{r['id'].lower()}-{role}"
                with self.subTest(qid=qid):
                    self.assertEqual(r['questions'][i], qid)
                    self.assertEqual(self.bindings[qid], [(r['topic'], r['index'])])
                    self.assertEqual(self.assigned[qid], [key])
                    q = self.bank[qid]
                    self.assertEqual((q['type'], q['topic']), ('choice', r['topic']))
                    self.assertIs(q['textbook_only'], True)
                    self.assertIs(q['transfer'], bool(i))
                    self.assertTrue(all(q[k].strip() for k in ('prompt', 'hint', 'feedback')))
                    count = 4 if r['id'] == 'V020' else 3
                    self.assertEqual(len(q['options']), count)
                    self.assertEqual(len({s.strip() for s in q['options'] if s.strip()}), count)
                    self.assertIs(type(q['correct']), int)
                    marker = ANSWERS[r['id']][i]
                    self.assertEqual([k for k, s in enumerate(q['options']) if marker in s], [q['correct']])

    def test_science_examples_retain_their_source_limits(self):
        rows = {r['id']: r for r in self.rows}
        design = rows['V173B']
        self.assertEqual(design['unit'], '科学擂台 仿生建筑模型')
        self.assertIn('稳定性', design['sources'][0]['locator'])
        self.assertNotRegex(design['sources'][0]['locator'], '防水|抗风')
        self.assertRegex(design['reason'], '防水.*抗风.*课堂')
        self.assertIn('滨海砂矿', rows['V175B']['location'])
        self.assertNotIn('四张卡片', self.bank[rows['V176B']['questions'][0]]['prompt'])
        self.assertIn('火星漫游车和月球车', rows['V177B']['location'])
        self.assertNotIn('航天车', rows['V177B']['sources'][0]['locator'])

    def test_water_totals_and_monthly_denominators(self):
        row, = [r for r in self.rows if r['id'] == 'V048']
        first, second = [self.bank[q] for q in row['questions']]
        self.assertRegex(first['prompt'], r'3261.*230.*330')
        self.assertEqual(first['options'][first['correct']], f'230、{3261-230}、330')
        self.assertIn(str(3261+330), first['feedback'])
        self.assertRegex(second['prompt'], r'3591.*11\.6%.*3\.8个百分点')
        self.assertIn(f'{11.6-3.8:.1f}%', second['options'][second['correct']])

    def test_books_covers_and_standards(self):
        pages = {p['printed']: p for p in load(HERE.parent / 'R759/standard-summary.json')['pages']}
        pdfs = {p['standard']: p for p in load(HERE.parent / 'R759/standards.json')['pdfs']}
        self.assertEqual({row['file'] for row in self.rows}, set(DIGESTS))
        files, leaves = {}, defaultdict(set)
        for r in self.rows:
            with self.subTest(code=r['id']):
                name, clause_page, _ = READINGS[r['id']]
                self.assertEqual(Path(r['file']).stem, name)
                self.assertEqual(r['standard_pages'], [clause_page])
                self.assertEqual(r['sha256'], DIGESTS[r['file']])
                primary = r['sources'][0]
                self.assertEqual((primary['printed'], primary['pdf'], primary['url']),
                                 (r['printed'], r['pdf'], r['reference']))
                base = urldefrag(r['reference']).url
                if name.startswith('b'):
                    self.assertIn('contentId=' + base.rsplit('/', 1)[1], r['reader'])
                self.assertEqual([s['pdf'] for s in r['cover_sources']],
                                 {'previous1': [1, 2], 'water-full': [1], 'lc': [1, 5]}.get(name, [1, 3]))
                extra = {'V157': [(62, 67), (61, 66)], 'V173': [(30, 35)], 'V174B': [(3, 8)],
                         'V175': [(19, 24)], 'V177B': [(45, 50)]}
                self.assertEqual([(s['printed'], s['pdf']) for s in r['sources'][1:]], extra.get(r['id'], []))
                for src in r['sources'] + r['cover_sources']:
                    self.assertEqual(src['sha256'], r['sha256'])
                    self.assertEqual(src['url'], f"{base}#page={src['pdf']}")
                    self.assertGreater(src['pdf'], 0)
                for src in r['standard_sources']:
                    p = src['printed']
                    if r['subject'] == '科学':
                        self.assertEqual(r['standard'], 'moe-science-2025')
                        self.assertIsNone(src.get('pdf'))
                        for k in ('url', 'sha256'):
                            self.assertEqual(src[k], pages[p][k])
                    else:
                        doc = pdfs[r['standard']]
                        self.assertEqual(src['sha256'], doc['sha256'])
                        self.assertEqual(src['pdf'], p + doc['offset'])
                        self.assertEqual(src['url'], doc['url'] + '#page=' + str(src['pdf']))
                for src in r['sources'] + r['cover_sources'] + r['standard_sources']:
                    f = src['file']
                    self.assertRegex(f, r'^(main|it|gov)/[a-zA-Z0-9_-]+\.(pdf|webp)$')
                    self.assertTrue(src['locator'].strip())
                    self.assertEqual(files.setdefault(f, src['sha256']), src['sha256'])
                    if src.get('pdf'):
                        leaves[f].add(src['pdf'])
        if not CACHE:
            return
        for f, expected in files.items():
            path = Path(CACHE) / f
            with self.subTest(file=f), path.open('rb') as stream:
                self.assertEqual(hashlib.file_digest(stream, 'sha256').hexdigest(), expected)
                if f in leaves and find_spec('pypdfium2'):
                    import pypdfium2 as pdf
                    with pdf.PdfDocument(path) as doc:
                        self.assertLessEqual(max(leaves[f]), len(doc))
                        for row in self.rows:
                            phrase = READINGS[row['id']][2]
                            if row['file'] == f and phrase:
                                page = doc[row['pdf']-1]
                                text = ''.join(page.get_textpage().get_text_bounded().split())
                                self.assertIn(phrase, text, row['id'])


if __name__ == '__main__':
    unittest.main()
