"""Grade 5 page practice, earlier readings, and senior politics grade boundaries."""
from collections import Counter
import copy
import csv
import hashlib
import io
from pathlib import Path
import runpy
import unittest
from unittest.mock import patch
from zipfile import ZipFile

from check_r711_sessions import BATCH, content, old_chapters, selections
from export_page_batch import read, reviewed_pairs

ROOT = Path(__file__).resolve().parents[1]
PREVIOUS = BATCH.parent / 'R710'
VERIFY = runpy.run_path(str(BATCH / 'verify.py'))


def sheet(z, name):
    with io.TextIOWrapper(z.open(name + '.csv'), encoding='utf-8-sig', newline='') as stream:
        reader = csv.reader(stream)
        next(reader)
        yield from reader


def question_ids(folder):
    with ZipFile(folder / f'Knowhow-{folder.name}-grades-1-9.zip') as archive:
        return Counter(r[0] for name in archive.namelist() if name.endswith('/student/题目.csv')
                       for r in sheet(archive, name[:-4]))


class PageReview(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.topics, cls.bank = content()
        cls.new = read(BATCH / 'new.json')
        cls.review = read(BATCH / 'review.json')
        cls.other = read(BATCH / 'others.json')
        cls.volumes = read(BATCH / 'state.json')['politics_volumes']

    def test_all_grade_selectors_including_shared_pages(self):
        pages, bank = selections(self.topics, self.bank)
        self.assertEqual(Counter(p['subject'] for p in pages), {'数学': 86, '英语': 69, '思想政治': 45})
        self.assertEqual(len(bank), 380)
        old_chapters(self.topics)

    def test_new_pairs_match_the_live_graph_and_standards(self):
        outputs = list(reviewed_pairs(self.new + self.other))
        self.assertEqual(len(outputs), 116)
        prompts = set()
        for p, pair, guide in outputs:
            with self.subTest(key=p['topic'], page=p['reference']):
                self.assertEqual(guide[12:15], [*p['questions'], '课标题证'])
                self.assertEqual(guide[3:5], [p['topic_grade'], str(p['grade'])])
                self.assertEqual((guide[19], guide[21], guide[25]), (p['subject'], p['same'], p['cross']))
                self.assertNotEqual(guide[23], p['subject'])
                self.assertTrue(guide[22].strip() and guide[26].strip())
                self.assertEqual([bool(q.get('transfer')) for q in pair], [False, True])
                for q in pair:
                    self.assertEqual(bool(q.get('textbook_only')), p['subject'] == '思想政治')
                    self.assertEqual((q['type'], len(q['options']), len(set(q['options']))), ('choice', 3, 3))
                    self.assertIn(q['correct'], range(3))
                    self.assertTrue(all(q[k].strip() for k in ('prompt', 'hint', 'feedback')))
                    prompts.add(q['prompt'])
        self.assertEqual(len(prompts), 232)

    def test_old_topic_questions_and_chapters_survive(self):
        for old in read(BATCH / 'politics-original.json'):
            topic = self.topics[old['topic']]
            self.assertEqual((topic['title'], topic['grade']), (old['title'], old['grade']))
            for entry in old['editions']:
                self.assertIn(entry, topic['editions'])
            for question in old['questions']:
                self.assertEqual(self.bank[question['id']], question)

    def test_cross_readings_keep_their_unassigned_entry(self):
        tasks = read(ROOT / 'content/practice/politics-cross-reading.json')
        self.assertEqual(len(tasks), 18)
        # Check both later placements separately from the five R711 matches.
        additions = {}
        for revision, code, printed in [('R745', 'V099', 40), ('R746', 'V097', 104)]:
            page, = [p for p in read(ROOT / f'handoff/{revision}/pages.json') if p['id'] == code]
            self.assertEqual(page['printed'], printed)
            additions[page['topic'], page['reference']] = page
        shared = 0
        matched = set()
        for row in tasks:
            entries = self.topics[row['topic']]['editions']
            on_page = [e for e in entries if e['volume'] == row['volume'] and
                       e.get('reference') == row['reference']]
            original, = [e for e in on_page if not e.get('diagnostic_questions')]
            self.assertTrue(original['location'])
            if len(on_page) > 1:
                self.assertEqual(len(on_page), 2)
                key = row['topic'], row['reference']
                if key in additions:
                    paired, = [e for e in on_page if e.get('diagnostic_questions')]
                    self.assertEqual(paired['chapter'], additions[key]['chapter'])
                    self.assertEqual(paired['diagnostic_questions'], additions[key]['questions'])
                    self.assertNotIn(key, matched)
                    matched.add(key)
                    continue
                shared += 1
                self.assertTrue(any(p['topic'] == row['topic'] and p['reference'] == row['reference']
                                    for p in self.other))
        self.assertEqual(shared, 5)
        self.assertEqual(len(additions), 2)
        self.assertEqual(matched, additions.keys())

    def test_politics_earlier_grade_requires_a_bridge_and_an_original(self):
        check = VERIFY['politics_check']
        check(self.other, self.volumes)
        for field in ('grade', 'bridge_outcome', 'grade_note', 'new_same', 'new_cross', 'section'):
            changed = copy.deepcopy(self.other)
            early = next(p for p in changed if p['grade'] < p['topic_grade'])
            early[field] = 12 if field == 'grade' else ''
            with self.subTest(field=field), self.assertRaises(ValueError):
                check(changed, self.volumes)
        with self.assertRaises(ValueError):
            check(self.other, self.volumes[:-1])

    def test_both_names_of_the_pep_page_must_keep_q1_and_q3(self):
        check = VERIFY['check_shared']
        check(None)
        shared = read(BATCH / 'math-shared.json')
        shared[1]['edition']['diagnostic_questions'][1] = shared[1]['topic'] + '.q2'
        with patch.dict(check.__globals__, read=lambda k: shared if k == 'math-shared' else read(BATCH / (k + '.json'))):
            with self.assertRaises(ValueError):
                check(None)

    def test_joint_tasks_use_reciprocal_topics_and_a_single_edge(self):
        links = read(ROOT / 'content/subjects/english-links.json')['links']
        activity = {p['activity']: p for p in self.review}
        self.assertEqual(len(activity), 32)
        for number in range(1, 17):
            m, e = [activity[f'{subject}5-G{number:02d}'] for subject in ('MA', 'EN')]
            self.assertEqual((m['topic'], e['topic']), (e['cross'], m['cross']))
            edge, = [r for r in links if {r['prerequisite'], r['unlocks']} == {m['topic'], e['topic']}]
            self.assertEqual(edge['prerequisite'], m['topic'])
            self.assertTrue(edge['reason'].strip())

    def test_classroom_tasks_and_worksheet_routes(self):
        lessons = read(BATCH / 'lessons.json')
        tasks = {t['id']: t for t in read(ROOT / 'content/practice/grade-review-tasks.json')}
        self.assertEqual(len({t['id'] for t in lessons}), 103)
        self.assertEqual([tasks[t['id']] for t in lessons], lessons)
        with ZipFile(BATCH / 'Knowhow-R711-grades-1-9.zip') as z:
            for subject in ('数学', '英语'):
                workbook = {r[0]: r for r in sheet(z, f'grade-5/{subject}/teacher/同页选练')}
                for p in self.new + self.review:
                    if p['subject'] == subject:
                        row = workbook[p['topic']]
                        self.assertEqual(row[6:13], [p[k] for k in VERIFY['PLACEMENT']])
                        self.assertEqual(row[13:], p['questions'])

    def test_preserve_every_previous_question_id(self):
        before, after = question_ids(PREVIOUS), question_ids(BATCH)
        self.assertEqual((len(before), len(after)), (22655, 22797))
        self.assertEqual(set(after.values()), {1})
        self.assertFalse(before - after)
        self.assertEqual(after - before, Counter(q for p in self.new for q in p['questions']))

    def test_release_archive_and_hashes(self):
        state = read(BATCH / 'state.json')
        self.assertEqual(len(state['sha256']), 6)
        self.assertEqual(len(list(BATCH.glob('*.zip'))), 4)
        for path in BATCH.glob('*.zip'):
            if not path.name.endswith('-handoff.zip'):
                self.assertEqual(hashlib.sha256(path.read_bytes()).hexdigest(), state['sha256'][path.name])
        VERIFY['main'](BATCH / 'Knowhow-R711-handoff.zip', BATCH / 'Knowhow-R711-grade-routes.zip',
                       BATCH / 'Knowhow-R711-grades-1-9.zip', PREVIOUS / 'Knowhow-R710-grade-routes.zip')


if __name__ == '__main__':
    unittest.main()
