"""Keep curriculum page citations separate from supplementary reading entries."""
from collections import Counter, defaultdict
import csv
import json
from pathlib import Path
from runpy import run_path
import re
import unittest


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R801'
JUNIOR = 'moe-biology-2025'
SENIOR = 'moe-senior-biology-2025'


def table(name):
    with (HERE / name).open(encoding='utf-8-sig', newline='') as fp:
        return list(csv.DictReader(fp))


class R801Rules(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        data = json.loads((ROOT / 'content/standards/biology.json').read_bytes())
        cls.rules = {(code, r['section']): r for code, rows in data.items() for r in rows}
        cls.pages = table('rule-pages.csv')
        cls.readings = table('rule-readings.csv')

    def test_rebuild_and_folio_spans(self):
        outputs = run_path(str(HERE / 'rules.py'))['documents']()
        self.assertEqual(set(outputs), {'rule-pages.csv', 'rule-readings.csv'})
        for name, contents in outputs.items():
            self.assertEqual(contents, (HERE / name).read_bytes())
        self.assertEqual(Counter(k[0] for k in self.rules), {JUNIOR: 181, SENIOR: 210})
        self.assertEqual(len(self.pages), 407)
        spans, used = defaultdict(list), defaultdict(set)
        for r in self.pages:
            code, p = r['课标编号'], int(r['印刷页'])
            key = (code, r['条款'])
            used[code].add(p)
            spans[key].append(p)
            base = self.rules[key]['reference'].split('#')[0]
            self.assertEqual(r['PDF文件页'], str(p + 3))
            self.assertEqual(r['本页原件'], f'{base}#page={p + 3}')
            self.assertEqual(r['页码依据'], '扫描页目视' if code == JUNIOR else 'PDF页边')
        self.assertEqual(spans, {k: rule['printed_pages'] for k, rule in self.rules.items()})
        self.assertEqual(Counter(k[0] for k, pp in spans.items() if len(pp) == 2), {JUNIOR: 8, SENIOR: 8})
        self.assertEqual([len(used[k]) for k in (JUNIOR, SENIOR)], [22, 43])
        for (_, title), pp in spans.items():
            if match := re.search(r'第\s*(\d+)(?:[—–](\d+))?\s*页', title):
                self.assertEqual(pp, [int(n) for n in match.groups() if n], title)
            else:
                self.assertTrue(title.startswith('地方选修 · '), title)

    def test_each_selection_keeps_its_actual_mapping_scope(self):
        review = {r['题组']: r for r in table('review.csv')}
        selected, counts = defaultdict(list), Counter()
        for r in table('standards.csv'):
            pair = review[r['题组']]
            code, title = r['课标编号'], r['课标条款']
            counts[code] += 1
            if not code:
                self.assertEqual(title, '暂无逐题登记')
                self.assertFalse(any(r[k] for k in ('课标印刷页', '课标原件', '基础题', '迁移题')))
                continue
            rule = self.rules[code, title]
            self.assertEqual(r['课标原件'], rule['reference'])
            self.assertEqual(r['课标印刷页'], '、'.join(map(str, rule['printed_pages'])))
            self.assertIn(pair['知识点编号'], rule['topics'])
            for key in ('基础题', '迁移题'):
                self.assertEqual(r[key], pair[key] if pair[key] in rule['questions'] else '')
            scope = {(True, True): '题组', (True, False): '仅基础题',
                     (False, True): '仅迁移题', (False, False): '知识点'}
            self.assertEqual(r['课标关联范围'], scope[bool(r['基础题']), bool(r['迁移题'])])
            selected[code, title].append(r['题组'])
        self.assertEqual(counts, {JUNIOR: 72, SENIOR: 1275, '': 31})
        self.assertEqual(len(selected), 241)
        for row in self.pages:
            groups = selected.get((row['课标编号'], row['条款']), [])
            self.assertEqual(len(groups), len(set(groups)))
            self.assertEqual(row['本轮对应题组'], '、'.join(groups))

    def test_reading_indexes_include_only_high_school_standard_placements(self):
        senior = {r['本页原件'].split('#')[0] for r in self.pages if r['课标编号'] == SENIOR}
        self.assertEqual(len(senior), 1)
        expected = {}
        for name in ('curriculum', 'subjects/biology'):
            topics = json.loads((ROOT / 'content' / (name + '.json')).read_bytes())['topics']
            for t in topics:
                if t['subject'] != '生物':
                    continue
                for i, e in enumerate(t.get('editions', [])):
                    ref, grade = e.get('reference') or '', e.get('grade', t['grade'])
                    if ref.split('#')[0] in senior and grade >= 10:
                        expected[t['id'], str(i)] = (e, grade, t['grade'])
        self.assertEqual(len(self.readings), 50)
        self.assertEqual(sum(bool(r['基础题号']) for r in self.readings), 37)
        self.assertEqual(Counter(r['用书年级'] for r in self.readings), {'11': 16, '12': 34})
        pages = set()
        for r in self.readings:
            e, grade, primary = expected.pop((r['知识点编号'], r['登记索引']))
            self.assertEqual((int(r['用书年级']), int(r['知识点主年级'])), (grade, primary))
            self.assertEqual((r['教材'], r['册次'], r['原登记']), (e['name'], e['volume'], e['reference']))
            p = int(r['课标印刷页'])
            pages.add(p)
            self.assertRegex(e['location'], rf'第\s*{p}\s*页')
            self.assertEqual(r['PDF文件页'], str(p + 3))
            self.assertTrue(r['原登记'].endswith(f'#page={p + 3}'))
            self.assertEqual([r['基础题号'], r['迁移题号']], e.get('diagnostic_questions') or ['', ''])
        self.assertFalse(expected)
        self.assertEqual(len(pages), 27)
        clauses = {int(r['印刷页']) for r in self.pages if r['课标编号'] == SENIOR}
        self.assertEqual(pages - clauses, {48, 57, 60, 77, 89})


if __name__ == '__main__':
    unittest.main()
