"""Grade 9 practice, paired activities and primary science readings."""
from collections import Counter
import csv
import hashlib
import io
from pathlib import Path
import runpy
import unittest
from zipfile import ZipFile

from check_r713_sessions import BATCH, content, old_chapters, selections
from export_page_batch import read, reviewed_pairs

ROOT = Path(__file__).resolve().parents[1]
PREVIOUS = BATCH.parent / 'R712'
VERIFY = runpy.run_path(str(BATCH / 'verify.py'))


def sheet(z, name):
    with io.TextIOWrapper(z.open(name + '.csv'), encoding='utf-8-sig', newline='') as stream:
        reader = csv.reader(stream)
        next(reader)
        yield from reader


def question_ids(folder):
    with ZipFile(folder / f'Knowhow-{folder.name}-grades-1-9.zip') as archive:
        return Counter(r[0] for name in archive.namelist() if name.endswith('/student/题目.csv')
                       for r in sheet(archive, name[:-4]))


class PageReview(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.topics, cls.bank = content()
        cls.new = read(BATCH / 'new.json')
        cls.review = read(BATCH / 'review.json')
        cls.other = read(BATCH / 'others.json')

    def test_all_grade_selectors_including_shared_pages(self):
        pages, bank = selections(self.topics, self.bank)
        self.assertEqual(Counter(p['subject'] for p in pages), {'数学': 100, '英语': 78, '科学': 3})
        self.assertEqual(len(bank), 330)
        old_chapters(self.topics)

    def test_new_pairs_match_the_live_graph_and_standards(self):
        outputs = list(reviewed_pairs(self.new + self.other))
        self.assertEqual(len(outputs), 87)
        prompts = set()
        for p, pair, guide in outputs:
            with self.subTest(key=p['topic'], page=p['reference']):
                self.assertEqual(guide[12:15], [*p['questions'], '课标题证'])
                self.assertEqual(guide[3:5], [p['topic_grade'], str(p['grade'])])
                self.assertEqual((guide[19], guide[21], guide[25]), (p['subject'], p['same'], p['cross']))
                self.assertNotEqual(guide[23], p['subject'])
                self.assertTrue(guide[22].strip() and guide[26].strip())
                self.assertEqual([bool(q.get('transfer')) for q in pair], [False, True])
                for q in pair:
                    self.assertEqual(bool(q.get('textbook_only')), p['subject'] == '科学')
                    self.assertEqual((q['type'], len(q['options']), len(set(q['options']))), ('choice', 3, 3))
                    self.assertIn(q['correct'], range(3))
                    self.assertTrue(all(q[k].strip() for k in ('prompt', 'hint', 'feedback')))
                    prompts.add(q['prompt'])
        self.assertEqual(len(prompts), 174)

    def test_old_topic_questions_and_chapters_survive(self):
        for old in read(BATCH / 'science-original.json'):
            topic = self.topics[old['topic']]
            self.assertEqual((topic['title'], topic['grade']), (old['title'], old['grade']))
            for entry in old['editions']:
                self.assertIn(entry, topic['editions'])
            for question in old['questions']:
                self.assertEqual(self.bank[question['id']], question)

    def test_joint_tasks_use_reciprocal_topics_and_a_single_edge(self):
        links = read(ROOT / 'content/subjects/english-links.json')['links']
        activity = {p['activity']: p for p in self.review}
        self.assertEqual(len(activity), 64)
        for number in range(1, 33):
            m, e = [activity[f'{subject}9-G{number:02d}'] for subject in ('MA', 'EN')]
            self.assertEqual((m['topic'], e['topic']), (e['cross'], m['cross']))
            edge, = [r for r in links if {r['prerequisite'], r['unlocks']} == {m['topic'], e['topic']}]
            self.assertEqual(edge['prerequisite'], m['topic'])
            self.assertTrue(edge['reason'].strip())

    def test_classroom_tasks_and_worksheet_routes(self):
        lessons = read(BATCH / 'lessons.json')
        tasks = {t['id']: t for t in read(ROOT / 'content/practice/grade-review-tasks.json')}
        self.assertEqual(len({t['id'] for t in lessons}), 148)
        self.assertEqual([tasks[t['id']] for t in lessons], lessons)
        with ZipFile(BATCH / 'Knowhow-R713-grades-1-9.zip') as z:
            for subject in ('数学', '英语'):
                workbook = {r[0]: r for r in sheet(z, f'grade-9/{subject}/teacher/同页选练')}
                for p in self.new + self.review:
                    if p['subject'] == subject:
                        row = workbook[p['topic']]
                        self.assertEqual(row[6:13], [p[k] for k in VERIFY['PLACEMENT']])
                        self.assertEqual(row[13:], p['questions'])

    def test_preserve_every_previous_question_id(self):
        before, after = question_ids(PREVIOUS), question_ids(BATCH)
        self.assertEqual((len(before), len(after)), (22959, 23127))
        self.assertEqual(set(after.values()), {1})
        self.assertFalse(before - after)
        self.assertEqual(after - before, Counter(q for p in self.new for q in p['questions']))

    def test_release_archive_and_hashes(self):
        state = read(BATCH / 'state.json')
        self.assertEqual(len(state['sha256']), 6)
        self.assertEqual(len(list(BATCH.glob('*.zip'))), 4)
        for path in BATCH.glob('*.zip'):
            if not path.name.endswith('-handoff.zip'):
                self.assertEqual(hashlib.sha256(path.read_bytes()).hexdigest(), state['sha256'][path.name])
        VERIFY['main'](BATCH / 'Knowhow-R713-handoff.zip', BATCH / 'Knowhow-R713-grade-routes.zip',
                       BATCH / 'Knowhow-R713-grades-1-9.zip', PREVIOUS / 'Knowhow-R712-grade-routes.zip')


if __name__ == '__main__':
    unittest.main()
