"""Check the R690 grade tasks, sources and diagnostic sheets against the catalog."""
from collections import Counter
from pathlib import Path
import runpy
import unittest
from zipfile import ZipFile

from export_core_practice import question_rows
from export_grade_practice import page_pair
from export_page_batch import read, reviewed_pairs

ROOT = Path(__file__).resolve().parents[1]
BATCH = ROOT / 'handoff/R690'
VERIFY = runpy.run_path(str(BATCH / 'verify.py'))


class ReviewTasks(unittest.TestCase):
    def test_grade_tasks_and_links(self):
        tasks = read(BATCH / 'routes.json')
        VERIFY['review'](BATCH / 'Knowhow-R690-grade-routes.zip',
                         BATCH / 'Knowhow-R690-grades-1-9.zip',
                         ROOT / 'handoff/R689/Knowhow-R689-grade-routes.zip', tasks)
        current = {t['id']: t for t in read(ROOT / 'content/practice/grade-review-tasks.json')}
        self.assertEqual(Counter(t['mode'] for t in tasks), {'听辨': 12, '读写': 56, '口述与摆物': 19})
        edges = {}
        for pack in ('math', 'english-primary', 'english-junior-grade7',
                     'english-junior-grade8', 'english-junior-grade9'):
            for e in read(ROOT / f'content/subjects/{pack}.json')['links']:
                edges[e['prerequisite'], e['unlocks']] = e['reason']
        for t in tasks:
            with self.subTest(t['id']):
                for field, value in current[t['id']].items():
                    self.assertEqual(value, t[field])
                self.assertEqual(edges[t['prerequisite'], t['unlocks']], t['reason'])
                self.assertRegex(t['textbook']['sha256'], r'^[0-9a-f]{64}$')
                self.assertEqual(t['grade'] == 1, t['subject'] == '数学')

    def test_specific_page_breaks_ties_without_relaxing_grade(self):
        task, = [t for t in read(BATCH / 'routes.json') if t.get('preferred_reference')]
        p = task['textbook']
        self.assertEqual((p['printed'], p['related']['printed']), (20, 21))
        data = read(ROOT / 'content/subjects/english-primary.json')
        topic, = [t for t in data['topics'] if t['id'] == task['topic']]
        questions = {q['id']: q for q in data['questions'] if q['topic'] == topic['id']}
        row = VERIFY['grade_index'](BATCH / 'Knowhow-R690-grade-routes.zip')[topic['id']]
        actual, ids = page_pair(topic, questions, row, preferred=p['reference'])
        self.assertEqual((actual['location'], ids), (p['location'], p['questions']))
        future = dict(actual, reference='https://example.org/new.jpg', grade=7)
        with self.assertRaisesRegex(ValueError, 'Reviewed placement'):
            page_pair(dict(topic, editions=[future, actual]), questions, row, preferred=future['reference'])

    def test_print_and_web_materials(self):
        pages, web = [read(BATCH / name) for name in ('pages.json', 'web.json')]
        self.assertEqual(Counter(p['material_kind'] for p in pages),
                         {'国家平台学生用书': 51, '国家平台教师用书': 38, '补充或跨科读本': 5})
        self.assertEqual(len({p['reference'] for p in pages}), 85)
        self.assertEqual(sum(p['new_cross'] for p in pages + web), 74)
        self.assertEqual(sum(p['new_same'] for p in pages + web), 41)
        self.assertEqual(len(web), 3)
        for p in web:
            self.assertIn('403', p['source_status'])
            self.assertNotIn('printed', p)
            self.assertIn('a2a17347b9619df8728594b17bb83af2a78a7d1e', p['source_reference'])
        for p in pages:
            self.assertTrue(p['standard_pages'])
            self.assertRegex(p['sha256'], r'^[0-9a-f]{64}$')
            if p['subject'] == '艺术':
                self.assertIsNone(p['standard_sha256'])
                self.assertRegex(p['standard_transcription_sha256'], r'^[0-9a-f]{64}$')
        with ZipFile(BATCH / 'Knowhow-R690-handoff.zip') as z:
            VERIFY['supplement'](z, pages, web)
            sheets = {}
            for p, pair, guide in reviewed_pairs(pages + web):
                label = p['subject'] + ('-网页拓展' if p in web else '')
                if label not in sheets:
                    sheets[label] = {s: {r[0]: r for r in VERIFY['rows'](z, f'{s}/{label}')}
                                     for s in ('student', 'teacher')}
                for q in pair:
                    self.assertEqual(bool(q.get('textbook_only')), p in pages)
                    task, answer = question_rows(q, p['topic_grade'], p['title'], '', '')
                    self.assertEqual(list(map(str, task)), sheets[label]['student'][q['id']])
                    self.assertEqual(list(map(str, answer)), sheets[label]['teacher'][q['id']])
