"""Compare the domestic People's Daily pages with the wire text and two web registrations."""
from hashlib import sha256
from html import unescape
import json
import os
from pathlib import Path
import re
import unittest

from r761_placements import before_r788

ROOT = Path(__file__).resolve().parents[1]
HANDOFF = ROOT / 'handoff'
# Year, Xinhua HTML line, newspaper HTML line, offset in normalized PDF, character count.
ENTRIES = {
    'V065': [('1949年10月1日', 338, 294, 1712, 383), ('1956年1月15日', 415, 371, 8319, 94)],
    'V074': [('1978年12月18日至22日', 559, 170, 7701, 273)],
}
# Day, domestic page, overseas page, SHA-256 of the domestic PDF and digital article.
PAPERS = {
    'V065': (28, 7, 11, '7aa33609cefededf2d7c28441a44bed146705a2a35018fba3ce549f841cecb3a',
             '936a01e5b4d15595b0d1bff0e9e63647b64c211b8352d3748a55ff1bf5f7f39f'),
    'V074': (29, 6, 4, '5ea8803b88309e7db33301e7d70e33c312958817ec864d282ea6fc86b738ee4f',
             'bd334dc74fae047f2ab33290300889e445ae692599ab2e4441df043506a08205'),
}
DECEMBER = '574cebbb1f6f2c1e9667e0adff9ebd1a3104509f7fb48f8a07c660d277840113'


def read(name):
    return json.loads((HANDOFF / name).read_bytes())


def clean(line):
    return ''.join(unescape(re.sub(r'<[^>]+>', '', line)).split())


class DomesticPages(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = read('R778/events.json')

    def test_editions(self):
        self.assertEqual([r['id'] for r in self.rows], list(PAPERS))
        gaps = {r['id']: r for r in read('R777/remaining.json')}
        earlier = {r['id']: r for r in read('R756/alternates.json')}
        wire = next(r for r in read('R767/comparisons.json') if r['id'] == 'V065')['sources'][1]
        topics = {t['id']: t for t in json.loads((ROOT / 'content/subjects/politics.json').read_bytes())['topics']}
        for row in self.rows:
            code, paper = row['id'], row['paper']
            day, page, overseas, pdf_hash, html_hash = PAPERS[code]
            for key in ('topic', 'edition', 'volume', 'reference'):
                self.assertEqual(row[key], gaps[code][key])
            self.assertIsNone(row['printed'])
            self.assertIs(row['counts_as_original_page'], False)
            self.assertEqual(row['sha256'], gaps[code]['sources'][0]['sha256'])
            self.assertEqual(row['sha256'] is None, code == 'V065')
            self.assertEqual((row['wire']['url'], row['wire']['sha256']), (wire['url'], wire['sha256']))
            self.assertEqual((paper['name'], paper['edition'], paper['date'], paper['printed'], paper['pdf']),
                             ('人民日报', '国内版', f'2021-06-{day}', page, 1))
            base = 'https://paper.people.com.cn'
            self.assertEqual(paper['url'], f'{base}/rmrb/images/2021-06/{day}/0{page}/rmrb202106{day}0{page}.pdf')
            self.assertEqual(paper['html'], f'{base}/rmrbwap/html/2021-06/{day}/nw.D110000renmrb_202106{day}_1-0{page}.htm')
            self.assertEqual((paper['sha256'], paper['html_sha256']), (pdf_hash, html_hash))
            self.assertIn(f'第{page}版', paper['locator'])
            self.assertIn(f'海外版第{overseas}版', row['decision'])
            old = earlier[code]
            self.assertEqual((old['topic'], old['printed'], old['questions']), (row['topic'], overseas, row['questions']))
            topic = topics[row['topic']]
            self.assertEqual(topic['grade'], 10)
            original, = [e for e in before_r788(topic) if (e['name'], e['volume']) == (row['edition'], row['volume'])]
            self.assertEqual(original['reference'], row['reference'])
            self.assertFalse(original.get('diagnostic_questions'))
            paired, = [e for e in topic['editions'] if e.get('diagnostic_questions') == row['questions']]
            self.assertIn('海外版', paired['name'])
            self.assertEqual(paired['reference'], old['reference'])

    def test_entry_digests_and_punctuation(self):
        records = next(r for r in read('R767/comparisons.json') if r['id'] == 'V065')['matches']
        dec = next(r for r in read('R756/newspapers.json') if r['id'] == 'V074')['entry']
        prior = {'V065': [m['sha256'] for m in records], 'V074': [dec['sha256']]}
        for row in self.rows:
            code = row['id']
            entries = row['matches']
            self.assertEqual([(e['date'], e['wire_line'], e['html_line'], e['pdf_offset'], e['characters'])
                              for e in entries], ENTRIES[code])
            self.assertEqual([e['sha256'] for e in entries], prior[code])
            self.assertEqual([e['paper_sha256'] for e in entries], prior[code] if code == 'V065' else [DECEMBER])
            for e in entries:
                self.assertEqual(e['differences'], [] if code == 'V065' else [{'offset': 6, 'wire': '－', 'paper': '—'}])

    @unittest.skipUnless(os.environ.get('R778_EVIDENCE'), 'Set R778_EVIDENCE=target/R778 for PDF and HTML replay')
    def test_local_originals(self):
        import pypdfium2 as pdfium
        path = Path(os.environ['R778_EVIDENCE']) / 'cpc'

        def local(file, digest):
            raw = (path / file).read_bytes()
            self.assertEqual(sha256(raw).hexdigest(), digest, file)
            return raw

        for row in self.rows:
            code, paper = row['id'], row['paper']
            day, page = PAPERS[code][:2]
            stem = f'rmrb{day}0{page}'
            wire = local('xinhua.html', row['wire']['sha256']).decode().splitlines()
            self.assertEqual(clean(wire[86]), '新华社北京6月27日电')
            self.assertEqual(clean(wire[89]), '中共中央党史和文献研究院')
            article = local(stem + '.html', paper['html_sha256']).decode().splitlines()
            self.assertIn(f'2021年06月{day}日', article[40])
            with pdfium.PdfDocument(local(stem + '.pdf', paper['sha256'])) as pdf:
                self.assertEqual(len(pdf), 1)
                leaf = pdf[0]
                text = ''.join(leaf.get_textpage().get_text_bounded().split())
            self.assertIn(f'2021年6月{day}日', text[:21])
            self.assertIn('7要闻' if day == 28 else '要闻6', text[:21])
            for match in row['matches']:
                source = clean(wire[match['wire_line'] - 1])
                published = clean(article[match['html_line'] - 1])
                self.assertEqual(len(source), match['characters'])
                self.assertEqual(len(source), len(published))
                self.assertEqual(sha256(source.encode()).hexdigest(), match['sha256'])
                self.assertEqual(sha256(published.encode()).hexdigest(), match['paper_sha256'])
                self.assertEqual(text.count(published), 1)
                self.assertEqual(text.index(published), match['pdf_offset'])
                self.assertEqual([dict(offset=i, wire=a, paper=b) for i, (a, b) in enumerate(zip(source, published))
                                  if a != b], match['differences'])
                if code == 'V074':
                    ndrc = local('ndrc.html', row['sha256']).decode().splitlines()
                    self.assertIn('发布时间：2021/06/28', ndrc[57])
                    timeline = clean(ndrc[67])
                    start = timeline.index('12月18日－22日', timeline.index('1978年'))
                    self.assertEqual(timeline[start:timeline.index('12月23日', start)], source)


if __name__ == '__main__':
    unittest.main()
