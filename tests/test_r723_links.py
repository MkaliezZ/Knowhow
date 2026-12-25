"""Review direct neighbours at every earlier textbook grade, independently of the main grade."""
from collections import Counter, defaultdict
import json
from pathlib import Path
import unittest


ROOT = Path(__file__).resolve().parents[1]
SUBJECTS = ('数学', '英语')


def earlier_placements(topic):
    """An edition with a grade range can contribute several distinct selections."""
    main = topic['grade']
    for index, edition in enumerate(topic['editions']):
        questions = edition.get('diagnostic_questions')
        if not questions:
            continue
        grade = edition.get('grade', main)
        start, end = edition.get('grade_range', (grade, grade))
        for year in range(max(1, start), min(9, main - 1, end) + 1):
            yield year, index, questions


class EarlierGradeLinks(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.batch = json.loads((ROOT / 'handoff/R723/links.json').read_bytes())
        cls.topics, cls.questions = {}, {}
        cls.earlier, cls.neighbours, cls.edges = defaultdict(list), defaultdict(set), defaultdict(list)
        modes = defaultdict(set)
        content = ROOT / 'content'
        for path in [content / 'curriculum.json', *sorted((content / 'subjects').glob('*.json'))]:
            book = json.loads(path.read_bytes())
            for topic in book['topics']:
                key = topic['id']
                cls.topics[key] = topic['subject'], topic['grade']
                if topic['subject'] in SUBJECTS:
                    for placement in earlier_placements(topic):
                        cls.earlier[key].append(placement)
            for q in book['questions']:
                if q.get('preview'):
                    continue
                mode = bool(q.get('transfer'))
                cls.questions[q['id']] = q['topic'], mode
                if not q.get('textbook_only'):
                    modes[q['topic']].add(mode)
            for edge in book['links']:
                a, b = edge['prerequisite'], edge['unlocks']
                cls.edges[frozenset((a, b))].append(edge)
                if a != b and edge['reason'].strip():
                    cls.neighbours[a].add(b)
                    cls.neighbours[b].add(a)
        cls.ordinary = {k for k, kinds in modes.items() if kinds == {False, True}}

    def test_all_earlier_grades_have_two_direct_choices(self):
        for key, placements in self.earlier.items():
            subject, main = self.topics[key]
            eligible = self.neighbours[key] & self.ordinary
            for grade, index, questions in placements:
                label = f'{key} edition {index} at grade {grade} (main {main})'
                # The textbook pair belongs to the target. Only a neighbour's
                # ordinary exercises may serve as the optional warm-up.
                self.assertEqual({self.questions[q] for q in questions},
                                 {(key, False), (key, True)}, label)
                kinds = {self.topics[p][0] == subject for p in eligible
                         if 1 <= self.topics[p][1] <= grade}
                self.assertEqual(kinds, {True, False}, label)

    def test_added_edges_use_the_earliest_placement(self):
        seen = set()
        counts = Counter()
        for edge in self.batch:
            a, b = edge['prerequisite'], edge['unlocks']
            pair = frozenset((a, b))
            self.assertNotIn(pair, seen)
            seen.add(pair)
            self.assertEqual(self.edges[pair], [edge], (a, b))
            self.assertEqual(edge['strength'], 'helpful')
            self.assertTrue(edge['reason'].strip(), (a, b))
            self.assertIn(b, self.earlier)
            self.assertIn(a, self.ordinary)
            first = min(g for g, _, _ in self.earlier[b])
            peer_subject, year = self.topics[a]
            subject, main = self.topics[b]
            self.assertTrue(1 <= year <= first < main, (a, b, year, first, main))
            counts[subject, '同科' if peer_subject == subject else '跨科'] += 1
        self.assertEqual(counts, {('数学', '同科'): 41, ('数学', '跨科'): 83,
                                  ('英语', '同科'): 85, ('英语', '跨科'): 57})
        self.assertEqual(len({e['unlocks'] for e in self.batch}), 223)

    def test_grade_limit_applies_to_the_placement_not_the_topic(self):
        key = 'english.question-tag-auxiliary-polarity-and-reference'
        self.assertEqual(self.topics[key], ('英语', 10))
        self.assertEqual(min(g for g, _, _ in self.earlier[key]), 6)
        topic = {'grade': 9, 'editions': [
            {'grade_range': [7, 9], 'diagnostic_questions': ['a', 'b']},
            {'grade': 6, 'diagnostic_questions': []},
            {'diagnostic_questions': ['c', 'd']},
        ]}
        self.assertEqual(list(earlier_placements(topic)), [(7, 0, ['a', 'b']), (8, 0, ['a', 'b'])])


if __name__ == '__main__':
    unittest.main()
