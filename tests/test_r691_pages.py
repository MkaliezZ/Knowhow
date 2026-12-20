"""Review R691 links, observation records, edition ranges and archived standards."""
from collections import Counter
from pathlib import Path
import runpy
import unittest
from zipfile import ZipFile

from export_core_practice import question_rows
from export_page_batch import read, reviewed_pairs

ROOT = Path(__file__).resolve().parents[1]
BATCH = ROOT / 'handoff/R691'
VERIFY = runpy.run_path(str(BATCH / 'verify.py'))


class ClassroomEvidence(unittest.TestCase):
    def test_math_links_and_first_observations(self):
        tasks = read(BATCH / 'routes.json')
        VERIFY['review'](BATCH / 'Knowhow-R691-grade-routes.zip',
                         BATCH / 'Knowhow-R691-grades-1-9.zip',
                         ROOT / 'handoff/R690/Knowhow-R690-grade-routes.zip', tasks)
        current = {t['id']: t for t in read(ROOT / 'content/practice/grade-review-tasks.json')}
        data = read(ROOT / 'content/subjects/math.json')
        edges = {(e['prerequisite'], e['unlocks']): e['reason'] for e in data['links']}
        topics = {t['id']: t for t in data['topics']}
        self.assertEqual(Counter(t['grade'] for t in tasks), {2: 48, 3: 49})
        self.assertEqual(sum(t['peer_subject'] != t['subject'] for t in tasks), 7)
        for t in tasks:
            with self.subTest(t['id']):
                for k, value in current[t['id']].items():
                    self.assertEqual(t[k], value)
                self.assertEqual(edges[t['prerequisite'], t['unlocks']], t['reason'])
                p = t['textbook']
                self.assertTrue(any(e.get('reference') == p['reference']
                                    and e['location'] == p['location']
                                    and e.get('diagnostic_questions') == p['questions']
                                    for e in topics[t['topic']]['editions']))
        preface, = [t['textbook'] for t in tasks if t['textbook']['printed'] is None]
        self.assertIn('草莓', preface['location'])
        self.assertEqual(preface['leaf'], 3)
        self.assertTrue(preface['reference'].endswith('#page=3'))

    def test_english_records_distinguish_initial_and_repeat_activity(self):
        records = read(BATCH / 'english.json')
        self.assertEqual(len({t['reference'] for t in records}), 63)
        self.assertEqual(len({t['section'] for t in records}), 11)
        self.assertEqual(len({t['cue'] for t in records}), 82)
        for name in ('cues', 'topics'):
            data = read(ROOT / f'content/practice/english-preparatory-{name}.json')
            self.assertEqual(len(data), 82)
            for t, r in zip(data, records, strict=True):
                self.assertNotEqual(r['cue'], r['recheck'])
                for k, value in t.items():
                    self.assertEqual(value, r[k])
        with ZipFile(BATCH / 'Knowhow-R691-grades-1-9.zip') as z:
            self.assertFalse(any('/student/预备级观察记录' in f for f in z.namelist()))

    def test_student_questions_and_grade_scopes(self):
        pages = read(BATCH / 'pages.json')
        self.assertEqual(len(pages), 204)
        self.assertEqual(len({(p['reference'], p['printed']) for p in pages}), 181)
        self.assertEqual(sum(p['new_cross'] for p in pages), 132)
        self.assertEqual(sum(p['new_same'] for p in pages), 54)
        self.assertEqual(sum(hi - lo + 1 for lo, hi in
                             (p.get('grade_range', [p['grade']] * 2) for p in pages)), 359)
        with ZipFile(BATCH / 'Knowhow-R691-handoff.zip') as z:
            VERIFY['supplement'](z, pages)
            sheets = {folder: {r[0]: r for s in ('艺术', '体育与健康')
                               for r in VERIFY['rows'](z, f'{folder}/{s}')}
                      for folder in ('student', 'teacher')}
            for p, pair, guide in reviewed_pairs(pages):
                for q in pair:
                    task, answer = question_rows(q, p['topic_grade'], p['title'], '', '')
                    self.assertEqual(list(map(str, task)), sheets['student'][q['id']])
                    self.assertEqual(list(map(str, answer)), sheets['teacher'][q['id']])

    def test_senior_arts_preserves_the_archive_version(self):
        pages = [p for p in read(BATCH / 'pages.json') if p['pack'] == 'arts-senior']
        self.assertEqual(len({p['section'] for p in pages}), 28)
        self.assertEqual(Counter(tuple(p['grade_range']) for p in pages), {(10, 12): 18, (11, 12): 45})
        self.assertEqual(len({p['standard_archive_sha256'] for p in pages}), 1)
        for p in pages:
            self.assertEqual(p['grade_range'][0], p['topic_grade'])
            self.assertNotEqual(p['standard_sha256'], p['standard_archive_sha256'])
            self.assertIn('2020年修订', p['standard_file'])
            self.assertTrue(p['standard_reference'].endswith('.zip'))
