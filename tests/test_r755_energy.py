"""Protect the LearnChemE source boundaries and the EIA Table 1 teacher example."""
from decimal import Decimal
from fractions import Fraction
import json
from pathlib import Path
import unittest

from page_reference import has_page


ROOT = Path(__file__).resolve().parents[1]
EIA = 'https://www.eia.gov/analysis/studies/electricity/batterystorage/'
REPORT = EIA + 'pdf/battery_storage.pdf'
REPORT_SHA = 'ccb226e19eb01cbf995ee45c9a74e2503e3c1afe35fbb14508d4254ea4859c62'
LEARN_SHA = '14de47ad08525b9c188360a02b15b3f2d3e8fe03c0d845fb037b7c54c83435f9'
NEWS_SHA = '1474219f92497e531b7317a895b8ce09219a39637f3523b3a3e125a7a616d12b'


def read(path):
    return json.loads((ROOT / path).read_bytes())


class EnergyReadingsR755(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.records = read('handoff/R755/chemistry.json')
        cls.rows = {r['id']: r for r in cls.records}

    def test_unpaginated_originals_and_reviewed_questions_are_preserved(self):
        self.assertCountEqual([r['id'] for r in self.records], ['V031', 'V032', 'V033'])
        baseline = {r['id']: r for r in read('handoff/R748/chemistry.json')}
        old = {r['id']: r for r in read('handoff/R754/remaining.json')}
        bank = read('content/subjects/chemistry.json')
        standard = 'moe-senior-chemistry-2025'
        clauses = read('content/standards/chemistry.json')[standard]
        for code, row in self.rows.items():
            with self.subTest(code=code):
                original, prior, gap = row['original'], baseline[code], old[code]
                self.assertEqual((row['kind'], row['subject'], row['grade']), ('web', '化学', 12))
                self.assertIs(row['counts_as_target_page'], False)
                self.assertEqual((original['printed'], original['pdf']), (None, None))
                self.assertEqual((row['topic'], original['edition'], original['volume'], original['url']),
                                 (gap['topic'], gap['edition'], gap['volume'], gap['reference']))
                self.assertEqual(original['sha256'], NEWS_SHA if code == 'V033' else LEARN_SHA)
                self.assertNotEqual(original['sha256'], prior['source']['sha256'])
                self.assertEqual(row['comparison']['normalized_text_sha256'],
                                 prior['comparison']['normalized_text_sha256'])
                pair, = [p['questions'] for p in prior['pairs'] if p['r739']]
                self.assertEqual(original['questions'], pair)
                topic, = [t for t in bank['topics'] if t['id'] == row['topic']]
                self.assertEqual((topic['title'], topic['grade'], topic['source']), (row['title'], 12, standard))
                book, = [e for e in topic['editions'] if e.get('diagnostic_questions') == pair]
                self.assertEqual(book['reference'], original['url'])
                self.assertFalse(has_page(book))
                self.assertEqual((row['standard'], row['section']), (standard, prior['section']))
                clause, = [c for c in clauses if c['section'] == row['section']]
                self.assertIn(row['topic'], clause['topics'])
                for key in pair:
                    self.assertEqual(clause['questions'].count(key), 1)
                questions = [q for q in bank['questions'] if q['topic'] == row['topic']]
                self.assertCountEqual([q['id'] for q in questions if q['id'] in pair], pair)
                self.assertFalse(any('.r755-' in q['id'] for q in questions))

    def test_module_index_and_course_package_are_not_paginated_sources(self):
        a, b = self.rows['V031'], self.rows['V032']
        self.assertEqual(a['original']['url'], b['original']['url'])
        self.assertIn('单程转化率', a['original']['locator'])
        self.assertIn('分离段', b['original']['locator'])
        self.assertEqual(a['sources'], b['sources'])
        package, index = a['sources']
        self.assertEqual(package['url'], 'https://learncheme.com/course-overview/material-and-energy-balances-resources/')
        self.assertEqual(package['sha256'], '1049e8610884ce0136b80bbc42d98dc8c76f055fdd6f1c5777647294ffc464b5')
        self.assertIn('仅供教师', package['locator'])
        self.assertEqual(index['url'], 'https://learncheme.com/quiz-yourself/meb-modules-by-textbook/')
        self.assertEqual(index['sha256'], '325cb61f917a35f1b4a3ca76573a3696631f394ddba06ff59f0d47e600ed6f53')
        self.assertIn('第 4 章', index['locator'])
        for src in package, index:
            self.assertEqual((src['printed'], src['pdf']), (None, None))

    def test_2020_report_pages_and_2018_news_are_distinct(self):
        row = self.rows['V033']
        self.assertEqual(row['original']['url'], 'https://www.eia.gov/todayinenergy/detail.php?id=34432')
        self.assertIn('2018 年 1 月 8 日', row['original']['locator'])
        self.assertEqual(row['alternate']['published'], '2020-07-15')
        self.assertEqual(row['alternate']['volume'], 'Battery Storage in the United States: An Update on Market Trends')
        archive, table, intro, plot = row['sources']
        self.assertEqual((archive['url'], archive['printed'], archive['pdf']), (EIA + 'archive/2020/', None, None))
        self.assertEqual(archive['sha256'], '72e760f5088e5d8c077eecc81062543d87b38e9eff1d53276e0c3e40b30c4c08')
        for src, page, leaf in ((table, 17, 18), (intro, 8, 9), (plot, 12, 13)):
            self.assertEqual((src['printed'], src['pdf'], src['url'], src['sha256']),
                             (page, leaf, f'{REPORT}#page={leaf}', REPORT_SHA))
        self.assertIn('铭牌能量除以铭牌功率', table['locator'])
        self.assertIn('图 4', plot['locator'])
        self.assertIn('最大放电功率', plot['locator'])
        self.assertIn('不能据此恢复每套系统的数据', row['boundary'])

    def test_long_duration_sample_mean_and_ratio_of_means(self):
        row = self.rows['V033']
        data = row['alternate']
        self.assertEqual((data['table'], data['sample_years'], data['systems']), (1, [2013, 2017], 16))
        self.assertEqual((data['group'], data['criterion']), ('长时组', '铭牌时长大于 2.0 小时'))
        fields = [data[k] for k in ('mean_energy_MWh', 'mean_power_MW', 'mean_duration_h')]
        self.assertEqual(fields, ['23.5', '6.0', '4.2'])
        energy, power, duration = map(Decimal, fields)
        digits = min(len(n.as_tuple().digits) for n in (energy, power))
        self.assertEqual(data['significant_figures'], digits)
        rounded = format(energy / power, f'.{digits}g')
        self.assertEqual(rounded, '3.9')
        self.assertNotEqual(Decimal(rounded), duration)
        item, = row['items']
        for term in ('2013–2017', '16 套', '超过 2.0 小时', '两位有效数字',
                     f'{energy} MWh', f'{power} MW', f'{duration} 小时'):
            self.assertIn(term, item['prompt'])
        self.assertIn(f'{energy} MWh ÷ {power} MW ≈ {rounded} 小时', item['answer'])
        self.assertIn('按功率加权', item['answer'])
        # Independent, invented pairs (MWh, MW), not an inference about the 16 systems.
        example = [(12, 3), (27, 9)]
        total_power = sum(p for _, p in example)
        ratio = Fraction(sum(e for e, _ in example), total_power)
        weighted = sum(Fraction(e, p) * Fraction(p, total_power) for e, p in example)
        unweighted = sum(Fraction(e, p) for e, p in example) / len(example)
        self.assertEqual(ratio, weighted)
        self.assertNotEqual(ratio, unweighted)


if __name__ == '__main__':
    unittest.main()
