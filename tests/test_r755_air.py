"""Check the four discrete scenarios, conditional comparisons and teacher key."""
import json
from pathlib import Path
import re
from runpy import run_path
import unittest
from xml.etree import ElementTree as ET


HERE = Path(__file__).resolve().parents[1] / 'handoff/R755'
PDF = 'https://acp.copernicus.org/articles/21/4471/2021/acp-21-4471-2021.pdf#page=10'
SHA = '6fbf7a7f7f6d5ba3d7947fb52e6a1ea9bc90fff0b66f962309b6896ee075d4ec'
# Ansari et al., p. 4480, prose below Figure 9. Keys are traffic, then power.
EXPECTED = {(0, 0): 343, (60, 0): 323, (0, 20): 327, (60, 20): 300}


def read(path):
    return json.loads(path.read_bytes())


class AirComparison(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        render = run_path(str(HERE / 'air.py'))['render']
        cls.html = render().decode('utf-8')

    def test_original_report_and_simulation_are_separate(self):
        old, = [r for r in read(HERE.parent / 'R754/remaining.json') if r['id'] == 'V047']
        row, = [r for r in read(HERE / 'alternates.json') if r['id'] == 'V047']
        self.assertEqual((row['topic'], row['grade'], row['subject']), (old['topic'], 12, '地理'))
        self.assertEqual(old['kind'], 'web')
        self.assertIn('/202002/', old['reference'])
        self.assertEqual((row['reference'], row['printed'], row['leaf']), (PDF, 4480, 10))
        source, = row['sources']
        self.assertEqual((source['url'], source['sha256'], source['printed'], source['pdf']),
                         (PDF, SHA, 4480, 10))
        self.assertEqual(re.findall(r'href="([^"]+)"', self.html),
                         ['index.html', PDF, 'https://doi.org/10.5194/acp-21-4471-2021',
                          'https://creativecommons.org/licenses/by/4.0/'])
        for text in ('高三地理 · V047', '北京 · 2014 年 10 月 24 日', 'PM₂.₅ 日均浓度 · 模型模拟',
                     '0% 表示维持原排放量', 'μg/m³', '2020 年', '没有站点实测值', '其他日期',
                     'Tabish Umar Ansari', '第 4480 页', '图 9 下方正文', 'CC BY 4.0', '重新制表'):
            self.assertIn(text, self.html)
        self.assertNotRegex(self.html, r'\bsrc=|@import|fetch\(|url\(|XMLHttpRequest|<iframe')

    def test_controls_and_matrix_cover_exactly_four_states(self):
        inputs = re.findall(r'<input type="radio" name="(\w+)" id="(\w+)" value="(\d+)"( checked)?>',
                            self.html)
        self.assertEqual(len(inputs), 4)
        self.assertEqual(self.html.count('<input '), len(inputs))
        for name, key, value, checked in inputs:
            self.assertIn(f'<label for="{key}">{value}%</label>', self.html)
            self.assertEqual(bool(checked), value == '0')
        traffic = [int(v) for name, _, v, _ in inputs if name == 'traffic']
        power = [int(v) for name, _, v, _ in inputs if name == 'power']
        self.assertEqual((traffic, power), ([0, 60], [0, 20]))
        table = ET.fromstring(re.search(r'<table .*?</table>', self.html, re.S)[0])
        self.assertEqual([th.text for th in table.findall('thead/tr/th')][1:],
                         [f'交通 {t}%' for t in traffic])
        for tr, p in zip(table.findall('tbody/tr'), power, strict=True):
            self.assertEqual(tr.findtext('th'), f'电力 {p}%')
            for cell, t in zip(tr.findall('td'), traffic, strict=True):
                self.assertEqual((int(cell.get('data-t')), int(cell.get('data-p'))), (t, p))
                self.assertEqual(int(cell.text), EXPECTED[t, p])
                self.assertEqual(cell.get('aria-current') == 'true', t == p == 0)
        self.assertIn('<b id="value">343</b>', self.html)

    def test_marginal_changes_and_additive_prediction(self):
        changes = {}
        bars = {}
        for article in re.findall(r'<article .*?</article>', self.html, re.S):
            block = ET.fromstring(article)
            axis = block.get('data-axis')
            self.assertIn(axis, ('traffic', 'power'))
            for line in block.findall('div'):
                value = int(line.get('data-fixed'))
                before, after = ((0, value), (60, value)) if axis == 'power' else ((value, 0), (value, 20))
                start, end = EXPECTED[before], EXPECTED[after]
                self.assertEqual(line.findtext('span'), f'{start} → {end}')
                self.assertEqual(line.findtext('strong/span[@class="solution"]'), f'降 {start-end}')
                self.assertNotIn((axis, value), changes)
                changes[axis, value] = start - end
                width = line.find('div/i').get('style')
                bars[axis, value] = float(width.removeprefix('width:').removesuffix('%'))
        self.assertEqual(changes, {('power', 0): 20, ('power', 20): 27,
                                   ('traffic', 0): 16, ('traffic', 60): 23})
        for key, drop in changes.items():
            self.assertAlmostEqual(bars[key], 100 * drop / max(changes.values()), delta=0.005)
        add = changes['power', 0] + changes['traffic', 0]
        joint = EXPECTED[0, 0] - EXPECTED[60, 20]
        gap = joint - add
        self.assertEqual(gap, changes['power', 20] - changes['power', 0])
        self.assertEqual(gap, changes['traffic', 60] - changes['traffic', 0])
        for value in (f'20 ＋ 16 ＝ {add}', f'343 − {add} ＝ {343-add}', f'343 − 300 ＝ {joint}',
                      f'多降 {gap} μg/m³', '只计一次'):
            self.assertIn(value, self.html)

    def test_reveal_reset_and_a4_teacher_print(self):
        for value in ('aria-expanded="false"', 'aria-controls="changes explanation"',
                      'class="solution" id="explanation"', '.solution{display:none}',
                      "addEventListener('change', update)", 'el.defaultChecked', 'reveal(false)',
                      'window.print()', '@page{size:A4'):
            self.assertIn(value, self.html)
        print_css = self.html.split('@media print{', 1)[1].split('</style>', 1)[0]
        self.assertIn('.solution{display:revert!important}', print_css)
        self.assertIn('.track i{display:block!important', print_css)
        self.assertIn('.guess', print_css)


if __name__ == '__main__':
    unittest.main()
