"""Offline checks for directory entries, original web pages and separate print evidence."""
import json
from pathlib import Path
import unittest


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R806'


def load(path):
    return json.loads(path.read_bytes())


class R806Sources(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.pending = {r['id']: r for r in load(HERE.parent / 'R792/remaining.json')}

    def check_bank(self, rows, numbers, stem, subject, kind):
        bank = load(ROOT / 'content/subjects' / (stem + '.json'))
        topics = {t['id']: t for t in bank['topics']}
        questions = {q['id']: q for q in bank['questions']}
        self.assertCountEqual([r['id'] for r in rows], [f'V{i:03d}' for i in numbers])
        self.assertEqual(len({q for r in rows for q in r['questions']}), 2 * len(rows))
        result = {}
        for r in rows:
            code = r['id']
            old = self.pending[code]
            self.assertEqual((old['topic'], old['subject'], old['kind']), (r['topic'], subject, kind), code)
            topic = topics[r['topic']]
            self.assertEqual(topic['subject'], subject)
            self.assertGreaterEqual(r['index'], 0)
            entry = topic['editions'][r['index']]
            self.assertEqual((entry['name'], entry['volume'], entry['reference']),
                             (old['edition'], old['volume'], old['reference']), code)
            self.assertEqual(entry.get('grade', topic['grade']), 12)
            self.assertEqual(r['questions'], entry['diagnostic_questions'], code)
            self.assertEqual([q.rsplit('-', 1)[-1] for q in r['questions']], ['basic', 'transfer'])
            for q in r['questions']:
                self.assertEqual(questions[q]['topic'], topic['id'], q)
            result[code] = entry
        return result

    def no_page(self, source):
        self.assertIsNone(source['printed'])
        self.assertIsNone(source['pdf'])
        self.assertIs(source['counts_as_original_page'], False)

    def test_electives_catalog_starts_are_not_exercise_pages(self):
        doc = load(HERE / 'electives.json')
        stem = 'information-technology-senior'
        self.assertEqual(doc['bank'], f'content/subjects/{stem}.json')
        entries = self.check_bank(doc['records'], range(20, 30), stem, '信息科技', 'index')
        books = {b['isbn']: b for b in doc['books']}
        self.assertEqual(set(books), {'978-7-5428-7825-0', '978-7-5428-7141-1'})
        for r in doc['records']:
            self.no_page(r)
            code = r['id']
            entry = entries[code]
            for field in ('unit', 'chapter', 'grade'):
                self.assertEqual(r[field], entry[field])
            book = books[r['isbn']]
            self.assertIn(entry['reference'], [s['url'] for s in book['publisher_pages']])
            self.assertEqual(book['title'], '信息技术 ' + entry['volume'])
            self.assertFalse(book['sample_available'])
            locator = self.pending[code]['sources'][0]['locator']
            for token in (r['isbn'], r['projects'], book['published']):
                self.assertIn(token, locator)
            start = {'V027': 106, 'V028': 2, 'V029': 81}.get(code)
            self.assertEqual(r['catalog_start'], start)
            if start:
                self.assertIn(f'目录标起页{start}', locator)
        mobile = books['978-7-5428-7141-1']
        self.assertEqual(mobile['library']['extent'], 111)
        self.assertEqual(mobile['extent_check']['unit_summary_start'], 119)

    def test_chemistry_readers_and_distinct_reports(self):
        doc = load(HERE / 'chem.json')
        entries = self.check_bank(doc['entries'], range(30, 34), 'chemistry', '化学', 'web')
        rows = {r['id']: r for r in doc['entries']}
        for code, r in rows.items():
            self.no_page(r)
            self.assertEqual((r['reference'], r['reader']),
                             (entries[code]['reference'], entries[code]['reader']))
            self.assertEqual(r['reader'].split('#')[0], r['reference'])
        module = doc['module']
        self.assertEqual(module['ids'], ['V031', 'V032'])
        for code in module['ids']:
            self.assertEqual(module['canonical'], rows[code]['reference'])
        self.assertEqual(rows['V031']['sha256'], rows['V032']['sha256'])
        self.assertNotEqual(rows['V031']['widget'], rows['V032']['widget'])
        self.assertNotEqual(rows['V031']['reader'], rows['V032']['reader'])
        reports = rows['V033']['reports']
        self.assertEqual(len({rows['V033']['reference'], *(r['url'] for r in reports)}), 3)
        self.assertEqual([[(p['printed'], p['pdf']) for p in r['pages']] for r in reports],
                         [[(1, 12), (19, 30)], [(9, 13)]])

    def test_geography_issue_pages_belong_only_to_the_excerpt(self):
        doc = load(HERE / 'geo.json')
        entries = self.check_bank(doc['items'], (41, 42), 'geography', '地理', 'web')
        web, issue = doc['original'], doc['comparison']
        self.assertIs(doc['counts_as_original_page'], False)
        self.assertIsNone(web['printed'])
        self.assertIsNone(web['pdf'])
        self.assertNotEqual(web['url'], issue['url'])
        self.assertEqual((issue['printed'], issue['pdf']), ([50, 51, 52], [52, 53, 54]))
        sections = {s['section']: s for s in doc['sections']}
        self.assertEqual(set(sections), set(range(9)))
        self.assertNotEqual(doc['summary']['web']['sha256'], doc['summary']['issue']['sha256'])
        expected = {'V041': ([2, 3], [50, 51]), 'V042': ([2], [50])}
        for r in doc['items']:
            self.assertEqual(entries[r['id']]['reference'], web['url'])
            self.assertEqual((r['sections'], r['printed']), expected[r['id']])
            self.assertEqual(r['pdf'], [i + 2 for i in r['printed']])
            for section in r['sections']:
                self.assertTrue(set(sections[section]['printed']).intersection(r['printed']))


if __name__ == '__main__':
    unittest.main()
