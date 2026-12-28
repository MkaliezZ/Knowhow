"""R757 science lessons and the 31 distinct alternatives to standards-only entries."""
import json
from pathlib import Path
import unittest

from page_reference import has_page
from r761_placements import before_r792


ROOT = Path(__file__).resolve().parents[1]
STANDARD = 'moe-science-2025'
# Topic grade, textbook grade, edition index, print, file/image, curriculum page, answer clues.
CASES = {
    'V159': (4, 4, 2, 57, 62, 113, '同一位置、相同时刻', '读数、单位和时间'),
    'V160': (4, 4, 2, 35, 40, 49, '甲鸟类，乙昆虫', '朱鹮是鸟，中华鲟是鱼'),
    'V162': (4, 4, 2, 33, 36, 59, '连着的孔有助于气体通行', '可能帮助储水'),
    'V163': (4, 3, 3, 68, 73, 91, '限制模型轨条移动', '不能从模型计算实际线路速度'),
    'V164': (4, 3, 2, 84, 89, 43, '不动的纸块改变了位置', '3厘米和8厘米'),
    'V165': (4, 4, 2, 82, 87, 36, '音量调低', '保持音量相同、站在门外同一位置'),
    'V167': (4, 3, 2, 51, 56, 85, '沾油纸另按现场分类标识处理', '保留原瓶再用'),
    'V168': (4, 3, 4, 53, 58, 85, '含铜矿石', '新原料和合格铜线产出'),
    'V169': (3, 3, 2, 31, 36, 29, '形状发生了变化', '原来的纸纹和折痕'),
    'V171': (5, 5, 1, 36, 39, 67, '不同人之间可以不同', '可信成人或医务人员'),
    'V172': (5, 5, 5, 28, 33, 20, '氧气约占五分之一', '氮气最多'),
    'V173': (6, 6, 2, 51, 54, 91, '同样测试条件下', '能到达及走错次数'),
    'V174': (6, 6, 3, 46, 49, 13, '盖住名称分类并说依据', '有无载人和资料来源'),
}
TEXTBOOK_ONLY = {'V159', 'V162', 'V169', 'V172', 'V174'}
IMAGES = {'V159', 'V169', 'V173'}


def read(path):
    return json.loads((ROOT / path).read_bytes())


def index(path):
    return {r['id']: r for r in read('handoff/' + path + '.json')}


class ScienceR757(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        bank = read('content/subjects/science.json')
        cls.topics = {t['id']: t for t in bank['topics']}
        cls.bank = {q['id']: q for q in bank['questions']}
        cls.standards = read('content/standards/science.json')[STANDARD]
        cls.books = index('R747/books')
        cls.clauses = index('R747/clauses')
        cls.curriculum = index('R747/standards')
        cls.gaps = index('R754/remaining')
        cls.rows = [p for p in read('handoff/R757/alternates.json') if p['subject'] == '科学']

    def test_all_31_have_distinct_book_pairs_without_replacing_curriculum_entries(self):
        expected = {f'V{i}' for i in range(147, 178)}
        rows = [r for release in (750, 755, 756, 757)
                for r in read(f'handoff/R{release}/alternates.json') if r['id'] in expected]
        self.assertCountEqual([r['id'] for r in rows], expected)
        self.assertEqual(len({k for r in rows for k in r['questions']}), 62)
        for row in rows:
            code = row['id']
            with self.subTest(code=code):
                gap = self.gaps[code]
                self.assertEqual((gap['kind'], gap['edition']), ('standard', 'Knowhow 义教科学课标补充'))
                topic = self.topics[gap['topic']]
                self.assertEqual((row['topic'], row['title'], row['topic_grade']),
                                 (topic['id'], topic['title'], topic['grade']))
                original, = [e for e in before_r792(topic)
                             if (e['name'], e['volume']) == (gap['edition'], gap['volume'])]
                self.assertFalse(original.get('diagnostic_questions'))
                self.assertEqual(original['reference'], self.curriculum[code]['url'])
                entry = topic['editions'][row['index']]
                self.assertNotEqual(entry['name'], original['name'])
                self.assertTrue(has_page(entry))
                for key in ('name', 'volume', 'grade', 'unit', 'chapter', 'location', 'reference', 'reader'):
                    self.assertEqual(entry[key], row[key], key)
                self.assertEqual(entry['diagnostic_questions'], row['questions'])
                self.assertEqual(row['standard'], STANDARD)
                section, = [s for s in self.standards if s['section'] == row['section']]
                self.assertEqual(section['reference'], row['standard_sources'][0]['url'])
                self.assertIn(topic['id'], section['topics'])
                for transfer, qid in zip((False, True), row['questions'], strict=True):
                    self.assertEqual(section['questions'].count(qid), 1)
                    question = self.bank[qid]
                    self.assertEqual((question['topic'], question['transfer']), (topic['id'], transfer))

    def test_archived_source_links_stay_separate_from_question_standards(self):
        originals = [r for r in read('handoff/R757/originals.json') if r['id'] in CASES]
        self.assertCountEqual([r['id'] for r in originals], CASES)
        for row in originals:
            code = row['id']
            with self.subTest(code=code):
                gap, current = self.gaps[code], self.curriculum[code]
                self.assertEqual((row['topic'], row['reference']), (gap['topic'], gap['reference']))
                archived = current
                if code == 'V162':
                    # Ministry PDF leaf 59 is print 52. The revised curriculum pointer
                    # is print 49. The pair addresses structure and function on print 59.
                    archived, = [s for s in current['previous'] if s['url'] == gap['reference']]
                    self.assertEqual((archived['pdf'], archived['printed'], current['printed']), (59, 52, 49))
                self.assertEqual((row['reference'], row['sha256']), (archived['url'], archived['sha256']))
                self.assertIn(f"印刷第{archived['printed']}页", row['locator'])
                if code in ('V159', 'V162'):
                    self.assertNotEqual(archived['url'], self.clauses[code]['url'])
                    self.assertIn(f"第{CASES[code][5]}页", row['result'])
                else:
                    self.assertEqual(archived['url'], self.clauses[code]['url'])

    def test_textbook_evidence_and_grade(self):
        self.assertCountEqual([r['id'] for r in self.rows], CASES)
        for row in self.rows:
            code = row['id']
            with self.subTest(code=code):
                main, grade, pos, page, leaf, *_ = CASES[code]
                self.assertEqual((row['topic_grade'], row['grade'], row['end_grade'], row['index']),
                                 (main, grade, grade, pos))
                self.assertEqual((row['printed'], row['leaf'], row['band']), (page, leaf, '小学'))
                self.assertEqual(row['format'], '平台原图' if code in IMAGES else 'PDF')
                book = self.books[code]
                self.assertEqual((row['name'], row['volume'], row['grade'], row['cover']),
                                 (book['edition'], book['volume'], book['grade'], book['cover']))
                self.assertEqual(row['reference'], book['url'])
                sources = [book, *book.get('support', [])]
                if 'matching_pdf' in book:
                    sources.append(dict(book['matching_pdf'], printed=page))
                for actual, expected in zip(row['sources'], sources, strict=True):
                    for field in ('url', 'printed', 'pdf', 'image'):
                        self.assertEqual(actual.get(field), expected.get(field), field)
                    self.assertTrue(actual['locator'].strip())
                    self.assertEqual(actual['sha256'], expected.get('sha256', book['sha256']))
                if code == 'V159':
                    for actual, expected in zip(row['cover_sources'], book['front'], strict=True):
                        for field in ('image', 'url', 'sha256'):
                            self.assertEqual(actual[field], expected[field])
                else:
                    pdf = book.get('matching_pdf', book)
                    for source, n in zip(row['cover_sources'], (1, 3), strict=True):
                        self.assertEqual(source['url'], pdf['url'].split('#')[0] + f'#page={n}')
                        self.assertEqual((source['pdf'], source['sha256']), (n, pdf['sha256']))

    def test_existing_pairs_standards_and_lesson_boundaries(self):
        lessons = read('handoff/R757/lessons.json')
        self.assertCountEqual([r['id'] for r in lessons], CASES)
        for row in self.rows:
            code = row['id']
            with self.subTest(code=code):
                main, grade, _, _, _, page, *answers = CASES[code]
                clause = self.clauses[code]
                self.assertIs(row['new'], False)
                self.assertEqual(row['questions'], clause['questions'])
                self.assertEqual((row['section'], row['standard_kind']), (clause['section'], 'page'))
                self.assertEqual(clause['grade_band'], '3—4年级' if main <= 4 else '5—6年级')
                source, = row['standard_sources']
                self.assertEqual(source['printed'], page)
                for field in ('printed', 'url', 'sha256', 'locator'):
                    self.assertEqual(source[field], clause[field])
                for qid, clue in zip(row['questions'], answers, strict=True):
                    q = self.bank[qid]
                    self.assertEqual(bool(q.get('textbook_only')), code in TEXTBOOK_ONLY)
                    self.assertFalse(q.get('preview'))
                    self.assertEqual(q['type'], 'choice')
                    self.assertIn(clue, q['options'][q['correct']])
                plan, = [p for p in lessons if p['id'] == code]
                for key in ('topic', 'grade', 'topic_grade', 'reference', 'questions'):
                    self.assertEqual(plan[key], row[key])
                self.assertEqual(plan['review_grade'], max(main, grade))
                self.assertEqual(plan['boundary'], row['reason'])
                for field in ('goal', 'lead', 'basic', 'transfer', 'check', 'prior'):
                    self.assertTrue(plan[field].strip())

    def test_special_locators_and_limits(self):
        rows = {r['id']: r for r in self.rows}
        previous = index('R745/science/alternates')
        for code in ('V163', 'V167', 'V173'):
            row = rows[code]
            # The short chapter alias and long chapter title use just one pair.
            self.assertEqual(row['chapter'], previous[code]['edition']['chapter'])
        self.assertEqual([(s['printed'], s['pdf']) for s in rows['V171']['sources']],
                         [(36, 39), (37, 40), (38, 41)])
        self.assertIn('合读', rows['V171']['reason'])
        self.assertIn('印刷第28页', rows['V172']['location'].replace(' ', ''))
        self.assertIn('没有考查气体在生命活动中的作用', rows['V172']['reason'])
        self.assertIn('改动前后', index('R757/lessons')['V173']['check'])
        for term in ('主题墙报', '简报自查'):
            self.assertIn(term, rows['V174']['reason'])


if __name__ == '__main__':
    unittest.main()
