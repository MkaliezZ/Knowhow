"""Verify the web section independently of pagination in the supporting documents."""
import hashlib
import json
import os
from pathlib import Path
import re
import unittest

ROOT = Path(__file__).resolve().parents[1]
EVIDENCE = os.environ.get('R803_EVIDENCE')


def read(path):
    return json.loads((ROOT / path).read_bytes())


ROW = read('handoff/R803/cloud.json')
SOURCES = ROW['sources']
SECTIONS = {'clouds': '2.0', 'descriptions': '2.3', 'genus': '2.3.9',
            'previous': '2.3.9.7', 'article': '2.3.9.8', 'next': '2.3.10'}


class CloudSection(unittest.TestCase):
    def test_same_webpage_two_editions(self):
        gap, = (g for g in read('handoff/R792/remaining.json') if g['id'] == 'V036')
        data = read('content/subjects/geography.json')
        t, = (t for t in data['topics'] if t['id'] == gap['topic'])
        self.assertEqual((ROW['id'], ROW['topic'], ROW['grade'], ROW['kind']), ('V036', t['id'], 12, 'web'))
        self.assertEqual((ROW['printed'], ROW['pdf'], ROW['counts_as_original_page']), (None, None, False))
        self.assertEqual(ROW['reference'], gap['reference'])
        self.assertEqual(ROW['indexes'], {'reading': 0, 'practice': 2})
        for i in ROW['indexes'].values():
            entry = t['editions'][i]
            self.assertEqual((entry['grade'], entry['reference'], entry['volume']), (12, gap['reference'], gap['volume']))
        self.assertFalse(t['editions'][0].get('diagnostic_questions'))
        self.assertEqual(t['editions'][2]['reader'], ROW['reader'])
        self.assertEqual(ROW['reader'], gap['reference'] + '#printableArea')
        self.assertEqual(t['editions'][2]['diagnostic_questions'], ROW['questions'])
        bank = {q['id']: q for q in data['questions'] if q['topic'] == t['id']}
        self.assertEqual([(bank[q]['transfer'], bank[q]['correct']) for q in ROW['questions']],
                         [(False, 2), (True, 0)])
        self.assertEqual(ROW['section'], SECTIONS['article'])
        self.assertEqual(SOURCES['article']['url'], gap['reference'])
        self.assertEqual(SOURCES['article']['sha256'], gap['sources'][0]['sha256'])
        self.assertEqual({k: s['section'] for k, s in SOURCES.items() if 'section' in s}, SECTIONS)
        for s in SOURCES.values():
            self.assertRegex(s['sha256'], '^[a-f0-9]{64}$')
            if 'pages' not in s:
                self.assertEqual((s['printed'], s['pdf']), (None, None))
        pages = {k: [(p['printed'], p['pdf']) for p in [s, *s.get('additional', [])]]
                 for k, s in SOURCES.items() if 'pages' in s}
        self.assertEqual(pages, {'style': [(36, 38), (38, 40), (40, 42)], 'regulations': [('x', 12)],
                                 'launch': [(None, 1), (None, 6)], 'bulletin': [(1, 1)]})

    @unittest.skipUnless(EVIDENCE, 'R803_EVIDENCE not set')
    def test_originals(self):
        import pypdfium2 as pdf
        html, pages = {}, {}
        for key, src in SOURCES.items():
            path = Path(EVIDENCE) / src['file']
            self.assertEqual(hashlib.sha256(path.read_bytes()).hexdigest(), src['sha256'], key)
            if 'pages' not in src:
                html[key] = path.read_text(encoding='utf-8')
                continue
            with pdf.PdfDocument(str(path)) as doc:
                self.assertEqual(len(doc), src['pages'])
                for part in [src, *src.get('additional', [])]:
                    n = part['pdf']
                    text = doc[n - 1].get_textpage().get_text_bounded()
                    pages[key, n] = ' '.join(text.split())

        self.assertIn('(WMO-No. 407)', html['home'])
        self.assertIn('first time been configured as a website', html['foreword'])
        for key, section in SECTIONS.items():
            self.assertIn('2017 Edition', html[key])
            self.assertEqual(re.search(r'class="article_number">\(Section ([0-9.]+)\)', html[key])[1], section)
        article = html['article']
        for key in ('clouds', 'descriptions', 'genus'):
            self.assertIn(SOURCES[key]['url'].split('/')[-1], article.splitlines()[361])
        for key, direction, reverse in [('previous', 'prev', 'next'), ('next', 'next', 'prev')]:
            self.assertIn(f'class="{direction}-link" href="./' + SOURCES[key]['url'].split('/')[-1], article)
            self.assertIn(f'class="{reverse}-link" href="./' + ROW['reference'].split('/')[-1], html[key])
        self.assertIn('id="printableArea"', article)
        self.assertIn('Section 2.3.9.1', html['genus'])
        self.assertIn("class='gray-box'", html['genus'])
        self.assertEqual(len(ROW['evidence']), 2)
        for row, words in zip(ROW['evidence'], [('over land', 'open oceans'), ('stable layer', 'spread out')]):
            start, end = row['lines']
            for word in words:
                self.assertIn(word, ' '.join(article.splitlines()[start-1:end]))

        for key, words in {
            ('style', 38): ('36 10.', 'starting with the title', '3.3.5'),
            ('style', 40): ('38 11.', 'Internet references', 'verify the URL'),
            ('style', 42): ('40 Type', 'Chapters in an online book'),
            ('regulations', 12): ('x TECHNICAL REGULATIONS', '1 to 4 in 2.3.1 to 2.3.10'),
            ('launch', 1): ('23 March 2017', 'printed version was last updated in 1987'),
            ('launch', 6): ('Figure 3',),
            ('bulletin', 1): ('web-based version', 'officially launched on 23 March 2017', ' 1 Dial-a-Weather')
        }.items():
            for text in words:
                self.assertIn(text, pages[key])


if __name__ == '__main__':
    unittest.main()
