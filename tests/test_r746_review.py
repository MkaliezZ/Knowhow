"""R746 edition boundaries, grade guidance and exported worksheets."""
from collections import Counter
import csv
from hashlib import sha256
from html import escape
import io
import re
import subprocess
import sys
import unittest
from zipfile import ZipFile

from check_r745_sessions import ROOT, partition, read
from check_r746_sessions import records

HERE = ROOT / 'handoff/R746'
REVIEW = {'V068': 10, 'V097': 12, 'V102': 11, 'V184': 5, 'V185': 4, 'V190': 5}


def rows(data):
    return list(csv.DictReader(io.StringIO(data.decode('utf-8-sig'), newline='')))


class ReviewChecks(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.prior, cls.pages, cls.remaining = partition()
        cls.cases, cls.bank = records()
        cls.pack = HERE / 'Knowhow-R746-handoff.zip'
        with ZipFile(cls.pack) as archive:
            cls.files = {name: archive.read(name) for name in archive.namelist()}
        cls.html = cls.files['student/index.html'].decode()

    def test_review_preserves_original_ids_and_frozen_subjects(self):
        old = read(HERE.parent / 'R740/remaining.json')
        review = rows((HERE / 'review.csv').read_bytes())
        self.assertEqual([r['组号'] for r in review], [r['id'] for r in old])
        self.assertEqual(Counter(r['练习包版本'] for r in review), {'R745': 9, 'R746': 6, '': 212})
        for r in review:
            self.assertEqual(bool(r['已配题的印刷页']), bool(r['练习包版本']))
        self.assertEqual(len({r['topic'] for r in self.remaining}), 195)
        self.assertEqual(len({(r['subject'], r['edition'], r['volume']) for r in self.remaining}), 118)
        frozen = {r['id']: r for r in self.remaining if r['subject'] in ('英语', '数学')}
        self.assertEqual(set(frozen), {f'V{n}' for n in (*range(109, 124), *range(224, 244))})
        for code, entry in frozen.items():
            self.assertEqual(entry, self.prior[code])
        packs = [read(HERE.parent / revision / 'pages.json') for revision in ('R745', 'R746')]
        for record in (p for batch in packs for p in batch):
            row, = [r for r in review if r['组号'] == record['id']]
            self.assertEqual(int(row['已配题的印刷页']), record['printed'])
            self.assertEqual(row['本次核对入口'], record['reference'])

    def test_lookup_and_standards_use_separate_page_references(self):
        pages = {r['id']: r for r in self.pages}
        anchors = {'V068': 18, 'V097': 34, 'V102': 26, 'V184': 36, 'V185': 12, 'V190': 10}
        ledger = rows(self.files['teacher/出处.csv'])
        for code, page in pages.items():
            self.assertEqual(page['standard_sources'][0]['printed'], anchors[code])
            for src in page['sources'] + page['standard_sources']:
                self.assertRegex(src['sha256'], r'^[0-9a-f]{64}$')
                if src['pdf'] is not None:
                    self.assertTrue(src['url'].endswith('#page=' + str(src['pdf'])))
                self.assertTrue(any(r['组号'] == code and r['链接'] == src['url']
                                    and r['SHA-256'] == src['sha256'] for r in ledger))
        gazette, official = pages['V068']['sources'][:2]
        self.assertNotEqual(gazette['url'], official['url'])
        self.assertEqual(gazette['sha256'], official['sha256'])
        charter = pages['V102']['sources'][0]
        self.assertEqual((charter['printed'], charter['pdf']), (3, 69))
        self.assertIn('treaties.un.org/', charter['url'])
        for code, teaching_page in [('V184', 35), ('V185', 11)]:
            self.assertEqual(pages[code]['standard_sources'][1]['printed'], teaching_page)
            self.assertIn('教材年级教学对照', pages[code]['standard_sources'][1]['locator'])

    def test_student_copy_and_grade_filters_match_the_teacher_key(self):
        answers = rows(self.files['teacher/原页与答案.csv'])
        self.assertEqual(Counter(r['题号'] for r in answers), Counter(self.bank.keys()))
        self.assertEqual(self.html.count('<fieldset>'), 12)
        self.assertEqual(self.html.count('type="radio"'), 36)
        # The stylesheet highlights a student's own choice with input:checked.
        # No radio may arrive selected, including by an assignment in the script.
        self.assertNotRegex(self.html, r'(?i)<input\b[^>]*\schecked\b|\.checked\s*=|'
                                      r'\b(?:correct|feedback)\b|teacher/|https?://')
        for r in answers:
            code, key = r['组号'], r['题号']
            q = self.bank[key]
            self.assertEqual(r['答案'], 'ABC'[q['correct']] + '. ' + q['options'][q['correct']])
            self.assertEqual(r['讲解'], q['feedback'])
            self.assertNotIn(escape(q['feedback']), self.html)
            self.assertNotIn(key, self.html)
            card, = re.findall(rf'<article id="{code}".*?</article>', self.html, re.S)
            self.assertIn(escape(q['prompt']), card)
            for option in q['options']:
                self.assertIn(escape(option), card)
            self.assertEqual(int(r['建议复习年级']), REVIEW[code])
            self.assertIn(f'data-review="{REVIEW[code]}"', card)
            self.assertIn(f'data-grade="{r["教材起始年级"]}"', card)
        self.assertEqual(self.html.count('<svg '), 1)
        self.assertIn('48,36 180,106 285,54', self.html)
        self.assertNotIn('marker-end', self.html)
        self.assertEqual(self.html.count('<tbody>'), 1)
        self.assertEqual(re.findall(r'<th scope="row">([甲乙丙])</th><td>(\d+) 厘米</td>'
                                    r'<td>[^<]+</td><td>(\d+)</td>', self.html),
                         [('甲', '30', '60'), ('乙', '60', '4'), ('丙', '60', '16')])

    def test_newspaper_supplement_does_not_supply_a_web_page_number(self):
        item = read(HERE / 'compare.json')
        self.assertIs(item['counts_as_textbook_page'], False)
        self.assertIsNone(item['original']['printed'])
        self.assertEqual(item['original']['reference'], self.prior['V065']['reference'])
        self.assertEqual((item['printed'], item['leaf']), (11, 1))
        row, = [r for r in rows(self.files['teacher/分册核查.csv']) if r['组号'] == 'V065']
        self.assertEqual((row['已配题的印刷页'], row['练习包版本']), ('', ''))
        teacher = self.files['teacher/报刊对读.txt'].decode('utf-8-sig')
        self.assertIn(item['reference'], teacher)
        self.assertEqual(len(item['items']), 2)
        for q in item['items']:
            self.assertIn(q['prompt'], teacher)
            self.assertIn(q['feedback'], teacher)
            self.assertNotIn(q['prompt'], self.html)

    def test_rebuild_and_distribution(self):
        self.assertEqual(set(self.files), {'使用说明.txt', 'student/index.html', 'teacher/原页与答案.csv',
                                           'teacher/出处.csv', 'teacher/分册核查.csv', 'teacher/报刊对读.txt'})
        self.assertEqual(self.files['teacher/分册核查.csv'], (HERE / 'review.csv').read_bytes())
        self.assertIn(sha256(self.pack.read_bytes()).hexdigest(), (HERE / 'README.md').read_text())
        subprocess.run([sys.executable, '-B', str(HERE / 'build.py')], cwd=HERE,
                       stdout=subprocess.PIPE, check=True)
