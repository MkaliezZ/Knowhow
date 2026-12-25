"""Check the grade actually offered, its sources and the worksheet answer keys."""
import csv
import hashlib
import io
import re
import unittest
from zipfile import ZipFile

from grade_nine_routes import CONTENT, read
from export_core_practice import question_rows
from export_grade_practice import curriculum_entries

HERE = CONTENT.parent / 'handoff/R716'


def rows(z, name):
    with io.TextIOWrapper(z.open(name + '.csv'), encoding='utf-8-sig', newline='') as stream:
        return list(csv.reader(stream))[1:]


class TextbookPractice(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.pages = read(HERE / 'math.json')
        cls.math = read('subjects/math.json')
        cls.questions = {r['id']: r for r in cls.math['questions']}
        cls.topics = {r['id']: r for r in cls.math['topics']}
        cls.standards = {r['section']: r for r in read('standards/math.json')['moe-math-2025']}
        cls.entries = curriculum_entries()
        cls.graph = {}
        cls.levels = {}
        for name in ['curriculum', 'subjects/chinese', 'subjects/english-primary', 'subjects/math']:
            data = cls.math if name == 'subjects/math' else read(name + '.json')
            cls.graph.update({frozenset((e['prerequisite'], e['unlocks'])): e['reason'] for e in data['links']})
            cls.levels.update({t['id']: (t['subject'], t['grade']) for t in data['topics']})
        cls.z = ZipFile(HERE / 'Knowhow-R716-grades-1-9.zip')
        cls.addClassCleanup(cls.z.close)

    def test_earlier_book_assignments_and_independent_keys(self):
        expected = {
            (1, 11): ['4面', '7 颗'], (1, 26): ['52', '60 支'], (1, 28): ['100 根', '百位'],
            (1, 33): ['乙盒', '各队散着的面数'], (1, 59): ['7 的正下方', '50'],
            (1, 73): ['先算小林参加了几次', '科普书的本数'], (1, 79): ['20 枚', '付 3 枚'],
            (6, 26): ['24 张', '45 袋'],
        }
        current = read('practice/volume-pairs.json')[:len(self.pages)]
        self.assertEqual(current, [{k: dict(p, subject='数学')[k] for k in row}
                                   for row, p in zip(current, self.pages, strict=True)])
        new = set()
        for p in self.pages:
            key, ids, grade = p['topic'], p['diagnostic_questions'], p['grade']
            t = self.topics[key]
            self.assertEqual(t['grade'], p['topic_grade'])
            self.assertEqual(len([e for e in t['editions'] if e.items() <= p.items()]), 1)
            self.assertIn(f"第{p['printed']}页", p['chapter'])
            entry = self.standards[p['section']]
            self.assertIn(key, entry['topics'])
            self.assertTrue(set(ids) <= set(entry['questions']))
            self.assertTrue(p['section'].startswith('第一学段' if grade == 1 else '第三学段'))
            correct = expected.pop((grade, p['printed']))
            for mode, (qid, result) in enumerate(zip(ids, correct, strict=True)):
                q = self.questions[qid]
                self.assertEqual((q['topic'], bool(q.get('transfer'))), (key, bool(mode)))
                self.assertEqual(q['options'][q['correct']], result)
                if qid not in p['previous']:
                    new.add(qid)
                    self.assertTrue(q['textbook_only'])
                if grade == 1:
                    text = ' '.join([q['prompt'], *q['options'], q['feedback'], q['hint']])
                    self.assertNotRegex(text, r'[×÷]|千|万')
                    self.assertLessEqual(max(map(int, re.findall(r'\d+', text)), default=0), 100)
            for old in p['previous']:
                self.assertIn(old, self.questions)
            for kind in ['same', 'cross']:
                peer = p[kind]
                subject, level = self.levels[peer]
                self.assertLessEqual(level, grade)
                self.assertEqual(subject == '数学', kind == 'same')
                self.assertTrue(self.graph[frozenset((key, peer))])
        self.assertFalse(expected)
        self.assertEqual(len(new), 14)

    def test_history_preserves_pending_answers(self):
        history = read('question-history.json')
        for r in read(HERE / 'revisions.json'):
            q = self.questions[r['id']]
            original = history[r['id']][r['prior_revision']]
            self.assertNotEqual(original, q)
            self.assertEqual(r['revision'], r['prior_revision'] + 1)
            for item in (original, q):
                self.assertEqual(item['topic'], r['topic'])
            self.assertEqual(question_rows(original, 1, '', '', '')[1], question_rows(q, 1, '', '', '')[1])

    def test_packaged_files_match_published_checksums(self):
        state = read(HERE / 'state.json')
        with ZipFile(HERE / 'Knowhow-R716-handoff.zip') as supplement:
            self.assertEqual(supplement.read('state.json'), (HERE / 'state.json').read_bytes())
            packages = {'Knowhow-R716-grades-1-9.zip', 'Knowhow-R716-grade-routes.zip'}
            self.assertEqual(set(state['sha256']), packages | (set(supplement.namelist()) - {'state.json'}))
            for name, digest in state['sha256'].items():
                with self.subTest(file=name):
                    data = self.z.read(name) if name.startswith('grade-') else (HERE / name).read_bytes()
                    self.assertEqual(hashlib.sha256(data).hexdigest(), digest)
                    if name not in packages:
                        self.assertEqual(supplement.read(name), data)

    def test_supplement_and_main_questions_are_disjoint(self):
        main = {q[0] for name in self.z.namelist() if name.endswith('/student/题目.csv')
                for q in rows(self.z, name[:-4])}
        self.assertEqual(len(main), 23127)
        extra = set()
        for grade in [1, 6]:
            root = f'grade-{grade}/数学/'
            student = rows(self.z, root + 'student/分册补充题')
            teacher = rows(self.z, root + 'teacher/分册补充答案')
            sources = rows(self.z, root + 'teacher/分册补充出处')
            pages = [p for p in self.pages if p['grade'] == grade]
            self.assertEqual(len(student), 2 * len(pages))
            for p, r in zip(pages, sources, strict=True):
                self.assertEqual(r[9:11], [p['reference'], p['section']])
                self.assertEqual(r[13], self.entries['数学', p['section']][2])
                self.assertEqual(r[14:16], p['diagnostic_questions'])
                self.assertEqual([r[16], r[20]], [p['same'], p['cross']])
            for task, key in zip(student, teacher, strict=True):
                q = self.questions[key[0]]
                topic = self.topics[q['topic']]
                exercise, solution = question_rows(q, topic['grade'], topic['title'], '', '')
                self.assertEqual(task, [str(grade), *map(str, exercise)])
                self.assertEqual(key, list(map(str, solution)))
                extra.add(key[0])
        self.assertTrue(main.isdisjoint(extra))
        self.assertEqual(len(extra), 16)

    def test_grade_two_teachers_read_both_scripts(self):
        cards = read('practice/grade-two-listening.json')
        with (HERE / 'english.csv').open(encoding='utf-8-sig', newline='') as stream:
            evidence = list(csv.DictReader(stream))
        root = 'grade-2/英语/'
        tasks = rows(self.z, root + 'student/听说任务')
        answers = rows(self.z, root + 'teacher/听说任务参考')
        origins = {r[0]: r for r in rows(self.z, root + 'teacher/同页选练')}
        observations = {r['topic']: r for r in read('practice/english-preparatory-topics.json')}
        self.assertEqual((len(cards), len({r['topic'] for r in cards}), len(tasks), len(answers)), (14, 14, 28, 28))
        self.assertEqual(len({r[3] for r in answers}), 28)
        for n, (card, e) in enumerate(zip(cards, evidence, strict=True)):
            key = card['topic']
            self.assertEqual(card['id'], f'EN2L-{n + 1:02d}')
            self.assertEqual((key, card['id']), (e['topic'], e['id']))
            self.assertEqual(origins[key][11], e['reference'])
            self.assertEqual(origins[key][-2:], [e['basic'], e['transfer']])
            self.assertEqual(observations[key]['section'], e['section'])
            for offset, (mode, label) in enumerate([('basic', '基础'), ('transfer', '迁移')]):
                row = n * 2 + offset
                item = card[mode]
                self.assertEqual(tasks[row], [card['id'], label, item['prompt']])
                self.assertNotIn(item['script'], item['prompt'])
                self.assertEqual(answers[row][:8], [card['id'], label, item['teacher'], item['script'],
                                                    item['model'], card['rubric'], '', key])
                self.assertEqual(answers[row][12:15], [e['reference'], e['section'], e['standard_reference']])
