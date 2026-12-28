"""Compare the four digital readings with their separately paginated witnesses.

R793_EVIDENCE=target/R793 checks local files. With pypdfium2 installed it
also checks all 571 words in the Stanford teaching extract.
"""
from hashlib import sha256
from html import unescape
import json
import os
from pathlib import Path
import re
import unittest

from r761_placements import before_r793

ROOT = Path(__file__).resolve().parents[1]
H = ROOT / 'handoff'


def read(path):
    return json.loads(path.read_bytes())


def passage(text):
    words = ' '.join(re.findall('[a-z]+', text.lower()))
    start = words.index('all ideas come from sensation or reflection')
    end = 'arising from any thought'
    return words[start:words.index(end, start) + len(end)]


class Philosophy(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.data = read(H / 'R793/phil.json')
        cls.sources = cls.data['sources']
        cls.rows = {r['id']: r for r in cls.data['rows']}

    def test_registered_readings(self):
        bank = read(ROOT / 'content/subjects/politics.json')
        topics = {t['id']: t for t in bank['topics']}
        questions = {q['id']: q for q in bank['questions']}
        anchors = {r['id']: r for r in read(H / 'R788/anchors.json')}
        pending = {r['id']: r for r in read(H / 'R792/remaining.json')}
        self.assertEqual([r['id'] for r in self.data['rows']], ['V066', 'V067', 'V087', 'V088'])
        for code, row in self.rows.items():
            old = anchors[code]
            topic = topics[row['topic']]
            ed = topic['editions'][row['index']]
            self.assertEqual((row['printed'], row['pdf'], row['counts_as_original_page']), (None, None, False))
            self.assertEqual(pending[code]['reference'], ed['reference'])
            self.assertEqual(pending[code]['kind'], 'web')
            for key in ('topic', 'index', 'chapter', 'reference', 'questions'):
                self.assertEqual(row[key], old[key])
            src = self.sources[row['source']]
            self.assertEqual((src['url'], src['sha256']), (old['url'], old['sha256']))
            self.assertEqual((src['printed'], src['pdf']), (None, None))
            self.assertEqual(ed['diagnostic_questions'], row['questions'])
            for transfer, qid in enumerate(row['questions']):
                q = questions[qid]
                self.assertEqual((q['topic'], q['transfer']), (row['topic'], bool(transfer)))
            self.assertEqual(ed['reader'], row['reader'])
            self.assertEqual(ed['reference'], row['reference'])
            self.assertEqual(before_r793(topic)[row['index']], dict(ed, reader=old['reader']))
            if code == 'V087':
                self.assertEqual(row['previous_reader'], old['reference'] + '#429')
                self.assertEqual(ed['reader'], old['reference'] + '#985')
                self.assertEqual(row['anchors'], [[985, 987], [989, 992], [994, 995]])
            else:
                self.assertEqual(ed['reader'], old['reader'])

    def test_separate_editions(self):
        s = self.sources
        for k, b in zip(('oxford1928', 'oxford1892'), read(H / 'R771/greek.json')['books'], strict=True):
            self.assertEqual(s[k]['evidence'], 'handoff/R771/greek.json')
            for code in b['ids']:
                row = self.rows[code]
                self.assertEqual(row['compare'], [k])
                for leaf in row['leaves']:
                    p, = [p for p in b['sources'] if p['pdf'] == leaf]
                    self.assertEqual(p['url'], s[k]['url'] + f'#page={leaf}')
                    self.assertEqual(p['sha256'], s[k]['sha256'])
                    self.assertEqual(p['printed'], None if k == 'oxford1928' else leaf - 244)
                self.assertTrue(set(row['leaves']) <= set(s[k]['pdf']))
        self.assertEqual(s['oxford1928']['printed'], None)
        self.assertEqual(s['oxford1892']['printed'], [207, 208])
        for key, leaf, printed in [('title', 5, None), ('first37', 53, 37), ('first38', 54, 38)]:
            image = s[key]
            self.assertEqual((image['image'], image['printed'], image['pdf']), (leaf, printed, None))
            self.assertIn(f'.djvu/page{leaf}-', image['url'])
        for key, printed, leaves in [('london', [82, 83, 84], [76, 77]),
                                     ('philadelphia', [75, 76], [83, 84]), ('stanford', None, [1, 2])]:
            self.assertEqual((s[key]['printed'], s[key]['pdf']), (printed, leaves))
        for src in s.values():
            self.assertTrue(src['url'].startswith('https://'))
            self.assertRegex(src['sha256'], r'^[0-9a-f]{64}$')
        match = self.data['comparison']
        self.assertEqual(match['sources'], ['vaughan', 'gutenberg', 'stanford'])
        self.assertEqual(match['words'], 571)
        self.assertEqual(match['sha256'], '179a5012b5afc16ee866bb72f1e1a7bb27544e984d102728fd17aa3adfea3535')

    @unittest.skipUnless(os.environ.get('R793_EVIDENCE'), 'Set R793_EVIDENCE for originals')
    def test_originals(self):
        root = Path(os.environ['R793_EVIDENCE'])
        texts = {}
        for key, src in self.sources.items():
            if 'file' not in src:
                self.assertIn(key, ('oxford1928', 'oxford1892'))
                continue
            path = root / src['file']
            with path.open('rb') as f:
                digest = sha256()
                for block in iter(lambda: f.read(1024 * 1024), b''):
                    digest.update(block)
            self.assertEqual(digest.hexdigest(), src['sha256'], key)
            if path.suffix == '.html':
                texts[key] = path.read_text(encoding='utf-8', errors='replace')
        for row in self.rows.values():
            for a, b in row['anchors']:
                for n in range(a, b + 1):
                    self.assertEqual(texts[row['source']].count(f'<A NAME="{n}">'), 1)
        plato = texts['jowett'].split('<A NAME="985">')[1].split('<A NAME="996">')[0]
        for phrase in ('many beautiful', 'absolute beauty', 'a single idea', 'seen but not known', 'but not seen'):
            self.assertIn(phrase, plato)
        self.assertIn('Project Gutenberg', texts['library'])
        self.assertIn('1690', texts['contents'])
        snippets = [passage(unescape(re.sub('<[^>]*>', ' ', texts[k]))) for k in ('vaughan', 'gutenberg')]
        try:
            import pypdfium2
        except ImportError:
            pass
        else:
            with pypdfium2.PdfDocument(root / self.sources['stanford']['file']) as pdf:
                snippets.append(passage(' '.join(pdf[p].get_textpage().get_text_bounded() for p in (0, 1))))
        for text in snippets:
            self.assertEqual(len(text.split()), 571)
            self.assertEqual(sha256(text.encode()).hexdigest(), self.data['comparison']['sha256'])


if __name__ == '__main__':
    unittest.main()
