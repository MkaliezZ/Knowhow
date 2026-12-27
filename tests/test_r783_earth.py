"""Three separate reports, not pagination for the V049/V051/V056 web originals."""
from hashlib import sha256
import json
import os
from pathlib import Path
from statistics import median
import unittest

ROOT = Path(__file__).resolve().parents[1]
CACHE = os.environ.get('R783_EVIDENCE')


def read(path):
    return json.loads((ROOT / path).read_bytes())


ROWS = read('handoff/R783/earth.json')
PAGES = read('handoff/R783/pages.json')
# Index, print, PDF, supporting page, clause, standard print, correct options.
EXPECTED = {
    'V049': (6, 7, 8, [(1, 2)], '4.8', 22, [1, 0]),
    'V051': (6, 70, 70, [], '3.3', 20, [2, 1]),
    'V056': (9, 170, 188, [(16, 34)], '4.1', 21, [0, 2]),
}
BOOKS = {
    'gov/air.pdf': ('https://www.mee.gov.cn/hjzl/dqhj/cskqzlzkyb/202512/W020251231558902713253.pdf',
                    '0e441847787f9cc414c2bee400512b2d79c960c42f8d68bb6d0f962aff1e0b4d'),
    'us/assess.pdf': ('https://www.drought.gov/sites/default/files/2025-03/Drought-Assessment-Changing-Climate-Report-03-2023.pdf',
                      'cc8e934604c0b9c0be53a22ad52d61fb813a238c1ff99b4dc83cafc4899f56c7'),
    'us/nj01.pdf': ('https://pubs.usgs.gov/wdr/2001/nj-01-3/report.pdf',
                    '504dbdfbfad8936ab098b9534beac983b4f3550c3784b78248247e94cfd13d10'),
}


class GeographyReports(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        bank = read('content/subjects/geography.json')
        cls.topics = {t['id']: t for t in bank['topics']}
        cls.questions = {q['id']: q for q in bank['questions']}

    def test_reports_and_senior_questions(self):
        gaps = {r['id']: r for r in read('handoff/R782/remaining.json')}
        rules = read('content/standards/geography.json')['moe-senior-geography-2025']
        self.assertEqual([r['id'] for r in ROWS], list(EXPECTED))
        self.assertEqual([r['file'] for r in ROWS], list(BOOKS))
        self.assertEqual([p['id'] for p in PAGES], list(EXPECTED))
        for r, p in zip(ROWS, PAGES, strict=True):
            code = r['id']
            index, printed, pdf, support, section, page, answers = EXPECTED[code]
            topic = self.topics[r['topic']]
            for key in ('topic', 'reference', 'edition', 'volume', 'subject', 'kind', 'status'):
                self.assertEqual(r[key], gaps[code][key])
            self.assertIn(r['reference'], [e['reference'] for e in topic['editions'][:index]])
            self.assertEqual(p['original'], code)
            self.assertEqual((p['index'], p['printed'], p['pdf']), (index, printed, pdf))
            self.assertIs(r['counts_as_original_page'], False)
            self.assertIs(p['counts_as_original_page'], False)
            for key in ('topic', 'printed', 'pdf', 'sha256', 'questions', 'standard', 'section', 'grade'):
                self.assertEqual(r[key], p[key])
            base, digest = BOOKS[r['file']]
            self.assertEqual((p['reader'], r['sha256']), (base, digest))
            self.assertEqual(r['primary'], f'{base}#page={pdf}')
            self.assertEqual(p['reference'], r['primary'])
            self.assertEqual([(s['printed'], s['pdf']) for s in r['support']], support)
            for s in r['support']:
                self.assertEqual(s['url'], f"{base}#page={s['pdf']}")
            edition = topic['editions'][index]
            for key in ('grade', 'name', 'volume', 'band', 'unit', 'chapter', 'location', 'reference', 'reader'):
                self.assertEqual(edition[key], p[key])
            self.assertEqual([topic['grade'], p['topic_grade'], p['grade'], p['end_grade']], [12] * 4)
            ids = [f"{r['topic']}.r783-{code.lower()}-{k}" for k in ('basic', 'transfer')]
            self.assertEqual(edition['diagnostic_questions'], ids)
            self.assertEqual(p['questions'], ids)
            self.assertEqual(r['standard'], 'moe-senior-geography-2025')
            self.assertTrue(r['section'].endswith(' · ' + section))
            clause, = [c for c in rules if c['section'] == r['section']]
            self.assertIn(r['topic'], clause['topics'])
            self.assertEqual(clause['printed_pages'], [page])
            self.assertEqual(p['standard_pages'], [page])
            self.assertEqual(p['standard_reference'], clause['reference'])
            self.assertTrue(clause['reference'].endswith(f'#page={page + 3}'))
            for i, qid in enumerate(ids):
                q = self.questions[qid]
                self.assertEqual(clause['questions'].count(qid), 1)
                self.assertEqual((q['topic'], q['type'], q['correct']), (r['topic'], 'choice', answers[i]))
                self.assertIs(q['transfer'], bool(i))
                self.assertIs(q['textbook_only'], True)
                self.assertEqual(len(set(q['options'])), 3)

    def test_readings_and_classroom_examples(self):
        air, drought, river = [r['evidence'] for r in ROWS]
        pairs = [[self.questions[qid] for qid in p['questions']] for p in PAGES]
        def answer(q):
            return q['options'][q['correct']]

        self.assertEqual((air['month'], air['cities'], air['pm25_ug_m3'], air['heavy_or_worse_percent']),
                         ('2025-11', 339, 33.9, 0.7))
        self.assertIn('PM₂.₅', air['exclude_dust_from'])
        self.assertIn('重度及以上污染天数比例', air['retain_dust_in'])
        self.assertIn('33.9已扣除', answer(pairs[0][0]))
        self.assertIn('0.7%仍保留', answer(pairs[0][0]))
        self.assertIn('课堂设例', pairs[0][1]['prompt'])
        self.assertEqual(answer(pairs[0][1]), f'原口径{3/30:.0%}，扣除沙尘影响后约{(3-2)/30:.1%}')
        self.assertEqual(set(drought), {'meteorological', 'agricultural', 'hydrological'})
        self.assertIn('水源补给', answer(pairs[1][0]))
        self.assertIn('尚不能断定作物受损', answer(pairs[1][0]))
        self.assertIn('农业干旱迹象', answer(pairs[1][1]))
        self.assertIn('不能据此断定全流域', answer(pairs[1][1]))
        self.assertEqual((river['station'], river['figure']), ('01391500', 38))
        self.assertEqual(river['dates'], ['2001-07-17', '2001-07-18'])
        morning, evening = river['readings']
        self.assertEqual(morning, dict(hour=6, approx_mg_l=5, approx_saturation_percent=60))
        self.assertEqual(evening, dict(hour=18, approx_mg_l=11, saturation_above_percent=120))
        self.assertIn('图38估读', pairs[2][0]['prompt'])
        self.assertIn('未饱和，18时过饱和', answer(pairs[2][0]))
        self.assertIn('课堂规定', pairs[2][1]['prompt'])
        missed = sum(morning['approx_mg_l'] < 7 <= evening['approx_mg_l'] for _ in river['dates'])
        self.assertIn(f'少列{missed}天', answer(pairs[2][1]))

    @unittest.skipUnless(CACHE, 'R783_EVIDENCE 未指定')
    def test_pdf_pages_and_curves(self):
        import pypdfium2 as pdfium

        checks = [
            {1: ['中国环境监测总站', '2025年12月7日'],
             2: ['1一、339个城市', '重度及以上污染天数比例为0.7%', 'PM2.5平均浓度为33.9'],
             8: ['72.环境空气质量标准', 'PM10浓度、PM2.5浓度扣除沙尘天气影响', '重度及以上污染天数比例保留沙尘']},
            {1: ['OAR CPO 002', 'UPDATED MARCH 2025'],
             70: ['70 APPENDIX 1', 'winter runoff and percolation', 'crop damage',
                  'METEOROLOGICAL DROUGHT', 'AGRICULTURAL DROUGHT', 'HYDROLOGICAL DROUGHT']},
            {1: ['NJ-01-3'], 34: ['16 WATER RESOURCES DATA', 'recorded hourly', '01391500 (Saddle River at Lodi)'],
             188: ['170 PASSAIC RIVER BASIN', 'July, 2001', 'Figure 38.', '01391500 Saddle River at Lodi']},
        ]
        for row, markers in zip(ROWS, checks, strict=True):
            path = Path(CACHE) / row['file']
            self.assertEqual(path.stat().st_size, row['bytes'])
            digest = sha256()
            with path.open('rb') as source:
                for chunk in iter(lambda: source.read(1 << 20), b''):
                    digest.update(chunk)
            self.assertEqual(digest.hexdigest(), row['sha256'])
            with pdfium.PdfDocument(path) as doc:
                for number, words in markers.items():
                    text = ''.join(doc[number-1].get_textpage().get_text_bounded().split())
                    for word in words:
                        self.assertIn(word.replace(' ', ''), text)
                if row['id'] == 'V056':
                    self.check_chart(doc[187])

    def check_chart(self, page):
        # At width 850, Figure 38 ticks for July 17 and 18, 06:00 and 18:00.
        bitmap = page.render(scale=850 / page.get_width(), grayscale=True)
        def ordinate(x, start, stop):
            ys = [y for y in range(start, stop)
                  if any(bitmap.buffer[y * bitmap.stride + x + dx] < 180 for dx in (-1, 0, 1))]
            self.assertTrue(ys)
            return median(ys)

        for x, morning in ((329, True), (419, False), (510, True), (601, False)):
            # Axes run from 2 to 14 mg/L and from 35 to 175 percent.
            oxygen = 2 + (320 - ordinate(x, 220, 300)) * 12 / (320 - 201)
            saturation = 35 + (460 - ordinate(x, 364, 449)) * 140 / (460 - 345)
            self.assertAlmostEqual(oxygen, 5 if morning else 11, delta=0.5)
            if morning:
                self.assertAlmostEqual(saturation, 60, delta=6)
            else:
                self.assertGreater(saturation, 120)


if __name__ == '__main__':
    unittest.main()
