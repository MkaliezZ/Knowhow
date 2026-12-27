"""Verify the two 2024 National Bureau of Statistics releases.

R774_EVIDENCE points to the cache containing main/. Source data are not
distributed. Optional spreadsheet/PDF replays use openpyxl, xlrd and pypdfium2.
"""
from hashlib import sha256
from html.parser import HTMLParser
import json
import os
from pathlib import Path
import unittest
from urllib.parse import urljoin


ROOT = Path(__file__).resolve().parents[1]
LOCAL = os.environ.get('R774_EVIDENCE')
DATA = json.loads((ROOT / 'handoff/R774/statistics.json').read_bytes())
INDUSTRY, HOUSEHOLDS = DATA['V076'], DATA['V077']
COMPARE = HOUSEHOLDS['compare']


def clean(text):
    return ''.join(text.split())


def digest(text):
    return sha256(text.encode('utf-8')).hexdigest()


class Publication(HTMLParser):
    def __init__(self, filename):
        super().__init__()
        self.parts, self.links, self.tables = [], [], []
        self.ignore = self.cell = False
        self.feed(filename.read_text(encoding='utf-8'))
        self.close()
        self.text = clean(''.join(self.parts))

    def handle_starttag(self, tag, attrs):
        if tag in ('style', 'script'):
            self.ignore = True
        elif tag == 'a' and (href := dict(attrs).get('href')):
            self.links.append(href)
        elif tag == 'table':
            self.tables.append([])
        elif tag == 'tr':
            self.tables[-1].append([])
        elif tag == 'td':
            self.tables[-1][-1].append('')
            self.cell = True

    def handle_data(self, data):
        if not self.ignore:
            self.parts.append(data)
            if self.cell:
                self.tables[-1][-1][-1] += clean(data)

    def handle_endtag(self, tag):
        if tag in ('style', 'script'):
            self.ignore = False
        elif tag == 'td':
            self.cell = False


class Statistics(unittest.TestCase):
    def test_original_registration_and_units(self):
        old = json.loads((ROOT / 'handoff/R773/remaining.json').read_bytes())
        self.assertEqual(set(DATA), {'V076', 'V077'})
        for code, item in DATA.items():
            gap, = (r for r in old if r['id'] == code)
            self.assertEqual((item['topic'], item['web']['url'], item['web']['sha256']),
                             (gap['topic'], gap['reference'], gap['sources'][0]['sha256']))
            self.assertEqual(item['period'], '2024年全年')
            self.assertIsNone(item['printed'])
            self.assertTrue(item['book']['url'].startswith('https://www.stats.gov.cn/sj/zxfb/202501/'))
        self.assertTrue(HOUSEHOLDS['pdf']['url'].startswith('https://cif.mofcom.gov.cn/cif/html/upload/'))
        row, ratio, by_industry = INDUSTRY['checks']
        self.assertEqual([(c['sheet'], c['cells']) for c in INDUSTRY['checks']],
                         [('附表1', 'B6:G6'), ('附表2', 'B6'), ('附表3', 'B6:G6')])
        self.assertEqual(row['values'], [1377661.8, 2.1, 1173148.2, 2.5, 74310.5, -3.3])
        self.assertEqual(by_industry['values'], row['values'])
        self.assertEqual(row['fields'], by_industry['fields'])
        self.assertEqual(row['fields'][::2], ['营业收入（亿元）', '营业成本（亿元）', '利润总额（亿元）'])
        revenue, cost, profit = row['values'][::2]
        self.assertNotEqual(revenue - cost, profit)
        self.assertEqual(ratio['fields'], ['营业收入利润率（%）'])
        self.assertEqual(ratio['values'], [round(profit / revenue * 100, 2)])
        self.assertEqual([(c['sheet'], c['group'], c['cells'], c['values'], c['pdf'])
                          for c in HOUSEHOLDS['checks']], [
            ('表1', '全国居民', ['B16', 'B21'], [28227, 8411], 3),
            ('表2', '城镇居民', ['B9', 'B11'], [34557, 9957], 4),
            ('表2', '农村居民', ['B25', 'B27'], [19280, 6226], 4),
        ])
        self.assertEqual([round(100 * c['values'][1] / c['values'][0], 1)
                          for c in HOUSEHOLDS['checks']], [29.8, 28.8, 32.3])

    def test_body_and_page_intervals(self):
        self.assertEqual((COMPARE['begin'], COMPARE['end']), ('一、居民收入情况', '总计与分项合计不等的情况。'))
        self.assertEqual(COMPARE['chars'], 2986)
        self.assertEqual(COMPARE['sha256'], '780a913ca9aff0f090875a4922f8d676149f9ea33751c2a11bd2f1d013fc7ad7')
        pos = 0
        for i, (row, count) in enumerate(zip(COMPARE['pages'], [545, 595, 852, 608, 386], strict=True), 1):
            self.assertEqual([row[k] for k in ('pdf', 'first', 'last', 'chars')], [i, pos + 1, pos + count, count])
            self.assertRegex(row['sha256'], '^[a-f0-9]{64}$')
            pos += count
        self.assertEqual(pos, COMPARE['chars'])


@unittest.skipUnless(LOCAL, 'R774_EVIDENCE=target/R774')
class OriginalFiles(unittest.TestCase):
    folder = Path(LOCAL or '.') / 'main'

    @classmethod
    def setUpClass(cls):
        cls.pages = {key: Publication(cls.folder / key) for key in DATA}
        html = cls.pages['V077'].text
        start = html.index(COMPARE['begin'])
        end = html.index(COMPARE['end'], start) + len(COMPARE['end'])
        cls.body = html[start:end]

    def test_files_and_links(self):
        for code, row in DATA.items():
            html = self.pages[code]
            self.assertIn(row['book']['url'], {urljoin(row['web']['url'], href) for href in html.links})
            self.assertIn(row['web']['title'] + clean(row['web']['published'].replace('-', '/')), html.text)
            for key, path in [('web', code), ('book', '076.xlsx' if code == 'V076' else '077.xls'), ('pdf', '077.pdf')]:
                if key not in row:
                    continue
                source = self.folder / path
                self.assertEqual(source.stat().st_size, row[key]['size'])
                self.assertEqual(sha256(source.read_bytes()).hexdigest(), row[key]['sha256'])
                meta = json.loads((self.folder / (path + '.meta')).read_bytes())
                for name in ('url', 'size', 'sha256'):
                    self.assertEqual(meta[name], row[key][name])
        self.assertEqual((len(self.body), digest(self.body)), (COMPARE['chars'], COMPARE['sha256']))
        for p in COMPARE['pages']:
            self.assertEqual(digest(self.body[p['first']-1:p['last']]), p['sha256'])

    def test_web_tables(self):
        for i, row in enumerate(INDUSTRY['checks']):
            title = clean(row['title'])
            self.assertIn(title, self.pages['V076'].text)
            table = self.pages['V076'].tables[i]
            values, = (r for r in table if r[0] == '总计')
            self.assertEqual([float(v) for v in values[1:1 + len(row['values'])]], row['values'])
            self.assertEqual(table[0][1:2] if i == 1 else table[0][1:],
                             ['营业收入利润率'] if i == 1 else ['营业收入', '营业成本', '利润总额'])
        for row in HOUSEHOLDS['checks']:
            self.assertIn(clean(row['title']), self.body)
            table = self.pages['V077'].tables[int(row['sheet'][-1]) - 1]
            self.assertEqual(table[0][1], '绝对量（元）')
            p = COMPARE['pages'][row['pdf']-1]
            segment = self.body[p['first']-1:p['last']]
            for cell, value, label in household_cells(row):
                # The spreadsheet's title row precedes the column headers in A2:B2.
                td = table[int(cell[1:])-2]
                self.assertTrue(td[0].endswith(label))
                self.assertEqual(td[1], str(value))
                self.assertIn(''.join(td), segment)

    def test_spreadsheets(self):
        try:
            import xlrd
            import openpyxl
        except ImportError:
            self.skipTest('Spreadsheet replay requires xlrd and openpyxl')
        excel = openpyxl.load_workbook(self.folder / '076.xlsx', read_only=True, data_only=True)
        try:
            self.assertEqual([s.title for s in excel if s.sheet_state == 'visible'],
                             [row['sheet'] for row in INDUSTRY['checks']])
            for row in INDUSTRY['checks']:
                sheet = excel[row['sheet']]
                self.assertEqual(clean(sheet['A1'].value), clean(row['title']))
                self.assertEqual(sheet['A6'].value, '总计')
                expected = ['营业收入利润率'] if row['cells'] == 'B6' else ['营业收入', '营业成本', '利润总额']
                self.assertEqual([clean(sheet[c + '3'].value) for c in 'BDF'[:len(expected)]], expected)
                cells = sheet[row['cells']][0] if ':' in row['cells'] else [sheet[row['cells']]]
                self.assertEqual([c.value for c in cells], row['values'])
        finally:
            excel.close()
        with xlrd.open_workbook(self.folder / '077.xls') as book:
            self.assertEqual([s.name for s in book.sheets() if not s.visibility], ['表1', '表2'])
            for row in HOUSEHOLDS['checks']:
                sheet = book.sheet_by_name(row['sheet'])
                self.assertEqual(clean(sheet.cell_value(0, 0)), clean(row['title']))
                self.assertEqual(clean(sheet.cell_value(1, 1)), '绝对量（元）')
                for cell, value, label in household_cells(row):
                    i = int(cell[1:]) - 1
                    self.assertTrue(clean(sheet.cell_value(i, 0)).endswith(label))
                    self.assertEqual(sheet.cell_value(i, 1), value)

    def test_five_pdf_pages(self):
        try:
            import pypdfium2
        except ImportError:
            self.skipTest('PDF replay requires pypdfium2')
        with pypdfium2.PdfDocument(self.folder / '077.pdf') as doc:
            self.assertEqual(len(doc), 5)
            for row in COMPARE['pages']:
                text = clean(doc[row['pdf']-1].get_textpage().get_text_bounded())
                if row['pdf'] == 1:
                    self.assertTrue(text.startswith(HOUSEHOLDS['web']['title'] + '2025/01/1710:00来源：国家统计局'))
                    text = text[text.index(COMPARE['begin']):]
                self.assertEqual(text, self.body[row['first']-1:row['last']])
                self.assertEqual((len(text), digest(text)), (row['chars'], row['sha256']))


def household_cells(row):
    return zip(row['cells'], row['values'], [row['group'] + '人均消费支出', '食品烟酒'], strict=True)


if __name__ == '__main__':
    unittest.main()
