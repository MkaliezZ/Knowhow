"""Check the R695 page pairs and classroom tasks against the catalog and published worksheets."""
from collections import Counter
import hashlib
from pathlib import Path
import runpy
import unittest
from zipfile import ZipFile

from export_page_batch import read, reviewed_pairs

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R695'
BEFORE = HERE.parent / 'R694'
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
        self.assertEqual(sum(len(pair) for _, pair, _ in records), 156)
        for p, pair, guide in records:
            self.assertEqual(guide[12:14], [q['id'] for q in pair])
            self.assertTrue(p['grade_note'])
            self.assertTrue(all(bool(q.get('textbook_only')) == (p in pe) for q in pair))
        self.assertEqual(Counter((p['subject'], p['grade']) for p in new),
                         {('数学', 8): 2, ('英语', 9): 2})
        self.assertEqual({p['printed']: p['standard_pages'] for p in new},
                         {152: [74], 156: [73, 74], 58: [19], 67: [18]})
        self.assertEqual(Counter((p['topic_grade'], p['grade']) for p in pe if p['grade'] > p['topic_grade']),
                         {(10, 11): 2, (10, 12): 1})
        self.assertEqual(len({(p['name'], p['volume'], p['printed']) for p in pe}), 62)
        paired = {p['topic'] for p in pe}
        self.assertEqual([t for t in read(BEFORE / 'pending.json') if t['topic'] not in paired],
                         read(HERE / 'pending.json'))

    def test_corrections_preserve_source_and_question_ids(self):
        changes = read(HERE / 'corrections.json')
        self.assertEqual({p['printed'] for p in changes}, {152, 153, 156, 66})
        for name in ('math', 'english-junior-grade9'):
            data = read(ROOT / f'content/subjects/{name}.json')
            topics = {t['id']: t for t in data['topics']}
            for p in changes:
                if not p['topic'].startswith(name.split('-')[0] + '.'):
                    continue
                before, after = p['previous'], p['current']
                self.assertIn(after, topics[p['topic']]['editions'])
                self.assertNotEqual(before['location'], after['location'])
                self.assertEqual({**before, 'location': after['location'], 'chapter': after['chapter']}, after)

    def test_english_activity_pages_and_direct_links(self):
        records = read(HERE / 'english.json')
        links = {(x['prerequisite'], x['unlocks']): x['reason']
                 for x in read(ROOT / 'content/subjects/english-links.json')['links']}
        curriculum = read(ROOT / 'content/standards/english.json')['en-comp-2025']
        entries = {s['section']: s for s in curriculum}
        self.assertEqual(sum(p['cross'].startswith('math.') for p in records), 51)
        self.assertEqual([p['activity'] for p in records if p['questions'] != p['route_questions']], ['EN7-L08'])
        for p in records:
            k = p['topic']
            self.assertEqual(p['previous_route'].count(' → '), 2)
            self.assertEqual(p['route'], k + ' → ' + p['cross'])
            self.assertTrue(links[p['cross'], k].strip())
            for section, pair in [('section', 'questions'), ('route_section', 'route_questions')]:
                entry = entries[p[section]]
                self.assertIn(k, entry['topics'])
                self.assertTrue(set(p[pair]) <= set(entry['questions']))
            self.assertEqual(p['standard_reference'], entries[p['section']]['reference'])
            self.assertEqual(p['standard_start'], entries[p['section']]['printed_pages'][0])

    def test_published_tasks_and_exact_grade_additions(self):
        state = read(HERE / 'state.json')
        for f in HERE.glob('*.zip'):
            if not f.name.endswith('-handoff.zip'):
                self.assertEqual(hashlib.sha256(f.read_bytes()).hexdigest(), state['sha256'][f.name])
        grades = HERE / 'Knowhow-R695-grades-1-9.zip'
        VERIFY['main'](HERE / 'Knowhow-R695-handoff.zip', HERE / 'Knowhow-R695-grade-routes.zip',
                       grades, BEFORE / 'Knowhow-R694-grade-routes.zip')
        expected = question_ids(BEFORE / 'Knowhow-R694-grades-1-9.zip')
        expected.update(q for p in read(HERE / 'new.json') for q in p['questions'])
        self.assertEqual(question_ids(grades), expected)


if __name__ == '__main__':
    unittest.main()
