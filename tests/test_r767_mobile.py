"""Check Mobile CSP student sources and companion lesson plans, optionally against R767_EVIDENCE/mobile."""
from hashlib import sha256
import json
import os
from pathlib import Path
import unittest

from page_reference import has_page
from r761_placements import before_r788


ROOT = Path(__file__).resolve().parents[1]
LOCAL = os.environ.get('R767_EVIDENCE')
STUDENT = 'a2a17347b9619df8728594b17bb83af2a78a7d1e'
TEACHER = '06513ae8314df9893691476c42ea0fb1885e4523'
# Teacher source lines, section-specific wording and the student curriculum clause.
LESSONS = {
    'V012': (44, 45, 'list of destinations', '2.6'),
    'V013': (92, 97, 'Synchronous vs Asynchronous', '2.7'),
    'V014': (46, 50, 'data visualizations in maps', '2.7'),
    'V015': (100, 103, 'stores data on the device', '2.6'),
    'V016': (40, 42, 'mobile device or emulator', '2.3'),
}


def read(name):
    return json.loads((ROOT / name).read_bytes())


def excerpt(data, lines):
    start, end = lines
    return b''.join(data.splitlines(keepends=True)[start - 1:end])


class MobileR767(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.doc = read('handoff/R767/mobile.json')
        cls.old = {r['id']: r for r in read('handoff/R759/mobile.json')['checks']}

    def test_registrations_and_reused_questions(self):
        gaps = {r['id']: r for r in read('handoff/R766/remaining.json')}
        bank = read('content/subjects/information-technology-senior.json')
        topics = {t['id']: t for t in bank['topics']}
        questions = {q['id']: q for q in bank['questions']}
        clauses = read('content/standards/information-technology-senior.json')
        checks = self.doc['checks']
        self.assertEqual([v['id'] for v in checks], list(LESSONS))
        self.assertEqual(len({v['original']['url'] for v in checks}), 4)
        self.assertEqual(len({v['teacher']['url'] for v in checks}), 4)
        self.assertEqual(len({q for v in checks for q in v['questions']}), 10)
        for row in checks:
            code = row['id']
            with self.subTest(code=code):
                gap, old = gaps[code], self.old[code]
                orig = row['original']
                self.assertIs(row['counts_as_original_page'], False)
                self.assertEqual((gap['kind'], gap['reference'], gap['topic']), ('web', orig['url'], row['topic']))
                topic = topics[row['topic']]
                book, = [e for e in before_r788(topic) if e['reference'] == orig['url']]
                self.assertFalse(has_page(book))
                self.assertEqual((topic['title'], topic['grade'], row['grade'], book['grade']),
                                 (row['title'], 12, 12, 12))
                self.assertEqual((book['name'], book['volume'], book['reader']),
                                 (gap['edition'], gap['volume'], orig['reader']))
                self.assertEqual((row['standard'], row['section']), (old['standard'], old['section']))
                self.assertIn('内容要求 ' + LESSONS[code][3], row['section'])
                clause, = [s for s in clauses[row['standard']] if s['section'] == row['section']]
                self.assertIn(row['topic'], clause['topics'])
                self.assertEqual(row['questions'], [row['topic'] + suffix for suffix in ('.q1', '.q2')])
                self.assertEqual(book['diagnostic_questions'], row['questions'])
                self.assertTrue(set(row['questions']) <= set(clause['questions']))
                for i, key in enumerate(row['questions']):
                    q = questions[key]
                    self.assertEqual((q['topic'], bool(q.get('transfer'))), (topic['id'], bool(i)))
                    self.assertFalse(q.get('preview'))
                self.assertTrue(row['scope'].strip())

    def test_edition_and_source_ranges(self):
        self.assertEqual((self.doc['student_commit'], self.doc['teacher_commit']), (STUDENT, TEACHER))
        self.assertEqual(len(self.doc['trees']), 6)
        self.assertEqual([t['entries'] for t in self.doc['trees']], [1076, 1129, 1150, 1080, 1150, 212])
        for tree in self.doc['trees']:
            self.assertEqual(len(tree['pdfs']), 1 if tree['commit'] == TEACHER else 2)
            self.assertTrue(all('reference' in name.lower() for name in tree['pdfs']))
            self.assertIn('/trees/' + tree['commit'] + '?recursive=1', tree['url'])
        count = 0
        for r in self.doc['checks']:
            code = r['id']
            old, student, teacher = self.old[code]['original'], r['original'], r['teacher']
            for field in ('chapter', 'url', 'source_url', 'reader', 'sha256', 'locator'):
                self.assertEqual(student[field], old[field])
            for part, prior in zip(student['anchors'], old['anchors'], strict=True):
                self.assertEqual(part, {key: prior[key] for key in ('section', 'locator', 'source_link', 'lines', 'sha256')})
                count += 1
            self.assertEqual(student['source_link'], student['anchors'][0]['source_link'])
            self.assertEqual(student['lines'], student['anchors'][0]['lines'])
            expected = student['url'].replace('/mobilecsp/', '/teach-mobilecsp/').replace('Map-Tour-With-', 'Map-Tour-with-')
            self.assertEqual(teacher['url'], expected)
            self.assertEqual(teacher['chapter'][:4], student['chapter'][:4])
            self.assertEqual(teacher['lines'], list(LESSONS[code][:2]))
            for entry, repo, commit in [(student, 'MobileCSP', STUDENT), (teacher, 'teach-mobilecsp', TEACHER)]:
                self.assertEqual((entry['printed'], entry['pdf']), (None, None))
                self.assertRegex(entry['sha256'], '^[0-9a-f]{64}$')
                path = '_sources/' + entry['url'].split('/published/')[1].split('/', 1)[1].removesuffix('.html') + '.rst'
                lo, hi = entry['lines']
                self.assertEqual(entry['source_url'], f'https://raw.githubusercontent.com/MobileCSP/{repo}/{commit}/{path}')
                self.assertEqual(entry['source_link'],
                                 f'https://github.com/MobileCSP/{repo}/blob/{commit}/{path}?plain=1#L{lo}-L{hi}')
        self.assertEqual(count, 11)

    @unittest.skipUnless(LOCAL, 'Optional R767_EVIDENCE')
    def test_public_snapshots(self):
        def checked(name, record):
            raw = (Path(LOCAL) / 'mobile' / name).read_bytes()
            self.assertEqual(sha256(raw).hexdigest(), record['sha256'], name)
            return raw

        repos, branches, instructors = [
            json.loads(checked(name, src)) for name, src in
            zip(('public-repos', 'branches', 'teacher-branch'), self.doc['catalogs'], strict=True)]
        self.assertCountEqual([r['name'] for r in repos], ['MobileCSP', 'teach-mobilecsp'])
        self.assertEqual([(b['name'], b['commit']['sha']) for b in branches + instructors],
                         [(t['branch'], t['commit']) for t in self.doc['trees']])
        files = {}
        for ref in self.doc['trees']:
            teacher = ref['commit'] == TEACHER
            name = 'teacher-tree' if teacher else ref['branch'] + '.json'
            tree = json.loads(checked(name, ref))
            self.assertFalse(tree['truncated'])
            self.assertEqual((tree['sha'], len(tree['tree'])), (ref['commit'], ref['entries']))
            files[ref['commit']] = {i['path']: i for i in tree['tree']}
            self.assertEqual([Path(p).name for p in files[ref['commit']]
                              if p.lower().endswith(('.pdf', '.epub', '.ptx'))], ref['pdfs'])
        for v in self.doc['checks']:
            code = v['id']
            stem = 'V012' if code == 'V015' else code
            for kind, commit, suffix in [('original', STUDENT, '.rst'), ('teacher', TEACHER, '-t.rst')]:
                r = v[kind]
                raw = checked(stem + suffix, r)
                path = r['source_url'].split(commit + '/')[1]
                self.assertEqual(files[commit][path]['size'], len(raw))
                self.assertEqual(raw.splitlines()[4].decode(), r['chapter'][5:])
                if kind == 'original':
                    for a in r['anchors']:
                        self.assertEqual(sha256(excerpt(raw, a['lines'])).hexdigest(), a['sha256'])
                else:
                    link = v['original']['url'].replace('/ns/books/', '/runestone/books/')
                    self.assertIn(link, raw.splitlines()[17].decode())
                    section = excerpt(raw, r['lines'])
                    self.assertEqual(sha256(section).hexdigest(), r['section_sha256'])
                    self.assertIn(LESSONS[code][2], section.decode())
        for filename, ref in zip(('access.pdf', 'examples.pdf'), self.doc['excluded'], strict=True):
            self.assertTrue(checked(filename, ref).startswith(b'%PDF-'))


if __name__ == '__main__':
    unittest.main()
