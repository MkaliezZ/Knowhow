"""Verify lesson spans against the documents, not an assumed page offset."""
from collections import Counter
from hashlib import sha256
import json
import os
from pathlib import Path
import re
from runpy import run_path
import unittest
from urllib.parse import parse_qs, urlsplit

ROOT = Path(__file__).resolve().parents[1]
R = ROOT / 'handoff/R786'
EVIDENCE = os.environ.get('R786_EVIDENCE')


def load(path):
    return json.loads(path.read_text(encoding='utf-8'))


def compact(s):
    return re.sub('[^0-9一-鿿]', '', s)


class OriginalPages(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.sources = {d['id']: d for d in load(R / 'sources.json')}
        cls.lessons = load(R / 'lessons.json')
        cls.rows = load(R / 'locations.json')
        cls.science = [r for r in cls.rows if r['stem'] == 'science']
        cls.history = [r for r in cls.rows if r['stem'] == 'history']
        cls.ledger = {(x['book'], x['chapter']): x for x in cls.lessons}

    def test_catalog_and_current_placements(self):
        self.assertEqual((len(self.sources), len(self.ledger)), (17, 191))
        self.assertEqual((len(self.science), len(self.history)), (518, 21))
        self.assertEqual(len({r['topic'] for r in self.rows}), 438)
        self.assertEqual(len({(r['topic'], r['index']) for r in self.rows}), 539)
        self.assertEqual(sum(bool(r['current'].get('diagnostic_questions')) for r in self.rows), 363)
        for stem, rows in [('science', self.science), ('history', self.history)]:
            topics = {t['id']: t for t in load(ROOT / f'content/subjects/{stem}.json')['topics']}
            for r in rows:
                old, cur, src = r['previous'], r['current'], self.sources[r['book']]
                t = topics[r['topic']]
                self.assertEqual(t['editions'][r['index']], cur)
                self.assertEqual(t['title'], r['title'])
                expected = dict(old, reader=old['reference'], location=cur['location'],
                                reference=src['url'] + '#page=' + str(r['pdf']))
                if r.get('scope') == 'conflict':
                    self.assertTrue(old['chapter'].startswith('第13课 '))
                    self.assertEqual((r['book'], r['printed']), ('h4', 81))
                    expected.update(chapter='第14课 文化传承的多种载体及其发展', unit='文化的传承与保护')
                self.assertEqual(cur, expected)
                self.assertEqual((cur['name'], cur['volume'], cur['chapter']),
                                 (src['edition'], src['volume'], r['chapter']))
                url = urlsplit(cur['reader'])
                self.assertEqual(url.hostname, 'basic.smartedu.cn')
                self.assertEqual(parse_qs(url.query)['contentId'], [src['url'].rsplit('/', 1)[1]])
                self.assertLessEqual(1, r['pdf'])
                self.assertLessEqual(r['last_pdf'], src['pages'])
                self.assertEqual(r['last_pdf'] - r['pdf'], r['end'] - r['printed'])
                label = str(r['printed'])
                if stem == 'science':
                    label += '–' + str(r['end'])
                    self.assertEqual(parse_qs(url.query)['page'], [str(r['pdf'])])
                    lesson = self.ledger[r['book'], r['chapter']]
                    for f in ('printed', 'end', 'pdf', 'last_pdf'):
                        self.assertEqual(r[f], lesson[f])
                self.assertTrue(cur['location'].startswith(f"印刷第{label}页（PDF第{r['pdf']}页）"))
        self.assertEqual(Counter(r['scope'] for r in self.history), {'direct': 2, 'context': 18, 'conflict': 1})
        self.assertEqual(len({(r['book'], r['printed']) for r in self.history}), 19)

    def test_spans_and_links(self):
        counts = Counter((r['book'], r['chapter']) for r in self.science)
        self.assertEqual(counts, {k: v['placements'] for k, v in self.ledger.items()})
        pages = [(r['book'], f) for r in self.lessons for f in range(r['printed'], r['end'] + 1)]
        self.assertEqual(len(pages), len(set(pages)))
        self.assertEqual(len(pages), 758)
        self.assertEqual([(x['id'], x['end'], x['review']) for x in self.lessons if x['review']],
                         [('S5B-03', 9, 10), ('S5B-16', 61, 62)])
        for book, source in self.sources.items():
            if book.startswith('h'):
                continue
            term = 'upper' if book.endswith('a') else 'lower'
            year = '2019' if source['toc'] == 4 else '2024'
            doc = ROOT / f'content/textbooks/science-pep-hubei-grade{book[0]}-{term}-{year}.md'
            text = doc.read_text(encoding='utf-8')
            links = re.findall(r'\[(第\d+课[^\]]*)\]\((https?://[^)]*?)\)', text)
            lessons = [x for x in self.lessons if x['book'] == book]
            for (chapter, link), row in zip(links, lessons, strict=True):
                self.assertEqual(compact(chapter), compact(row['chapter']))
                self.assertEqual(link, f"{source['url']}#page={row['pdf']}")

    def test_all_activity_pairs_and_rule_scope(self):
        build = run_path(str(R / 'build.py'))
        groups = build['groups']()
        ids = [q['id'] for g in groups for q in g['questions']]
        self.assertEqual(len(set(ids)), 964)
        self.assertEqual(Counter(g['subject'] for g in groups), {'科学': 483, '历史': 21})
        self.assertEqual({g['id'].rsplit('-', 1)[0] for g in groups if g['subject'] == '科学'},
                         {r['id'] for r in self.lessons})
        self.assertEqual(sum(not g['standards'] for g in groups), 201)
        self.assertEqual(sum(g['grade'] != g['topic_grade'] for g in groups), 169)
        for subject, stem in [('科学', 'science'), ('历史', 'history')]:
            topics, bank, rules = build['curriculum'](stem)
            for g in (g for g in groups if g['subject'] == subject):
                qids = [q['id'] for q in g['questions']]
                self.assertTrue(any(ed.get('diagnostic_questions') == qids and ed['reference'] == g['reference']
                                    for ed in topics[g['topic']]['editions']))
                self.assertEqual([bank[q].get('transfer', False) for q in qids], [False, True])
                found = []
                for rows in rules.values():
                    for rule in rows:
                        if g['topic'] in rule['topics']:
                            selected = [k in rule['questions'] for k in qids]
                            kind = ('题组' if all(selected) else '仅基础题' if selected[0] else
                                    '仅迁移题' if selected[1] else '知识点')
                            found.append((rule['section'], kind))
                self.assertEqual(found, [(r['section'], r['kind'].split(' · ')[-1]) for r in g['standards']])

    @unittest.skipUnless(EVIDENCE, 'Set R786_EVIDENCE to the original files directory')
    def test_original_folios_and_titles(self):
        import pypdfium2 as pdf
        root = Path(EVIDENCE) / 'main/originals'
        for key, source in self.sources.items():
            path = root / source['file']
            self.assertEqual(sha256(path.read_bytes()).hexdigest(), source['sha256'])
            book = pdf.PdfDocument(path)
            self.assertEqual(len(book), source['pages'])
            history = key.startswith('h')
            toc = source['toc'] if history else [source['toc']]
            listing = compact(''.join(book[n-1].get_textpage().get_text_bounded() for n in toc))
            rows = self.history if history else self.lessons
            for row in (r for r in rows if r['book'] == key):
                name = compact(row['chapter'].split(' ', 1)[1])
                if history:
                    self.assertIn(compact(row['chapter']), listing)
                else:
                    self.assertIn(name + str(row['printed']), listing)
                    self.assertIn(name, compact(book[row['pdf'] - 1].get_textpage().get_text_bounded()))
                for leaf in range(row['pdf'], row['last_pdf'] + 1):
                    pg = book[leaf-1]
                    w, h = pg.get_size()
                    text = pg.get_textpage()
                    foot = text.get_text_bounded(0, 0, w, h * (.10 if history else .08)).split('仅供')[0].strip()
                    n = str(row['printed'] + leaf - row['pdf'])
                    self.assertRegex(foot, rf'(?<!\d){n}(?!\d)', (key, leaf, n))
                if row.get('review'):
                    self.assertIn('单元回顾', compact(book[row['last_pdf']].get_textpage().get_text_bounded()))
            book.close()

    def test_it_catalog(self):
        it = load(R / 'it.json')
        self.assertEqual(it['ids'], [f'V{i:03}' for i in range(20, 30)])
        self.assertEqual(it['new_original_pages'], 0)
        self.assertEqual(len(it['sources']), 13)
        for item in it['sources']:
            self.assertRegex(item['sha256'], '^[0-9a-f]{64}$')
            if EVIDENCE:
                path = Path(EVIDENCE) / 'it' / item['file']
                self.assertEqual(sha256(path.read_bytes()).hexdigest(), item['sha256'])


if __name__ == '__main__':
    unittest.main()
