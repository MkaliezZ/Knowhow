"""Verify the R725 textbook selections separately from the ordinary grade routes."""
from collections import Counter
from hashlib import sha256
import json
import unittest

from export_grade_practice import curriculum_entries
from grade_nine_routes import CONTENT, evidence, read


BATCH = CONTENT.parent / 'handoff/R725'
# Sorted R724 (topic, ordered question IDs, grade and edition positions) without a
# row naming every ID. These signatures stay fixed if new exercises are added.
SELECTIONS = '062a3242bea2ea30ce440e5135e54ee760908ae9e06d4a5849a88dd87275cd34'
READING_PAIRS = '690762feaca67dc03fcb01ae6144180f34733de7549df6ebce46c10d93f13b12'
OLD_QUESTIONS = 'ed061b2b205d5b8d315f0663bf3ee768f3579a56f44cd033224cf3fa9c745461'


def digest(rows):
    data = json.dumps(sorted(rows), sort_keys=True, separators=(',', ':'))
    return sha256(data.encode()).hexdigest()


class EnglishSelections(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = read(BATCH / 'english.json')
        cls.inventory = {i['section']: i for i in read('standards/english-inventory.json')
                         ['en-comp-2025']['items']}
        cls.clauses = read('standards/english.json')['en-comp-2025']
        cls.standards = {s['section']: s for s in cls.clauses}
        cls.entries = curriculum_entries()
        cls.prep = {r['topic']: r for r in read('practice/english-preparatory-topics.json')}
        cls.topics, cls.bank = {}, {}
        for path in [CONTENT / 'curriculum.json', *sorted((CONTENT / 'subjects').glob('english*.json'))]:
            data = read(path)
            cls.topics.update((t['id'], t) for t in data['topics']
                              if t['subject'] == '英语' and 1 <= t['grade'] <= 9)
            cls.bank.update((q['id'], q) for q in data['questions'] if not q.get('preview'))
        route_bank = {k: (q['topic'], bool(q.get('transfer')), bool(q.get('textbook_only')))
                      for k, q in cls.bank.items() if q['topic'] in cls.topics}
        cls.routes = evidence(route_bank, cls.topics)
        cls.extras = {(k, section) for section, ids in read('practice/edition-question-sections.json').items()
                      for k in ids if k in route_bank}

    def test_original_groups_and_placements(self):
        self.assertEqual(digest((r['topic'], r['questions'], sorted(r['records'])) for r in self.rows),
                         SELECTIONS)
        self.assertEqual(len({k for r in self.rows for k in r['questions']}), 7875)
        self.assertEqual(Counter(len(r['questions']) for r in self.rows), {2: 3935, 4: 10, 6: 2})
        seen, grades = set(), Counter()
        for r in self.rows:
            with self.subTest(q=r['questions'][0]):
                t = self.topics[r['topic']]
                self.assertTrue(r['reason'].strip() and r['tip'].strip() and r['records'])
                modes = set()
                for key in r['questions']:
                    q = self.bank[key]
                    self.assertEqual(q['topic'], t['id'])
                    modes.add(bool(q.get('transfer')))
                self.assertEqual(modes, {False, True})
                for grade, index in r['records']:
                    self.assertTrue(1 <= t['grade'] <= grade <= 9)
                    e = t['editions'][index]
                    self.assertEqual(e.get('grade', t['grade']), grade)
                    self.assertEqual(e['diagnostic_questions'], r['questions'])
                    self.assertTrue(e['chapter'].strip() and e['location'].strip())
                    if not e.get('reference'):
                        self.assertEqual((e['name'], e['volume']), ('人教版 PEP（三年级起点·新教材）', '六年级下册'))
                        self.assertIn('未核实对应原页', e['location'])
                    seen.add((t['id'], grade, index))
                    grades[grade] += 1
        self.assertEqual(grades, {1: 17, 2: 65, 3: 264, 4: 301, 5: 330, 6: 758,
                                  7: 1486, 8: 1291, 9: 2346})
        self.assertEqual(len(seen), 6858)

    def test_entire_group_and_grade_in_same_standard(self):
        direct = [r for r in self.rows if r['section']]
        self.assertEqual((len(direct), sum(len(r['records']) for r in direct)), (3817, 6720))
        self.assertEqual(len({key for r in direct for key in r['questions']}), 7613)
        fractions = 'english.read-an-english-fraction-and-mixed-number'
        revised = set()
        for r in direct:
            section, topic = r['section'], r['topic']
            with self.subTest(q=r['questions'][0]):
                self.assertNotIn(topic, self.prep)
                t = self.topics[topic]
                if topic == fractions:
                    # R725 archived these four textbook pairs under chart reading.
                    # R828 rechecked the printed standard and moved them to grammar.
                    self.assertEqual(section, '三级 八年级 表18 理解性技能 8')
                    self.assertEqual(self.clauses[177]['section'], section)
                    self.assertNotIn(topic, self.clauses[177]['topics'])
                    self.assertTrue(set(r['questions']).isdisjoint(self.clauses[177]['questions']))
                    section = self.clauses[153]['section']
                    self.assertEqual(section, '三级 表11 语法知识 3')
                    self.assertTrue(all((q, section) in self.extras for q in r['questions']))
                    revised.add(tuple(r['questions']))
                standard = self.standards[section]
                self.assertIn(topic, standard['topics'])
                self.assertLessEqual(set(r['questions']), set(standard['questions']))
                outcome, printed, url = self.entries['英语', section]
                self.assertTrue(outcome.strip() and url.endswith(f'#page={printed + 3}'))
                item = self.inventory[section]
                lo, hi = item['grade_range']
                if not lo <= t['grade'] <= hi:
                    self.assertEqual(t['source'], 'en-comp-2025')
                    for key in r['questions']:
                        self.assertTrue(self.bank[key].get('textbook_only'), key)
                        self.assertTrue(any(e.get('reference') and not e.get('grade_range')
                                            and lo <= e.get('grade', 0) <= hi
                                            and key in e.get('diagnostic_questions', ())
                                            for e in t['editions']), key)
                # The full group had no common row before R725. A few IDs already
                # had direct evidence, so test the group rather than each ID.
                self.assertTrue(any((key, section) in self.extras for key in r['questions']))
        expected = ('g9-upper-reference-fraction-unit', 'g9-upper-reference-fraction-nonunit',
                    'g9-upper-reference-fraction-mixed', 'g8-upper-reference-mixed')
        self.assertEqual(revised, {
            tuple(f'{fractions}.shanghai54-{name}-{kind}' for kind in ('basic', 'transfer'))
            for name in expected
        })

    def test_preparatory_activities_and_review(self):
        ages = Counter()
        for r in self.rows:
            topic = r['topic']
            if topic not in self.prep:
                continue
            with self.subTest(q=r['questions'][0]):
                self.assertEqual(r['section'], '')
                activity = self.prep[topic]
                self.assertTrue(activity['section'].startswith('预备级 表21 '))
                self.assertEqual(self.inventory[activity['section']]['grade_range'], [1, 2])
                self.assertTrue(all(activity[f].strip() for f in ('action', 'observable', 'recheck')))
                self.assertEqual(self.routes[topic][1], '课堂观察及课前题')
                main = self.topics[topic]['grade']
                pair = [activity['basic'], activity['transfer']]
                for grade, _ in r['records']:
                    ages[grade] += 1
                    if grade == main:
                        self.assertEqual(r['questions'], pair)
                    else:
                        self.assertGreater(grade, 2)
                        self.assertNotEqual(r['questions'], pair)
        self.assertEqual(ages, {1: 17, 2: 65, 3: 1, 4: 21, 5: 2})

    def test_written_marks_do_not_count_as_recordings(self):
        punctuation, stress = set(), 0
        for r in self.rows:
            ids, topic = r['questions'], r['topic']
            if 'pep5-lower-2024-p091-stress-marks-basic' in ids[0]:
                stress += 1
                self.assertEqual(r['section'], '一级 表1 感知与积累')
                self.assertIn('重音', self.standards[r['section']]['outcome'])
                self.assertIn('范读', r['reason'] + r['tip'])
                self.assertTrue(all(not self.bank[k].get('audio') for k in ids))
                self.assertEqual(self.topics[topic]['grade'], 4)
                self.assertEqual({g for g, _ in r['records']}, {5})
            for term in ('full-stop', 'exclamation-mark', 'question-mark'):
                if ids[0].endswith(f'shanghai54-g6-upper-reference-glossary-{term}-basic'):
                    punctuation.add(term)
                    self.assertEqual(r['section'], '一级 表15 表达性技能 11')
                    self.assertIn('标点', self.standards[r['section']]['outcome'])
                    self.assertIn('标点', r['reason'] + r['tip'])
                    self.assertTrue(all(not self.bank[k].get('audio') for k in ids))
                    self.assertEqual(self.topics[topic]['grade'], 4)
                    self.assertEqual({g for g, _ in r['records']}, {6})
        self.assertEqual(stress, 1)
        self.assertEqual(punctuation, {'full-stop', 'exclamation-mark', 'question-mark'})

    def test_indirect_references_keep_a_separate_pair(self):
        for r in self.rows:
            ids, topic = r['questions'], r['topic']
            if r['section'] or topic in self.prep:
                continue
            with self.subTest(q=ids[0]):
                _, _, sec, basic, transfer = self.routes[topic]
                self.assertIn(topic, self.standards[sec]['topics'])
                self.assertTrue({basic, transfer} <= set(self.standards[sec]['questions']))
                self.assertNotEqual({basic, transfer}, set(ids))
                self.assertFalse(set(ids) <= set(self.standards[sec]['questions']))

    def test_reading_only_is_limited_to_reviewed_choices(self):
        pairs = []
        for r in self.rows:
            section = r['section']
            if not section or not self.inventory[section].get('comprehension_only'):
                continue
            pairs.append((section, r['questions']))
            for key in r['questions']:
                q = self.bank[key]
                self.assertEqual(q['type'], 'choice')
                self.assertNotIn('___', q['prompt'])
                self.assertTrue(0 <= q['correct'] < len(q['options']))
        self.assertEqual(len(pairs), 11)
        self.assertEqual(digest(pairs), READING_PAIRS)

    def test_seven_corrected_prompts_preserve_old_questions_and_keys(self):
        history = read('question-history.json')
        revised = {
            'appendix-grammar-6-1': ('签名', 'Return the form that lacks a signature.'),
            'appendix-notes-5-5': ('叶片', 'We watched the falling leaves.'),
            'appendix-grammar-4-2': ('风扇', 'We heard the fan turning behind the screen.'),
            'appendix-notes-7-7': ('港口', 'A film set in a port, based on an actual diary.'),
            'appendix-notes-8-1': ('等待', 'Nora sat on the bench, tired after the wait.'),
            'workbook-u4-a2-1': ('测量', 'Measuring the stems takes five minutes.'),
            'workbook-u4-a3-1': ('沙砾', 'Covering the filter helps. We are careful about keeping grit out.'),
        }
        prior = []
        for item, (cue, expected) in revised.items():
            topic = ('relative-pronoun-role-and-omission-in-defining-clause'
                     if item == 'appendix-grammar-6-1' else 'nonfinite-ing-ed-recognize-role-in-context')
            key = f'english.{topic}.yilin9-upper-{item}-transfer'
            old, changed = (history[key] + [self.bank[key]])[:2]
            prior.append((key, old))
            self.assertNotEqual(changed['prompt'], old['prompt'])
            self.assertEqual(changed, dict(old, prompt=changed['prompt']))
            self.assertIn('哪', changed['prompt'])
            self.assertIn(cue, changed['prompt'])
            self.assertTrue(changed['transfer'])
            self.assertEqual(changed['options'][changed['correct']], expected)
        self.assertEqual(digest(prior), OLD_QUESTIONS)


if __name__ == '__main__':
    unittest.main()
