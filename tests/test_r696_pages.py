"""Check the R696 page pairs and classroom tasks against the catalog and published worksheets."""
from collections import Counter
import hashlib
from pathlib import Path
import runpy
import unittest
from zipfile import ZipFile

from export_page_batch import read, reviewed_pairs

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R696'
BEFORE = HERE.parent / 'R695'
VERIFY = runpy.run_path(str(HERE / 'verify.py'))


def question_ids(path):
    with ZipFile(path) as z:
        return Counter(r[0] for name in z.namelist() if name.endswith('/student/题目.csv')
                       for r in VERIFY['rows'](z, name[:-4]))


class PageReview(unittest.TestCase):
    def test_new_and_textbook_specific_pairs_with_appropriate_grades(self):
        pe = read(HERE / 'others.json')
        new = read(HERE / 'new.json')
        records = list(reviewed_pairs(new + pe))
        self.assertEqual(sum(len(pair) for _, pair, _ in records), 82)
        for p, pair, guide in records:
            self.assertEqual(guide[12:14], [q['id'] for q in pair])
            self.assertTrue(p['grade_note'])
            self.assertTrue(all(bool(q.get('textbook_only')) == (p in pe) for q in pair))
        self.assertEqual(Counter((p['subject'], p['grade']) for p in new),
                         {('数学', 3): 10, ('英语', 3): 13})
        for subject, offset, pages, curriculum in [
                ('数学', 6, [8, 17, 24, 35, 50, 56, 80, 87, 91, 99],
                 [21, 29, 29, 46, 21, 21, 29, 46, 21, 29]),
                ('英语', 7, [9, 15, 19, 29, 34, 36, 40, 43, 50, 53, 62, 65, 69],
                 [26, 25, 26, 26, 25, 32, 25, 25, 25, 25, 18, 25, 25])]:
            group = [p for p in new if p['subject'] == subject]
            self.assertEqual([(p['printed'], p['standard_pages']) for p in group],
                             [(page, [start]) for page, start in zip(pages, curriculum, strict=True)])
            for p in group:
                self.assertEqual(p['leaf'], p['printed'] + offset)
                self.assertTrue(p['reference'].endswith(f"/{p['leaf']}.jpg"))
                self.assertEqual(p['volume'], '三年级下册')
                self.assertEqual(p['topic_grade'], 3)
        self.assertEqual({p['topic'] for p in pe}, {p['topic'] for p in read(BEFORE / 'pending.json')})
        self.assertEqual(len({p['book'] for p in pe}), 4)
        self.assertEqual(len({p['sha256'] for p in pe}), 16)
        self.assertEqual(Counter((p['volume'], tuple(p['grade_range'])) for p in pe), {
            (volume, span): 3 for span in [(3, 4), (5, 6), (7, 9)]
            for volume in ('速度滑冰·高山滑雪全一册', '花样跳绳·轮滑全一册')})
        for p in pe:
            self.assertEqual(p['leaf'], p['printed'] + (7 if '高山滑雪' in p['volume'] else 6))
            self.assertIn(p['asset'], p['reference'])
            self.assertIn(p['book'], p['reader'])
            self.assertTrue(p['classroom_observation'])

    def test_cross_subject_activities(self):
        catalog = {t['id']: t for t in read(ROOT / 'content/practice/grade-review-tasks.json')}
        pages = {p['activity']: p for p in read(HERE / 'new.json')}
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
        grades = HERE / 'Knowhow-R696-grades-1-9.zip'
        VERIFY['main'](HERE / 'Knowhow-R696-handoff.zip', HERE / 'Knowhow-R696-grade-routes.zip',
                       grades, BEFORE / 'Knowhow-R695-grade-routes.zip')
        expected = question_ids(BEFORE / 'Knowhow-R695-grades-1-9.zip')
        expected.update(q for p in read(HERE / 'new.json') for q in p['questions'])
        self.assertEqual(question_ids(grades), expected)


if __name__ == '__main__':
    unittest.main()
