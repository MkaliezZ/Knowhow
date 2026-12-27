"""V038 · Distinguish two official notices, two Xinhua renderings and a newspaper digest."""
from hashlib import sha256
import html
import json
import os
from pathlib import Path
import re
import unittest


ROOT = Path(__file__).resolve().parents[1]
LOCAL = os.getenv('R776_EVIDENCE')
DATA = json.loads((ROOT / 'handoff/R776/china.json').read_bytes())
BOOK, SOURCES = DATA['book'], DATA['sources']
# Only the variant characters in the three attributed passages.
SIMPLIFY = str.maketrans('駕駛飛機闖釣魚島領駐華館橫嚴權動實採類發將堅決維護國關論顛負責屬嶼進驅離當們約複雜勢釁徑帶來穩響係繼續艦時現於對並載違開執',
                         '驾驶飞机闯钓鱼岛领驻华馆横严权动实采类发将坚决维护国关论颠负责属屿进驱离当们约复杂势衅径带来稳响系继续舰时现于对并载违开执')


def compact(text):
    return re.sub(r'\s+', '', text)


def paragraph(key, marker):
    raw = (Path(LOCAL) / 'china' / SOURCES[key]['file']).read_text(encoding='utf-8')
    spans = re.findall(r'<p\b[^>]*>(.*?)</p>', raw, re.S)
    result, = [compact(html.unescape(re.sub('<[^>]*>', '', s))) for s in spans if marker in s]
    return result


def digest(text):
    return len(text), sha256(text.encode()).hexdigest()


class China(unittest.TestCase):
    def test_originals_and_publication(self):
        prior = {r['id']: r for r in json.loads((ROOT / 'handoff/R775/remaining.json').read_bytes())}
        history = json.loads((ROOT / 'handoff/R758/geography.json').read_bytes())[0]
        self.assertEqual((DATA['id'], DATA['reference']), ('V038', prior['V038']['reference']))
        self.assertIs(DATA['counts_as_original_page'], False)
        self.assertEqual(SOURCES['mfa']['title'], history['title'])
        self.assertEqual(SOURCES['xinmirror']['title'], history['title'])
        self.assertEqual(SOURCES['xinhua']['title'], history['title'].replace('司长刘劲松', '负责人'))
        for field in ('url', 'sha256'):
            self.assertEqual(SOURCES['xinmirror'][field], history['comparison'][field])
        for field in ('characters', 'sha256'):
            self.assertEqual(DATA['same_text'][field], history['same_text'][field])
        for code, key in [('V038', 'mfa'), ('V043', 'mofa_archived')]:
            old = prior[code]['sources'][0]
            self.assertEqual(prior[code]['topic'], DATA['topic'])
            self.assertEqual(SOURCES[key]['url'], old['url'].split('#')[0])
            self.assertEqual(SOURCES[key]['sha256'], old['sha256'])
        self.assertEqual(SOURCES['mofa_archived']['reference'], prior['V043']['reference'])
        for item in [DATA, *SOURCES.values()]:
            self.assertEqual((item['printed'], item['pdf']), (None, None))
        self.assertEqual({key: row['date'][:10] for key, row in SOURCES.items()},
                         {key: '2025-05-03' if key in ('ccgmirror', 'mofa_archived') else '2025-05-04'
                          for key in ['mfa', 'xinmirror', 'xinhua', 'ccgmirror', 'modmirror', 'mofa_archived']})
        self.assertEqual((BOOK['date'], BOOK['printed'], BOOK['pdf']), ('2025-05-06', 1, 1))
        self.assertIn('菲律賓版', BOOK['edition'])
        self.assertEqual(BOOK['reference'], BOOK['url'] + '#page=1')
        self.assertEqual(BOOK['sha256'], '93e479989335f25bc953b62daef8725bdf7bec516c6da2d8b6521f010d5e0fe7')
        self.assertEqual([(r['source'], r['characters']) for r in DATA['comparison']],
                         [('mfa', 89), ('modmirror', 165), ('ccgmirror', 155)])

    @unittest.skipUnless(LOCAL, 'R776_EVIDENCE 可核对六份网页及报纸 PDF')
    def test_source_bytes_and_attribution(self):
        for key, src in {**SOURCES, 'book': BOOK}.items():
            raw = (Path(LOCAL) / 'china' / src['file']).read_bytes()
            self.assertEqual((len(raw), sha256(raw).hexdigest()), (src['bytes'], src['sha256']), key)
            if key == 'book':
                continue
            text = html.unescape(raw.decode())
            self.assertIn(src['title'], text)
            self.assertIn('May 3, 2025' if key == 'mofa_archived' else src['date'], text)
            if key.endswith('mirror'):
                self.assertIn('来源：' + src['credit'].split('来源为')[1], text)
        self.assertIn('helicopter', paragraph('mofa_archived', 'helicopter'))
        self.assertIn('onthesamedayintheafternoon', paragraph('mofa_archived', 'Following'))
        original, wire = (paragraph(k, '横地晃') for k in ('mfa', 'xinhua'))
        self.assertEqual(original, paragraph('xinmirror', '横地晃'))
        self.assertTrue(original.startswith('2025年5月4日'))
        self.assertEqual(wire, '新华社北京5月4日电' + original.removeprefix('2025年'))
        data = DATA['same_text']
        self.assertEqual(digest(original), (data['characters'], data['sha256']))
        self.assertEqual(digest(wire), (data['wire_characters'], data['wire_sha256']))

    @unittest.skipUnless(LOCAL, '设置 R776_EVIDENCE 并安装 pypdfium2 可逐段核对原页')
    def test_newspaper_passages(self):
        try:
            import pypdfium2
        except ImportError:
            self.skipTest('pypdfium2 unavailable')
        with pypdfium2.PdfDocument(str(Path(LOCAL) / 'china' / BOOK['file'])) as pdf:
            self.assertEqual(len(pdf), 1)
            page = pdf[0].get_textpage()
            lines = page.get_text_bounded().splitlines()
            x0, y0, x1, y1 = BOOK['region_pt']
            article = compact(page.get_text_bounded(left=x0, bottom=y0, right=x1, top=y1))
        self.assertIn('12025年5月6日（星期二）', compact(''.join(lines[:4])))
        self.assertEqual(digest(article), (BOOK['characters'], BOOK['text_sha256']))
        self.assertTrue(article.startswith(compact(BOOK['title']) + '香港文匯報訊據新華社報道'))
        for row in DATA['comparison']:
            start, stop = row['pdf_lines']
            printed = compact(''.join(lines[start-1:stop]))
            self.assertIn(printed, article)
            excerpt = re.sub('[^一-鿿0-9]', '', printed[printed.index(row['start_print']):])
            web = paragraph(row['source'], row['start_web'])
            source = re.sub('[^一-鿿0-9]', '', web[web.index(row['start_web']):])
            self.assertEqual(digest(excerpt), (row['characters'], row['print_sha256']))
            self.assertEqual(digest(source), (row['characters'], row['normalized_sha256']))
            self.assertEqual(excerpt.translate(SIMPLIFY), source)


if __name__ == '__main__':
    unittest.main()
