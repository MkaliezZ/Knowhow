"""Check the R828 English corrections against the source questions and displayed lessons."""
from collections import Counter
import json
from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[1]
CONTENT = ROOT / 'content'
RELEASE = ROOT / 'handoff/R828'
FRACTIONS = 'english.read-an-english-fraction-and-mixed-number'
DRUMS = 'english.jieli5b-plans-use-to-after-the-intended-action-under-going-to-learn'
OUTAGE = 'english.kepu8-lower-recover-a-task-interrupted-by-an-outage'


def read(path):
    return json.loads(path.read_bytes())


class EnglishReview(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.update = read(RELEASE / 'english.json')
        cls.current = read(CONTENT / 'practice/grade-concepts.json')
        cls.bank = {}
        for stem in ['english-primary', 'english-junior-grade8']:
            book = read(CONTENT / f'subjects/{stem}.json')
            cls.bank.update({q['id']: q for q in book['questions'] if not q.get('preview')})
        cls.layers = [read(CONTENT / 'concepts.json'), read(CONTENT / 'practice/concept-supplement.json'),
                      cls.current]
        cards = {c['subject'] + '/' + c['title']: c for layer in cls.layers for c in layer['cards']}
        for key in cls.current['retired']:
            cards.pop(key)
        cls.shown = {ex[0]: (key, ex[1]) for key, c in cards.items()
                     for ex in c['examples'] if 1 <= ex[1] <= 9}

    def test_reclassification_by_meaning(self):
        moves = self.update['moves']
        self.assertEqual(moves.keys(), self.update['why'].keys())
        self.assertEqual(len(moves), 29)
        for tid, title in moves.items():
            self.assertTrue(self.update['why'][tid].strip())
            self.assertEqual(self.current['moves'][tid], '英语/' + title)
            if tid in self.shown:
                self.assertEqual(self.shown[tid][0], '英语/' + title)
        self.assertEqual(moves[OUTAGE], '过去进行时')
        self.assertEqual(moves['english.fltrp-eight-upper-distinct-lasting-condition'], '条件句和假设')
        self.assertEqual(moves['english.kepu8-learner-read-not-until-and-as-soon-as-on-the-same-time-line'],
                         '连词与逻辑关系')
        self.assertEqual(moves['english.fltrp-seven-upper-distinct-frequency-slot'], '频率副词')
        self.assertEqual(moves[DRUMS], '将来安排和预测')
        self.assertEqual(moves[FRACTIONS], '分数与带分数的读写')
        self.assertIn('three fifths', self.update['rules'][moves[FRACTIONS]])
        self.assertEqual(self.shown[OUTAGE], ('英语/过去进行时', 8))
        outage = [q['prompt'] for q in self.bank.values() if q['topic'] == OUTAGE]
        self.assertEqual(len(outage), 2)
        self.assertTrue(all('was ' in prompt for prompt in outage))
        basic = self.bank[DRUMS + '.jieli-five-lower-r299-p56-basic']
        self.assertIn('学习打鼓', basic['prompt'])
        self.assertEqual(basic['options'][basic['correct']], 'learn to play the drums')

    def test_fraction_reading_and_writing(self):
        questions = {qid for qid, q in self.bank.items() if q['topic'] == FRACTIONS}
        self.assertEqual(len(questions), 16)
        entries = read(CONTENT / 'standards/english.json')['en-comp-2025']
        self.assertEqual(entries[153]['section'], '三级 表11 语法知识 3')
        self.assertEqual(entries[177]['section'], '三级 八年级 表18 理解性技能 8')
        self.assertEqual(entries[153]['printed_pages'], [21])
        self.assertIn('分数和带分数', entries[153]['outcome'])
        self.assertEqual([i for i, s in enumerate(entries) if FRACTIONS in s.get('topics', [])], [153])
        self.assertEqual(Counter(q for s in entries for q in s['questions'] if q in questions),
                         Counter(list(questions)))
        self.assertLessEqual(questions, set(entries[153]['questions']))
        for file, count in [('edition-question-sections', 8), ('early-question-sections', 2)]:
            evidence = read(CONTENT / f'practice/{file}.json')
            matches = [(q, key) for key, ids in evidence.items() for q in ids if q in questions]
            self.assertEqual(len(matches), count)
            self.assertEqual({key for _, key in matches}, {entries[153]['section']})
        lesson = self.current['lessons'][FRACTIONS]
        self.assertEqual(lesson['standard'][-1], 'english/en-comp-2025/153')
        self.assertTrue(lesson['standard'][1].endswith('#page=24'))
        self.assertEqual({q['id'] for q in lesson['pair']},
                         {FRACTIONS + '.shanghai54-g8-lower-reference-fraction-unit-' + kind
                          for kind in ('basic', 'transfer')})

    def test_initial_sounds_and_clock_context(self):
        edges = read(CONTENT / 'subjects/english-links.json')['links']
        lookup = {(e['prerequisite'], e['unlocks']): e for e in edges}
        sound = 'english.first-sound-letter-not-letter-name'
        weather = 'english.weather-forecast-versus-weather-report'
        rel = lookup['english.alphabet-match-upper-and-lower', sound]
        self.assertEqual(rel['strength'], 'helpful')
        self.assertIn('map 和 milk', rel['reason'])
        self.assertTrue(any('map 和 milk' in q.get('options', []) for q in self.bank.values()
                            if q['topic'] == sound))
        self.assertEqual(lookup['english.clock-time-with-schedule-use', weather]['strength'], 'required')
        self.assertTrue(any('9:00 sunny' in q['prompt'] for q in self.bank.values() if q['topic'] == weather))

    def test_grade_boundaries_and_recommendations(self):
        additions = read(RELEASE / 'english-links.json')
        self.assertEqual(len(additions), 57)
        self.assertEqual(sum(a.startswith('math.') for a, _, _ in additions), 4)
        for a, b, reason in additions:
            source, lower = self.shown[a]
            target, upper = self.shown[b]
            self.assertIn([source, target, reason, a, b, 0], self.current['links'])
            self.assertTrue(0 <= upper - lower <= 3, (a, b))
            self.assertTrue(b.startswith('english.'))
        ids = {k for k in self.shown if k.startswith('english.')}
        self.assertEqual(len(ids), 564)
        self.assertLessEqual(ids, self.current['lessons'].keys())
        grades = {k: g for k, (_, g) in self.shown.items()}
        grades.update({i: x[1] for layer in self.layers for i, x in layer.get('linked', {}).items()
                       if 1 <= x[1] <= 9})
        covered = {key for layer in self.layers for x, y, _, a, b, _ in layer['links']
                   if a in grades and b in grades for key in (x, y)}
        english = {self.shown[i][0] for i in ids}
        self.assertEqual(len(english), 121)
        self.assertFalse(english - covered)


if __name__ == '__main__':
    unittest.main()
