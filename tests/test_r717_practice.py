"""Check R717 grade, book, outcome, answer keys and independent download integrity."""
from collections import Counter
from copy import deepcopy
import hashlib
import re
import runpy
import unittest
from zipfile import ZipFile

from check_r717_sessions import RECORD, records
from export_core_practice import question_rows
from export_grade_practice import volume_page
from grade_nine_routes import CONTENT, SOURCES, read


VERIFY = runpy.run_path(str(RECORD / 'verify.py'))
FULL = RECORD / 'Knowhow-R717-grades-1-9.zip'
PACK = RECORD / 'Knowhow-R717-handoff.zip'


class BookPractice(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.new = read(RECORD / 'topics.json')
        cls.pairs = read(RECORD / 'pairs.json')
        cls.topics, cls.questions, cls.links = {}, {}, {}
        cls.outcomes = {}
        for subject, (file, source) in SOURCES.items():
            for entry in read(f'standards/{file}.json')[source]:
                cls.outcomes[subject, entry['section']] = entry
        wanted = {k for p in cls.pairs + cls.new for k in [p['topic'], p['same'], p['cross']]}
        for path in [CONTENT / 'curriculum.json', *sorted((CONTENT / 'subjects').glob('*.json'))]:
            graph = read(path)
            cls.topics.update((t['id'], t) for t in graph['topics'] if t['id'] in wanted)
            cls.questions.update((q['id'], q) for q in graph['questions'] if q['topic'] in wanted)
            for e in graph['links']:
                if e['prerequisite'] in wanted and e['unlocks'] in wanted:
                    cls.links[frozenset((e['prerequisite'], e['unlocks']))] = e

    def test_all_new_topics_and_selected_pairs(self):
        groups, _ = records()
        self.assertEqual(len(groups), 55)
        self.assertEqual(Counter(t['subject'] for t in self.new), {'数学': 6, '英语': 2})
        self.assertEqual(Counter(t['subject'] for t in self.pairs), {'数学': 22, '英语': 6})
        # R718 and later releases append worksheets after this historical selection.
        supplement = read('practice/volume-pairs.json')[:36]
        self.assertEqual(len(supplement), 36)
        first = read(RECORD.parent / 'R716' / 'math.json')
        self.assertEqual(len(first), 8)
        historical = [dict(p, subject='数学') for p in first] + self.pairs
        fields = ('topic', 'grade', 'subject', 'section', 'diagnostic_questions', 'same', 'cross')
        self.assertEqual(supplement, [{k: p[k] for k in fields} for p in historical])
        added = set()
        for p in self.new + self.pairs:
            grade, subject, key = p['grade'], p['subject'], p['topic']
            topic = self.topics[key]
            ids = p['diagnostic_questions']
            self.assertEqual(topic['grade'], p.get('topic_grade', grade))
            self.assertLessEqual(topic['grade'], 9)
            self.assertEqual(topic['subject'], subject)
            self.assertEqual(topic['title'], p['title'])
            entries = [e for e in topic['editions'] if e.get('diagnostic_questions') == ids
                       and e.get('grade', topic['grade']) == grade and e.get('reference') == p['reference']]
            names = p['editions'] if 'editions' in p else [p['edition']]
            self.assertCountEqual([e['name'] for e in entries], names)
            self.assertRegex(p['sha256'], '^[0-9a-f]{64}$')
            for placement in entries:
                if 'editions' in p:
                    for field in ('volume', 'unit', 'chapter', 'location'):
                        self.assertEqual(placement[field], p[field])
                self.assertIn(str(p['printed']), placement['location'])
            evidence = self.outcomes[subject, p['section']]
            self.assertIn(key, evidence['topics'])
            self.assertTrue(set(ids) <= set(evidence['questions']))
            if subject == '数学':
                stage = '一二三四'[min(3, (grade - 1) // 2)]
                self.assertTrue(p['section'].startswith(f'第{stage}学段'), key)
            for i, qid in enumerate(ids):
                q = self.questions[qid]
                self.assertEqual((q['topic'], bool(q.get('transfer'))), (key, bool(i)))
                if qid not in p.get('previous', []):
                    self.assertNotIn(qid, added)
                    added.add(qid)
                    self.assertEqual(bool(q.get('textbook_only')), 'previous' in p)
            for peer in (p['same'], p['cross']):
                self.assertLessEqual(self.topics[peer]['grade'], grade)
                self.assertEqual(self.topics[peer]['subject'] == subject, peer == p['same'])
                self.assertTrue(self.links[frozenset((key, peer))]['reason'].strip())
        self.assertEqual(len(added), 48)
        edges = read(RECORD / 'links.json')
        self.assertEqual(len(edges), 37)
        for edge in edges:
            self.assertEqual(self.links[frozenset((edge['prerequisite'], edge['unlocks']))], edge)

    def test_second_grade_early_placements_and_grade_nine_boundary(self):
        math = read('subjects/math.json')
        earlier = [(t['id'], tuple(e['diagnostic_questions'])) for t in math['topics'] if t['grade'] > 2
                   for e in t['editions'] if e.get('grade') == 2 and e.get('diagnostic_questions')]
        selected = [p for p in self.pairs if p['grade'] == 2]
        # R723 added two independent units on division in the same second-grade book.
        # Match their exact pairs so each of the 14 historical entries is still required.
        self.assertEqual(len(selected), 14)
        key = 'math.division-sharing-vs-grouping'
        additions = [(key, (f'{key}.r723-unit-{i}-basic', f'{key}.r723-unit-{i}-transfer'))
                     for i in (89, 90)]
        # The short fruit-platter heading now keeps the original basic task
        # but asks a new transfer question about replenishing one material.
        batch = 'math.ratio-batch-limiting-material-and-feasible-scale'
        regular, = [p for p in selected if p['topic'] == batch]
        additions.append((batch, (regular['diagnostic_questions'][0], batch+'.r726-p20-transfer')))
        self.assertEqual(len(earlier), 17)
        self.assertCountEqual(earlier, [(r['topic'], tuple(r['diagnostic_questions'])) for r in selected]
                              + additions)
        for p in selected:
            for qid in p['diagnostic_questions']:
                q = self.questions[qid]
                text = ' '.join([q['prompt'], *q.get('options', ()), q['hint'], q['feedback']])
                self.assertNotRegex(text, '四舍五入|频数|配比|百分比|正比例')
                if p['volume'] == '二年级上册' and p['printed'] <= 26:
                    self.assertNotIn('÷', text)
        page, = [p for p in self.pairs if p['grade'] == 9]
        self.assertEqual(page['topic'], 'math.read-quadratic-sign-through-two-crossings')
        senior = next(t for t in math['topics'] if t['id'] == page['previous_topic'])
        self.assertGreater(senior['grade'], 9)
        self.assertFalse(any(e.get('grade') == 9 and e.get('diagnostic_questions') for e in senior['editions']))
        questions = {q['id']: q for q in math['questions']}
        self.assertTrue(all(questions[q]['topic'] == senior['id'] for q in page['previous']))

    def test_aliases_need_the_same_page_and_same_curriculum_entry(self):
        p = next(r for r in self.pairs if len(r['editions']) > 1)
        topic = deepcopy(self.topics[p['topic']])
        proof = {qid: {(1, p['section'])} for qid in p['diagnostic_questions']}
        page = volume_page(p, topic, self.questions, proof)
        self.assertEqual(page['name'].split('／'), p['editions'])
        with self.assertRaises(ValueError):
            volume_page(dict(p, section='不对应的条目'), topic, self.questions, proof)
        other = next(e for e in topic['editions'] if e['name'] == p['editions'][1]
                     and e.get('diagnostic_questions') == p['diagnostic_questions'])
        other['reference'] = other['reference'].replace('.jpg', '0.jpg')
        with self.assertRaises(ValueError):
            volume_page(p, topic, self.questions, proof)

    def test_math_solutions_in_print_order(self):
        expected = [
            ('3 人', '红花和黄花'), ('4×3', '5×4'), ('其中一盘的桃', '6'), ('放满 5 盒', '每盒 5 支'),
            ('4 个', '6 个间隔，每个 2 米，共 12 米。'), ('每组分到 8 张。', '一共有 6 名分棋子的人。'),
            ('一把3元', '4'), ('4 盒共有多少张。', '先算 5×4，再从总数减 3。'),
            ('每人 3 张', '分给 3 人，剩 2 张'), ('4 盒', '5 个'),
            ('19÷5＝3……4', '对，4×6＋2＝26，且 2 小于 4'), ('4 盘', '5 份需要 15 块饼干，少 1 块'),
            ('28 元', '5 盒'), ('2101', '5201'), ('0、1、2', '2'), ('700', '周六'),
            ('约 400 人', '391 和 412'), ('绕钟面中心顺时针转动', '3'), ('甲', '2 厘米比 10 厘米少，宁宁高'),
            ('6 的下面', '8.7 元'), ('20 克', '偏重'), ('5.6 元', '7.8 元'),
            ('5 个', '只知道已记录的四人平均每人 9 个'), ('甲盒', '只有玩法一'),
            ('0.35＋0.25', '1/2＋1/3'), ('100 千米', '110 千米'), ('12 厘米', '12 厘米'), ('－2 和 5', '1＜x＜6'),
        ]
        with ZipFile(PACK) as z:
            students, answers, guide = (VERIFY['rows'](z, path) for path in VERIFY['SHEETS'])
        math = [r for r in guide if r[2] == '数学']
        for lesson, pair in zip(math, expected, strict=True):
            offset = (int(lesson[0]) - 1) * 2
            for i, correct in enumerate(pair):
                q = self.questions[lesson[11 + i]]
                t = self.topics[q['topic']]
                task, answer = question_rows(q, t['grade'], t['title'], '', '')
                self.assertEqual(students[offset + i][7:12], list(map(str, task[6:11])))
                self.assertEqual(answers[offset + i][1:], list(map(str, answer)))
                self.assertEqual(answers[offset + i][5], correct)

    def test_standalone_guide_links(self):
        raw = 'https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/'
        blob = 'https://github.com/MkaliezZ/Knowhow/blob/main/'
        with ZipFile(PACK) as z:
            for name in ('README.md', 'grammar.md'):
                for link in re.findall(r'\]\(([^)]+)\)', z.read(name).decode()):
                    path = link.partition('#')[0]
                    if path.startswith((raw, blob)):
                        relative = path.removeprefix(raw).removeprefix(blob)
                        self.assertTrue((CONTENT.parent / relative).is_file(), link)
                        if path.endswith('.zip'):
                            self.assertTrue(path.startswith(raw), link)
                    elif path and not path.startswith('https://'):
                        self.assertIn(path, z.namelist(), name)

    def test_downloads_and_source_files(self):
        state = read(RECORD / 'state.json')
        with ZipFile(PACK) as z:
            for name in VERIFY['INFO'] | {'state.json'}:
                self.assertEqual(z.read(name), (RECORD / name).read_bytes())
            for name in z.namelist():
                if name.endswith('.wav'):
                    self.assertEqual(z.read(name), (CONTENT / name.removeprefix('student/')).read_bytes())
        self.assertEqual(set(state['archives']), {FULL.name, 'Knowhow-R717-grade-routes.zip'})
        for name, digest in state['archives'].items():
            self.assertEqual(hashlib.sha256((RECORD / name).read_bytes()).hexdigest(), digest)
        prior = RECORD.parent / 'R716/Knowhow-R716-grades-1-9.zip'
        VERIFY['verify'](PACK, FULL, prior)
