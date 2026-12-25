"""Offline checks for the two R719 English books, their new tasks and corrected references."""
from collections import Counter
import csv
import unittest

from grade_nine_routes import CONTENT, read


RECORD = CONTENT.parent / 'handoff' / 'R719'
SOURCE = 'en-comp-2025'
SHANGHAI = '060066ae-cd3b-d133-02c2-e34685671790'
YILIN = 'ec138881-112c-779f-2fdf-c744667107d3'

# SHA-256 of each reviewed original JPEG, keyed by its printed page in this two-book batch.
SCANS = {
    106: 'c01148eca4ff6ae49b1c1e1ee49d1a666c70e9438fa02b45c6884aef6e79da7d',
    107: '73f35a2eb24fe2c43835d46272f11ddef1b22b72f14d6387a9fea43b7dbbf43e',
    131: 'afa53757d7f8d5c1005c36b4a86dca9cff78e1dde9e1055cc85d6459aee0be93',
    132: '8cc974ed4e86f3907f75d7c658deaeb9337fd5ab940bb3528454d1852a0ce451',
    80: 'bf6c8beabea08cc1bdaac86a794ff5c19be0c579c8e7ef92f411b925c32e3599',
    82: '8e35b58b955aaa5c68f34294b8a10f1617fe3df39fb7f6f77733d058b172142f',
    89: '3490cf5f33975b7da523ff4473e6e07c0dd09789ac2c252f34472177cece9901',
    90: '0f174ee95e81852a2c69be3986aace4e69ed165517c7c4ed54b534f43c99c858',
    91: '433497fec88184a93eb1d186b29b58e72978036b3f4531d2caa38bdf5aaa7555',
}

# Textbook task, curriculum entry, printed curriculum page and ordered answers.
LESSONS = {
    107: ('Notes', '二级 表13 语用知识 2', 23, (1, 2),
          ('No. It’s the library.', 'No. Room 8 on Tuesday.')),
    131: ('Grammar file', '二级 表13 语用知识 2', 23, (0, 1),
          ('Yes, it stops here.', 'No, she isn’t. She’s going by train.')),
    132: ('Grammar file', '二级 表13 语用知识 3', 23, (2, 0),
          ('OK. You take one end and I’ll take the other.', '我和队长先唱，然后我关窗。')),
    80: ('Reading', '三级 八年级 表18 理解性技能 10', 29, (1, 2),
         ('locks 和 melts', '从秋到冬，树叶落尽后树枝积雪。')),
    82: ('Reading A', '三级 表9 语音知识 5', 19, (0, 1),
         ('第 1、3 行一组，第 2、4 行一组。', 'go /ɡəʊ/')),
    89: ('Integration C', '三级 八年级 表18 理解性技能 7', 29, (2, 0),
         ('A 提出送外套，B 表示自己已有。', 'B 说三点会回电话，四点接送还没定。')),
    90: ('Integration D2–D3', '三级 八年级 表18 理解性技能 6', 29, (1, 2),
         ('The lake looks like a silver mirror.', 'We use the leaves to make cards.')),
    91: ('Further study', '三级 八年级 表18 理解性技能 7', 29, (0, 1),
         ('Three peach trees were in flower in our school garden at Qingming in 2025.',
          'In this village, planting was before Grain Rain in 2024 and after it in 2025.')),
}
HUMOUR = 'english.infer-unfamiliar-word-from-contrast-or-explanation'
RHYME = 'english.poem-rhyme-and-rhythm-use-audible-pattern-as-evidence'


class EnglishPages(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = read(RECORD / 'english.json')
        cls.sources = read(RECORD / 'sources.json')
        cls.by_page = {s['printed']: s for s in cls.sources}
        cls.sections = {s['section']: s for s in read('standards/english.json')[SOURCE]}
        inventory = read('standards/english-inventory.json')[SOURCE]
        cls.original = {i['section']: i for i in inventory['items']}
        cls.pdf = inventory['reference']
        cls.topics, cls.questions, cls.links = {}, {}, {}
        keys = {r[k] for r in cls.rows for k in ('topic', 'same', 'cross')} | {HUMOUR, RHYME}
        for name in ('english-primary', 'english-junior-grade7', 'english-junior-grade8',
                     'english-senior', 'chinese', 'math'):
            data = read(f'subjects/{name}.json')
            cls.topics.update((t['id'], t) for t in data['topics'] if t['id'] in keys)
            cls.questions.update((q['id'], q) for q in data['questions'] if q['topic'] in keys)
            cls.links.update(((e['prerequisite'], e['unlocks']), e) for e in data['links']
                             if e['unlocks'] in keys)

    def test_nine_original_pages_and_catalog(self):
        with (CONTENT / 'textbooks/smartedu-core-493379552.csv').open(encoding='utf-8-sig') as f:
            catalog = {row[0]: row[1:6] for row in csv.reader(f)}
        self.assertEqual(catalog[SHANGHAI], ['英语', '初中（五•四学制）', '沪教版', '六年级', '上册'])
        self.assertEqual(catalog[YILIN], ['英语', '初中', '译林版', '八年级', '上册'])
        self.assertCountEqual([s['printed'] for s in self.sources], SCANS.keys())
        self.assertEqual({p: s['sha256'] for p, s in self.by_page.items()}, SCANS)
        for page, source in self.by_page.items():
            if page in (106, 107, 131, 132):
                edition, volume = '沪教版初中英语（五四学制·新教材）', '六年级上册'
                host, uid, version, offset = 'r1', SHANGHAI, '1787711148392', 9
            else:
                edition, volume = '译林版初中英语（新教材）', '八年级上册'
                host, uid, version, offset = 'r2', YILIN, '1787711148584', 1
            self.assertEqual((source['edition'], source['volume']), (edition, volume))
            self.assertEqual(source['reference'], f'https://{host}-ndr.ykt.cbern.com.cn/edu_product/esp/'
                             f'assets/{uid}.t/zh-CN/{version}/transcode/image/{page + offset}.jpg')
            self.assertTrue(source['note'].strip())

    def test_eight_new_lessons(self):
        self.assertCountEqual([r['printed'] for r in self.rows], LESSONS.keys())
        self.assertEqual(len({r['topic'] for r in self.rows}), 8)
        self.assertEqual(len({q for r in self.rows for q in r['diagnostic_questions']}), 16)
        for r in self.rows:
            page = r['printed']
            topic = self.topics[r['topic']]
            for field in ('edition', 'volume', 'reference', 'sha256'):
                self.assertEqual(r[field], self.by_page[page][field])
            grade, uid = (6, SHANGHAI) if page in (107, 131, 132) else (8, YILIN)
            self.assertEqual((topic['source'], topic['subject'], topic['grade'], topic['band']),
                             (SOURCE, '英语', grade, '初中'))
            self.assertEqual((r['subject'], r['grade'], r['title']), ('英语', grade, topic['title']))
            self.assertEqual(r['unit'], '附录' if grade == 6 else 'Unit 6 · Seasons')
            entry, = [e for e in topic['editions'] if e.get('reference') == r['reference']]
            self.assertEqual((entry['name'], entry['band'], entry['grade']), (r['edition'], '初中', grade))
            self.assertIn('contentId=' + uid, entry['reader'])
            for field in ('volume', 'chapter', 'unit', 'location', 'diagnostic_questions'):
                self.assertEqual(entry[field], r[field])
            part = LESSONS[page][0]
            self.assertEqual(topic['section'], part)
            self.assertIn(f' · {part} · ', r['chapter'])
            self.assertTrue(r['location'].startswith(f'印刷第 {page} 页 · {part} · '))
            self.assertTrue(r['follow_up'].strip() and topic['explanation'].strip())

    def test_two_answers_and_printed_curriculum_pages(self):
        for r in self.rows:
            _, label, printed, positions, answers = LESSONS[r['printed']]
            requirement, item = self.sections[label], self.original[label]
            self.assertEqual(r['section'], label)
            self.assertEqual(item['printed_page'], printed)
            low, high = item['grade_range']
            self.assertTrue(low <= r['grade'] <= high)
            self.assertEqual(requirement['printed_pages'], [printed])
            self.assertEqual(requirement['reference'], f'{self.pdf}#page={printed + 3}')
            self.assertIn(SOURCE, requirement['evidence_sources'])
            self.assertIn(r['topic'], requirement['topics'])
            self.assertIn(self.topics[r['topic']]['goal'], requirement['outcome'])
            for n, (qid, choice, answer) in enumerate(zip(r['diagnostic_questions'], positions, answers, strict=True)):
                q = self.questions[qid]
                self.assertEqual((q['topic'], q['type'], q['correct'], q['transfer']),
                                 (r['topic'], 'choice', choice, bool(n)))
                self.assertIn(qid, requirement['questions'])
                self.assertEqual(len(q['options']), 3)
                self.assertEqual(len(set(q['options'])), 3)
                self.assertEqual(q['options'][choice], answer)
                self.assertTrue(all(q[field].strip() for field in ('prompt', 'hint', 'feedback')))
                self.assertFalse(q.get('preview') or q.get('textbook_only'))

    def test_links_for_each_grade(self):
        topics = {r['topic'] for r in self.rows}
        recorded = [e for e in read(RECORD / 'links.json') if e['unlocks'] in topics]
        reviewed, subjects = [], Counter()
        for r in self.rows:
            for relation in ('same', 'cross'):
                peer = self.topics[r[relation]]
                self.assertTrue(1 <= peer['grade'] <= r['grade'])
                self.assertNotEqual(r['topic'], peer['id'])
                self.assertEqual(peer['subject'] == '英语', relation == 'same')
                subjects[peer['subject']] += 1
                link = self.links[peer['id'], r['topic']]
                self.assertEqual(link['strength'], 'helpful')
                self.assertTrue(link['reason'].strip())
                reviewed.append(link)
        self.assertEqual(subjects, {'英语': 8, '语文': 7, '数学': 1})
        self.assertCountEqual(recorded, reviewed)

    def test_corrected_positions_preserve_existing_questions(self):
        for key, suffix, grade, chapter, pages, expected in (
            (HUMOUR, 'shanghai54-g6-upper-poem-humour', 6, '文学角 · 用诗中意外对比解释幽默', [106],
             ('普通出行方式与夸张的超慢坐骑相对照。',
              'The fantastic rides contrast with an ordinary action at the end.')),
            (RHYME, 'yilin8-season-read', 8, 'Unit 6 · Reading A · 回查诗中的韵脚', [80, 82],
             ('gate and late', 'I pull the curtain tight.')),
        ):
            ids = [f'{key}.{suffix}-{mode}' for mode in ('basic', 'transfer')]
            entries = [e for e in self.topics[key]['editions'] if set(ids) & set(e.get('diagnostic_questions', []))]
            self.assertCountEqual([e['reference'] for e in entries], [self.by_page[p]['reference'] for p in pages])
            for e in entries:
                self.assertEqual(e['diagnostic_questions'], ids)
                self.assertEqual(e['grade'], grade)
            fixed, = [e for e in entries if e['chapter'] == chapter]
            source = self.by_page[pages[-1]]
            self.assertEqual((fixed['name'], fixed['volume'], fixed['reference']),
                             (source['edition'], source['volume'], source['reference']))
            self.assertTrue(fixed['location'].startswith(f'印刷第 {pages[-1]} 页 · '))
            for n, qid in enumerate(ids):
                q = self.questions[qid]
                self.assertEqual((q['topic'], q['transfer']), (key, bool(n)))
                self.assertEqual(q['options'][q['correct']], expected[n])
        guide = (CONTENT / 'textbooks/english-junior-shanghai-54-grade6-upper.md').read_text()
        line, = [s for s in guide.splitlines() if '文学角 · 用诗中意外对比解释幽默' in s]
        self.assertIn(f"[第 106 页]({self.by_page[106]['reference']})", line)
        self.assertIn('韵脚', self.by_page[82]['note'])
        self.assertIn('节气', self.by_page[91]['note'])
        survey, = [r for r in self.rows if r['printed'] == 91]
        self.assertIn('节气调查', survey['title'])


if __name__ == '__main__':
    unittest.main()
