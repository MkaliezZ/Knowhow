"""A1042 belongs to the Foundation's 2021 Part A. The overview remains unpaginated."""
from hashlib import sha256
from html import unescape
import json
import os
from pathlib import Path
import re
import unittest

from check_r778_sessions import records
from page_reference import page_numbers


HERE = Path(__file__).resolve().parents[1] / 'handoff/R778'
LOCAL = os.environ.get('R778_EVIDENCE')
EVIDENCE = json.loads((HERE / 'ias.json').read_bytes())
ORIGINAL = EVIDENCE['source']
OTHER = EVIDENCE['other']
MATCH = EVIDENCE['match']


def normalized(t):
    return ' '.join(t.translate(str.maketrans({'‑': '-', '‐': '-', '’': "'", '\xad': None})).split())


def digest(t):
    return sha256(t.encode()).hexdigest()


class CashFlow(unittest.TestCase):
    def test_original_volume_and_web_record(self):
        old = json.loads((HERE.parent / 'R777/remaining.json').read_bytes())
        prior, = [r for r in old if r['id'] == 'V078']
        live, = json.loads((HERE / 'pages.json').read_bytes())
        self.assertEqual((prior['topic'], prior['edition'], prior['volume']),
                         (live['topic'], live['name'], live['volume']))
        self.assertEqual(prior['reference'], EVIDENCE['reference'])
        self.assertEqual((EVIDENCE['printed'], EVIDENCE['pdf']), (None, None))
        self.assertEqual(ORIGINAL['pdf_title'], 'IAS 7 – 2021 Issued IFRS Standards (Part A)')
        self.assertEqual(ORIGINAL['url'], 'https://moodle2.units.it/pluginfile.php/855480/'
                         'mod_resource/content/1/ias-7-statement-of-cash-flows.pdf')
        self.assertEqual(ORIGINAL['sha256'], 'a4c9fd097bf87f71875d868f23656d6dd5d9ce3941d0ce632028154f5c8c1893')
        self.assertEqual(OTHER['sha256'], '1c9049128db65be5ec6c6b6c5c75abe5752a09f63a3d5de0352885577d695009')
        for book, labels in [(ORIGINAL, ['A1035', 'A1042', 'A1043']), (OTHER, ['A1039', 'A1046', 'A1047'])]:
            self.assertEqual([(s['pdf'], s['printed']) for s in book['locators']], list(zip((1, 8, 9), labels)))
        self.assertEqual(live['reference'], ORIGINAL['url'] + '#page=8')
        self.assertEqual((live['printed'], live['leaf'], page_numbers(live)), ('A1042', 8, ('A1042', '')))
        self.assertEqual(live['sources'][0]['sha256'], ORIGINAL['sha256'])
        self.assertEqual(live['cover_sources'][0]['printed'], 'A1035')
        self.assertIn('第18(a)、(b)段', live['location'])
        self.assertIn('2021年版', live['location'])
        archived = json.loads((HERE.parent / 'R773/ias.json').read_bytes())['comparison']
        self.assertEqual((MATCH['chars'], MATCH['sha256']), (2030, archived['sha256']))
        a, b = MATCH['parts']
        self.assertEqual((a['clause'], a['web_chars'], a['print_chars']), ('18(a)', 105, 105))
        self.assertEqual(a['web_sha256'], a['print_sha256'])
        self.assertEqual((b['clause'], b['web_chars'], b['print_chars']), ('18(b)', 271, 272))
        self.assertNotEqual(b['web_sha256'], b['print_sha256'])

    def test_questions(self):
        cases, bank = records()
        self.assertEqual((len(cases), len(bank)), (2, 4))
        basic, transfer = [next(q for key, q in bank.items() if key.endswith('v078-' + suffix))
                           for suffix in ('basic', 'transfer')]
        self.assertEqual(basic['options'][basic['correct']], '甲用直接法，乙用间接法')
        self.assertEqual(70 + 10 - 40, (90 - 40) - (90 - 70) + 10)
        self.assertIn('70＋10－40', transfer['options'][transfer['correct']])
        self.assertIn('50－20＋10', transfer['options'][transfer['correct']])
        for q in (basic, transfer):
            self.assertIn('2021年版 IAS 7 第18段', q['prompt'])
        chart, lake = [next(q for key, q in bank.items() if key.endswith('v048-' + suffix))
                       for suffix in ('basic', 'transfer')]
        figures = json.loads((HERE / 'water.json').read_bytes())['figures']
        west, = [v for v in figures[1]['rows'] if v['name'] == '西南诸河']
        self.assertIn(f"{100-west['good']-west['poor']:.1f}%", chart['options'][chart['correct']])
        for name in ['滇池', '太湖']:
            values, = [v for v in figures[2]['rows'] if v['name'] == name]
            now, prior = values['index']
            self.assertIn(f'{name}指数降低{prior-now:.1f}' if name == '滇池' else f'{name}降低{prior-now:.1f}',
                          lake['options'][lake['correct']])
            self.assertEqual(*values['quality'])

    if LOCAL:
        def test_replay_issued_text_and_summary(self):
            import pypdfium2 as pdf
            root = Path(LOCAL) / 'main'
            raw = (root / 'V078.html').read_bytes()
            self.assertEqual(sha256(raw).hexdigest(), EVIDENCE['sha256'])
            html = raw.decode().replace('<span>', '').replace('</span>', '')
            web = [normalized(unescape(x)) for x in re.findall(r'<li>(the (?:in)?direct method, whereby .*?)</li>', html)]
            self.assertIn('operating profit or loss subtotal', html)
            self.assertEqual(len(web), 2)
            for doc, file in [(ORIGINAL, 'book2.pdf'), (OTHER, 'book3.pdf')]:
                path = root / file
                self.assertEqual(sha256(path.read_bytes()).hexdigest(), doc['sha256'])
                with pdf.PdfDocument(path) as d:
                    self.assertEqual(len(d), 18)
                    self.assertEqual(d.get_metadata_dict()['Title'], doc.get('pdf_title', doc.get('title')))
                    pages = []
                    for pos in doc['locators']:
                        text = normalized(d[pos['pdf'] - 1].get_textpage().get_text_bounded())
                        self.assertIn(pos['printed'], text[-38:])
                        self.assertIn('IFRS Foundation', text[-38:])
                        pages.append(text)
                title, first, second = pages
                self.assertTrue(title.startswith('IAS 7 Statement of Cash Flows'))
                first = first.split('Reporting cash flows from operating activities ')[1].split(' 17 18 19 IAS 7')[0]
                second = second.split(' Reporting cash flows from investing')[0]
                self.assertTrue(second.startswith('Under the indirect method'))
                whole = ('18 ' + first.replace(' Entities are encouraged', ' 19 Entities are encouraged')
                         + ' 20 ' + second)
                self.assertEqual((len(whole), digest(whole)), (MATCH['chars'], MATCH['sha256']))
                a, b = first.split(' (a) ')[1].split(' Entities are encouraged')[0].split(' (b) ')
                self.assertEqual(web, [a, b.replace('payments, and', 'payments and')])
                for row, phrase, online in zip(MATCH['parts'], [a, b], web, strict=True):
                    self.assertEqual(row['print_sha256'], digest(phrase))
                    self.assertEqual(row['web_sha256'], digest(online))


if __name__ == '__main__':
    unittest.main()
