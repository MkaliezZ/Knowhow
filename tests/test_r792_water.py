"""Verify the annual report separately from the V044 news item."""
from contextlib import closing
from decimal import Decimal, ROUND_HALF_UP
import hashlib
import json
import os
from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R792'
DATA = json.loads((HERE / 'water.json').read_bytes())
REPORT = DATA['report']
EVIDENCE = os.environ.get('R792_EVIDENCE')


def v044(path):
    row, = [r for r in json.loads(path.read_bytes()) if r['id'] == 'V044']
    return row


def percent(part, total):
    return str((Decimal(part) * 100 / Decimal(total)).quantize(Decimal('0.1'), rounding=ROUND_HALF_UP))


class Water(unittest.TestCase):
    def test_handout_matches_bulletin(self):
        text = (HERE / 'water.md').read_text(encoding='utf-8')
        rows = [line for line in text.splitlines() if line.startswith('|')][2:]
        for line, ref in zip(rows, DATA['uses'], strict=True):
            self.assertEqual(line.replace(' ', '').strip('|').split('|'),
                             [ref['area'], ref['agricultural'], ref['total']])
            self.assertIn(ref['agricultural_percent'] + '%', text)
        for entry in [DATA['resources'], *DATA['readings']]:
            self.assertIn(REPORT['url'] + '#page=' + str(entry['pdf']), text)
        self.assertIn(DATA['reference'], text)

    def test_sources_and_folios(self):
        news = v044(HERE / 'remaining.json')
        old = v044(HERE.parent / 'R748/geography.json')['teacher_comparison'][0]
        alt = v044(HERE.parent / 'R750/alternates.json')
        for key in ('id', 'subject', 'topic', 'reference', 'kind'):
            self.assertEqual(DATA[key], news[key])
        self.assertEqual(DATA['kind'], 'web')
        self.assertIsNone(DATA['printed'])
        self.assertIsNone(DATA['pdf'])
        self.assertIs(DATA['counts_as_original_page'], False)
        for key in ('title', 'author', 'publisher', 'version', 'copyright_leaf', 'isbn', 'sha256'):
            self.assertEqual(REPORT[key], old[key])
        self.assertEqual(REPORT['sha256'], alt['sources'][0]['sha256'])
        self.assertEqual(REPORT['url'] + '#page=6', old['url'])
        self.assertEqual(DATA['primary'], REPORT['url'] + '#page=27')
        self.assertEqual((REPORT['pages'], REPORT['bytes']), (42, 117829549))
        self.assertEqual([(r['printed'], r['pdf']) for r in DATA['readings']], [(22, 27), (23, 28), (24, 29)])
        for r, labels in zip(DATA['readings'], [('表9', '水资源一级区'), ('表10', '省级行政区'), ('图13', '图14')], strict=True):
            for label in labels:
                self.assertIn(label, r['locator'])
        self.assertEqual((DATA['resources']['printed'], DATA['resources']['pdf']), (1, 6))
        self.assertEqual(alt['questions'], DATA['questions']['report_overview'])

    def test_denominators_and_question_precision(self):
        self.assertEqual(DATA['unit'], '亿立方米')
        national, north, south = DATA['uses']
        for row, values in zip(DATA['uses'], [('全国', '3683.8', '5944.5', '62.0'),
                                               ('北方6区', '1962.9', '2728.5', '71.9'),
                                               ('南方4区', '1720.9', '3216.0', '53.5')], strict=True):
            self.assertEqual(tuple(row[k] for k in ('area', 'agricultural', 'total', 'agricultural_percent')), values)
            self.assertEqual(percent(row['agricultural'], row['total']), row['agricultural_percent'])
        for key in ('agricultural', 'total'):
            self.assertEqual(Decimal(north[key]) + Decimal(south[key]), Decimal(national[key]))
        parts = [Decimal(national[k]) for k in ('domestic', 'industrial', 'agricultural')]
        residual = Decimal(national['total']) - sum(parts)
        self.assertEqual(str(residual), national['ecological'])
        self.assertEqual(str(residual), '370.4')
        self.assertEqual(percent(residual, national['total']), '6.2')
        r = DATA['resources']
        self.assertEqual(Decimal(r['surface']) + Decimal(r['additional_ground']), Decimal(r['total']))
        self.assertEqual(percent(residual, r['total']), '1.4')
        overlap = Decimal(r['ground']) - Decimal(r['additional_ground'])
        self.assertEqual(str(overlap), '6910.3')

        geo = json.loads((ROOT / 'content/subjects/geography.json').read_bytes())
        topic, = [t for t in geo['topics'] if t['id'] == DATA['topic']]
        bank = {q['id']: q for q in geo['questions'] if q['topic'] == topic['id']}
        news, = [e for e in topic['editions'] if e['reference'] == DATA['reference']]
        overview, = [e for e in topic['editions'] if e['reference'] == v044(HERE.parent / 'R750/alternates.json')['reference']]
        self.assertEqual(news['diagnostic_questions'], DATA['questions']['news'])
        self.assertEqual(overview['diagnostic_questions'], DATA['questions']['report_overview'])
        a, b, c, d = [bank[q] for e in (news, overview) for q in e['diagnostic_questions']]
        self.assertEqual([q['transfer'] for q in (a, b, c, d)], [False, True, False, True])
        for q in (a, c):
            for key in ('surface', 'ground', 'additional_ground'):
                self.assertIn(r[key], q['prompt'])
        for q in (b, d):
            for number in (national['agricultural'], national['total'], r['total']):
                self.assertIn(number, q['prompt'])
        for key in ('domestic', 'industrial'):
            self.assertIn(national[key], d['prompt'])
        self.assertEqual(a['options'][a['correct']], r['surface'] + '＋' + r['additional_ground'])
        self.assertIn("3683.8÷5944.5约62.0%", b['options'][b['correct']])
        self.assertIn('当地分月', b['options'][b['correct']])
        self.assertEqual(c['options'][c['correct']], str(overlap))
        self.assertEqual(d['options'][d['correct']], '约' + percent(residual, national['total']) + '%')

    @unittest.skipUnless(EVIDENCE, 'Set R792_EVIDENCE to replay the complete Ministry PDF')
    def test_complete_pdf(self):
        self.assertEqual(REPORT['file'], 'water/report.pdf')
        path = Path(EVIDENCE) / REPORT['file']
        self.assertEqual(path.stat().st_size, REPORT['bytes'])
        with path.open('rb') as doc:
            self.assertEqual(hashlib.file_digest(doc, 'sha256').hexdigest(), REPORT['sha256'])
        try:
            import pypdfium2
        except ImportError:
            return  # Byte-for-byte identity still checked in a standard-library-only environment.
        with closing(pypdfium2.PdfDocument(path)) as doc:
            self.assertEqual(len(doc), REPORT['pages'])

            def text(leaf):
                with closing(doc[leaf - 1]) as page, closing(page.get_textpage()) as words:
                    return ''.join(words.get_text_range().split())

            self.assertIn(REPORT['isbn'], text(REPORT['copyright_leaf']))
            overview = text(DATA['resources']['pdf'])
            for key in ('surface', 'ground', 'additional_ground', 'total'):
                self.assertIn(DATA['resources'][key], overview)
            table9, table10, charts = [text(r['pdf']) for r in DATA['readings']]
            for i, footer, table in ((9, 22, table9), (10, 23, table10)):
                self.assertTrue(table.startswith(str(footer)))
                self.assertIn('表' + str(i) + '2025年', table)
                self.assertIn('全国4914.1773.8256.65944.5936.6953.7453.83683.8370.45944.5', table)
            self.assertIn('北方6区1846.7723.1158.72728.5321.0217.012.51962.9227.62728.5', table9)
            self.assertIn('南方4区3067.450.797.93216.0615.6736.7441.31720.9142.83216.0', table9)
            self.assertTrue(charts.startswith('24'))
            self.assertIn('图132025年省级行政区用水量组成', charts)
            self.assertIn('图141997—2025年全国用水量变化', charts)


if __name__ == '__main__':
    unittest.main()
