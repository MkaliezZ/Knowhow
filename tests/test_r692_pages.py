"""Cross-check the grade materials, standalone unit and PE selections shipped in R692."""
from collections import Counter
from pathlib import Path
import runpy
import unittest
from zipfile import ZipFile

from export_core_practice import question_rows
from export_english_unit import unit_questions
from export_page_batch import read, reviewed_pairs


ROOT = Path(__file__).resolve().parents[1]
BATCH = ROOT / 'handoff/R692'
VERIFY = runpy.run_path(str(BATCH / 'verify.py'))


class GradePractice(unittest.TestCase):
    def test_math_routes_preserve_prerequisites_and_both_worksheets(self):
        tasks = read(BATCH / 'routes.json')
        VERIFY['review'](BATCH / 'Knowhow-R692-grade-routes.zip',
                         BATCH / 'Knowhow-R692-grades-1-9.zip',
                         BATCH.parent / 'R691/Knowhow-R691-grade-routes.zip', tasks)
        self.assertEqual(Counter(t['grade'] for t in tasks), {4: 117, 5: 90, 6: 81})
        self.assertEqual(Counter(t['peer_subject'] for t in tasks),
                         {'数学': 189, '语文': 37, '英语': 31, '道德与法治': 31})
        self.assertEqual(sum(t['path'][1] != t['peer'] for t in tasks), 5)
        current = {r['id']: r for r in read(ROOT / 'content/practice/grade-review-tasks.json')}
        edges = {(r['prerequisite'], r['unlocks']): r['reason']
                 for r in read(ROOT / 'content/subjects/math.json')['links']}
        for t in tasks:
            self.assertEqual(edges[t['peer'], t['topic']], t['reason'])
            for k, v in current[t['id']].items():
                self.assertEqual(t[k], v)

    def test_math_printed_pages_and_unnumbered_opener(self):
        pages = [t['textbook'] for t in read(BATCH / 'routes.json')]
        self.assertEqual(len({p['reference'] for p in pages}), 283)
        self.assertEqual(len({p['section'] for p in pages}), 80)
        opener, = [p for p in pages if p.get('neighbors')]
        self.assertEqual([p['printed'] for p in opener['neighbors']], [71, 73])
        self.assertEqual((opener['printed'], opener['leaf']), (72, 77))
        self.assertIn('无可见页码', opener['page_basis'])
        for p in pages:
            self.assertTrue(p['reference'].endswith((f"/{p['leaf']}.jpg", f"#page={p['leaf']}")))

    def test_english_unit_matches_question_text_keys_grade_and_recordings(self):
        unit = read(BATCH / 'english.json')
        self.assertEqual(Counter(p['topic_grade'] for p in unit['pages']), {3: 1, 4: 2, 5: 3, 6: 16})
        self.assertEqual(sum(p['section'].startswith('一级 ') for p in unit['pages']), 3)
        with ZipFile(BATCH / 'Knowhow-R692-handoff.zip') as z:
            VERIFY['english_unit'](z, unit)
            for (p, q), row, key in zip(unit_questions(unit), VERIFY['rows'](z, 'student/英语六下'),
                                        VERIFY['rows'](z, 'teacher/英语六下'), strict=True):
                task, solution = question_rows(q, p['topic_grade'], p['title'], '', row[14])
                self.assertEqual(row, list(map(str, task)))
                self.assertEqual(key, list(map(str, solution)))
                if q.get('audio'):
                    self.assertEqual(z.read('student/' + row[14]), (ROOT / 'content/audio' / q['audio']).read_bytes())

    def test_pe_clauses_and_grade_scope(self):
        pages = read(BATCH / 'pages.json')
        self.assertEqual(Counter(p['grade'] for p in pages), {10: 13, 12: 1})
        self.assertEqual(len({p['section'] for p in pages}), 13)
        self.assertEqual(sum(p['new_cross'] for p in pages), 10)
        self.assertEqual(len({p['reference'] for p in pages}), 14)
        with ZipFile(BATCH / 'Knowhow-R692-handoff.zip') as z:
            VERIFY['supplement'](z, pages)
            sheets = {folder: {r[0]: r for r in VERIFY['rows'](z, folder + '/体育与健康')}
                      for folder in ('student', 'teacher')}
            for p, pair, _ in reviewed_pairs(pages):
                self.assertEqual(p['leaf'], p['printed'] + 7)
                self.assertTrue(p['standard_reference'].endswith(f"#page={p['standard_pages'][0] + 3}"))
                for q in pair:
                    task, solution = question_rows(q, p['topic_grade'], p['title'], '', '')
                    self.assertEqual(list(map(str, task)), sheets['student'][q['id']])
                    self.assertEqual(list(map(str, solution)), sheets['teacher'][q['id']])
