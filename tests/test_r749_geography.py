"""Distinguish NASA's printed lessons, companion readings and unpaged originals."""
import hashlib
import json
from pathlib import Path
import unittest
from urllib.parse import unquote

from page_reference import has_page
from r761_placements import before_r773


ROOT = Path(__file__).resolve().parents[1]
STANDARD = 'moe-senior-geography-2025'
CLAUSES = {'V052': '8.8', 'V053': '8.8', 'V054': '8.7', 'V055': '4.6'}
NASA = 'https://science.nasa.gov/wp-content/uploads/2023/08/tour-of-the-ems-tagged-v7-0.pdf'
LESSONS = {
    'V052': (17, 21, 'Saline Valley', '甲查近红外，乙查红光', '把甲标作积雪候选，乙标作干盐湖候选'),
    'V054': (12, 16, 'Active Remote Sensing', '甲为被动，乙为主动', '有被动微波记录，缺主动雷达回波'),
}


def read(path):
    return json.loads((ROOT / path).read_bytes())


class GeographySources(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.gaps = {r['id']: r for r in read('handoff/R748/remaining.json') if r['id'] in CLAUSES}
        cls.lessons = [r for r in read('handoff/R749/alternates.json') if r['subject'] == '地理']
        cls.readings = read('handoff/R749/geography.json')
        bank = read('content/subjects/geography.json')
        cls.topics = {t['id']: t for t in bank['topics']}
        cls.questions = {q['id']: q for q in bank['questions']}
        cls.sections = read('content/standards/geography.json')[STANDARD]

    def test_web_pairs_remain_distinct_from_printed_pages(self):
        self.assertCountEqual([r['id'] for r in self.lessons], LESSONS)
        self.assertCountEqual([r['id'] for r in self.readings], ['V053', 'V055'])
        pending = [r for r in read('handoff/R749/remaining.json') if r['id'] in CLAUSES]
        self.assertEqual(pending, list(self.gaps.values()))
        for row in self.lessons + self.readings:
            code = row['id']
            with self.subTest(code=code):
                gap = self.gaps[code]
                topic = self.topics[gap['topic']]
                self.assertEqual((row['topic'], row['title']), (topic['id'], topic['title']))
                self.assertEqual((row['subject'], topic['subject'], row['grade'], topic['grade']),
                                 ('地理', '地理', 12, 12))
                originals = [b for b in before_r773(code, topic) if (b['name'], b['volume'])
                             == (gap['edition'], gap['volume'])]
                self.assertFalse(any(has_page(b) for b in originals))
                web, = [b for b in originals if b.get('diagnostic_questions')]
                self.assertEqual((web['reference'], web['grade']), (gap['reference'], 12))
                self.assertEqual((row['standard'], topic['source']), (STANDARD, STANDARD))
                clause = CLAUSES[code]
                section, = [s for s in self.sections if s['section'] == row['section']]
                self.assertTrue(section['section'].endswith(' · ' + clause))
                self.assertIn(topic['id'], section['topics'])
                self.assertLessEqual(set(web['diagnostic_questions']), set(section['questions']))
                proof, = row['standard_sources']
                page, leaf = (21, 24) if clause == '4.6' else (26, 29)
                self.assertEqual((proof['printed'], proof['pdf']), (page, leaf))
                self.assertIn(clause, proof['locator'])
                self.assertEqual(unquote(proof['url']), 'https://cdn.zizzs.com/zixunzhan/'
                                 f'普通高中地理课程标准日常修订版（2017年版2025年修订）1762763404306.pdf#page={leaf}')
                self.assertEqual(proof['sha256'], '1f3df5aca5c8d55e8528c6496ab76a7c8c8546424b80402c1f62d2ee88f8df9e')
                if code in LESSONS:
                    self.assertTrue(set(web['diagnostic_questions']).isdisjoint(row['questions']))
                    self.assertLessEqual(set(row['questions']), set(section['questions']))
                else:
                    for field in ('reference', 'kind', 'edition', 'volume'):
                        self.assertEqual(row[field], gap[field])
                    self.assertIs(row['counts_as_original_page'], False)
                    self.assertEqual((row['printed'], row['leaf']), (None, None))
                    self.assertEqual(row['sources'][0]['url'], web['reference'])
                    for source in row['sources']:
                        self.assertEqual((source['printed'], source['pdf']), (None, None))

    def test_nasa_edition_and_answer_meanings(self):
        for row in self.lessons:
            page, leaf, caption, basic, transfer = LESSONS[row['id']]
            book = self.topics[row['topic']]['editions'][row['index']]
            self.assertEqual(book['volume'], 'Tour of the Electromagnetic Spectrum · 2016 年第 3 版')
            self.assertIn('NP-2016-05-2159-HQ', row['cover'])
            self.assertIn('978-0-9967780-2-2', row['cover'])
            self.assertEqual((book['grade'], book['band'], book['reader']), (12, '高中', NASA))
            source, = row['sources']
            self.assertEqual((source['printed'], source['pdf']), (page, leaf))
            self.assertIn(caption, source['locator'])
            self.assertEqual(source['sha256'], '516c40936cbea970b58b8cbb4ef10cb09929e5a40536bf70ef3ac99cd35abb0f')
            self.assertEqual(source['url'], f'{NASA}#page={leaf}')
            self.assertEqual(source['url'], book['reference'])
            self.assertEqual(book['diagnostic_questions'], row['questions'])
            for qid, meaning in zip(row['questions'], (basic, transfer), strict=True):
                question = self.questions[qid]
                self.assertEqual(question['topic'], row['topic'])
                self.assertIn(meaning, question['options'][question['correct']])

    def test_tulare_comparison_has_a_different_start_date(self):
        row, = [r for r in self.readings if r['id'] == 'V053']
        self.assertEqual(row['sources'][0]['sha256'], '0eacace0ec7a0c4c208f8ce0dca70e0a8a637a9bc788ad023eb5e25075ce6969')
        self.assertRegex(row['reason'], r'2月1日[^。]*Landsat 9[^。]*4月30日[^。]*Landsat 8')
        slide = row['comparison']
        self.assertEqual(slide['url'], 'https://ntrs.nasa.gov/api/citations/20240000826/downloads/APAN%20Worldview.pdf#page=12')
        self.assertEqual(slide['sha256'], '5f3267ca8a7081e264191b739cc881e4a63931e25a29a6e09a1d5dc6c56bd619')
        self.assertEqual((slide['printed'], slide['pdf']), (12, 12))
        self.assertRegex(slide['locator'], 'A 2023 MAR 13.*B 2023 APR 30')
        self.assertRegex(slide['prompt'], '2月1日.*4月30日.*3月13日.*4月30日')
        self.assertIn('2月1日至3月13日', slide['answer'])
        books = self.topics[row['topic']]['editions']
        self.assertNotIn(slide['url'], [b['reference'] for b in books])
        report, = [b for b in books if 'waterboards.ca.gov/' in b['reference']]
        self.assertTrue(report['reference'].endswith('#page=184'))
        self.assertIn('图4-3', row['existing_alternate'])

    def test_paper_index_is_not_a_verified_first_page(self):
        row, = [r for r in self.readings if r['id'] == 'V055']
        # Pin the six reviewed URL/digest pairs without storing private cache paths.
        refs = [(s['url'], s['sha256']) for s in row['sources']]
        self.assertEqual(hashlib.sha256(json.dumps(refs).encode()).hexdigest(),
                         'ad691e8468859881364b57f3cf6cb4fc1e13cca441039022a0b407937788aa76')
        self.assertIn('10.1111/gcb.17408', row['sources'][0]['locator'])
        index = row['unverified']
        self.assertEqual(index['url'], self.gaps['V055']['sources'][0]['url'])
        self.assertEqual((index['sha256'], index['printed'], index['pdf']), (None, None, None))
        self.assertRegex(row['scope'], '12009个物种.*33016条.*8%.*覆盖')
        basic = self.questions[row['topic'] + '.r230-paper-basic']
        self.assertIn('纬度和海拔两个维度都覆盖高低两端', basic['options'][basic['correct']])


if __name__ == '__main__':
    unittest.main()
