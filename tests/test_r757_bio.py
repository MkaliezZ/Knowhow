"""R757 public readings. Optional PDF replay uses R757_BIO_EVIDENCE and pypdfium2."""
from collections import Counter
from decimal import Decimal
from fractions import Fraction
from hashlib import sha256
import json
import os
from pathlib import Path
import re
import unittest

from check_r770_sessions import before_r770
from page_reference import has_page, page_numbers
from r761_placements import before_r788


ROOT = Path(__file__).resolve().parents[1]
STANDARD = 'moe-senior-biology-2025'
STD_SHA = 'f5924aedf3b776a8031f159c90893384a876891f261d8eb00a5b8b7840199cbf'
DUTY = '附录1 · 社会责任水平2（第 76 页）'
# Grade, edition index, printed/PDF page, section, printed standard page, alternate PDF and hash.
SOURCES = {
    'V124': (11, 4, 6, DUTY, 76, 'intro.pdf',
             'https://www.who.int/docs/default-source/documents/publications/an-introduction-to-risk-communication.pdf',
             'dae91def2e21c050f69ff81bde0a29ced1dc4872c2ffeb2ea7471c0c2dfd9498'),
    'V125': (11, 3, 7, DUTY, 76, 'slides.pdf',
             'https://cdn.who.int/media/docs/default-source/documents/emergencies/'
             'emergency-risk-communication-training/emergency-risk-communication-training-module-a-introduction.pdf',
             'ed1ef04f8090db2625da310a255feddc8a547e8e4c3072aa819ad63f59306a1b'),
    'V130': (12, 5, 7, '地方选修 · 现实生活应用 · 3 传染病与防控', 33, 'gather.pdf',
             'https://www.who.int/docs/default-source/immunization/immunization-coverage/gather_checklist.pdf',
             'a0e968ab28a24363b3ff7d20be6a0251c296109eab9a7b273075eb02798adef5'),
    'V131': (11, 5, 4, '选择性必修3 生物技术与工程 · 内容要求3.2.3（第 28 页）', 28, 'food.pdf',
             'https://www.fao.org/4/k6993e/k6993e.pdf',
             '52a6c9bb8c0ae4d940a03eb5e992f5b8176a2feaf7265c3a072a88503f6ed639'),
}
# All edition entries preceding the R757 additions, in their original order.
OLD_EDITIONS = {
    'V124': 'ca5cfcd4911c8c87bc2fd1dc4a49e41fd04a68eb464800031a426f0ed3256585',
    'V125': '9709a301edbc9aadf5fefa4ba45c1cb94fecf7c8cc4594b7093eeb2575bf33e4',
    'V130': '00c9ca783bdac1a3e7e81a4c3dec32a3bdb28f978abbbc7010dd5c255aef8fbd',
    'V131': '63d13efc3d4f04118cbad0d89766c181022e1fa47d6eedca0137e0d9aacf7c74',
}


def read(name):
    return json.loads((ROOT / name).read_bytes())


class R757PublicReadings(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.originals = {r['id']: r for r in read('handoff/R754/remaining.json')}
        cls.records = [r for r in read('handoff/R757/alternates.json') if r['id'] in SOURCES]
        cls.rows = {r['id']: r for r in cls.records}
        cls.standards = read('content/standards/biology.json')[STANDARD]
        bank = read('content/subjects/biology.json')
        cls.topics = {t['id']: t for t in bank['topics']}
        cls.questions = {q['id']: q for q in bank['questions']}
        cls.ids = Counter(q['id'] for q in bank['questions'])

    def pair(self, code):
        return [self.questions[k] for k in self.rows[code]['questions']]

    def answer(self, q, value):
        self.assertEqual(q['options'].count(value), 1)
        self.assertEqual(q['correct'], q['options'].index(value))

    def test_original_web_pages_and_separate_published_readings(self):
        self.assertCountEqual([r['id'] for r in self.records], SOURCES.keys())
        for code, (grade, index, page, _, _, filename, url, digest) in SOURCES.items():
            with self.subTest(code=code):
                original, row = self.originals[code], self.rows[code]
                topic = self.topics[original['topic']]
                self.assertEqual((row['topic'], row['title']), (topic['id'], topic['title']))
                self.assertEqual((row['subject'], row['band'], topic['source']), ('生物', '高中', STANDARD))
                self.assertEqual((row['grade'], row['end_grade'], row['topic_grade'], topic['grade']), (grade,) * 4)
                self.assertEqual(original['kind'], 'web')
                old = before_r788(topic)[:index]
                if code == 'V131':
                    old[0] = before_r770(code, topic['id'], old[0])
                snapshot = json.dumps(old, ensure_ascii=False, sort_keys=True, separators=(',', ':'))
                self.assertEqual(sha256(snapshot.encode()).hexdigest(), OLD_EDITIONS[code])
                registered, = [b for b in old if b.get('reference') == original['reference']]
                self.assertEqual((registered['name'], registered['volume']), (original['edition'], original['volume']))
                self.assertFalse(has_page(registered))
                self.assertNotEqual(row['volume'], registered['volume'])
                book = topic['editions'][index]
                self.assertEqual((row['index'], row['printed'], row['leaf'], row['format']), (index, page, page, 'PDF'))
                for key in ('name', 'volume', 'grade', 'unit', 'chapter', 'location', 'reference', 'reader'):
                    self.assertEqual(row[key], book[key], key)
                self.assertEqual((row['reader'], row['reference']), (url, f'{url}#page={page}'))
                self.assertTrue(has_page(book))
                self.assertEqual(page_numbers(book), (str(page), ''))
                self.assertIn(f'印刷第{page}页（PDF文件第{page}页）', book['location'])
                body, = row['sources']
                self.assertEqual((body['printed'], body['pdf']), (page, page))
                covers = {'V125': [(1, 1), (2, 2)], 'V131': [(None, 1)]}.get(code, [(1, 1)])
                self.assertEqual([(p['printed'], p['pdf']) for p in row['cover_sources']], covers)
                for proof in [body, *row['cover_sources']]:
                    self.assertEqual((proof['url'], proof['sha256']), (f"{url}#page={proof['pdf']}", digest))
        self.assertIn('2014', self.rows['V124']['cover'])
        self.assertIn('2016', self.rows['V125']['cover'])
        self.assertIn('2018', self.rows['V130']['volume'])
        self.assertIn('ABDC-10/7.1', self.rows['V131']['volume'])
        self.assertIn('2010 年 1 月', self.rows['V131']['cover'])
        if os.environ.get('R757_BIO_EVIDENCE'):
            self.replay(Path(os.environ['R757_BIO_EVIDENCE']))

    def test_registration_and_curriculum_scope(self):
        used = Counter(k for topic in self.topics.values() for e in topic['editions']
                       for k in e.get('diagnostic_questions', []) if '.r757-' in k)
        for code, row in self.rows.items():
            with self.subTest(code=code):
                _, index, page, section, printed = SOURCES[code][:5]
                self.assertEqual((row['standard'], row['section'], row['standard_kind']), (STANDARD, section, 'page'))
                proof, = row['standard_sources']
                self.assertEqual((proof['printed'], proof['pdf'], proof['sha256']), (printed, printed + 3, STD_SHA))
                self.assertTrue(proof['url'].endswith(f'1762856973305.pdf#page={printed+3}'))
                clause, = [c for c in self.standards if c['section'] == section]
                self.assertFalse(clause.get('preparation_only'))
                topic = row['topic']
                self.assertIn(topic, clause['topics'])
                pair = [f'{topic}.r757-p{page}-{kind}' for kind in ('basic', 'transfer')]
                self.assertIs(row['new'], True)
                self.assertEqual(row['questions'], pair)
                self.assertEqual(self.topics[topic]['editions'][index]['diagnostic_questions'], pair)
                self.assertCountEqual([k for k in self.ids if k.startswith(topic + '.r757-')], pair)
                for i, q in enumerate(self.pair(code)):
                    key = q['id']
                    self.assertEqual((self.ids[key], used[key], clause['questions'].count(key)), (1, 1, 1))
                    self.assertEqual((q['topic'], q['type']), (topic, 'choice'))
                    self.assertIs(q['transfer'], bool(i))
                    self.assertIs(q['textbook_only'], True)
                    self.assertEqual(len(set(q['options'])), 3)
                    self.assertEqual(len(q['options']), 3)
                    self.assertTrue(all(x.strip() for x in [q['prompt'], *q['options'], q['feedback'], q['hint']]))
        self.assertIn('模块开设建议', self.rows['V130']['standard_sources'][0]['locator'])
        self.assertIn('统计阅读拓展', self.rows['V130']['standard_note'])
        self.assertIn('食品应用', self.rows['V131']['standard_note'])
        self.assertIn('阅读拓展', self.rows['V131']['standard_note'])

    def test_public_statements_and_role_boundaries(self):
        communication, poll = self.pair('V124')
        self.assertIn('是否上网还没有决定', communication['prompt'])
        self.answer(communication, '说明已批准校内展示，上网展示尚未决定，并留下后续查询渠道')
        total, understood, unclear, blank = map(int, re.findall(r'(\d+)位', poll['prompt']))
        self.assertEqual((total, understood, unclear, blank), (40, 26, 9, 5))
        self.assertEqual(total, understood + unclear + blank)
        self.answer(poll, f'公布{understood}人看懂、{unclear}人没看懂、{blank}人未答，并针对读者提出的图例问题补充说明')
        self.assertIn('未答者的理解情况未知', poll['feedback'])
        role, record = self.pair('V125')
        self.assertIn('委员会决定是否开放', role['prompt'])
        self.answer(role, '解释已经公布的调整原因，听取问题并把未解答的部分转交委员会')
        self.assertIn('自行决定是否公开署名', record['prompt'])
        self.answer(record, '发生了信息交流，署名选择和作品审核结果仍须分别核对')
        self.assertIn('课堂设定', self.rows['V125']['standard_note'])

    def test_coverage_denominators_and_food_label_units(self):
        basic, transfer = self.pair('V130')
        total, initial, late = map(int, re.findall(r'(\d+)人', basic['prompt']))
        self.assertIn('每名目标成员至多计一次', basic['prompt'])
        self.assertEqual((total, initial, late), (800, 600, 40))
        revised = Fraction((initial + late) * 100, total)
        self.answer(basic, f'{revised}%，用补报后的{initial+late}人除以{total}人')
        before, group1, after, group2 = map(int, re.findall(r'(\d+)人', transfer['prompt']))
        self.assertEqual((before, group1, after, group2), (720, 900, 760, 1000))
        a, b = Fraction(before * 100, group1), Fraction(after * 100, group2)
        self.assertEqual(a-b, 4)
        self.answer(transfer, f'登记增加{after-before}人，覆盖率却从{a}%变为{b}%，要同时说明分母也上调了')
        self.assertIn('降低4个百分点', transfer['feedback'])
        label, compare = self.pair('V131')
        self.assertIn('等质量成品的蛋白质含量', label['prompt'])
        self.answer(label, '每100克含蛋白质的克数')
        entries = re.findall(r'每(\d+)克含蛋白质([\d.]+)克', compare['prompt'])
        self.assertEqual(entries, [('100', '3.2'), ('150', '4.5')])
        x, y = [Decimal(value) * 100 / Decimal(weight) for weight, value in entries]
        self.answer(compare, f'乙折合每100克含蛋白质{y:.1f}克，甲每100克多{x-y:.1f}克')
        self.assertIn('香气评分不参与', compare['feedback'])

    def replay(self, folder):
        """Recheck only the reviewed page headings, footers and file digests, without networking."""
        import pypdfium2 as pdf
        # The two 2020 questions are anchors in one page. These hashes refer to this
        # review's HTML captures, not the earlier changing web responses in R754.
        captures = {
            'V124.html': ('118360c1f92caa40c38fee5dcdaeacfbbdb33263324a0e5bc667bef5c1af478b',
                          ['Risk communication only works', 'Risk communication refers']),
            'V130.html': ('cb9a2137a4319cc6a7e1883d110c22b9986bc13ff25ec05c286c799c9ca9f453',
                          ['Numerators may be:', 'Denominator inaccuracies']),
            'V131.html': ('a96929daaa98b93bbc50bbd7a5b92c6e3c1dddcab05d2236fa6c68fb262a01df',
                          ['id="biotech"', 'A general term used']),
        }
        for filename, (digest, terms) in captures.items():
            content = (folder / filename).read_bytes()
            self.assertEqual(sha256(content).hexdigest(), digest, filename)
            for term in terms:
                self.assertTrue(term.encode() in content, term)
        markers = {'V124': ('concerns', 'honest'), 'V125': ('What is risk communication?', 'experts or officials'),
                   'V130': ('target population', 'incomplete'), 'V131': ('taste, aroma', 'nutritional value')}

        def check_page(document, leaf, printed, terms):
            page = document[leaf-1]
            text = page.get_textpage()
            w, h = page.get_size()
            footer = text.get_text_bounded(0, 0, w, h * .095)
            self.assertRegex(footer, rf'(?<!\d){printed}(?!\d)')
            compact = ''.join(text.get_text_range().split())
            for term in terms:
                self.assertTrue(''.join(term.split()) in compact, term)

        for code, (_, _, page, _, _, filename, _, digest) in SOURCES.items():
            path = folder / filename
            self.assertEqual(sha256(path.read_bytes()).hexdigest(), digest, filename)
            with pdf.PdfDocument(path) as document:
                check_page(document, page, page, markers[code])
        path = folder / 'bio.pdf'
        self.assertEqual(sha256(path.read_bytes()).hexdigest(), STD_SHA)
        with pdf.PdfDocument(path) as document:
            for page, label in ((28, '3.2.3'), (33, '传染病与防控'), (76, '社会责任')):
                check_page(document, page+3, page, [label])


if __name__ == '__main__':
    unittest.main()
