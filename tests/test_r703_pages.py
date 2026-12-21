"""Check the R703 page pairs and classroom tasks against the catalog and published worksheets."""
from collections import Counter
import hashlib
from pathlib import Path
import runpy
import unittest
from zipfile import ZipFile

from export_page_batch import read, reviewed_pairs

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R703'
BEFORE = HERE.parent / 'R702'
VERIFY = runpy.run_path(str(HERE / 'verify.py'))


def question_ids(path):
    with ZipFile(path) as z:
        return Counter(r[0] for name in z.namelist() if name.endswith('/student/题目.csv')
                       for r in VERIFY['rows'](z, name[:-4]))


class PageReview(unittest.TestCase):
    def test_eighth_grade_and_pe_pages(self):
        new = read(HERE / 'new.json')
        pe = read(HERE / 'others.json')
        records = list(reviewed_pairs(new + pe))
        self.assertEqual(len(records), 75)
        for p, pair, guide in records:
            self.assertEqual(guide[12:14], [q['id'] for q in pair])
            self.assertTrue(p['grade_note'])
            for q in pair:
                self.assertEqual(bool(q.get('textbook_only')), p['subject'] == '体育与健康')
        for subject, offset, numbers in [
                ('数学', 9, [3, 7, 12, 15, 23, 31, 42, 43, 45, 49, 55, 57, 61, 74, 78, 82, 85, 89,
                            97, 102, 110, 112, 114, 122, 124, 138, 140, 145, 148, 153]),
                ('英语', 7, [10, 12, 14, 28, 30, 32, 46, 48, 50, 62, 64, 68, 80, 82, 86,
                            100, 104, 107, 118, 122, 124, 136, 138, 140])]:
            group = [p for p in new if p['subject'] == subject]
            self.assertEqual([p['printed'] for p in group], numbers)
            for p in group:
                self.assertEqual((p['grade'], p['topic_grade'], p['volume']), (8, 8, '八年级上册'))
                self.assertEqual(p['leaf'], p['printed'] + offset)
                self.assertTrue(p['reference'].endswith(f"/{p['leaf']}.jpg"))
                self.assertTrue(p['standard_reference'].endswith(f"#page={p['standard_start'] + 3}"))
                self.assertEqual(p['standard_start'], p['standard_pages'][0])
                self.assertEqual(p['section'], p['route_section'])
                self.assertEqual(p['questions'], p['route_questions'])

    def test_pe_selections_retain_the_main_grade(self):
        pe = read(HERE / 'others.json')
        self.assertEqual(Counter(p['topic_grade'] for p in pe), {3: 1, 4: 2, 5: 4, 6: 6, 7: 4, 8: 2, 9: 2})
        self.assertEqual(Counter(p['grade'] for p in pe), {6: 10, 7: 7, 8: 4})
        self.assertEqual(len({p['topic'] for p in pe}), 21)
        changes = {(p['topic'], p['current']['reference']): p for p in read(HERE / 'changes.json')}
        topics = {t['id']: t for t in read(ROOT / 'content/subjects/physical-education.json')['topics']}
        for p in pe:
            row = changes.pop((p['topic'], p['reference']))
            self.assertEqual(p['slide'], p['printed'] + 5)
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

    def test_deferred_changquan_page_remains_unpaired_in_the_reviewed_volume(self):
        entry, = read(HERE / 'deferred.json')
        self.assertEqual((entry['topic'], entry['grade']), ('pe.changquan-level-3-officiating', 6))
        self.assertEqual(len(entry['checked']), 11)
        subjects = read(ROOT / 'content/subjects/physical-education.json')
        topic, = [t for t in subjects['topics'] if t['id'] == entry['topic']]
        self.assertIn(entry['edition'], topic['editions'])
        for e in topic['editions']:
            if all(e.get(k) == entry['edition'][k] for k in ('name', 'volume')):
                self.assertNotIn('diagnostic_questions', e)

    def test_pe_page_hashes_and_standard_evidence(self):
        sources = {p['url']: p['sha256'] for p in read(HERE / 'pe-sources.json')}
        self.assertEqual(len(sources), 41)
        pages = read(HERE / 'others.json')
        primary = {(p['grade'], p['printed']): p['sha256'] for p in pages}
        self.assertEqual(len(primary), 21)
        standards = read(ROOT / 'content/standards/physical-education.json')
        for p in pages:
            self.assertEqual(sources[p['reference']], p['sha256'])
            pdf, offset = p['standard_reference'].split('#page=')
            self.assertEqual(sources[pdf], p['standard_sha256'])
            self.assertEqual(int(offset), p['standard_pages'][0] + 3)
            outcome, = [r for r in standards[p['standard']] if r['section'] == p['section']]
            self.assertIn(p['topic'], outcome['topics'])
            self.assertTrue(set(p['questions']) <= set(outcome['questions']))
        compared = read(HERE / 'pe-alternate.json')
        for p in compared:
            match = p['sha256'] == primary[p['grade'], p['printed']]
            self.assertEqual(p['identical'], match)
        self.assertEqual({(p['grade'], p['printed']) for p in compared if not p['identical']},
                         {(6, 12), (6, 33), (6, 38)})

    def test_pep_same_page_numbers_do_not_establish_a_matching_edition(self):
        evidence = read(HERE / 'pep-check/excluded.json')
        sources = read(HERE / 'pep-catalog.json')
        self.assertEqual(len(sources['cached_parts']), 4)
        self.assertEqual(evidence['activities_checked'], 20)
        self.assertEqual(evidence['new_topics'], 0)
        target = {p['sha256'] for p in evidence['verified_target']}
        other = {p['sha256'] for p in evidence['excluded']}
        self.assertEqual((len(target), len(other)), (3, 33))
        self.assertTrue(target.isdisjoint(other))
        for label in ('盲校', '主编吴欣'):
            book, = [b for b in sources['books'] if label in b['label']]
            pages = {r['printed'] for r in evidence['excluded'] if r.get('book') == book['id']}
            self.assertTrue({2, 14, 26, 38, 50} <= pages)

    def test_reciprocal_tasks_use_one_shared_graph_link(self):
        pages = {p['topic']: p for p in read(HERE / 'review.json')}
        self.assertEqual(len(pages), 32)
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
        self.assertEqual(len(changes), 10)
        topics = {t['id']: t for file in ('math', 'english-junior-grade8')
                  for t in read(ROOT / f'content/subjects/{file}.json')['topics']}
        for change in changes:
            before, after = change['previous'], change['current']
            self.assertNotEqual(before['location'], after['location'])
            self.assertEqual(dict(before, location=after['location']), after)
            page = pages[change['topic']]
            self.assertEqual(after['location'], page['location'])
            self.assertEqual(after['diagnostic_questions'], page['questions'])
            self.assertIn(after, topics[change['topic']]['editions'])
            self.assertNotIn(before, topics[change['topic']]['editions'])

    def test_eighth_grade_original_entries(self):
        audit = read(HERE / 'audit.json')
        self.assertEqual(Counter(p['subject'] for p in audit), {'数学': 9, '英语': 9})
        self.assertEqual(len({p['reference'] for p in audit}), 18)
        self.assertEqual(len({(p['topic'], p['name']) for p in audit}), 18)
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
        grades = HERE / 'Knowhow-R703-grades-1-9.zip'
        VERIFY['main'](HERE / 'Knowhow-R703-handoff.zip', HERE / 'Knowhow-R703-grade-routes.zip',
                       grades, BEFORE / 'Knowhow-R702-grade-routes.zip')
        expected = question_ids(BEFORE / 'Knowhow-R702-grades-1-9.zip')
        expected.update(q for p in read(HERE / 'new.json') for q in p['questions'])
        self.assertEqual(question_ids(grades), expected)


if __name__ == '__main__':
    unittest.main()
