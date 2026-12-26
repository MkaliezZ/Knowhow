"""Cross-check the R748 source reviews without counting them as resolved books."""
from collections import Counter
import json
from pathlib import Path
import unittest

from page_reference import has_page
from r761_placements import before_r761


ROOT = Path(__file__).resolve().parents[1]
BATCH = ROOT / 'handoff/R748'


def read(path):
    return json.loads(path.read_bytes())


# The source books use several different offsets. Keep skipped pages explicit.
SCIENCE_PAGES = {
    'V178': (3, [32, 33, 34]), 'V179': (3, [19, 21, 22, 23, 24]),
    'V180': (2, [9, 10, 11, 12, 13]), 'V181': (3, [22, 23, 24, 25]),
    'V182': (3, [9, 10, 11]), 'V183': (3, [52, 53, 54]),
    'V186': (3, [17, 18, 19, 23]), 'V187': (3, [15, 16, 23]),
    'V188': (2, [17, 18, 19, 23]), 'V189': (3, [24, 25, 26, 27, 28]),
    'V191': (3, [49, 50, 51, 52]), 'V194': (3, [44, 45, 46]),
    'V199': (5, [65, 66]), 'V200': (5, [83, 84, 85, 86, 87, 88]),
    'V204': (5, [97, 98, 99, 100, 101]),
}
GEOGRAPHY_PAGES = {
    'V044': [(1, 6), (11, 16), (12, 17), (21, 26)],
    'V048': [(35, 39), (55, 59), (56, 60)],
    'V049': [(8, 12), (10, 14), (20, 24), (22, 26)],
}
WATER = ('http://www.mwr.gov.cn/sj/tjgb/szygb/202606/P020260629575584931085.pdf',
         'fa6e63ce33231c940f0858293710bc7ecd7b01c2b03434363636cf2b303e8c88')
ENVIRONMENT = ('https://www.mee.gov.cn/hjzl/sthjzk/zghjzkgb/202606/P020260604583244574595.pdf',
               '093784208ef1993cd6a68bd649626aa0e4103444732dae53636589e26a2b709a')
# Raw HTML and normalized article text are independent digests. V031 and V032
# share a page, although they point to different parts of that page.
CHEMISTRY_DIGESTS = {
    'V030': ('8b47999037813040d3057055ef1108f347a647bd71b1a7c43de0ab0c4b1eb0cf',
             '3915d65d118091115f2eb7bb06816d0d8cb769ea50ac3f55ebded91db2f263eb'),
    'V031': ('c06ae1d1e2eb934ca298f1ac851728235f05c4d923fc12e9136acb74e4858d03',
             '7eff34d718f278a3098f7d3af32d629251171885988160614a3176c123c12fea'),
    'V033': ('e7bb446f7dd895d16b2398a9bc2f59c39c0c9af065447e522e68ec488eb37c6e',
             '99189c96f52ac5c04f7c0a10941f8b2de5b2bf0b17afa0f9c2b71aa853553932'),
}


class SourceReviews(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.prior = {r['id']: r for r in read(BATCH.parent / 'R746/remaining.json')}
        cls.remaining = read(BATCH / 'remaining.json')

    def unresolved(self, row, subject, topics):
        code = row['id']
        original = self.prior[code]
        self.assertEqual([r for r in self.remaining if r['id'] == code], [original])
        self.assertEqual((original['subject'], original['topic']), (subject, row['topic']))
        if subject != '科学':
            for key in ('subject', 'edition', 'volume', 'kind'):
                self.assertEqual(row[key], original[key])
        topic = topics[row['topic']]
        books = [e for e in before_r761(code, topic)
                 if (e['name'], e['volume']) == (original['edition'], original['volume'])]
        self.assertTrue(books, code)
        anchored = [e for e in books if e.get('diagnostic_questions') and has_page(e)]
        if code in {'V178', 'V179'}:
            # Only the later, independently reviewed pair may have closed this gap.
            update, = [r for r in read(BATCH.parent / 'R754/pages.json') if r['id'] == code]
            book, = anchored
            self.assertEqual(book['reference'], update['reference'])
            self.assertEqual(book['diagnostic_questions'], update['questions'])
            self.assertTrue(any(b['reference'] == original['reference'] and not b.get('diagnostic_questions')
                                for b in books), code)
        else:
            self.assertFalse(anchored, code)
        return original, books

    def check_web(self, source):
        self.assertIsNone(source['printed'])
        self.assertIsNone(source['pdf'])
        self.assertTrue(source['locator'].strip())
        self.assertRegex(source['sha256'], r'^[0-9a-f]{64}$')
        self.assertNotIn('#page=', source['url'])

    def test_science_originals_and_reviewed_leaves(self):
        reviews = read(BATCH / 'science-review.json')
        self.assertEqual([r['id'] for r in reviews], list(SCIENCE_PAGES))
        topics = {t['id']: t for t in read(ROOT / 'content/subjects/science.json')['topics']}
        for row in reviews:
            original, _ = self.unresolved(row, '科学', topics)
            self.assertEqual(original['kind'], 'partial')
            alternates = [e for e in topics[row['topic']]['editions']
                          if any('.r748-' in q for q in e.get('diagnostic_questions', []))]
            self.assertEqual(len(alternates), int(row['id'] in {
                'V179', 'V181', 'V183', 'V186', 'V187', 'V188', 'V200', 'V204',
            }))
            for edition in alternates:
                self.assertTrue(has_page(edition))
                self.assertNotEqual((edition['name'], edition['volume']), (original['edition'], original['volume']))
            offset, printed = SCIENCE_PAGES[row['id']]
            self.assertEqual(row['printed_leaf'], [[p, p + offset] for p in printed])
            self.assertTrue(row['reason'].strip())
            self.assertTrue(row['url'].startswith('https://'))
            for src in original['sources']:
                if row['id'] == 'V194' and src['printed'] == 85:
                    # A separate grade 7–9 curriculum clause, never a textbook leaf.
                    self.assertIn('课程标准', src['locator'])
                    self.assertNotIn([85, 92], row['printed_leaf'])
                    continue
                self.assertEqual(src['url'], row['url'] + '#page=' + str(src['pdf']))
                self.assertEqual(src['sha256'], row['sha256'])
                self.assertIn([src['printed'], src['pdf']], row['printed_leaf'])

    def test_geography_web_releases_and_separate_annual_reports(self):
        rows = read(BATCH / 'geography.json')
        self.assertEqual([r['id'] for r in rows], list(GEOGRAPHY_PAGES))
        topics = {t['id']: t for t in read(ROOT / 'content/subjects/geography.json')['topics']}
        for row in rows:
            code = row['id']
            original, _ = self.unresolved(row, '地理', topics)
            self.assertIs(row['same_edition_printed'], False)
            for src in row['sources']:
                self.check_web(src)
            web = row['sources'][0]
            self.assertEqual(web['url'], original['reference'])
            self.assertEqual(web['previous_sha256'], original['sources'][0]['sha256'])
            self.assertIs(web['same_bytes'], web['previous_sha256'] == web['sha256'])
            self.assertIs(web['same_bytes'], code != 'V044')
            report, digest = WATER if code == 'V044' else ENVIRONMENT
            refs = row['teacher_comparison']
            self.assertEqual([(s['printed'], s['pdf']) for s in refs], GEOGRAPHY_PAGES[code])
            for src in refs:
                self.assertIs(src['counts_as_original_page'], False)
                self.assertEqual(src['url'], report + '#page=' + str(src['pdf']))
                self.assertEqual(src['sha256'], digest)
                self.assertTrue(src['scope'].strip() and src['locator'].strip())
        release, article = rows[0]['sources']
        self.assertEqual(release['title'], article['title'])
        self.assertEqual(release['sha256'], '8fb6a1bd1341a674555a2d9bcf64151dae9fd9831b3384c0fc1a879eb3afd47d')
        self.assertEqual(article['url'], 'https://www.chinawater.com.cn/yw/202606/t20260630_1072656.html')
        self.assertEqual(article['sha256'], '063b1a80f2b8a54f6bd62e25d4e69a5e2ece4ba69126f548e682d390c95bdbac')
        self.assertEqual(article['comparison_sha256'], 'edf6584697d80066bd323faf6dbcb41c43b12f4963716b847cadc20960681489')
        self.assertIn('3634', rows[1]['teacher_comparison'][0]['scope'])
        self.assertIn('3641', rows[1]['teacher_comparison'][0]['scope'])

    def test_chemistry_existing_web_pairs_and_answers(self):
        rows = read(BATCH / 'chemistry.json')
        self.assertEqual([r['id'] for r in rows], ['V030', 'V031', 'V032', 'V033'])
        archive = {r['topic']: r for r in read(BATCH.parent / 'R739/pairs.json')}
        pack = read(ROOT / 'content/subjects/chemistry.json')
        topics = {t['id']: t for t in pack['topics']}
        bank = {q['id']: q for q in pack['questions']}
        standards = read(ROOT / 'content/standards/chemistry.json')
        uses = Counter()
        for row in rows:
            key = row['topic']
            old = archive[key]
            original, books = self.unresolved(row, '化学', topics)
            self.assertEqual(row['title'], topics[key]['title'])
            self.assertEqual(row['topic_grade'], topics[key]['grade'])
            self.assertEqual(row['grade'], old['grade'])
            self.check_web(row['source'])
            self.assertEqual(row['source']['url'], original['reference'])
            self.assertEqual(row['source']['url'], old['reference'])
            comparison = row['comparison']
            self.assertEqual(comparison['r739_sha256'], old['sha256'])
            self.assertIs(comparison['same_text'], True)
            source_code = 'V031' if row['id'] == 'V032' else row['id']
            self.assertEqual((row['source']['sha256'], comparison['normalized_text_sha256']),
                             CHEMISTRY_DIGESTS[source_code])
            for field in ('standard', 'section', 'edition', 'volume'):
                self.assertEqual(row[field], old[field])
            sections = {s['section']: s for s in standards[row['standard']] if key in s['topics']}
            clause = sections[row['section']]
            self.assertEqual(row['outcome'], clause['outcome'])
            refs = row['standard_sources']
            self.assertEqual([s['printed'] for s in refs], old['standard_pages'])
            if row['id'] == 'V030':
                extra = row['additional_standard']
                self.assertEqual(extra['source']['printed'], 91)
                self.assertEqual(extra['questions'], row['pairs'][0]['questions'])
                extra_questions = set(sections[extra['section']]['questions'])
                self.assertTrue(set(extra['questions']) <= extra_questions)
                self.assertTrue(extra_questions.isdisjoint(row['pairs'][1]['questions']))
                refs = refs + [extra['source']]
            for src in refs:
                self.assertEqual(src['sha256'], old['standard_sha256'])
                self.assertEqual(src['pdf'], src['printed'] + 3)
                self.assertEqual(src['url'], old['standard_reference'].split('#')[0] + '#page=' + str(src['pdf']))
            pairs = row['pairs']
            pools = {tuple(b['diagnostic_questions']) for b in books if b.get('diagnostic_questions')}
            self.assertCountEqual([tuple(p['questions']) for p in pairs], pools)
            self.assertEqual([p['questions'] for p in pairs if p['r739']], [old['pair']])
            for pair in pairs:
                ids = pair['questions']
                self.assertTrue(set(ids) <= set(clause['questions']))
                urls = {b['reference'] for b in books if b.get('diagnostic_questions') == ids}
                self.assertEqual(urls, set(pair.get('registered_urls', [row['source']['url']])))
                for qid, answer, transfer in zip(ids, pair['answers'], (False, True), strict=True):
                    q = bank[qid]
                    self.assertEqual(q['topic'], key)
                    self.assertIs(q['transfer'], transfer)
                    if q['type'] == 'number':
                        expected = f"{q['value']:g} {q['unit']}"
                    else:
                        self.assertEqual(q['type'], 'choice')
                        self.assertTrue(0 <= q['correct'] < len(q['options']))
                        expected = chr(ord('A') + q['correct'])
                    self.assertEqual(answer, expected, qid)
                    uses[qid] += 1
        self.assertEqual((uses.total(), len(uses)), (18, 17))
        self.assertEqual(uses.most_common(1), [(rows[-1]['topic'] + '.q1', 2)])
        self.check_web(rows[-1]['same_article'])
        self.assertEqual(rows[-1]['same_article']['url'], rows[-1]['pairs'][0]['registered_urls'][0])
        self.assertEqual(rows[-1]['same_article']['sha256'],
                         '8acc68e0a0330bd7fa3208f88578b627555cb7dc77af7bb33cad76df45870c74')


if __name__ == '__main__':
    unittest.main()
