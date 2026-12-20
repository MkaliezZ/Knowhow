"""Grade-specific textbook pairs and their curriculum evidence."""
from collections import Counter, defaultdict
from hashlib import sha256
import io
import json
from pathlib import Path
import runpy
import unittest
from urllib.parse import parse_qs, urlsplit
from zipfile import ZipFile

from export_grade_practice import page_pair, shared_rows, standard_rows, write_performance_tasks


ROOT = Path(__file__).resolve().parents[1]
BATCH = ROOT / 'handoff/R687'
VERIFY = runpy.run_path(str(BATCH / 'verify.py'))


def read(path):
    return json.loads(path.read_bytes())


class GradeAlignment(unittest.TestCase):
    def test_pair_preference_never_mixes_placements_or_hides_a_grade_mismatch(self):
        row = ['数学', '4', 't', '', '', '', 'a', 'b', '', '', '', 'a', 'b']
        questions = {qid: {'topic': 't', 'transfer': qid in 'bd'} for qid in 'abcd'}
        evidence = {'c': {(1, 'same title')}, 'd': {(1, 'same title')}, 'a': {(2, 'same title')}}
        self.assertFalse(shared_rows(evidence, 'a', 'd'))
        topic = {'id': 't', 'grade': 4, 'editions': []}

        def add(grade, ids):
            topic['editions'].append(dict(name='人教版', grade=grade, diagnostic_questions=ids,
                                          reference='https://example.org/book.pdf#page=4'))

        add(5, 'cd')
        add(3, 'cd')
        add(4, 'ab')
        add(4, 'c')
        add(4, 'd')
        self.assertEqual(page_pair(topic, questions, row, evidence)[1], ['a', 'b'])
        add(4, 'abcd')
        self.assertEqual(page_pair(topic, questions, row, evidence)[1], ['c', 'd'])

    def test_question_and_topic_must_both_be_listed(self):
        from unittest.mock import patch
        data = [{'section': 'match', 'topics': ['t'], 'questions': ['a', 'b', 'other']},
                {'section': 'wrong topic', 'topics': ['u'], 'questions': ['a', 'b']}]
        with patch('export_grade_practice.read', return_value={'moe-math-2025': data, 'en-comp-2025': data}):
            evidence = standard_rows({'a': {'topic': 't'}, 'b': {'topic': 't'}}, {'t': ['数学']})
        self.assertEqual(shared_rows(evidence, 'a', 'b'), [(0, 'match')])

    def test_replaced_all_previous_fallbacks(self):
        before = ROOT / 'handoff/R686/Knowhow-R686-grades-1-9.zip'
        with ZipFile(before) as z:
            prior = {r[0]: r[4:8] for n in z.namelist() if n.endswith('/同页选练.csv')
                     for r in VERIFY['table'](z, n[:-4]) if r[4:6] != ['同年级', '教材']}
        pages = read(BATCH / 'pages.json')
        self.assertEqual({p['topic']: p['previous'] for p in pages}, prior)
        self.assertEqual(Counter((p['subject'], p['grade']) for p in pages), {
            ('数学', 2): 2, ('数学', 4): 2, ('数学', 5): 5, ('数学', 6): 8, ('数学', 9): 2,
            ('英语', 4): 1, ('英语', 6): 2, ('英语', 9): 2})
        grades = BATCH / 'Knowhow-R687-grades-1-9.zip'
        routes = BATCH / 'Knowhow-R687-grade-routes.zip'
        placements, matches = VERIFY['verify_grades'](grades, pages, routes)
        self.assertEqual((len(placements), len(matches)), (16930, 8465))
        state = read(BATCH / 'state.json')
        for f in [grades, routes, BATCH / 'Knowhow-R687-senior-routes.zip']:
            self.assertEqual(sha256(f.read_bytes()).hexdigest(), state['sha256'][f.name])

    def test_classroom_prompts_and_teacher_materials_are_separate(self):
        cards = read(ROOT / 'content/practice/english-grade-performance.json')
        self.assertEqual(Counter(c['grade'] for c in cards), {3: 1, 4: 1, 5: 6, 6: 5, 7: 4, 8: 4, 9: 2})
        groups = defaultdict(list)
        with ZipFile(BATCH / 'Knowhow-R687-grade-routes.zip') as routes:
            for row in VERIFY['table'](routes, 'grade-routes'):
                groups[int(row[1]), row[0]].append(row)
        output = io.BytesIO()
        with ZipFile(output, 'w') as rebuilt:
            write_performance_tasks(rebuilt, groups)
        with ZipFile(BATCH / 'Knowhow-R687-grades-1-9.zip') as z, ZipFile(output) as rebuilt:
            self.assertEqual(len(rebuilt.namelist()), 14)
            for name in rebuilt.namelist():
                self.assertEqual(z.read(name), rebuilt.read(name))
            for grade in range(3, 10):
                group = [c for c in cards if c['grade'] == grade]
                folder = f'grade-{grade}/英语/'
                tasks = VERIFY['table'](z, folder + 'student/课堂活动')
                notes = VERIFY['table'](z, folder + 'teacher/课堂活动参考')
                for card, task, note in zip(group, tasks, notes, strict=True):
                    self.assertEqual(task, [card['id'], card['title'], card['prompt'], ''])
                    self.assertEqual(note[:2], [card['id'], card['topic']])
                    self.assertEqual(note[3:7], [card[k] for k in ('teacher', 'example', 'observe', 'recheck')])
                    if card['teacher']:
                        self.assertNotIn(card['teacher'], card['prompt'])

    def test_edition_and_evidence(self):
        pages = read(BATCH / 'pages.json')
        targets = {p[k] for p in pages for k in ('topic', 'same', 'cross')}
        questions, topics, edges = {}, {}, {}
        content = ROOT / 'content'
        for file in [content / 'curriculum.json', *sorted((content / 'subjects').glob('*.json'))]:
            pack = read(file)
            topics.update({t['id']: t for t in pack['topics'] if t['id'] in targets})
            questions.update({q['id']: q for q in pack['questions'] if '.r687.' in q['id']})
            for edge in pack['links']:
                a, b = edge['prerequisite'], edge['unlocks']
                if a in targets and b in targets and edge['reason'].strip():
                    edges[frozenset((a, b))] = edge
        self.assertEqual(set(questions), {key for p in pages for key in p['questions']})
        self.assertEqual(sum('figure' in q for q in questions.values()), 10)
        standards = {k: v for name in ('math', 'english')
                     for k, v in read(content / f'standards/{name}.json').items()}
        for p in pages:
            key = p['topic']
            with self.subTest(topic=key):
                t = topics[key]
                self.assertEqual([t['subject'], t['title'], t['grade']], [p['subject'], p['title'], p['grade']])
                e, = [entry for entry in t['editions'] if entry.get('reference') == p['reference']
                      and entry['name'] == p['name'] and entry.get('diagnostic_questions') == p['questions']]
                for field in ['grade', 'band', 'volume', 'unit', 'chapter']:
                    self.assertEqual(e[field], p[field])
                self.assertEqual(parse_qs(urlsplit(e['reader']).query)['contentId'], [p['book']])
                self.assertIn(p['observation'], e['location'])
                self.assertTrue(p['standard_reference'].endswith(f"#page={p['standard_pages'][0]+3}"))
                row, = [r for r in standards[p['standard']] if r['section'] == p['section']]
                self.assertIn(key, row['topics'])
                self.assertTrue(set(p['questions']) <= set(row['questions']))
                for transfer, qid in enumerate(p['questions']):
                    q = questions[qid]
                    self.assertEqual((q['topic'], q['transfer'], q['textbook_only']), (key, bool(transfer), True))
                    self.assertTrue(q['feedback'] and q['hint'] and q['options'][q['correct']])
                for field in ('same', 'cross'):
                    peer = topics[p[field]]
                    self.assertEqual(peer['subject'] == t['subject'], field == 'same')
                    self.assertLessEqual(peer['grade'], p['grade'])
                    edge = edges[frozenset((key, p[field]))]
                    if field == 'cross' and p['new_cross']:
                        self.assertEqual((edge['strength'], edge['unlocks']), ('helpful', key))
