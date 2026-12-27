"""Check the R701 page pairs and classroom tasks against the catalog and published worksheets."""
from collections import Counter
import hashlib
from pathlib import Path
import runpy
import unittest
from zipfile import ZipFile

from export_page_batch import read, reviewed_pairs
from archive_placements import current_science_reference
from r761_placements import before_r783, before_r786

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R701'
BEFORE = HERE.parent / 'R700'
VERIFY = runpy.run_path(str(HERE / 'verify.py'))


def question_ids(path):
    with ZipFile(path) as z:
        return Counter(r[0] for name in z.namelist() if name.endswith('/student/题目.csv')
                       for r in VERIFY['rows'](z, name[:-4]))


class PageReview(unittest.TestCase):
    def test_sixth_grade_and_science_pages(self):
        new = read(HERE / 'new.json')
        science = read(HERE / 'others.json')
        records = list(reviewed_pairs(new + science))
        self.assertEqual(len(records), 53)
        for p, pair, guide in records:
            self.assertEqual(guide[12:14], [q['id'] for q in pair])
            self.assertTrue(p['grade_note'])
            for q in pair:
                self.assertEqual(bool(q.get('textbook_only')), p['subject'] == '科学')
        for subject, offset, numbers in [
                ('数学', 5, [6, 7, 10, 12, 14, 16, 22, 25, 27, 34, 37, 43, 46, 50, 51, 54, 63, 85, 94, 97]),
                ('英语', 4, [2, 4, 8, 10, 12, 15, 18, 20, 22, 26, 28, 30, 34, 36, 38, 41, 43, 47, 48, 52])]:
            group = [p for p in new if p['subject'] == subject]
            self.assertEqual([p['printed'] for p in group], numbers)
            for p in group:
                self.assertEqual((p['grade'], p['topic_grade'], p['volume']), (6, 6, '六年级下册'))
                self.assertEqual(p['leaf'], p['printed'] + offset)
                self.assertTrue(p['reference'].endswith(f"/{p['leaf']}.jpg"))
                self.assertTrue(p['standard_reference'].endswith(f"#page={p['standard_start'] + 3}"))
                self.assertEqual(p['standard_start'], p['standard_pages'][0])
                self.assertEqual(p['section'], p['route_section'])
                self.assertEqual(p['questions'], p['route_questions'])

    def test_edition_only_science_does_not_move_the_main_grade(self):
        science = read(HERE / 'others.json')
        self.assertEqual(Counter(p['topic_grade'] for p in science), {4: 5, 5: 6, 6: 2})
        self.assertEqual(Counter(p['grade'] for p in science), {4: 7, 6: 6})
        self.assertEqual(len({p['topic'] for p in science}), 11)
        changes = {(p['topic'], p['current']['reference']): p for p in read(HERE / 'changes.json')}
        topics = {t['id']: t for path in ['content/subjects/science.json', 'content/curriculum.json']
                  for t in read(ROOT / path)['topics']}
        for p in science:
            row = changes.pop((p['topic'], p['reference']))
            self.assertEqual(p['leaf'], p['printed'] + (3 if '2017' in p['name'] else 5))
            self.assertTrue(p['reference'].endswith(f"#page={p['leaf']}"))
            self.assertTrue(p['original_standard_pages'] and p['classroom_observation'])
            self.assertEqual(row['current']['diagnostic_questions'], p['questions'])
            self.assertNotIn('diagnostic_questions', row['previous'])
            topic = topics[p['topic']]
            self.assertEqual(topic['grade'], p['topic_grade'])
            self.assertIn(row['current'], topic['editions'])
            if row.get('retained_lesson'):
                self.assertIn(row['previous'], before_r786(topic))
        self.assertFalse(changes)

    def test_deferred_are_still_unpaired_in_the_reviewed_volume(self):
        pending = read(HERE / 'deferred.json')
        self.assertEqual(len(pending), 9)
        self.assertEqual(len({p['topic'] for p in pending}), 8)
        topics = {t['id']: t for path in ['content/subjects/science.json', 'content/curriculum.json']
                  for t in read(ROOT / path)['topics']}
        for p in pending:
            book = p['edition']
            self.assertTrue(p['checked'] and p['reason'])
            current = current_science_reference(p['topic'], book)
            self.assertIn(current, before_r783(topics[p['topic']]))
            self.assertNotIn('diagnostic_questions', current)
            self.assertNotIn('diagnostic_questions', book)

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
        self.assertEqual(len(changes), 4)
        self.assertEqual(sum('mirror' in change for change in changes), 2)
        math = {t['id']: t for t in read(ROOT / 'content/subjects/math.json')['topics']}
        for change in changes:
            before, after = change['previous'], change['current']
            self.assertNotEqual(before['location'], after['location'])
            self.assertEqual(dict(before, location=after['location']), after)
            page = pages[change['topic']]
            self.assertEqual(after['location'], page['location'])
            self.assertEqual(after['diagnostic_questions'], page['questions'])
            if 'mirror' in change:
                editions = math[change['topic']]['editions']
                self.assertEqual(change['mirror']['current'], dict(after, name='人教版（旧版）'))
                self.assertIn(change['mirror']['current'], editions)
                self.assertNotIn(change['mirror']['previous'], editions)

    def test_beijing_kitten_correction_keeps_the_original_pair(self):
        change, = read(HERE / 'fixes.json')
        before, after = change['previous'], change['current']
        self.assertTrue(before['location'].startswith('印刷第 8 页'))
        self.assertTrue(after['location'].startswith('印刷第 6 页'))
        self.assertTrue(after['reference'].endswith('/10.jpg'))
        self.assertEqual(after, dict(before, location=after['location']))
        topics = {t['id']: t for t in read(ROOT / 'content/subjects/english-primary.json')['topics']}
        self.assertIn(after, topics[change['topic']]['editions'])
        self.assertNotIn(before, topics[change['topic']]['editions'])

    def test_distinct_inventory_records_with_the_same_title(self):
        audit = read(HERE / 'audit.json')
        self.assertEqual(Counter(p['subject'] for p in audit), {'数学': 7, '英语': 16})
        self.assertEqual(len({p['reference'] for p in audit}), 23)
        self.assertEqual(len({(p['topic'], p['name']) for p in audit}), 22)
        anchor = read(HERE / 'placement-check.json')
        topics = {t['id']: t for t in read(ROOT / 'content/subjects/math.json')['topics']}
        self.assertIn(anchor['edition'], topics[anchor['topic']]['editions'])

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
        grades = HERE / 'Knowhow-R701-grades-1-9.zip'
        VERIFY['main'](HERE / 'Knowhow-R701-handoff.zip', HERE / 'Knowhow-R701-grade-routes.zip',
                       grades, BEFORE / 'Knowhow-R700-grade-routes.zip')
        expected = question_ids(BEFORE / 'Knowhow-R700-grades-1-9.zip')
        expected.update(q for p in read(HERE / 'new.json') for q in p['questions'])
        self.assertEqual(question_ids(grades), expected)


if __name__ == '__main__':
    unittest.main()
