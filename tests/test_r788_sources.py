"""R788 reading links. Match the existing edition and question pair before replaying the source."""
from collections import Counter, defaultdict
import gzip
from hashlib import sha256
from html.parser import HTMLParser
import json
import os
from pathlib import Path
import re
import unittest

from r761_placements import before_r793
from urllib.parse import quote, unquote, urlsplit


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R788'
EVIDENCE = os.environ.get('R788_EVIDENCE')
STEMS = {
    '化学': 'chemistry', '地理': 'geography', '生物': 'biology',
    '信息科技': 'information-technology-senior', '历史': 'history', '思想政治': 'politics',
}
NEW_PAIRS = {f'V{n:03}' for n in (62, 63, 70, 71, 72, 74, 75, 81, 86, 88, 89, 100, 101, 103, 106)}


def load(path):
    return json.loads(path.read_bytes())


def index(path):
    rows = load(path)
    result = {r['id']: r for r in rows}
    if len(result) != len(rows):
        raise ValueError(f'Duplicate source key in {path}')
    return result


class Article(HTMLParser):
    """Index element locations and rendered words, excluding comments and embedded code."""

    def __init__(self, html):
        super().__init__()
        self.parts = []
        self.anchors = set()
        self.hidden = []
        self.feed(html)
        self.close()
        self.text = ' '.join(''.join(self.parts).split())

    def handle_starttag(self, tag, attrs):
        if tag == 'body' and self.hidden == ['head']:  # V038 omits the optional </head>.
            self.hidden.pop()
        if tag in ('script', 'style', 'noscript', 'template', 'head'):
            self.hidden.append(tag)
        if self.hidden:
            return
        for attr, value in attrs:
            if value and (attr == 'id' or (attr == 'name' and tag == 'a')):
                self.anchors.add(value)
        if tag in ('br', 'div', 'p', 'li', 'tr', 'td', 'section', 'article', 'h1', 'h2', 'h3', 'h4'):
            self.parts.append(' ')

    def handle_endtag(self, tag):
        if self.hidden and tag == self.hidden[-1]:
            self.hidden.pop()

    def handle_data(self, text):
        if not self.hidden:
            self.parts.append(text)


def decode(raw):
    try:
        return raw.decode('utf-8-sig')
    except UnicodeDecodeError:
        return raw.decode('gb18030' if b'gb' in raw[:1024].lower() else 'cp1252')


def passage(fragment):
    encoded = fragment.removeprefix(':~:text=')
    words = unquote(encoded, errors='strict')
    if not words.strip() or quote(words, safe='').replace('-', '%2D') != encoded:
        raise ValueError(f'Non-canonical text fragment: {fragment}')
    if (len(words) > 20 if re.search(r'[\u3400-\u9fff]', words) else len(words.split()) > 8):
        raise ValueError(f'Long text fragment: {fragment}')
    return words


class SourceLinks(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = index(HERE / 'anchors.json')
        cls.editions = index(HERE / 'editions.json')
        cls.changes = index(HERE / 'changes.json')
        cls.classics = index(HERE.parent / 'R777/classics.json')
        cls.gaps = index(HERE.parent / 'R785/remaining.json')
        cls.prior = {
            **index(HERE.parent / 'R770/native.json'),
            **index(HERE.parent / 'R771/web.json'),
            **index(HERE.parent / 'R774/data.json'),
        }

    def test_current_editions_use_the_original_questions(self):
        wanted = {f'V{n:03}' for n in range(30, 62) if n != 55}
        wanted.update(('V016', 'V066', 'V067', 'V076', 'V087'))
        wanted.update(('V124', 'V125', 'V129', 'V130', 'V131', 'V134', 'V135',
                       'V140', 'V141', 'V142', 'V143', 'V145', 'V146'))
        wanted.update(NEW_PAIRS)
        self.assertEqual(self.rows.keys(), wanted)
        self.assertEqual(self.changes.keys(), wanted - {'V043', 'V057'})
        self.assertEqual(Counter(r['subject'] for r in self.rows.values()),
                         {'化学': 4, '地理': 26, '生物': 13, '信息科技': 1, '历史': 1, '思想政治': 19})
        self.assertEqual(len({(r['topic'], r['index']) for r in self.rows.values()}), len(wanted))
        all_questions = [q for r in self.rows.values() for q in r['questions']]
        self.assertEqual(len(set(all_questions)), 2 * len(wanted))
        for subject, stem in STEMS.items():
            subset = [r for r in self.rows.values() if r['subject'] == subject]
            bank = load(ROOT / 'content/subjects' / f'{stem}.json')
            topics = {t['id']: t for t in bank['topics']}
            questions = {q['id']: q for q in bank['questions']}
            for r in subset:
                code = r['id']
                with self.subTest(code=code):
                    gap = self.gaps[code]
                    self.assertEqual((r['subject'], r['topic']), (gap['subject'], gap['topic']))
                    self.assertEqual(gap['kind'], 'web')
                    self.assertIsNone(r['printed'])
                    self.assertIsNone(r['pdf'])
                    self.assertIs(r['counts_as_original_page'], False)
                    topic = topics[r['topic']]
                    self.assertEqual(topic['title'], r['title'])
                    self.assertIn(r['index'], range(len(topic['editions'])))
                    e = before_r793(topic)[r['index']]
                    self.assertEqual((e['name'], e['volume']), (gap['edition'], gap['volume']))
                    for field in ('grade', 'chapter', 'reference', 'reader'):
                        self.assertEqual(e[field], r[field], field)
                    self.assertEqual(e['diagnostic_questions'], r['questions'])
                    if code in self.changes:
                        change = self.changes[code]
                        for field in ('topic', 'index', 'subject'):
                            self.assertEqual(r[field], change[field])
                        self.assertEqual(change['current'], e)
                        expected = dict(change['previous'], reader=r['reader'])
                        if code in NEW_PAIRS:
                            self.assertNotIn('diagnostic_questions', expected)
                            expected.update(location=e['location'], diagnostic_questions=r['questions'])
                        self.assertNotEqual(change['previous'], expected)
                        self.assertEqual(expected, e)
                    if code in NEW_PAIRS:
                        self.assertEqual(r['questions'], [
                            f"{r['topic']}.r788-{code.lower()}-{level}" for level in ('basic', 'transfer')])
                    elif code == 'V034':
                        self.assertEqual(r['questions'], [f"{r['topic']}.{k}" for k in ('q1', 'q3')])
                    else:
                        prior = self.prior[code]
                        for field in ('topic', 'grade', 'reference', 'questions'):
                            self.assertEqual(r[field], prior[field], field)
                    for i, qid in enumerate(r['questions']):
                        q = questions[qid]
                        self.assertEqual(q['topic'], topic['id'])
                        self.assertIs(q.get('transfer', False), bool(i))
                        self.assertEqual(q['type'], 'choice')
                        self.assertIn(q['correct'], range(len(q['options'])))
            del bank, topics, questions

    def test_source_urls_and_anchor_forms(self):
        files, urls = {}, {}
        modes = Counter()
        for code, r in self.rows.items():
            with self.subTest(code=code):
                url, sep, fragment = r['reader'].partition('#')
                modes[urlsplit(url).hostname == 'web.archive.org', fragment.startswith(':~:text=')] += 1
                self.assertEqual((url, sep), (r['url'], '#'))
                self.assertTrue(fragment and r['locator'].strip())
                self.assertEqual(urlsplit(url).scheme, 'https')
                self.assertRegex(r['sha256'], r'^[0-9a-f]{64}$')
                self.assertNotIn('..', Path(r['file']).parts)
                self.assertFalse(Path(r['file']).is_absolute())
                self.assertEqual(files.setdefault(r['file'], r['sha256']), r['sha256'])
                self.assertEqual(urls.setdefault(url, r['sha256']), r['sha256'])
                if fragment.startswith(':~:text='):
                    passage(fragment)
                else:
                    self.assertNotIn(':~:', fragment)
                base = self.gaps[code]['reference'].split('#')[0]
                original = re.sub(r'^https://web\.archive\.org/web/\d{14}(?:id_)?/', '', url)
                if code in self.classics:
                    base = self.classics[code]['url'].split('#')[0]
                elif code == 'V058':
                    base = base.replace('/succession./', '/succession/')
                self.assertEqual(original, base)
                if code == 'V076':
                    self.assertTrue(r['reference'].endswith('.xlsx'))
                    self.assertTrue(url.endswith('.html'))
                else:
                    self.assertEqual(r['reference'], self.gaps[code]['reference'])
        self.assertEqual((len(files), len(urls), len(set(urls.values()))), (57, 57, 57))
        # First flag denotes an archive link, second a browser text fragment.
        self.assertEqual(modes, {(False, False): 32, (False, True): 22,
                                 (True, False): 8, (True, True): 2})

    def test_print_options_do_not_supply_publisher_pages(self):
        self.assertEqual(self.editions.keys(), {'V036', 'V142'})
        for code, entry in self.editions.items():
            row = self.rows[code]
            for field in ('topic', 'index', 'questions', 'reference', 'reader',
                          'printed', 'pdf', 'counts_as_original_page'):
                self.assertEqual(entry[field], row[field])
            sources = entry['sources']
            self.assertIn((row['file'], row['sha256']), [(s['file'], s['sha256']) for s in sources])
            for source in sources:
                self.assertIsNone(source['printed'])
                self.assertIsNone(source['pdf'])
                self.assertRegex(source['sha256'], r'^[0-9a-f]{64}$')
                self.assertEqual(urlsplit(source['url']).scheme, 'https')
                self.assertTrue(source['locator'].strip())
        cloud = self.editions['V036']
        older = load(HERE.parent / 'R775/cloud.json')
        self.assertEqual(cloud['topic'], older['topic'])
        for key, printed in [('book', 39), ('revised', 48)]:
            self.assertEqual(older[key]['printed'], printed)
            self.assertIn(f'印刷第 {printed} 页', cloud['paper_boundary'])
        archived, current, script, script_copy = cloud['sources']
        self.assertEqual(current['url'], cloud['reference'])
        self.assertEqual(script['url'], 'https://cloudatlas.wmo.int/scripts/jquery.PrintArea.js')
        for old, live in [(archived, current), (script_copy, script)]:
            self.assertEqual(old['sha256'], live['sha256'])
            self.assertTrue(old['url'].startswith('https://web.archive.org/web/20241227'))
            self.assertTrue(old['url'].endswith('id_/' + live['url']))
        pdq = self.editions['V142']
        self.assertEqual((pdq['version'], pdq['updated']), ('NBK66011.10', '2023-10-20'))
        self.assertEqual(pdq['characters'], 17247)
        self.assertEqual(pdq['sha256'], 'cce9a5deb390ca337d245cf1a61478db8c509430472af9fc7dc313ae491f4939')
        base = 'https://www.ncbi.nlm.nih.gov/sites/books/NBK66011/?report='
        self.assertEqual([s['url'] for s in pdq['sources']],
                         [pdq['reference'], base + 'reader#CDR0000453888__53',
                          base + 'printable#CDR0000453888__53'])

    @unittest.skipUnless(EVIDENCE, 'Set R788_EVIDENCE to compare the WMO and PDQ print views')
    def test_print_view_replay(self):
        def read_text(source):
            raw = (Path(EVIDENCE) / source['file']).read_bytes()
            self.assertEqual(sha256(raw).hexdigest(), source['sha256'])
            return decode(raw)

        archived, current, script, script_copy = map(read_text, self.editions['V036']['sources'])
        self.assertEqual(archived, current)
        self.assertEqual(script_copy, script)
        lines = current.splitlines()
        self.assertIn('jquery.PrintArea.js', lines[79])
        self.assertIn('$("#printButton").click', lines[137])
        self.assertIn('$("#printableArea").printArea({mode:"iframe"', lines[138])
        self.assertIn('title="Print Friendly and PDF"', lines[364])
        self.assertIn('id="printableArea"', lines[376])
        self.assertIn("document.createElement('iframe')", script)
        self.assertIn('paWindow.print();', script)
        pdq = self.editions['V142']
        for position, source in enumerate(pdq['sources']):
            page = read_text(source)
            article = Article(page)
            self.assertIn(urlsplit(source['url']).fragment, article.anchors)
            if position == 1:
                self.assertIn('NBK66011.10 October 20, 2023 (Displayed Version)', article.text)
                self.assertRegex(article.text, r'NBK66011\.5 [A-Za-z]+ \d+, 2017')
            starts = [m.start() for m in re.finditer(r'<h2\b', page)]
            self.assertTrue(Article(page[starts[7]:]).text.startswith('About This PDQ Summary'))
            body = ''.join(Article(page[starts[0]:starts[7]]).text.split())
            if position == 0:
                self.assertEqual(body.count('GotoHealthProfessionalVersion'), 1)
                body = body.replace('GotoHealthProfessionalVersion', '')
            else:
                self.assertEqual(body.count('KeyPointsforThisSection'), 6)
                body = body.replace('KeyPointsforThisSection', 'KeyPoints')
            self.assertEqual(len(body), pdq['characters'])
            self.assertEqual(sha256(body.encode()).hexdigest(), pdq['sha256'])

    @unittest.skipUnless(EVIDENCE, 'Set R788_EVIDENCE to verify original files and HTML targets')
    def test_original_hashes_and_targets(self):
        by_file = defaultdict(list)
        for row in self.rows.values():
            by_file[row['file']].append(row)
        for name, entries in by_file.items():
            raw = (Path(EVIDENCE) / name).read_bytes()
            digest = sha256(raw).hexdigest()
            compressed = raw.startswith(b'\x1f\x8b')
            page = decode(gzip.decompress(raw) if compressed else raw)
            article = Article(page)
            for r in entries:
                with self.subTest(code=r['id'], file=name):
                    self.assertEqual(digest, r['sha256'])
                    fragment = urlsplit(r['reader']).fragment
                    if r['id'] in ('V041', 'V042'):
                        self.assertTrue(compressed)
                    if fragment.startswith(':~:text='):
                        words = passage(fragment)
                        # The Bureau of Statistics sends matching desktop and mobile copies.
                        copies = 2 if r['id'] in ('V075', 'V076') else 1
                        self.assertEqual(article.text.casefold().count(words.casefold()), copies, words)
                        if copies == 2:
                            self.assertEqual(urlsplit(r['url']).hostname, 'www.stats.gov.cn')
                            desktop = page.index('<div class="detail-text-content mhide">')
                            mobile = page.index('<div class="mobile-content pchide">')
                            text = Article(page[desktop:mobile]).text
                            self.assertEqual(text.count(words), 1)
                            self.assertTrue(Article(page[mobile:]).text.startswith(text))
                    else:
                        self.assertTrue(unquote(fragment) in article.anchors, fragment)
                        if r['id'] == 'V143':
                            self.assertEqual(fragment, 'NCI-glossary-app-root')
                            self.assertIn('window.GlossaryApp', page)


if __name__ == '__main__':
    unittest.main()
