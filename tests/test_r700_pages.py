"""Check the R700 page pairs and classroom tasks against the catalog and published worksheets."""
from collections import Counter
import hashlib
from pathlib import Path
import runpy
import unittest
from zipfile import ZipFile

from export_page_batch import read, reviewed_pairs
from r761_placements import before_r786

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R700'
BEFORE = HERE.parent / 'R699'
VERIFY = runpy.run_path(str(HERE / 'verify.py'))


def question_ids(path):
    with ZipFile(path) as z:
        return Counter(r[0] for name in z.namelist() if name.endswith('/student/题目.csv')
                       for r in VERIFY['rows'](z, name[:-4]))


class PageReview(unittest.TestCase):
    def test_fourth_and_fifth_grade_and_science_pages(self):
        new = read(HERE / 'new.json')
        others = read(HERE / 'others.json')
        records = list(reviewed_pairs(new + others))
        self.assertEqual(len(records), 91)
        for p, pair, guide in records:
            self.assertEqual(guide[12:14], [q['id'] for q in pair])
            self.assertTrue(p['grade_note'])
            for q in pair:
                self.assertEqual(bool(q.get('textbook_only')), p in others)
        for grade, subject, offset, numbers in [
                (4, '数学', 6, [7, 16, 27, 30, 34, 36, 41, 50, 54, 60, 62, 65, 70, 79, 84, 92]),
                (4, '英语', 6, [11, 14, 22, 25, 30, 36, 44, 47, 52, 59, 66, 72, 81, 88, 92, 95]),
                (5, '数学', 6, [4, 9, 19, 27, 31, 34, 36, 38, 40, 47, 53, 55, 65, 69, 73, 83, 92, 97, 98, 104]),
                (5, '英语', 6, [8, 11, 14, 16, 23, 26, 33, 36, 44, 47, 50, 54, 56, 64, 70, 73, 84, 87, 92, 95])]:
            group = [p for p in new if p['subject'] == subject and p['grade'] == grade]
            self.assertEqual([p['printed'] for p in group], numbers)
            for p in group:
                self.assertEqual((p['grade'], p['topic_grade'], p['volume']), (grade, grade, '四年级下册' if grade == 4 else '五年级下册'))
                self.assertEqual(p['leaf'], p['printed'] + offset)
                self.assertTrue(p['reference'].endswith(f"/{p['leaf']}.jpg"))
                self.assertTrue(p['standard_reference'].endswith(f"#page={p['standard_start'] + 3}"))
                self.assertEqual(p['standard_start'], p['standard_pages'][0])
                self.assertEqual(p['section'], p['route_section'])
                self.assertEqual(p['questions'], p['route_questions'])

    def test_edition_only_science_does_not_move_the_main_grade(self):
        science = [p for p in read(HERE / 'others.json') if p['subject'] == '科学']
        self.assertEqual(Counter((p['grade'], p['topic_grade']) for p in science),
                         {(2, 2): 6, (2, 4): 1, (5, 3): 3, (5, 5): 2, (5, 6): 3})
        changes = {p['topic']: p for p in read(HERE / 'changes.json')}
        self.assertEqual(Counter(p['volume'] for p in science),
                         {'二年级上册': 1, '二年级下册': 6, '五年级上册': 4, '五年级下册': 4})
        topics = {t['id']: t for t in read(ROOT / 'content/subjects/science.json')['topics']}
        for p in science:
            row = changes.pop(p['topic'])
            offset = 2 if p['volume'] == '二年级下册' else 3 if '2017' in p['name'] else 5
            self.assertEqual(p['leaf'], p['printed'] + offset)
            self.assertTrue(p['reference'].endswith(f"#page={p['leaf']}"))
            self.assertTrue(p['original_standard_pages'] and p['classroom_observation'])
            self.assertEqual(row['current']['diagnostic_questions'], p['questions'])
            self.assertNotIn('diagnostic_questions', row['previous'])
            editions = before_r786(topics[p['topic']])
            self.assertIn(row['current'], editions)
            if p['volume'] == '五年级下册':
                self.assertTrue(row['retained_lesson'])
                self.assertIn(row['previous'], editions)
                self.assertEqual(row['previous']['chapter'], row['current']['chapter'].split(' · ')[0])
        self.assertFalse(changes)
        pending = read(HERE / 'deferred.json')
        self.assertEqual({p['topic'] for p in pending}, {
            'science.floating-object-shape', 'science.solid-sink-float-equal-size-test',
            'science.water-downhill-route', 'science.moon-reflected-light',
            'science.layer-order-disturbance-check', 'science.light-level-falloff-same-sensor',
            'science.mirror-image-depth-symmetric-model',
            'science.prepared-micrograph-current-vs-independent-motion'})
        for p in pending:
            self.assertNotIn(p['topic'], {r['topic'] for r in science})
            self.assertNotIn('diagnostic_questions', p['edition'])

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
        topics = {t['id']: t for t in read(ROOT / 'content/subjects/math.json')['topics']}
        self.assertEqual(sum('mirror' in change for change in changes), 1)
        for change in changes:
            before, after = change['previous'], change['current']
            self.assertNotEqual(before['location'], after['location'])
            self.assertEqual(dict(before, location=after['location']), after)
            page = pages[change['topic']]
            self.assertEqual(after['location'], page['location'])
            self.assertEqual(after['diagnostic_questions'], page['questions'])
            editions = topics[change['topic']]['editions']
            self.assertIn(after, editions)
            if 'mirror' in change:
                for key in ('previous', 'current'):
                    self.assertEqual(change['mirror'][key], dict(change[key], name='人教版（旧版）'))
                self.assertIn(change['mirror']['current'], editions)
                self.assertNotIn(change['mirror']['previous'], editions)

    def test_revised_book_anchors_and_cuboid_wording(self):
        math = read(ROOT / 'content/subjects/math.json')
        english = read(ROOT / 'content/subjects/english-primary.json')
        topics = {p['id']: p for p in math['topics'] + english['topics']}
        for change in read(HERE / 'fixes.json'):
            if change['previous']['grade'] != 5:
                continue
            editions = topics[change['topic']]['editions']
            self.assertIn(change['current'], editions)
            self.assertNotIn(change['previous'], editions)
            self.assertEqual(change['previous']['diagnostic_questions'], change['current']['diagnostic_questions'])
        edit = read(HERE / 'question-fix.json')
        self.assertEqual(edit['current'], dict(edit['previous'], prompt=edit['current']['prompt']))
        self.assertIn(edit['current'], math['questions'])

    def test_beijing_decimal_placement_preserves_integer_book(self):
        fix = read(HERE / 'placement-fix.json')
        source = read(ROOT / 'content/subjects/math.json')
        topics = {p['id']: p for p in source['topics']}
        old = topics[fix['old']['topic']]['editions']
        self.assertNotIn(fix['old']['edition'], old)
        self.assertIn(fix['new']['edition'], topics[fix['new']['topic']]['editions'])
        self.assertTrue(any(e['volume'] == '四年级上册' and
                            e.get('diagnostic_questions') == fix['old']['edition']['diagnostic_questions']
                            for e in old))

    def test_book_specific_english_pairs(self):
        source = read(ROOT / 'content/subjects/english-primary.json')
        topics = {p['id']: p for p in source['topics']}
        for change in read(HERE / 'fixes.json'):
            if change['previous']['grade'] != 4:
                continue
            editions = topics[change['topic']]['editions']
            self.assertIn(change['current'], editions)
            self.assertNotIn(change['previous'], editions)
            self.assertTrue(any(e.get('diagnostic_questions') == change['previous']['diagnostic_questions']
                                for e in editions))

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
        grades = HERE / 'Knowhow-R700-grades-1-9.zip'
        VERIFY['main'](HERE / 'Knowhow-R700-handoff.zip', HERE / 'Knowhow-R700-grade-routes.zip',
                       grades, BEFORE / 'Knowhow-R699-grade-routes.zip')
        expected = question_ids(BEFORE / 'Knowhow-R699-grades-1-9.zip')
        expected.update(q for p in read(HERE / 'new.json') for q in p['questions'])
        self.assertEqual(question_ids(grades), expected)


if __name__ == '__main__':
    unittest.main()
