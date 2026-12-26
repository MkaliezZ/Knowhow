"""Check the R748 physics registrations against the reviewed pages and the live bank."""
from collections import Counter, defaultdict
import hashlib
import json
from pathlib import Path
import re
import unittest
from urllib.parse import parse_qs, urlsplit


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R748/physics'
CONTENT = ROOT / 'content'
SOURCE = 'moe-physics-2025'
STANDARD_HASH = '10e11465c4866610922ff2840c763ec89083885154b182bf17fbd3440ac909d6'
BNU = '北师大版（2022课标修订·郭玉英主编）'
PEP = '人教版（2022课标）'
BOOKS = {BNU: '4ec9242d-af24-4907-bb8c-750f8a03e9cd', PEP: 'e5618f17-c06e-4c4c-944e-0ee8ced25391'}


def read(path):
    return json.loads(path.read_bytes())


def digest(value):
    return hashlib.sha256(json.dumps(value, sort_keys=True).encode()).hexdigest()


class PhysicsEvidence(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = read(HERE / 'mappings.json')
        cls.volumes = read(HERE / 'volumes.json')
        cls.excluded = read(HERE / 'exclusions.json')
        cls.topics = {r['topic'] for r in cls.rows}
        bank = read(CONTENT / 'subjects/physics.json')
        cls.entries = {t['id']: t for t in bank['topics']}
        cls.questions = {q['id']: q for q in bank['questions']}
        cls.reference = read(CONTENT / 'curriculum.json')['sources'][SOURCE]
        cls.clauses = read(CONTENT / 'standards/physics.json')[SOURCE]

    def test_original_pairs(self):
        self.assertEqual([r['id'] for r in self.rows], [f'PH{i:03d}' for i in range(1, 84)])
        self.assertEqual(len(self.topics), 70)
        self.assertEqual(Counter(r['textbook_source']['name'] for r in self.rows), {BNU: 81, PEP: 2})
        bank = []
        for row in self.rows:
            with self.subTest(code=row['id']):
                topic = self.entries[row['topic']]
                self.assertEqual((topic['grade'], topic['band'], topic['subject']), (8, '初中', '物理'))
                self.assertEqual((row['topic_grade'], row['grade']), (8, 8))
                self.assertEqual(len(row['questions']), 2)
                page, = [e for e in topic['editions'] if e.get('diagnostic_questions') == row['questions']]
                self.assertEqual((page['grade'], page['band']), (8, '初中'))
                book = row['textbook_source']
                for k in ('name', 'volume', 'reader', 'unit', 'chapter'):
                    self.assertEqual(book[k], page[k])
                self.assertEqual(book['url'], page['reference'])
                for loc in (page['location'], book['locator']):
                    match = re.match(r'印刷第 *(\d+) *页（国家平台第 *(\d+) *图）', loc)
                    self.assertIsNotNone(match, loc)
                    self.assertEqual(tuple(map(int, match.groups())), (book['printed'], book['image']))
                for transfer, qid in enumerate(row['questions']):
                    q = self.questions[qid]
                    self.assertEqual((q['topic'], q['type']), (topic['id'], 'choice'))
                    self.assertIs(q['transfer'], bool(transfer))
                    self.assertFalse(q.get('preview'))
                    self.assertIn(len(q['options']), (3, 4))
                    self.assertEqual(len(q['options']), len(set(q['options'])))
                    self.assertIn(q['correct'], range(len(q['options'])))
                    self.assertTrue(all(s.strip() for s in [q['prompt'], q['hint'], q['feedback'], *q['options']]))
                    bank.append(q)
                for k in ('basic_reason', 'transfer_reason', 'boundary'):
                    self.assertGreater(len(row[k].strip()), 10)
        self.assertEqual(len({q['id'] for q in bank}), 166)
        # The registrations move. The original question texts, IDs and answers stay fixed.
        self.assertEqual(digest(bank), 'a9a4abe521edbcc9e74219b9ffa370f145b05886241f17617b39285cec991448')

    def test_textbook_images_and_exclusions(self):
        images = {}
        chapters = set()
        books = {v['name']: v for v in self.volumes}
        self.assertEqual(len(self.volumes), 2)
        self.assertEqual(books.keys(), BOOKS.keys())
        self.assertIn('2026年7月第3次印刷', books[BNU]['version'])
        self.assertIn('2024年审定', books[PEP]['version'])

        def check_image(p, name, printed=True):
            url = urlsplit(p['url'])
            self.assertEqual((url.scheme, url.query, url.fragment), ('https', '', ''))
            self.assertRegex(url.netloc, r'^r[123]-ndr\.ykt\.cbern\.com\.cn$')
            self.assertIn('/' + BOOKS[name] + '.t/', url.path)
            self.assertTrue(url.path.endswith(f"/transcode/image/{p['image']}.jpg"))
            if printed:
                self.assertGreater(p['printed'], 0)
                self.assertEqual(p['image'], p['printed'] + 7)
            else:
                self.assertIsNone(p['printed'])
            self.assertTrue(p['locator'].strip())
            self.assertRegex(p['sha256'], r'^[a-f0-9]{64}$')
            self.assertEqual(images.setdefault(p['url'], p['sha256']), p['sha256'])

        for name, book in books.items():
            self.assertEqual(book['volume'], '八年级上册')
            self.assertEqual(parse_qs(urlsplit(book['reader']).query)['contentId'], [BOOKS[name]])
            self.assertEqual([p['image'] for p in book['front']], [1, 2, 3])
            for p in book['front']:
                check_image(p, name, False)
        support = set()
        for row in self.rows:
            book = row['textbook_source']
            name = book['name']
            for k in ('volume', 'version', 'reader'):
                self.assertEqual(book[k], books[name][k])
            check_image(book, name)
            chapters.add((name, book['printed']))
            for p in book['additional']:
                check_image(p, name)
                support.add((name, p['printed']))
        self.assertEqual(len(chapters), 80)
        self.assertEqual(support - chapters, {(BNU, p) for p in (100, 131, 134, 135)})
        self.assertEqual(len(self.excluded), 6)
        used = {q for r in self.rows for q in r['questions']}
        unnumbered = set()
        for row in self.excluded:
            self.assertTrue(used.isdisjoint(row['questions']))
            topic = self.entries[row['topic']]
            page, = [e for e in topic['editions'] if e.get('diagnostic_questions') == row['questions']]
            self.assertEqual((page['name'], page['grade']), (BNU, 8))
            src = row['source']
            if not src:
                self.assertEqual(topic['grade'], 11)
                self.assertIn('全反射', row['reason'])
                continue
            self.assertEqual(src['url'], page['reference'])
            check_image(src, BNU, src['printed'] is not None)
            if src['printed'] is None:
                self.assertIn('未印页码', src['locator'])
                unnumbered.add(src['image'])
            else:
                self.assertEqual(src['printed'], 93)
                self.assertIn('1.3.4', row['reason'])
        self.assertEqual(unnumbered, {43, 74, 97, 128})
        # Offline fingerprint of URL/digest pairs, including the six front pages and five exclusions.
        self.assertEqual(len(images), 95)
        self.assertEqual(digest(sorted(images.items())),
                         '65ab8f3f8f813025397420fec3c97fbf4375e0751be2f50c36326b8c9743273c')
        self.assertNotRegex(json.dumps([self.rows, self.volumes, self.excluded]),
                            r'"file":|/Users/|target/|localhost|127\.0\.0\.1')

    def test_standard_references_and_changes(self):
        clauses = {c['section']: c for c in self.clauses}
        self.assertEqual(len(clauses), len(self.clauses))
        self.assertEqual(len({r['section'] for r in self.rows}), 18)
        self.assertEqual({r['id'] for r in self.rows if r['add_topic']}, {'PH027', 'PH075', 'PH082'})
        self.assertEqual([r['id'] for r in self.rows if r['remove']], ['PH082'])
        membership = defaultdict(list)
        for c in self.clauses:
            for q in c['questions']:
                membership[q].append(c['section'])
        for r in self.rows:
            with self.subTest(code=r['id']):
                self.assertEqual(r['already'], [])
                self.assertEqual(r['questions'], r['add'])
                self.assertEqual(r['outcome'], clauses[r['section']]['outcome'])
                for d in [r, *r['remove']]:
                    self.assertEqual(d['standard'], SOURCE)
                    c = clauses[d['section']]
                    self.assertEqual(c['topics'].count(r['topic']), 1)
                    p = d['standard_source']
                    self.assertEqual(p['name'], self.reference['label'].strip('《》'))
                    self.assertEqual(p['sha256'], STANDARD_HASH)
                    self.assertEqual(p['url'], self.reference['url'] + f"#page={p['pdf']}")
                    self.assertEqual(p['url'], c['reference'])
                    self.assertEqual(p['pdf'], p['printed'] + 3)
                    self.assertIn(f"印刷第{p['printed']}页", d['section'])
                    code = re.search(r'\b\d\.\d\.\d\b', d['section'])
                    if code:
                        self.assertTrue(p['locator'].startswith(code[0]))
                    else:
                        self.assertIn('学业要求', p['locator'])
                for q in r['questions']:
                    self.assertEqual(membership[q], [r['section']])
        mirror, railway, experiment, lens = [self.rows[i - 1] for i in (27, 75, 82, 83)]
        for r, code in zip((mirror, railway, experiment, lens), ('2.3.4', '2.2.2', '4.2.7', '4.2.8')):
            self.assertIn(' · ' + code + ' ', r['section'])
        self.assertEqual(mirror['topic'], experiment['topic'])
        self.assertEqual(lens['topic'], experiment['topic'])
        removal, = experiment['remove']
        self.assertTrue(removal['keep_topic'])
        self.assertEqual(removal['section'], lens['section'])
        self.assertEqual(removal['questions'], experiment['questions'])
        self.assertEqual(removal['standard_source'], lens['standard_source'])

    def test_restore_prior_topic_and_question_links(self):
        # Invert exactly the documented changes, then compare the affected topics to R747.
        old_topics = {(c['section'], t) for c in self.clauses for t in c['topics'] if t in self.topics}
        old_questions = {(c['section'], q) for c in self.clauses for q in c['questions']
                         if q in self.questions and self.questions[q]['topic'] in self.topics}
        self.assertEqual((len(old_topics), len(old_questions)), (96, 450))
        for r in self.rows:
            if r['add_topic']:
                old_topics.remove((r['section'], r['topic']))
            for q in r['add']:
                old_questions.remove((r['section'], q))
            for change in r['remove']:
                old_questions.update((change['section'], q) for q in change['questions'])
        self.assertEqual((len(old_topics), len(old_questions)), (93, 286))
        self.assertEqual(digest(sorted(old_topics)),
                         '5475129379cdc6d23f17546065a8962e5dad0615a14a8e30e569e450f9cb82e9')
        self.assertEqual(digest(sorted(old_questions)),
                         '96913481aff8d049b8f3bafa7503dd117b887cfd73058e8814baacf4638a9919')


if __name__ == '__main__':
    unittest.main()
