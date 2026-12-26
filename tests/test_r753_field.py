"""Verify R753 fieldwork book placements, original web lessons and answer evidence."""
from collections import Counter
import json
from pathlib import Path
import unittest
from urllib.parse import unquote

from page_reference import has_page, page_numbers


ROOT = Path(__file__).resolve().parents[1]
STANDARD = 'moe-senior-geography-2025'
AQA = ('https://www.aqa.org.uk/files/resources.geography.AQA-7037-TG-F_PDF/'
       '321e34cfdabf67ffc6fb3ff6fb1accb2e3f7d8a5.pdf')
IOWA = 'https://igs.iihr.uiowa.edu/igs/publications/uploads/2015-12-17_15-12-01_es-3.pdf'
BOOKS = {
    AQA: ('英国 AQA（高中地理野外实习教学指南）', 'A-level Geography 7037 · Teaching guide: Fieldwork',
          '6367915e8bd6eed8b897b29f4c218a2ceedd062ef042ae662e2df728fe654419', '2.0'),
    IOWA: ('美国艾奥瓦州地质调查局（地貌图文资料）', 'A Regional Guide to Iowa Landforms',
           '38da7ed819ef94739844e9e41bf8ef0bfbc5e984d4cfa1ee4e579ab6ef7320e8', '1976'),
}
# Book, printed page, PDF leaf, chapter index, curriculum clause, earlier web pair.
FIELD = {
    'V058': (AQA, 33, 33, 4, '9.4', 'dunes'),
    'V059': (AQA, 30, 30, 3, '9.5', 'upland-cross'),
    'V060': (IOWA, 9, 15, 4, '9.4', 'upland-sketch'),
}


def read(path):
    return json.loads((ROOT / path).read_bytes())


class FieldworkR753(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.gaps = {r['id']: r for r in read('handoff/R751/remaining.json') if r['id'] in FIELD}
        cls.rows = [r for r in read('handoff/R753/alternates.json') if r['id'] in FIELD]
        geo = read('content/subjects/geography.json')
        cls.topics = {t['id']: t for t in geo['topics']}
        keys = {gap['topic'] for gap in cls.gaps.values()}
        cls.questions = [q for q in geo['questions'] if q['topic'] in keys and '.r753-' in q['id']]
        cls.bank = {q['id']: q for q in cls.questions}
        cls.clauses = read('content/standards/geography.json')[STANDARD]

    def test_printed_alternates_and_unpaged_field_studies_council_sources(self):
        self.assertCountEqual([r['id'] for r in self.rows], FIELD)
        for row in self.rows:
            code = row['id']
            with self.subTest(code=code):
                url, page, leaf, index, _, old = FIELD[code]
                name, volume, sha, version = BOOKS[url]
                gap = self.gaps[code]
                topic = self.topics[gap['topic']]
                self.assertEqual((row['topic'], row['title']), (topic['id'], topic['title']))
                self.assertEqual((row['subject'], topic['subject'], topic['grade']), ('地理', '地理', 12))
                self.assertEqual((row['topic_grade'], row['grade'], row['end_grade'], row['band']), (12, 12, 12, '高中'))
                web = [b for b in topic['editions'] if (b['name'], b['volume']) == (gap['edition'], gap['volume'])]
                self.assertFalse(any(has_page(b) for b in web))
                original, = [b for b in web if b.get('diagnostic_questions')]
                self.assertEqual(original['reference'], gap['reference'])
                self.assertEqual(original['diagnostic_questions'],
                                 [f"{topic['id']}.r230-{old}-{kind}" for kind in ('basic', 'transfer')])
                archive, = [s for s in row['sources'] if s.get('source_role') == '原网页存档']
                self.assertEqual(archive, dict(gap['sources'][0], source_role='原网页存档'))
                self.assertEqual((archive['printed'], archive['pdf']), (None, None))

                book = topic['editions'][index]
                self.assertEqual((row['index'], row['name'], row['volume']), (index, name, volume))
                self.assertIn(version, row['cover'])
                for field in ('name', 'volume', 'grade', 'band', 'unit', 'chapter', 'location', 'reader', 'reference'):
                    self.assertEqual(book[field], row[field], field)
                self.assertEqual((row['format'], row['printed'], row['leaf']), ('PDF', page, leaf))
                self.assertEqual((row['reader'], row['reference']), (url, f'{url}#page={leaf}'))
                self.assertEqual(page_numbers(book), (str(page), ''))
                self.assertTrue(has_page(book))
                self.assertIn(f'印刷第{page}页（PDF文件第{leaf}页）', book['location'])
                self.assertIn(f'印刷第{page}页', book['chapter'])
                source = row['sources'][0]
                self.assertEqual((source['url'], source['sha256'], source['printed'], source['pdf']),
                                 (book['reference'], sha, page, leaf))
                if code == 'V060':
                    self.assertIn('图5', source['locator'])
                    method, = [s for s in row['sources'] if s.get('source_role') == '方法对读']
                    self.assertEqual((method['printed'], method['pdf']), (None, 42))
                    self.assertEqual(method['url'], 'https://www.rgs.org/media/35cfbsat/rgs-ibg-guide-to-the-nea.pdf#page=42')
                    self.assertEqual(method['sha256'], 'e4266daa0f839c17d10a73269db201e81e2f42bf214858e1a2acec540811906f')

    def test_curriculum_and_exclusive_pairs(self):
        self.assertCountEqual([q['id'] for q in self.questions], [k for r in self.rows for k in r['questions']])
        placements = Counter(k for topic in self.topics.values() for book in topic['editions']
                             for k in book.get('diagnostic_questions', []) if k in self.bank)
        self.assertEqual(placements, Counter(self.bank.keys()))
        for row in self.rows:
            with self.subTest(code=row['id']):
                _, page, _, index, clause, _ = FIELD[row['id']]
                topic = self.topics[row['topic']]
                section = '高中选修9 · 地理野外实习 · ' + clause
                self.assertEqual((topic['source'], row['standard'], row['section'], row['standard_kind']),
                                 (STANDARD, STANDARD, section, 'page'))
                proof, = row['standard_sources']
                self.assertEqual((proof['printed'], proof['pdf']), (27, 30))
                self.assertIn(section, proof['locator'])
                self.assertEqual(unquote(proof['url']), 'https://cdn.zizzs.com/zixunzhan/'
                                 '普通高中地理课程标准日常修订版（2017年版2025年修订）1762763404306.pdf#page=30')
                self.assertEqual(proof['sha256'], '1f3df5aca5c8d55e8528c6496ab76a7c8c8546424b80402c1f62d2ee88f8df9e')
                registered, = [s for s in self.clauses if s['section'] == section]
                self.assertFalse(registered.get('preparation_only'))
                self.assertIn(topic['id'], registered['topics'])
                pair = [f"{topic['id']}.r753-p{page}-{kind}" for kind in ('basic', 'transfer')]
                self.assertIs(row['new'], True)
                self.assertEqual(row['questions'], pair)
                self.assertEqual(topic['editions'][index]['diagnostic_questions'], pair)
                self.assertLessEqual(set(pair), set(registered['questions']))
                for i, qid in enumerate(pair):
                    q = self.bank[qid]
                    self.assertEqual((q['topic'], q['type'], q['transfer']), (row['topic'], 'choice', bool(i)))
                    self.assertIs(q['textbook_only'], True)
                    self.assertFalse(q.get('preview'))
                    self.assertEqual(len(q['options']), 4)
                    self.assertEqual(len({option.strip() for option in q['options']}), 4)
                    self.assertTrue(all(t.strip() for t in [q['prompt'], q['hint'], q['feedback'], *q['options']]))
                    self.assertIs(type(q['correct']), int)
                    self.assertIn(q['correct'], range(len(q['options'])))

    def check_answers(self, code, *evidence):
        row, = [r for r in self.rows if r['id'] == code]
        for uid, (given, expected, reasoning) in zip(row['questions'], evidence, strict=True):
            with self.subTest(uid=uid):
                q = self.bank[uid]
                for fact in given:
                    self.assertIn(fact, q['prompt'])
                self.assertEqual(q['options'][q['correct']], expected)
                for fact in reasoning:
                    self.assertIn(fact, q['feedback'])

    def test_reverse_chainage_and_matching_slopes(self):
        cover = {30: 60, 50: 40, 70: 20}
        self.check_answers('V058',
            (('100米', '海侧起算，30米', '陆侧沿原线反向', '30、50、70米', '60%、40%、20%'),
             f'从海侧30米处标{cover[100 - 30]}%', ('70米', '20%')),
            (('甲站坡度6°、有小径、植被盖度25%', '乙站6°、无小径、盖度55%'),
             f'甲、乙坡度相同，有小径的甲站低{55 - 25}个百分点，原因仍待核实', ('同为6°', '其他条件')))

    def test_drumlin_maximum_width_and_height_datum(self):
        widths = {'甲': 60, '乙': 80, '丙': 50}
        widest = max(widths, key=widths.get)
        self.check_answers('V059',
            (('240米', '甲、乙、丙', '60米、80米、50米', '最大宽度'),
             f'{widest}线，{240 / widths[widest]:g}', ('240÷80＝3',)),
            (('较低坡脚', '宽80米、相对高度12米', '15米和95米', '102米和105米', '114米'),
             '宽和高度均相同', (f'95−15＝{95 - 15}米', f'114−102＝{114 - min(102, 105)}米')))

    def test_field_sketch_direction_and_depth(self):
        self.check_answers('V060',
            (('村庄北面的山脊', '朝北', '右侧近景'), '村北山脊，朝北，邻湖一端在右侧近景', ('视点', '视向')),
            (('同一观景点', '东北方', '甲图正朝北，乙图正朝东'),
             '甲图在右、乙图在左，均为近岛远峰', ('右前方', '左前方', '距离顺序不变')))


if __name__ == '__main__':
    unittest.main()
