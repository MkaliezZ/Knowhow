"""Check R750's source boundaries, answers and teacher/student separation."""
from collections import Counter
import csv
from html import escape
import io
from pathlib import Path
from runpy import run_path
import unittest
from zipfile import ZipFile


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R750'
BUILD = run_path(str(HERE / 'build.py'))
read, load = BUILD['read'], BUILD['load']


def rows(data):
    return list(csv.reader(io.StringIO(data.decode('utf-8-sig'))))


class R750Review(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.files = BUILD['documents']()
        cls.groups = {p['id']: p for p in load('alternates')}

    def test_reproducible_download(self):
        with ZipFile(BUILD['PACK']) as archive:
            self.assertEqual(archive.namelist(), sorted(self.files))
            for name, data in self.files.items():
                self.assertEqual(archive.read(name), data, name)
        self.assertEqual((HERE / 'review.csv').read_bytes(), self.files['review.csv'])
        self.assertEqual({name for name in self.files if name.startswith('student/')},
                         {'student/index.html', 'student/review.html'})
        for name, data in self.files.items():
            if name.endswith('.csv'):
                header, *records = rows(data)
                self.assertTrue(records, name)
                self.assertTrue(all(len(r) == len(header) for r in records), name)

    def test_only_alternate_columns_changed(self):
        with ZipFile(HERE.parent / 'R749/Knowhow-R749-handoff.zip') as archive:
            old = rows(archive.read('teacher/originals.csv'))
        new = rows(self.files['teacher/originals.csv'])
        self.assertEqual(len(new), 228)
        self.assertEqual([r[:12] for r in new], [r[:12] for r in old])
        self.assertEqual({r[0] for r in new[1:] if not r[10]},
                         {p['id'] for p in read(HERE.parent / 'R749/remaining.json')})
        self.assertEqual(Counter(r[16] for r in new[1:]),
                         {'': 196, 'R748': 8, 'R749': 9, 'R750': 14})
        self.assertEqual({b[0] for a, b in zip(old, new, strict=True) if a != b}, self.groups.keys())
        for row in new[1:]:
            if row[0] in self.groups:
                p = self.groups[row[0]]
                self.assertFalse(row[10])
                self.assertEqual(row[12:17], [p['name'], p['volume'], str(p['printed']),
                                              p['sources'][0]['url'], 'R750'])

    def test_pair_table_and_source_integrity(self):
        _, *pairs = rows(self.files['review.csv'])
        self.assertEqual(Counter(r[1] for r in pairs), {'地理': 5, '科学': 9})
        for r in pairs:
            p = self.groups[r[0]]
            self.assertEqual(r[4:7], list(map(str, (p['grade'], p['topic_grade'],
                                                   max(p['grade'], p['topic_grade'])))))
            self.assertEqual((r[10], r[12], r[14], r[17:]),
                             (str(p['printed']), p['sources'][0]['url'], p['section'], p['questions']))
        _, *sources = rows(self.files['teacher/sources.csv'])
        self.assertEqual(Counter(r[1] for r in sources),
                         {'另册教材': 9, '另册报告': 4, '另册研究案例': 1, '版本': 27, '课标': 14})
        for r in sources:
            self.assertRegex(r[7], '^[0-9a-f]{64}$')
            self.assertTrue(r[6].startswith('https://') or r[6] == load('water')['R748_pdf']['url'])
        self.assertEqual(len({qid for p in self.groups.values() for qid in p['questions']}), 28)

    def test_printable_student_pages_and_keys(self):
        teacher = self.files['index.html'].decode()
        main = rows(self.files['teacher/answers.csv'])[1:]
        review = rows(self.files['teacher/review-answers.csv'])[1:]
        self.assertEqual(Counter(r[6] for r in review), {'单选': 46, '数值': 2})
        self.assertEqual({tuple(r[10:13]) for r in review if r[6] == '数值'},
                         {('50', '万立方米', '1e-05'), ('140', '万吨', '1e-05')})
        self.assertEqual(Counter(r[2] for r in review), {'同科': 22, '跨科': 26})
        self.assertEqual(len({r[7] for r in review} | {r[13] for r in main}), 76)
        for code in self.groups:
            self.assertEqual(teacher.count(f'href="student/review.html#{code}"'), 1)
        for page, key, col, pairs in [('index', main, 13, 14), ('review', review, 7, 24)]:
            html = self.files[f'student/{page}.html'].decode()
            self.assertEqual(html.count('<article '), pairs)
            self.assertEqual(html.count('<fieldset>'), 2 * pairs)
            self.assertEqual(len(key), 2 * pairs)
            self.assertNotRegex(html, r'答案|teacher/|https?://|<script src| checked\b')
            for r in key:
                self.assertIn(escape(r[col + 1]), html)
                self.assertNotIn(r[col], html)
                self.assertNotIn(escape(r[17 if page == 'index' else 13]), html)
        sheet = self.files['student/review.html'].decode()
        self.assertEqual(sheet.count('type="number"'), 2)
        self.assertEqual(sheet.count('<svg'), 2)

    def test_geography_readings_and_answers(self):
        pack = read(ROOT / 'content/subjects/geography.json')
        bank = {q['id']: q for q in pack['questions']}
        keys = {
            'V041': (2, 7, 20, '华西秋雨量比常年偏多', '逐月降水'),
            'V042': (13, 5, 20, '暴雨是触发因素', '流速减小而淤积'),
            'V044': (1, 6, 21, '6910.3', '约6.2%'),
            'V048': (35, 39, 21, '实测中Ⅰ至Ⅲ类断面数和实测断面数', 'Ⅳ类和Ⅴ类'),
            'V049': (20, 24, 22, '1.0%', '平均频率'),
        }
        for code, (page, leaf, std, basic, transfer) in keys.items():
            p = self.groups[code]
            source, clause = p['sources'][0], p['standard_sources'][0]
            self.assertEqual((source['printed'], source['pdf'], clause['printed']), (page, leaf, std))
            self.assertTrue(source['url'].endswith(f'#page={leaf}'))
            self.assertEqual(clause['pdf'], std + 3)
            self.assertEqual(clause['sha256'], '1f3df5aca5c8d55e8528c6496ab76a7c8c8546424b80402c1f62d2ee88f8df9e')
            if code in ('V048', 'V049'):
                self.assertEqual(source['sha256'], '093784208ef1993cd6a68bd649626aa0e4103444732dae53636589e26a2b709a')
            for qid, excerpt in zip(p['questions'], [basic, transfer], strict=True):
                q = bank[qid]
                self.assertIn(excerpt, q['options'][q['correct']])
        self.assertIn('分子和分母依次', bank[self.groups['V048']['questions'][0]]['prompt'])
        titles = load('headings')
        self.assertEqual([p['id'] for p in titles], ['V041', 'V042', 'V044'])
        for item in titles[:2]:
            self.assertIn('自然灾害基本情况', item['registered'])
            self.assertIn('自然灾害情况', item['actual_title'])
        self.assertIn('2026年发布的消息，2025年', bank[titles[-1]['registered_pair'][0]]['prompt'])
        self.assertEqual(load('water')['R748_pdf'], read(HERE.parent / 'R748/geography.json')[0]['teacher_comparison'][0])

    def test_unpaginated_readings_and_priority(self):
        v = load('valve')
        self.assertEqual((v['grade'], v['recommended_grade'], v['end_grade']), (6, 7, 8))
        self.assertIsNone(v['printed'])
        self.assertFalse(v['counts_as_target_page'])
        self.assertEqual(len(v['items']), 2)
        for item in v['items']:
            for key in ('prompt', 'answer'):
                self.assertIn(escape(item[key]), self.files['reading.html'].decode())
        prior = read(HERE.parent / 'R749/priority.json')['items']
        self.assertEqual({r['id'] for r in prior}, {'V109'} | {f'V{i}' for i in range(224, 244)})
        self.assertTrue(self.groups.keys().isdisjoint(r['id'] for r in prior))
        catalog = load('priority')
        self.assertFalse(catalog['counts_as_original_page'])
        self.assertEqual(catalog['confirmed_activities'], [])
        attachment = catalog['sources'][1]
        self.assertEqual((attachment['printed'], attachment['pdf']), (5, 8))
        self.assertTrue(attachment['url'].endswith('#page=8'))

    def test_comparison_sources_and_limits(self):
        readings = load('geography')
        pending = {p['id']: p for p in read(HERE.parent / 'R749/remaining.json')}
        text = self.files['reading.html'].decode()
        self.assertEqual(text.count('<article '), 4)
        self.assertEqual(text.count('教师参考'), 9)  # One instruction and eight answers.
        self.assertEqual([r['id'] for r in readings], ['V039', 'V040', 'V046-V047'])
        self.assertEqual([(r['sources'][1]['printed'], r['sources'][1]['pdf']) for r in readings],
                         [(3, 1), (478, 2), (None, None)])
        ledger = rows(self.files['teacher/comparisons.csv'])[1:]
        for r in readings:
            self.assertIn(f'href="#{r["id"]}"', text)
            self.assertFalse(r['same_edition_printed'])
            self.assertIsNone(r['sources'][0]['printed'])
            self.assertEqual(len(r['items']), 2)
            for code, topic in zip(r['id'].split('-'), r['topics'], strict=True):
                self.assertEqual(pending[code]['topic'], topic)
                self.assertEqual(pending[code]['reference'].split('#')[0], r['sources'][0]['url'])
                self.assertNotIn(code, self.groups)
            for source in [*r['sources'], r['standard_source']]:
                self.assertIn(f'href="{escape(source["url"])}"', text)
                self.assertIn((source['url'], source['sha256']), [(s[5], s[7]) for s in ledger if s[0] == r['id']])
            for item in r['items']:
                self.assertIn(escape(item['prompt']), text)
                self.assertIn(escape(item['answer']), text)
        press = readings[-1]
        self.assertEqual(press['ids'], {'V046': '问题四', 'V047': '问题二'})
        self.assertTrue(press['equal'])
        self.assertEqual(press['characters'], 4779)
        i = 0
        for section in press['sections']:
            self.assertEqual(section['start'], i)
            i += section['characters']
            self.assertEqual(section['end'], i)
        self.assertEqual(i, press['characters'])
        for src in press['sources']:
            self.assertEqual(src['body_sha256'], press['body_sha256'])
            self.assertIsNone(src['printed'])
            self.assertIsNone(src['pdf'])

    def test_earlier_it_electives_do_not_fill_current_slots(self):
        record = load('it')
        self.assertFalse(record['counts_as_original_page'])
        pending = {p['id']: p for p in read(HERE.parent / 'R749/remaining.json')}
        self.assertEqual([c for group in record['requested'] for c in group['ids']],
                         [f'V{i:03d}' for i in range(20, 30)])
        for group in record['requested']:
            self.assertNotEqual(group['volume'], group['listed'])
            for code in group['ids']:
                self.assertEqual(pending[code]['volume'], group['volume'])
                self.assertEqual(pending[code]['subject'], '信息科技')
