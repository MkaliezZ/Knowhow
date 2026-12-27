"""V078. R773_EVIDENCE checks the three originals, plus PDF wording with pypdfium2."""
from hashlib import sha256
from html import unescape
import json
import os
from pathlib import Path
import re
import unittest


ROOT = Path(__file__).resolve().parents[1]
LOCAL = os.environ.get('R773_EVIDENCE')
DATA = json.loads((ROOT / 'handoff/R773/ias.json').read_bytes())
ORIGINAL, EU, UK, CHECK = (DATA[k] for k in ('original', 'eu', 'uk', 'comparison'))


def normalize(text):
    text = text.translate(str.maketrans({'‑': '-', '‐': '-', '’': "'", '\xad': None}))
    return ' '.join(text.split())


class IAS7(unittest.TestCase):
    def test_foundation_web_and_adopted_editions(self):
        self.assertEqual(DATA['id'], 'V078')
        old, = (x for x in json.loads((ROOT / 'handoff/R771/remaining.json').read_bytes()) if x['id'] == 'V078')
        self.assertEqual((DATA['topic'], ORIGINAL['url'], ORIGINAL['name'], ORIGINAL['volume']),
                         (old['topic'], old['reference'], old['edition'], old['volume']))
        self.assertEqual((old['kind'], ORIGINAL['printed'], ORIGINAL['pdf']), ('web', None, None))
        bank = json.loads((ROOT / 'content/subjects/politics.json').read_bytes())
        topic, = (t for t in bank['topics'] if t['id'] == DATA['topic'])
        web, = (e for e in topic['editions'] if e['reference'] == ORIGINAL['url'])
        self.assertEqual((web['name'], web['volume'], web['grade']), (old['edition'], old['volume'], 12))
        self.assertNotIn('印刷', web['location'])
        self.assertEqual(EU['url'], 'https://publications.europa.eu/resource/cellar/'
                         '882e51fa-5c06-11ee-9220-01aa75ed71a1.0006.01/DOC_1')
        self.assertEqual(EU['reader'], 'https://eur-lex.europa.eu/eli/reg/2023/1803/oj/eng')
        self.assertEqual(UK['url'], 'https://media.endorsement-board.uk/documents/'
                         'IAS_7_-_Statement_of_Cash_Flows_2024.pdf')
        self.assertEqual(UK['reader'], 'https://www.endorsement-board.uk/standards/text-by-standard/text-by-standard-2024/')
        for item, date, label, pages in [(EU, '2023-09-26', 'L 237/45', [42, 45, 46]),
                                         (UK, '2024-03-15', '8', [2, 8, 9])]:
            self.assertEqual((item['published'], item['label'], item['printed'], item['pdf']),
                             (date, label, pages[1], pages[1]))
            self.assertEqual([(p['printed'], p['pdf']) for p in item['pages']], [(n, n) for n in pages])
            self.assertIn('IAS 7', item['volume'])
        self.assertIn('IFRS 18', DATA['limit'])
        self.assertEqual(CHECK['chars'], 2030)
        self.assertEqual([(r['clause'], r['eu'], r['uk'], r['chars']) for r in CHECK['parts']],
                         [('18(b)', 45, 8, 276), ('20(a)', 45, 9, 84), ('20(b)', 45, 9, 159), ('20(c)', 45, 9, 85)])
        hashes = ''.join(r['sha256'] for r in [ORIGINAL, EU, UK, CHECK, *CHECK['parts']])
        self.assertEqual(sha256(hashes.encode()).hexdigest(),
                         '828f86a547744bffde343977795e5f0ba9232ab4fa55cf865887f4e324f656ce')

    @unittest.skipUnless(LOCAL, 'R773_EVIDENCE=target/R773')
    def test_original_files(self):
        for item, filename in [(ORIGINAL, 'main/V078'), (EU, 'ias/eu.pdf'), (UK, 'ias/uk.pdf')]:
            self.assertEqual(sha256((Path(LOCAL) / filename).read_bytes()).hexdigest(), item['sha256'], filename)

    @unittest.skipUnless(LOCAL, 'R773_EVIDENCE=target/R773')
    def test_english_paragraphs(self):
        try:
            import pypdfium2
        except ImportError:
            self.skipTest('PDF text replay requires pypdfium2')
        texts = []
        for item, stem in [(EU, 'eu'), (UK, 'uk')]:
            pages = {}
            with pypdfium2.PdfDocument(Path(LOCAL) / f'ias/{stem}.pdf') as doc:
                self.assertEqual(len(doc), 992 if item is EU else 18)
                for source in item['pages']:
                    n = source['pdf']
                    body = normalize(doc[n-1].get_textpage().get_text_bounded())
                    if item is EU:
                        self.assertIn(f'L 237/{n}', body)
                        self.assertIn('26.9.2023', body)
                        body = re.sub(r'(?:26\.9\.2023|L 237/\d+) Official Journal of the European Union .* EN$', '', body)
                    else:
                        head = (f'{n} UK-adopted international accounting standards International Accounting '
                                'Standard 7 Statement of Cash Flows ')
                        self.assertTrue(body.startswith(head))
                        body = body.removeprefix(head)
                    pages[n] = body
            first, second, third = pages.values()
            self.assertIn('INTERNATIONAL ACCOUNTING STANDARD 7' if item is EU else '1 January 2024', first)
            self.assertIn(DATA['section'].lower(), second.lower())
            self.assertEqual(third.startswith('Alternatively,'), item is EU)
            both = normalize(second + ' ' + third)
            text = both[both.index('18 An entity'):both.lower().index('reporting cash flows from investing')].strip()
            texts.append(text)
            self.assertEqual((len(text), sha256(text.encode()).hexdigest()), (CHECK['chars'], CHECK['sha256']))
            starts = [text.index('(b) the indirect')]
            starts += [text.index(f'({x})', text.index('20 Under')) for x in 'abc']
            ends = [text.index('19 Entities'), *starts[2:], text.index('Alternatively,')]
            for a, b, part in zip(starts, ends, CHECK['parts'], strict=True):
                segment = text[a:b].strip()
                self.assertIn(segment, pages[part[stem]])
                self.assertEqual((len(segment), sha256(segment.encode()).hexdigest()), (part['chars'], part['sha256']))
        self.assertEqual(*texts)
        html = (Path(LOCAL) / 'main/V078').read_text(encoding='utf-8')
        summary, = re.findall(r'<li>(the indirect method, whereby .*?)</li>', html)
        clause = texts[0].split('(b) ', 1)[1].split(' 19 Entities', 1)[0]
        self.assertIn('payments, and', clause)
        self.assertEqual(normalize(unescape(summary)), clause.replace('payments, and', 'payments and'))
        self.assertIn('operating profit or loss subtotal', html)


if __name__ == '__main__':
    unittest.main()
