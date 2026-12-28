"""Verify the exact curriculum images, grade boundaries and remaining source inventory."""
from collections import Counter
import csv
from hashlib import sha256
from html import unescape
import json
import os
from pathlib import Path
import re
import unittest
from urllib.parse import urljoin

from page_reference import has_page
from r761_placements import before_r792, before_r792_bank

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R792'
EVIDENCE = os.environ.get('R792_EVIDENCE')
EDITION = 'Knowhow 义教科学课标补充'
PRINTED = [20, 79, 102, 35, 73, 11, 49, 84, 79, 29, 44, 38, 12, 49, 49, 49,
           91, 43, 36, 85, 85, 85, 29, 79, 67, 20, 91, 13, 85, 44, 74]
STAGES = ['第一学段', '第二学段', '第三学段', '第四学段']


def read(path):
    return json.loads(path.read_bytes())


def table(path):
    with path.open(encoding='utf-8-sig', newline='') as stream:
        return list(csv.DictReader(stream))


class CurriculumSources(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = read(HERE / 'pages.json')
        cls.gaps = read(HERE / 'remaining.json')
        cls.images = {p['url']: p for p in read(HERE.parent / 'R759/standard-summary.json')['pages']}
        cls.rules = read(ROOT / 'content/standards/science.json')['moe-science-2025']
        pack = read(ROOT / 'content/subjects/science.json')
        cls.topics = {t['id']: t for t in pack['topics']}
        cls.bank = {q['id']: q for q in pack['questions']}
        cls.links = pack['links']

    def test_original_images_and_locations(self):
        self.assertEqual([r['id'] for r in self.rows], [f'V{i}' for i in range(147, 178)])
        self.assertEqual([r['printed'] for r in self.rows], PRINTED)
        self.assertEqual(len({r['reference'] for r in self.rows}), 19)
        originals = read(HERE.parent / 'R747/standards.json')
        for r, src in zip(self.rows, originals, strict=True):
            with self.subTest(code=r['id']):
                t = self.topics[r['topic']]
                entry = t['editions'][r['index']]
                self.assertEqual(before_r792(t)[r['index']], r['previous'])
                self.assertEqual(entry, dict(r['previous'], chapter=r['chapter'], diagnostic_questions=r['questions']))
                self.assertTrue(has_page(entry))
                self.assertEqual((entry['name'], entry['reference']), (EDITION, src['url']))
                self.assertEqual((t['subject'], t['grade'], t['title']), ('科学', r['topic_grade'], r['title']))
                for k in ('id', 'topic', 'grade', 'volume', 'printed', 'sha256'):
                    self.assertEqual(r[k], src[k], k)
                for k in ('name', 'unit', 'volume', 'location', 'reference', 'grade'):
                    self.assertEqual(r[k], entry[k], k)
                self.assertTrue(r['anchor'].startswith(src['stage'] + ' · '))
                self.assertIn(f"印刷第{r['printed']}页", entry['location'])
                image = self.images[r['reference']]
                self.assertEqual((r['printed'], r['sha256']), (image['printed'], image['sha256']))
        by_code = {r['id']: r for r in self.rows}
        for code, text in [('V149', '13.3 ④'), ('V157', '4.1 ④'), ('V158', '3.3 ㉓'),
                           ('V162', '5.6 ⑧'), ('V166', '11.1 ②'), ('V177', '9.6 ⑦⑧')]:
            self.assertIn(text, by_code[code]['anchor'])

    def test_pair_ownership_and_formal_scope(self):
        pairs = [q for r in self.rows for q in r['questions']]
        self.assertEqual(len(pairs), 62)
        self.assertEqual(len(set(pairs)), 62)
        extra = {q for q in self.bank if '.r792-' in q}
        self.assertEqual(extra, {q for r in self.rows if not r['direct'] for q in r['questions']})
        self.assertEqual(len(extra), 4)
        self.assertEqual([r['id'] for r in self.rows if not r['direct']], ['V157', 'V158'])
        for r in self.rows:
            with self.subTest(code=r['id']):
                pair = [self.bank[q] for q in r['questions']]
                self.assertEqual([q.get('transfer', False) for q in pair], [False, True])
                self.assertTrue(all(q['topic'] == r['topic'] and not q.get('preview') for q in pair))
                rule, = [x for x in self.rules if x['section'] == r['section']]
                self.assertEqual((rule['reference'], rule['printed_pages'], rule['outcome']),
                                 (r['reference'], [r['printed']], r['outcome']))
                stage = STAGES[min(3, (r['grade']-1)//2)]
                self.assertTrue(rule['section'].startswith(stage + ' · '))
                if r['direct']:
                    self.assertEqual(r['topic_grade'], r['grade'])
                    actual = {x['section'] for x in self.rules if x['reference'] == r['reference']
                              and r['topic'] in x['topics'] and set(r['questions']) <= set(x['questions'])}
                    self.assertEqual(actual, {r['section'], *r['also_registered']})
                else:
                    self.assertEqual((r['grade'], r['topic_grade']), (8, 6 if r['id'] == 'V157' else 5))
                    self.assertIn(r['link'], self.links)
                    self.assertEqual(r['link']['prerequisite'], r['topic'])
                    self.assertIn(r['link']['unlocks'], rule['topics'])
                    self.assertNotIn(r['topic'], rule['topics'])
                    self.assertTrue(all(q.get('textbook_only') for q in pair))
                    self.assertEqual([q['correct'] for q in pair], [1, 2] if r['id'] == 'V157' else [0, 1])
        for x in self.rules:
            self.assertFalse(extra.intersection(x['questions']))
        uses = Counter(q for t in self.topics.values() for e in t['editions']
                       for q in e.get('diagnostic_questions', []) if q in extra)
        self.assertEqual(uses, Counter(extra))

    def test_revisions_preserve_previous_sessions(self):
        revisions = read(HERE / 'clarifications.json')
        history = read(ROOT / 'content/question-history.json')
        previous = before_r792_bank(self.bank)
        pairs = {row['id']: row['questions'] for row in self.rows}
        expected = [pairs['V163'][0], pairs['V167'][0], pairs['V170'][1]]
        self.assertEqual([row['id'] for row in revisions], expected)
        self.assertEqual(set(previous), set(self.bank))
        self.assertEqual({k for k in self.bank if self.bank[k] != previous[k]}, set(expected))
        for row in revisions:
            key = row['id']
            self.assertEqual(history[key], [row['previous']])
            self.assertEqual((self.bank[key], previous[key]), (row['current'], row['previous']))
            self.assertNotEqual(previous[key]['prompt'], self.bank[key]['prompt'])
            changed = {'prompt', 'options', 'feedback', 'hint'} if key == expected[2] else {'prompt'}
            self.assertEqual(set(previous[key]), set(self.bank[key]))
            self.assertEqual({k for k in previous[key] if previous[key][k] != self.bank[key][k]}, changed)

    def test_remaining_register(self):
        previous = HERE.parent / 'R789'
        closed = {r['id'] for r in self.rows}
        self.assertEqual(self.gaps, [r for r in read(previous / 'remaining.json') if r['id'] not in closed])
        self.assertEqual(table(HERE / 'remaining.csv'),
                         [r for r in table(previous / 'remaining.csv') if r['登记号'] not in closed])
        self.assertEqual((len(self.gaps), len({r['topic'] for r in self.gaps})), (111, 105))
        self.assertEqual(len({(r['subject'], r['edition'], r['volume']) for r in self.gaps}), 73)
        stem = [r for r in self.gaps if r['subject'] in {'物理', '化学', '生物', '科学', '地理', '信息科技'}]
        self.assertEqual(Counter(r['kind'] for r in stem), {'data': 1, 'web': 44, 'index': 10})
        self.assertEqual([r['id'] for r in stem if r['subject'] == '科学'], ['V206'])

    def test_geography_language_editions_are_one_source(self):
        audit = read(HERE / 'geography.json')
        current = {r['id']: r['reference'] for r in self.gaps}
        self.assertEqual((audit['reference'], audit['context']), (current['V043'], current['V038']))
        self.assertFalse(audit['counts_as_original_page'])
        self.assertIsNone(audit['printed'])
        self.assertIsNone(audit['pdf'])
        en, ja = audit['sources']
        self.assertEqual(en['original'], current['V043'].split('#')[0])
        for source, other in [(en, ja), (ja, en)]:
            self.assertEqual(urljoin(source['original'], source['reciprocal_link']), other['original'])
            self.assertTrue(source['url'].endswith('id_/' + source['original']))

    @unittest.skipUnless(EVIDENCE, 'Set R792_EVIDENCE to check the original images and HTML')
    def test_local_sources(self):
        for r in self.rows:
            data = (Path(EVIDENCE) / 'main' / f"{r['printed']}.webp").read_bytes()
            self.assertEqual(data[8:12], b'WEBP')
            self.assertEqual(sha256(data).hexdigest(), r['sha256'])
        for source in read(HERE / 'geography.json')['sources']:
            data = (Path(EVIDENCE) / source['file']).read_bytes()
            self.assertEqual((len(data), sha256(data).hexdigest()), (source['bytes'], source['sha256']))
            self.assertIn('href="' + source['reciprocal_link'] + '"', data.decode())
            lines = data.decode().splitlines()
            for line, digest in zip(source['lines'], source['paragraph_sha256'], strict=True):
                text = unescape(re.sub(r'<[^>]*>', '', lines[line - 1]).strip())
                self.assertEqual(sha256(text.encode()).hexdigest(), digest)


if __name__ == '__main__':
    unittest.main()
