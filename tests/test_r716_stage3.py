"""Cross-check the Grade 5–6 classroom table against local book and outcome records."""
import re
import unittest

from grade_nine_routes import CONTENT, read


class StageThreeClassroom(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        math = read('subjects/math.json')
        cls.topics = {t['id']: t for t in math['topics']}
        cls.questions = {q['id']: q for q in math['questions']}
        cls.standards = read('standards/math.json')['moe-math-2025']
        cls.table = (CONTENT / 'practice/math-stage3.md').read_text(encoding='utf-8')

    def test_topic_locations_and_linked_pairs(self):
        self.assertNotIn('本学段教材未定位', self.table)
        rows = [line for line in self.table.splitlines() if line.startswith('| ') and '`math.' in line]
        self.assertEqual(len(rows), 34)
        linked = set()
        for row in rows:
            _, activity, ids, sources, _, _, _ = row.split('|')
            outcome = activity.strip().split('<br>')[0]
            for topic, location in zip(ids.strip().split('<br>'), sources.strip().split('<br>'), strict=True):
                key = topic.strip('`')
                self.assertIn(key, self.topics)
                self.assertTrue(location.strip(), key)
                if location.startswith('['):
                    with self.subTest(key=key):
                        self.check_pair(key, location, outcome)
                        linked.add(key)
        self.assertGreaterEqual(len(linked), 11)

    def check_pair(self, key, location, outcome):
        info = re.fullmatch(
            r'\[([^·]+) · ([五六]年级[上下]册) · 第(\d+)页\]\((https://[^)]+)\) · .+'
            r'（基础 `([^`]+)`、迁移 `([^`]+)`）', location)
        self.assertIsNotNone(info, location)
        edition, volume, printed, url, basic, transfer = info.groups()
        topic = self.topics[key]
        grade = {'五': 5, '六': 6}[volume[0]]
        pair = [f'{key}.{basic}', f'{key}.{transfer}']
        self.assertTrue(any(
            e['name'] == edition and e['volume'] == volume and e.get('grade', topic['grade']) == grade
            and e.get('reference') == url and re.search(rf'第 *{printed} *页', e['location'])
            and set(pair) <= set(e.get('diagnostic_questions', []))
            for e in topic['editions']), location)
        for qid, mode in zip(pair, (False, True)):
            item = self.questions[qid]
            self.assertEqual((item['topic'], item.get('transfer', False)), (key, mode))
        self.assertTrue(any(
            s['section'].startswith('第三学段 · ') and s['section'].endswith(outcome)
            and key in s['topics'] and set(pair) <= set(s['questions']) for s in self.standards), outcome)
