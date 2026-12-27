"""R745 page evidence, teacher exports and the boundary of the student copy."""
from collections import Counter
import csv
from html import escape
import io
import json
from pathlib import Path
import subprocess
import sys
import unittest

from r761_placements import before_r767
from zipfile import ZipFile

from archive_placements import TIDE_CORRECTIONS, current_tide_entry
from check_r745_sessions import records
from page_reference import has_page


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R745'


def read(path):
    return json.loads(path.read_bytes())


def table(data):
    return list(csv.DictReader(io.StringIO(data.decode('utf-8-sig'), newline='')))


class PageAudit(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.old = {r['id']: r for r in read(HERE.parent / 'R740/remaining.json')}
        cls.pages = read(HERE / 'pages.json')
        cls.remaining = read(HERE / 'remaining.json')
        cls.sample = read(HERE / 'samples.json')
        with ZipFile(HERE / 'Knowhow-R745-handoff.zip') as z:
            cls.files = {n: z.read(n) for n in z.namelist()}

    def test_review_partitions_original_edition_and_volume_keys(self):
        current = self.pages + self.remaining
        self.assertEqual(Counter(r['id'] for r in current), Counter(self.old.keys()))
        self.assertEqual(len(self.remaining), 218)
        self.assertEqual(len({r['topic'] for r in self.remaining}), 200)
        self.assertEqual(len({(r['subject'], r['edition'], r['volume']) for r in self.remaining}), 122)
        for r in current:
            previous = self.old[r['id']]
            for field in ('subject', 'volume', 'topic'):
                self.assertEqual(r[field], previous[field])
            self.assertEqual(r.get('name', r.get('edition')), previous['edition'])
        self.assertEqual({r['id'] for r in self.remaining if r['kind'] == 'unchanged'},
                         {f'V{i}' for i in range(110, 124)})
        for r in self.remaining:
            if r['kind'] == 'unchanged':
                self.assertEqual(self.old[r['id']], {k: r[k] for k in self.old[r['id']]})
            else:
                self.assertTrue(r['sources'] and r['reason'].strip())

    def test_sample_images_and_other_editions_never_fill_a_gap(self):
        targets = {r['id']: r for r in self.remaining if r['subject'] in ('英语', '数学')}
        self.assertEqual(len(targets), 35)
        self.assertEqual(targets['V109']['kind'], 'web')
        self.assertIsNone(targets['V109']['sources'][0]['printed'])
        for n in range(224, 244):
            record = targets[f'V{n}']
            self.assertEqual(record['kind'], 'sample')
            self.assertIn(f'EN6B-{n-223:02}', record['reason'])
            self.assertIn(record['sources'][0], self.sample['sources'])
        self.assertEqual([s['printed'] for s in self.sample['sources'] if s['printed']], list(range(2, 8)))
        self.assertEqual(self.sample['matches'], 17)
        self.assertEqual(self.sample['module_version'], 1779292744)

    def test_sources_distinguish_page_image_and_web_index(self):
        evidence = self.sample['sources'][:]
        for row in self.remaining + self.pages:
            evidence.extend(row['sources'])
            evidence.extend(row.get('standard_sources', []))
        for src in evidence:
            with self.subTest(url=src['url']):
                self.assertTrue(src['url'].startswith('https://') and src['locator'].strip())
                self.assertNotIn('target/', str(src))
                if src['sha256'] is not None:
                    self.assertRegex(src['sha256'], r'^[a-f0-9]{64}$')
                if src['pdf'] is not None and not src.get('archive_member'):
                    self.assertTrue(src['url'].endswith('#page=' + str(src['pdf'])))
        self.assertEqual({r['id'] for r in self.pages if r['standard_kind'] != 'page'}, {'V017'})
        for row in self.pages:
            src = row['sources'][0]
            self.assertEqual((src['url'], src['printed']), (row['reference'], row['printed']))
            self.assertTrue(src['sha256'])
            if row['format'] == 'PDF':
                self.assertEqual(row['leaf'], src['pdf'])
            else:
                self.assertTrue(src['url'].endswith('/image/' + str(row['leaf']) + '.jpg'))
            if row['standard_kind'] == 'page':
                self.assertTrue(row['standard_sources'][0]['sha256'])
            else:
                self.assertEqual(row['standard_kind'], 'transcript')
                self.assertIsNone(row['standard_sources'][0]['sha256'])
                self.assertIn('2022', row['standard_sources'][2]['locator'])

    def test_live_tide_corrections_keep_both_archived_locators_traceable(self):
        old = read(HERE.parent / 'R713/deferred.json')
        data = read(ROOT / 'content/subjects/science.json')
        self.assertEqual(set(TIDE_CORRECTIONS), {'V205', 'V206'})
        for code, change in TIDE_CORRECTIONS.items():
            key = change['topic']
            edition, = [r['edition'] for r in old if r['topic'] == key
                        and r['edition']['name'] == change['name'] and r['edition']['volume'] == change['volume']]
            current = current_tide_entry(key, edition)
            live, = [t for t in data['topics'] if t['id'] == key]
            self.assertEqual(before_r767(code, live).count(current), 1)
            self.assertNotIn(edition, live['editions'])
            self.assertFalse(has_page(current))
            self.assertNotIn('diagnostic_questions', current)
            if code == 'V205':
                self.assertTrue(current['reference'].endswith('/59.jpg'))
                self.assertIn('图 2.28', current['location'])
            else:
                self.assertIn('站号329，B段记录编号3292', current['location'])

    def test_workbook_matches_live_questions_without_student_answers(self):
        rows = table(self.files['teacher/原页与答案.csv'])
        self.assertEqual(len(rows), 18)
        self.assertEqual(Counter(x['题目来源'] for x in rows), {'本次新增': 12, '沿用原题': 6})
        self.assertEqual({k for k in self.files if k.startswith('student/')}, {'student/index.html'})
        html = self.files['student/index.html'].decode('utf-8')
        self.assertEqual(html.count('<fieldset'), 18)
        self.assertNotRegex(html, r'(?i)feedback|data-correct|<script[^>]+src=|答案|解析')
        bank = {}
        for stem in ('information-technology', 'politics', 'arts-senior', 'science', 'biology'):
            wanted = {x['题号'] for x in rows}
            bank.update((q['id'], q) for q in read(ROOT / f'content/subjects/{stem}.json')['questions']
                        if q['id'] in wanted)
        self.assertEqual(len(bank), 18)
        for line in rows:
            q = bank[line['题号']]
            self.assertEqual(q['prompt'], line['题干'])
            self.assertEqual(line['答案'], f"{chr(65 + q['correct'])}. {q['options'][q['correct']]}")
            self.assertEqual(q['feedback'], line['讲解'])
            self.assertIn(escape(q['prompt']), html)
            self.assertNotIn(q['id'], html)
            for field in ('hint', 'feedback'):
                if q.get(field):
                    self.assertNotIn(escape(q[field]), html)
        self.assertEqual(self.files['teacher/分册核查.csv'], (HERE / 'review.csv').read_bytes())
        review = table(self.files['teacher/分册核查.csv'])
        self.assertEqual(len(review), 227)
        self.assertEqual({r['组号'] for r in review if r['已配题的印刷页']},
                         {r['id'] for r in self.pages})

    def test_registered_pairs_and_artifact_reproduction(self):
        records()
        for path in ('science/build.py', 'tides/check_tides.py', 'build.py'):
            subprocess.run([sys.executable, '-B', str(HERE / path)], cwd=ROOT, check=True,
                           stdout=subprocess.PIPE)
