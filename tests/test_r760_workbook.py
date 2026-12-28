"""Check the grade split, source boundaries, printed copies and archived evidence."""
from collections import Counter
import csv
from hashlib import sha256
from html import escape, unescape
from io import StringIO
import json
import os
from pathlib import Path
import re
import unittest
from zipfile import ZipFile

from r761_placements import additions, before_r792_bank


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R760'


def rows(data):
    return list(csv.DictReader(StringIO(data.decode('utf-8-sig'))))


def articles(html):
    pairs = re.findall(r'<article id="([^"]+)"(.*?)</article>', html, re.S)
    if len(dict(pairs)) != len(pairs):
        raise ValueError('Repeated group in workbook')
    return dict(pairs)


class Workbook(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(HERE / 'Knowhow-R760-handoff.zip') as z:
            cls.files = {k: z.read(k) for k in z.namelist()}
        cls.teacher = cls.files['index.html'].decode()
        cls.student = cls.files['student/index.html'].decode()
        cls.guide = rows(cls.files['review.csv'])
        cls.answers = rows(cls.files['teacher/answers.csv'])
        cls.sources = {}
        cls.topics, cls.bank, cls.standards = {}, {}, {}
        for stem in ('science', 'physics', 'civics'):
            subject = json.loads((ROOT / 'content/subjects' / (stem + '.json')).read_bytes())
            cls.topics.update({t['id']: t for t in subject['topics']})
            cls.bank.update({q['id']: q for q in subject['questions']})
            cls.standards.update(json.loads((ROOT / 'content/standards' / (stem + '.json')).read_bytes()))
        cls.bank = before_r792_bank(cls.bank)
        for name in ('pages', 'reuse', 'bridges'):
            for item in json.loads(cls.files['teacher/' + name + '.json']):
                cls.sources[tuple(item['questions'])] = item

    def test_graded_pairs_and_original_standards(self):
        cards = articles(self.teacher)
        self.assertEqual(len(cards), 35)
        self.assertEqual(len(self.guide), 35)
        self.assertEqual({r['组号'] for r in self.guide}, cards.keys())
        self.assertEqual({r['登记号'] for r in self.guide}, {f'V{i}' for i in range(147, 178)})
        self.assertEqual({r['组号'] for r in self.guide if r['组号'].endswith('B')},
                         {'V157B', 'V161B', 'V164B', 'V166B'})
        self.assertEqual(len({r['登记号'] for r in self.guide if r['类型'] == '科学教材'}), 28)
        self.assertEqual(Counter(r['类型'] for r in self.guide), {'科学教材': 31, '跨科对读': 3, '九年级拓展': 1})
        for row in self.guide:
            code = row['组号']
            with self.subTest(code=code):
                card = cards[code]
                orig = self.topics[row['科学知识点']]
                reg, = [e for e in orig['editions'] if e['name'] == 'Knowhow 义教科学课标补充']
                self.assertEqual((row['课标书影'], row['登记年级']), (reg['reference'], str(reg['grade'])))
                self.assertNotEqual(row['课标书影'], row['教材原页'])
                self.assertEqual(row['教材年级'], '9' if code == 'V157B' else row['登记年级'])
                pair = (row['基础题号'], row['迁移题号'])
                src = self.sources[pair]
                self.assertEqual((src['id'], src['topic']), (row['登记号'], row['配题知识点']))
                self.assertEqual(src['sha256'], row['教材原件SHA256'])
                self.assertEqual(row['教材原页'], src['reference'])
                self.assertEqual(row['教材印刷页'].split('、')[0], str(src['printed']))
                self.assertEqual([r['题号'] for r in self.answers if r['组号'] == code], list(pair))
                std = src.get('standard', 'moe-science-2025')
                clause, = [c for c in self.standards[std] if c['section'] == src['section']]
                self.assertLessEqual(set(pair), set(clause['questions']))
                self.assertIn(src['topic'], clause['topics'])
                self.assertEqual(row['配题课标原页'], clause['reference'])
                for k in ('课标书影', '教材原页', '配题课标原页', '配题课标条款'):
                    self.assertIn(escape(row[k]), card)
                for url in row['其余页链接'].split():
                    self.assertIn(escape(url), card)
        self.assertIn('后续知识点拓展，建议九年级', cards['V157B'])
        self.assertEqual({r['组号']: r['教材印刷页'] for r in self.guide if r['其余页链接']},
                         {'V153': '28、30', 'V160': '35、37', 'V171': '36、37、38'})

    def test_cross_subject_books(self):
        local = os.getenv('R760_SCIENCE_EVIDENCE')
        expected = {'V157': ('物理', 115, 120), 'V158': ('物理', 43, 50), 'V167': ('道德与法治', 105, 110)}
        for r in json.loads(self.files['teacher/bridges.json']):
            self.assertEqual((r['subject'], r['printed'], r['leaf']), expected.pop(r['id']))
            self.assertEqual({r['link']['prerequisite'], r['link']['unlocks']}, {r['topic'], r['science']})
            self.assertIn(r['link'], json.loads(self.files['teacher/links.json']))
            self.assertEqual(r['proofs'][0]['url'], r['reference'])
            self.assertEqual(r['proofs'][0]['sha256'], r['sha256'])
            if local:
                for proof in r['proofs']:
                    self.assertEqual(sha256((Path(local) / 'main' / proof['file']).read_bytes()).hexdigest(),
                                     proof['sha256'])
        self.assertFalse(expected)

    def test_printed_questions_and_isolation(self):
        pupil, teacher = articles(self.student), articles(self.teacher)
        self.assertEqual(pupil.keys(), teacher.keys())
        self.assertEqual(len(self.answers), 70)
        self.assertEqual(len({r['题号'] for r in self.answers}), 70)
        self.assertEqual(Counter(r['题目来源'] for r in self.answers), {'本次新增': 22, '沿用原题': 48})
        self.assertNotRegex(self.student, r'答案[ ：][A-H]|teacher/|<script src| checked\b|data-(answer|correct)|href="https?://')
        self.assertEqual(self.student.count('<fieldset>'), 70)
        for version in (pupil, teacher):
            self.assertIn('示意图只用于基础题。请按下面三条文字记录作答。资料卡记录', version['V170'])
        for r in self.answers:
            key, code = r['题号'], r['组号']
            q = self.bank[key]
            with self.subTest(key=key):
                opts = [f'{chr(65+i)}. {s}' for i, s in enumerate(q['options'])]
                answer = opts[q['correct']]
                self.assertEqual([r[k] for k in ('题干', '选项', '答案', '讲解')],
                                 [q['prompt'], '  '.join(opts), answer, q['feedback']])
                self.assertIn(f'<b>答案 {answer[0]}</b>　{escape(q["feedback"])}', teacher[code])
                field = re.findall(r'<fieldset>(.*?)</fieldset>', pupil[code], re.S)[int(q.get('transfer', False))]
                self.assertIn(escape(q['prompt']), field)
                self.assertEqual(field.count('type="radio"'), len(opts))
                self.assertEqual('<svg' in field, bool(q.get('figure')))
                for value in q['options']:
                    self.assertIn(escape(value), field)
                for secret in (key, q['feedback'], q['hint']):
                    self.assertNotIn(escape(secret), pupil[code])

    def test_supplementary_materials(self):
        paper, book, tide = (json.loads(self.files[f'teacher/{key}.json'])
                             for key in ('article', 'edition', 'tide'))
        prior = json.loads((HERE.parent / 'R758/supplement.json').read_bytes())['geography']
        self.assertEqual((paper['id'], paper['doi'], paper['volume'], paper['metadata']['sha256']),
                         ('V055', prior['doi'], prior['title'], prior['checked'][0]['sha256']))
        geography = json.loads((ROOT / 'content/subjects/geography.json').read_bytes())
        self.assertEqual([(q['topic'], bool(q.get('transfer'))) for q in geography['questions']
                          if q['id'] in paper['questions']], [(paper['topic'], False), (paper['topic'], True)])
        self.assertIsNone(paper['printed'])
        self.assertIsNone(paper['pdf'])
        self.assertIn(escape(paper['basic']), self.files['geography.html'].decode())
        self.assertIn('href="tide.html"', self.teacher)
        activity = self.files['tide.html'].decode()
        self.assertIn('Knowhow R760', activity)
        self.assertIn(escape(tide['comparison']), activity)
        self.assertIn(escape(book['scope']), activity)
        self.assertEqual(book['id'], 'V205')
        self.assertIsNone(book['printed'])
        self.assertFalse(book['counts_as_original_page'])
        self.assertEqual([r['pages'] for r in book['sources']], [[], [4, 5], [8, 9]])
        for r in book['sources'] + tide['sources']:
            self.assertIn(escape(r['url']), activity)
        directory = os.getenv('R760_SCIENCE_EVIDENCE')
        if directory:
            for r in book['sources']:
                payload = (Path(directory) / 'v205' / r['file']).read_bytes()
                self.assertEqual(sha256(payload).hexdigest(), r['sha256'])
            root = Path(directory) / 'v055'
            meta, html = (root / 'usgs.json').read_bytes(), (root / 'usgs-view.html').read_bytes()
            self.assertEqual(sha256(meta).hexdigest(), paper['metadata']['sha256'])
            self.assertEqual(sha256(html).hexdigest(), paper['sha256'])

            def normalize(text):
                return ' '.join(unescape(re.sub('<[^>]*>', '', text)).split())

            abstract = normalize(json.loads(meta)['docAbstract'])
            block = html.decode().split('id="abstract">')[1].split('<p>', 1)[1].split('</p>')[0]
            self.assertEqual(abstract, normalize(block))
            self.assertEqual(sha256(abstract.encode()).hexdigest(), paper['metadata']['abstract_sha256'])

    def test_geography_and_live_curriculum(self):
        for name in ('review.csv', 'geography.csv'):
            self.assertEqual(self.files[name], (HERE / name).read_bytes())
        for f in HERE.glob('*.json'):
            self.assertEqual(self.files['teacher/' + f.name], f.read_bytes())
        for name in ('geography.html', 'standards.html', 'student/index.html', 'teacher/answers.csv'):
            self.assertIn(f'href="{name}"', self.teacher)
        info = articles(self.files['geography.html'].decode())
        self.assertEqual(set(info), {'V036', 'V039', 'V045', 'V046', 'V047', 'V050', 'V051', 'V056', 'V057'})
        for r in rows(self.files['geography.csv']):
            for url in [r['核查入口'], *r['对读链接'].split()]:
                self.assertIn(escape(url), info[r['编号']])
        table = rows(self.files['standards.csv'])
        self.assertEqual(len(table), 929)
        science = {r['课标条目']: r['题目编号'].split('|') for r in table if r['课标编号'] == 'moe-science-2025'}
        live = {c['section']: c for c in self.standards['moe-science-2025']}
        self.assertEqual(science.keys(), live.keys())
        # Reconcile the entire catalog, including the new mappings absent in R760.
        added = {}
        releases = ('R761', 'R762', 'R763', 'R764', 'R767', 'R768', 'R787', 'R789', 'R790')
        for page in (p for release in releases for p in additions(release).values()):
            if page['subject'] != '科学':
                continue
            self.assertEqual(page['standard'], 'moe-science-2025')
            section, key = page['section'], page['topic']
            self.assertIn(key, live[section]['topics'])
            for transfer, qid in enumerate(page['questions']):
                self.assertNotIn(qid, added)
                q = self.bank[qid]
                self.assertEqual((q['topic'], bool(q.get('transfer'))), (key, bool(transfer)))
                added[qid] = section
        self.assertCountEqual(added, (q for q in self.bank if q.startswith('science.')
                                      and any(f'.{release.lower()}-' in q for release in releases)))
        # The original hourly readings predate R760, but their clause mapping is from R767.
        topic = 'science.ephemeral-tide-repeat-record'
        section = '第三学段 · 印刷第12页 · 学段目标：探究实践（2）'
        hourly = [f'{topic}.quarry-bay-hourly-{i:02d}' for i in (1, 2)]
        printed = [f'{topic}.r767-p16-{kind}' for kind in ('basic', 'transfer')]
        self.assertEqual([qid for qid in added if '.r767-' in qid], printed)
        self.assertEqual([q for q in live[section]['questions'] if q in hourly + printed], hourly + printed)
        self.assertEqual(self.topics[topic]['editions'][2]['diagnostic_questions'], hourly)
        for transfer, qid in enumerate(hourly):
            self.assertNotIn(qid, added)
            self.assertNotIn(qid, science[section])
            self.assertEqual((self.bank[qid]['topic'], self.bank[qid]['transfer']), (topic, bool(transfer)))
            added[qid] = section
        # R795 mapped an existing grade-three pair split between the two banks.
        shared = json.loads((ROOT / 'content/curriculum.json').read_bytes())
        topic = 'science.control-variables'
        section = '第二学段 · 印刷第12页 · 学段目标：探究实践（1）'
        pair = [topic + '.re3l19-p17-basic', topic + '.bank-02']
        point, = [t for t in shared['topics'] if t['id'] == topic]
        self.assertEqual([e['diagnostic_questions'] for e in point['editions']
                          if e.get('grade') == 3 and e.get('diagnostic_questions')], [pair, pair])
        self.assertEqual(live[section]['topics'][-1], topic)
        self.assertEqual(live[section]['questions'][-2:], pair)
        basic, = [q for q in shared['questions'] if q['id'] == pair[0]]
        for transfer, q in enumerate((basic, self.bank[pair[1]])):
            self.assertEqual((q['topic'], bool(q.get('transfer'))), (topic, bool(transfer)))
            self.assertNotIn(q['id'], science[section])
            self.assertNotIn(q['id'], added)
            added[q['id']] = section
        self.assertCountEqual(added.items(), ((q, s) for s, c in live.items()
                                              for q in c['questions'] if q in added))
        self.assertEqual(science, {s: [q for q in c['questions'] if q not in added]
                                   for s, c in live.items()})


if __name__ == '__main__':
    unittest.main()
