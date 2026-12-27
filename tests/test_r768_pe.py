"""The new grade-two PE pair belongs to lesson 5. Keep the lesson 2 entry intact."""
import hashlib
import json
import os
from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[1]
TOPIC = 'pe.name-main-body-functions-and-where-a-baby-develops'
PAIR = [f'{TOPIC}.r768-p34-{kind}' for kind in ('basic', 'transfer')]
IMAGE = ('https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/thematic_course/'
         'b5a8e8f4-30e8-f2b1-fac5-8578755886c1.t/zh-CN/1755147126510/transcode/image/')


def read(name):
    return json.loads((ROOT / name).read_bytes())


class GradeTwoPE(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.page, = [r for r in read('handoff/R768/pages.json') if r['id'] == 'V007']
        cls.bank = read('content/subjects/physical-education.json')
        cls.topic, = [t for t in cls.bank['topics'] if t['id'] == TOPIC]

    def test_placement_preserves_old_chapter_and_grade_one(self):
        old, = [r for r in read('handoff/R767/remaining.json') if r['id'] == 'V007']
        self.assertNotIn('V007', {r['id'] for r in read('handoff/R768/remaining.json')})
        p, t = self.page, self.topic
        self.assertEqual((old['topic'], p['topic'], p['title']), (TOPIC, TOPIC, t['title']))
        self.assertEqual((p['subject'], p['name'], p['volume']),
                         ('体育与健康', old['edition'], '二年级全一册'))
        self.assertEqual((p['index'], p['topic_grade'], p['grade'], p['end_grade'], t['grade']),
                         (3, 2, 2, 2, 2))
        intro, first, new = t['editions'][1:4]
        self.assertEqual((intro['chapter'], intro['reference'], intro['volume']),
                         ('第2课 认识人体的奥秘', old['reference'], old['volume']))
        self.assertNotIn('diagnostic_questions', intro)
        self.assertEqual(first['grade'], 1)
        self.assertEqual(first['diagnostic_questions'], [f'{TOPIC}.sh-a-p5-{k}' for k in ('basic', 'transfer')])
        self.assertEqual((new['unit'], new['grade'], new['band']), ('第5课 打好运动基础', 2, '小学'))
        self.assertEqual(p['reader'], intro['reader'])
        for field in ('name', 'volume', 'unit', 'chapter', 'location', 'reference', 'reader'):
            self.assertEqual(new[field], p[field])
        self.assertEqual(new['diagnostic_questions'], PAIR)
        self.assertEqual(p['questions'], PAIR)
        self.assertIn('大脑', p['location'])
        self.assertIn('不涉及生命孕育', p['reason'])
        self.assertTrue(p['new'])

    def test_questions_and_standard(self):
        p = self.page
        self.assertEqual((p['standard'], p['section']), ('moe-pe-health-2025', '水平一 · 健康教育 · 内容要求（5）'))
        rules = read('content/standards/physical-education.json')[p['standard']]
        rule, = [r for r in rules if r['section'] == p['section']]
        self.assertEqual((rule['stage'], rule['printed_pages'], rule['topics']), (1, [20], [TOPIC]))
        self.assertTrue(set(PAIR) <= set(rule['questions']))
        std, = p['standard_sources']
        self.assertEqual((std['url'], std['printed'], std['pdf']),
                         ('https://qn1-next.xuetangonline.com/17882549454821.pdf#page=23', 20, 23))
        self.assertEqual(rule['reference'], std['url'])
        self.assertEqual(std['sha256'], 'f14e7fcef84698dbc53f46cbe8e5119f8853d65dda7cfa3b549c556b6f33be09')
        correct = ('大脑', '眼睛帮他看见，大脑指挥动作。')
        for i, qid in enumerate(PAIR):
            q, = [q for q in self.bank['questions'] if q['id'] == qid]
            self.assertEqual((q['topic'], q['type'], q['transfer'], q['textbook_only']),
                             (TOPIC, 'choice', bool(i), True))
            self.assertEqual(len(set(q['options'])), 3)
            self.assertEqual(q['options'][q['correct']], correct[i])
            self.assertIn(('接球', '圆牌')[i], q['prompt'])
            self.assertIn('指挥', q['feedback'])
            self.assertNotRegex(q['prompt'] + q['feedback'], '怀孕|孕育|婴儿')
            self.assertEqual(sum(x['prompt'] == q['prompt'] for x in self.bank['questions']), 1)
            assigned = [e['reference'] for t in self.bank['topics'] for e in t['editions']
                        if qid in e.get('diagnostic_questions', [])]
            self.assertEqual(assigned, [IMAGE + '39.jpg'])

    def test_same_book_images(self):
        p = self.page
        self.assertEqual((p['format'], p['printed'], p['leaf']), ('JPEG', 34, 39))
        self.assertIn('2025年6月第1版，2025年6月第1次印刷', p['cover'])
        self.assertIn('978-7-5720-2999-8', p['cover'])
        src, = p['sources']
        self.assertEqual(src['url'], p['reference'])
        self.assertIn('如何快速做出反应', src['locator'])
        self.assertEqual(src['sha256'], '06b6bf1520ccc3dcfa425de392e14824992beaadf000a787eedc72941e6be6e7')
        images = p['cover_sources'] + [src]
        self.assertEqual([s['image'] for s in images], [1, 5, 3, 39])
        for s in images:
            self.assertEqual(s['url'], IMAGE + str(s['image']) + '.jpg')
            self.assertIsNone(s['pdf'])
            self.assertEqual(s['printed'], 34 if s['image'] == 39 else None)

    @unittest.skipUnless(os.getenv('R768_EVIDENCE'), 'Optional local copies of the PE sources')
    def test_originals(self):
        root = Path(os.environ['R768_EVIDENCE']) / 'pe'
        for key in ('sources', 'cover_sources', 'standard_sources'):
            for source in self.page[key]:
                filename = 'pe.pdf' if source['pdf'] else f"{source['image']}.jpg"
                self.assertEqual(hashlib.sha256((root / filename).read_bytes()).hexdigest(),
                                 source['sha256'], filename)


if __name__ == '__main__':
    unittest.main()
