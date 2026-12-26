"""Recompute the fictional survey from its visible table, independently of the renderer."""
from fractions import Fraction
import json
from pathlib import Path
import re
from runpy import run_path
import unittest
from xml.etree import ElementTree as ET


HERE = Path(__file__).resolve().parents[1] / 'handoff/R756'
EPA = 'https://www.epa.gov/sites/default/files/2021-03/documents/bird-ranges_td.pdf#page=4'


class WinteringBirdsR756(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        render = run_path(str(HERE / 'field.py'))['render']
        cls.html = render().decode('utf-8')
        cls.data = json.loads(re.search(r'<script id="scenarios" type="application/json">(.*?)</script>',
                                       cls.html, re.S)[1])
        cls.survey, cls.key = [ET.fromstring(t) for t in re.findall(r'<table .*?</table>', cls.html, re.S)]

    def test_source_and_fictional_scope(self):
        row, = [r for r in json.loads((HERE / 'alternates.json').read_bytes()) if r['id'] == 'V055']
        self.assertEqual((row['reference'], row['printed'], row['leaf']), (EPA, 4, 4))
        self.assertEqual(row['section'], '高中选修4 · 环境保护 · 4.6')
        self.assertEqual(re.findall(r'href="([^"]+)"', self.html), ['index.html', EPA])
        for word in ('高三地理 · V055', '课堂虚构记录', '第 8、9 节', '未复现原报告的统计模型',
                     '不足以确定长期趋势', '同一只鸟可能被多次记录', '不能填成零只次'):
            self.assertIn(word, self.html)
        self.assertNotRegex(self.html, r'\bsrc=|@import|fetch\(|url\(|XMLHttpRequest|<iframe')

    def read_survey(self):
        self.assertEqual([th.text for th in self.survey.findall('thead/tr')[1].findall('th')],
                         ['只次', '人时', '只次', '人时'])
        rows = {}
        for tr in self.survey.findall('tbody/tr'):
            lat = int(tr.findtext('th/small').removesuffix('°N'))
            cells = []
            for td in tr.findall('td'):
                if td.text == '未调查':
                    self.assertEqual(td.get('colspan'), '2')
                    cells.extend((None, None))
                else:
                    cells.append(int(td.text))
            rows[lat] = cells
        self.assertEqual(rows, {30: [20, 2, 20, 2], 40: [20, 2, 60, 6], 50: [None, None, 20, 2]})
        return rows

    def test_mean_latitudes_and_printable_key(self):
        rows = self.read_survey()
        self.assertEqual(set(self.data), {'00', '01', '10', '11'})
        printed = {tr.get('data-mode'): [td.text for td in tr.findall('td')] for tr in self.key.findall('tbody/tr')}
        self.assertEqual(printed.keys(), self.data.keys())
        for mode, state in self.data.items():
            with self.subTest(mode=mode):
                shared, normalized = map(int, mode)
                values = []
                for offset, suffix in ((0, 'A'), (2, 'B')):
                    weights = {}
                    for lat, cells in rows.items():
                        count, hours = cells[offset:offset+2]
                        if count is None or (shared and None in cells):
                            continue
                        weights[lat] = Fraction(count, hours if normalized else 1)
                    total = sum(weights.values())
                    mean = sum(w / total * lat for lat, w in weights.items())
                    values.append(mean)
                    terms = ' ＋ '.join(f'{lat}×{w}' for lat, w in weights.items())
                    self.assertEqual(state['formula'+suffix], f'（{terms}）÷ {total} ＝ {float(mean):g}°N')
                a, b = values
                self.assertEqual((state['first'], state['second'], state['delta']), (a, b, b-a))
                self.assertEqual(printed[mode], ['共同两区' if shared else '各季全部',
                                                 '每人时记录' if normalized else '原记录数',
                                                 f'{float(a):g}°N', f'{float(b):g}°N'])
        self.assertEqual({k: v['delta'] for k, v in self.data.items()}, {'00': 5, '10': 2.5, '01': 5, '11': 0})

    def test_guidance_controls_and_a4(self):
        for name in ('area', 'weight'):
            options = re.findall(f'name="{name}" value="([01])"( checked)?>', self.html)
            self.assertEqual(options, [('0', ' checked'), ('1', '')])
        self.assertEqual(re.findall(r'name="claim" value="(.)"', self.html), ['a', 'b', 'c'])
        for term in ('每人时记录＝只次 ÷ 人时', '共同两区的平均纬度相同', '选 B。', '两冬都是 35°N',
                     '全区是否北移还要补证据', '无法判断全区变化', 'hidden id="hint"', 'hidden id="answers"',
                     'el.checked=el.defaultChecked', "panel('guide',false)", "panel('reveal',false)",
                     "window.print()", '@page{size:A4', '@media print', '#answers[hidden]{display:block}'):
            self.assertIn(term, self.html)


if __name__ == '__main__':
    unittest.main()
