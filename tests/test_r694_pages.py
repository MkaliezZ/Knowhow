"""Check R694 page pairs, teaching grades, source labels and classroom follow-ups."""
from collections import Counter
from pathlib import Path
import runpy
import unittest
from zipfile import ZipFile

from export_page_batch import read, reviewed_pairs

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R694'
PREVIOUS = HERE.parent / 'R693'


class TextbookExercises(unittest.TestCase):
    def test_printed_pairs_reach_the_intended_lesson_and_shared_evidence(self):
        pages = read(HERE / 'pages.json')
        checked = list(reviewed_pairs(pages))
        self.assertEqual(len(checked), 80)
        self.assertEqual(len({q['id'] for _, qs, _ in checked for q in qs}), 160)
        self.assertEqual(Counter((p['subject'], p['material_kind']) for p in pages), {
            ('数学', '学生教材'): 46, ('体育与健康', '学生教材'): 10, ('体育与健康', '教师用书'): 21,
            ('信息科技', '补充或跨科读本'): 3})
        self.assertEqual(len({p['sha256'] for p in pages if p['subject'] == '体育与健康'}), 30)
        five_four = {p['printed']: p for p in pages if p['subject'] == '数学' and '五四' in p['name']}
        self.assertEqual({n: p['leaf'] for n, p in five_four.items()}, {22: 29, 54: 61, 69: 76, 99: 106})
        self.assertEqual({n for n, p in five_four.items() if p.get('five_four_cross')}, {69, 99})
        for p in five_four.values():
            self.assertIn(f"印刷第 {p['printed']} 页（国家平台第 {p['leaf']} 图", p['location'])
            self.assertTrue(p['reference'].endswith(f"/image/{p['leaf']}.jpg"))
        before = read(PREVIOUS / 'pending.json')
        self.assertEqual([r for r in before if r['topic'] not in {p['topic'] for p in pages}],
                         read(HERE / 'pending.json'))

    def test_companion_questions_and_link_directions(self):
        data = read(ROOT / 'content/subjects/math.json')
        topics = {t['id']: t for t in data['topics']}
        links = {(e['prerequisite'], e['unlocks']): e['reason'] for e in data['links']}
        tasks = {t['id']: t for t in read(ROOT / 'content/practice/grade-review-tasks.json')}
        for page in read(HERE / 'pages.json'):
            if 'five_four_cross' in page:
                self.assertTrue(links[page['five_four_cross'], page['topic']])
        for lesson in read(HERE / 'lessons.json'):
            k = lesson['topic']
            self.assertIn(lesson['textbook'], topics[k]['editions'])
            self.assertEqual(links[lesson['peer'], k], lesson['reason'])
            related = lesson['related']
            self.assertEqual({related['prerequisite'], related['unlocks']}, {related['topic'], k})
            self.assertEqual(links[related['prerequisite'], related['unlocks']], related['reason'])
            for task in (lesson, related):
                for key, value in tasks[task['id']].items():
                    self.assertEqual(task[key], value)

    def test_release_and_unchanged_grade_question_ids(self):
        verify = runpy.run_path(str(HERE / 'verify.py'))
        grades = HERE / 'Knowhow-R694-grades-1-9.zip'
        verify['main'](HERE / 'Knowhow-R694-handoff.zip', HERE / 'Knowhow-R694-grade-routes.zip',
                       grades, PREVIOUS / 'Knowhow-R693-grade-routes.zip')

        def ids(path):
            with ZipFile(path) as z:
                return Counter(r[0] for name in z.namelist() if name.endswith('/student/题目.csv')
                               for r in verify['rows'](z, name[:-4]))

        self.assertEqual(ids(grades), ids(PREVIOUS / 'Knowhow-R693-grades-1-9.zip'))

    def test_teacher_guide_keeps_unconfirmed_pages_separate(self):
        review = read(HERE / 'pep-check/review.json')
        self.assertEqual([r['id'] for r in review], [f'EN6B-{n:02d}' for n in range(1, 21)])
        for group in ('activities', 'transfer'):
            cards = read(ROOT / f'content/practice/english-six-lower-{group}.json')
            self.assertEqual([r['topic'] for r in review], [c['topic'] for c in cards])
        self.assertEqual(read(HERE / 'pep-check/sources.json')['pending_topics'], 20)


if __name__ == '__main__':
    unittest.main()
