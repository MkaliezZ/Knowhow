"""Check the six FLTRP Grade 4 play pages against local evidence, including old attempts."""
from collections import defaultdict
import hashlib
import json
import unittest

from export_core_practice import question_rows
from grade_nine_routes import CONTENT, read

PLAY = '一级 表15 理解性技能 3'
BOOK = 'textbooks/english-primary-fltrp-grade4-lower.json'
PAGES = {
    76: ('坐到树下', 'Lily 要起来捡帽子'),
    77: ('猴子跟着 Sam 跳', 'Mia puts her ball in the box.'),
    78: ('I can sing.', '观众听见两句，老师只听见后一句'),
    79: ('大家一个接一个唱', '轮到她时，大家会听出她不会唱这首歌'),
    80: ('Amy 请 Ben 做一顶红帽子', 'I can see it!'),
    81: ('I can’t see the flowers.', 'There is no toy in the box.'),
}
ADDITIONS = {
    76: ('english.fltrp4-track-numbered-speakers-across-lines', ('I see a ball.', '第①和第③句')),
    81: ('english.fltrp4-switch-between-all-and-solo-lines',
         ('Amy 和 Ben 一起说', '先独自读第一句，和 Tom 齐说第二句，第三句听 Tom 读')),
}


def digest(data):
    return hashlib.sha256(json.dumps(data, sort_keys=True, ensure_ascii=False).encode()).hexdigest()


class GradeFourPlays(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.records = read(CONTENT.parent / 'handoff/R717/plays.json')
        cls.book = read(BOOK)
        cls.requirement = read('standards/english.json')['en-comp-2025'][3]
        bank = read('subjects/english-primary.json')
        cls.topics = {t['id']: t for t in bank['topics']}
        cls.questions = {q['id']: q for q in bank['questions']}
        cls.history = read('question-history.json')
        cls.placements = defaultdict(list)
        for t in cls.topics.values():
            for e in t['editions']:
                for key in e.get('diagnostic_questions', []):
                    cls.placements[key].append((t['id'], e))
        cls.edges = {}
        for data in (bank, read('subjects/english-links.json'), read('subjects/chinese.json')):
            cls.topics.update({t['id']: t for t in data['topics']})
            for link in data['links']:
                cls.edges[link['unlocks'], link['prerequisite']] = link

    def test_printed_pages_and_curriculum(self):
        self.assertEqual(sorted(r['printed'] for r in self.records), sorted(PAGES))
        # The digests pin the six reviewed JPEGs, in printed-page order.
        self.assertEqual(digest({r['printed']: r['sha256'] for r in self.records}),
                         '725f46020e4148b280e85603051b2308ffb142f45a2f24f4553c105b58eeeaae')
        self.assertEqual(self.requirement['section'], PLAY)
        self.assertEqual(self.requirement['printed_pages'], [25])
        self.assertTrue(self.requirement['reference'].endswith('#page=28'))
        for r in self.records:
            p = r['printed']
            with self.subTest(page=p):
                self.assertEqual((r['edition'], r['volume'], r['grade']),
                                 (self.book['edition'], '四年级下册', 4))
                self.assertEqual(r['source_page'], p + 5)
                self.assertTrue(r['reference'].endswith(f'/image/{p + 5}.jpg'))
                self.assertEqual((r['standard'], r['outcome']), ('en-comp-2025/4', PLAY))
                self.assertEqual(r['standard_reference'], self.requirement['reference'])
                self.assertEqual(r['standard_printed'], 25)
                lesson, = [e for e in self.book['lessons'] if e['section'] == r['section']]
                self.assertEqual((lesson['unit'], lesson['printed_pages'], lesson['requirements']),
                                 ('Plays', [p], [PLAY]))
                for field in ('topic', 'reference', 'questions'):
                    self.assertEqual(lesson[field], r[field])

    def check_pair(self, r, topic, ids, answers, scoped):
        t = self.topics[topic]
        self.assertEqual((t['grade'], t['band'], t['source']), (6 if scoped else 4, '小学', 'en-comp-2025'))
        self.assertIn(topic, self.requirement['topics'])
        for transfer, (qid, expected) in enumerate(zip(ids, answers, strict=True)):
            with self.subTest(topic=topic, qid=qid):
                self.assertIn(qid, self.requirement['questions'])
                (owner, page), = self.placements[qid]
                self.assertEqual((owner, page['grade'], page['name'], page['volume'], page['unit']),
                                 (topic, 4, r['edition'], r['volume'], 'Plays'))
                self.assertEqual(page['diagnostic_questions'], ids)
                self.assertEqual((page['reader'], page['reference']), (self.book['reader'], r['reference']))
                if topic == r['topic']:
                    self.assertEqual(page['chapter'], r['section'])
                q = self.questions[qid]
                self.assertEqual((q['topic'], q['type'], q.get('transfer', False)),
                                 (topic, 'choice', bool(transfer)))
                self.assertFalse(q.get('preview'))
                self.assertEqual(q.get('textbook_only', False), scoped)
                self.assertTrue(q['hint'].strip() and q['feedback'].strip())
                self.assertRegex(q['prompt'], '[一-龥]')
                self.assertRegex(q['prompt'], '[a-zA-Z]')
                student, key = question_rows(q, 4, t['title'], '', '')
                self.assertEqual(key[4], expected)
                self.assertEqual(student[7 + 'ABCD'.index(key[3])], expected)

    def test_revisions_and_original_keys(self):
        originals = {}
        for r in self.records:
            page = r['printed']
            scoped = page not in (77, 79)
            self.assertEqual(r['topic_grade'], 6 if scoped else 4)
            self.check_pair(r, r['topic'], r['questions'], PAGES[page], scoped)
            for qid in r['questions']:
                before, after = self.history[qid][0], self.questions[qid]
                originals[qid] = before
                self.assertNotEqual(before['prompt'], after['prompt'])
                for field in ('topic', 'id', 'correct', 'transfer', 'textbook_only'):
                    self.assertEqual(before.get(field), after.get(field))
        # A whole-record snapshot keeps the prompts and all answer options used by R716 attempts.
        self.assertEqual(len(originals), 12)
        self.assertEqual(digest(originals), 'a46082ce4016d61104927d2d6236b8310195fe45b346abb29887d3c2c11c393c')

    def test_new_roles_and_grade_safe_links(self):
        plays = [r for r in self.book['lessons'] if r['unit'] == 'Plays']
        self.assertEqual(len(plays), 8)
        self.assertEqual(sorted(item['printed_pages'][0] for item in plays),
                         [76, 76, 77, 78, 79, 80, 81, 81])
        for p, (topic, answers) in ADDITIONS.items():
            r, = [page for page in self.records if page['printed'] == p]
            placement, = [e for e in self.topics[topic]['editions'] if e.get('reference') == r['reference']]
            ids = placement['diagnostic_questions']
            lesson, = [item for item in plays if item['topic'] == topic]
            self.assertEqual(lesson['section'], placement['chapter'])
            self.assertEqual(lesson['requirements'], [PLAY])
            self.assertEqual(lesson['reference'], r['reference'])
            self.assertEqual(lesson['questions'], ids)
            self.assertTrue(set(ids).isdisjoint(r['questions']))
            self.check_pair(r, topic, ids, answers, False)
            subjects = set()
            for (target, peer), link in self.edges.items():
                if target == topic and link['strength'] == 'helpful' and link['reason'].strip():
                    self.assertLessEqual(self.topics[peer]['grade'], 4)
                    subjects.add(self.topics[peer]['subject'])
            self.assertTrue({'英语', '语文'} <= subjects)
