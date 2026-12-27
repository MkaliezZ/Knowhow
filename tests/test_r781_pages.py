"""Five independent marine geography readings and three unchanged original web pairs."""
from collections import defaultdict
from decimal import Decimal
from hashlib import sha256
import json
from pathlib import Path
import re
import unittest

from r761_placements import before_r788


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R781'
STANDARD = 'moe-senior-geography-2025'
# Edition index, printed folio, PDF leaf, clause number, source feature.
CASES = {
    'V038': (9, 4, None, '2.11', '外交部与国防部'),
    'V039': (6, 4, 2, '2.5', '首轮60天'),
    'V040': (9, 12, 10, '2.6', '15次下潜'),
    'V040A': (10, 3, 3, '2.6', '图1右图'),
    'V040B': (11, 5, 5, '2.6', '137号'),
}
# Canonical [edition, questions by ID] from 5e7ebe00, before the five additions.
WEB = {
    'V038': '0db78b6610225f19cd72e32fbaf8fe0a7fdbaa00ad193680c9a5f5322eac6d43',
    'V039': '31d944d5506eb81a614d27f31301ecc636a0e3dc448753070a1ddeb445622402',
    'V040': '454b5a9b8353842ad0241bb402a1417ae18ab9a79df249125339d52170e425df',
}


def load(path):
    return json.loads(path.read_bytes())


class MarinePages(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = load(HERE / 'pages.json')
        cls.web = {r['id']: r for r in load(HERE / 'marine.json')}
        cls.proofs = {**cls.web, **{r['id']: r for r in load(HERE / 'stations.json')}}
        bank = load(ROOT / 'content/subjects/geography.json')
        cls.topics = {t['id']: t for t in bank['topics']}
        cls.new = [q['id'] for q in bank['questions'] if '.r781-' in q['id']]
        wanted = set(cls.new) | {q for r in cls.web.values() for q in r['questions']}
        cls.items = {q['id']: q for q in bank['questions'] if q['id'] in wanted}
        cls.bindings = defaultdict(list)
        for topic, t in cls.topics.items():
            for i, edition in enumerate(t['editions']):
                for q in edition.get('diagnostic_questions', []):
                    if q in wanted:
                        cls.bindings[q].append((topic, i))
        cls.rules = load(ROOT / 'content/standards/geography.json')

    def test_original_web_pairs_are_unchanged_and_separate(self):
        self.assertEqual(set(self.web), set(WEB))
        self.assertEqual(len(self.items), 16)
        for code, old in self.web.items():
            pair = {k: self.items[k] for k in old['questions']}
            self.assertTrue(set(pair).isdisjoint(self.new))
            self.assertEqual(len(pair), 2)
            original, = [e for e in before_r788(self.topics[old['topic']])
                         if e.get('diagnostic_questions') == old['questions']]
            self.assertEqual(original['reference'], old['reference'])
            self.assertIn('官方网页原节', original['location'])
            serial = json.dumps([original, pair], sort_keys=True, ensure_ascii=False, separators=(',', ':'))
            self.assertEqual(sha256(serial.encode()).hexdigest(), WEB[code])
            self.assertEqual((old['original']['printed'], old['original']['pdf']), (None, None))

    def test_each_new_page_has_its_own_pair(self):
        self.assertEqual([r['id'] for r in self.rows], list(CASES))
        self.assertEqual(len({r['reference'] for r in self.rows}), 5)
        self.assertCountEqual(self.new, [q for r in self.rows for q in r['questions']])
        self.assertEqual(len(self.new), 10)
        for r in self.rows:
            code = r['id']
            idx, printed, pdf, _, marker = CASES[code]
            old, proof = self.web[code[:4]], self.proofs[code]
            self.assertEqual((r['original'], proof['reference']), (old['id'], old['reference']))
            self.assertEqual((r['topic'], proof['topic']), (old['topic'], old['topic']))
            self.assertIs(r['counts_as_original_page'], False)
            self.assertIs(proof['counts_as_original_page'], False)
            self.assertNotEqual(r['reference'], old['reference'])
            self.assertEqual((r['index'], r['printed'], r['pdf']), (idx, printed, pdf))
            for field in ('sha256', 'printed', 'pdf'):
                self.assertEqual(r[field], proof[field])
            self.assertEqual(r['reference'], proof['primary'])
            if pdf is None:
                self.assertEqual(r['reader'], proof['report']['url'])
                self.assertIn('报纸第04版', r['location'])
            else:
                self.assertEqual(r['reference'], r['reader'] + f'#page={pdf}')
                self.assertIn(f'PDF第{pdf}页', r['location'])
            self.assertTrue(r['location'].startswith(f'印刷第{printed}页'))
            self.assertIn(marker, r['location'])
            t = self.topics[r['topic']]
            edition = t['editions'][idx]
            fields = ('name', 'volume', 'grade', 'unit', 'band', 'chapter', 'location', 'reader', 'reference')
            expected = {k: r[k] for k in fields}
            expected['diagnostic_questions'] = r['questions']
            self.assertEqual(edition, expected)
            self.assertEqual((t['title'], t['subject'], t['unit']), (r['title'], r['subject'], r['unit']))
            self.assertEqual((r['subject'], r['unit'], r['band']), ('地理', '选修2 海洋地理', '高中'))
            self.assertEqual((t['grade'], r['topic_grade'], r['grade'], r['end_grade']), (12,) * 4)
            for role, key in zip(('basic', 'transfer'), r['questions'], strict=True):
                self.assertEqual(key, f"{r['topic']}.r781-{code.lower()}-{role}")
                self.assertEqual(self.bindings[key], [(t['id'], idx)])
                q = self.items[key]
                self.assertEqual((q['topic'], q['type']), (t['id'], 'choice'))
                self.assertIs(q['transfer'], role == 'transfer')
                self.assertIs(q['textbook_only'], True)
                self.assertEqual(len(q['options']), 3)
                self.assertEqual(len(set(q['options'])), 3)
                self.assertIn(q['correct'], range(3))
                self.assertTrue(q['hint'].strip() and q['feedback'].strip())

    def test_exact_curriculum_and_independent_folio(self):
        spec, = [s for s in load(HERE.parent / 'R759/standards.json')['pdfs'] if s['standard'] == STANDARD]
        assignments = defaultdict(list)
        for standard, clauses in self.rules.items():
            for clause in clauses:
                for key in clause['questions']:
                    if key in self.items:
                        assignments[key].append((standard, clause['section']))
        for r in self.rows:
            t = self.topics[r['topic']]
            number = CASES[r['id']][3]
            section = f'高中选修2 · 海洋地理 · {number}'
            self.assertEqual((t['source'], r['standard'], t['section'].split()[0]), (STANDARD, STANDARD, number))
            self.assertEqual(r['section'], section)
            clause, = [c for c in self.rules[STANDARD] if c['section'] == section]
            self.assertIn(t['id'], clause['topics'])
            for pages, ref in [(r['standard_pages'], r['standard_reference']),
                               (clause['printed_pages'], clause['reference'])]:
                self.assertEqual((pages, ref), ([19], spec['url'] + '#page=22'))
            for key in r['questions'] + self.web[r['original']]['questions']:
                self.assertEqual(assignments[key], [(STANDARD, section)])

    def test_answers_and_quantities(self):
        def check(code, question, prompt, answer, explanation):
            r = next(row for row in self.rows if row['id'] == code)
            item = self.items[r['questions'][question]]
            self.assertRegex(item['prompt'], prompt)
            matching = [i for i, opt in enumerate(item['options']) if re.search(answer, opt)]
            self.assertEqual(matching, [item['correct']], item['id'])
            self.assertRegex(item['feedback'], explanation)
            return item['prompt']

        check('V038', 0, '5月5日.*外交部.*国防部', '分别标注发言部门.*刊登日期', '发言主体.*刊登日期')
        check('V038', 1, '逐字引用同一通讯社的同一则电讯.*答问', '共同引文记一次.*另查出处', '一个上游来源.*单独核验')
        check('V039', 0, r'86\.14.*2\.87.*60天总量.*2\.8倍', '各轮累计产气量（万立方米）', '累计量.*储量')
        gas = check('V039', 1, '模拟试采', r'乙累计量较低.*甲的1\.5倍', r'1\.2和1\.8.*1\.5倍')
        t1, v1, t2, v2 = map(Decimal, re.findall(r'(\d+)(?:天|万立方米)', gas))
        self.assertLess(v2, v1)
        self.assertEqual((v1 / t1, v2 / t2, v2 * t1 / (v1 * t2)), tuple(map(Decimal, ['1.2', '1.8', '1.5'])))
        check('V040', 0, '近400个.*170多种.*15次', '15次下潜.*保留.*约数', '同一航次.*精度')
        check('V040', 1, r'98\.6公里.*海底地形', '有坐标的航迹点.*海底地形图', '相同坐标基准')
        a, b = (self.proofs['V040A']['transects'][k] for k in 'AB')
        count = len(set(a) | set(b))
        check('V040A', 0, f'{len(a)}个站.*{len(b)}个站.*0号站', f'^{count}个$', f'{count}个不同站位')
        check('V040A', 1, '6个站.*两个站沿用.*4个站是新位置', f'^{count + 6 - 2}站$', '只增加4个新位置')
        log = self.proofs['V040B']['records']
        sequence = '、'.join(str(x['dive']) for x in log)
        dives = len({x['dive'] for x in log})
        check('V040B', 0, sequence + '.*1309米和1545米', f'{dives}个潜次.*137号保留两条', '两个深度都应保留')
        check('V040B', 1, '甲航次列表有1、2、2.*乙航次列表有1、2', '航次和潜次号的组合，共4次', '各有2个不同潜次')

    def test_survey_diagram_and_four_rows(self):
        page = (HERE / 'survey.html').read_text(encoding='utf-8')
        for code in ('V040A', 'V040B'):
            self.assertIn(self.proofs[code]['doi'], page)
        paths = re.findall(r"transect\('([AB])',\s*(\[[\d, ]+\])", page)
        self.assertEqual([(label, json.loads(nums)) for label, nums in paths],
                         list(self.proofs['V040A']['transects'].items()))
        rows = re.findall(r'<td>(\d+)</td><td>(\d+)</td><td>(MBM\d+)</td><td>(\d+)</td>', page)
        self.assertCountEqual([(int(d), int(n), int(m)) for d, n, _, m in rows], [
            (int(r['date'][-2:]), r['dive'], r['depth_m']) for r in self.proofs['V040B']['records']
        ])
        self.assertEqual({k: int(m) for _, _, k, m in rows},
                         {'MBM286940': 1281, 'MBM286973': 1309, 'MBM286972': 1545, 'MBM286970': 1103})
        for marker in ('非等比例', '教学模拟', '22 个站位', '15 次', '41 块', '12 个站位'):
            self.assertIn(marker, page)


if __name__ == '__main__':
    unittest.main()
