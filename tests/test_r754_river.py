"""Check the two observation times, unit scales and closed teacher answers."""
import json
from pathlib import Path
import re
from runpy import run_path
import unittest
from xml.etree import ElementTree as ET


HERE = Path(__file__).resolve().parents[1] / 'handoff/R754'


def read(path):
    return json.loads(path.read_bytes())


class RiverComparison(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.data = read(HERE / 'river.json')
        cls.page = run_path(str(HERE / 'river.py'))['render']().decode('utf-8')

    def test_report_not_web_pagination(self):
        data = self.data
        gap, = [r for r in read(HERE / 'remaining.json') if r['id'] == 'V056']
        old, = [r for r in read(HERE.parent / 'R752/alternates.json') if r['id'] == 'V056']
        self.assertFalse(data['counts_as_original'])
        self.assertEqual((data['id'], data['topic'], data['station']), ('V056', gap['topic'], '01398000'))
        self.assertEqual((data['original']['reference'], data['original']['printed']), (gap['reference'], None))
        self.assertEqual(data['previous_questions'], old['questions'])
        self.assertEqual((data['volume'], data['section']), (old['volume'], old['section']))
        figure, overview, archive, index = data['sources']
        self.assertEqual((overview['printed'], overview['pdf'], overview['sha256']),
                         (18, 30, old['sources'][0]['sha256']))
        self.assertEqual((data['printed'], data['leaf'], data['figure']), (227, 17, 36))
        self.assertEqual((figure['printed'], figure['pdf'], figure['url']), (227, 17, data['reference']))
        self.assertTrue(figure['url'].endswith('/raritan_river_basin.pdf#page=17'))
        self.assertEqual(figure['sha256'], '01034757718bd240d9314a606af2049c8c6cae17d2dee844803bfcaf12c89c08')
        self.assertIn('7/14/2003', archive['locator'])
        self.assertIn('V056 另册对读', self.page)
        self.assertIn('图 36 · 印刷第 227 页（流域 PDF 第 17 页）', self.page)
        self.assertIn(data['boundary'], self.page)
        self.assertCountEqual(re.findall(r'href="([^"]+)"', self.page), [
            'index.html', gap['reference'], figure['url'], overview['url'], archive['url'], index['url'],
            data['standard_sources'][0]['url']])
        self.assertNotRegex(self.page, r'\bsrc=|@import|fetch\(|url\(')

    def test_discrete_estimates_on_separate_scales(self):
        tables = [ET.fromstring(t) for t in re.findall(r'<table .*?</table>', self.page, re.S)]
        self.assertEqual([t.get('class') for t in tables], ['concentration', 'saturation'])
        self.assertEqual([(r['date'], r['time']) for r in self.data['readings']],
                         [(day, time) for day in ('2003-07-15', '2003-07-16') for time in ('06:00', '18:00')])
        for table, unit, ticks, estimates in zip(tables, ('mg/L', '%'),
                                               (range(3, 19, 3), range(50, 201, 50)),
                                               ((5, 16), (60, 200)), strict=True):
            self.assertIn(unit, table.findtext('caption/small'))
            self.assertEqual([int(x.text) for x in table.findall('.//span')], list(ticks))
            for row, actual, value in zip(table.findall('tbody/tr'), self.data['readings'][:2], estimates, strict=True):
                self.assertEqual(row.findtext('th'), actual['time'])
                label = row.findtext('td')
                self.assertEqual(label, actual[table.get('class')])
                self.assertTrue(label.startswith(f'约 {value}'))
                offset = float(row.find('td/div/i').get('style').removeprefix('left:').removesuffix('%'))
                self.assertAlmostEqual(offset, 100 * (value - min(ticks)) / (max(ticks) - min(ticks)), places=3)
        next_day = re.search(r'<aside>.*?</aside>', self.page, re.S).group()
        self.assertIn('7 月 16 日', next_day)
        self.assertIn('06:00 低于 6 mg/L，18:00 约 15 mg/L', next_day)
        self.assertNotIn('%', next_day)
        self.assertNotRegex(self.page, r'201%|53%|<polyline|<path\b')

    def test_prompts_visible_answers_only_in_closed_details(self):
        articles = re.findall(r'<article>.*?</article>', self.page, re.S)
        self.assertEqual(len(articles), 2)
        for n, (text, item) in enumerate(zip(articles, self.data['items'], strict=True), 1):
            article = ET.fromstring(text)
            self.assertEqual(article.findtext('p'), item['prompt'])
            details = article.find('details')
            self.assertNotIn('open', details.attrib)
            self.assertEqual(details.get('id'), f'key{n}')
            self.assertEqual(details.findtext('summary'), '教师解答')
            self.assertEqual(details.findtext('p'), item['answer'])
            self.assertEqual(self.page.count(item['answer']), 1)
        self.assertIn('aria-controls="key1 key2"', self.page)
        self.assertIn('window.print()', self.page)
        self.assertIn('@media print', self.page)
        self.assertIn('details:not([open])', self.page)


if __name__ == '__main__':
    unittest.main()
