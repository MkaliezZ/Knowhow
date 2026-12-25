"""Keep grade assignments, student material and answer keys stable across R728 and R729."""
from collections import Counter
import csv
from hashlib import sha256
from io import StringIO
import json
from pathlib import Path
import unittest
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1] / 'handoff'


def archive(revision):
    folder = ROOT / revision
    path = folder / f'Knowhow-{revision}-grades-1-9.zip'
    state = json.loads((folder / 'state.json').read_bytes())
    if sha256(path.read_bytes()).hexdigest() != state['grades_sha256']:
        raise ValueError(path)
    return ZipFile(path)


def table(data):
    return csv.DictReader(StringIO(data.decode('utf-8-sig'), newline=''))


class GradeWorkbook(unittest.TestCase):
    def test_only_teacher_citations_and_placement_changed(self):
        changes = json.loads((ROOT / 'R729/changes.json').read_bytes())
        references = {(c['before']['reference'], c['after']['reference']) for c in changes}
        grade8 = {c['after']['reference'] for c in changes if c['printed'] == 75}
        self.assertEqual(len(grade8), 1)
        counts = Counter()
        with archive('R728') as old, archive('R729') as new:
            self.assertEqual(len(set(new.namelist())), 643)
            self.assertCountEqual(old.namelist(), new.namelist())
            for name in new.namelist():
                before, after = old.read(name), new.read(name)
                if before == after:
                    continue
                self.assertRegex(name, r'^grade-[78]/英语/teacher/(教材|同页选练|年级与学段)\.csv$')
                earlier, current = table(before), table(after)
                self.assertEqual(earlier.fieldnames, current.fieldnames)
                for a, b in zip(earlier, current, strict=True):
                    fields = {k for k in a if a[k] != b[k]}
                    if not fields:
                        continue
                    counts[name] += 1
                    if name.endswith('/教材.csv'):
                        self.assertEqual(fields, {'参考来源'})
                        self.assertIn((a['参考来源'], b['参考来源']), references)
                    else:
                        if name.endswith('/同页选练.csv'):
                            self.assertEqual(fields, {'单元', '栏目', '位置', '原页', '阅读入口'})
                            self.assertEqual(b['单元'], 'Unit 5')
                            position, source = '位置', '原页'
                        else:
                            self.assertEqual(fields, {'教材位置', '教材原页'})
                            position, source = '教材位置', '教材原页'
                        self.assertIn('第 104 页', a[position])
                        self.assertIn('第 75 页', b[position])
                        self.assertIn(b[source], grade8)
        self.assertEqual(counts, {
            'grade-7/英语/teacher/教材.csv': 2,
            'grade-8/英语/teacher/教材.csv': 2,
            'grade-8/英语/teacher/同页选练.csv': 1,
            'grade-8/英语/teacher/年级与学段.csv': 1,
        })


if __name__ == '__main__':
    unittest.main()
