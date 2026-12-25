"""R720 English recommendations, textbook bridges and recorded curriculum and graph additions."""
from collections import Counter
import json
from pathlib import Path
import unittest


ROOT = Path(__file__).resolve().parents[1]
BATCH = ROOT / 'handoff/R720'
CONTENT = ROOT / 'content'
STANDARD = 'en-comp-2025'
READER = 'https://www.sohu.com/a/1090222739_122740674'
IMAGES = {
    15: 'https://q7.itc.cn/q_70/images01/20261020/16836a5fda9541a0949de88ac39ceeac.jpeg',
    27: 'https://q0.itc.cn/q_70/images01/20261020/41f951edda7c401e95e64c36671420e1.jpeg',
    82: 'https://q2.itc.cn/q_70/images01/20261020/44a7cdd48ea94f62b8cd2fed312f3600.jpeg',
}
BOOKS = {
    '人教版初中英语（新教材）': ('九年级上册', '7055a895-2dbd-8b3d-4988-6c357fe5dae1', 9),
    '外研版初中英语（五四学制·新教材）': ('九年级全一册', 'ed902c9b-1f3a-9106-f610-a2a16e2cd73f', 6),
    '沪教版初中英语（五四学制·新教材）': ('九年级上册', '1dcc5207-c993-09a4-09a8-079686747f38', 7),
}
# Printed page, reviewed image fingerprint, basic/transfer answer keys and selected responses.
PAGES = {
    65: ('74298dfe41f4437aa1c00bb04d37f89ffb6129e9dcb9fd7260358b33f4047718', 'BC',
         ('The singer in red thanked Mei.', 'Our coach invited the player. The player taught us.')),
    15: ('33f73bd06286db446bd4bad05d40c5f80c4ec4f1f17e91972e8faba011b39b75', 'AB',
         ('It might be a button.', 'It must be the key.')),
    82: ('0d0791d68a8580f824b8340525b61c44919c9040976dbee238488d7304484ada', 'CA',
         ('用颜色差异排除一种判断。', '① 禁止触碰，② 排除身份。')),
    27: ('523ffb8cadb4104a837ccd2b460be9e6e86b966b3e35e0416a55815a68173620', 'BC',
         ('亲身尝试怎样改变了对线条的理解。', '邀请读者报名参加活动。')),
    63: ('8941a71776bbe040afa536fdea8e4191004d476f4dad97746fc34a72505871a3', 'BA',
         ('didn’t they', 'have you')),
    64: ('a26b9670363ebaf07f7e0e9c510ee4489919c2365d392bccfab883eff146fc83', 'CB',
         ('询问伙伴是否同意推荐。', '计票表上湖泊一栏的票数。')),
    88: ('d9ef97f18fc961c9350edff717024b08a06bba55439b32ee98922d642ad1fba6', 'AB',
         ('Her eyes are closed and she has headphones on.', 'You looked calm to me, but now I know you felt nervous.')),
    89: ('4bd84389deecc57915eeaaceab6669234bca9d2994c3be67d58360f3888d6d06', 'CA',
         ('I’m grateful for your help.', 'I’ll sketch by myself at noon on Tuesday.')),
    94: ('6e42bf1d7cb176b0c7b11e045efd5adab3c4844be84258de49ceda00b922677a', 'BC',
         ('Send by 4:30. Allow 10 minutes.', '15:00 打印，15:15 开始上传。')),
    98: ('2f9d3e9b9f771750416c5c02f3e15d1d6d8cbdc8f48a45b505301d3cfebb09a7', 'AC',
         ('Pat 想借 Lin 的相机。', 'Jo 愿意开场，建议 Rui 展示照片。')),
    99: ('8c346de73ac37a5206345e8383a8e128bdc261f9279f2bab6c862ddce224f6c7', 'BC',
         ('Don’t wait until morning to look for your keys.', 'Try taking turns with a one-minute timer.')),
    101: ('4ec8b6aa7a3085a67bd21f2bef169a1b1c1f4d0877279b7163561383b6e678c0', 'AB',
         ('Three classes tried it.', 'The project aims to improve teamwork in two schools.')),
    138: ('85c5a278fd2c796d7ec987896fed534ab74a1c488295a9b4c64613a95e3ff3ab', 'CA',
         ('Ask a patient friend to listen at lunch.', 'Use a working title, finish the main points, then review the title.')),
    32: ('ab5e7a1688c9eefcdd88886036743ad1f9a940ffe7ac721d0a5b08b0335cc96d', 'BC',
         ('She tests every zipper twice.', 'Using feedback to improve a design')),
}


def read(path):
    return json.loads(path.read_bytes())


class GradeNineEnglish(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.nine = read(BATCH / 'nine.json')
        cls.bridges = read(BATCH / 'bridge.json')
        cls.alignment = read(BATCH / 'alignment.json')
        links = read(BATCH / 'links.json')
        cls.edges = {(e['prerequisite'], e['unlocks']): e for e in links}
        cls.new = cls.nine + read(BATCH / 'six.json') + read(BATCH / 'math.json')
        cls.recommended = {r['topic']: r for r in read(ROOT / 'handoff/R719/english.json') + cls.nine}
        keys = {p['topic'] for p in cls.new + cls.bridges + cls.alignment}
        keys.update(k for edge in cls.edges for k in edge)
        keys.update(p['recommendation'] for p in cls.bridges)
        cls.topics, cls.questions, cls.links = {}, {}, {}
        paths = [CONTENT / 'curriculum.json', *(CONTENT / 'subjects').glob('english*.json')]
        for name in ('math', 'chinese', 'information-technology'):
            paths.append(CONTENT / f'subjects/{name}.json')
        for path in paths:
            data = read(path)
            cls.topics.update((t['id'], t) for t in data['topics'] if t['id'] in keys)
            cls.questions.update((q['id'], q) for q in data['questions'] if q['topic'] in keys)
            cls.links.update(((e['prerequisite'], e['unlocks']), e) for e in data['links']
                             if (e['prerequisite'], e['unlocks']) in cls.edges)
        inventory = read(CONTENT / 'standards/english-inventory.json')[STANDARD]
        cls.original = {item['section']: item for item in inventory['items']}
        cls.reference = inventory['reference']
        cls.rules = {r['section']: r for r in read(CONTENT / 'standards/english.json')[STANDARD]}

    def check_pair(self, topic, ids):
        self.assertEqual(len(set(ids)), 2)
        for pos, qid in enumerate(ids):
            q = self.questions[qid]
            self.assertEqual((q['topic'], bool(q.get('transfer'))), (topic, bool(pos)))
            self.assertFalse(q.get('preview'))

    def check_rule(self, row):
        key, section = row['topic'], row['section']
        rule, item = self.rules[section], self.original[section]
        page = item['printed_page']
        self.assertEqual(rule['printed_pages'], [page])
        self.assertEqual(rule['reference'], f'{self.reference}#page={page + 3}')
        self.assertIn(key, rule['topics'])
        self.assertTrue(set(row['diagnostic_questions']) <= set(rule['questions']))
        lo, hi = item['grade_range']
        self.assertTrue(lo <= self.topics[key]['grade'] <= hi)
        self.check_pair(key, row['diagnostic_questions'])
        return lo, hi

    def test_nine_textbook_pages_and_answer_keys(self):
        self.assertCountEqual([p['printed'] for p in self.nine], list(PAGES))
        self.assertEqual(len({q for p in self.nine for q in p['diagnostic_questions']}), 28)
        for p in self.nine:
            key, page = p['topic'], p['printed']
            with self.subTest(page=page):
                topic = self.topics[key]
                self.assertEqual((topic['subject'], topic['grade'], topic['band'], topic['source']),
                                 ('英语', 9, '初中', STANDARD))
                self.assertEqual((p['subject'], p['grade'], p['title']), ('英语', 9, topic['title']))
                self.assertTrue(topic['explanation'].strip() and p['follow_up'].strip())
                self.assertIn(topic['goal'], self.rules[p['section']]['outcome'])
                self.check_rule(p)
                ids = p['diagnostic_questions']
                entry, = [e for e in topic['editions'] if e.get('diagnostic_questions') == ids
                          and e.get('reference') == p['reference'] and e.get('chapter') == p['chapter']]
                self.assertEqual((entry['name'], entry['band']), (p['edition'], '初中'))
                for field in ('grade', 'unit', 'volume', 'location'):
                    self.assertEqual(entry[field], p[field])
                self.assertTrue(p['location'].startswith(f'印刷第 {page} 页'))
                if page in IMAGES:
                    self.assertEqual((entry['name'], entry['volume'], entry['reader'], entry['reference']),
                                     ('人教版初中英语（新教材）', '九年级下册', READER, IMAGES[page]))
                else:
                    volume, asset, offset = BOOKS[p['edition']]
                    self.assertEqual(p['volume'], volume)
                    self.assertIn('/assets/' + asset + '.t/', p['reference'])
                    self.assertTrue(p['reference'].endswith(f'/image/{page + offset}.jpg'))
                    self.assertIn('contentId=' + asset, entry['reader'])
                digest, letters, answers = PAGES[page]
                self.assertEqual(p['sha256'], digest)
                for qid, letter, answer in zip(ids, letters, answers, strict=True):
                    q = self.questions[qid]
                    self.assertEqual(q['type'], 'choice')
                    self.assertFalse(q.get('textbook_only'))
                    self.assertTrue(all(q[f].strip() for f in ('prompt', 'hint', 'feedback')))
                    self.assertEqual(len(set(q['options'])), len(q['options']))
                    self.assertEqual(q['correct'], 'ABCD'.index(letter))
                    self.assertEqual(q['options'][q['correct']], answer)
        by_page = {p['printed']: p for p in self.nine}
        self.assertIn('4b 题第 4 小题', by_page[15]['location'])
        self.assertIn('过去的推测', by_page[15]['location'])
        self.assertIn('Grammar 2–3', by_page[82]['chapter'])
        self.assertIn('不确定', by_page[82]['location'])

    def test_earlier_placements_keep_the_senior_exercises(self):
        self.assertEqual(Counter(p['kind'] for p in self.bridges), {'单元导引': 2, '转录样本': 4, '原页': 22})
        self.assertEqual(Counter(p['grade'] for p in self.bridges), {6: 3, 8: 2, 9: 23})
        self.assertEqual(len({p['topic'] for p in self.bridges}), 7)
        self.assertEqual(len({p['recommendation'] for p in self.bridges}), 19)
        seen = set()
        for p in self.bridges:
            key, target = p['topic'], p['recommendation']
            with self.subTest(topic=key, chapter=p['chapter']):
                topic = self.topics[key]
                self.assertEqual((topic['grade'], topic['band']), (p['topic_grade'], '高中'))
                self.assertGreater(topic['grade'], 9)
                entry, = [e for e in topic['editions'] if e['name'] == p['edition']
                          and all(e.get(f) == p[f] for f in ('grade', 'volume', 'unit', 'chapter', 'reference'))
                          and e.get('diagnostic_questions', []) == p['questions']]
                seen.add((key, p['edition'], p['volume'], p['unit'], p['chapter'], p['reference']))
                rec = self.recommended[target]
                self.assertEqual((p['grade'], p['printed'], p['page_reference'], p['volume']),
                                 (rec['grade'], rec['printed'], rec['reference'], rec['volume']))
                self.assertEqual((p['recommended_pair'], p['section']), (rec['diagnostic_questions'], rec['section']))
                self.assertEqual(self.topics[target]['grade'], p['grade'])
                self.check_rule(rec)
                self.assertTrue(any(e.get('reference') == p['page_reference']
                                    and e.get('diagnostic_questions') == p['recommended_pair']
                                    for e in self.topics[target]['editions']))
                if p['kind'] == '单元导引':
                    self.assertIsNone(p['chapter'])
                    self.assertEqual(p['questions'], [])
                    self.assertNotEqual(p['original_reference'], p['reference'])
                    self.assertTrue(any(e['name'] == p['edition'] and e['volume'] == p['volume']
                                        and e.get('unit') == p['unit'] and e.get('diagnostic_questions')
                                        for e in topic['editions']))
                else:
                    self.check_pair(key, p['questions'])
                    self.assertTrue(set(p['questions']).isdisjoint(p['recommended_pair']))
                    if p['kind'] == '原页':
                        self.assertEqual(entry['reference'], rec['reference'])
                    else:
                        self.assertIn('公开样本', entry['name'])
                        self.assertEqual(entry['reference'], p['original_reference'])
                        self.assertNotEqual(entry['reference'], rec['reference'])
        self.assertEqual(len(seen), 28)

    def test_nine_additional_curriculum_pairs(self):
        placements = read(BATCH / 'placements.json')
        self.assertEqual(len(self.alignment), 9)
        added = [q for p in self.alignment for q in p['added']]
        self.assertEqual(len(added), 17)
        self.assertEqual(len(set(added)), 17)
        earlier = 0
        for p in self.alignment:
            with self.subTest(topic=p['topic'], grade=p['grade']):
                self.assertTrue(any(all(r[k] == p[k] for k in ('grade', 'topic', 'diagnostic_questions'))
                                    for r in placements))
                self.assertTrue(set(p['added']) <= set(p['diagnostic_questions']))
                lo, _ = self.check_rule(p)
                earlier += p['grade'] < lo
                self.assertLess(p['grade'], self.topics[p['topic']]['grade'])
        self.assertEqual(earlier, 7)

    def test_recorded_links_for_all_new_topics(self):
        # Extra links in later releases do not invalidate this historical manifest.
        new = {p['topic']: p for p in self.new}
        self.assertEqual(len(new), 27)
        self.assertEqual(len(self.edges), 59)
        self.assertEqual(self.links, self.edges)
        same = 0
        for (src, dst), link in self.edges.items():
            self.assertIn(dst, new)
            self.assertNotEqual(src, dst)
            self.assertEqual(link['strength'], 'helpful')
            self.assertTrue(link['reason'].strip())
            self.assertLessEqual(self.topics[src]['grade'], self.topics[dst]['grade'])
            same += self.topics[src]['subject'] == self.topics[dst]['subject']
        self.assertEqual(same, 29)
        for key, row in new.items():
            for kind in ('same', 'cross'):
                peer = row[kind]
                self.assertIn((peer, key), self.edges)
                self.assertEqual(self.topics[peer]['subject'] == row['subject'], kind == 'same')


if __name__ == '__main__':
    unittest.main()
