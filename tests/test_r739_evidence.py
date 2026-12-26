"""Cross-check R739 question IDs, source placements and standards against the live curriculum."""
from collections import Counter
import json
from pathlib import Path
import unittest
from urllib.parse import urlsplit

from page_reference import has_page, page_numbers


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R739'
CONTENT = ROOT / 'content'
GEO = 'moe-senior-geography-2025'
POLITICS = 'moe-senior-politics-2025'


def read(path):
    return json.loads(path.read_bytes())


class R739Evidence(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        for name in ('registrations', 'pairs', 'arts', 'politics', 'extensions', 'science', 'geography'):
            setattr(cls, name, read(HERE / (name + '.json')))
        ids = {r['topic'] for r in cls.registrations + cls.geography + cls.extensions}
        cls.topics, cls.bank, cls.standards, cls.sources = {}, {}, {}, {}
        files = ('history', 'chemistry', 'arts-senior', 'politics', 'science', 'geography')
        for name in files:
            for standard, rows in read(CONTENT / 'standards' / (name + '.json')).items():
                for row in rows:
                    key = standard, row['section']
                    if key in cls.standards:
                        raise ValueError(f'Duplicate section {key}')
                    cls.standards[key] = row
        for file in [CONTENT / 'curriculum.json', *(CONTENT / 'subjects' / (f + '.json') for f in files)]:
            data = read(file)
            cls.sources.update(data.get('sources', {}))
            cls.topics.update((t['id'], t) for t in data['topics'] if t['id'] in ids)
            for q in data['questions']:
                if q['topic'] in ids or '.r739-' in q['id']:
                    if q['id'] in cls.bank:
                        raise ValueError(f'Duplicate question {q["id"]}')
                    cls.bank[q['id']] = q
            del data

    def check_digest(self, value):
        self.assertRegex(value, r'^[0-9a-f]{64}$')
        self.assertGreater(len(set(value)), 1)

    def check_pair(self, topic, pair, restricted=None):
        self.assertEqual(len(pair), 2)
        for transfer, qid in zip((False, True), pair):
            item = self.bank[qid]
            self.assertEqual(item['topic'], topic)
            self.assertFalse(item.get('preview'))
            self.assertIs(item.get('transfer', False), transfer)
            if restricted is not None:
                self.assertIs(item.get('textbook_only', False), restricted)

    def check_web(self, row):
        topic = self.topics[row['topic']]
        self.assertEqual((topic['grade'], topic['band']), (12, '高中'))
        fields = ('volume', 'chapter', 'reference', 'location')
        self.assertTrue(all(row[field].strip() for field in fields))
        found = [e for e in topic['editions'] if e['name'] == row['edition']
                 and all(e.get(f) == row[f] for f in fields)
                 and e.get('diagnostic_questions') == row['pair']]
        self.assertEqual(len(found), 1, row['topic'])
        self.assertFalse(has_page(found[0]))
        self.assertIn(urlsplit(row['reference']).scheme, ('https', 'http'))
        self.assertNotIn('#page=', row['reference'])

    def test_registration_delta(self):
        # Match this handoff's additions only. Later questions may share the same clauses.
        expected = {}
        for row in self.arts + self.politics + self.science + self.pairs:
            ids = row.get('questions', row.get('ids', row.get('pair')))
            expected[row['topic']] = row['standard'], row['section'], ids
        for row in self.geography:
            if row['pair'][0].split('.')[-1].startswith(('r227-', 'r230-', 'r137-')):
                expected[row['topic']] = GEO, row['section'], row['pair']
        self.assertEqual(len(expected), 45)
        self.assertEqual(len(self.registrations), 45)
        self.assertEqual({r['topic'] for r in self.registrations}, set(expected))
        self.assertEqual(len({(r['standard'], r['section']) for r in self.registrations}), 35)
        additions = [qid for r in self.registrations for qid in r['questions']]
        self.assertEqual(len(additions), 91)
        self.assertEqual(len(set(additions)), 91)
        for row in self.registrations:
            topic = row['topic']
            with self.subTest(topic=topic):
                code, name, pair = expected[topic]
                self.assertEqual((row['standard'], row['section']), (code, name))
                extra = ([topic + '.r114-eia-2018-compare-two-limits-transfer']
                         if topic.startswith('chemistry.choose-an-electrochemical-storage-system-') else [])
                self.assertEqual(row['questions'], extra + pair)
                self.check_pair(topic, pair)
                clause = self.standards[code, name]
                self.assertIn(topic, clause['topics'])
                self.assertIn(self.topics[topic]['source'], clause.get('evidence_sources', [code]))
                self.assertTrue(clause['outcome'].strip())
                for qid in row['questions']:
                    self.assertEqual(clause['questions'].count(qid), 1)
                    self.assertEqual(self.bank[qid]['topic'], topic)

    def test_batch_questions(self):
        new = {qid for qid in self.bank if '.r739-' in qid}
        expected = {q for r in self.pairs for q in r['pair']}
        expected.update(q for r in self.arts + self.politics if 'classroom_observation' in r
                        for q in r['questions'])
        self.assertEqual(new, expected)
        self.assertEqual(Counter((self.topics[self.bank[q]['topic']]['subject'],
                                  self.topics[self.bank[q]['topic']]['grade']) for q in new),
                         {('艺术', 11): 8, ('思想政治', 10): 4, ('历史', 12): 2, ('化学', 12): 8})
        self.assertEqual(Counter(self.bank[q]['transfer'] for q in new), {True: 11, False: 11})
        self.assertEqual(len({self.bank[q]['prompt'] for q in new}), 22)
        for qid in new:
            q = self.bank[qid]
            self.assertTrue(q['textbook_only'])
            self.assertFalse(q.get('preview') or q.get('audio') or q.get('figure'))
            self.assertEqual(q['type'], 'choice')
            self.assertEqual(len(q['options']), 3)
            self.assertEqual(len(set(q['options'])), 3)
            self.assertIn(q['correct'], range(3))
            self.assertTrue(all(x.strip() for x in [q['prompt'], q['hint'], q['feedback'], *q['options']]))

    def test_history_and_chemistry_web_chapters(self):
        self.assertEqual(len(self.pairs), 5)
        for row in self.pairs:
            self.check_web(row)
            self.assertEqual(row['grade'], 12)
            self.check_pair(row['topic'], row['pair'], True)
            self.assertTrue(row['scope'].strip() and row['evidence'].strip())
            self.check_digest(row['sha256'])
            self.check_digest(row['standard_sha256'])
            code = row['standard']
            clause = self.standards[code, row['section']]
            self.assertEqual(row['standard_reference'].split('#')[0],
                             clause.get('reference', self.sources[code]['url']).split('#')[0])
            self.assertEqual(urlsplit(row['standard_reference']).fragment,
                             'page=' + str(row['standard_pages'][0] + 3))
            chapter_ids = {qid for e in self.topics[row['topic']]['editions']
                           if (e['name'], e['volume'], e.get('chapter')) ==
                           (row['edition'], row['volume'], row['chapter'])
                           for qid in e.get('diagnostic_questions', [])}
            self.assertEqual(chapter_ids, set(row['pair']))

    def test_printed_arts_and_politics(self):
        self.assertEqual(Counter(r['grade'] for r in self.arts), {10: 3, 11: 4})
        self.assertEqual({(r['printed'], r['leaf']) for r in self.politics}, {(15, 20), (20, 25)})
        hashes = {}
        for row in self.arts + self.politics:
            topic, book = self.topics[row['topic']], row['edition']
            self.assertIn(book, topic['editions'])
            self.assertTrue(has_page(book))
            self.assertEqual(book['reference'], row['reference'])
            self.assertEqual(book['diagnostic_questions'], row['questions'])
            self.assertEqual(book.get('grade_range', [book.get('grade')])[0], row['grade'])
            self.assertEqual(topic['grade'], row['grade'])
            self.assertTrue(row['book_evidence'].strip() and row['reason'].strip())
            printed, image = page_numbers(book)
            self.assertEqual(int(printed), row['printed'])
            clause = self.standards[row['standard'], row['section']]
            self.assertEqual(row['standard_reference'], clause['reference'])
            self.assertEqual(row['standard_pages'], clause['printed_pages'])
            for field, digest in [('reference', 'sha256'), ('standard_reference', 'standard_sha256')]:
                base = row[field].split('#')[0]
                self.check_digest(row[digest])
                self.assertEqual(hashes.setdefault(base, row[digest]), row[digest])
            if row['standard'] == POLITICS:
                self.assertEqual(row['standard_pdf_pages'], [18])
                self.assertEqual(row['reference'].split('#')[1], f"page={row['leaf']}")
                for extra in row['supporting_pages']:
                    self.assertEqual((extra['printed'], extra['leaf']), (23, 28))
                    self.assertEqual(extra['reference'], row['reference'].split('#')[0] + '#page=28')
                    self.assertEqual(extra['sha256'], row['sha256'])
            else:
                self.assertTrue(row['shanghai_reason'].strip())
                self.assertTrue(row['standard_file'].endswith('.pdf'))
                self.check_digest(row['standard_archive_sha256'])
                self.assertEqual(row['standard_pdf_pages'], [row['standard_pages'][0] + 8])
                if image:
                    self.assertEqual(int(image), row['printed'] + 7)
                else:
                    self.assertEqual(row['reference'].split('#')[1], f"page={row['printed'] + 9}")
            if '.r739-' in row['questions'][0]:
                self.assertTrue(row['classroom_observation'].strip())

    def test_new_grade_eleven_activities_keep_the_original_lesson_and_page(self):
        expected = {'校园雕塑', '素描与速写', '京腔国粹', '戏曲的唱念做打'}
        seen = set()
        for row in self.arts:
            if row['grade'] != 11:
                continue
            e = row['edition']
            original, = [p for p in self.topics[row['topic']]['editions']
                         if p.get('grade_range') == [10, 12] and ' · ' in p['chapter'] and p.get('diagnostic_questions')
                         and (p['name'], p['volume'], p.get('reference')) == (e['name'], e['volume'], e['reference'])]
            lesson, page, title = e['chapter'].split(' · ', 2)
            self.assertEqual(original['chapter'].split(' · ')[:2], [lesson, page])
            self.assertEqual(e['unit'], original['unit'])
            self.assertEqual(page, f"第{row['printed']}页")
            self.assertTrue(title.strip())
            seen.add(lesson)
        self.assertEqual(seen, expected)

    def test_politics_extensions_are_separate(self):
        self.assertEqual(len(self.extensions), 2)
        direct = {r['topic']: r for r in self.politics}
        self.assertEqual(set(direct), {r['topic'] for r in self.extensions})
        registered = {qid for (source, _), row in self.standards.items() if source == POLITICS
                      for qid in row['questions']}
        for row in self.extensions:
            topic = row['topic']
            self.assertEqual(row['status'], 'supplement_only')
            self.assertIsNone(row['section'])
            self.assertTrue(row['reason'].strip() and row['related_only'])
            self.assertEqual(row['source_sha256'], direct[topic]['standard_sha256'])
            self.assertEqual(row['questions'], [topic + '.q1', topic + '.q2'])
            self.check_pair(topic, row['questions'], False)
            self.assertTrue(registered.isdisjoint(row['questions']))
            for related in row['related_only']:
                clause = self.standards[POLITICS, related['section']]
                self.assertEqual(related['printed_pages'], clause['printed_pages'])
                self.assertEqual(related['reference'], clause['reference'])

    def test_science_stage(self):
        self.assertEqual(len(self.science), 10)
        for row in self.science:
            grade = row['grade']
            self.assertEqual(self.topics[row['topic']]['grade'], grade)
            stage = '一二三'[(grade - 1) // 2]
            page, = row['standard_pages']
            self.assertTrue(row['section'].startswith(f'第{stage}学段 · 印刷第{page}页 · '))
            self.assertTrue(row['reason'].strip() and row['clause'].strip())
            self.assertEqual(row['standard_reference'], self.standards['moe-science-2025', row['section']]['reference'])
            self.check_digest(row['standard_sha256'])
            self.check_pair(row['topic'], row['ids'], False)

    def test_geography_web_status(self):
        self.assertEqual(len({r['topic'] for r in self.geography}), 26)
        self.assertEqual(Counter(r['status'] for r in self.geography), {'原文': 20, '检索': 5, '存档': 2})
        self.assertEqual(len({r['sha256'] for r in self.geography if r['sha256']}), 18)
        for row in self.geography:
            self.check_web(row)
            self.check_pair(row['topic'], row['pair'])
            clause = self.standards[GEO, row['section']]
            self.assertIn(row['topic'], clause['topics'])
            self.assertTrue(set(row['pair']).issubset(clause['questions']))
            host = urlsplit(row['reference']).hostname
            if host in {'www.earthdata.nasa.gov', 'www.fao.org'}:
                self.assertEqual(row['status'], '存档')
            elif host in {'www.field-studies-council.org', 'www.mofa.go.jp', 'www.usgs.gov'}:
                self.assertEqual(row['status'], '检索')
            else:
                self.assertEqual(row['status'], '原文')
            if row['status'] == '原文':
                self.check_digest(row['sha256'])
            else:
                self.assertIsNone(row['sha256'])


if __name__ == '__main__':
    unittest.main()
