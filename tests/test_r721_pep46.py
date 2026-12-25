"""PEP grades 4–6. Check the original page bindings and the new volume worksheets offline."""
from collections import Counter
import hashlib
import unittest

from export_core_practice import question_rows
from export_grade_practice import shared_rows, standard_rows, volume_page
from grade_nine_routes import CONTENT, read


BATCH = CONTENT.parent / 'handoff/R721'
EDITION = '人教版 PEP（三年级起点·新教材）'
SOURCE = 'en-comp-2025'
ANSWERS = {
    '四年级上册': {21: 'BC', 57: 'AB', 64: 'CA', 74: 'BC'},
    '四年级下册': {33: 'AB', 45: 'CA', 69: 'BC', 74: 'AB'},
    '五年级上册': {9: 'CA', 33: 'BC', 57: 'AB'},
    '五年级下册': {5: 'CA', 45: 'BC'},
    '六年级上册': {47: 'AB', 64: 'CA', 74: 'CB'},
}
READINGS = {'五年级上册': (72, 'AC'), '五年级下册': (60, 'AB'), '六年级上册': (48, 'BB')}


class PrimarySelections(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = read(BATCH / 'primary.json')
        audit = read(BATCH / 'pep46.json')
        cls.restored, cls.review = audit['restored'], audit['review']
        cls.guide = (BATCH / 'pep46.md').read_text()
        cls.rules = {r['section']: r for r in read('standards/english.json')[SOURCE]}
        inventory = read('standards/english-inventory.json')[SOURCE]
        cls.original = {r['section']: r for r in inventory['items']}
        cls.pdf = inventory['reference']
        keys = {r['topic'] for r in cls.rows + cls.restored}
        peers = {r[k] for r in cls.rows for k in ('same', 'cross')}
        cls.topics, cls.questions, cls.edges = {}, {}, set()
        for path in (CONTENT / 'subjects').glob('*.json'):
            db = read(path)
            cls.topics.update((t['id'], t) for t in db.get('topics', []) if t['id'] in keys | peers)
            cls.questions.update((q['id'], q) for q in db.get('questions', []) if q['topic'] in keys)
            cls.edges.update(frozenset((e['prerequisite'], e['unlocks'])) for e in db['links']
                             if e['reason'].strip() and (e['unlocks'] in keys or e['prerequisite'] in keys))
        cls.evidence = standard_rows(cls.questions, {k: ['英语'] for k in keys})

    def test_pages_and_remaining_columns(self):
        expected = {(v, p) for v, pages in ANSWERS.items() for p in pages}
        self.assertCountEqual([(r['volume'], r['printed']) for r in self.rows], expected)
        self.assertEqual(len({r['topic'] for r in self.rows}), 16)
        self.assertEqual(len({r['index'] for r in self.review + self.restored}), 284)
        self.assertEqual(Counter(r['status'] for r in self.review), {'未见同页题组': 276, '同页另栏': 5})
        for r in self.review:
            if r['status'] == '同页另栏':
                selected, = [a for a in self.rows if (a['volume'], a['topic'], str(a['printed'])) ==
                             (r['volume'], r['topic'], r['printed'])]
                self.assertNotEqual(r['chapter'], selected['chapter'])
        pages = self.rows + [p for r in self.restored for p in r['scans']]
        digests = '\n'.join(p['sha256'] for p in pages)
        self.assertEqual(hashlib.sha256(digests.encode()).hexdigest(),
                         'bd1b02dd1befa95a6c066a28a8b239fde4184257c75ef71f221ab9262ca428e5')
        self.assertEqual(Counter(p['media'] for p in pages), {'PDF': 4, 'JPEG': 18})
        for p in pages:
            number = p['number']
            if p['media'] == 'PDF':
                self.assertEqual(number, p['printed'] + 6)
                self.assertEqual(p['reference'], f'https://p.20190723.xyz/file/r2:r2_1789022712885_2t7h85.pdf#page={number}')
            else:
                self.assertEqual(number, p['printed'] + 5)
                self.assertIn('-ndr.ykt.cbern.com.cn/edu_product/esp/assets/', p['reference'])
                self.assertTrue(p['reference'].endswith(f'/image/{number}.jpg'))
            self.assertIn(p['reference'], self.guide)

    def check_pair(self, row, answers):
        ids, key, grade, section = (row[k] for k in ('diagnostic_questions', 'topic', 'grade', 'section'))
        topic = self.topics[key]
        self.assertEqual((topic['grade'], topic['subject'], topic['title']), (grade, '英语', row['title']))
        self.assertEqual(row['topic_grade'], grade)
        self.assertIn(section, [s for _, s in shared_rows(self.evidence, *ids)])
        original = self.original[section]
        self.assertEqual(original['grade_range'], [3, 4] if grade == 4 else [5, 6])
        url = f"{self.pdf}#page={original['printed_page'] + 3}"
        self.assertEqual(self.rules[section]['reference'], url)
        line, = [s for s in self.guide.splitlines() if row['follow_up'] in s]
        for value in (row['evidence'], section, url, '、'.join(answers)):
            self.assertIn(value, line)
        for i, (qid, letter) in enumerate(zip(ids, answers, strict=True)):
            q = self.questions[qid]
            self.assertEqual((q['topic'], q['type'], bool(q.get('transfer'))), (key, 'choice', bool(i)))
            _, solution = question_rows(q, grade, row['title'], '', '')
            self.assertEqual(solution[3:5], [letter, q['options']['ABC'.index(letter)]])

    def test_two_page_readings_keep_existing_single_page(self):
        self.assertCountEqual([r['original']['volume'] for r in self.restored], READINGS.keys())
        for r in self.restored:
            a, b = r['original'], r['matched']
            pages = self.topics[r['topic']]['editions']
            self.assertIn(dict(a, diagnostic_questions=r['diagnostic_questions']), pages)
            self.assertIn(b, pages)
            self.assertEqual(a['name'], EDITION)
            self.assertTrue(a['chapter'].endswith('Reading time'))
            for k in ('name', 'grade', 'band', 'volume', 'unit', 'reader'):
                self.assertEqual(a[k], b[k])
            self.assertEqual(r['diagnostic_questions'], b['diagnostic_questions'])
            first, letters = READINGS[a['volume']]
            self.assertIn(f'第{first}–{first + 1}页', a['location'].replace(' ', ''))
            self.assertIn(f'第{first + 1}页', b['location'].replace(' ', ''))
            self.assertEqual([(p['printed'], p['reference']) for p in r['scans']],
                             [(first, a['reference']), (first + 1, b['reference'])])
            self.check_pair(r, letters)

    def test_registered_volume_questions_and_direct_links(self):
        prompts = set()
        for r in self.rows:
            self.check_pair(r, ANSWERS[r['volume']][r['printed']])
            t = self.topics[r['topic']]
            page = volume_page(r, t, self.questions, self.evidence)
            self.assertEqual((page['name'], page['band'], r['edition']), (EDITION, '小学', EDITION))
            for k in ('volume', 'grade', 'unit', 'chapter', 'location', 'reference'):
                self.assertEqual(page[k], r[k])
            self.assertIn(f"第{r['printed']}页", page['location'].replace(' ', ''))
            for kind in ('same', 'cross'):
                peer = self.topics[r[kind]]
                self.assertTrue(1 <= peer['grade'] <= r['grade'])
                self.assertEqual(peer['subject'] == '英语', kind == 'same')
                self.assertIn(frozenset((r[kind], r['topic'])), self.edges)
                self.assertIn(peer['title'], self.guide)
            for qid in r['diagnostic_questions']:
                q = self.questions[qid]
                self.assertTrue(q['textbook_only'])
                self.assertFalse(any(q.get(k) for k in ('audio', 'figure', 'preview')))
                self.assertEqual(len(q['options']), 3)
                self.assertEqual(len(set(q['options'])), 3)
                self.assertTrue(all(q[k].strip() for k in ('prompt', 'hint', 'feedback')))
                prompts.add(q['prompt'])
        self.assertEqual(len(prompts), 32)


if __name__ == '__main__':
    unittest.main()
