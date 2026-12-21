"""Check the R702 page pairs and classroom tasks against the catalog and published worksheets."""
from collections import Counter
import hashlib
from pathlib import Path
import runpy
import unittest
from zipfile import ZipFile

from export_page_batch import read, reviewed_pairs

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R702'
BEFORE = HERE.parent / 'R701'
VERIFY = runpy.run_path(str(HERE / 'verify.py'))


def question_ids(path):
    with ZipFile(path) as z:
        return Counter(r[0] for name in z.namelist() if name.endswith('/student/题目.csv')
                       for r in VERIFY['rows'](z, name[:-4]))


class PageReview(unittest.TestCase):
    def test_seventh_grade_and_guide_pages(self):
        new = read(HERE / 'new.json')
        guides = read(HERE / 'others.json')
        records = list(reviewed_pairs(new + guides))
        self.assertEqual(len(records), 53)
        for p, pair, guide in records:
            self.assertEqual(guide[12:14], [q['id'] for q in pair])
            self.assertTrue(p['grade_note'])
            for q in pair:
                self.assertEqual(bool(q.get('textbook_only')), p['subject'] == '信息科技')
        for subject, offset, numbers in [
                ('数学', 9, [6, 11, 22, 28, 44, 51, 62, 66, 68, 71, 78, 90, 96, 103, 113, 115, 123, 130, 134, 139, 145]),
                ('英语', 7, [10, 12, 17, 22, 33, 35, 46, 53, 58, 65, 71, 82, 86, 94, 100, 104, 118, 124, 137, 140])]:
            group = [p for p in new if p['subject'] == subject]
            self.assertEqual([p['printed'] for p in group], numbers)
            for p in group:
                self.assertEqual((p['grade'], p['topic_grade'], p['volume']), (7, 7, '七年级上册'))
                self.assertEqual(p['leaf'], p['printed'] + offset)
                self.assertTrue(p['reference'].endswith(f"/{p['leaf']}.jpg"))
                self.assertTrue(p['standard_reference'].endswith(f"#page={p['standard_start'] + 3}"))
                self.assertEqual(p['standard_start'], p['standard_pages'][0])
                self.assertEqual(p['section'], p['route_section'])
                self.assertEqual(p['questions'], p['route_questions'])

    def test_edition_only_guides_does_not_move_the_main_grade(self):
        guides = read(HERE / 'others.json')
        self.assertEqual(Counter(p['topic_grade'] for p in guides), {3: 4, 4: 3, 5: 1, 6: 1, 7: 2, 8: 1})
        self.assertEqual(Counter(p['grade'] for p in guides), {3: 2, 4: 3, 5: 4, 6: 1, 8: 2})
        self.assertEqual(len({p['topic'] for p in guides}), 12)
        changes = {(p['topic'], p['current']['reference']): p for p in read(HERE / 'changes.json')}
        topics = {t['id']: t for path in ['content/subjects/information-technology.json']
                  for t in read(ROOT / path)['topics']}
        for p in guides:
            row = changes.pop((p['topic'], p['reference']))
            self.assertEqual(p['slide'], p['printed'] + 1)
            self.assertTrue(p['reference'].endswith(f"/{p['slide']}.jpg"))
            self.assertTrue(p['standard_pages'] and p['classroom_observation'])
            self.assertEqual(row['action'], 'append')
            self.assertEqual(row['current']['diagnostic_questions'], p['questions'])
            self.assertNotIn('diagnostic_questions', row['previous'])
            topic = topics[p['topic']]
            self.assertEqual(topic['grade'], p['topic_grade'])
            self.assertIn(row['current'], topic['editions'])
            self.assertIn(row['previous'], topic['editions'])
        self.assertFalse(changes)

    def test_deferred_are_still_unpaired_in_the_reviewed_volume(self):
        pending = read(HERE / 'deferred.json')
        self.assertEqual(len(pending), 1)
        self.assertEqual(len({p['topic'] for p in pending}), 1)
        topics = {t['id']: t for path in ['content/subjects/information-technology.json']
                  for t in read(ROOT / path)['topics']}
        for p in pending:
            book = p['edition']
            self.assertTrue(p['checked'] and p['reason'])
            self.assertIn(book, topics[p['topic']]['editions'])
            self.assertNotIn('diagnostic_questions', book)
            self.assertEqual(len(p['additional_editions']), 1)
            extra, = p['additional_editions']
            self.assertIn(extra, topics[p['topic']]['editions'])
            self.assertNotIn('diagnostic_questions', extra)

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
        math = {t['id']: t for t in read(ROOT / 'content/subjects/math.json')['topics']}
        for change in changes:
            before, after = change['previous'], change['current']
            self.assertNotEqual(before['location'], after['location'])
            self.assertEqual(dict(before, location=after['location']), after)
            page = pages[change['topic']]
            self.assertEqual(after['location'], page['location'])
            self.assertEqual(after['diagnostic_questions'], page['questions'])
            self.assertIn(after, math[change['topic']]['editions'])
            self.assertNotIn(before, math[change['topic']]['editions'])

    def test_distinct_inventory_records_with_the_same_title(self):
        audit = read(HERE / 'audit.json')
        self.assertEqual(Counter(p['subject'] for p in audit), {'数学': 9, '英语': 15})
        self.assertEqual(len({p['reference'] for p in audit}), 24)
        self.assertEqual(len({(p['topic'], p['name']) for p in audit}), 17)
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
        grades = HERE / 'Knowhow-R702-grades-1-9.zip'
        VERIFY['main'](HERE / 'Knowhow-R702-handoff.zip', HERE / 'Knowhow-R702-grade-routes.zip',
                       grades, BEFORE / 'Knowhow-R701-grade-routes.zip')
        expected = question_ids(BEFORE / 'Knowhow-R701-grades-1-9.zip')
        expected.update(q for p in read(HERE / 'new.json') for q in p['questions'])
        self.assertEqual(question_ids(grades), expected)


if __name__ == '__main__':
    unittest.main()
