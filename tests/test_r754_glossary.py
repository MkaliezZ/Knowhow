"""Offline checks for the R754 NHGRI citations and eight reused classroom questions."""
from contextlib import redirect_stdout
from hashlib import sha256
import importlib.util
from io import StringIO
import json
from pathlib import Path
import unittest
from unittest.mock import patch

from check_r770_sessions import before_r770
from page_reference import has_page, page_numbers
from r761_placements import before_r788


ROOT = Path(__file__).resolve().parents[1]
RELEASE = ROOT / 'handoff/R754'
SPEC = importlib.util.spec_from_file_location('r754_glossary', RELEASE / 'check_glossary.py')
checker = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(checker)
STANDARD = 'moe-senior-biology-2025'
STANDARD_SHA = 'f5924aedf3b776a8031f159c90893384a876891f261d8eb00a5b8b7840199cbf'
# Original placement count, printed page, and digests taken from the pre-R754
# catalog. Hash both question records in order, without reproducing their text.
PREVIOUS = {
    'V136': (3, 7, 'de467acfc87ae325f0b839ab3f3c96ae48807916e0f88f09964b33ff5877a541',
             'fa2a4e24eb907d8ffbfe2cae2227e703bf81d1b6fcf308c9633cdf777952ee90'),
    'V137': (5, 4, '1bbfbf365be088da708e4048d4a9f7c2d327cdd0925621e335b467e33899a983',
             '451f2b5ae80bd653eca9d8b5287573f935fb6e49540f3cb60650b815635ad9cd'),
    'V138': (4, 19, '8d7340e2da8bfae84c75a6ea77d55fa5657a471117d1c481b1e0a0268bc8dd04',
             'b93aad5e9e5deaf9557800dcd83d151ce1aae69f5b2edb905aa97b366a84eecc'),
    'V139': (5, 9, 'bfbdfc05bb4ab88d6bb495b9aca0a30a90e79581d4e6eae8c813b53d953a8b7e',
             'ed697e3a3367d0bf885daf3d87423f245b4e98360e3e8e7f976e4067f2ca9d8a'),
}


def read(path):
    return json.loads((ROOT / path).read_bytes())


def digest(records):
    raw = json.dumps(records, ensure_ascii=False, sort_keys=True, separators=(',', ':'))
    return sha256(raw.encode()).hexdigest()


class GlossaryR754(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.glossary = read(RELEASE / 'glossary.json')
        cls.pages = [r for r in read(RELEASE / 'pages.json') if r['subject'] == '生物']
        cls.old = {r['id']: r for r in read('handoff/R751/remaining.json') if r['id'] in PREVIOUS}
        cls.clauses = read('content/standards/biology.json')[STANDARD]
        bank = read('content/subjects/biology.json')
        ids = {r['topic'] for r in cls.old.values()}
        cls.topics = {t['id']: t for t in bank['topics'] if t['id'] in ids}
        cls.questions = [q for q in bank['questions'] if q['topic'] in ids]

    def test_offline_metadata_and_page_evidence(self):
        with patch.object(checker, 'fetch', side_effect=AssertionError('offline')), redirect_stdout(StringIO()):
            self.assertEqual(checker.metadata(), self.glossary['items'])
        self.assertCountEqual([r['id'] for r in self.pages], PREVIOUS.keys())
        for file in ('remaining.json', 'alternates.json'):
            self.assertTrue(set(PREVIOUS).isdisjoint(r['id'] for r in read(RELEASE / file)))
        for row in self.pages:
            code = row['id']
            with self.subTest(code=code):
                old = self.old[code]
                entry, = [e for e in self.glossary['items'] if e['id'] == code]
                page = PREVIOUS[code][1]
                pdf, html = row['sources']
                self.assertEqual((pdf, html), (entry['source'], entry['original']))
                self.assertEqual((row['reader'], html['url'], html['sha256']),
                                 (old['reference'], old['reference'], old['sources'][0]['sha256']))
                self.assertEqual((row['printed'], row['leaf'], pdf['printed'], pdf['pdf']), (page,) * 4)
                self.assertEqual((row['format'], row['reference']), ('PDF', pdf['url']))
                self.assertEqual(row['cover_sources'], self.glossary['publication'])
                self.assertIn(self.glossary['title'], row['cover'])
                self.assertIn('April 2022', row['cover'])
                self.assertIn(f"{entry['headword']} · 印刷第{page}页", row['chapter'])
                self.assertIn(f'页脚 {page}', pdf['locator'])
                self.assertIn('genome.gov/tg', pdf['locator'])
                self.assertIn('1216', html['locator'])
                self.assertTrue(has_page(row))
                self.assertEqual(page_numbers(row), (str(page), ''))

    def test_reused_pairs_keep_their_original_book_and_standard(self):
        for row in self.pages:
            code = row['id']
            with self.subTest(code=code):
                old = self.old[code]
                index, _, books_sha, pair_sha = PREVIOUS[code]
                self.assertIs(row['new'], False)
                self.assertEqual((row['name'], row['volume'], row['topic'], row['index']),
                                 (old['edition'], old['volume'], old['topic'], index))
                topic = self.topics[row['topic']]
                self.assertEqual((topic['title'], topic['subject'], topic['grade'], topic['source']),
                                 (row['title'], '生物', 11, STANDARD))
                self.assertEqual((row['band'], row['topic_grade'], row['grade'], row['end_grade']),
                                 ('高中', 11, 11, 11))
                before = before_r788(topic)[:index]
                if code == 'V137':
                    # V141's MeSH reading shares the topic, but not the NHGRI volume.
                    before[0] = before_r770('V141', topic['id'], before[0])
                self.assertEqual(digest(before), books_sha)
                book = topic['editions'][index]
                for key in ('name', 'volume', 'grade', 'unit', 'chapter', 'location', 'reference', 'reader'):
                    self.assertEqual(book[key], row[key], key)
                same_volume = [b for b in before if (b['name'], b['volume']) == (row['name'], row['volume'])]
                web, = [b for b in same_volume if b.get('reference') == row['reader']]
                self.assertFalse(has_page(web))
                pair = row['questions']
                self.assertEqual(len(pair), 2)
                self.assertEqual([b.get('diagnostic_questions') for b in same_volume
                                  if b.get('diagnostic_questions')], [pair])
                self.assertEqual(book['diagnostic_questions'], pair)
                questions = []
                for key, transfer in zip(pair, (False, True), strict=True):
                    q, = [q for q in self.questions if q['id'] == key]
                    self.assertEqual((q['topic'], q['type']), (topic['id'], 'choice'))
                    self.assertIs(q['transfer'], transfer)
                    self.assertIs(q['textbook_only'], True)
                    questions.append(q)
                self.assertEqual(digest(questions), pair_sha)
                section, printed, leaf = (
                    ('选择性必修3 生物技术与工程 · 内容要求4.1.2（第 28 页）', 28, 31) if code == 'V139'
                    else ('附录1 · 科学思维水平1（第 75 页）', 75, 78))
                self.assertEqual((row['standard'], row['section'], row['standard_kind']), (STANDARD, section, 'page'))
                clause, = [c for c in self.clauses if c['section'] == section]
                self.assertIn(topic['id'], clause['topics'])
                self.assertFalse(clause.get('preparation_only'))
                self.assertEqual([clause['questions'].count(k) for k in pair], [1, 1])
                proof, = row['standard_sources']
                self.assertEqual((proof['url'], proof['printed'], proof['pdf'], proof['sha256']),
                                 (clause['reference'], printed, leaf, STANDARD_SHA))
                self.assertEqual(clause['printed_pages'], [printed])
                self.assertTrue(proof['url'].endswith(f'#page={leaf}'))


class OfflineDefinitionChecks(unittest.TestCase):
    # Use a fictional index entry so the test needs neither real text nor a PDF reader.
    HTML = ('<p>ignore</p><h2> Definition </h2><div><audio></audio>'
            '<p> North&nbsp; <i>Star</i>\n&amp; Moon. </p><p>ignore</p></div>')

    def check_sample(self, html, pdf=b'sample'):
        expected = 'North Star & Moon.'
        row = {'id': 'sample', 'characters': len(expected),
               'pdf_definition_sha256': sha256(expected.encode()).hexdigest(),
               'original': {'url': 'unused', 'sha256': sha256(self.HTML.encode()).hexdigest()}}
        data = {'nhgri.pdf': pdf, 'sample.html': html.encode()}
        output = StringIO()
        with (patch.object(checker, 'fetch', side_effect=AssertionError('offline')),
              patch.object(checker, 'PDF_SHA', sha256(b'sample').hexdigest()),
              patch.object(Path, 'read_bytes', lambda path: data[path.name]),
              redirect_stdout(output)):
            checker.verify_files([row], Path('fixture'))
        return output.getvalue()

    def test_definition_ignores_surrounding_markup_and_whitespace(self):
        self.assertIn('HTML file matched', self.check_sample(self.HTML))
        self.assertIn('HTML file changed', self.check_sample(self.HTML.replace('&nbsp;', '\t')))

    def test_definition_rejects_changed_text_missing_heading_or_changed_file(self):
        for replacement in ('Moon!', 'moon.', 'Mars.'):
            with self.subTest(replacement=replacement), self.assertRaisesRegex(ValueError, 'text changed'):
                self.check_sample(self.HTML.replace('Moon.', replacement))
        for heading in ('Summary', 'Definition</h2><h2>Other'):
            with self.subTest(heading=heading), self.assertRaisesRegex(ValueError, 'missing or changed definition'):
                self.check_sample(self.HTML.replace('Definition', heading))
        with self.assertRaisesRegex(ValueError, 'PDF file changed'):
            self.check_sample(self.HTML, b'changed')


if __name__ == '__main__':
    unittest.main()
