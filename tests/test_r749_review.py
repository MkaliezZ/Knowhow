"""R749 source boundaries, question keys and distributable workbook."""
from collections import Counter
import csv
from html import escape
import io
from pathlib import Path
from runpy import run_path
import unittest
from zipfile import ZipFile

from check_r749_sessions import records


HERE = Path(__file__).resolve().parents[1] / 'handoff/R749'
BUILD = run_path(str(HERE / 'build.py'))
load = BUILD['load']


class R749Review(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.files = BUILD['documents']()
        cls.cases, cls.bank = records()

    def table(self, name):
        raw = self.files[f'teacher/{name}.csv']
        return list(csv.DictReader(io.StringIO(raw.decode('utf-8-sig'), newline='')))

    def test_originals_and_edition_specific_gaps(self):
        before = load('../R748/remaining')
        after = load('remaining')
        self.assertEqual(after, [r for r in before if r['id'] not in ('V064', 'V084', 'V085')])
        self.assertEqual((len(after), len({r['topic'] for r in after})), (201, 184))
        self.assertEqual(len({(r['subject'], r['edition'], r['volume']) for r in after}), 113)
        originals = {r['组号']: r for r in self.table('originals')}
        self.assertEqual(Counter(r['练习包版本'] for r in originals.values()),
                         {'R745': 9, 'R746': 6, 'R748': 8, 'R749': 3, '': 201})
        for p in after:
            r = originals[p['id']]
            self.assertFalse(r['练习包版本'])
            self.assertEqual((r['版本'], r['册次'], r['原登记']), (p['edition'], p['volume'], p['reference']))
        for p in load('alternates'):
            r = originals[p['id']]
            self.assertEqual((r['另册练习包版本'], r['另册版本'], r['另册原页']), ('R749', p['name'], p['reference']))
        self.assertEqual(len(self.table('priority')), 21)
        self.assertTrue(all(not r['已配题的印刷页'] for r in self.table('priority')))

    def test_supplementary_readings_are_not_textbook_pages(self):
        p = {r['id']: r for r in load('pages') + load('alternates')}
        readings = {
            'V064': (27, 28, 34, '4.3', '1周', '岗位和在岗起止记录'),
            'V069': (5, 5, 18, '1.2', '宗旨', '延时'),
            'V084': (None, 3, 34, '1.2', '单独会见', '回避要求'),
            'V085': (None, 2, 34, '1.3', '程序保障', '采信'),
        }
        for code, (folio, leaf, standard, clause, basic, transfer) in readings.items():
            row = p[code]
            src = row['sources'][0]
            self.assertEqual((src['printed'], src['pdf']), (folio, leaf))
            self.assertTrue(src['url'].endswith(f'.pdf#page={leaf}'))
            self.assertEqual(row['standard_sources'][0]['printed'], standard)
            self.assertTrue(row['section'].endswith(clause))
            for qid, key in zip(row['questions'], (basic, transfer), strict=True):
                q = self.bank[qid]
                self.assertIn(key, q['options'][q['correct']])
        self.assertIn('附件10', p['V064']['chapter'])
        self.assertEqual(p['V064']['sources'][0]['sha256'],
                         '5b5aa598589ac27dd6b90f2b4822e5f09fff68ac77b4c2c57a5a14d6b9fb1385')
        self.assertEqual(p['V069']['text_check']['length'], 20413)
        self.assertEqual(p['V084']['text_check'], p['V085']['text_check'])
        self.assertEqual(p['V084']['text_check']['sha256'],
                         'f2f217788fa0d5d54405f701bc718cf3fb328f95b91ef10fb6735980e47150a5')
        for code in ('V084', 'V085'):
            primary, web, other, title = p[code]['sources']
            self.assertEqual(primary['sha256'], title['sha256'])
            self.assertNotEqual(primary['sha256'], other['sha256'])
            self.assertEqual(primary['pdf'], other['pdf'])
            self.assertEqual(web['url'], 'https://www.court.gov.cn/zixun/xiangqing/2241.html')
        for r in self.table('sources'):
            self.assertRegex(r['SHA-256'], '^[0-9a-f]{64}$')
            self.assertFalse(r['平台图号'] and r['PDF页'])

    def test_archive_student_and_answer_keys(self):
        with ZipFile(BUILD['PACK']) as archive:
            self.assertEqual(archive.namelist(), sorted(self.files))
            for filename, data in self.files.items():
                self.assertEqual(archive.read(filename), data)
        self.assertEqual(self.files['review.csv'], (HERE / 'review.csv').read_bytes())
        teacher = self.files['index.html'].decode()
        student = self.files['student/index.html'].decode()
        self.assertEqual([f for f in self.files if f.startswith('student/')], ['student/index.html'])
        self.assertEqual((student.count('<article '), student.count('<fieldset')), (12, 24))
        self.assertNotRegex(student, '答案|https?://|class="answer"|data-correct')
        self.assertEqual(teacher.count('class="answer"'), 24)
        self.assertIn('思想政治 · 专题阅读', teacher)
        answers = {r['题号']: r for r in self.table('answers')}
        self.assertEqual(answers.keys(), self.bank.keys())
        for key, q in self.bank.items():
            self.assertIn(escape(q['prompt']), student)
            self.assertIn(escape(q['feedback']), teacher)
            self.assertNotIn(escape(q['feedback']), student)
            self.assertNotIn(key, student)
            self.assertEqual(answers[key]['答案'], 'ABCD'[q['correct']] + '. ' + q['options'][q['correct']])
        for p, grade, _ in self.cases:
            for qid in p['questions']:
                self.assertEqual(int(answers[qid]['建议复习年级']), max(grade, p['topic_grade']))

    def test_teacher_discussions_stay_in_the_teacher_pack(self):
        cases = load('tides') + load('biology') + load('chemistry')
        teacher = self.files['reading.html'].decode()
        student = self.files['student/index.html'].decode()
        self.assertEqual(teacher.count('<article '), 4)
        self.assertEqual(teacher.count('<b>教师参考'), 8)
        ledger = self.table('comparisons')
        self.assertEqual({r['组号'] for r in ledger}, {'V033', 'V135', 'V146', 'V206'})
        for p in cases:
            self.assertIn(f'href="#{p["id"]}"', teacher)
            for q in p['items']:
                for text in (q['prompt'], q['answer']):
                    self.assertIn(escape(text), teacher)
                    self.assertNotIn(escape(text), student)
            self.assertEqual([r['原件'] for r in ledger if r['组号'] == p['id']],
                             [s['url'] for s in p['sources'] + p.get('monthly_sources', [])])

    def test_elective_catalogue_and_covers_do_not_supply_lesson_pages(self):
        data = load('information-technology')
        archive = {r['id']: r for r in load('remaining')}
        path = HERE.parents[1] / 'content/standards/information-technology-senior.json'
        clauses = BUILD['read'](path)['moe-senior-information-technology-2025']
        self.assertEqual([p['id'] for p in data['items']], [f'V{i:03d}' for i in range(20, 30)])
        self.assertEqual(len(data['covers']), 2)
        catalog = data['smartedu']
        self.assertEqual(catalog['version'], load('priority')['catalog']['module_version'])
        self.assertEqual(sum(s.get('records', 0) for s in catalog['sources']), 3563)
        self.assertEqual(len(catalog['books']), 8)
        self.assertTrue(all('必修' in r['title'] for r in catalog['books']))
        for r in data['items']:
            old = archive[r['id']]
            self.assertFalse(r['counts_as_original_page'])
            self.assertIsNone(r['printed'])
            self.assertIsNone(r['pdf'])
            prior = r['catalog_R745']
            self.assertEqual(prior, old['sources'][0])
            current, = [c for c in data['catalog_R749'] if r['id'] in c['projects']]
            self.assertFalse(current['counts_as_original_page'])
            self.assertEqual(current['url'], prior['url'])
            self.assertEqual(current['sha256_R745'], prior['sha256'])
            self.assertEqual(current['same_bytes_as_R745'], current['sha256'] == prior['sha256'])
            self.assertIn(current['isbn'], prior['locator'])
            self.assertEqual(r['volume'], old['volume'])
            self.assertIn(f"选修{r['cover']}", r['volume'])
            self.assertTrue(any(r['section_registered'] == c['section'] and old['topic'] in c['topics']
                                for c in clauses))

    def test_related_pairs_are_review_only(self):
        routes = self.table('routes')
        self.assertEqual(Counter(r['关联'] for r in routes), {'同科': 10, '跨科': 6})
        self.assertEqual(Counter(r['方向'] for r in routes), {'先学': 13, '后续': 3})
        self.assertFalse({r['学科'] for r in routes} & {'数学', '英语'})
        self.assertFalse({r['组号'] for r in routes} & {'V194', 'V195'})
        keys = {r[k] for k in ('基础题号', '迁移题号') for r in routes}
        self.assertEqual(len(keys), 32)
        self.assertTrue(keys.isdisjoint(self.bank))
        self.assertEqual([r['组号'] for r in self.table('reading')], ['V053', 'V055'])


if __name__ == '__main__':
    unittest.main()
