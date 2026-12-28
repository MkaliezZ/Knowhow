"""Keep four geography exercises tied to their original web entries and audit the printed comparisons."""
from contextlib import closing
from decimal import Decimal
from hashlib import sha256
import json
import os
from pathlib import Path
import re
import unittest

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R794'
DATA = json.loads((HERE / 'weather.json').read_bytes())
WATER, AIR = DATA['items']
GUIDE = (HERE / 'weather.md').read_text(encoding='utf-8')
EVIDENCE = os.environ.get('R794_EVIDENCE')
BOOKS = {
    'water-law.pdf': ('gkml/hbb/bgt/201104/W020110401583735386081', 15,
                      '42ed14f5dba0a9ff0c10ec47dc232b5163d20df1430bf270b6485fef24df31a9'),
    'water-stats.pdf': ('xxgk2018/xxgk/xxgk06/202003/W020200303509684153256', 9,
                        '56c87a769e0e9ff620dda04575d6c4fb38d82e77f78776e317d1aac17a336798'),
    'env24.pdf': ('hjzl/sthjzk/zghjzkgb/202506/P020250604527010717462', 150,
                  '3e37566ef1379f7db56b06eaf233f89803dd2832ba8fe0d654bb3083ed80d468'),
    'env25.pdf': ('hjzl/sthjzk/zghjzkgb/202606/P020260604583244574595', 147,
                  '093784208ef1993cd6a68bd649626aa0e4103444732dae53636589e26a2b709a'),
}


class Weather(unittest.TestCase):
    def test_web_questions(self):
        original = {e['id']: e for e in json.loads((HERE.parent / 'R792/remaining.json').read_bytes())}
        anchors = {e['id']: e for e in json.loads((HERE.parent / 'R788/anchors.json').read_bytes())}
        geo = json.loads((ROOT / 'content/subjects/geography.json').read_bytes())
        rules = json.loads((ROOT / 'content/standards/geography.json').read_bytes())['moe-senior-geography-2025']
        topics = {e['id']: e for e in geo['topics']}
        bank = {q['id']: q for q in geo['questions']}
        for row, code, answer in [
            (WATER, 'V048', ['给两个指标分别写出参与相应监测的湖库数量。', '计算(15＋60)÷(20＋100)。']),
            (AIR, 'V049', ['全国28.0微克/立方米、重污染天数0.9%；重点区域37.3微克/立方米、重污染天数1.0%',
                           '平均浓度比上一年低，但这一统计口径下重污染天数占比没有同比变化']),
        ]:
            old = original[code]
            self.assertEqual((row['id'], row['topic'], row['title']), (code, old['topic'], old['volume']))
            self.assertEqual((old['kind'], row['grade'], row['index']), ('web', 12, 3))
            self.assertEqual((row['kind'], row['printed'], row['pdf']), ('web', None, None))
            self.assertFalse(row['counts_as_original_page'])
            section = '4.3' if code == 'V048' else '4.8'
            self.assertEqual(row['standard'], 'moe-senior-geography-2025')
            self.assertEqual(row['section'], '高中选修4 · 环境保护 · ' + section)
            self.assertIn('条款 ' + section, GUIDE)
            rule, = [r for r in rules if r['section'] == row['section']]
            self.assertIn(row['topic'], rule['topics'])
            self.assertTrue(set(row['questions']).issubset(rule['questions']))
            item = topics[row['topic']]['editions'][row['index']]
            web = row['web']
            for url in (web['url'], row['reference'], item['reference']):
                self.assertEqual(url, old['reference'])
            self.assertIn(web['url'], GUIDE)
            self.assertEqual((web['file'], web['sha256']), ('weather/' + code + '.html', old['sources'][0]['sha256']))
            self.assertIsNone(web['printed'])
            self.assertIsNone(web['pdf'])
            self.assertEqual(item['grade'], row['grade'])
            self.assertEqual(row['questions'], anchors[code]['questions'])
            self.assertEqual(row['questions'], item['diagnostic_questions'])
            for i, qid in enumerate(row['questions']):
                q = bank[qid]
                self.assertEqual(q['topic'], row['topic'])
                self.assertIs(q['transfer'], bool(i))
                self.assertTrue(q['textbook_only'])
                self.assertEqual(q['options'][q['correct']], answer[i])

    def test_printed_sources(self):
        docs = {b['file']: b for b in DATA['books']}
        self.assertEqual(len(DATA['books']), 4)
        for filename, (path, pages, digest) in BOOKS.items():
            b = docs['weather/' + filename]
            self.assertEqual(b['url'], 'https://www.mee.gov.cn/' + path + '.pdf')
            self.assertEqual((b['leaves'], b['sha256']), (pages, digest))
        for row, locations in [
            (WATER, [('water-stats', 7, 6), ('water-law', 8, 6), ('env24', 59, 63),
                     ('env24', 60, 64), ('env25', 55, 59), ('env25', 56, 60)]),
            (AIR, [('env24', 1, 5), ('env24', 11, 15), ('env24', 21, 25), ('env24', 23, 27),
                   ('env25', 1, 5), ('env25', 10, 14), ('env25', 20, 24), ('env25', 22, 26)]),
        ]:
            for ref, (stem, printed, pdf) in zip(row['pages'], locations, strict=True):
                self.assertEqual((ref['file'], ref['printed'], ref['pdf']), ('weather/' + stem + '.pdf', printed, pdf))
                self.assertEqual(ref['url'], docs[ref['file']]['url'] + '#page=' + str(pdf))
                self.assertIn(f'[{printed}/{pdf}]({ref["url"]})', GUIDE)
                self.assertTrue(ref['locator'])

    def test_denominators(self):
        self.assertEqual(WATER['data']['quality_nutrition'], {
            '2024全年': [210, 207], '2025第四季度': [208, 202], '2025全年': [209, 204]})
        for a, b in WATER['data']['quality_nutrition'].values():
            self.assertIn(f'| {a} | {b} |', GUIDE)
        q = WATER['data']['exercise']
        self.assertEqual(q['counts'], [[15, 20], [60, 100]])
        selected, total = map(sum, zip(*q['counts']))
        self.assertEqual(100 * selected / total, q['percent'])
        self.assertEqual(q['percent'], 62.5)
        self.assertIn('62.5%', GUIDE)

    def test_pollution(self):
        values = AIR['data']
        self.assertEqual(values['years'], [2024, 2025])
        self.assertEqual(values['pm25_unit'], '微克/立方米')
        self.assertEqual(values['national']['cities'], 339)
        self.assertEqual(values['region']['cities'], '京津冀及周边地区2+36城')
        for key, means, percents in [('national', [29.3, 28.0], [0.9, 0.9]), ('region', [42.2, 37.3], [1.7, 1.0])]:
            row = values[key]
            self.assertEqual(row['pm25'], means)
            self.assertEqual(row['heavy_or_worse_percent'], percents)
            self.assertIn(f'| {means[0]} → {means[1]} | {percents[0]}% → {percents[1]}% |', GUIDE)
            first, last = (Decimal(str(v)) for v in means)
            self.assertEqual(round((first - last) * 100 / first, 1), Decimal(str(row['decline_percent'])))
            self.assertEqual(round(percents[0] - percents[1], 1), row['decline_points'])
            self.assertIn(str(row['decline_percent']) + '%', GUIDE)
        region = values['region']
        self.assertEqual(region['heavy_percent'], [1.5, 0.9])
        self.assertEqual(region['severe_percent'], [0.2, 0.1])
        self.assertEqual([round(a + b, 1) for a, b in zip(region['heavy_percent'], region['severe_percent'])],
                         region['heavy_or_worse_percent'])

    @unittest.skipUnless(EVIDENCE, 'Set R794_EVIDENCE to check the complete official downloads')
    def test_local_replay(self):
        for r in [*DATA['books'], WATER['web'], AIR['web']]:
            source = Path(EVIDENCE) / r['file']
            h = sha256()
            with source.open('rb') as stream:
                for chunk in iter(lambda: stream.read(1 << 20), b''):
                    h.update(chunk)
            self.assertEqual(h.hexdigest(), r['sha256'])
            if source.suffix == '.html':
                text = re.sub(r'<[^>]+>|\s+', '', source.read_text(encoding='utf-8'))
                terms = (['208个重点湖', '202个监测营养状态', '209个重点湖', '204个监测营养状态']
                         if r == WATER['web'] else ['28.0微克/立方米', '37.3微克/立方米', '0.9%，同比持平', '1.0%，同比下降0.7个百分点'])
                for term in terms:
                    self.assertIn(term, text)
                continue
            try:
                import pypdfium2
            except ImportError:
                continue
            with closing(pypdfium2.PdfDocument(source)) as pdf:
                self.assertEqual(len(pdf), r['leaves'])
                if source.name.startswith('water-'):
                    with closing(pdf[5]) as page, closing(page.get_textpage()) as layer:
                        body = re.sub(r'\s+', '', layer.get_text_bounded())
                    if source.name == 'water-law.pdf':
                        self.assertIn('—8—', body)
                        self.assertIn('所有评价断面总数的百分比', body)
                    else:
                        self.assertIn('—7—', body)
                        self.assertIn('21项指标', body)
                        self.assertIn('营养状态评价指标', body)


if __name__ == '__main__':
    unittest.main()
