"""Offline release checks across all three R730 workbooks and the R729 baseline."""
from collections import Counter
import csv
from hashlib import sha256
import io
import json
from pathlib import Path
import subprocess
import sys
import unittest
from zipfile import ZipFile

BATCH = Path(__file__).resolve().parents[1] / 'handoff/R730'
PREVIOUS = BATCH.parent / 'R729'


def table(archive, name, key):
    with io.TextIOWrapper(archive.open(name + '.csv'), encoding='utf-8-sig', newline='') as f:
        rows = {}
        for row in csv.DictReader(f):
            index = row[key]
            if not index or index in rows:
                raise ValueError(f'{name}: missing or duplicate {key} {index}')
            rows[index] = row
        return rows


def classroom(suffix):
    """Join student and teacher CSVs independently of the embedded HTML and build code."""
    with ZipFile(BATCH / f'Knowhow-R730-{suffix}.zip') as z:
        answers = table(z, 'teacher/课堂答案', '练习号')
        if suffix == 'handoff':
            prompts = table(z, 'student/九年级课堂题', '练习号')
            groups = table(z, 'teacher/选练对照', '组号')
            for n, reply in answers.items():
                group = reply['组号']
                if group != prompts[n]['组号'] or groups[group]['选练年级'] != '9':
                    raise ValueError(f'{n}: invalid classroom group')
                reply['知识点编号'] = groups[group]['知识点编号']
        else:
            prompts = table(z, 'student/课堂题', '练习号')
        if prompts.keys() != answers.keys():
            raise ValueError(f'{suffix}: missing or unpaired classroom items')
        return {n: (answers[n]['知识点编号'], p['知识点'], p['任务'], p['题面'],
                    answers[n]['参考答案'], answers[n]['解析'], answers[n]['教学观察'])
                for n, p in prompts.items()}


class ReleaseWorkbooks(unittest.TestCase):
    def test_standalone_verifier_all_archives(self):
        for args in ((), ('--book',), ('--grades',)):
            with self.subTest(args=args):
                result = subprocess.run([sys.executable, '-I', '-B', 'verify.py', *args],
                                        cwd=BATCH, capture_output=True, text=True, timeout=120)
                self.assertEqual(result.returncode, 0, result.stderr or result.stdout)
                self.assertIn('Verified', result.stdout)

    def test_grades_only_chapter_opening_location_changed(self):
        old = PREVIOUS / 'Knowhow-R729-grades-1-9.zip'
        new = BATCH / 'Knowhow-R730-grades-1-9.zip'
        self.assertEqual(sha256(old.read_bytes()).hexdigest(),
                         json.loads((PREVIOUS / 'state.json').read_bytes())['grades_sha256'])
        change = json.loads((BATCH / 'changes.json').read_bytes())['M1136']
        name = 'grade-9/数学/teacher/教材.csv'
        with ZipFile(old) as previous, ZipFile(new) as current:
            self.assertCountEqual(previous.namelist(), current.namelist())
            self.assertEqual(len(current.namelist()), 643)
            self.assertEqual([n for n in current.namelist() if previous.read(n) != current.read(n)], [name])
            before, after = previous.read(name), current.read(name)
        start = change['before']['location'].encode()
        end = change['after']['location'].encode()
        self.assertEqual(before.count(start), 2)
        self.assertEqual(before.replace(start, end), after)
        rows = csv.DictReader(io.StringIO(after.decode('utf-8-sig'), newline=''))
        changed = [r for r in rows if r['教材位置'] == change['after']['location']]
        key = change['topic']
        self.assertCountEqual([r['题号'] for r in changed], [key + '.q1', key + '.q3'])
        for r in changed:
            self.assertEqual((r['知识点编号'], r['主年级'], r['版本'], r['册次'], r['参考来源']),
                             (key, '9', '人教版（旧版）', '九年级下册', change['evidence'][1]['url']))
            self.assertIn('无页脚', r['教材位置'])

    def test_shared_classroom_pairs_preserve_content(self):
        units, book = classroom('handoff'), classroom('math-9')
        shared = units.keys() & book.keys()
        self.assertEqual((len(units), len(book), len(shared)), (388, 330, 248))
        for n in shared:
            self.assertEqual(units[n], book[n], n)
        shared_topics = {book[n][0] for n in shared}
        self.assertEqual(len(shared_topics), 124)
        self.assertCountEqual([(book[n][0], book[n][2]) for n in shared],
                              [(topic, mode) for topic in shared_topics for mode in ('基础', '迁移')])
        additions = json.loads((BATCH / 'extra.json').read_bytes())
        self.assertEqual(book.keys() - shared, {f'N{code}{k}' for code in additions for k in 'AB'})
        unique = units | book
        self.assertEqual(len(unique), 470)
        self.assertEqual(len({record[3] for record in unique.values()}), 470)
        self.assertEqual(Counter(record[2] for record in unique.values()), {'基础': 235, '迁移': 235})


if __name__ == '__main__':
    unittest.main()
