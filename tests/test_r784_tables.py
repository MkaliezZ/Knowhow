"""Ensure every R784 exercise still belongs to the edition and stage advertised."""
from collections import Counter, defaultdict
import csv
import io
import json
from hashlib import sha256
import os
from pathlib import Path
from runpy import run_path
import re
import unittest
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R784'


def read(name):
    return json.loads((HERE / name).read_bytes())


def table(raw):
    return list(csv.DictReader(io.StringIO(raw.decode('utf-8-sig'))))


class Workbook(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        build = run_path(str(HERE / 'build.py'))
        cls.files = build['documents']()
        cls.groups = {g['id']: g for g in build['groups']()}
        cls.topics, cls.bank, cls.rules = {}, {}, {}
        for stem in ('physics', 'science'):
            data = json.loads((ROOT / f'content/subjects/{stem}.json').read_bytes())
            cls.topics.update({t['id']: t for t in data['topics']})
            cls.bank.update({q['id']: q for q in data['questions']})
            cls.rules.update(json.loads((ROOT / f'content/standards/{stem}.json').read_bytes()))

    def test_delivery(self):
        with ZipFile(HERE / 'Knowhow-R784-handoff.zip') as archive:
            self.assertEqual(archive.namelist(), sorted(self.files))
            for name, body in self.files.items():
                self.assertEqual(archive.read(name), body)
                if name.endswith('.csv') and '/' not in name:
                    self.assertEqual((HERE / name).read_bytes(), body)
        self.assertEqual(self.files['teacher/remaining.csv'], (HERE.parent / 'R782/remaining.csv').read_bytes())
        self.assertEqual(len(table(self.files['teacher/remaining.csv'])), 144)
        self.assertFalse(any(k.endswith(('.pdf', '.jpg')) for k in self.files))

    def test_question_pairs_and_printed_pages(self):
        by_page = defaultdict(list)
        for row in table(self.files['readings.csv']):
            by_page[row['题组']].append(row)
        answers = table(self.files['teacher/answers.csv'])
        self.assertEqual(len(answers), 566)
        self.assertEqual(len({a['题号'] for a in answers}), 535)
        self.assertEqual(len(by_page), 283)
        reviewed = table(self.files['review.csv'])
        by_code = {g['题组']: g for g in reviewed}
        self.assertEqual(len(reviewed), len(by_code))
        self.assertEqual(set(by_code), set(self.groups))
        different, seen, question_pairs = 0, set(), set()
        for code, group in self.groups.items():
            item = by_code[code]
            topic = self.topics[item['知识点编号']]
            self.assertEqual(topic['grade'], int(item['知识点主年级']))
            ids = [item['基础题'], item['迁移题']]
            question_pairs.add(tuple(ids))
            self.assertEqual([q['id'] for q in group['questions']], ids)
            answer_pair = [a for a in answers if a['题组'] == code]
            for i, (key, entry) in enumerate(zip(ids, answer_pair, strict=True)):
                question = self.bank[key]
                self.assertEqual(question['topic'], topic['id'])
                self.assertEqual(question['transfer'], bool(i))
                value = ('ABCD'[question['correct']] if question['type'] == 'choice'
                         else f"{question['value']} {question['unit']}")
                self.assertEqual((entry['题号'], entry['答案'].lstrip("'"), entry['解析']),
                                 (key, value, question['feedback']))
            self.assertEqual(len(by_page[code]), int(item['阅读入口数']))
            for row, reading in zip(by_page[code], group['readings'], strict=True):
                seen.add((topic['id'], reading['index']))
                current = topic['editions'][reading['index']]
                self.assertEqual(current['reference'], row['阅读原件'])
                self.assertEqual(row['配题页'], item['配题页'])
                usable = [ed for ed in topic['editions'] if ed['name'] == current['name']
                          and ed['volume'] == current['volume'] and ed.get('diagnostic_questions') == ids
                          and ed['grade'] == int(item['用书年级']) and ed['reference'] == item['配题原件']]
                self.assertTrue(usable, code)
                def printed(text):
                    return int(re.search(r'第\s*(\d+)\s*页', text)[1])
                same = printed(current['location']) == printed(usable[0]['location'])
                self.assertEqual(row['与配题同一印刷页'], '是' if same else '否')
                different += not same
        self.assertEqual(seen, {(r['topic'], r['index']) for r in read('locations.json')})
        self.assertEqual((len(question_pairs), different), (275, 31))

    def test_stages_and_references(self):
        rows = table(self.files['standards.csv'])
        self.assertEqual(Counter(r['课标关联范围'] for r in rows), {
            '题组': 420, '仅基础题': 22, '仅迁移题': 21, '知识点': 60, '实验目录': 2,
            '初中衔接 · 题组': 14, '初中衔接 · 仅基础题': 3, '高中衔接 · 题组': 1})
        senior_pdf, = {r['current']['reference'].split('#')[0] for r in read('locations.json')
                       if r['current']['volume'].startswith('选修')}
        for row in rows:
            group = self.groups[row['题组']]
            topic, kind = self.topics[group['topic']], row['课标关联范围']
            section, reference = row['课标条款'], row['课标原件']
            if kind == '实验目录':
                self.assertEqual(topic['source'], 'ncet-primary-science-experiments-2023')
                num = re.search(r'第(\d+)项', topic['section'])[1]
                self.assertIn(f'第{num}项', section)
                self.assertEqual(reference, read('experiments.json')['items'][num]['reference'])
                continue
            primary = ('moe-science-2025' if group['subject'] == '科学' else
                       'moe-physics-2025' if group['grade'] < 10 else 'moe-senior-physics-2025')
            source = primary
            if '衔接' in kind:
                self.assertFalse(any(topic['id'] in r['topics'] for r in self.rules[primary]))
                source = 'moe-physics-2025' if kind.startswith('初中') else 'moe-senior-physics-2025'
                self.assertNotEqual(source, primary)
            rule, = [r for r in self.rules[source] if r['section'] == section and topic['id'] in r['topics']]
            basic, transfer = (q['id'] in rule['questions'] for q in group['questions'])
            self.assertEqual(kind.split(' · ')[-1], '题组' if basic and transfer else
                             '仅基础题' if basic else '仅迁移题' if transfer else '知识点')
            if source == 'moe-senior-physics-2025':
                folio = int(re.search(r'第\s*(\d+)', section)[1])
                self.assertEqual(reference, f'{senior_pdf}#page={folio + 3}')
            else:
                self.assertEqual(reference, rule['reference'])

    def test_experiment_grades(self):
        entries = read('experiments.json')
        for number, key, grades, printed in [('72', 'S3U08', '3～4', 13), ('81', 'S3U06', '5～6', 14)]:
            group = self.groups[key]
            self.assertEqual(group['grade'], 3)
            standard, = group['standards']
            self.assertEqual(standard['kind'], '实验目录')
            self.assertIn(f'第{number}项 · {grades}年级', standard['section'])
            item = entries['items'][number]
            self.assertEqual((item['printed'], item['pdf']), (printed, printed + 3))
            self.assertEqual(item['reference'], entries['files'][0]['url'] + f'#page={printed + 3}')
        if os.environ.get('R784_EVIDENCE'):
            import pypdfium2 as pdf
            self.assertEqual(len(entries['files']), 2)
            prints = []
            for file in entries['files']:
                path = Path(os.environ['R784_EVIDENCE']) / file['file']
                self.assertEqual(sha256(path.read_bytes()).hexdigest(), file['sha256'])
                with pdf.PdfDocument(path) as doc:
                    prints.append([sha256(doc[i].render(scale=1).to_pil().tobytes()).digest()
                                   for i in (0, 15, 16)])
            self.assertEqual(prints[0], prints[1])
