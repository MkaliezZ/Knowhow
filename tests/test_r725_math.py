"""Audit R725 mathematics at the edition, question-set and outcome levels."""
from collections import Counter, defaultdict
from hashlib import sha256
import json
import unittest

from export_grade_practice import curriculum_entries
from grade_nine_routes import CONTENT, read
from grade_stage import reference_level
from page_reference import has_page, page_numbers


BATCH = CONTENT.parent / 'handoff/R725'
# Sorted (topic, ordered question IDs, grade/edition pairs) missing a common
# outcome in R724. Pin the submitted scope independently of future editions.
SCOPE = '2c6361c41aba93f16d361472329fdfde766404bdb100c7c6fc83d568ec433a1d'
SOURCES = '6c5c8d9161831ae5d6f380605696c1527ee3415e804d88b71898d3e3003610d0'
TASKS = 'af2eaf451127b7131285f3cd83cc4c5d18b35196c26c67435eab2a137e500538'


def digest(rows):
    return sha256(json.dumps(sorted(rows), sort_keys=True, separators=(',', ':')).encode()).hexdigest()


def grades(topic, edition):
    """An edition may span both earlier placements and later review years."""
    level = edition.get('grade', topic['grade'])
    lo, hi = edition.get('grade_range', (level, level))
    return range(max(1, topic['grade'], lo), min(9, hi) + 1)


class MathReview(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = read(BATCH / 'math.json')
        cls.lessons = [r for r in read(BATCH / 'lessons.json') if r['topic'].startswith('math.')]
        keys = {r['topic'] for r in cls.rows}
        cls.topics, cls.bank = {}, {}
        for path in ('curriculum.json', 'subjects/math.json'):
            data = read(path)
            cls.topics.update((t['id'], t) for t in data['topics'] if t['id'] in keys)
            cls.bank.update((q['id'], q) for q in data['questions']
                            if q['topic'] in keys and not q.get('preview'))
        cls.pages = curriculum_entries()
        cls.direct = defaultdict(set)
        cls.sections = {}
        for item in read('standards/math.json')['moe-math-2025']:
            section = item['section']
            cls.sections[section] = set(item['topics'])
            for qid in item['questions']:
                if qid in cls.bank and cls.bank[qid]['topic'] in cls.sections[section]:
                    cls.direct[qid].add(section)
        # Exclude only volume additions. The R724 earlier-grade entries were
        # already present before this batch and still count in the baseline.
        cls.added = defaultdict(set)
        for section, ids in read('practice/edition-question-sections.json').items():
            if section in cls.sections:
                for qid in ids:
                    cls.added[qid].add(section)

    def test_grade_range_excludes_early_and_senior_years(self):
        topic = {'grade': 6}
        self.assertEqual(list(grades(topic, {})), [6])
        self.assertEqual(list(grades(topic, {'grade': 5})), [])
        self.assertEqual(list(grades(topic, {'grade': 8})), [8])
        self.assertEqual(list(grades(topic, {'grade_range': [5, 7]})), [6, 7])
        self.assertEqual(list(grades(topic, {'grade': 6, 'grade_range': [8, 11]})), [8, 9])

    def test_submitted_sets_match_source_editions(self):
        scope, seen, modes = [], set(), Counter()
        self.assertEqual((len(self.rows), len(self.topics)), (1815, 1111))
        for row in self.rows:
            key, ids = row['topic'], row['questions']
            with self.subTest(topic=key, records=row['records']):
                t = self.topics[key]
                self.assertEqual(t['subject'], '数学')
                self.assertTrue(row['reason'].strip() and row['tip'].strip() and row['records'])
                self.assertEqual(len(ids), len(set(ids)))
                self.assertEqual({bool(self.bank[q].get('transfer')) for q in ids}, {False, True})
                for qid in ids:
                    question = self.bank[qid]
                    self.assertEqual(question['topic'], key)
                    self.assertTrue(all(question[f].strip() for f in ('prompt', 'hint', 'feedback')))
                scope.append((key, ids, sorted(row['records'])))
                for grade, n in row['records']:
                    sig = key, grade, n
                    self.assertNotIn(sig, seen)
                    seen.add(sig)
                    self.assertGreaterEqual(n, 0)
                    e = t['editions'][n]
                    self.assertIn(grade, grades(t, e))
                    self.assertEqual(e['diagnostic_questions'], ids)
                    self.assertTrue(all(e[f].strip() for f in ('name', 'volume', 'unit', 'chapter', 'location')))
                    self.assertTrue(has_page(e))
                    page_numbers(e)  # Verify explicit platform and PDF leaf claims.
                    modes['same' if grade == t['grade'] else 'review'] += 1
        self.assertEqual(len(seen), 1943)
        self.assertEqual(modes, {'same': 1322, 'review': 621})
        self.assertEqual(digest(scope), SCOPE)

    def test_all_ids_must_share_the_topic_and_the_outcome(self):
        sizes, prior, pending, additions = Counter(), Counter(), [], set()
        for row in self.rows:
            ids, section = row['questions'], row['section']
            with self.subTest(topic=row['topic'], records=row['records']):
                sizes[len(ids)] += 1
                # Two of these sets have four or five IDs. Intersection of
                # just one basic and one transfer question would miss gaps.
                before = [self.direct[q] - self.added[q] for q in ids]
                self.assertFalse(set.intersection(*before))
                prior[sum(map(bool, before))] += 1
                shared = set.intersection(*(self.direct[q] for q in ids))
                if not section:
                    self.assertFalse(shared)
                    pending.extend((row['topic'], g, n) for g, n in row['records'])
                    continue
                self.assertIn(row['topic'], self.sections[section])
                self.assertIn(section, shared)
                outcome, printed, url = self.pages['数学', section]
                self.assertTrue(outcome.strip() and url.endswith(f'#page={printed + 3}'))
                additions.update((q, section) for q in ids if section in self.added[q])
        self.assertEqual(sizes, {2: 1813, 4: 1, 5: 1})
        self.assertEqual(prior, {0: 1757, 1: 48, 2: 8, 4: 2})
        self.assertEqual(len(additions), 3569)
        # Review cards ask for two distinct strands and retain a teacher lookup.
        self.assertCountEqual(pending, [('math.pep2b-sort-method', 5, 1), ('math.pep2b-sort-method', 6, 2)])

    def test_original_tasks_and_observed_pages(self):
        declared = {(r['topic'], g, n): r for r in self.rows for g, n in r['records']}
        self.assertCountEqual([r['grade'] for r in self.lessons], [*range(1, 10), 9])
        prompts = {q['prompt'] for q in self.bank.values()}
        for r in self.lessons:
            key, grade, n = r['topic'], r['grade'], r['n']
            with self.subTest(topic=key):
                self.assertEqual(grade, self.topics[key]['grade'])
                self.assertEqual(r['section'], declared[key, grade, n]['section'])
                self.assertTrue(r['section'].startswith(reference_level('数学', grade)))
                e = self.topics[key]['editions'][n]
                self.assertEqual(r['reference'], e['reference'])
                self.assertRegex(r['sha256'], r'^[0-9a-f]{64}$')
                self.assertTrue(r['note'].strip())
                for mode in ('basic', 'transfer'):
                    item = r[mode]
                    self.assertTrue(all(item[f].strip() for f in ('prompt', 'answer', 'explanation')))
                    self.assertNotIn(item['prompt'], prompts)
                    prompts.add(item['prompt'])
        self.assertEqual(digest((r['topic'], r['grade'], r['n'], r['reference'], r['sha256'])
                                for r in self.lessons), SOURCES)
        self.assertEqual(digest((r['topic'], r['basic'], r['transfer']) for r in self.lessons), TASKS)


if __name__ == '__main__':
    unittest.main()
