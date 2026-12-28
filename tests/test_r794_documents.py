"""R794 · 版本及发言对象核对，年鉴页不转记到三份网页。"""
from hashlib import sha256
from html import unescape
import json
import os
from pathlib import Path
import re
import unittest

ROOT = Path(__file__).resolve().parents[1]
EVIDENCE = os.environ.get('R794_EVIDENCE')


def load(name):
    return json.loads((ROOT / 'handoff' / name).read_bytes())


ROWS = load('R794/documents.json')


def clean(text):
    return unescape(re.sub(r'<[^>]*>', '', text)).strip()


def digest(text):
    return sha256(text.encode('utf-8')).hexdigest()


class DocumentSources(unittest.TestCase):
    def test_separate_sources(self):
        old = {r['id']: r for r in load('R792/remaining.json')}
        anchors = {r['id']: r for r in load('R788/anchors.json')}
        self.assertEqual([r['id'] for r in ROWS], ['V034', 'V038', 'V043'])
        for r in ROWS:
            code = r['id']
            self.assertEqual(old[code]['kind'], 'web')
            self.assertEqual(r['reference'], old[code]['reference'])
            for key in ('topic', 'questions', 'reference'):
                self.assertEqual(r[key], anchors[code][key])
            self.assertEqual((r['printed'], r['pdf']), (None, None))
            self.assertIs(r['counts_as_original_page'], False)
            for s in r['sources']:
                self.assertRegex(s['sha256'], '^[0-9a-f]{64}$')
                self.assertTrue(s['locator'])
                self.assertRegex(s['file'], r'^documents/[a-zA-Z0-9-]+(?:\.pdf)?$')
                if not s['file'].endswith('.pdf'):
                    self.assertEqual((s['printed'], s['pdf']), (None, None))
                if EVIDENCE:
                    raw = (Path(EVIDENCE) / s['file']).read_bytes()
                    self.assertEqual(sha256(raw).hexdigest(), s['sha256'], s['file'])

    def test_rutgers_body(self):
        guide = load('R776/history.json')
        self.assertEqual(ROWS[0]['authors'], guide['authors'])
        sources = ROWS[0]['sources']
        self.assertEqual(sources[1]['sha256'], sources[2]['sha256'])
        self.assertEqual([s['characters'] for s in sources], [12616, 12616, 12616, 12617])
        self.assertEqual([s['body_sha256'] for s in sources], [
            '8367a5e971b4978c78b4aa3b26c2f4cdcffb23e48a2ae6a23e91e594e52a2de1'] * 3 +
            ['cf6dd9436e1c898f01dc67982d4f4e60fe13f6a473f08a245b7dd4589fd9656c'])
        for key, s in zip(('guide2005', 'print2005', 'print2007', 'current'), sources, strict=True):
            d = guide['documents'][key]
            self.assertEqual(s['url'].replace('id_/http:', '/http:'), d.get('snapshot', d['url']))
            if not EVIDENCE:
                continue
            text = (Path(EVIDENCE) / s['file']).read_text(encoding='utf-8')
            if key == 'guide2005':
                self.assertIn('href="writingguideprint.htm"', text)
            norm = re.sub('[^a-z0-9]', '', clean(text).lower())
            self.assertIn('mattmatsudaandjohngillis', norm)
            end = 'otheracademicprogramsoftheuniversity'
            body = norm[norm.index('purposethepurposeofthisguide'):norm.index(end) + len(end)]
            self.assertEqual((len(body), digest(body)), (s['characters'], s['body_sha256']))
            self.assertEqual(digest(body.replace('roommates', 'roomates')), sources[0]['body_sha256'])

    def test_mfa_dates(self):
        cn, en = ROWS[1]['sources']
        self.assertEqual(cn['sha256'], load('R776/china.json')['sources']['mfa']['sha256'])
        self.assertEqual(cn['url'], ROWS[1]['reference'].split('#')[0])
        self.assertEqual(en['url'], 'https://www.mfa.gov.cn/eng/xw/wjbxw/202505/t20250505_11615538.html')
        if EVIDENCE:
            for s, date, words in [(cn, '2025-05-04 15:01', ('2025年5月4日', '刘劲松', '横地晃')),
                                   (en, 'May 04, 2025 18:05', ('May 4, 2025', 'Liu Jinsong', 'Yokochi Akira'))]:
                raw = (Path(EVIDENCE) / s['file']).read_text(encoding='utf-8')
                self.assertIn(date, clean(raw))
                if s is en:
                    self.assertIn('name="PubDate" content="2025-05-04"', raw)
                for word in words:
                    self.assertIn(word, clean(raw.splitlines()[s['lines'][0] - 1]))

    def test_two_announcements_one_yearbook(self):
        first_en, first_ja, later_en, later_ja, asia, events = sources = ROWS[2]['sources']
        for s in sources:
            self.assertRegex(s['url'], '^https://warp[.]ndl[.]go[.]jp/20260908/[0-9]{14}/')
            self.assertTrue(s['url'].split('#')[0].endswith('/' + s['original']))
        self.assertEqual([s['original'].split('/')[-1] for s in sources[:4]],
                         ['pressite_000001_01228.html', 'pressit_000001_02097.html',
                          'pressite_000001_01230.html', 'pressit_000001_02098.html'])
        for s, tail, printed, pdf in [(asia, '2_2', 40, 14), (events, '11', 361, 3)]:
            self.assertTrue(s['url'].endswith(f'/bluebook/2026/pdf/pdfs/{tail}.pdf#page={pdf}'))
            self.assertEqual((s['printed'], s['pdf']), (printed, pdf))
        for s, old in zip((first_en, first_ja), load('R792/geography.json')['sources'], strict=True):
            self.assertEqual(s['original'], old['original'])
            if EVIDENCE:
                lines = (Path(EVIDENCE) / s['file']).read_text(encoding='utf-8').splitlines()
                self.assertEqual([digest(clean(lines[i - 1])) for i in s['lines']], old['paragraph_sha256'])
        if EVIDENCE:
            for s, words in [(later_en, ('Funakoshi', 'Wu Jianghao', 'reiterated')),
                             (later_ja, ('船越', '呉江浩', '重ねて'))]:
                lines = (Path(EVIDENCE) / s['file']).read_text(encoding='utf-8').splitlines()
                for word in words:
                    self.assertIn(word, clean(lines[s['lines'][0] - 1]))
            import pypdfium2 as pdfium
            for s, words in [(asia, ('5月には', 'ヘリコプター1機', '040DIPLOMATICBLUEBOOK2026')),
                             (events, ('5月', '3尖閣諸島', '駐日中国大使に対し、重ねて', '外交青書2026361'))]:
                with pdfium.PdfDocument(Path(EVIDENCE) / s['file']) as book:
                    page = book[s['pdf'] - 1]
                    text = ''.join(page.get_textpage().get_text_bounded().split())
                    for word in words:
                        self.assertIn(word, text)


if __name__ == '__main__':
    unittest.main()
