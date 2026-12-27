"""Check Mobile CSP anchors and the five separate books used for practice.

Optionally set R759_MOBILE_EVIDENCE to a local checkout of the fixed MobileCSP
revision or the review folder to replay the RST excerpts, contents and figures.
"""
from hashlib import sha256
import json
import os
from pathlib import Path
import unittest

from page_reference import has_page
from r761_placements import before_r788


ROOT = Path(__file__).resolve().parents[1]
LOCAL = os.environ.get('R759_MOBILE_EVIDENCE')
COMMIT = 'a2a17347b9619df8728594b17bb83af2a78a7d1e'
RAW = f'https://raw.githubusercontent.com/MobileCSP/MobileCSP/{COMMIT}/'
VIEW = f'https://github.com/MobileCSP/MobileCSP/blob/{COMMIT}/'
SITE = 'https://runestone.academy/ns/books/published/mobilecsp/'
STANDARD = 'moe-senior-information-technology-2025'
# Original entry, other book grade, printed page, PDF leaf or image number, clause.
BOOKS = {
    'V012': (0, 12, 9, 10, '2.6'), 'V013': (0, 12, 17, 18, '2.7'),
    'V014': (2, 11, 119, 126, '2.7'), 'V015': (2, 11, 69, 76, '2.6'),
    'V016': (0, 12, 8, 8, '2.3'),
}
ACTIVITY = 'learning-activities'
# Section, DOM fragment, inclusive RST line range, content markers.
SEGMENTS = {
    'V012': [('3.9.2', ACTIVITY, 124, 129, ('AfterPicking', 'destinationsLatLong', 'saveToDB'))],
    'V013': [('7.6.2', ACTIVITY, 92, 94, ('asynchronous', 'operation is complete')),
             ('7.6.2', ACTIVITY, 142, 145, ('Teacher Version', 'DataChanged')),
             ('7.6.4', 'mcsp-7-6-3', 227, 242, ('mcsp-7-6-3', 'GotValue'))],
    'V014': [('7.5.2', ACTIVITY, 119, 126, ('Map.FeatureClick', 'Web1.GotText', 'lookupinpairs.png')),
             ('7.5.2', ACTIVITY, 102, 102, ('Error Checking', 'empty text'))],
    'V015': [('3.9.1', 'introduction-and-goals', 49, 51, ('re-loaded',)),
             ('3.9.2', ACTIVITY, 101, 103, ('persist', 'exited')),
             ('3.9.4', 'mcsp-3-9-5', 264, 305, ('mcsp-3-9-5', 'Trinity College', 'StoreBowdoin.png'))],
    'V016': [('1.4.2', ACTIVITY, 92, 100, ('Emulator', 'Connect')),
             ('1.4.2', ACTIVITY, 102, 104, ('Troubleshooting', 'applause', 'logo'))],
}
FIGURES = {
    'V014': ('lookupinpairs.png', '91f4a2d17a2c54319394bbbf44a5226af49f15343b66599fb943e89267728233'),
    'V015': ('StoreBowdoin.png', 'fb3e8412a9ed645e5720de2fc9f781fbe6a6e928d757a74f8bec902c9d58d0bf'),
}


def read(path):
    return json.loads((ROOT / path).read_bytes())


def local_file(path, fallback):
    file = Path(LOCAL) / path
    return (file if file.is_file() else Path(LOCAL) / fallback).read_bytes()


class MobileR759(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.report = read('handoff/R759/mobile.json')
        cls.current = {r['id']: r for r in read('handoff/R767/mobile.json')['checks']}
        cls.previous = read('handoff/R752/mobile.json')
        cls.gaps = {r['id']: r for r in read('handoff/R754/remaining.json')}
        cls.alternates = {r['id']: r for r in read('handoff/R757/alternates.json')}
        data = read('content/subjects/information-technology-senior.json')
        cls.topics = {t['id']: t for t in data['topics']}
        cls.questions = {q['id']: q for q in data['questions']}
        cls.clauses = read('content/standards/information-technology-senior.json')[STANDARD]

    def test_same_web_revision_and_separate_reader_links(self):
        self.assertEqual(self.report['index'], SITE + 'index.html')
        self.assertEqual(self.report['commit'], COMMIT)
        self.assertEqual(self.report['standard'], STANDARD)
        self.assertCountEqual([r['id'] for r in self.report['checks']], BOOKS)
        for key in ('commit', 'entries', 'pdfs'):
            self.assertEqual(self.report[key], self.previous[key])
        sources = {s['url']: s['sha256'] for s in self.report['sources']}
        for name in ('tree', 'releases'):
            self.assertEqual(sources[self.previous[name + '_url']], self.previous[name + '_sha256'])
        self.assertEqual(len(self.report['pdfs']), 2)
        self.assertTrue(all('reference' in p.lower() for p in self.report['pdfs']))
        urls = set()
        for r in self.report['checks']:
            code, web = r['id'], r['original']
            with self.subTest(code=code):
                old, topic = self.gaps[code], self.topics[r['topic']]
                book = before_r788(topic)[BOOKS[code][0]]
                self.assertIs(r['counts_as_original_page'], False)
                self.assertEqual((web['printed'], web['pdf'], web['html_sha256']), (None, None, None))
                self.assertEqual((old['kind'], old['topic'], book['name'], book['volume']),
                                 ('web', r['topic'], old['edition'], old['volume']))
                self.assertEqual((topic['grade'], r['grade'], book['grade']), (12, 12, 12))
                self.assertFalse(has_page(book))
                self.assertTrue(book['chapter'].startswith(web['chapter']))
                self.assertEqual((web['url'], book['reference']), (old['reference'],) * 2)
                self.assertEqual((web['reader'], book['reader']), (old['reference'] + '#' + ACTIVITY,) * 2)
                self.assertIn(web['reader'], [a['url'] for a in web['anchors']])
                pair = [r['topic'] + s for s in ('.q1', '.q2')]
                # R767 attached existing questions to these two web records only.
                # The R759 archive must still have empty lists for both.
                self.assertEqual(web['questions'], [] if code in ('V014', 'V015') else pair)
                current = self.current[code]
                self.assertEqual((current['topic'], current['original']['url']), (r['topic'], web['url']))
                self.assertEqual(current['questions'], pair)
                self.assertEqual(book['diagnostic_questions'], current['questions'])
                urls.add(web['url'])
        self.assertEqual(len(urls), 4)

    def test_excerpts_and_illustrations(self):
        for row in self.report['checks']:
            code, web = row['id'], row['original']
            with self.subTest(code=code):
                old, = [p for p in self.previous['rows'] if p['id'] == code]
                src, = old['sources']
                path = '_sources/' + web['url'].removeprefix(SITE).removesuffix('.html') + '.rst'
                self.assertEqual((web['url'], web['source_url'], web['sha256']),
                                 (old['reference'], src['url'], src['sha256']))
                self.assertEqual(web['source_url'], RAW + path)
                toc = web['contents']
                self.assertEqual(toc['path'], path.rsplit('/', 1)[0] + '/toctree.rst')
                self.assertIn(toc['url'], (RAW + toc['path'], VIEW + toc['path']))
                if LOCAL:
                    body = local_file(path, ('V012' if code == 'V015' else code) + '.rst')
                    self.assertEqual(sha256(body).hexdigest(), web['sha256'])
                    contents = local_file(toc['path'], path.split('/')[1].split('-')[0] + '.rst')
                    self.assertEqual(sha256(contents).hexdigest(), toc['sha256'])
                    line = contents.splitlines().index(b'\t' + Path(path).name.encode()) + 1
                    self.assertIn(f'第{line}行', toc['locator'])
                self.assertIs('figure' in web, code in FIGURES)
                if code in FIGURES:
                    filename, digest = FIGURES[code]
                    image = web['figure']
                    self.assertEqual((image['path'], image['sha256']), ('_static/assets/img/' + filename, digest))
                    self.assertIn(image['url'], (RAW + image['path'], VIEW + image['path']))
                    if LOCAL:
                        self.assertEqual(sha256(local_file(image['path'], filename)).hexdigest(), digest)
                for a, (number, anchor, lo, hi, marks) in zip(web['anchors'], SEGMENTS[code], strict=True):
                    self.assertTrue(web['chapter'].startswith(number.rsplit('.', 1)[0] + '.'))
                    self.assertEqual((a['section'], a['url'], a['lines']), (number, web['url'] + '#' + anchor, [lo, hi]))
                    span = f'L{lo}-L{hi}' if lo != hi else f'L{lo}'
                    self.assertEqual(a['source_link'], f'{VIEW}{path}?plain=1#{span}')
                    self.assertRegex(a['sha256'], r'^[a-f0-9]{64}$')
                    if LOCAL:
                        excerpt = b''.join(body.splitlines(keepends=True)[lo-1:hi])
                        self.assertEqual(sha256(excerpt).hexdigest(), a['sha256'])
                        for word in marks:
                            self.assertIn(word.encode(), excerpt)

    def test_existing_pairs_and_standards(self):
        for row in self.report['checks']:
            code, other = row['id'], row['existing_alternate']
            with self.subTest(code=code):
                _, grade, page, leaf, number = BOOKS[code]
                old = self.alternates[code]
                topic = self.topics[row['topic']]
                book = topic['editions'][old['index']]
                self.assertEqual((old['topic'], old['new'], other['release']), (topic['id'], False, 'R757'))
                self.assertEqual(other['title'], book['name'] + ' · ' + book['volume'])
                self.assertEqual((other['grade'], book['grade'], other['printed']), (grade, grade, page))
                self.assertEqual(other.get('image', other['pdf']), leaf)
                self.assertTrue(has_page(book))
                self.assertEqual(other['url'], book['reference'])
                source, = old['sources']
                self.assertEqual({k: other[k] for k in source}, source)
                self.assertEqual(other['scope'], old['reason'])
                self.assertEqual((other['questions'], book['diagnostic_questions']), (old['questions'],) * 2)
                self.assertEqual(len(other['questions']), 2)
                self.assertEqual((row['standard'], row['section']), (STANDARD, old['section']))
                self.assertIn(f'选修模块 2 移动应用设计 · 内容要求 {number} ·', row['section'])
                clause, = [c for c in self.clauses if c['section'] == row['section']]
                self.assertIn(topic['id'], clause['topics'])
                self.assertEqual(clause['printed_pages'], [34, 35] if code == 'V016' else [35])
                self.assertEqual(clause['reference'], old['standard_sources'][0]['url'])
                for source, only in ((row['original'], False), (other, True)):
                    for i, key in enumerate(source['questions']):
                        q = self.questions[key]
                        self.assertEqual((q['topic'], q['transfer'], q.get('textbook_only', False)),
                                         (topic['id'], bool(i), only))
                        self.assertFalse(q.get('preview'))
                        self.assertEqual(clause['questions'].count(key), 1)


if __name__ == '__main__':
    unittest.main()
