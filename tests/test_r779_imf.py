"""Guard the page-39 exercise and the two explicitly compared IMF paragraphs."""
from hashlib import sha256
from html import unescape
import json
import os
from pathlib import Path
import re
import unittest
from urllib.parse import urljoin


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R779'
KEY = 'politics.externality-cost-incidence'
TITLE = 'Externalities: Prices Do Not Capture All Costs'
IMF = 'https://www.imf.org/external/pubs/ft/fandd/basics/'
ARTICLE = 'https://www.imf.org/en/Publications/fandd/issues/Series/Back-to-Basics/Externalities'
PDF = IMF + 'pdf/helbling-externalities.pdf'
FILES = {
    'article': (ARTICLE.lower(), 'fd4e410c8064d0feabb6b22fc18123771aaa77775765e517c47a50d5f7c19380'),
    'first': (IMF + '38-externalities.htm', 'a55f0f6a1b75c18580534ac39fc4836da6a827cd5e82e35f5430d70e6f353a84'),
    'pdf': (PDF, 'f06265b1e92d00f137c5c480e19682a3b183cec4fadf6f69e679a8ccbf6d7e6e'),
    'web2024': ('https://web.archive.org/web/20240428185654/' + ARTICLE,
                'fb6a646f936f4168da86396b94330843b491a26e79e412774c974f77e516683e'),
}
FIRST = '8239547b62d9ae0c2bb01128682d22f6c49a878226e8f77bbfe767c51cddcfbb'
ARCHIVE_FIRST = 'fddf79d9222e5fddf793219a26ccc4ff4c565f8d7a3b8a52d9ac47edfbf77e62'
SECOND = '8825a620dfd18bc46db0c41bbd75836aed252191b303923a5820c1b836e1cdad'
STANDARD = 'moe-senior-politics-2025'
SECTION = '必修2 经济与社会 · 内容要求 1.3'


def read(path):
    return json.loads(path.read_bytes())


def line(lines, number):
    return ' '.join(unescape(re.sub(r'<[^>]+>', '', lines[number - 1])).split())


def compact(s):
    return ''.join(s.split())


class IMFReading(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.doc = read(HERE / 'imf.json')
        cls.row, = [r for r in read(HERE / 'pages.json') if r['id'] == 'V079']
        cls.old, = [r for r in read(HERE.parent / 'R778/remaining.json') if r['id'] == 'V079']

    def test_sources_and_scope(self):
        r, old, doc = self.row, self.old, self.doc
        self.assertEqual((r['name'], r['volume'], r['topic']), (old['edition'], old['volume'], old['topic']))
        self.assertEqual((old['kind'], old['reference'], old['sources'][0]['sha256']),
                         ('separate', *FILES['article']))
        self.assertEqual({k: (v['url'], v['sha256']) for k, v in doc['files'].items()}, FILES)
        self.assertEqual((r['reader'], r['reference'], r['printed'], r['leaf'], r['format']),
                         (FILES['first'][0], PDF + '#page=2', 39, 2, 'PDF'))
        self.assertEqual((r['subject'], r['topic'], r['grade'], r['topic_grade'], r['end_grade']),
                         ('思想政治', KEY, 10, 10, 10))
        self.assertIn('Public goods', r['chapter'])
        self.assertIn('印刷第39页', r['location'])
        self.assertIn('课堂设例', r['location'])
        self.assertIn('全文存在其他增删', doc['limit'])
        self.assertIn('页码只指分篇印刷版', r['reason'])
        proof, = r['sources']
        self.assertIn('Public goods', proof['locator'])
        self.assertEqual([(s['url'], s['sha256'], s['printed'], s['pdf'])
                          for s in r['cover_sources'] + [proof]],
                         [(PDF + f'#page={n}', FILES['pdf'][1], 37 + n, n) for n in (1, 2, 2)])
        self.assertEqual(old['sources'][-1]['url'], r['cover_sources'][0]['url'])
        self.assertEqual(old['sources'][-1]['sha256'], FILES['pdf'][1])

    def test_paragraphs(self):
        a, b = self.doc['matches']
        self.assertEqual([(m['paragraph'], m['archived_line'], m['imf_line'], m['pdf_lines'],
                           m['printed'], m['pdf'], m['archive_chars'], m['html_pdf_chars'],
                           m['archive_sha256'], m['html_pdf_sha256']) for m in (a, b)], [
            (1, 828, 502, [22, 35], 39, 2, 753, 751, ARCHIVE_FIRST, FIRST),
            (2, 829, 504, [36, 45], 39, 2, 555, 555, SECOND, SECOND),
        ])
        self.assertEqual(a['differences'], [dict(archive_offset=i, archive=',', imf_pdf='') for i in (455, 746)])
        self.assertEqual(b['differences'], [])

    def test_public_goods_pair(self):
        r = self.row
        data = read(ROOT / 'content/subjects/politics.json')
        topic, = [t for t in data['topics'] if t['id'] == KEY]
        self.assertEqual((topic['title'], topic['subject'], topic['grade']), (r['title'], '思想政治', 10))
        original, = [e for e in topic['editions'] if e['reference'] == self.old['reference']]
        self.assertEqual((original['name'], original['volume'], original['chapter']), (r['name'], r['volume'], TITLE))
        self.assertFalse(original.get('diagnostic_questions'))
        other, = [e for e in topic['editions'] if e['reference'] == PDF + '#page=1']
        self.assertNotEqual(other['volume'], r['volume'])
        self.assertEqual(other['diagnostic_questions'], [f'{KEY}.r740-imf-p38-{k}' for k in ('basic', 'transfer')])
        self.assertEqual(r['index'], 6)
        book = topic['editions'][r['index']]
        for k in ('name', 'volume', 'grade', 'unit', 'chapter', 'location', 'reference', 'reader'):
            self.assertEqual(book[k], r[k])
        self.assertEqual(book['diagnostic_questions'], r['questions'])
        self.assertEqual(r['questions'], [f'{KEY}.r779-v079-{k}' for k in ('basic', 'transfer')])
        standard, = r['standard_sources']
        self.assertEqual((r['standard'], r['section'], standard['printed'], standard['pdf']), (STANDARD, SECTION, 15, 18))
        self.assertEqual(standard['sha256'], '5c5f3aee70d449e1ea12d77a602a102583ba3c8cc6c994fb3294b42ab755b07a')
        rules = read(ROOT / 'content/standards/politics.json')[STANDARD]
        clause, = [c for c in rules if c['section'] == SECTION]
        self.assertEqual(clause['printed_pages'], [15])
        self.assertEqual(clause['reference'], standard['url'])
        self.assertTrue(clause['reference'].endswith('#page=18'))
        self.assertIn(KEY, clause['topics'])
        pair = []
        for i, qid in enumerate(r['questions']):
            q, = [item for item in data['questions'] if item['id'] == qid]
            self.assertEqual((q['topic'], q['type'], q['correct']), (KEY, 'choice', (1, 2)[i]))
            self.assertIs(q['transfer'], bool(i))
            self.assertIs(q['textbook_only'], True)
            self.assertEqual(len(set(q['options'])), 3)
            self.assertEqual(clause['questions'].count(qid), 1)
            pair.append(q)
        basic, transfer = pair
        self.assertIn('非竞争性', basic['prompt'])
        self.assertIn('不会挤掉', basic['options'][basic['correct']])
        self.assertIn('非排他性', basic['feedback'])
        cost, local, outside = map(int, re.findall(r'(\d+)万元', transfer['prompt']))
        self.assertEqual((cost, local, outside), (8, 6, 5))
        self.assertIn('两区受益不重叠', transfer['prompt'])
        self.assertIn('暂未参加筹款', transfer['prompt'])
        self.assertLess(local, cost)
        self.assertGreater(local + outside, cost)
        self.assertIn(f'合计受益{local + outside}万元', transfer['options'][transfer['correct']])
        self.assertIn(f'还差{cost - local}万元', transfer['feedback'])
        self.assertIn(f'比费用多{local + outside - cost}万元', transfer['feedback'])

    def pdf_text(self, path, data, article):
        try:
            import pypdfium2
        except ImportError:
            text = (path / 'main/imf2017-2.txt').read_bytes()
            self.assertEqual(sha256(text).hexdigest(), 'd87a4bd5c72b96d1ed889c93c10ce5fddab2856f1d0d3c7124cd0c33c21abc29')
            return text.decode().splitlines()
        with pypdfium2.PdfDocument(data) as pdf:
            self.assertEqual(len(pdf), 2)
            meta = pdf.get_metadata_dict()
            self.assertTrue(meta['Title'].startswith(TITLE + ' - Back to Basics'))
            self.assertEqual(meta['Author'], 'Thomas Helbling')
            self.assertEqual(meta['Subject'], article['description'])
            self.assertTrue(meta['CreationDate'].startswith('D:201711'))
            start, end = pdf[0], pdf[1]
            self.assertTrue(start.get_textpage().get_text_bounded().startswith('38 FINANCE & DEVELOPMENT'))
            return end.get_textpage().get_text_bounded().splitlines()

    @unittest.skipUnless(os.environ.get('R779_EVIDENCE'), 'Set R779_EVIDENCE=target/R779 for source replay')
    def test_originals(self):
        path = Path(os.environ['R779_EVIDENCE'])
        raw = {k: (path / 'imf-agent' / k).read_bytes() for k in FILES}
        for k, data in raw.items():
            self.assertEqual(sha256(data).hexdigest(), FILES[k][1], k)
        meta = json.loads(re.search(r'<script type="application/ld\+json">(.*?)</script>',
                                    raw['article'].decode(), re.S)[1])
        self.assertEqual((meta['headline'], meta['datePublished'], meta['url']), (TITLE, '2017-05-10', ARTICLE.lower()))
        self.assertIn('Thomas Helbling', [x['name'] for x in meta['author']])
        old = raw['web2024'].decode().splitlines()
        html = raw['first'].decode().splitlines()
        self.assertIn('content="2017-05-10"', old[45])
        self.assertIn(f'content="{ARTICLE}"', old[76])
        self.assertEqual(line(old, 812), 'BACK TO BASICS COMPILATION')
        self.assertEqual(line(old, 751), line(html, 467))
        self.assertEqual(line(html, 467), TITLE)
        self.assertEqual(line(old, 755), line(html, 472))
        self.assertEqual(line(html, 472), 'Thomas Helbling')
        self.assertEqual(line(old, 813), line(html, 470))
        self.assertEqual(line(html, 470), meta['description'])
        href, = re.findall(r'<a href="([^"]+)"[^>]*>PDF version</a>', html[463])
        self.assertEqual(urljoin(self.row['reader'], href), PDF)
        self.assertNotEqual(line(old, 832), line(html, 510))  # Other paragraphs differ in substance.
        page = self.pdf_text(path, raw['pdf'], meta)
        self.assertEqual(page[0].strip(), 'Economics Concepts Explained | FINANCE & DEVELOPMENT 39')
        self.assertEqual([line(old, 827), line(html, 500), page[20].strip()], ['Public goods'] * 3)
        for m in self.doc['matches']:
            archived = compact(line(old, m['archived_line']))
            website = compact(line(html, m['imf_line']))
            lo, hi = m['pdf_lines']
            self.assertEqual(website, compact(''.join(page[lo - 1:hi])))
            self.assertEqual((len(archived), len(website)), (m['archive_chars'], m['html_pdf_chars']))
            self.assertEqual(sha256(archived.encode()).hexdigest(), m['archive_sha256'])
            self.assertEqual(sha256(website.encode()).hexdigest(), m['html_pdf_sha256'])
            for diff in reversed(m['differences']):
                i = diff['archive_offset']
                self.assertEqual(archived[i], diff['archive'])
                archived = archived[:i] + diff['imf_pdf'] + archived[i + 1:]
            self.assertEqual(archived, website)


if __name__ == '__main__':
    unittest.main()
