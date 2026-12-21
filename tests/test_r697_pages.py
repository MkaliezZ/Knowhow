"""Check the R697 page pairs and classroom tasks against the catalog and published worksheets."""
from collections import Counter
import hashlib
from pathlib import Path
import runpy
import unittest
from zipfile import ZipFile

from export_page_batch import read, reviewed_pairs

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R697'
BEFORE = HERE.parent / 'R696'
VERIFY = runpy.run_path(str(HERE / 'verify.py'))


def question_ids(path):
    with ZipFile(path) as z:
        return Counter(r[0] for name in z.namelist() if name.endswith('/student/题目.csv')
                       for r in VERIFY['rows'](z, name[:-4]))


class PageReview(unittest.TestCase):
    def test_grade_eight_pairs_in_both_textbooks(self):
        new = read(HERE / 'new.json')
        records = list(reviewed_pairs(new))
        self.assertEqual(len(records), 17)
        for p, pair, guide in records:
            self.assertEqual(guide[12:14], [q['id'] for q in pair])
            self.assertTrue(p['grade_note'])
            self.assertFalse(any(q.get('textbook_only') for q in pair))
            self.assertEqual(p['topic_grade'], 8)
            self.assertEqual(p['volume'], '八年级下册')
        for subject, offset, pages in [
                ('数学', 7, [8, 44, 81, 90, 120, 126, 141, 152, 156]),
                ('英语', 6, [16, 32, 50, 70, 86, 105, 122, 142])]:
            group = [p for p in new if p['subject'] == subject]
            self.assertEqual([p['printed'] for p in group], pages)
            for p in group:
                self.assertEqual(p['leaf'], p['printed'] + offset)
                self.assertTrue(p['reference'].endswith(f"/{p['leaf']}.jpg"))

    def test_grade_eight_curriculum_pages(self):
        expected = {
            '数学': [56, 57, 66, 68, 56, 56, 74, 74, 74],
            '英语': [29, 23, 29, 29, 29, 22, 22, 29],
        }
        for subject, numbers in expected.items():
            pages = [p for p in read(HERE / 'new.json') if p['subject'] == subject]
            self.assertEqual([p['standard_pages'] for p in pages], [[n] for n in numbers])
            for p in pages:
                self.assertEqual(p['grade'], 8)
                self.assertTrue(p['standard_reference'].endswith(f"#page={p['standard_start'] + 3}"))
                self.assertEqual(p['standard_start'], p['standard_pages'][0])
                self.assertEqual(p['section'], p['route_section'])
                self.assertEqual(p['questions'], p['route_questions'])

    def test_english_review_preserves_the_original_page_and_pair(self):
        with ZipFile(BEFORE / 'Knowhow-R696-grades-1-9.zip') as archive:
            prefix = 'grade-8/英语/teacher/'
            pages = {row[0]: row for row in VERIFY['rows'](archive, prefix + '同页选练')}
            entries = {row[0]: row for row in VERIFY['rows'](archive, prefix + '同页课标')}
        for task in read(HERE / 'english.json'):
            topic = task['topic']
            self.assertEqual(pages[topic][6:13], [task[key] for key in (
                'name', 'volume', 'unit', 'chapter', 'location', 'reference', 'reader')])
            self.assertEqual(pages[topic][13:], task['questions'])
            self.assertEqual(entries[topic][5:], [task['section'], *task['questions']])

    def test_math_links_for_existing_english_pairs(self):
        entries = {s['section']: s for s in read(ROOT / 'content/standards/english.json')['en-comp-2025']}
        links = {(e['prerequisite'], e['unlocks']): e['reason']
                 for e in read(ROOT / 'content/subjects/english-links.json')['links']}
        pages = read(HERE / 'english.json')
        self.assertEqual([p['printed'] for p in pages],
                         [65, 40, 104, 23, 34, 120, 49, 61, 41, 47, 22, 94])
        for p in pages:
            self.assertTrue(p['cross'].startswith('math.'))
            self.assertTrue(links[p['cross'], p['topic']].strip())
            self.assertEqual(p['previous_route'].count(' → '), 2)
            self.assertEqual(p['route'], p['topic'] + ' → ' + p['cross'])
            entry = entries[p['section']]
            self.assertIn(p['topic'], entry['topics'])
            self.assertTrue(set(p['questions']) <= set(entry['questions']))
            self.assertEqual(p['standard_start'], entry['printed_pages'][0])
            self.assertEqual(p['standard_reference'], entry['reference'])

    def test_cross_subject_activities(self):
        catalog = {t['id']: t for t in read(ROOT / 'content/practice/grade-review-tasks.json')}
        pages = {p['activity']: p for p in read(HERE / 'new.json') + read(HERE / 'english.json')}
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
        grades = HERE / 'Knowhow-R697-grades-1-9.zip'
        VERIFY['main'](HERE / 'Knowhow-R697-handoff.zip', HERE / 'Knowhow-R697-grade-routes.zip',
                       grades, BEFORE / 'Knowhow-R696-grade-routes.zip')
        expected = question_ids(BEFORE / 'Knowhow-R696-grades-1-9.zip')
        expected.update(q for p in read(HERE / 'new.json') for q in p['questions'])
        self.assertEqual(question_ids(grades), expected)


if __name__ == '__main__':
    unittest.main()
