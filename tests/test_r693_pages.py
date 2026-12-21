"""Check R693 paths, grade worksheets and the second-term Grade 9 English supplement."""
from collections import Counter
from pathlib import Path
import runpy
import unittest
from zipfile import ZipFile

from export_core_practice import question_rows
from export_english_unit import placements, unit_questions
from export_grade_practice import page_pair
from export_page_batch import read

ROOT = Path(__file__).resolve().parents[1]
BATCH = ROOT / 'handoff/R693'
PREVIOUS = BATCH.parent / 'R692'
VERIFY = runpy.run_path(str(BATCH / 'verify.py'))


class GradePractice(unittest.TestCase):
    def test_all_previous_three_step_paths_have_a_classroom_task(self):
        tasks = read(BATCH / 'routes.json')
        VERIFY['review'](BATCH / 'Knowhow-R693-grade-routes.zip',
                         BATCH / 'Knowhow-R693-grades-1-9.zip',
                         PREVIOUS / 'Knowhow-R692-grade-routes.zip', tasks)
        self.assertEqual(Counter(t['grade'] for t in tasks), {7: 134, 8: 176, 9: 123})
        self.assertEqual(Counter(t['peer_subject'] for t in tasks),
                         {'数学': 339, '物理': 33, '地理': 20, '生物': 12,
                          '语文': 11, '道德与法治': 9, '英语': 9})
        self.assertEqual(sum(t['path'][1] != t['peer'] for t in tasks), 9)
        current = {t['id']: t for t in read(ROOT / 'content/practice/grade-review-tasks.json')}
        links = {(e['prerequisite'], e['unlocks']): e['reason']
                 for e in read(ROOT / 'content/subjects/math.json')['links']}
        for t in tasks:
            self.assertEqual(links[t['peer'], t['topic']], t['reason'])
            for k, v in current[t['id']].items():
                self.assertEqual(t[k], v)

    def test_unnumbered_math_pages_keep_two_adjacent_images(self):
        pages = {t['id']: t['textbook'] for t in read(BATCH / 'routes.json')}
        self.assertEqual(len({p['reference'] for p in pages.values()}), 377)
        self.assertEqual(len({p['section'] for p in pages.values()}), 119)
        adjacent = {k: p for k, p in pages.items() if p.get('neighbors')}
        self.assertEqual({k: (p['printed'], p['leaf']) for k, p in adjacent.items()},
                         {'MA7-R90': (174, 180), 'MA7-R91': (63, 70), 'MA8-R75': (24, 33),
                          'MA8-R78': (1, 10), 'MA8-R104': (97, 104)})
        for p in adjacent.values():
            self.assertTrue(p['page_basis'])
            for n, delta in zip(p['neighbors'], (-1, 1), strict=True):
                self.assertEqual(n['leaf'], p['leaf'] + delta)
                self.assertEqual(n['reference'], p['reference'].rsplit('/', 1)[0] + f"/{n['leaf']}.jpg")
                self.assertRegex(n['sha256'], '^[a-f0-9]{64}$')

    def test_adding_references_preserves_the_question_inventory(self):
        def ids(path):
            with ZipFile(path) as z:
                return Counter(row[0] for f in z.namelist() if f.endswith('/student/题目.csv')
                               for row in VERIFY['rows'](z, f[:-4]))
        current = ids(BATCH / 'Knowhow-R693-grades-1-9.zip')
        self.assertEqual(len(current), 21105)
        self.assertEqual(current, ids(PREVIOUS / 'Knowhow-R692-grades-1-9.zip'))
        self.assertEqual(set(current.values()), {1})

    def test_reviewed_pairs_cannot_override_grade_or_shared_evidence(self):
        def placement(grade, pair):
            return dict(name='人教版', grade=grade, location='印刷第 5 页', reference='https://example.org/5.jpg',
                        diagnostic_questions=pair)
        first = placement(9, ['a', 'b'])
        other = placement(9, ['c', 'd'])
        topic = dict(id='test', grade=9, editions=[first, other])
        questions = {k: dict(topic='test', transfer=k in 'bd') for k in 'abcd'}
        evidence = {k: {(1, '标准')} for k in 'abcd'}
        row = [''] * 6 + ['a', 'b'] + [''] * 3 + ['a', 'b']
        selected = dict(reference=other['reference'], questions=['c', 'd'])
        self.assertEqual(page_pair(topic, questions, row, evidence, reviewed=selected)[1], ['c', 'd'])
        other['grade'] = 10
        with self.assertRaises(ValueError):
            page_pair(topic, questions, row, evidence, reviewed=selected)
        other['grade'] = 9
        evidence['d'] = {(2, '另一条')}
        with self.assertRaises(ValueError):
            page_pair(topic, questions, row, evidence, reviewed=selected)

    def test_english_book_tasks_keys_recordings_and_corrections(self):
        unit = read(BATCH / 'english.json')
        corrections = read(BATCH / 'corrections.json')
        by_pair = {tuple(p['questions']): p for p in unit['pages']}
        self.assertEqual(len({tuple(c['questions']) for c in corrections}), 26)
        for c in corrections:
            p = by_pair[tuple(c['questions'])]
            for field in ('printed', 'reference', 'topic', 'chapter', 'location'):
                self.assertEqual(c[field], p[field])
            self.assertNotEqual((c['previous_chapter'], c['previous_location']), (p['chapter'], p['location']))
            self.assertTrue(c['reason'])
        with ZipFile(BATCH / 'Knowhow-R693-handoff.zip') as z:
            VERIFY['english_unit'](z, unit)
            for (p, q), row, key in zip(unit_questions(unit), VERIFY['rows'](z, 'student/英语九下'),
                                        VERIFY['rows'](z, 'teacher/英语九下'), strict=True):
                task, answer = question_rows(q, p['topic_grade'], p['title'], '', row[14])
                self.assertEqual(row, list(map(str, task)))
                self.assertEqual(key, list(map(str, answer)))
                if q.get('audio'):
                    self.assertEqual(z.read('student/' + row[14]), (ROOT / 'content/audio' / q['audio']).read_bytes())

    def test_alternate_headings_do_not_mix_pages_or_hide_a_pair(self):
        unit = read(BATCH / 'english.json')
        pages = list(placements(unit))
        self.assertEqual(len(pages), 114)
        self.assertEqual(len({tuple(p['questions']) for p in pages}), 87)
        self.assertEqual(len({(p['topic'], p['chapter']) for p in pages}), 114)
        same_topic = [p for p in unit['pages'] if p['printed'] == 33]
        first, second = same_topic
        self.assertEqual(first['topic'], second['topic'])
        second['chapter'] = first['chapter']
        with self.assertRaises(ValueError):
            list(placements(unit))
        unit = read(BATCH / 'english.json')
        unit['also_in'][0]['source_page'] = 999
        with self.assertRaises(ValueError):
            list(placements(unit))

    def test_grade_nine_hypotheses_use_age_appropriate_evidence(self):
        pages = read(BATCH / 'english.json')['pages']
        guess, = [p for p in pages if p['printed'] == 15 and p['topic_grade'] == 9]
        self.assertEqual(guess['section'], '附录 1 · 表 27 思维品质 · 7–9 年级')
        self.assertEqual(guess['standard_start'], 83)
        self.assertEqual([p['printed'] for p in pages if p['standard'] == 'en-senior-2025'], [15, 15, 27])
