"""R789: one newly documented original exercise and two independent supplementary readings."""
from collections import defaultdict
import csv
import hashlib
from importlib.util import find_spec
import json
import os
from pathlib import Path
import re
import unittest

from page_reference import has_page, page_numbers


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R789'
CACHE = os.environ.get('R789_EVIDENCE')
# Slot, topic grade, book grade, printed page, PDF leaf, platform slide, curriculum and clause.
CASES = {
    'V051': (7, 12, 12, 13, 15, None, 'moe-senior-geography-2025',
             '高中选修3 · 自然灾害与防治 · 3.3', 20),
    'V135': (4, 8, 8, 120, None, 129, 'moe-biology-2025',
             '生物的多样性 · 2.4.2（第13页）', 13),
    'V205': (1, 6, 12, 59, 59, None, 'moe-science-2025',
             '第三学段 · 印刷第12页 · 学段目标：探究实践（2）', 12),
}
FILES = {
    'phys/flash.pdf': 'd4f504fbad48c739ecf3106dd159db05bd1bb799ebf42a3f666d147ae3816686',
    'phys/geo.pdf': '1f3df5aca5c8d55e8528c6496ab76a7c8c8546424b80402c1f62d2ee88f8df9e',
    'bio/7-1.jpg': 'a03620c20fe015aedcd519a3328e60d8cff7ce4cfc94b2d9837db6cccb3ee5d5',
    'bio/7-3.jpg': 'b6e233cb89d43cae0d1cfcb55fa7598c3cb9b3a17e1aef7044fb2eed2197dbd2',
    'bio/7-129.jpg': '6a3bd32e85354bd2a180ae5528c8b49c0267ccb14e9fe9be034c3ee4bae36cb9',
    'bio/standard.pdf': '7085de949f5431e307d75ec267948ce8743c6a1a4e020fc05f62bc96bd3dc7ad',
}


def load(path):
    return json.loads(path.read_bytes())


class PageQuestions(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = load(HERE / 'pages.json')
        cls.pages = {r['id']: r for r in cls.rows}
        cls.old = load(HERE.parent / 'R785/remaining.json')
        cls.topics, cls.bank, cls.rules = {}, {}, {}
        cls.bindings, cls.clauses = defaultdict(list), defaultdict(list)
        cls.new_ids = []
        for stem in ('geography', 'biology', 'science'):
            pack = load(ROOT / 'content/subjects' / f'{stem}.json')
            for topic in pack['topics']:
                cls.topics[topic['id']] = topic
                for i, ed in enumerate(topic['editions']):
                    for qid in ed.get('diagnostic_questions', []):
                        if '.r789-' in qid:
                            cls.bindings[qid].append((topic['id'], i))
            for q in pack['questions']:
                if '.r789-' in q['id']:
                    cls.new_ids.append(q['id'])
                    cls.bank[q['id']] = q
            for source, clauses in load(ROOT / 'content/standards' / f'{stem}.json').items():
                for rule in clauses:
                    key = source, rule['section']
                    cls.rules[key] = rule
                    for qid in rule['questions']:
                        if '.r789-' in qid:
                            cls.clauses[qid].append(key)

    def test_only_the_original_tide_slot_closes(self):
        self.assertCountEqual([r['id'] for r in self.rows], list(CASES))
        self.assertEqual(len(self.old), 143)
        self.assertEqual(load(HERE / 'remaining.json'), [r for r in self.old if r['id'] != 'V205'])
        gaps = {r['id']: r for r in self.old}
        for code, row in self.pages.items():
            with self.subTest(code=code):
                i, main, grade, printed, pdf, slide, source, section, clause_page = CASES[code]
                gap = gaps[code]
                topic = self.topics[gap['topic']]
                ed = topic['editions'][i]
                self.assertEqual((row['original'], row['topic'], row['title'], row['subject']),
                                 (code, topic['id'], topic['title'], topic['subject']))
                self.assertEqual((row['index'], topic['grade'], row['topic_grade']), (i, main, main))
                self.assertEqual((row['grade'], ed['grade'], row['end_grade']), (grade, grade, grade))
                self.assertEqual(row['band'], '初中' if grade == 8 else '高中')
                self.assertIs(row['counts_as_original_page'], code == 'V205')
                self.assertIs(row['new'], True)
                for field in ('name', 'volume', 'unit', 'chapter', 'reference', 'reader', 'location'):
                    self.assertEqual(row[field], ed[field])
                self.assertEqual(ed['diagnostic_questions'], row['questions'])
                self.assertEqual((row['printed'], row['pdf'], row.get('slide'), row['leaf']),
                                 (printed, pdf, slide, pdf or slide))
                self.assertTrue(has_page(ed))
                self.assertEqual(page_numbers(ed), (str(printed), str(slide or '')))
                primary = row['sources'][0]
                self.assertEqual((primary['printed'], primary['pdf'], primary['url'], primary['sha256']),
                                 (printed, pdf, ed['reference'], row['sha256']))
                self.assertEqual((row['standard'], row['section']), (source, section))
                rule = self.rules[source, section]
                self.assertIn(topic['id'], rule['topics'])
                self.assertEqual(rule['printed_pages'], [clause_page])
                self.assertEqual(row['standard_pages'], rule['printed_pages'])
                self.assertEqual(row['standard_reference'], rule['reference'])
                standard = row['standard_sources'][0]
                self.assertEqual((standard['url'], standard['printed']), (rule['reference'], clause_page))
                self.assertEqual((ed['name'], ed['volume']) == (gap['edition'], gap['volume']), code == 'V205')
                if code != 'V205':
                    original, = [e for e in topic['editions'][:i] if e['reference'] == gap['reference']]
                    self.assertEqual((original['name'], original['volume']), (gap['edition'], gap['volume']))
                    self.assertFalse(has_page(original))
                    self.assertTrue(set(original['diagnostic_questions']).isdisjoint(row['questions']))

    def test_new_pairs_have_one_pool_and_one_curriculum_clause(self):
        wanted = [q for row in self.rows for q in row['questions']]
        self.assertEqual(len(set(wanted)), 6)
        self.assertCountEqual(self.new_ids, wanted)
        self.assertEqual(self.bindings.keys(), set(wanted))
        self.assertEqual(self.clauses.keys(), set(wanted))
        for code, row in self.pages.items():
            topic = row['topic']
            for i, role in enumerate(('basic', 'transfer')):
                qid = f'{topic}.r789-{code.lower()}-{role}'
                self.assertEqual(row['questions'][i], qid)
                self.assertEqual(self.bindings[qid], [(topic, row['index'])])
                self.assertEqual(self.clauses[qid], [(row['standard'], row['section'])])
                q = self.bank[qid]
                self.assertEqual((q['topic'], q['type']), (topic, 'choice'))
                self.assertIs(q['textbook_only'], True)
                self.assertIs(q['transfer'], bool(i))
                self.assertFalse(q.get('preview'))
                self.assertTrue(all(q[f].strip() for f in ('prompt', 'hint', 'feedback')))
                self.assertEqual(len(q['options']), 3)
                self.assertEqual(len(set(v.strip() for v in q['options'] if v.strip())), 3)
                self.assertIs(type(q['correct']), int)
                self.assertIn(q['correct'], range(3))

    def test_preserved_geography_pairs_including_shared_questions(self):
        # R780 repeats a question for each applicable clause. Keep its role and
        # chapter, including the same question used by more than one chapter.
        old = HERE.parent / 'R780'
        slots = defaultdict(dict)
        with (old / 'practice.csv').open(encoding='utf-8-sig', newline='') as f:
            for row in csv.DictReader(f):
                if row['题组'].startswith('G'):
                    pool = slots[row['题组']]
                    self.assertEqual(pool.setdefault(row['类别'], row['题号']), row['题号'])
        self.assertEqual(len(slots), 204)
        uses = []
        with (old / 'review.csv').open(encoding='utf-8-sig', newline='') as f:
            for row in csv.DictReader(f):
                if not row['题组']:
                    continue
                topic = self.topics[row['知识点编号']]
                ed, = [e for e in topic['editions'] if e.get('diagnostic_questions')
                       and (e['volume'], e.get('reader'), e['unit']) ==
                       (row['册名'], row['对应阅读页'], row['章节'])]
                pool = slots.pop(row['题组'])
                self.assertEqual(ed['diagnostic_questions'], [pool['基础'], pool['迁移']])
                uses.extend(ed['diagnostic_questions'])
        self.assertFalse(slots)
        self.assertEqual((len(uses), len(set(uses))), (408, 405))
        self.assertTrue(set(uses).isdisjoint(self.bank))

    def answer(self, code, i, marker):
        q = self.bank[self.pages[code]['questions'][i]]
        self.assertEqual([j for j, v in enumerate(q['options']) if re.search(marker, v)], [q['correct']])
        return q

    def test_drought_baseline_and_overlapping_shortages(self):
        r = self.pages['V051']
        self.assertEqual(r['reader'], 'https://www.drought.gov/sites/default/files/2020-09/'
                                      'NIDIS_LL_FlashDrought_2017_Final_6.6.2019.pdf')
        pages = r['cover_sources'] + r['sources']
        self.assertEqual([(s['printed'], s['pdf']) for s in pages], [(None, 1), (None, 2), (13, 15), (12, 14)])
        for s in pages:
            self.assertEqual(s['url'], r['reader'] + '#page=' + str(s['pdf']))
            self.assertEqual(s['sha256'], FILES['phys/flash.pdf'])
        self.assertIn('Types of drought', r['sources'][0]['locator'])
        self.assertIn('课堂设例', r['location'])
        q = self.answer('V051', 0, '甲地.*降水明显亏缺.*乙地.*同期相当')
        a, normal_a, b, normal_b = map(int, re.findall(r'(\d+)毫米', q['prompt']))
        self.assertLess(b, a)
        self.assertEqual(b, normal_b)
        self.assertLess(a, normal_a)
        self.assertIn(f'{(normal_a-a)/normal_a:.0%}', q['feedback'])
        q = self.answer('V051', 1, '两个月都记水文干旱.*六月.*农业干旱')
        self.assertRegex(q['prompt'], '五月.*明显低于.*仍能满足.*六月.*持续偏低.*不能满足')
        self.assertIn('并存', q['feedback'])

    def test_botanical_garden_and_observation_report(self):
        r = self.pages['V135']
        self.assertIn('978-7-5488-7844-5', r['imprint'])
        self.assertIn('国家植物园', r['location'])
        book_id = '419f1199-3dfc-48fd-816f-76c465725d09'
        self.assertIn(book_id, r['reader'])
        for slide, source in zip((1, 3, 129), r['cover_sources'] + r['sources'], strict=True):
            self.assertEqual(source['slide'], slide)
            self.assertEqual(source['file'], f'bio/7-{slide}.jpg')
            self.assertIsNone(source['pdf'])
            self.assertIn(book_id, source['url'])
            self.assertTrue(source['url'].endswith(f'/transcode/image/{slide}.jpg'))
        basic = self.answer('V135', 0, '迁地保护.*来源.*保存地点')
        self.assertIn('原生境外', basic['prompt'])
        self.assertIn('不能证明', basic['feedback'])
        transfer = self.answer('V135', 1, '时间.*范围.*土坑.*名录.*法规.*核实原因')
        self.assertIn('群聊', transfer['prompt'])
        self.assertIn('不能证明', transfer['feedback'])

    def test_tide_schematic_and_classroom_readings_are_distinct(self):
        r = self.pages['V205']
        change, = [s for s in load(HERE / 'changes.json') if s['subject'] == '科学']
        self.assertEqual((change['topic'], change['index'], change['book'], change['image']),
                         (r['topic'], 1, 1, 59))
        self.assertFalse(change['previous'].get('diagnostic_questions'))
        self.assertEqual(change['current'], self.topics[r['topic']]['editions'][1])
        self.assertEqual(change['previous']['reference'], r['sources'][1]['url'])
        self.assertIsNone(r['sources'][1]['printed'])
        self.assertIn('2.28', r['location'])
        self.assertIn('课堂设例', r['location'])
        inquiry, companion = r['standard_sources']
        self.assertEqual((inquiry['printed'], inquiry['pdf']), (12, None))
        self.assertEqual((companion['printed'], companion['pdf']), (12, 15))
        self.assertNotEqual(companion['url'], r['standard_reference'])
        basic = self.answer('V205', 0, '反复升降')
        self.assertIn('没有钟点', basic['prompt'])
        q = self.answer('V205', 1, '甲日高低差.*比乙日大')
        high, low, high2, low2 = map(int, re.findall(r'(\d+)\s*厘米', q['prompt']))
        a, b = high - low, high2 - low2
        self.assertGreater(high2, high)
        self.assertGreater(a, b)
        self.assertEqual(list(map(int, re.findall(r'\d+', q['options'][q['correct']]))), [a, a-b])
        self.assertIn(f'{b} 厘米', q['feedback'])

    def test_supplement_evidence(self):
        files = {}
        for code in ('V051', 'V135'):
            r = self.pages[code]
            for s in r['cover_sources'] + r['sources'] + r['standard_sources']:
                file = s.get('file', r['file'])
                self.assertEqual(files.setdefault(file, s['sha256']), s['sha256'])
                self.assertTrue(s['locator'].strip())
                if s.get('pdf'):
                    self.assertTrue(s['url'].endswith(f"#page={s['pdf']}"))
        self.assertEqual(files, FILES)
        if not CACHE:
            return
        for file, digest in files.items():
            with self.subTest(file=file), (Path(CACHE) / file).open('rb') as stream:
                self.assertEqual(hashlib.file_digest(stream, 'sha256').hexdigest(), digest)
        if find_spec('pypdfium2'):
            import pypdfium2 as pdf
            checks = [('phys/flash.pdf', 14, ['12 NIDIS', 'at the same time']),
                      ('phys/flash.pdf', 15, ['NIDIS 13', 'Meteorological drought', 'Agricultural drought',
                                             'Hydrological drought', 'Types of drought']),
                      ('phys/geo.pdf', 23, ['20 普通高中地理课程标准', '3.3 分析台风、寒潮、干旱'])]
            for file, leaf, markers in checks:
                with pdf.PdfDocument(Path(CACHE) / file) as doc:
                    page = doc[leaf-1]
                    text = ' '.join(page.get_textpage().get_text_bounded().split())
                    for marker in markers:
                        self.assertIn(marker, text)


if __name__ == '__main__':
    unittest.main()
