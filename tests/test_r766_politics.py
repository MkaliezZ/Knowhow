"""Check the two Economics and Society readings and the separate, fictional ledgers."""
import hashlib
import json
import os
from pathlib import Path
import re
import unittest


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R766'
MOE = 'moe-senior-politics-2025'
BOOK = 'https://jks-ai.bdfz.net/pdf/e36cf7c0-c787-4b34-ba7a-84a78baac331'
BOOK_SHA = 'e1f10774c5150fef4b5f5b07652d05cc3003980c68adc824bf0149a93a0740b7'
STANDARD_SHA = '5c5f3aee70d449e1ea12d77a602a102583ba3c8cc6c994fb3294b42ab755b07a'
# Previously used page, new edition index, printed page, clause, standard page.
EXPECTED = {'V093': ('V094', 3, 46, '3.2', 33), 'V096': ('V092', 4, 8, '3.3', 34)}


def read(file):
    return json.loads(file.read_bytes())


class Politics(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.pages = {p['id']: p for p in read(HERE / 'pages.json') if p['subject'] == '思想政治'}
        cls.old = {p['id']: p for p in read(HERE.parent / 'R761/pages.json')}
        pack = read(ROOT / 'content/subjects/politics.json')
        cls.topics = {t['id']: t for t in pack['topics']}
        cls.bank = {q['id']: q for q in pack['questions']}
        cls.clauses = read(ROOT / 'content/standards/politics.json')[MOE]

    def test_same_volume_and_distinct_chapters(self):
        before = [g for g in read(HERE.parent / 'R764/remaining.json') if g['subject'] == '思想政治']
        after = [g for g in read(HERE / 'remaining.json') if g['subject'] == '思想政治']
        self.assertEqual(self.pages.keys(), EXPECTED.keys())
        self.assertEqual(after, [g for g in before if g['id'] not in EXPECTED])
        self.assertEqual((len(after), len({(g['edition'], g['volume']) for g in after})), (27, 25))
        self.assertFalse(any(g['volume'] == '必修2 经济与社会' for g in after))
        wanted = {}
        for code, (prior, idx, page, number, folio) in EXPECTED.items():
            row, old = self.pages[code], self.old[prior]
            gap, = [g for g in before if g['id'] == code]
            topic = self.topics[gap['topic']]
            self.assertEqual((row['topic'], row['title'], row['topic_grade']), (topic['id'], topic['title'], 12))
            self.assertEqual((row['grade'], row['end_grade'], row['index'], topic['grade']), (10, 10, idx, 12))
            self.assertEqual((row['name'], row['volume']), (gap['edition'], gap['volume']))
            self.assertEqual(row['volume'], '必修2 经济与社会')
            self.assertEqual((row['unit'], row['reader'], row['reference']), (old['unit'], old['reader'], old['reference']))
            self.assertNotEqual(row['chapter'], old['chapter'])
            self.assertNotEqual(row['topic'], old['topic'])
            self.assertEqual(topic['editions'][0]['reference'], gap['reference'])
            self.assertFalse(topic['editions'][0].get('diagnostic_questions'))
            book = topic['editions'][idx]
            for key in ('name', 'volume', 'unit', 'chapter', 'reader', 'location', 'reference', 'grade'):
                self.assertEqual(book[key], row[key])
            self.assertEqual((row['format'], row['printed'], row['leaf']), ('PDF', page, page + 5))
            src, = row['sources']
            self.assertEqual((src['printed'], src['pdf'], src['url']), (page, page + 5, row['reference']))
            self.assertEqual([s['pdf'] for s in row['cover_sources']], [1, 3, 4])
            self.assertIn('2019年审核通过', row['cover'])
            self.assertIn('人民教育出版社', row['cover_sources'][1]['locator'])
            for evidence in row['cover_sources'] + [src]:
                self.assertEqual(evidence['url'], f"{BOOK}#page={evidence['pdf']}")
                self.assertEqual(evidence['sha256'], BOOK_SHA)
            section = f'选修1 财经与生活 · 内容要求 {number}'
            self.assertEqual((row['standard'], row['section']), (MOE, section))
            clause, = [c for c in self.clauses if c['section'] == section]
            ref, = row['standard_sources']
            self.assertEqual((ref['printed'], ref['pdf'], clause['printed_pages']), (folio, folio + 3, [folio]))
            self.assertEqual(ref['url'], clause['reference'])
            self.assertTrue(ref['url'].endswith(f'#page={folio+3}'))
            self.assertEqual(ref['sha256'], STANDARD_SHA)
            self.assertIn(row['topic'], clause['topics'])
            pair = [f"{row['topic']}.r766-p{page}-{role}" for role in ('basic', 'transfer')]
            self.assertIs(row['new'], True)
            self.assertEqual(pair, row['questions'])
            self.assertEqual(pair, book['diagnostic_questions'])
            for index, qid in enumerate(pair):
                question = self.bank[qid]
                self.assertEqual((question['topic'], question['transfer'], question['textbook_only']),
                                 (row['topic'], bool(index), True))
                self.assertEqual(len(set(question['options'])), 3)
                wanted[qid] = section
        self.assertEqual({qid for qid in self.bank if '.r766-' in qid}, wanted.keys())
        self.assertCountEqual([(qid, c['section']) for c in self.clauses for qid in c['questions']
                               if '.r766-' in qid], wanted.items())

    def test_common_horizon_and_monthly_cash(self):
        def answer(code, item):
            q = self.bank[self.pages[code]['questions'][item]]
            self.assertIn(q['correct'], range(3))
            return q['prompt'], q['options'][q['correct']]

        prompt, choice = answer('V093', 0)
        self.assertIn('相同投入', prompt)
        self.assertEqual(choice, '前三个月的存款利息和前三个月的国债收益。')
        prompt, choice = answer('V093', 1)
        stake, maturity, low, high = map(int, re.findall(r'(\d+)点', prompt))
        self.assertIn('第六个月末才可取回', prompt)
        self.assertIn('第三个月末退出', prompt)
        self.assertTrue(low < stake < high < maturity)
        self.assertEqual(choice, f'乙到时可以退出，但可能比投入少收回{stake-low}点。')
        prompt, choice = answer('V096', 0)
        self.assertIn('利润总额', prompt)
        self.assertIn('同期同一范围的现金收付记录', choice)
        prompt, choice = answer('V096', 1)
        income, advance, paid, cost = map(int, re.findall(r'(\d+)点', prompt))
        self.assertIn('四月已预付', prompt)
        self.assertIn('五月确认并支付', prompt)
        self.assertEqual(advance + paid, income)
        self.assertEqual(choice, f'{income-cost}点、{paid-cost}点。'.replace('-', '−'))

    @unittest.skipUnless(os.environ.get('R766_EVIDENCE'), 'Optional offline original PDFs')
    def test_local_pdfs(self):
        root = Path(os.environ['R766_EVIDENCE'])
        for path, digest in [(root.parent / 'review712/other/originals/n2.pdf', BOOK_SHA),
                             (root / 'pol/standard.pdf', STANDARD_SHA)]:
            with path.open('rb') as stream:
                self.assertEqual(hashlib.file_digest(stream, 'sha256').hexdigest(), digest)


if __name__ == '__main__':
    unittest.main()
