"""Keep textbook-only questions, standards evidence and grade-filtered paths in sync."""
from collections import Counter
import csv
import hashlib
from pathlib import Path
import runpy
import unittest
from zipfile import ZipFile

from check_r689_sessions import V169, current_pages
from export_page_batch import read, reviewed_pairs
from export_core_practice import question_rows

ROOT = Path(__file__).resolve().parents[1]
BATCH = ROOT / 'handoff/R689'
VERIFY = runpy.run_path(str(BATCH / 'verify.py'))
BUNDLE = BATCH / 'Knowhow-R689-handoff.zip'


class ReviewedPractice(unittest.TestCase):
    def test_five_subjects_reproduce_the_teacher_and_student_tables(self):
        pages = read(BATCH / 'pages.json')
        self.assertEqual(len(pages), 104)
        self.assertEqual(len({p['topic'] for p in pages}), 104)
        self.assertEqual(len({p['book'] for p in pages}), 43)
        self.assertEqual(len({p['reference'] for p in pages}), 102)
        self.assertEqual(Counter(p['band'] for p in pages), {'小学': 46, '初中': 9, '高中': 49})
        self.assertEqual(sum(p['new_cross'] for p in pages), 93)
        self.assertEqual(sum(p['new_same'] for p in pages), 26)
        with ZipFile(BUNDLE) as z:
            VERIFY['archive'](z, pages)
            guide = VERIFY['rows'](z, 'teacher/原页与选练')
            sheets = {folder: {r[0]: r for s in {p['subject'] for p in pages}
                               for r in VERIFY['rows'](z, f'{folder}/{s}')}
                      for folder in ('student', 'teacher')}
            current = current_pages(pages)
            for (page, pair, row), actual, old in zip(reviewed_pairs(current), guide, pages, strict=True):
                key = page['topic']
                if key == V169:
                    # The lesson picker uses page 31. The published guide must retain page 30.
                    self.assertEqual(row[8:12], [page['chapter'], 31, page['reference'], page['location']])
                    row[8:12] = [old['chapter'], 30, old['reference'], old['observation']]
                self.assertEqual(list(map(str, row)), actual, key)
                for q in pair:
                    task, answer = question_rows(q, page['topic_grade'], page['title'], '', '')
                    self.assertEqual(list(map(str, task)), sheets['student'][q['id']], key)
                    self.assertEqual(list(map(str, answer)), sheets['teacher'][q['id']], key)

    def test_commentary_and_indirect_sources_stay_identifiable(self):
        pages = read(BATCH / 'pages.json')
        self.assertEqual(sum(bool(p['standard_pages']) for p in pages), 101)
        for p in pages:
            self.assertRegex(p['sha256'], r'^[a-f0-9]{64}$')
            if not p['standard_pages']:
                self.assertEqual(p['standard'], 'senior-technology-engineering-2025-commentary')
                self.assertIn('未核', p['standard_status'])
                continue
            if p['pack'] in ('arts', 'information-technology'):
                self.assertIsNone(p['standard_sha256'])
                self.assertIn('403', p['standard_check'])
                evidence = 'standard_transcription_sha256' if p['pack'] == 'arts' else 'standard_prior_sha256'
                self.assertRegex(p[evidence], r'^[a-f0-9]{64}$')
            else:
                self.assertRegex(p['standard_sha256'], r'^[a-f0-9]{64}$')
            if p['pack'].startswith('information-technology'):
                self.assertTrue(p['standard_reference'].endswith(f"#page={p['standard_pages'][0] + 3}"))
            if p['pack'] in ('arts', 'physical-education'):
                self.assertTrue(p['classroom_observation'].strip())

    def test_shorter_routes_use_the_registered_edges(self):
        changes = read(BATCH / 'routes.json')
        VERIFY['review'](BATCH / 'Knowhow-R689-grade-routes.zip',
                         BATCH / 'Knowhow-R689-grades-1-9.zip',
                         ROOT / 'handoff/R688/Knowhow-R688-grade-routes.zip', changes)
        self.assertEqual(Counter(r['topic'].split('.')[0] for r in changes), {'math': 130, 'english': 1})
        self.assertEqual(sum(r['cross'] for r in changes), 11)
        edges = {}
        for pack in ('math', 'english-primary'):
            for e in read(ROOT / f'content/subjects/{pack}.json')['links']:
                edges[e['prerequisite'], e['unlocks']] = e['reason']
        for r in changes:
            self.assertEqual({r['prerequisite'], r['unlocks']}, {r['topic'], r['peer']})
            self.assertEqual(edges[r['prerequisite'], r['unlocks']], r['reason'])

    def test_unpaginated_math_materials_keep_their_web_exercises(self):
        pack = read(ROOT / 'content/subjects/math.json')
        topics = {t['id']: t for t in pack['topics']}
        questions = {q['id']: q for q in pack['questions']}
        pages = read(BATCH / 'math-web.json')
        self.assertEqual(len({(p['name'], p['volume']) for p in pages}), 11)
        self.assertEqual(len({p['sha256'] for p in pages}), 14)
        for p in pages:
            key = p['topic']
            topic = topics[key]
            self.assertEqual((topic['grade'], topic['title']), (p['grade'], p['title']))
            self.assertTrue(any(
                all(e.get(field) == p[field] for field in ('name', 'volume', 'chapter', 'reference'))
                and e.get('diagnostic_questions') == p['questions'] for e in topic['editions']
            ), key)
            self.assertNotIn('#page=', p['reference'])
            self.assertEqual([(questions[q]['topic'], bool(questions[q].get('transfer')))
                              for q in p['questions']], [(key, False), (key, True)])
            self.assertTrue(p['review'].strip())

    def test_grade_six_review_lists_the_original_activities(self):
        with (BATCH / 'pep-check/checklist.csv').open(encoding='utf-8-sig', newline='') as f:
            items = list(csv.DictReader(f))
        cards = read(ROOT / 'content/practice/english-six-lower-activities.json')
        self.assertEqual([r['知识点编号'] for r in items], [c['topic'] for c in cards])
        self.assertEqual(len(items), 20)
        index = VERIFY['grade_index'](BATCH / 'Knowhow-R689-grade-routes.zip')
        for item in items:
            row = index[item['知识点编号']]
            self.assertEqual(row[:2], ['英语', item['主年级']])
            self.assertEqual(row[3], item['知识点'])
        self.assertTrue(all(r['需核正文'].strip() for r in items))

    def test_grade_download_checksums(self):
        state = read(BATCH / 'state.json')
        for name in ('grades-1-9', 'grade-routes', 'senior-routes'):
            path = BATCH / f'Knowhow-R689-{name}.zip'
            self.assertEqual(hashlib.sha256(path.read_bytes()).hexdigest(), state['sha256'][path.name])
