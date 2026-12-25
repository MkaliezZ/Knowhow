"""Verify the four R726 English page selections independently of the export."""
from collections import Counter
import unittest

from grade_nine_routes import CONTENT, read


# Printed page, image number, original image path and digest checked at review.
PAGES = {
    3: (30, 35, 'r1', '67432bc9-6583-48f2-9a4e-0ea769fda248.t/zh-CN/1771985216880',
        'a7cc06dcfa65f9b8dff97d074865fa51c683031d3849d472c121202b3bc69392'),
    6: (16, 21, 'r1', '9e2878bf-964d-47fb-85ba-937cf61159a5.t/zh-CN/1787124863155',
        '7c768f22eb8ed84d27c5e17378b229d1d193d9ae208a90c19ecf9fa3c2408d44'),
    7: (61, 70, 'r3', 'e5f301c2-717a-415b-93db-d4e5f3a1dd10.t/zh-CN/1771985158382',
        'b41597e65e34b9eaba723a2c3ddef6da76ca0af0681228c886d3a0ce49f53285'),
    9: (46, 55, 'r3', '7055a895-2dbd-8b3d-4988-6c357fe5dae1.t/zh-CN/1787125865626',
        '67488333de14ab0c10b6156db4f9c08673b907777e837bb2f4feb29126b71556'),
}
UNITS = {
    3: ('short-vowel-decoding', '三年级下册', 'Unit 3 Learning better'),
    6: ('group-conversation-keep-proposal-and-agreement-separate', '六年级上册', 'Unit 2 Getting together'),
    7: ('timeline-past', '七年级下册', 'Unit 8 Once upon a Time'),
    9: ('passive-time-and-modal-separate-test-plan-and-capability', '九年级上册', 'Unit 5 Power of Ideas'),
}
SECTIONS = {
    3: ('一级 表9 语音知识 3', 19),
    6: ('二级 表8 语篇类型 1', 18),
    7: ('附录 4 第 141 页 · 三（三）2 一般过去时', 141),
    9: ('附录 4 第 141 页 · 三（四）2 一般过去时的被动语态', 141),
}
# Each standalone task needs the cue, a single keyed choice and explanatory evidence.
ANSWERS = {
    3: [('/ɪ/', 1, 'dig /dɪɡ/', '/ɪ/'), ('pine /paɪn/', 2, 'pin 和 win', '/aɪ/')],
    6: [('Good idea!', 0, 'Make paper stars.', '纸星星'),
        ('three by the lake', 1, 'Sunday at three in the afternoon, by the lake.', '下午三点')],
    7: [('上周六', 2, 'Mona read a story to her cousin last Saturday.', 'last Saturday'),
        ('Last night', 0, 'sleeps, saw, ran', '过去动作')],
    9: [('Yesterday', 1, 'The wet leaves were pressed between two boards yesterday.', 'were pressed'),
        ('On Monday we filled two trays', 2, 'Two trays were filled with sand on Monday.', 'were filled')],
}


class EnglishPageSelections(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = read(CONTENT.parent / 'handoff/R726/english.json')
        cls.inventory = {i['section']: i for i in
                         read('standards/english-inventory.json')['en-comp-2025']['items']}
        cls.standards = {s['section']: s for s in read('standards/english.json')['en-comp-2025']}
        cls.topics, cls.bank, cls.prompts = {}, {}, Counter()
        for path in [CONTENT / 'curriculum.json', *sorted((CONTENT / 'subjects').glob('english*.json'))]:
            data = read(path)
            cls.topics.update((t['id'], t) for t in data['topics'] if t['subject'] == '英语')
            for q in data['questions']:
                cls.prompts[q['prompt'].strip()] += 1
                if '.r726-g' in q['id'] and q['topic'].startswith('english.'):
                    cls.bank[q['id']] = q

    def test_preserved_unit_and_new_page_in_same_edition(self):
        self.assertCountEqual([r['grade'] for r in self.rows], PAGES.keys())
        for r in self.rows:
            g = r['grade']
            with self.subTest(grade=g):
                slug, volume, unit = UNITS[g]
                name = '人教版 PEP（三年级起点·新教材）' if g <= 6 else '人教版初中英语（新教材）'
                self.assertEqual(r['topic'], 'english.' + slug)
                self.assertEqual(r['target'], r['topic'])
                topic = self.topics[r['topic']]
                self.assertEqual(topic['grade'], g)
                self.assertLess(r['n'], r['target_n'])
                for key, index in [('original', 'n'), ('current', 'target_n')]:
                    e = topic['editions'][r[index]]
                    self.assertEqual(e, r[key])
                    self.assertEqual((e['grade'], e['name'], e['volume'], e['unit']), (g, name, volume, unit))
                self.assertFalse(r['original'].get('diagnostic_questions'))
                self.assertTrue(r['original']['reference'].startswith('https://www.pep.com.cn/'))
                printed, image, host, path, digest = PAGES[g]
                reference = (f'https://{host}-ndr.ykt.cbern.com.cn/edu_product/esp/assets/'
                             f'{path}/transcode/image/{image}.jpg')
                self.assertEqual((r['reference'], r['sha256']), (reference, digest))
                page = r['current']
                self.assertEqual(page['reference'], reference)
                self.assertIn(f'第{printed}页', page['chapter'])
                self.assertIn(f'印刷第{printed}页（国家平台第{image}图）', page['location'])
                if g == 3:
                    # The audio directory and the printed book use different unit titles.
                    self.assertIn('Tools and senses for learning', page['location'])
                    self.assertIn('Learning better', page['location'])

    def test_grade_and_whole_pair_in_one_standard(self):
        for r in self.rows:
            g = r['grade']
            with self.subTest(grade=g):
                section, page = SECTIONS[g]
                self.assertEqual(r['section'], section)
                item, rule = self.inventory[section], self.standards[section]
                self.assertEqual(item['printed_page'], page)
                lo, hi = item['grade_range']
                self.assertTrue(lo <= g <= hi)
                self.assertFalse(item.get('comprehension_only'))
                self.assertIn(page, rule['printed_pages'])
                self.assertTrue(rule['reference'].endswith(f'#page={page + 3}'))
                self.assertIn(r['topic'], rule['topics'])
                self.assertLessEqual(set(r['current']['diagnostic_questions']), set(rule['questions']))

    def test_original_textbook_only_choice_pairs(self):
        self.assertCountEqual(self.bank.keys(), [key for r in self.rows
                                                for key in r['current']['diagnostic_questions']])
        for r in self.rows:
            g = r['grade']
            ids = [f"{r['topic']}.r726-g{g}-{kind}" for kind in ('basic', 'transfer')]
            self.assertEqual(r['current']['diagnostic_questions'], ids)
            for i, key in enumerate(ids):
                with self.subTest(question=key):
                    q = self.bank[key]
                    cue, answer, text, evidence = ANSWERS[g][i]
                    self.assertEqual((q['topic'], q['type']), (r['topic'], 'choice'))
                    self.assertTrue(q['textbook_only'])
                    self.assertFalse(q.get('preview') or q.get('audio') or q.get('image'))
                    self.assertIs(q.get('transfer', False), bool(i))
                    self.assertEqual(self.prompts[q['prompt'].strip()], 1)
                    self.assertIn(cue, q['prompt'])
                    self.assertEqual(len(q['options']), 3)
                    self.assertEqual(len({s.strip() for s in q['options'] if s.strip()}), 3)
                    self.assertIs(type(q['correct']), int)
                    self.assertEqual((q['correct'], q['options'][q['correct']]), (answer, text))
                    self.assertTrue(q['hint'].strip())
                    self.assertNotEqual(q['hint'], q['feedback'])
                    self.assertIn(evidence, q['feedback'])


if __name__ == '__main__':
    unittest.main()
