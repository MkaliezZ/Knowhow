"""Check the R699 page pairs and classroom tasks against the catalog and published worksheets."""
from collections import Counter
import hashlib
from pathlib import Path
import runpy
import unittest
from zipfile import ZipFile

from export_page_batch import read, reviewed_pairs

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R699'
BEFORE = HERE.parent / 'R698'
VERIFY = runpy.run_path(str(HERE / 'verify.py'))


def question_ids(path):
    with ZipFile(path) as z:
        return Counter(r[0] for name in z.namelist() if name.endswith('/student/题目.csv')
                       for r in VERIFY['rows'](z, name[:-4]))


class PageReview(unittest.TestCase):
    def test_ninth_grade_and_science_pages(self):
        new = read(HERE / 'new.json')
        science = read(HERE / 'others.json')
        records = list(reviewed_pairs(new + science))
        self.assertEqual(len(records), 37)
        for p, pair, guide in records:
            self.assertEqual(guide[12:14], [q['id'] for q in pair])
            self.assertTrue(p['grade_note'])
            for q in pair:
                self.assertEqual(bool(q.get('textbook_only')), p['subject'] == '科学')
        for subject, offset, numbers in [
                ('数学', 9, [16, 29, 35, 55, 75, 93, 102, 116, 140, 145, 160, 169]),
                ('英语', 7, [7, 16, 28, 35, 43, 50, 61, 69, 79, 84, 97, 101, 120, 122, 133, 143])]:
            group = [p for p in new if p['subject'] == subject]
            self.assertEqual([p['printed'] for p in group], numbers)
            for p in group:
                self.assertEqual((p['grade'], p['topic_grade'], p['volume']), (9, 9, '九年级上册'))
                self.assertEqual(p['leaf'], p['printed'] + offset)
                self.assertTrue(p['reference'].endswith(f"/{p['leaf']}.jpg"))
                self.assertTrue(p['standard_reference'].endswith(f"#page={p['standard_start'] + 3}"))
                self.assertEqual(p['standard_start'], p['standard_pages'][0])
                self.assertEqual(p['section'], p['route_section'])
                self.assertEqual(p['questions'], p['route_questions'])

    def test_edition_only_science_does_not_move_the_main_grade(self):
        science = read(HERE / 'others.json')
        self.assertEqual(Counter(p['topic_grade'] for p in science), {1: 2, 2: 5, 3: 1, 5: 1})
        changes = {p['topic']: p for p in read(HERE / 'changes.json')}
        self.assertEqual(Counter(p['volume'] for p in science), {'一年级上册': 6, '一年级下册': 3})
        for p in science:
            row = changes.pop(p['topic'])
            self.assertEqual(p['grade'], 1)
            self.assertEqual(p['leaf'], p['printed'] + (3 if p['volume'] == '一年级上册' else 2))
            self.assertTrue(p['reference'].endswith(f"#page={p['leaf']}"))
            self.assertTrue(p['original_standard_pages'] and p['classroom_observation'])
            self.assertEqual(row['current']['diagnostic_questions'], p['questions'])
            self.assertNotIn('diagnostic_questions', row['previous'])
        self.assertFalse(changes)
        pending = read(HERE / 'deferred.json')
        self.assertEqual({p['topic'] for p in pending}, {
            'science.paper-fiber-water-reform', 'science.track-without-seeing-animal',
            'science.plant-root-anchorage'})
        for p in pending:
            self.assertNotIn(p['topic'], {r['topic'] for r in science})
            self.assertNotIn('diagnostic_questions', p['edition'])

    def test_reciprocal_tasks_use_one_shared_graph_link(self):
        pages = {p['topic']: p for p in read(HERE / 'review.json')}
        self.assertEqual(len(pages), 30)
        links = Counter((e['prerequisite'], e['unlocks'])
                        for e in read(ROOT / 'content/subjects/english-links.json')['links'])
        for key, p in pages.items():
            peer = pages[p['cross']]
            self.assertEqual(peer['cross'], key)
            self.assertNotEqual(peer['subject'], p['subject'])
            self.assertEqual(p['activity'][2:], peer['activity'][2:])
            self.assertEqual(p['previous_route'].count(' → '), 2)
            self.assertEqual(p['route'], key + ' → ' + p['cross'])
            if p['subject'] == '数学':
                self.assertEqual(links[key, p['cross']], 1)
                self.assertEqual(links[p['cross'], key], 0)

    def test_location_corrections_retain_original_questions(self):
        pages = {p['topic']: p for p in read(HERE / 'review.json')}
        changes = read(HERE / 'corrections.json')
        self.assertEqual(len(changes), 5)
        for change in changes:
            before, after = change['previous'], change['current']
            self.assertNotEqual(before['location'], after['location'])
            self.assertEqual(dict(before, location=after['location']), after)
            page = pages[change['topic']]
            self.assertEqual(after['location'], page['location'])
            self.assertEqual(after['diagnostic_questions'], page['questions'])

    def test_reviewed_english_pages_have_direct_textual_evidence(self):
        preferred = [p for p in read(HERE / 'review.json') if 'previous_reference' in p]
        self.assertEqual([(p['printed'], p['leaf']) for p in preferred], [(5, 11), (76, 82)])
        related = {p['reference'] for p in read(HERE / 'related.json')}
        for p in preferred:
            self.assertNotEqual(p['previous_reference'], p['reference'])
            self.assertIn(p['previous_reference'], related)
            self.assertTrue(p['reference'].endswith(f"/{p['leaf']}.jpg"))

    def test_cross_subject_activities(self):
        catalog = {t['id']: t for t in read(ROOT / 'content/practice/grade-review-tasks.json')}
        pages = {p['activity']: p for p in read(HERE / 'new.json') + read(HERE / 'review.json')}
        for task in read(HERE / 'lessons.json'):
            key = task['id']
            page = pages.pop(key)
            self.assertEqual(task, catalog[key])
            self.assertEqual((task['topic'], task['peer']), (page['topic'], page['cross']))
            self.assertTrue(all(task[k].strip() for k in ('mode', 'prompt', 'teacher', 'model')))
        self.assertFalse(pages)

    def test_published_tasks_and_exact_grade_additions(self):
        state = read(HERE / 'state.json')
        for f in HERE.glob('*.zip'):
            if not f.name.endswith('-handoff.zip'):
                self.assertEqual(hashlib.sha256(f.read_bytes()).hexdigest(), state['sha256'][f.name])
        grades = HERE / 'Knowhow-R699-grades-1-9.zip'
        VERIFY['main'](HERE / 'Knowhow-R699-handoff.zip', HERE / 'Knowhow-R699-grade-routes.zip',
                       grades, BEFORE / 'Knowhow-R698-grade-routes.zip')
        expected = question_ids(BEFORE / 'Knowhow-R698-grades-1-9.zip')
        expected.update(q for p in read(HERE / 'new.json') for q in p['questions'])
        self.assertEqual(question_ids(grades), expected)


if __name__ == '__main__':
    unittest.main()
