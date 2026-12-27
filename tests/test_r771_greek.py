"""Keep the two MIT readings distinct from the three historical editions.

R771_EVIDENCE=target/R771 checks the original files and text spans. With
pypdfium2 installed it also compares the PDF text layers to the MIT readings.
"""
from hashlib import sha256
from html import unescape
import json
import os
from pathlib import Path
import re
import unittest

try:
    import pypdfium2
except ImportError:
    pypdfium2 = None


HERE = Path(__file__).resolve().parents[1] / 'handoff/R771'
LOCAL = os.environ.get('R771_EVIDENCE')
ROSS = 'worksofaristotle0008wdro_z2x3'
JOWETT = 'b24750189_0003'
FIRST = ('https://upload.wikimedia.org/wikipedia/commons/b/b4/'
         'Works._Translated_into_English_under_the_editorship_of_W.D._Ross_%28IA_workstranslatedi08aris%29.pdf')
CATALOG = 'https://api.wellcomecollection.org/catalogue/v2/works/mug2tup6?include=items,identifiers,production'
# PDF leaf, first and last MIT anchors, character slice, word count, lexical match.
SPANS = {
    'V066': [(27, 202, 209, 43, 562, 99, True), (28, 218, 221, 65, 229, 28, True),
             (31, 318, 327, 43, 727, 121, True), (32, 330, 331, 25, 94, 16, False)],
    'V067': [(36, 446, 455, 54, 736, 118, True), (46, 716, 718, 11, 174, 32, True),
             (46, 718, 721, 29, 242, 39, False)],
    'V087': [(451, 985, 987, 0, 149, 30, False), (451, 989, 992, 0, 213, 41, True),
             (452, 994, 995, 0, 82, 18, True)],
}
IMAGES = {
    7: (634, None, '3c95be29900b8f10b4b48a3091307b1948c375726b6d5d1ae934ed068c3886de'),
    8: (647, None, '8a093d0c8f5be37772460b33ac7a7b009124ef74dde21490e7ba98c3cc2a30c5'),
    451: (613, 207, '72d093086ca05656cf2be8f5bd5b1da9fec2e223b4e4cbbe1e9d458a8c0cd22e'),
    452: (638, 208, 'dbeb5d1f82995533a61c7608d448de98cd10a844a88fcc05b26fe6496e80a555'),
}


def read(path):
    return json.loads((HERE / path).read_bytes())


def excerpt(markup, span):
    first, last = span['anchors']
    lines = []
    for i in range(first, last + 1):
        line, = re.findall(f'<A NAME="{i}"></A>(.*)', markup)
        lines.append(unescape(re.sub('<[^>]+>', '', line)))
    text = ' '.join(' '.join(lines).split())
    start, end = span['offset']
    if not 0 <= start < end <= len(text):
        raise ValueError('Invalid excerpt limits')
    return text[start:end]


def words(text):
    return re.findall('[a-zA-Z]+', text)


class GreekSources(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.data = read('greek.json')
        cls.ross, cls.plato = cls.data['books']

    def test_web_placements_keep_their_own_texts(self):
        web = {r['id']: r for r in read('web.json')}
        gaps = {r['id']: r for r in read('remaining.json')}
        self.assertEqual(self.data['new_original_pages'], 0)
        self.assertIn('不能绑定', self.data['scope'])
        self.assertEqual(self.data['sources']['url'], 'https://classics.mit.edu/Help/sources.html')
        self.assertEqual(self.data['sources']['sha256'], '278f5e31ac10bb824f540cb0d1c919c73afd6f9308138b9149e131c226304dda')
        self.assertEqual([self.ross['ids'], self.plato['ids']], [['V066', 'V067'], ['V087']])
        for book in (self.ross, self.plato):
            self.assertIs(book['counts_as_original_page'], False)
            src = book['original']
            self.assertIsNone(src['pdf'])
            self.assertIsNone(src['printed'])
            for code in book['ids']:
                old, row = gaps[code], web[code]
                self.assertEqual((old['kind'], row['format'], row['leaf'], row['printed']),
                                 ('web', 'HTML', None, None))
                self.assertEqual((row['reference'], row['topic']), (old['reference'], old['topic']))
                self.assertEqual(src['url'], row['reference'])
                self.assertEqual(src['sha256'], row['sources'][0]['sha256'])
                self.assertEqual(src['sha256'], old['sources'][0]['sha256'])
                spans = [s for s in book['comparisons'] if s['id'] == code]
                self.assertEqual([(s['pdf'], *s['anchors'], *s['offset'], s['words'], s['same_words'])
                                  for s in spans], SPANS[code])
                for anchor in row['anchors']:
                    self.assertTrue(any(a <= anchor <= z for a, z in (s['anchors'] for s in spans)))
                for s in spans:
                    self.assertEqual(s['printed'], {451: 207, 452: 208}.get(s['pdf']))
            self.assertEqual(len(book['comparisons']), sum(len(SPANS[k]) for k in book['ids']))
            expected = ('6e5d7b10fe564a4e4f0bcacf5f0e94f4d4f19d5b1b9daac90ac63e6947c8cf09' if book is self.ross
                        else 'aa26345a604d47751b8b5fc43495d5d124a79f2f02fcf88bd32d427f46085e53')
            digests = ''.join(s['sha256'] for s in book['comparisons'])
            self.assertEqual(sha256(digests.encode()).hexdigest(), expected)

    def check_pages(self, rows, base, digest, pages):
        for row, leaf in zip(rows, pages, strict=True):
            self.assertEqual((row['pdf'], row['printed']), (leaf, {451: 207, 452: 208}.get(leaf)))
            self.assertEqual((row['url'], row['sha256']), (f'{base}#page={leaf}', digest))

    def test_ross_has_bekker_numbers_not_consecutive_folios(self):
        b = self.ross
        self.assertEqual((b['translator'], b['publication']),
                         ('W. D. Ross', 'Oxford, Clarendon Press, 1928, second edition'))
        self.assertEqual(b['catalog']['url'], CATALOG)
        self.assertEqual(b['catalog']['sha256'], 'b54648d5a0d091245d44495a11f99b6bcda8ebef5f39294bdc914fccf153411e')
        self.check_pages(b['earlier'], FIRST, 'c46a449ef50b8aa9c5ca4ebe1e55b39cc17fcf44fe5f8a7ad8732310c3629256',
                         [5, 9, 27, 36])
        self.check_pages(b['sources'], f'https://archive.org/download/{ROSS}/{ROSS}.pdf',
                         'c697b78601d3a715e3601a83e8ef5f1cec4ae51952646fe9620866ff3eae55c5',
                         [6, 7, 8, 12, 27, 28, 31, 32, 36, 46])
        for row, marker in zip(b['sources'][4:], ['983b', '984a', '985b', '985b', '987b', '991a'], strict=True):
            self.assertIn(marker, row['locator'])
        self.assertIn('school', b['earlier'][2]['locator'])
        self.assertIn('横置', b['comparisons'][3]['locator'])
        self.assertIn('exists', b['comparisons'][-1]['locator'])

    def test_jowett_printed_numbers_match_independent_images(self):
        b = self.plato
        self.assertEqual((b['translator'], b['publication']),
                         ('Benjamin Jowett', 'Oxford, Clarendon Press, 1892, third edition'))
        self.check_pages(b['sources'], f'https://archive.org/download/{JOWETT}/{JOWETT}.pdf',
                         '4f0dd059a846aa7d4c7434ebddfecdd466db69817cd23cae72b69b62a31b51a9', IMAGES)
        for row, (leaf, (width, number, digest)) in zip(b['images'], IMAGES.items(), strict=True):
            self.assertEqual((row['image'], row['printed'], row['pdf'], row['sha256']), (leaf, number, None, digest))
            self.assertEqual(row['url'], f'https://iiif.wellcomecollection.org/image/{JOWETT}_{leaf:04}.jp2/'
                                         f'full/{width},1024/0/default.jpg')
        self.assertIn('the term', b['comparisons'][0]['locator'])

    @unittest.skipUnless(LOCAL, 'Optional R771_EVIDENCE/greek originals')
    def test_local_digests_and_mit_anchors(self):
        root = Path(LOCAL) / 'greek'
        sources = {'sources.html': self.data['sources'], 'ross3': self.ross['catalog'],
                   'ross-wm.pdf': self.ross['earlier'][0], ROSS + '.pdf': self.ross['sources'][0],
                   JOWETT + '.pdf': self.plato['sources'][0]}
        for image in self.plato['images']:
            sources[f"plato{image['image']}.jpg"] = image
        for filename, book in [('mit-ross.html', self.ross), ('mit-jowett.html', self.plato)]:
            sources[filename] = book['original']
            markup = (root / filename).read_text(encoding='latin1')
            for span in book['comparisons']:
                text = excerpt(markup, span)
                tokens = words(text)
                self.assertEqual((len(tokens), tokens[0], tokens[-1]),
                                 (span['words'], span['first_word'], span['last_word']))
                self.assertEqual(sha256(text.encode()).hexdigest(), span['sha256'])
        for filename, source in sources.items():
            with (root / filename).open('rb') as f:
                digest = sha256()
                for part in iter(lambda: f.read(1024 * 1024), b''):
                    digest.update(part)
                self.assertEqual(digest.hexdigest(), source['sha256'], filename)
        self.assertIn('323 unnumbered pages', read(root.resolve() / 'ross3')['physicalDescription'])

    @unittest.skipUnless(LOCAL and pypdfium2, 'Optional R771_EVIDENCE/greek scans and pypdfium2')
    def test_lexical_differences_in_the_scanned_books(self):
        root = Path(LOCAL) / 'greek'
        for book, filename, stem in [(self.ross, 'mit-ross.html', ROSS), (self.plato, 'mit-jowett.html', JOWETT)]:
            markup = (root / filename).read_text(encoding='latin1')
            doc = pypdfium2.PdfDocument(root / (stem + '.pdf'))
            try:
                for span in book['comparisons']:
                    leaf = span['pdf']
                    page = doc[leaf - 1]
                    text = page.get_textpage().get_text_bounded()
                    page.close()
                    # A single OCR word join on leaf 31. The rotated H on 32
                    # is rendered as punctuation in this scan's text layer.
                    printed = ' '.join(words(text.replace('ofall', 'of all')))
                    selected = ' '.join(words(excerpt(markup, span)))
                    self.assertEqual(selected in printed, span['same_words'])
                    if not span['same_words']:
                        pattern, replacement = {32: ('M from W', 'from H'),
                                                46: ('Socrates or not a man Socrates like',
                                                     'Socrates exists or not a man like Socrates'),
                                                451: ('them many', 'them the term many')}[leaf]
                        self.assertIn(selected.replace(pattern, replacement), printed)
            finally:
                doc.close()


if __name__ == '__main__':
    unittest.main()
