"""Keep the six R749 science pairs tied to their alternate books and standards."""
from collections import Counter
import hashlib
import json
from pathlib import Path
import unittest

from page_reference import has_page, page_numbers
from r761_placements import before_r761


ROOT = Path(__file__).resolve().parents[1]
STANDARD = 'moe-science-2025'
THINK = '第三学段 · 印刷第10页 · 学段目标：科学思维'

# Topic grade, book grade, printed folio, platform image, edition, volume, ISBN, lesson.
BOOKS = {
    'V180': (2, 2, 8, 16, '青岛版（2022课标）', '二年级上册', '978-7-5736-2057-6', '第2课 植物与土壤'),
    'V189': (6, 6, 30, 35, '苏教版（2022课标）', '六年级上册', '978-7-5743-0863-3', '第7课 化石告诉我们什么'),
    'V191': (5, 5, 12, 17, '苏教版（2022课标）', '五年级上册', '978-7-5743-1880-9', '第3课 潜望镜与万花筒'),
    'V194': (6, 5, 43, 49, '教科版（2017课标）', '五年级下册', '978-7-5191-2413-7', '第3课 珍惜水资源'),
    'V195': (5, 6, 22, 27, '教科版（2017课标）', '六年级下册', '978-7-5191-2437-3', '第1课 校园生物大搜索'),
    'V199': (6, 4, 46, 53, '教科版（2022课标）', '四年级上册', '978-7-5191-5024-2', '第6课 胃和小肠里的消化'),
}
# Section, printed standard pages, zero-based answers (basic, transfer).
CLAUSES = {
    'V180': ('第一学段 · 印刷第9–10页 · 学段目标：科学思维', [9, 10], (0, 2)),
    'V189': (THINK + '（2）', [10], (1, 0)),
    'V191': (THINK + '（1）', [10], (2, 1)),
    'V194': (THINK + '（2）', [10], (1, 0)),
    'V195': ('第三学段 · 印刷第12页 · 学段目标：探究实践（1）', [12], (1, 2)),
    'V199': (THINK + '（2）', [10], (1, 2)),
}
# Check the selected meaning too, in case the options move and the key does not.
ANSWERS = {
    'V180': ('土紧贴着分叉的根', '按紧旁边的泥'),
    'V189': ('先有甲层，再落下遗骸，最后有乙层', '甲层先沉积'),
    'V191': ('实线蜡烛的火焰尖和虚线像的火焰尖', '沿原线向镜后数3格'),
    'V194': ('地球上的全部淡水量', '比0.3%小'),
    'V195': ('两天都按图查', '记下格号和零片'),
    'V199': ('内壁纸面摊开后放在同一张方格纸上', '乙的内壁接触面多6格'),
}
# Digest of ordered (URL, original SHA-256) pairs for the lesson, front matter
# and curriculum scans. Descriptive edits do not alter a source identity.
EVIDENCE = {
    'V180': 'c6f97e02d28dc2a97a7af205f0a0a27d05963d41dce5661a72512767c25236a3',
    'V189': 'c916bb1b94d81b34937b439f1a9640f6d34b50d860a7ab5ec1bdf6f41d706b12',
    'V191': '32afc219b6a545cd8b8947294760338b521e9550e273b2c68398811fbd15ff1a',
    'V194': '76884b97a39b77efd385bf7a016ccb960e6bf464e056e45e344f884621dd58c0',
    'V195': 'bd7a9b5987ba326534fb42f85c61d76ae0106f0a6eef74632afec6338bb898a8',
    'V199': '026970ca20fa750b8dc1f5132553d264b212c1a8876f2d56b8de16b7fbc31d46',
}


def read(path):
    return json.loads((ROOT / path).read_bytes())


class ScienceAlternates(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = [r for r in read('handoff/R749/alternates.json') if r['subject'] == '科学']
        pack = read('content/subjects/science.json')
        cls.topics = {t['id']: t for t in pack['topics']}
        cls.questions = [q for q in pack['questions'] if '.r749-' in q['id']]
        cls.clauses = read('content/standards/science.json')[STANDARD]

    def test_six_pairs_leave_seven_original_placements_open(self):
        self.assertCountEqual([r['id'] for r in self.rows], list(BOOKS))
        self.assertEqual(len({r['topic'] for r in self.rows}), 6)
        codes = set(BOOKS) | {'V182'}
        prior = [r for r in read('handoff/R748/remaining.json') if r['id'] in codes]
        self.assertEqual([r for r in read('handoff/R749/remaining.json') if r['id'] in codes], prior)
        old = {r['id']: r for r in prior}
        self.assertEqual(old.keys(), codes)
        self.assertEqual(old['V182']['topic'], old['V199']['topic'])
        self.assertNotEqual(old['V182']['edition'], old['V199']['edition'])
        for code, gap in old.items():
            row, = [r for r in self.rows if r['topic'] == gap['topic']]
            self.assertEqual(row['id'], 'V199' if code == 'V182' else code)
            original = [b for b in before_r761(code, self.topics[gap['topic']])
                        if (b['name'], b['volume']) == (gap['edition'], gap['volume'])]
            self.assertTrue(original, code)
            self.assertFalse(any(has_page(b) and b.get('diagnostic_questions') for b in original), code)

    def test_reviewed_books_and_original_images(self):
        for row in self.rows:
            code = row['id']
            with self.subTest(code=code):
                main, grade, page, leaf, name, volume, isbn, lesson = BOOKS[code]
                topic = self.topics[row['topic']]
                self.assertEqual((topic['subject'], topic['grade'], topic['title']), ('科学', main, row['title']))
                self.assertEqual((row['topic_grade'], row['grade'], row['end_grade']), (main, grade, grade))
                self.assertEqual((row['name'], row['volume'], row['format']), (name, volume, '平台原图'))
                self.assertIn(isbn, row['cover'])
                self.assertTrue(row['chapter'].startswith(f'{lesson} · 印刷第{page}页 · '))
                self.assertTrue(row['location'].startswith(f'印刷第{page}页（国家中小学智慧教育平台图{leaf}）'))
                book = topic['editions'][row['index']]
                for field in ('name', 'volume', 'grade', 'chapter', 'unit', 'location', 'reader', 'reference'):
                    self.assertEqual(book[field], row[field], field)
                self.assertEqual(book['band'], '小学')
                self.assertEqual(book['diagnostic_questions'], row['questions'])
                self.assertTrue(has_page(book))
                self.assertEqual(page_numbers(book), (str(page), str(leaf)))
                source, = row['sources']
                self.assertEqual((row['printed'], row['leaf']), (page, leaf))
                self.assertEqual((source['printed'], source['image'], source['url']), (page, leaf, book['reference']))
                uid = source['url'].split('/assets/')[1].split('.t/')[0]
                self.assertEqual(book['reader'], 'https://basic.smartedu.cn/tchMaterial/detail?'
                                 f'contentType=assets_document&contentId={uid}&catalogType=tchMaterial&subCatalog=dzjc')
                for item in row['sources'] + row['cover_sources']:
                    self.assertIn('/assets/' + uid + '.t/', item['url'])
                    self.assertTrue(item['url'].endswith(f"/transcode/image/{item['image']}.jpg"))
                sources = row['sources'] + row['cover_sources'] + row['standard_sources']
                for item in sources:
                    self.assertIsNone(item['pdf'])
                    self.assertTrue(item['locator'].strip())
                    self.assertNotIn('file', item)
                proof = [(s['url'], s['sha256']) for s in sources]
                self.assertEqual(hashlib.sha256(json.dumps(proof).encode()).hexdigest(), EVIDENCE[code])

    def test_exclusive_pairs_and_shared_standards(self):
        bank = {q['id']: q for q in self.questions}
        ids = [qid for r in self.rows for qid in r['questions']]
        self.assertEqual(len(set(ids)), 12)
        self.assertCountEqual([q['id'] for q in self.questions], ids)
        uses = Counter(qid for t in self.topics.values() for b in t['editions']
                       for qid in b.get('diagnostic_questions', []) if qid in bank)
        self.assertEqual(uses, Counter(ids))
        for row in self.rows:
            with self.subTest(code=row['id']):
                section, pages, answers = CLAUSES[row['id']]
                self.assertIs(row['new'], True)
                self.assertEqual((row['standard'], row['section'], row['standard_kind']), (STANDARD, section, 'page'))
                self.assertEqual([s['printed'] for s in row['standard_sources']], pages)
                clause, = [c for c in self.clauses if c['section'] == section]
                self.assertIn(row['topic'], clause['topics'])
                self.assertEqual(clause['reference'], row['standard_sources'][0]['url'])
                self.assertTrue(row['standard_note'].strip() and clause['outcome'].strip())
                for role, qid, answer, meaning in zip(('basic', 'transfer'), row['questions'],
                                                       answers, ANSWERS[row['id']], strict=True):
                    self.assertEqual(qid, f"{row['topic']}.r749-p{row['printed']}-{role}")
                    linked = [c['section'] for c in self.clauses for q in c['questions'] if q == qid]
                    self.assertEqual(linked, [section])
                    q = bank[qid]
                    self.assertEqual((q['topic'], q['type']), (row['topic'], 'choice'))
                    self.assertIs(q['transfer'], role == 'transfer')
                    self.assertIs(q['textbook_only'], True)
                    self.assertFalse(q.get('preview'))
                    self.assertEqual(len(q['options']), 3)
                    self.assertEqual(len(set(q['options'])), 3)
                    self.assertIs(type(q['correct']), int)
                    self.assertEqual(q['correct'], answer)
                    self.assertIn(meaning, q['options'][answer])
                    self.assertTrue(all(s.strip() for s in [q['prompt'], q['hint'], q['feedback'], *q['options']]))


if __name__ == '__main__':
    unittest.main()
