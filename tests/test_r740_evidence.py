"""Verify R740's page additions, practice pairs and review links against the catalog."""
from collections import Counter, defaultdict
import json
from pathlib import Path
import unittest
from urllib.parse import urlsplit

from archive_placements import R740_TOPICS, before_r735
from grade_nine_routes import CORE, SOURCES
from page_reference import has_page, page_numbers


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R740'
CONTENT = ROOT / 'content'
STANDARDS = {
    **SOURCES,
    '艺术': ('arts-senior', 'moe-senior-arts-2020'),
    '体育与健康': ('physical-education-senior', 'moe-senior-pe-health-2025'),
    '信息科技': ('information-technology', 'moe-information-technology-2025'),
    '思想政治': ('politics', 'moe-senior-politics-2025'),
}


def read(path):
    return json.loads(path.read_bytes())


class R740Evidence(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.pages = read(HERE / 'pages.json')
        cls.additions = read(HERE / 'topics.json')
        ids = {r['topic'] for r in cls.pages} | {r['topic']['id'] for r in cls.additions}
        edges = {(e['prerequisite'], e['unlocks']) for r in cls.additions for e in r['links']}
        peers = {u for u, _ in edges}
        cls.topics, cls.bank, cls.links, cls.sources = {}, {}, {}, {}
        cls.ordinary = defaultdict(set)
        for path in [CONTENT / 'curriculum.json', *sorted((CONTENT / 'subjects').glob('*.json'))]:
            data = read(path)
            cls.sources.update(data.get('sources', {}))
            for t in data['topics']:
                if t['id'] in ids or t['id'] in peers:
                    if t['id'] in cls.topics:
                        raise ValueError(f'Duplicate topic {t["id"]}')
                    cls.topics[t['id']] = t
            for q in data['questions']:
                if q['topic'] in peers and not q.get('preview') and not q.get('textbook_only'):
                    cls.ordinary[q['topic']].add(bool(q.get('transfer')))
                if q['topic'] in ids or '.r740-' in q['id']:
                    if q['id'] in cls.bank:
                        raise ValueError(f'Duplicate question {q["id"]}')
                    cls.bank[q['id']] = q
            for link in data['links']:
                key = link['prerequisite'], link['unlocks']
                if key in edges:
                    if key in cls.links:
                        raise ValueError(f'Duplicate link {key}')
                    cls.links[key] = link
            del data
        cls.clauses = {}
        for filename, code in STANDARDS.values():
            for row in read(CONTENT / 'standards' / (filename + '.json'))[code]:
                key = code, row['section']
                if key in cls.clauses:
                    raise ValueError(f'Duplicate section {key}')
                cls.clauses[key] = row

    def check_digest(self, value):
        self.assertRegex(value, r'^[0-9a-f]{64}$')
        self.assertGreater(len(set(value)), 1)

    def check_page(self, book, record, kind):
        ref, leaf = record['reference'], record['leaf']
        self.assertTrue(has_page(book))
        self.assertEqual(book['reference'], ref)
        self.assertEqual(urlsplit(ref).scheme, 'https')
        self.assertEqual(page_numbers(book)[0], str(record['printed']))
        if kind == 'PDF':
            self.assertEqual(urlsplit(ref).fragment, f'page={leaf}')
            self.assertIn(f'PDF第{leaf}页', book['location'])
        elif kind == 'JPEG':
            self.assertTrue(ref.endswith(f'/transcode/image/{leaf}.jpg'))
            self.assertEqual(page_numbers(book)[1], str(leaf))
            self.assertIn(f'平台第{leaf}图', book['location'])
        else:
            self.assertEqual(kind, 'JPG')
            self.assertIn(f'/page{leaf}-960px-', ref)
            self.assertTrue(ref.endswith('.djvu.jpg'))
            self.assertTrue(record['scan_page'].endswith(f'.djvu/{leaf}'))
            self.assertIn(f'DjVu第{leaf}图', book['location'])

    def test_batch_and_pairs(self):
        self.assertEqual(len(self.pages), 17)
        self.assertEqual(len({r['topic'] for r in self.pages}), 16)
        self.assertEqual(len(self.additions), 9)
        self.assertEqual(len({r['topic']['id'] for r in self.additions}), 9)
        old = [(r['topic'], r['questions'], True) for r in self.pages]
        new = [(r['topic']['id'], [q['id'] for q in r['questions']], False) for r in self.additions]
        ids = {qid for _, pair, _ in old + new for qid in pair}
        self.assertEqual(len(ids), 52)
        self.assertEqual(len({self.bank[q]['prompt'] for q in ids}), 52)
        self.assertEqual({q for q in self.bank if '.r740-' in q},
                         {q for q in ids if '.r740-' in q})
        for key, pair, restricted in old + new:
            with self.subTest(topic=key, pair=pair):
                self.assertEqual(len(pair), 2)
                for transfer, qid in zip((False, True), pair):
                    q = self.bank[qid]
                    self.assertEqual(q['topic'], key)
                    self.assertFalse(q.get('preview') or q.get('audio') or q.get('figure'))
                    self.assertIs(q.get('transfer', False), transfer)
                    self.assertIs(q.get('textbook_only', False), restricted)
                    self.assertEqual(q['type'], 'choice')
                    self.assertEqual(len(q['options']), 3)
                    self.assertEqual(len(set(q['options'])), 3)
                    self.assertIs(type(q['correct']), int)
                    self.assertIn(q['correct'], range(3))
                    self.assertTrue(all(x.strip() for x in [q['prompt'], q['hint'], q['feedback'], *q['options']]))

    def test_old_chapters_and_new_printed_pages(self):
        missing = {(v['edition'], v['volume'], k) for v in read(ROOT / 'handoff/R739/volumes.json')
                   for k in v['missing_practice_topic_ids']}
        expected = [('体育与健康', 10, p, p + 7, 'PDF') for p in (220, 165, 192, 250, 6, 247)] + [
            ('体育与健康', 12, 166, 173, 'JPEG'), ('体育与健康', 10, 137, 144, 'JPEG'),
            ('艺术', 11, 86, 93, 'PDF'), ('信息科技', 5, 102, 107, 'JPEG'),
            ('信息科技', 5, 103, 108, 'JPEG'), ('思想政治', 10, 38, 1, 'PDF'),
            ('思想政治', 10, 2, 2, 'PDF'), ('思想政治', 12, 9, 9, 'PDF'),
            ('思想政治', 12, 108, 135, 'JPG'), ('思想政治', 12, 158, 164, 'JPG'),
            ('思想政治', 12, 2, 16, 'JPG'),
        ]
        self.assertCountEqual([(r['subject'], r['grade'], r['printed'], r['leaf'], r['format'])
                               for r in self.pages], expected)
        for row in self.pages:
            with self.subTest(topic=row['topic'], printed=row['printed']):
                topic = self.topics[row['topic']]
                book, old = row['edition'], row['previous_edition']
                self.assertNotIn('new_questions', row)
                self.assertIn((old['name'], old['volume'], topic['id']), missing)
                self.assertFalse(old.get('diagnostic_questions'))
                self.assertEqual(topic['editions'].count(old), 1)
                self.assertEqual(topic['editions'].count(book), 1)
                self.assertEqual(book['name'], old['name'])
                if topic['id'] == 'politics.externality-cost-incidence':
                    self.assertNotEqual(book['volume'], old['volume'])
                    self.assertIn('2017', book['volume'])
                    self.assertFalse(has_page(old))
                else:
                    self.assertEqual(book['volume'], old['volume'])
                for field in ('title', 'subject', 'grade', 'band'):
                    self.assertEqual(row[field], topic[field])
                self.assertEqual(row['grade'], row['topic_grade'])
                for field in ('name', 'volume', 'unit', 'chapter', 'location', 'reader', 'band'):
                    self.assertEqual(book[field], row[field])
                if row['subject'] == '艺术':
                    self.assertEqual(old['grade_range'], [10, 12])
                    self.assertEqual(book['grade_range'], [11, 12])
                    extra, = row['supporting']
                    self.assertEqual((extra['printed'], extra['leaf']), (90, 97))
                    self.assertEqual(extra['reference'], row['reference'].split('#')[0] + '#page=97')
                    self.assertEqual(extra['sha256'], row['sha256'])
                else:
                    self.assertEqual(book['grade'], row['grade'])
                if row['subject'] == '思想政治':
                    self.assertEqual(row['original_url'], old['reference'])
                    self.check_digest(row['original_html_sha256'])
                    if row['printed'] == 9:
                        self.assertTrue(row['notice'].startswith('https://'))
                        self.check_digest(row['notice_sha256'])
                self.assertEqual(book['diagnostic_questions'], row['questions'])
                self.check_page(book, row, row['format'])
                for field in ('grade_note', 'book_evidence', 'reason', 'classroom_observation'):
                    self.assertTrue(row[field].strip())

    def test_new_math_and_english_editions(self):
        expected = [('数学', 6, (p,)) for p in (16, 18, 19, 83, 84)] + [
            ('英语', 6, (8, 9)), ('英语', 6, (20, 21)), ('英语', 6, (44, 45)), ('英语', 7, (57,))]
        self.assertCountEqual([(r['topic']['subject'], r['topic']['grade'],
                                tuple(p['printed'] for p in r['originals'])) for r in self.additions], expected)
        for row in self.additions:
            snapshot = row['topic']
            with self.subTest(topic=snapshot['id']):
                topic = self.topics[snapshot['id']]
                for field in ('subject', 'grade', 'band', 'unit', 'section', 'title', 'goal', 'explanation', 'source'):
                    self.assertEqual(topic[field], snapshot[field])
                self.assertTrue(row['evidence'].strip() and row['distinct'].strip())
                self.assertTrue(topic['goal'].strip() and topic['explanation'].strip())
                book, = snapshot['editions']
                self.assertEqual(topic['editions'].count(book), 1)
                self.assertEqual(book['grade'], topic['grade'])
                self.assertEqual(book['band'], topic['band'])
                self.assertEqual(book['band'], '小学' if topic['grade'] == 6 else '初中')
                self.assertEqual(book['diagnostic_questions'], [q['id'] for q in row['questions']])
                for question in row['questions']:
                    self.assertEqual(self.bank[question['id']], question)
                main = row['originals'][0]
                self.assertIn(f"第{main['printed']}页", book['chapter'])
                if topic['subject'] == '数学':
                    self.assertEqual((book['name'], book['volume']), ('北师大版（2011课标）', '六年级下册'))
                    self.assertEqual(main['leaf'], main['printed'] + 4)
                    self.check_page(book, main, 'PDF')
                else:
                    name, volume, offset = (('人教版 PEP（三年级起点·新教材）', '六年级上册', 5)
                                            if topic['grade'] == 6 else ('人教版初中英语（新教材）', '七年级上册', 9))
                    self.assertEqual((book['name'], book['volume']), (name, volume))
                    self.check_page(book, main, 'JPEG')
                    for item in row['originals']:
                        self.assertEqual(item['leaf'], item['printed'] + offset)
                        self.assertEqual(item['reference'], main['reference'].rsplit('/', 1)[0] + f"/{item['leaf']}.jpg")
                        self.assertIn(f"第{item['printed']}页（国家平台第{item['leaf']}图）", book['location'])

    def test_standard_registrations_and_sources(self):
        hashes = {}
        for rows, total in ((self.pages, 14), (self.additions, 5)):
            self.assertEqual(len({(r['standard'], r['section']) for r in rows}), total)
            for row in rows:
                old = 'previous_edition' in row
                key = row['topic'] if old else row['topic']['id']
                with self.subTest(topic=key, section=row['section']):
                    topic = self.topics[key]
                    subject, code = topic['subject'], row['standard']
                    self.assertEqual(STANDARDS[subject][1], code)
                    self.assertIn(topic['source'], self.sources)
                    clause = self.clauses[code, row['section']]
                    self.assertTrue(clause['outcome'].strip())
                    self.assertEqual(row['outcome'], clause['outcome'])
                    self.assertEqual(clause['topics'].count(key), 1)
                    self.assertIn(topic['source'], clause.get('evidence_sources', [code]))
                    for q in row['questions']:
                        self.assertEqual(clause['questions'].count(q if old else q['id']), 1)
                    for page in [row] if old else row['originals']:
                        self.assertNotIn('path', page)
                        self.check_digest(page['sha256'])
                        base = page['reference'].split('#')[0]
                        self.assertEqual(hashes.setdefault(base, page['sha256']), page['sha256'])
                    if subject == '英语':
                        self.assertTrue(row['section'].startswith('二级 ' if topic['grade'] == 6 else '三级 '))
                        printed = 26 if '表16' in row['section'] else 20
                        self.assertEqual(clause['printed_pages'], [printed])
                        self.assertEqual(urlsplit(clause['reference']).fragment, f'page={printed + 3}')
                        continue
                    pages, ref = row['standard_pages'], row['standard_reference']
                    offset = 8 if subject == '艺术' else 3
                    self.assertEqual(row['standard_pdf_pages'], [p + offset for p in pages])
                    if subject == '信息科技':
                        # The scan was unavailable. Keep its URL distinct from the transcription.
                        self.assertEqual(ref, self.sources[code]['url'])
                        self.assertIn('403', row['standard_status'])
                        self.assertFalse(row.get('standard_sha256'))
                        self.assertNotEqual(row['transcription'], ref)
                        self.check_digest(row['transcription_sha256'])
                        self.assertIn(f'印刷第{pages[0]}页', row['section'])
                        continue
                    if subject == '数学':
                        self.assertEqual(ref.split('#')[0], self.sources[code]['url'])
                        self.assertEqual(pages, [33 if row['originals'][0]['printed'] == 84 else 24])
                        self.assertIn(f'印刷第{pages[0]}页', row['section'])
                    else:
                        self.assertEqual(ref, clause['reference'])
                        self.assertEqual(pages, clause['printed_pages'])
                    if subject == '艺术':
                        self.assertEqual(row['standard_file'], clause['archive_member'])
                        self.check_digest(row['standard_archive_sha256'])
                    else:
                        self.assertEqual(urlsplit(ref).fragment, f'page={pages[0] + offset}')
                    digest = row['standard_sha256']
                    self.check_digest(digest)
                    self.assertEqual(hashes.setdefault(ref.split('#')[0], digest), digest)

    def test_frozen_indexes_only_omit_verified_new_placements(self):
        self.assertEqual(len(R740_TOPICS), 9)
        for key, topic in R740_TOPICS.items():
            with self.subTest(key=key):
                self.assertEqual(topic, self.topics[key])
                pages = topic['editions']
                self.assertEqual(before_r735(key, pages), [])
                with self.assertRaises(ValueError):
                    before_r735(key, [dict(pages[0], diagnostic_questions=[])])
                with self.assertRaises(ValueError):
                    before_r735(key, pages + pages)

    def test_book_evidence_is_distinct_from_exercise_scenarios(self):
        expected = {
            'math.compare-batch-multipliers': '本页配比表中的两批蜂蜜水',
            'english.read-a-must-see-as-a-reviewers-recommendation': '玻璃桥和木偶戏为另设情境',
            'english.use-the-byline-and-my-or-our-to-identify-the-writers-relationship': '正文用 my good friend',
        }
        for r in self.additions:
            key = r['topic']['id']
            if key in expected:
                phrase = expected.pop(key)
                self.assertIn(phrase, r['evidence'])
                self.assertIn(phrase, r['topic']['editions'][0]['location'])
        self.assertFalse(expected)

    def test_grade_appropriate_review_links(self):
        self.assertEqual(len(self.links), 23)
        counts = Counter()
        for row in self.additions:
            topic = row['topic']
            with self.subTest(topic=topic['id']):
                subjects = []
                self.assertEqual(len(row['links']), 3 if topic['subject'] == '数学' else 2)
                for link in row['links']:
                    u, v = link['prerequisite'], link['unlocks']
                    self.assertEqual(v, topic['id'])
                    self.assertNotEqual(u, v)
                    self.assertEqual(self.links[u, v], link)
                    self.assertEqual(link['strength'], 'helpful')
                    self.assertTrue(link['reason'].strip())
                    self.assertLessEqual(self.topics[u]['grade'], topic['grade'])
                    self.assertEqual(self.ordinary[u], {False, True})
                    peer = self.topics[u]['subject']
                    subjects.append(peer)
                    counts[peer == topic['subject']] += 1
                self.assertEqual(subjects.count(topic['subject']), 1)
                self.assertTrue(set(subjects) & (CORE - {topic['subject']}))
        self.assertEqual(counts, {True: 9, False: 14})


if __name__ == '__main__':
    unittest.main()
