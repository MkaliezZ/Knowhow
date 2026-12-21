"""Check the R698 page pairs and classroom tasks against the catalog and published worksheets."""
from collections import Counter
import hashlib
from pathlib import Path
import runpy
import unittest
from zipfile import ZipFile

from export_page_batch import read, reviewed_pairs

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R698'
BEFORE = HERE.parent / 'R697'
VERIFY = runpy.run_path(str(HERE / 'verify.py'))


def question_ids(path):
    with ZipFile(path) as z:
        return Counter(r[0] for name in z.namelist() if name.endswith('/student/题目.csv')
                       for r in VERIFY['rows'](z, name[:-4]))


class PageReview(unittest.TestCase):
    def test_seventh_grade_and_science_pages(self):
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
                ('数学', 12, [16, 26, 48, 51, 75, 96, 114, 128, 151, 157, 160, 172, 179, 193]),
                ('英语', 7, [10, 15, 28, 34, 46, 51, 65, 67, 79, 87, 107, 121, 133, 142])]:
            group = [p for p in new if p['subject'] == subject]
            self.assertEqual([p['printed'] for p in group], numbers)
            for p in group:
                self.assertEqual((p['grade'], p['topic_grade'], p['volume']), (7, 7, '七年级下册'))
                self.assertEqual(p['leaf'], p['printed'] + offset)
                self.assertTrue(p['reference'].endswith(f"/{p['leaf']}.jpg"))
                self.assertTrue(p['standard_reference'].endswith(f"#page={p['standard_start'] + 3}"))
                self.assertEqual(p['standard_start'], p['standard_pages'][0])
                self.assertEqual(p['section'], p['route_section'])
                self.assertEqual(p['questions'], p['route_questions'])

    def test_edition_only_science_does_not_move_the_main_grade(self):
        science = read(HERE / 'others.json')
        self.assertEqual(Counter(p['topic_grade'] for p in science), {3: 4, 4: 4, 5: 1})
        changes = {p['topic']: p for p in read(HERE / 'changes.json')}
        rock, = [p for p in science if p['printed'] == 10]
        self.assertEqual((rock['grade'], rock['topic_grade']), (3, 5))
        self.assertEqual((rock['original_standard_pages'], rock['standard_pages']), ([49], [79]))
        self.assertIn('第三学段', rock['section'])
        for p in science:
            row = changes.pop(p['topic'])
            self.assertEqual((p['grade'], p['volume']), (3, '三年级下册'))
            self.assertEqual(p['leaf'], p['printed'] + 2)
            self.assertTrue(p['reference'].endswith(f"#page={p['leaf']}"))
            self.assertTrue(p['original_standard_pages'] and p['classroom_observation'])
            self.assertEqual(row['current']['diagnostic_questions'], p['questions'])
            self.assertNotIn('diagnostic_questions', row['previous'])
        self.assertFalse(changes)
        deferred, = read(HERE / 'deferred.json')
        self.assertEqual(deferred['topic'], 'science.side-push-redirects-moving-cart')
        self.assertNotIn(deferred['topic'], {p['topic'] for p in science})
        self.assertNotIn('diagnostic_questions', deferred['edition'])

    def test_reciprocal_tasks_use_one_shared_graph_link(self):
        pages = {p['topic']: p for p in read(HERE / 'review.json')}
        self.assertEqual(len(pages), 24)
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
        self.assertEqual(len(changes), 3)
        for change in changes:
            before, after = change['previous'], change['current']
            self.assertNotEqual(before['location'], after['location'])
            self.assertEqual(dict(before, location=after['location']), after)
            page = pages[change['topic']]
            self.assertEqual(after['location'], page['location'])
            self.assertEqual(after['diagnostic_questions'], page['questions'])
        report = pages['english.procedure-sequence-dependencies']
        self.assertTrue(report['location'].startswith('印刷第 50 页 · Unit 3 Jobs · C · Reading · '))
        self.assertTrue(report['reference'].endswith('/59.jpg'))
        follow_up, = read(HERE / 'related.json')
        self.assertEqual((follow_up['topic'], follow_up['printed']), (report['topic'], 51))
        self.assertEqual(follow_up['reference'], report['reference'].rsplit('/', 1)[0] + '/60.jpg')
        self.assertIn('第 51 页', report['location'])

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
        grades = HERE / 'Knowhow-R698-grades-1-9.zip'
        VERIFY['main'](HERE / 'Knowhow-R698-handoff.zip', HERE / 'Knowhow-R698-grade-routes.zip',
                       grades, BEFORE / 'Knowhow-R697-grade-routes.zip')
        expected = question_ids(BEFORE / 'Knowhow-R697-grades-1-9.zip')
        expected.update(q for p in read(HERE / 'new.json') for q in p['questions'])
        self.assertEqual(question_ids(grades), expected)


if __name__ == '__main__':
    unittest.main()
