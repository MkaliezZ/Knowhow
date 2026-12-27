"""The Saitama holdings list dates one ISBN, not the unpaginated tide diagram."""
import hashlib
import json
import os
from pathlib import Path
from unicodedata import normalize
import unittest


ROOT = Path(__file__).resolve().parents[1]
CACHE = os.environ.get('R782_EVIDENCE')
CATALOGS = [
    ('sai.pdf', 'collection/docs/schoolbooks_china.pdf', 'Schoolbooks China',
     '47b6a93b60aa7f518bfd75c148f8597c3ca29aaebe114194e3124dfcc79c0d84'),
    ('sai2.pdf', 'foreign/docs/textbooks_china.pdf', 'Textbooks China',
     '84f636ea73cd2639742686033bfd546309f06403a208125f44ac59276fb10710'),
]


def read(path):
    return json.loads((ROOT / path).read_bytes())


def isbn13(code):
    digits = code.replace('-', '')
    values = [10 if d == 'X' else int(d) for d in digits]
    if len(values) != 10 or sum(n * d for n, d in zip(range(10, 0, -1), values)) % 11:
        raise ValueError(code)
    base = '978' + digits[:9]
    check = -sum(int(d) * (1 if i % 2 == 0 else 3) for i, d in enumerate(base)) % 10
    return base + str(check)


class LunarCatalog(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.doc = read('handoff/R782/lunar.json')
        cls.old, = [r for r in read('handoff/R781/remaining.json') if r['id'] == 'V205']

    def test_unresolved_textbook(self):
        d = self.doc
        for k in ('id', 'topic', 'subject', 'edition', 'volume', 'kind', 'status', 'reference'):
            self.assertEqual(d[k], self.old[k])
        self.assertEqual(d['kind'], 'pending')
        self.assertIs(d['counts_as_original_page'], False)
        self.assertEqual((d['printed'], d['pdf']), (None, None))
        image = d['sources'][-1]
        scan = read('handoff/R773/tide.json')['image']
        self.assertEqual((image['url'], image['sha256']), (d['reference'], scan['sha256']))
        self.assertEqual((image['file'], image['printed'], image['pdf']), ('r59.jpg', None, None))
        self.assertEqual(image['url'], scan['url'])
        for s in ('图 2.28', '印刷页脚', '实测记录', '初审', '教师对照'):
            self.assertIn(s, d['reason'])

    def test_single_holding_and_distinct_publication_years(self):
        d = self.doc
        cat, pair = d['catalog'], d['comparison']
        self.assertEqual(d['primary'], d['sources'][0]['url'])
        for src, (file, name, title, digest) in zip(d['sources'][:-1], CATALOGS, strict=True):
            self.assertEqual(src['url'], 'https://www.lib.pref.saitama.jp/' + name + '#page=2')
            self.assertEqual((src['file'], src['sha256'], src['printed'], src['pdf']), (file, digest, None, 2))
            self.assertIn(title, src['locator'])
            self.assertIn(cat['material_number'], src['locator'])
        self.assertEqual((cat['row'], cat['call_number'], cat['material_number']), (21, '375.9Di2', '102513777'))
        self.assertEqual((cat['title'], cat['publisher'], cat['year']), ('地理 选修 1', '人民教育出版社', 2007))
        self.assertEqual(cat['isbn10'], '7-107-20273-1')
        printed, listing = pair['copyright'], pair['listing']
        self.assertEqual(printed['evidence'], 'handoff/R748/tides.json')
        self.assertEqual(listing['evidence'], 'handoff/R760/edition.json')
        copyright_page = read(printed['evidence'])['sources'][0]['locator']
        self.assertEqual((printed['first_edition'], printed['first_printing']), ('2005-06', '2005-07'))
        self.assertIn('2005年6月第1版、2005年7月第1次印刷', copyright_page)
        self.assertIn(printed['isbn10'], copyright_page)
        scope = read(listing['evidence'])['scope']
        self.assertIn(f"{listing['review_year']} 年初审", scope)
        self.assertIn(listing['isbn13'], scope)
        self.assertEqual(listing['isbn13'], cat['isbn13'])
        self.assertEqual(isbn13(cat['isbn10']), cat['isbn13'].replace('-', ''))
        self.assertNotEqual(isbn13(printed['isbn10']), isbn13(cat['isbn10']))
        for value in (cat['isbn10'], cat['isbn13'], printed['isbn10'], str(cat['year'])):
            self.assertIn(value, d['reason'])

    if CACHE:
        def test_cached_records(self):
            folder = Path(CACHE) / 'lunar'
            for src in self.doc['sources']:
                data = (folder / src['file']).read_bytes()
                self.assertEqual(hashlib.sha256(data).hexdigest(), src['sha256'], src['file'])
                if src['pdf'] is not None:
                    self.assertTrue(data.startswith(b'%PDF-'))
                else:
                    self.assertEqual(data[:4] + data[8:12], b'RIFFWEBP')
            try:
                import pypdfium2 as pdf
            except ImportError:
                return  # The byte comparisons above do not need a PDF library.
            cat = self.doc['catalog']
            fields = ('row', 'call_number', 'material_number', 'title', 'publisher', 'year', 'isbn10')
            row = ' '.join(str(cat[k]) for k in fields)
            for file, _, title, _ in CATALOGS:
                with pdf.PdfDocument(str(folder / file)) as doc:
                    head, body = [' '.join(doc[n].get_textpage().get_text_range().split()) for n in (0, 1)]
                self.assertIn(title, head)
                self.assertIn('Title Publisher Year ISBN', head)
                self.assertEqual(normalize('NFKC', body).count(row), 1)


if __name__ == '__main__':
    unittest.main()
