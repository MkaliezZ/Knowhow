"""R759 public readings and their separate print sources.

Set R759_BIO_EVIDENCE to a local folder containing the six PDFs and paper.html
to check source bytes. The four original web captures are checked if present.
"""
from hashlib import sha256
import json
import os
from pathlib import Path
import unittest

from check_r770_sessions import before_r770
from page_reference import has_page, page_numbers
from r761_placements import before_r788


ROOT = Path(__file__).resolve().parents[1]
STANDARD = 'moe-senior-biology-2025'
STANDARD_SHA = 'f5924aedf3b776a8031f159c90893384a876891f261d8eb00a5b8b7840199cbf'
# Grade, original/companion indexes, printed page, PDF leaf, standard page and section.
PAGES = {
    'V129': (10, 0, 4, 12, 12, 76, '附录1 · 科学探究水平3（第 76 页）'),
    'V140': (11, 0, 1, 10, 10, 75, '附录1 · 科学思维水平2（第 75 页）'),
    'V145': (11, 0, 5, 14, 14, 75, '附录1 · 科学思维水平1（第 75 页）'),
    'V146': (11, 2, 3, 4, 1, 30, '选择性必修3 生物技术与工程 · 内容要求6.3.1（第 30 页）'),
}
FILES = {
    'V129': ('who1.pdf', 'https://www.jefferson.edu/content/dam/academic/nursing/cipas/resources/'
             'who.antibiotic.resistance.2025.pdf', '8a41c8e32f474be911d2bf911ea5d771b4829f1d190cf3fe2dfe70d32e3f4222'),
    'V140': ('pmc2.pdf', 'https://pmc-oa-opendata.s3.amazonaws.com/PMC11748555.1/PMC11748555.1.pdf',
             '55894b96d466a8656a720da4b8a06ddd289887f6d0b3cb350e159f0f287133c2'),
    'V145': ('hfea2.pdf', 'https://www.hfea.gov.uk/media/2920/commissioning-guidance-may-2019-final-version.pdf',
             'c909cb78bddb6c077bff6dadc3f000f07cd1c6c2f3aba80f940b964202e9f1b4'),
    'V146': ('paper.pdf', 'https://paper.people.com.cn/rmrb/pc/attachement/202412/14/'
             '31e533b8-4876-46ca-8352-b399e3522eb2.pdf', 'd079c2e3ac5f31b9a1ced138a19302f5c63f31dce04a7b2ebe7d7a7db9a8adb3'),
}
FULL_REPORT = '92c3cc603f3d189ebb6334d9442a5b818168abbfcb1d732ecfe0793be84740d0'
ARTICLE = '17d8b93052b4ac99579e8975d5e81a3f2fc35db6906e3484061bbea169b875f3'
PAIRS = {
    'V129': ('r759-coverage-basic', 'r759-coverage-transfer'),
    'V140': ('fruit-read-signal-axis', 'fruit-report-function-limit'),
    'V145': ('supplement-386-36-basic', 'supplement-386-36-transfer'),
    'V146': ('r759-memorial-basic', 'r759-memorial-transfer'),
}


def read(path):
    return json.loads((ROOT / path).read_bytes())


class PublicReadingsR759(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.web = {r['id']: r for r in read('handoff/R754/remaining.json')}
        cls.changes = {r['id']: r for r in read('handoff/R759/biology.json')}
        cls.pages = {r['id']: r for r in read('handoff/R759/alternates.json') if r['subject'] == '生物'}
        bank = read('content/subjects/biology.json')
        cls.topics = {t['id']: t for t in bank['topics']}
        cls.questions = {q['id']: q for q in bank['questions']}
        cls.standards = read('content/standards/biology.json')[STANDARD]

    def test_web_entries_remain_unpaginated(self):
        self.assertCountEqual([r['id'] for r in read('handoff/R759/biology.json')], PAGES)
        self.assertCountEqual([r['id'] for r in read('handoff/R759/alternates.json') if r['subject'] == '生物'], PAGES)
        for code, (grade, index, *_) in PAGES.items():
            with self.subTest(code=code):
                change, old = self.changes[code], self.web[code]
                before, after, src = change['before'], change['after'], change['original']
                self.assertEqual((change['index'], change['topic'], old['kind']), (index, old['topic'], 'web'))
                self.assertEqual((before['name'], before['volume'], before['grade'], before['reference']),
                                 (old['edition'], old['volume'], grade, old['reference']))
                entry = before_r788(self.topics[old['topic']])[index]
                if code in ('V129', 'V140', 'V145'):
                    entry = before_r770(code, old['topic'], entry)
                self.assertEqual(after, entry)
                self.assertEqual((src['url'], src['printed'], src['pdf']), (old['reference'], None, None))
                self.assertRegex(src['sha256'], r'^[a-f0-9]{64}$')
                self.assertIs(change['same_edition_printed'], False)
                self.assertFalse(has_page(after))
                self.assertNotEqual(src['url'], self.pages[code]['reference'])
                if code == 'V140':
                    self.assertEqual(before['chapter'], 'PCR Tests · What do the results mean?')
                    self.assertEqual(after['chapter'], 'PCR Tests · What are PCR tests?')
                    self.assertNotIn('What do the results mean?', after['location'])
                    self.assertEqual(dict(before, chapter=after['chapter'], location=after['location']), after)
                else:
                    self.assertEqual(after, before)

    def test_print_sources_and_question_registration(self):
        for code, (grade, _, index, printed, leaf, page, section) in PAGES.items():
            with self.subTest(code=code):
                r, change = self.pages[code], self.changes[code]
                topic = self.topics[change['topic']]
                book = topic['editions'][index]
                self.assertEqual((r['topic'], r['title'], r['index']), (topic['id'], topic['title'], index))
                self.assertEqual((r['grade'], r['end_grade'], r['topic_grade'], topic['grade']), (grade,) * 4)
                self.assertEqual((r['format'], r['printed'], r['leaf']), ('PDF页', printed, leaf))
                self.assertEqual(r['reason'], change['decision'])
                self.assertTrue(has_page(book))
                self.assertEqual(page_numbers(book), (str(printed), ''))
                for key in ('name', 'volume', 'band', 'grade', 'unit', 'chapter', 'location', 'reader', 'reference'):
                    self.assertEqual(book[key], r[key], key)
                _, pdf, digest = FILES[code]
                body, = r['sources']
                self.assertEqual((body['printed'], body['pdf'], body['url'], body['sha256']),
                                 (printed, leaf, f'{pdf}#page={leaf}', digest))
                self.assertEqual(body['url'], book['reference'])
                self.assertEqual((topic['source'], r['standard'], r['section']), (STANDARD, STANDARD, section))
                clause, = [c for c in self.standards if c['section'] == section]
                proof, = r['standard_sources']
                self.assertEqual((proof['printed'], proof['pdf'], proof['sha256']), (page, page+3, STANDARD_SHA))
                self.assertEqual((clause['printed_pages'], clause['reference']), ([page], proof['url']))
                self.assertTrue(proof['url'].endswith(f'.pdf#page={page+3}'))
                self.assertEqual(clause['topics'].count(topic['id']), 1)
                self.assertIs(r['new'], code in ('V129', 'V146'))
                expected = [topic['id'] + '.' + suffix for suffix in PAIRS[code]]
                self.assertEqual((r['questions'], book['diagnostic_questions']), (expected, expected))
                for i, qid in enumerate(expected):
                    q = self.questions[qid]
                    self.assertEqual((q['topic'], q['type'], q['transfer']), (topic['id'], 'choice', bool(i)))
                    self.assertEqual(q.get('textbook_only', False), code != 'V140')
                    self.assertFalse(q.get('preview'))
                    self.assertEqual(clause['questions'].count(qid), 1)

    def answers(self, code):
        pair = [self.questions[k] for k in self.pages[code]['questions']]
        return [q['options'][q['correct']] for q in pair]

    def test_summary_vs_full_report_and_online_notice(self):
        summary = self.pages['V129']
        full, = self.changes['V129']['additional']
        self.assertEqual(summary['reader'], 'https://www.who.int/publications/i/item/9789240116337')
        self.assertIn('Summary', summary['volume'])
        self.assertIn('图4', summary['sources'][0]['locator'])
        self.assertEqual((full['printed'], full['printed_roman'], full['pdf'], full['sha256']),
                         (None, 'xvii', 19, FULL_REPORT))
        self.assertTrue(full['url'].endswith('.pdf#page=19'))
        self.assertIn('978-92-4-011633-7', full['locator'])
        basic, transfer = self.answers('V129')
        self.assertIn('未必代表全地区', basic)
        self.assertIn('两年都报送的机构', transfer)

    def test_two_distinct_pairs_share_one_journal_figure(self):
        record, page = self.changes['V140'], self.pages['V140']
        peer = record['shared_figure']
        self.assertNotEqual(peer['topic'], page['topic'])
        self.assertEqual(peer['after'], self.topics[peer['topic']]['editions'][peer['index']])
        self.assertEqual(peer['after']['diagnostic_questions'],
                         [peer['topic'] + '.fruit-compare-reference-and-blank', peer['topic'] + '.q4'])
        self.assertIn('10.1186/s12896-024-00933-7', page['sources'][0]['locator'])
        for old, current in ((record['previous_practice'], self.topics[page['topic']]['editions'][page['index']]),
                             (peer['before'], peer['after'])):
            self.assertTrue(old['reference'].endswith('12896_2024_933_Fig3_HTML.png'))
            self.assertEqual(old['reader'], 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11748555/figure/Fig3/')
            self.assertEqual(current, dict(old, reference=page['reference'], location=current['location']))
            self.assertEqual(page_numbers(current), ('10', ''))
            self.assertIn('图3A', current['location'])
        basic, transfer = self.answers('V140')
        self.assertIn('不能直接当作原饮料的DNA质量', basic)
        self.assertIn('需要相应的功能资料', transfer)

    def test_glossary_practice_and_memorial_reporting_dates(self):
        guide = self.pages['V145']
        self.assertEqual(guide['reader'], self.changes['V145']['original']['url'])
        self.assertIn('Key terms and definitions', guide['sources'][0]['locator'])
        extension = self.topics[guide['topic']]['editions'][4]
        self.assertFalse(extension.get('reference'))
        self.assertEqual(guide['questions'], extension['diagnostic_questions'])
        self.assertIn('后续结局仍未知', self.answers('V145')[1])
        article, = self.changes['V146']['additional']
        paper, original = self.pages['V146'], self.changes['V146']['after']
        self.assertEqual((article['url'], article['sha256']), (paper['reader'], ARTICLE))
        self.assertTrue(article['url'].endswith('/202412/14/content_30046218.html'))
        self.assertIn('2024 年 12 月 16 日', original['location'])
        self.assertIn('2024年12月14日第04版', paper['sources'][0]['locator'])
        self.assertTrue(set(original['diagnostic_questions']).isdisjoint(paper['questions']))
        basic, transfer = self.answers('V146')
        self.assertIn('12月13日', basic)
        self.assertIn('同一报道的两种载体', transfer)

    def test_original_file_digests(self):
        expected = {name: digest for name, _, digest in FILES.values()}
        expected.update({'who0.pdf': FULL_REPORT, 'paper.html': ARTICLE, 'bio.pdf': STANDARD_SHA})
        self.assertEqual(len(set(expected.values())), 7)
        if os.environ.get('R759_BIO_EVIDENCE'):
            folder = Path(os.environ['R759_BIO_EVIDENCE'])
            for code, change in self.changes.items():
                capture = folder / (code + '.html')
                if capture.exists():
                    expected[capture.name] = change['original']['sha256']
            for name, digest in expected.items():
                with self.subTest(file=name):
                    self.assertEqual(sha256((folder / name).read_bytes()).hexdigest(), digest)
            if (folder / 'V140.html').exists():
                page = (folder / 'V140.html').read_text(encoding='utf-8')
                self.assertIn('<h2>What are PCR tests?</h2>', page)
                self.assertNotIn('What do the results mean?', page)


if __name__ == '__main__':
    unittest.main()
