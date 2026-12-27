"""Check V048's annual charts, distinct denominators and the two split annexes."""
from hashlib import sha256
import json
import os
from pathlib import Path
import re
import unittest
from urllib.parse import urljoin


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R778'
EVIDENCE = os.getenv('R778_EVIDENCE')
BASE = 'https://www.mee.gov.cn/ywdt/xwfb/202601/'
NAMES = ['W020260128' + suffix + '.jpg' for suffix in (
    '405537817633', '402069560142', '403870526544', '402345496062',
    '404240182633', '404457869183', '404737139782', '406393456102')]


class Water(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.doc = json.loads((HERE / 'water.json').read_bytes())
        cls.charts = cls.doc['figures']

    def test_web_edition_and_original_assets(self):
        d = self.doc
        original, = [r for r in json.loads((HERE.parent / 'R777/remaining.json').read_bytes())
                     if r['id'] == 'V048']
        self.assertEqual((d['id'], d['topic'], d['reference']),
                         ('V048', original['topic'], original['reference']))
        self.assertEqual((d['publisher'], d['published'], d['reference']),
                         ('生态环境部', '2026-01-28', BASE + 't20260128_1142768.shtml'))
        source, = original['sources']
        self.assertEqual((d['html_sha256'], d['reference']), (source['sha256'], source['url']))
        self.assertIs(d['counts_as_original_page'], False)
        self.assertEqual([f['url'] for f in self.charts], [BASE + x for x in NAMES])
        self.assertEqual([f['label'] for f in self.charts],
                         ['图1', '图2', '表1', '图3', '附表1（首图）', '附表1（续图）', '附表2（首图）', '附表2（续图）'])
        for record in [d, *self.charts]:
            self.assertEqual((record['printed'], record['pdf']), (None, None))
        digest = sha256(b''.join(bytes.fromhex(f['sha256']) for f in self.charts))
        self.assertEqual(digest.hexdigest(), '72ec621b7983e01293abc0500c80ebdc3a85a46c0737d6c2405b12f8680695e6')

    def test_sections_are_not_lakes(self):
        periods = self.doc['context']
        self.assertEqual(periods['2025年第四季度'], dict(sections=3641, good_percent=91.5,
                                                  lakes=208, nutrition_lakes=202))
        self.assertEqual(periods['2025年1—12月'], dict(sections=3641, good_percent=91.4,
                                                  lakes=209, nutrition_lakes=204))
        pie, regions = self.charts[:2]
        portions = pie['percent']
        self.assertEqual(portions, {'Ⅰ': 8.6, 'Ⅱ': 52.9, 'Ⅲ': 29.9, 'Ⅳ': 6.9, 'Ⅴ': 1.1, '劣Ⅴ': 0.6})
        self.assertAlmostEqual(sum(portions.values()), 100)
        self.assertAlmostEqual(sum(portions[k] for k in 'ⅠⅡⅢ'), pie['good_percent'])
        self.assertEqual(pie['good_percent'], periods['2025年1—12月']['good_percent'])
        self.assertEqual([(r['name'], r['good'], r['poor']) for r in regions['rows']], [
            ('浙闽片河流', 99.0, 0), ('长江流域', 98.9, 0.1), ('西北诸河', 97.2, 0),
            ('珠江流域', 96.2, 0), ('西南诸河', 96.2, 1.5), ('黄河流域', 93.2, 0.8),
            ('淮河流域', 88.0, 0), ('辽河流域', 87.7, 0.5), ('海河流域', 82.5, 0),
            ('松花江流域', 77.6, 2.0)])

    def test_lake_index_and_water_quality_are_separate_columns(self):
        table, chart = self.charts[2:4]
        self.assertEqual(table['years'], [2025, 2024])
        values = table['rows']
        self.assertEqual([v['name'] for v in values], ['太湖', '巢湖', '滇池', '洱海', '丹江口水库', '白洋淀'])
        self.assertEqual([v['index'] for v in values], [
            [50.8, 52.6], [53.4, 54.8], [59.2, 63.0], [43.5, 43.7], [32.1, 32.8], [46.2, 47.3]])
        self.assertEqual([v['excess'] for v in values],
                         [{}, {'总磷': 0.2}, {'化学需氧量': 0.4, '高锰酸盐指数': 0.07}, {}, {}, {}])
        labels = {'Ⅱ': '优', 'Ⅲ': '良好', 'Ⅳ': '轻度污染'}
        for i, (v, mark, quality) in enumerate(zip(values, chart['rows'], 'ⅢⅣⅣⅢⅡⅢ', strict=True)):
            self.assertLess(*v['index'])
            self.assertEqual(v['quality'], [quality, quality])
            self.assertEqual(mark, dict(name=v['name'], quality=labels[quality],
                                        nutrition='轻度富营养' if i < 3 else '中营养'))

    def test_annexes_restart_numbering(self):
        parts = self.charts[4:]
        self.assertEqual([f['serials'] for f in parts], [[1, 28], [29, 47], [1, 29], [30, 31]])
        self.assertEqual([f['starred'] for f in parts], [[10, 13], [32, 39], [8, 11, 13, 18, 21, 22, 29], []])
        for part, period in zip(parts, ['第四季度'] * 2 + ['1—12月'] * 2, strict=True):
            self.assertIn(period, part['locator'])
            self.assertIn('扣除自然因素', part['locator'])

    @unittest.skipUnless(EVIDENCE, 'Set R778_EVIDENCE to replay the official HTML and eight JPEGs')
    def test_original_html_and_files(self):
        folder = Path(EVIDENCE) / 'gov'
        raw = (folder / 'V048').read_bytes()
        self.assertEqual(sha256(raw).hexdigest(), self.doc['html_sha256'])
        page = raw.decode('utf-8')
        self.assertIn(self.doc['title'], page)
        self.assertIn('name="publishdate" content="2026-01-28"', page)
        images = re.findall(r'<img\b[^>]*?\ssrc="(\./W020\d+\.jpg)"', page)
        for image, fig in zip(images, self.charts, strict=True):
            self.assertEqual(urljoin(self.doc['reference'], image), fig['url'])
            data = (folder / Path(image).name).read_bytes()
            self.assertEqual(sha256(data).hexdigest(), fig['sha256'])
        for r in self.doc['context'].values():
            for word in (f"{r['sections']}个国家地表水考核断面", f"断面比例为{r['good_percent']}%",
                         f"监测的{r['lakes']}个重点湖", f"{r['nutrition_lakes']}个监测营养状态"):
                self.assertIn(word, page)


if __name__ == '__main__':
    unittest.main()
