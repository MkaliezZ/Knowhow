"""Cross-check book registrations, page numbers, direct standards and package isolation."""
from collections import Counter
import csv
import json
from pathlib import Path
from runpy import run_path
import unittest
from zipfile import ZipFile

HERE = Path(__file__).resolve().parents[1] / 'handoff/R807'
api = run_path(str(HERE / 'audit.py'))
read = api['read']


def table(name):
    with (HERE / name).open(encoding='utf-8-sig', newline='') as stream:
        return list(csv.DictReader(stream))


class Practice(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.pages = table('pages.csv')
        cls.proof = read(HERE / 'proof.json')
        cls.index = read(api['INDEX'])
        cls.books = api['register']()
        cls.reviews = read(HERE / 'reviews.json')
        cls.versions = read(HERE / 'versions.json')

    def test_pages_and_placements(self):
        self.assertEqual(Counter(x['学科'] for x in self.pages), {'历史':1632, '道德与法治':1135, '思想政治':39})
        self.assertEqual(len({(r['知识点编号'], r['原登记索引']) for r in self.pages}), 2806)
        self.assertEqual(len({r['知识点编号'] for r in self.pages}), 2124)
        self.assertEqual(len({r['原书影'] for r in self.pages}), 2523)
        positions = {r['整册对应页']:r for r in self.pages}
        self.assertEqual(Counter(r['页序依据'] for r in positions.values()), {'实印':2434, '目录':76, '下一课首页':12})
        self.assertEqual(sum(int(r['用书终止年级'])-int(r['用书起始年级']) for r in self.pages), 530)
        duplicate = [r for r in self.pages if r['编号'] in ('S2181','S2182','S2183')]
        self.assertEqual(len({r['原书影'] for r in duplicate}), 2)
        self.assertEqual(len({r['整册对应页'] for r in duplicate}), 1)
        for row in self.pages:
            page = self.index[row['原书影']]
            self.assertEqual(page['url'], row['整册对应页'])
            self.assertEqual('未印页码' in page.get('note',''), row['页序依据'] != '实印')
            self.assertNotIn('数学', row['教材'])
            self.assertNotIn('英语', row['教材'])

    def test_question_clauses(self):
        ids = {q for r in self.pages for q in r['题号'].split()}
        refs = table('standards.csv')
        self.assertEqual({r['题号'] for r in refs}, ids)
        direct = {(r['题号'],r['课标编号'],r['条款']) for r in refs if r['对应层次']=='题号直引'}
        missing = {r['题号'] for r in refs if r['对应层次']=='未见题号直引'}
        self.assertEqual(len(ids), 4945)
        self.assertEqual(len(missing), 1558)
        self.assertEqual({q for q, _, _ in direct}, ids - missing)
        self.assertEqual((len(direct), len({(c, s) for _, c, s in direct})), (3740,414))
        expected = set()
        for subject in ('history','civics','politics'):
            standards = read(api['CONTENT'] / f'standards/{subject}.json')
            for source, rules in standards.items():
                for rule in rules:
                    for q in ids.intersection(rule.get('questions', [])):
                        expected.add((q,source,rule['section']))
        self.assertSetEqual(direct, expected)

    def test_automatic_checks_reject_wrong_page_or_stale_material(self):
        ref = next(k for k,p in self.index.items() if p['pdf'] != p['printed'])
        row = self.index[ref]
        damaged = {**self.index, ref: {**row, 'pdf':row['printed']}}
        audit = api['audit']
        with self.assertRaises(ValueError):
            audit(self.books, self.proof, damaged, self.reviews, self.versions)
        bad_versions = dict(self.versions)
        key = next(iter(bad_versions))
        bad_versions[key] = [key, bad_versions[key][1]]
        with self.assertRaises(ValueError):
            audit(self.books, self.proof, self.index, self.reviews, bad_versions)
        bad_reviews = dict(self.reviews)
        bad_reviews.pop(next(iter(bad_reviews)))
        with self.assertRaises(ValueError):
            audit(self.books, self.proof, self.index, bad_reviews, self.versions)

    def test_separate_keys(self):
        with ZipFile(HERE/'Knowhow-R807-student.zip') as student, ZipFile(HERE/'Knowhow-R807-handoff.zip') as full:
            self.assertEqual(set(student.namelist()), {'index.html','reader.css','reader.js','data.js'})
            for name in student.namelist():
                self.assertEqual(full.read(name), student.read(name))
            self.assertNotIn(b'keys.js',student.read('index.html'))
            self.assertIn(b'keys.js',full.read('teacher.html'))
            data = json.loads(student.read('data.js').decode().removeprefix('const catalog=').removesuffix(';\n'))
            keys = json.loads(full.read('keys.js').decode().removeprefix('const answers=').removesuffix(';\n'))
            self.assertEqual(data['tasks'].keys(), keys.keys())
            for key, q in data['tasks'].items():
                self.assertFalse({'correct','feedback','tolerance','value'} & q.keys())
                self.assertIn('feedback',keys[key])
                self.assertIn('correct' if q['type']=='choice' else 'value',keys[key])


if __name__ == '__main__':
    unittest.main()
