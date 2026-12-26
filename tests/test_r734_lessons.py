"""Check every R734 classroom pair against the original textbook selectors and graph."""
from collections import Counter
import csv
import io
import json
from pathlib import Path
import runpy
import unittest
from zipfile import ZipFile

from check_r733_sessions import records
from test_r732_locations import embedded, normalize

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT/'handoff/R734'
PREVIOUS = HERE.parent/'R733'
PACK = HERE/'Knowhow-R734-handoff.zip'
EXPECTED = {'M1': 17, 'M2': 25, 'M3': 22, 'M4': 8, 'M5': 35, 'M6': 34, 'M7': 194, 'M8': 424}


def read_table(z, name):
    return list(csv.DictReader(io.StringIO(z.read(name+'.csv').decode('utf-8-sig'), newline='')))


class ClassroomPairs(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(PACK) as z:
            cls.data = embedded(z)
            cls.plan = read_table(z, 'teacher/备课索引')
        cls.rows = {r['id']: r for r in cls.data['rows']}
        with ZipFile(PREVIOUS/'Knowhow-R733-handoff.zip') as z:
            cls.old = embedded(z)
        cls.missing = {r['id'] for r in cls.old['rows'] if not r['classroom']}

    def test_offline_download(self):
        runpy.run_path(str(HERE/'verify.py'))['verify'](PACK)

    def test_all_pages_still_resolve_in_both_workbooks(self):
        current, bank, changes = records('R734')
        earlier, _, original = records('R733')
        self.assertEqual(changes, original)
        self.assertEqual(len(current), 1154)
        self.assertTrue(current == earlier)
        self.assertTrue({q['bankId'] for q in self.data['solutions'].values() if 'bankId' in q} <= bank.keys())

    def test_new_prompts_are_independent_of_bank_and_previous_workbooks(self):
        seen = set()
        for path in (ROOT/'content/curriculum.json', ROOT/'content/subjects/math.json'):
            obj = json.loads(path.read_bytes())
            seen.update(normalize(q['prompt']) for q in obj['questions'])
            del obj
        for revision in ('R731', 'R732', 'R733'):
            with ZipFile(HERE.parent/revision/f'Knowhow-{revision}-handoff.zip') as z:
                seen.update(normalize(q['prompt']) for q in embedded(z)['questions'].values())
        self.assertEqual(Counter(k[:2] for k in self.missing), EXPECTED)
        ids = set()
        for k in sorted(self.missing):
            row = self.rows[k]
            self.assertEqual(row['subject'], '数学')
            self.assertEqual(int(k[1]), row['grade'])
            self.assertEqual(row['classroom'], ['N'+k+'A', 'N'+k+'B'])
            for ref, mode in zip(row['classroom'], ('基础','迁移'), strict=True):
                q, a = self.data['questions'][ref], self.data['solutions'][ref]
                self.assertEqual((q['mode'], q['type']), (mode, '短答'))
                self.assertEqual(set(a), {'answer', 'feedback'})
                self.assertTrue(all(v.strip() for v in (q['prompt'], row['focus'], *a.values())))
                key = normalize(q['prompt'])
                self.assertTrue(key and key not in seen, (ref, q['prompt']))
                seen.add(key)
                ids.add(ref)
        self.assertEqual(len(ids), 1518)
        self.assertEqual(ids, self.data['questions'].keys() - self.old['questions'].keys())

    def test_teaching_index_reaches_both_modes_and_paths(self):
        self.assertCountEqual([r['选练号'] for r in self.plan], self.rows.keys())
        self.assertEqual(Counter(row['新增批次'] for row in self.plan), {'R734': 759, 'R733': 395})
        self.assertEqual(Counter(row['年级建议'] for row in self.plan), {'同年级': 1088, '复习': 59, '提前选练': 7})
        for entry in self.plan:
            k = entry['选练号']
            row = self.rows[k]
            self.assertEqual(entry['新增批次'] == 'R734', k in self.missing)
            self.assertEqual([entry['课堂基础题'], entry['课堂迁移题']], row['classroom'])
            self.assertEqual(entry['题库对应课标条目'], row['section'])
            for ref in row['bank']:
                self.assertIn(row['section'], self.data['solutions'][ref]['sections'])
            for path in row['paths']:
                self.assertEqual(entry[path['label']+'知识点'], path['key'])
                self.assertLessEqual(path['grade'], row['grade'])

    def test_earlier_practice_keeps_concrete_support(self):
        advice = json.loads((PREVIOUS/'age.json').read_bytes())
        supports = {'M2-0136': '笔袋', 'M3-0005': '元', 'M3-0016': '小屋', 'M3-0070': '厘米',
                    'M3-0081': '方格', 'M3-0103': '指针', 'M5-0168': '花瓣'}
        self.assertEqual(supports.keys(), advice.keys())
        self.assertEqual(supports.keys(), {k for k, r in self.rows.items() if r['grade'] < r['main']})
        for k, topic in supports.items():
            row = self.rows[k]
            self.assertIn(advice[k], row['advice'])
            self.assertIn(topic, self.data['questions'][row['classroom'][1]]['prompt'])
            if k in ('M3-0103', 'M5-0168'):
                self.assertNotIn('°', self.data['questions'][row['classroom'][1]]['prompt'])


if __name__ == '__main__':
    unittest.main()
