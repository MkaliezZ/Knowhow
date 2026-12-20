import csv
import io
import json
from pathlib import Path
import unittest
from urllib.parse import parse_qs, urlsplit
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]


def read(path):
    return json.loads((ROOT / path).read_bytes())


class SeniorPhysicsChemistry(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.pages = read('handoff/R685/pages.json')
        cls.review = read('handoff/R684/review.json')
        subjects = ('physics', 'chemistry')
        packs = [read(f'content/subjects/{name}.json') for name in ('math', 'chemistry', 'physics', 'chinese')]
        cls.topics = {a['id']: a for pack in packs for a in pack['topics']}
        cls.questions = {q['id']: q for pack in packs for q in pack['questions']}
        cls.links = [link for pack in packs for link in pack['links']]
        cls.standards = {k: v for name in subjects
                         for k, v in read(f'content/standards/{name}.json').items()}

    def test_previous_catalog(self):
        with ZipFile(ROOT / 'handoff/R683/Knowhow-R683-handoff.zip') as z:
            with z.open('review/smartedu.csv') as f:
                rows = list(csv.reader(io.TextIOWrapper(f, encoding='utf-8-sig')))
        pending = {r[0]: r for r in rows if r[1] in ('物理', '化学') and r[4] == '高中年级' and r[7] == '0'}
        self.assertEqual({p['book'] for p in self.pages}, pending.keys())
        self.assertEqual(len(self.pages), 32)
        before = {p['book']: p for p in self.review if p['subject'] in ('物理', '化学')}
        self.assertEqual(before.keys(), pending.keys())
        for p in self.pages:
            row = pending[p['book']]
            for k, v in before[p['book']].items():
                if 'toc' in p and k in {'printed', 'slide', 'sha256', 'reference', 'observation'}:
                    continue
                if k != 'grade':
                    self.assertEqual(p[k], v)
                else:
                    self.assertIsNone(v)
            self.assertEqual([p['subject'], p['stage'], p['edition']], row[1:4])

    def test_edition_question_and_standard(self):
        from collections import Counter
        self.assertEqual(Counter((p['subject'], p['grade']) for p in self.pages),
                         {('物理', 10): 6, ('物理', 11): 7, ('物理', 12): 10,
                          ('化学', 10): 5, ('化学', 11): 2, ('化学', 12): 2})
        for p in self.pages:
            with self.subTest(book=p['book']):
                topic = self.topics[p['topic']]
                self.assertEqual(topic['grade'], p['grade'])
                self.assertEqual(p['catalog_grade'], '高中年级')
                self.assertEqual(topic['source'], p['standard'])
                self.assertEqual(topic['subject'], p['subject'])
                entry, = [v for v in topic['editions'] if v['reference'] == p['reference']]
                band = '高中'
                self.assertEqual((topic['band'], entry['band']), (band, band))
                for k in ('grade', 'volume', 'name'):
                    self.assertEqual(entry[k], p[k])
                self.assertEqual(parse_qs(urlsplit(entry['reader']).query)['contentId'], [p['book']])
                self.assertTrue(entry['location'].startswith(
                    f"印刷第 {p['printed']} 页（国家平台第 {p['slide']} 图，本册原图）"))
                self.assertEqual(entry['diagnostic_questions'], p['questions'])
                pair = [self.questions[k] for k in p['questions']]
                self.assertEqual([(q['topic'], q.get('transfer', False)) for q in pair],
                                 [(topic['id'], False), (topic['id'], True)])
                row, = [r for r in self.standards[p['standard']] if r['section'] == p['section']]
                self.assertIn(p['topic'], row['topics'])
                self.assertTrue(set(p['questions']) <= set(row['questions']))
                self.assertIn(p['observation'], row['outcome'])
                import re
                pages = [int(n) for n in re.findall(r'\d+', row['section'].split('（')[-1])]
                self.assertEqual(pages, p['standard_pages'])
                if p['subject'] == '化学':
                    self.assertTrue(p['standard_reference'].endswith(f'#page={pages[0]+3}'))
                else:
                    self.assertEqual(p['standard_reference'], 'https://www.enjoyphysics.cn/Article3616')
                if 'toc' in p:
                    self.assertIn('目录', entry['location'])

    def test_new_questions_and_links(self):
        self.assertEqual(len({k for p in self.pages for k in p['questions']}), 64)
        new = {k for p in self.pages if p['new'] for k in p['questions']}
        self.assertEqual(len(new), 64)
        self.assertEqual(new, {k for k in self.questions if '.r685.' in k})
        from collections import defaultdict
        links = defaultdict(set)
        for edge in self.links:
            if edge['strength'] == 'helpful' and edge['reason'].strip():
                links[edge['unlocks']].add(edge['prerequisite'])
        modes = defaultdict(set)
        for q in self.questions.values():
            if not q.get('preview') and not q.get('textbook_only'):
                modes[q['topic']].add(q.get('transfer', False))
        for p in self.pages:
            for kind in ('same', 'cross'):
                key = p[kind]
                peer = self.topics[key]
                self.assertNotEqual(key, p['topic'])
                self.assertIn(key, links[p['topic']])
                self.assertEqual(peer['subject'] == p['subject'], kind == 'same')
                self.assertLessEqual(peer['grade'], p['grade'])
                self.assertEqual(modes[key], {False, True})

    def test_options_are_distinct(self):
        import unicodedata
        for p in self.pages:
            for key in p['questions']:
                q = self.questions[key]
                self.assertFalse(q.get('textbook_only'))
                if q['type'] == 'choice':
                    options = [''.join(unicodedata.normalize('NFKC', x).lower().split()).replace('−', '-')
                               for x in q['options']]
                    self.assertNotIn('', options)
                    self.assertEqual(len(options), len(set(options)), key)
                    self.assertIn(q['correct'], range(len(options)))


    def test_unit_page_from_contents(self):
        entry, = [p for p in self.pages if 'toc' in p]
        self.assertEqual((entry['edition'], entry['subject'], entry['volume']),
                         ('苏教版', '化学', '选择性必修3 有机化学基础'))
        self.assertEqual((entry['toc_slide'], entry['slide'], entry['printed']), (6, 9, 2))
        self.assertTrue(entry['toc'].endswith('/6.jpg'))
        toc, page = urlsplit(entry['toc']), urlsplit(entry['reference'])
        for image in (toc, page):
            self.assertEqual(image.scheme, 'https')
            self.assertRegex(image.hostname, r'^r[1-3]-ndr\.ykt\.cbern\.com\.cn$')
            self.assertIn(entry['book'], image.path)
        self.assertEqual(toc.path, page.path.removesuffix('9.jpg') + '6.jpg')
        self.assertRegex(entry['toc_sha256'], r'^[0-9a-f]{64}$')

    def test_signed_axes_and_answers(self):
        for mode, end, delta, force, impulse in [('basic', 6, 8, -2, 4), ('transfer', -4, -18, -3, -2)]:
            v = self.questions[f'physics.cart-velocity-plot.r685.{mode}']
            marks = v['figure']['marks']
            origin = marks[1]['from'][1]
            self.assertEqual([m['at'] for m in marks if m['type'] == 'dot'],
                             [[60, origin - 2*16], [240, origin - end*16]])
            f = self.questions[f'physics.force-signed-strip.r685.{mode}']
            marks = f['figure']['marks']
            origin = marks[1]['from'][1]
            self.assertEqual(marks[-2]['from'], [120, origin - force*16])
            self.assertEqual(marks[-2]['to'], [240, origin - force*16])
            for q, value in [(v, delta), (f, impulse)]:
                self.assertEqual(int(q['options'][q['correct']].split()[0].replace('−', '-')), value)

    def test_handoff(self):
        import runpy
        bundle = ROOT / 'handoff/R685'
        verify = runpy.run_path(str(bundle / 'verify.py'))['verify']
        verify(bundle / 'Knowhow-R685-handoff.zip')

    def test_updated_senior_routes(self):
        import hashlib
        def index(rev):
            path = ROOT / f'handoff/{rev}/Knowhow-{rev}-grade-routes.zip'
            state = read(f'handoff/{rev}/state.json')
            self.assertEqual(hashlib.sha256(path.read_bytes()).hexdigest(), state['sha256'][path.name])
            with ZipFile(path) as z:
                rows = list(csv.reader(z.read('grade-routes.csv').decode('utf-8-sig').splitlines()))
            return {row[2]: row for row in rows[1:]}

        old, new = index('R683'), index('R685')
        self.assertEqual(len(new), 3066)
        self.assertEqual(old.keys(), new.keys())
        changed = [key for key in new if new[key] != old[key]]
        self.assertEqual(len(changed), 4)
        for key in changed:
            row = new[key]
            self.assertEqual(row[:9] + row[11:], old[key][:9] + old[key][11:])
            target = row[9].split(' → ')[-1]
            self.assertIn(target, {p['topic'] for p in self.pages})
            self.assertEqual(self.topics[target]['subject'], row[10])
            self.assertLessEqual(self.topics[target]['grade'], int(row[1]))


class GradePractice(unittest.TestCase):
    def test_all_guides_match_grades_one_to_nine(self):
        import hashlib
        import runpy

        bundle = ROOT / 'handoff/R685'
        archive = bundle / 'Knowhow-R685-grades-1-9.zip'
        state = read('handoff/R685/state.json')
        self.assertEqual(hashlib.sha256(archive.read_bytes()).hexdigest(), state['sha256'][archive.name])
        verify = runpy.run_path(str(bundle / 'verify.py'))['verify_grades']
        verify(archive)
        with ZipFile(ROOT / 'handoff/R680/Knowhow-R680-grade-routes.zip') as z:
            pending = {r[2]: r for r in list(csv.reader(z.read('grade-routes.csv').decode('utf-8-sig').splitlines()))[1:]}
        self.assertEqual(len(pending), state['grade_1_9_topics'])
        with ZipFile(archive) as z:
            for name in z.namelist():
                if name.endswith('/选练.csv'):
                    with io.TextIOWrapper(z.open(name), encoding='utf-8-sig', newline='') as stream:
                        for row in list(csv.reader(stream))[1:]:
                            self.assertEqual(row[:13], pending.pop(row[2]))
        self.assertFalse(pending)

    def test_offline_recording_and_link_check(self):
        import export_grade_practice as grades
        from unittest.mock import patch

        name = 'practice.wav'
        with patch.object(Path, 'read_bytes', return_value=b'RIFF-example'):
            with ZipFile(io.BytesIO(), 'w') as z:
                path = grades.recording(z, 'student/', name, 1, None, {})
                self.assertEqual(z.read('student/' + path), b'RIFF-example')
                with self.assertRaisesRegex(ValueError, 'Audio differs'):
                    grades.recording(z, 'student/', name, 1, 'a'*40, {name: 'b'*40})
                with self.assertRaises(ValueError):
                    grades.recording(z, 'student/', '../invalid.wav', 1, None, {})
