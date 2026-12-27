"""Audit the sole new same-edition placement, its evidence and the R785 exports."""
from collections import Counter
import csv
import io
import json
from pathlib import Path
from runpy import run_path
import unittest
from zipfile import ZipFile


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R785'
DOI = '10.1111/gcb.17408'
PDF = 'https://onlinelibrary.wiley.com/doi/pdfdirect/' + DOI


def read(file):
    return json.loads(file.read_bytes())


def csv_table(raw):
    return list(csv.DictReader(io.StringIO(raw.decode('utf-8-sig'))))


class Journal(unittest.TestCase):
    def test_evidence_and_scope(self):
        before = read(HERE.parent / 'R782/remaining.json')
        after = read(HERE / 'remaining.json')
        self.assertEqual(after, [r for r in before if r['id'] != 'V055'])
        self.assertEqual(len(after), 143)
        self.assertEqual(len({r['topic'] for r in after}), 136)
        self.assertEqual(len({(r['subject'], r['edition'], r['volume']) for r in after}), 78)
        self.assertEqual(Counter(r['kind'] for r in after if r['subject'] in
                                 ('化学', '生物', '信息科技', '地理', '科学')),
                         {'web': 44, 'standard': 31, 'index': 10, 'pending': 1, 'data': 1})
        old = csv_table((HERE.parent / 'R782/remaining.csv').read_bytes())
        self.assertEqual(csv_table((HERE / 'remaining.csv').read_bytes()),
                         [r for r in old if r['登记号'] != 'V055'])
        former, = [r for r in before if r['id'] == 'V055']
        paper = read(HERE / 'journal.json')
        self.assertEqual(paper['previous'], former['reference'])
        self.assertEqual(paper['doi'], DOI)
        self.assertIn('403', paper['evidence'])
        self.assertNotIn('sha256', paper)
        first, results = paper['observations']
        for number, record in ((1, first), (8, results)):
            self.assertEqual((record['printed'], record['pdf'], record['marker'], record['reference']),
                             (number, number, f'{number} of 14', f'{PDF}#page={number}'))
        self.assertEqual(results['section'], '3.4')
        self.assertIn('8%', first['note'])
        self.assertIn('7.8%', results['note'])
        self.assertIn('33%', results['note'])
        entry = paper['current']
        self.assertEqual((entry['name'], entry['volume'], paper['topic']),
                         (former['edition'], former['volume'], former['topic']))
        self.assertEqual(entry['reference'], results['reference'])
        self.assertTrue(entry['location'].startswith('印刷第8页（PDF第8页）'))
        self.assertEqual(entry['grade'], 12)

    def test_two_new_questions_and_original_records(self):
        journal = read(HERE / 'journal.json')
        key = journal['topic']
        geo = read(ROOT / 'content/subjects/geography.json')
        topic, = [t for t in geo['topics'] if t['id'] == key]
        self.assertEqual(journal['index'], 13)
        self.assertEqual(topic['editions'][13], journal['current'])
        self.assertEqual(topic['editions'][10]['reference'], journal['previous'])
        self.assertIn('作者配套数据', topic['editions'][12]['chapter'])
        pair = journal['current']['diagnostic_questions']
        self.assertEqual(pair, [key + '.r785-edges-' + mode for mode in ('basic', 'transfer')])
        q1, q2 = [q for q in geo['questions'] if q['id'] in pair]
        for question, transfer in [(q1, False), (q2, True)]:
            self.assertEqual((question['topic'], question['type'], question['transfer'],
                              question['textbook_only']), (key, 'choice', transfer, True))
        self.assertIn('包含', q1['options'][q1['correct']])
        self.assertIn('高海拔端', q2['options'][q2['correct']])
        self.assertIn('历史观测', q2['feedback'])
        rules = read(ROOT / 'content/standards/geography.json')['moe-senior-geography-2025']
        matched, = [r for r in rules if set(r['questions']).intersection(pair)]
        self.assertEqual(matched['section'], '高中选修4 · 环境保护 · 4.6')
        self.assertIn(key, matched['topics'])
        self.assertEqual(matched['questions'][-2:], pair)

    def test_workbook_exports(self):
        build = run_path(str(HERE / 'build.py'))
        files = build['documents']()
        with ZipFile(build['PACK']) as archive:
            self.assertEqual(archive.namelist(), sorted(files))
            for name, body in files.items():
                self.assertEqual(archive.read(name), body)
        for name in build['TABLES']:
            self.assertEqual((HERE / name).read_bytes(), files[name])
        self.assertEqual(files['edges.html'], (HERE / 'edges.html').read_bytes())
        self.assertEqual(files['teacher/remaining.csv'], (HERE / 'remaining.csv').read_bytes())
        read_rows = csv_table(files['readings.csv'])
        review = csv_table(files['review.csv'])
        answers = csv_table(files['teacher/answers.csv'])
        self.assertEqual([r['题组'] for r in review], [r['题组'] for r in read_rows])
        self.assertEqual(Counter(r['与配题同一印刷页'] for r in read_rows), {'是': 53, '否': 12})
        self.assertEqual(len({r['题号'] for r in answers}), 130)
        self.assertEqual(sum(r['用书年级'] != r['知识点主年级'] for r in review), 16)
        self.assertEqual([r['题组'] for r in read_rows if r['作者公开摘要']], ['V055'])
        self.assertEqual(read_rows[0]['阅读原件'], PDF + '#page=8')
        rules = csv_table(files['standards.csv'])
        self.assertEqual(Counter(r['课标关联范围'] for r in rules),
                         {'题组': 79, '知识点': 23, '仅基础题': 6, '仅迁移题': 5,
                          '初中衔接 · 题组': 5, '初中衔接 · 知识点': 3,
                          '初中衔接 · 仅基础题': 1, '初中衔接 · 仅迁移题': 1})
        for r in review:
            self.assertEqual([a['题号'] for a in answers if a['题组'] == r['题组']],
                             [r['基础题'], r['迁移题']])
            direct = [s for s in rules if s['题组'] == r['题组'] and s['课标关联范围'] == '题组']
            self.assertEqual(int(r['两题共同对应条款数']), len(direct))
