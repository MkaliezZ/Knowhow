"""Keep the R751 chemistry readings separate from the LearnChemE and EIA web lessons."""
from collections import Counter
from hashlib import sha256
import json
from pathlib import Path
import unittest
from urllib.parse import unquote

from page_reference import has_page, page_numbers
from r761_placements import before_r788


ROOT = Path(__file__).resolve().parents[1]
STANDARD = 'moe-senior-chemistry-2025'
BAGHDAD = '2a4e78eeb5bec1df67ca927e65bce149029c271606b3dfd340e0cc8183cf2b78'
NREL = '898a7c27f9cb676b178b2c80ec9282bdc5bf9dd9c1c5d3c9959b302f182c9ed8'
CURRICULUM = 'f731543b5cd3fe3dc95657d410ab92d91fe081b31045ee62693cdad8eebeef7f'
# Edition index, printed and file pages, source digest, source landmark.
BOOKS = {
    'V031': (7, 134, 4, BAGHDAD, '12.3'),
    'V032': (7, 135, 5, BAGHDAD, 'E12.2'),
    'V033': (10, 2, 2, NREL, '4 MWh'),
}
# The three complete placement lists before R751, including unpaged web entries.
PREVIOUS = {
    'V031': 'e0f1dbd881f535a776f0a99e40984a77c54f890e6423277e829fb34d7be2a67f',
    'V032': '6ad0da6a28aa6aaf57ba3b29a1eaa360ff2878c996e122c8ab3aafdec720eaf8',
    'V033': 'e05518c95c3b8fef6b11e89e7448c07a74aee0a761e82edbb59e16597f835bde',
}


def read(name):
    return json.loads((ROOT / name).read_bytes())


class ChemistryR751(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        pack = read('content/subjects/chemistry.json')
        cls.topics = {t['id']: t for t in pack['topics']}
        cls.questions = {q['id']: q for q in pack['questions']}
        cls.clauses = read('content/standards/chemistry.json')[STANDARD]
        cls.old = {r['id']: r for r in read('handoff/R748/chemistry.json')}
        cls.rows = [r for r in read('handoff/R751/alternates.json') if r['subject'] == '化学']

    def test_originals_and_new_paged_books(self):
        self.assertCountEqual([r['id'] for r in self.rows], BOOKS.keys())
        for row in self.rows:
            code = row['id']
            with self.subTest(code=code):
                index, printed, leaf, digest, landmark = BOOKS[code]
                old = self.old[code]
                self.assertEqual(row['topic'], old['topic'])
                self.assertIsNone(old['source']['printed'])
                self.assertNotEqual(row['reader'], old['source']['url'])
                topic = self.topics[row['topic']]
                self.assertEqual(row['title'], topic['title'])
                self.assertEqual((topic['grade'], row['topic_grade'], row['grade'], row['end_grade']),
                                 (12, 12, 12, 12))
                self.assertEqual(row['index'], index)
                earlier = before_r788(topic)[:index]
                snapshot = json.dumps(earlier, sort_keys=True, ensure_ascii=False, separators=(',', ':'))
                self.assertEqual(sha256(snapshot.encode()).hexdigest(), PREVIOUS[code])
                self.assertTrue(any(e['reference'] == old['source']['url'] for e in earlier))
                book = topic['editions'][index]
                for key in ('name', 'volume', 'grade', 'unit', 'chapter', 'location', 'reference', 'reader'):
                    self.assertEqual(book[key], row[key], key)
                self.assertEqual(book['diagnostic_questions'], row['questions'])
                self.assertTrue(has_page(book))
                self.assertEqual(page_numbers(book), (str(printed), ''))
                self.assertEqual((row['printed'], row['leaf'], row['format']), (printed, leaf, 'PDF'))
                self.assertIn(f'印刷第{printed}页（PDF文件第{leaf}页）', book['location'])
                self.assertIn(landmark, row['sources'][0]['locator'])
                self.assertEqual(row['reference'], row['sources'][0]['url'])
                if code == 'V033':
                    self.assertEqual(row['reader'], 'https://docs.nlr.gov/docs/fy19osti/74426.pdf')
                    self.assertIn('NREL/TP-6A20-74426', row['cover'])
                    covers = [(None, 1), (8, 8)]
                else:
                    self.assertTrue(row['reader'].startswith('https://coeng.uobaghdad.edu.iq/'))
                    self.assertTrue(unquote(row['reader']).endswith('/Ch. 12.pdf'))
                    self.assertIn('Ahmed Faiq Al-Alawy', row['cover'])
                    covers = [(131, 1)]
                sources = row['sources'] + row['cover_sources']
                self.assertEqual([(s['printed'], s['pdf']) for s in sources], [(printed, leaf), *covers])
                for s in sources:
                    self.assertEqual((s['url'], s['sha256']), (f"{row['reader']}#page={s['pdf']}", digest))

    def test_selected_clause_and_six_new_questions(self):
        ids = [key for row in self.rows for key in row['questions']]
        self.assertEqual(len(set(ids)), 6)
        self.assertCountEqual(ids, [k for k in self.questions if '.r751-' in k])
        uses = Counter(k for t in self.topics.values() for e in t['editions']
                       for k in e.get('diagnostic_questions', []) if k in ids)
        self.assertEqual(uses, Counter(ids))
        for row in self.rows:
            with self.subTest(code=row['id']):
                old = self.old[row['id']]
                self.assertEqual((row['standard'], row['section']), (STANDARD, old['section']))
                self.assertEqual(row['standard_sources'], old['standard_sources'])
                pages = [(59, 62), (60, 63)] if row['id'] == 'V033' else [(53, 56)]
                self.assertEqual([(s['printed'], s['pdf']) for s in row['standard_sources']], pages)
                for s in row['standard_sources']:
                    self.assertEqual(s['sha256'], CURRICULUM)
                    self.assertTrue(s['url'].endswith(f"#page={s['pdf']}"))
                clause, = [c for c in self.clauses if row['topic'] in c['topics'] and c['section'] == row['section']]
                self.assertFalse(clause.get('preparation_only'))
                self.assertTrue(set(row['questions']) <= set(clause['questions']))
                self.assertTrue(row['new'] and row['standard_note'].strip())
                for role, uid in zip(('basic', 'transfer'), row['questions'], strict=True):
                    self.assertEqual(uid, f"{row['topic']}.r751-p{row['printed']}-{role}")
                    q = self.questions[uid]
                    self.assertEqual((q['topic'], q['type'], q['transfer']), (row['topic'], 'choice', role == 'transfer'))
                    self.assertIs(q['textbook_only'], True)
                    self.assertFalse(q.get('preview') or q.get('audio'))
                    self.assertEqual(len(set(q['options'])), len(q['options']))
                    self.assertIn(q['correct'], range(len(q['options'])))
                    self.assertTrue(all(s.strip() for s in [q['prompt'], *q['options'], q['hint'], q['feedback']]))
                    self.assertEqual(sum(x['prompt'] == q['prompt'] for x in self.questions.values()), 1)

    def test_cross_check_answers_from_material_and_energy_balances(self):
        def key(code, index):
            row, = [r for r in self.rows if r['id'] == code]
            q = self.questions[row['questions'][index]]
            return q['options'][q['correct']]

        reacted = 50 - 10
        self.assertEqual(key('V031', 0), f'{reacted / (50 + 30):.0%} 属于单程，全流程应为 {reacted / 50:.0%}')
        self.assertLess(24 / (40 + 40), 20 / (40 + 10))
        self.assertGreater(24 / 40, 20 / 40)
        self.assertEqual(key('V031', 1), '单程乙较高，全流程甲较高')
        self.assertEqual(key('V032', 0), '甲是反应单元，乙是分离单元，回流带回 A 和 B')
        self.assertEqual(key('V032', 1), 'M 进入，P 和 R 离开')
        self.assertEqual(key('V033', 0), f'{4 / 0.8 - 4 / 1:g} 小时')
        feasible = [label for label, power, energy in [('甲', 1.5, 3), ('乙', 1.6, 3.3), ('丙', 1.4, 4)]
                    if power >= 1.5 and energy >= 1.5 * 2 + 0.3]
        self.assertEqual(feasible, [key('V033', 1)[0]])


if __name__ == '__main__':
    unittest.main()
