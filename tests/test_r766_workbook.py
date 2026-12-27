"""Offline R766 workbook, five-subject register and optional source-file audit."""
import csv
import hashlib
import io
import json
import os
import re
import unittest
from html import escape
from pathlib import Path
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R766'
SUBJECTS = {'体育与健康': 'physical-education', '思想政治': 'politics', '生物': 'biology'}
# Book grade, topic grade, printed page, image or PDF leaf, standard page and PDF leaf.
PAGES = {'V008': (6, 6, 30, 35, 81, 84), 'V093': (10, 12, 46, 51, 33, 36),
         'V096': (10, 12, 8, 13, 34, 37), 'V134': (11, 11, 4, 4, 75, 78)}


def read(path):
    return json.loads(path.read_bytes())


def rows(raw):
    return list(csv.DictReader(io.StringIO(raw.decode('utf-8-sig'), newline='')))


def articles(page, codes):
    cards = re.findall(r'<article id="(V\d+)"(.*?)</article>', page, re.S)
    if [key for key, _ in cards] != list(codes):
        raise AssertionError('Missing, duplicate or reordered article')
    return dict(cards)


class Workbook(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(HERE / 'Knowhow-R766-handoff.zip') as archive:
            cls.names = archive.namelist()
            cls.files = {name: archive.read(name) for name in cls.names}
        cls.pages = read(HERE / 'pages.json')
        cls.alternate, = read(HERE / 'alternates.json')
        cls.groups = cls.pages + [cls.alternate]
        cls.pending = read(HERE / 'remaining.json')

    def test_package_and_original_register(self):
        copies = ['review.csv', 'remaining.csv', 'sources.csv', 'teacher/pages.json',
                  'teacher/alternates.json', 'teacher/remaining.json']
        self.assertCountEqual(self.names, copies + ['index.html', 'student/index.html',
                                                   'teacher/answers.csv', 'sources.html'])
        for name in copies:
            self.assertEqual(self.files[name], (HERE / Path(name).name).read_bytes(), name)
        old = read(HERE.parent / 'R764/remaining.json')
        self.assertEqual([p['id'] for p in self.groups], list(PAGES))
        self.assertEqual(self.alternate['also'], ['V143'])
        self.assertEqual(self.pending, [r for r in old if r['id'] not in {'V008', 'V093', 'V096'}])
        self.assertEqual(len(self.pending), 167)
        cols = 'id subject edition volume topic status reason reference'.split()
        self.assertEqual([list(r.values()) for r in rows(self.files['remaining.csv'])],
                         [[r[key] for key in cols] for r in self.pending])
        original = {r['id']: r for r in old}
        for p in self.groups:
            for code in [p['id'], *p.get('also', [])]:
                r = original[code]
                self.assertEqual((p['subject'], p['topic']), (r['subject'], r['topic']))
                self.assertEqual((p['name'], p['volume']) == (r['edition'], r['volume']),
                                 code not in {'V134', 'V143'})

    def test_source_index(self):
        old = rows((HERE.parent / 'R765/sources.csv').read_bytes())
        new = rows(self.files['sources.csv'])
        self.assertEqual(len(new), 92)
        cards = articles(self.files['sources.html'].decode(), (r['登记号'] for r in old))
        self.assertEqual(len(cards), 92)
        p = self.alternate
        for before, after in zip(old, new, strict=True):
            key = before['登记号']
            self.assertEqual(list(before), list(after))
            if key in ('V134', 'V143'):
                self.assertEqual(list(before.values())[7:], [''] * 7)
                before.update(zip(list(before)[7:], ['R766', p['name'], p['volume'],
                              '印刷第4页', p['reference'], *p['questions']], strict=True))
                peer = 'V143' if key == 'V134' else 'V134'
                self.assertIn(f'href="#{peer}"', cards[key])
            self.assertEqual(before, after, key)
            self.assertTrue(all(after.values()), key)
            for column in ('原登记链接', '另册链接'):
                self.assertIn(f'href="{escape(after[column])}"', cards[key], key)
            for column in ('基础题号', '迁移题号'):
                self.assertIn(f'<code>{escape(after[column])}</code>', cards[key], key)
        pairs = {(r['基础题号'], r['迁移题号']) for r in new}
        self.assertEqual((len(pairs), len({q for pair in pairs for q in pair})), (88, 176))

    def test_questions_from_bank_to_both_editions(self):
        teacher, pupil = (self.files[name].decode() for name in ('index.html', 'student/index.html'))
        for doc in (teacher, pupil):
            self.assertIn('<h1>材料能证明什么</h1>', doc)
        for link in ('student/index.html', 'teacher/answers.csv', 'review.csv', 'remaining.csv', 'sources.html'):
            self.assertIn(f'href="{link}"', teacher)
        self.assertNotRegex(pupil, r'答案[ ：][A-H]|teacher/|<script src| checked\b|data-(answer|correct)|href="https?://')
        tutors, pupils = articles(teacher, PAGES), articles(pupil, PAGES)
        answers = rows(self.files['teacher/answers.csv'])
        review = rows(self.files['review.csv'])
        self.assertEqual([a['题号'] for a in answers], [q for p in self.groups for q in p['questions']])
        self.assertEqual([r['组号'] for r in review], list(PAGES))
        bank, topics, standards = {}, {}, {}
        for stem in SUBJECTS.values():
            data = read(ROOT / f'content/subjects/{stem}.json')
            topics.update((t['id'], t) for t in data['topics'])
            bank.update((q['id'], q) for q in data['questions'] if '.r766-' in q['id'])
            standards.update(read(ROOT / f'content/standards/{stem}.json'))
        self.assertCountEqual(bank, [a['题号'] for a in answers])
        for i, (p, r) in enumerate(zip(self.groups, review, strict=True)):
            code = p['id']
            grade, main, printed, leaf, rule_page, rule_pdf = PAGES[code]
            source, = p['sources']
            rule, = p['standard_sources']
            topic = topics[p['topic']]
            edition = topic['editions'][p['index']]
            self.assertEqual((topic['grade'], p['topic_grade'], p['grade'], p['end_grade']),
                             (main, main, grade, grade))
            self.assertEqual(edition.get('grade_range', [edition.get('grade')] * 2), [grade] * 2)
            for field in ('name', 'volume', 'reference', 'reader', 'location', 'unit', 'chapter'):
                self.assertEqual(edition[field], p[field])
            self.assertEqual(edition['diagnostic_questions'], p['questions'])
            self.assertEqual(p['questions'], [f"{p['topic']}.r766-p{printed}-{suffix}"
                                               for suffix in ('basic', 'transfer')])
            self.assertEqual((p['printed'], p['leaf'], source['printed'], source.get('image') or source['pdf']),
                             (printed, leaf, printed, leaf))
            self.assertEqual(source['url'], p['reference'])
            self.assertEqual((rule['printed'], rule['pdf']), (rule_page, rule_pdf))
            clause, = [s for s in standards[p['standard']] if s['section'] == p['section']]
            self.assertEqual((clause['reference'], clause['printed_pages']), (rule['url'], [rule_page]))
            self.assertIn(p['topic'], clause['topics'])
            self.assertTrue(set(p['questions']) <= set(clause['questions']))
            self.assertEqual(list(r.values()), list(map(str, [
                code, p['subject'], '期刊对读' if code == 'V134' else '同册选练', p['name'], p['volume'],
                grade, main, max(main, grade), printed, source['pdf'] or '', source.get('image', ''),
                p['chapter'], p['title'], p['topic'], source['locator'], p['reason'], p['reference'],
                p['reader'], source['sha256'], p['section'], rule_page, rule_pdf, rule['url'],
                rule['sha256'], *p['questions']])))
            for url in (p['reference'], rule['url']):
                self.assertIn(f'href="{escape(url)}"', tutors[code])
            self.assertIn(f'data-grade="{grade}"', pupils[code])
            self.assertIn(f'data-review="{max(main, grade)}"', pupils[code])
            fields = re.findall(r'<fieldset>(.*?)</fieldset>', pupils[code], re.S)
            for j, (qid, field) in enumerate(zip(p['questions'], fields, strict=True)):
                q, a = bank[qid], answers[2 * i + j]
                self.assertEqual((q['topic'], q['transfer'], q['type'], q['textbook_only']),
                                 (p['topic'], bool(j), 'choice', True))
                self.assertFalse(q.get('preview'))
                options = [f'{chr(65 + k)}. {s}' for k, s in enumerate(q['options'])]
                self.assertEqual([a[k] for k in ('组号', '题干', '选项', '答案', '讲解')],
                                 [code, q['prompt'], '  '.join(options), options[q['correct']], q['feedback']])
                self.assertIn(f"答案 {chr(65 + q['correct'])}</b>　{escape(q['feedback'])}", tutors[code])
                self.assertIn(escape(q['prompt']), field)
                self.assertEqual(re.findall(r'type="radio" name="([^"]+)" value="([A-Z])"', field),
                                 [(f'{code}-{j}', s[0]) for s in options])
                self.assertEqual(re.findall(r'</span><span>(.*?)</span></label>', field),
                                 [escape(s) for s in q['options']])
                for text in (qid, q['hint'], q['feedback']):
                    self.assertNotIn(escape(text), pupil)

    def test_pe_and_biology_sources(self):
        pe, bio = self.pages[0], self.alternate
        self.assertEqual(pe['format'], 'JPEG')
        self.assertEqual([s['image'] for s in pe['cover_sources']], [1, 5, 3])
        self.assertIn('978-7-5720-3003-1', pe['cover_sources'][2]['locator'])
        self.assertTrue(pe['reference'].endswith('/image/35.jpg'))
        self.assertEqual(pe['sources'][0]['sha256'],
                         '6b9c76054148f4d05854d1872558c28c42de70bbe7310410c93ab408b7c74622')
        paper, = bio['sources']
        front, = bio['cover_sources']
        self.assertEqual(paper['url'], 'https://journals.plos.org/plosbiology/article/file?'
                         'id=10.1371/journal.pbio.2001438&type=printable#page=4')
        self.assertEqual(paper['mirror'].replace('%2F', '/'), paper['url'])
        self.assertEqual((front['url'], front['sha256']), (paper['url'][:-1] + '1', paper['sha256']))
        self.assertEqual(paper['sha256'], '237f0b42b08d4d5629986d59ba5a782fe767833b8ac663e85e4961d2694583ac')

    @unittest.skipUnless(os.environ.get('R766_EVIDENCE'), 'Set R766_EVIDENCE for original files')
    def test_local_evidence(self):
        root = Path(os.environ['R766_EVIDENCE'])
        pe, bio = self.pages[0], self.alternate
        files = {f"arts/{s['image']}.jpg": s for s in pe['cover_sources'] + pe['sources']}
        files.update({'arts/pe.pdf': pe['standard_sources'][0], 'main/paper.pdf': bio['sources'][0],
                      'main/copy.pdf': bio['cover_sources'][0], 'main/std.pdf': bio['standard_sources'][0]})
        for name, source in files.items():
            self.assertEqual(hashlib.sha256((root / name).read_bytes()).hexdigest(), source['sha256'], name)


if __name__ == '__main__':
    unittest.main()
