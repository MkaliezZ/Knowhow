"""Check R720's English placement repairs against the current catalog, without a server."""
from collections import Counter, defaultdict
from hashlib import sha256
import json
from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[1]
RECORDS = json.loads((ROOT / 'handoff/R720/placements.json').read_bytes())


def digest(items):
    return sha256(json.dumps(items, sort_keys=True, ensure_ascii=False, separators=(',', ':')).encode()).hexdigest()


def candidates(editions, placement, selector):
    """Mirror the exact chapter preference for earlier-grade selections in diagnosis.rs."""
    matches = [e for e in editions if all(e.get(k) == placement[k] for k in ('name', 'volume', 'grade'))
               and selector in (e.get('unit'), e.get('chapter')) and e.get('diagnostic_questions')]
    return [e for e in matches if e.get('chapter') == selector] or matches


class EnglishPlacements(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.topics, cls.questions = {}, {}
        cls.english, cls.modes = {}, {}
        wanted = {p['topic'] for p in RECORDS}
        ids = {q for p in RECORDS for e in p['active'] for q in e['diagnostic_questions']}
        # A topic and its questions can live in different files.
        content = ROOT / 'content'
        for path in [content / 'curriculum.json', *sorted((content / 'subjects').glob('*.json'))]:
            data = json.loads(path.read_bytes())
            for t in data['topics']:
                if t['subject'] == '英语':
                    cls.english[t['id']] = t
                if t['id'] in wanted:
                    cls.topics[t['id']] = path.relative_to(ROOT).as_posix(), t
            for q in data['questions']:
                if not q.get('preview'):
                    cls.modes[q['id']] = q['topic'], bool(q.get('transfer'))
                if q['id'] in ids:
                    cls.questions[q['id']] = q

    def test_no_earlier_fixed_grade_english_selection_is_skipped(self):
        """Count fixed Grades 1–9 placements, including books using a senior topic."""
        checked = 0
        for key, topic in self.english.items():
            chapters, units, checks = defaultdict(set), defaultdict(set), []
            for e in topic.get('editions', []):
                grade = e.get('grade', topic['grade'])
                first, last = e.get('grade_range', (grade, grade))
                for g in range(max(1, first), min(9, last, topic['grade'] - 1) + 1):
                    band = e.get('band', '小学' if g <= 6 else '初中')
                    scope = g, band, e['name'], e['volume']
                    chapter, unit = e.get('chapter'), e.get('unit', topic['unit'])
                    ids = e.get('diagnostic_questions', [])
                    if chapter:
                        chapters[scope, chapter].update(ids)
                    units[scope, unit].update(ids)
                    # Ranges may match an explicit grade filter but are not fixed placements.
                    if 'grade_range' not in e:
                        checked += 1
                        checks.append((scope, chapter or unit))
            for scope, label in checks:
                # Diagnosis::start_in_scope prefers exact chapters with questions.
                chosen = chapters.get((scope, label)) or units.get((scope, label))
                self.assertTrue(chosen, (key, scope, label))
                self.assertEqual({self.modes.get(q) for q in chosen}, {(key, False), (key, True)},
                                 (key, scope, label))
        self.assertGreaterEqual(checked, 6227)

    def test_original_records_and_question_content(self):
        self.assertEqual(len(RECORDS), 39)
        self.assertEqual(Counter(p['action'] for p in RECORDS),
                         {'已有入口': 10, '同页复用': 15, '配套目录': 2, '单元拓展': 3, '栏目配题': 9})
        self.assertEqual(len(self.topics), 20)
        self.assertEqual(len(self.questions), 91)
        # R719 source rows and every candidate question, including a 33-item grammar appendix.
        self.assertEqual(digest([p['original'] for p in RECORDS]),
                         '0d503e4c9a069e1d2752dfcb7e4d5910022559dad1f3ce25a5abce50686314e3')
        self.assertEqual(digest(self.questions),
                         '47c6d37a1a81ce6cb07d003ed145552a3e4fea97e4dfa2151df834a501ef58a1')
        self.assertEqual(digest([p['diagnostic_questions'] for p in RECORDS]),
                         '4a55da32738130a91b6d60759aad91b79e69490823fdb4132d980593763fd6a1')

    def test_each_placement_has_a_usable_selection(self):
        for p in RECORDS:
            key, old, entry = p['topic'], p['original'], p['current']
            with self.subTest(topic=key, selector=p['selector']):
                path, topic = self.topics[key]
                self.assertEqual((path, topic['title'], topic['grade']), (p['file'], p['title'], p['topic_grade']))
                self.assertEqual(topic['subject'], '英语')
                self.assertLess(p['grade'], topic['grade'])
                self.assertLessEqual(topic['grade'], 9)
                self.assertEqual(entry['grade'], p['grade'])
                self.assertEqual(entry.get('band', '小学' if p['grade'] <= 6 else '初中'), p['band'])
                self.assertIn(entry, topic['editions'])
                self.assertFalse(old.get('diagnostic_questions'))
                for k in ('name', 'grade', 'volume', 'unit', 'reference', 'reader'):
                    self.assertEqual(entry.get(k), old.get(k))
                self.assertEqual(p['selector'], entry.get('chapter', entry['unit']))
                found = candidates(topic['editions'], entry, p['selector'])
                self.assertTrue(all(e in found for e in p['active']))
                self.assertEqual({tuple(e['diagnostic_questions']) for e in found},
                                 {tuple(e['diagnostic_questions']) for e in p['active']})
                ids = p['diagnostic_questions']
                self.assertEqual(len(ids), 2)
                self.assertIn(ids, [e['diagnostic_questions'] for e in found])
                if p['action'] == '已有入口':
                    self.assertEqual(entry, old)
                else:
                    self.assertTrue(entry.get('chapter'))
                    self.assertEqual(found, [entry])
                    self.assertNotIn(old, topic['editions'])
                    self.assertEqual(candidates([e for e in topic['editions'] if e != entry],
                                                old, old.get('chapter', old['unit'])), [])
                for e in found:
                    self.assertTrue(e.get('chapter'))
                    qs = [self.questions[q] for q in e['diagnostic_questions']]
                    self.assertTrue(all(q['topic'] == key and not q.get('preview') for q in qs))
                    self.assertEqual({bool(q.get('transfer')) for q in qs}, {False, True})
                self.assertEqual([bool(self.questions[q].get('transfer')) for q in ids], [False, True])

    def test_publisher_aliases_and_listening(self):
        spell = [p for p in RECORDS if p['original'].get('chapter') == "A · Let's spell"]
        self.assertEqual({p['printed'] for p in spell}, {'6', '30', '42', '54'})
        self.assertEqual(len({p['selector'] for p in spell}), 4)
        self.assertEqual(len({tuple(p['diagnostic_questions']) for p in spell}), 4)
        for alias in [p for p in RECORDS if p['action'] == '配套目录']:
            page = {'Unit 3 Learning better': '30', 'Unit 5 Old toys': '54'}[alias['current']['unit']]
            self.assertEqual(alias['diagnostic_questions'], next(p['diagnostic_questions']
                                                                 for p in spell if p['printed'] == page))
        for p in spell + [p for p in RECORDS if p['printed'] in ('19', '88', '89')]:
            for q in p['diagnostic_questions']:
                wav = ROOT / 'content/audio' / self.questions[q]['audio']
                self.assertEqual(wav.read_bytes()[:4], b'RIFF')
        lower, = [p for p in RECORDS if p['current']['volume'] == '六年级下册']
        self.assertIn('正文待核', lower['current']['location'])
        self.assertNotIn('p.26', lower['current']['location'].split('旧目录')[0])
        self.assertTrue(all('.supplement-' in q for q in lower['diagnostic_questions']))


if __name__ == '__main__':
    unittest.main()
