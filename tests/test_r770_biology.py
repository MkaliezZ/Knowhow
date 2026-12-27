"""R770 web readings and evidence questions, independent of the workbook ZIP."""
from hashlib import sha256
import json
from pathlib import Path
import unittest

from page_reference import has_page, page_numbers
from r761_placements import before_r788


ROOT = Path(__file__).resolve().parents[1]
STANDARD = 'moe-senior-biology-2025'
# Grade, web edition index, expected locator, basic and transfer answer evidence.
WEB = {
    'V129': (10, 0, 'GLASS', '国家、领地和地区总数', '两年都有记录的 6 地'),
    'V131': (11, 0, 'Bioethics', '权利与责任', '乙能说明公开范围'),
    'V134': (11, 0, 'CVCL_1906', 'CVCL_1906', '同一条记录'),
    'V140': (11, 0, 'What are PCR tests?', '目标遗传物质', '地点需要另查'),
    'V141': (11, 0, 'D000911', '克隆来源', '谱系另需实际来源记录'),
    'V143': (11, 1, '556412', '举例说明它的用途', 'B17 的登记项与批次栏'),
    'V145': (11, 0, 'Fertilisation', '检索顺序', '乙在前'),
}
REUSED = {
    'V124': (11, 3, 'limits', '一个班问卷', '标明共同来源'),
    'V125': (11, 2, 'feedback', '甲在做事前审核', '图例修订前后版本'),
    'V130': (12, 4, 'eligible', '80%', '目标人数的估计上调'),
}
CLAUSES = (
    ('附录1 · 科学思维水平1（第 75 页）', 75, 78, ('V131', 'V141', 'V143', 'V145')),
    ('附录1 · 科学思维水平2（第 75 页）', 75, 78, ('V134', 'V140')),
    ('附录1 · 科学探究水平3（第 76 页）', 76, 79, ('V129',)),
    ('附录1 · 社会责任水平2（第 76 页）', 76, 79, ('V124', 'V125')),
    ('地方选修 · 现实生活应用 · 3 传染病与防控', 33, 36, ('V130',)),
)


def read(path):
    return json.loads((ROOT / path).read_bytes())


def digest(rows):
    raw = json.dumps(rows, ensure_ascii=False, sort_keys=True, separators=(',', ':'))
    return sha256(raw.encode()).hexdigest()


class BiologyReadings(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        bank = read('content/subjects/biology.json')
        cls.topics = {t['id']: t for t in bank['topics']}
        cls.questions = {q['id']: q for q in bank['questions']}
        cls.gaps = {r['id']: r for r in read('handoff/R769/remaining.json')}
        cls.changes = read('handoff/R770/biology.json')
        cls.pairs = {}
        for code in WEB | REUSED:
            suffix = 'r770-' + code.lower() if code in WEB else 'public-records-r228-' + REUSED[code][2]
            cls.pairs[code] = [f"{cls.gaps[code]['topic']}.{suffix}-{part}" for part in ('basic', 'transfer')]

    def test_only_location_and_questions_changed(self):
        self.assertCountEqual([r['id'] for r in self.changes], list(WEB))
        old = [r['before'] for r in sorted(self.changes, key=lambda r: r['id'])]
        # Freeze the seven R769 web records without a git or archive dependency.
        self.assertEqual(digest(old), '980a2ea79f90571178bef9f78f8cfc44e8797246688f6defd38d4737a62cf6d0')
        for row in self.changes:
            code, before, after = row['id'], row['before'], row['after']
            with self.subTest(code=code):
                self.assertEqual(row['topic'], self.gaps[code]['topic'])
                self.assertEqual(after, before_r788(self.topics[row['topic']])[WEB[code][1]])
                self.assertIn(WEB[code][2], after['location'])
                self.assertNotEqual(before['location'], after['location'])
                self.assertEqual(after, dict(before, location=after['location'], diagnostic_questions=self.pairs[code]))
        self.assertEqual(self.gaps['V134']['topic'], self.gaps['V143']['topic'])
        self.assertNotEqual(self.gaps['V134']['reference'], self.gaps['V143']['reference'])

    def test_unpaginated_pairs_and_answers(self):
        self.assertCountEqual([q for q in self.questions if '.r770-' in q],
                              [q for code in WEB for q in self.pairs[code]])
        ids = sorted(q for code in REUSED for q in self.pairs[code])
        self.assertEqual(digest([self.questions[q] for q in ids]),
                         'c51eb90ecbcb3f57e5c047fa1adee158347775446bf3657055da316fd68d5ae8')
        prompts = set()
        for code, (grade, index, _, basic, transfer) in (WEB | REUSED).items():
            with self.subTest(code=code):
                gap = self.gaps[code]
                topic = self.topics[gap['topic']]
                entry = topic['editions'][index]
                self.assertEqual((gap['subject'], gap['kind'], gap['status']), ('生物', 'web', '网页未见分页'))
                self.assertEqual((entry['name'], entry['volume'], entry['reference']),
                                 (gap['edition'], gap['volume'], gap['reference']))
                self.assertEqual((topic['grade'], entry['grade']), (grade, grade))
                self.assertFalse(has_page(entry))
                self.assertEqual(page_numbers(entry), ('', ''))
                self.assertEqual(entry['diagnostic_questions'], self.pairs[code])
                for pos, expected in enumerate((basic, transfer)):
                    q = self.questions[self.pairs[code][pos]]
                    self.assertEqual((q['topic'], q['type']), (topic['id'], 'choice'))
                    self.assertIs(q['textbook_only'], True)
                    self.assertIs(q['transfer'], bool(pos))
                    self.assertTrue(all(q[k].strip() for k in ('prompt', 'feedback', 'hint')))
                    self.assertEqual(len(q['options']), len(set(q['options'])))
                    self.assertIn(q['correct'], range(len(q['options'])))
                    self.assertIn(expected, q['options'][q['correct']])
                    prompts.add(q['prompt'])
        self.assertEqual(len(prompts), 20)

    def test_twenty_questions_at_five_standard_sections(self):
        standards = read('content/standards/biology.json')
        expected = {}
        for title, printed, leaf, codes in CLAUSES:
            clause, = (r for r in standards[STANDARD] if r['section'] == title)
            self.assertEqual(clause['printed_pages'], [printed])
            self.assertTrue(clause['reference'].endswith(f'.pdf#page={leaf}'))
            for code in codes:
                self.assertIn(self.gaps[code]['topic'], clause['topics'])
                for qid in self.pairs[code]:
                    expected[qid] = (STANDARD, title)
        self.assertEqual(len(expected), 20)
        links = [(qid, (source, r['section'])) for source, rows in standards.items()
                 for r in rows for qid in r['questions'] if qid in expected]
        self.assertCountEqual(links, list(expected.items()))


if __name__ == '__main__':
    unittest.main()
