"""R799 external references. Run offline, optionally with R799_EVIDENCE."""
from collections import Counter
import csv
import hashlib
import html
import json
import os
from pathlib import Path
import re
import unicodedata
import unittest
from urllib.parse import urlsplit
import zipfile

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R799'
EVIDENCE = os.getenv('R799_EVIDENCE')
WHO = ('V124', 'V125', 'V129', 'V130')


def read(path):
    return json.loads(path.read_bytes())


def digest(text):
    return hashlib.sha256(text.encode()).hexdigest()


def letters(text):
    return re.sub('[^a-z]', '', unicodedata.normalize('NFKC', text).lower())


def body(text):
    return ' '.join(html.unescape(re.sub('<[^>]+>', ' ', text)).split())


def files(obj):
    if isinstance(obj, dict):
        if 'file' in obj:
            yield obj['file'], obj['sha256']
        for v in obj.values():
            yield from files(v)
    elif isinstance(obj, list):
        for item in obj:
            yield from files(item)


class Outside(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with (HERE / 'outside.csv').open(encoding='utf-8-sig', newline='') as f:
            cls.rows = list(csv.DictReader(f))
        cls.by_id = {r['编号']: r for r in cls.rows}
        cls.who = {r['id']: r for r in read(HERE / 'who.json')}
        cls.ct = read(HERE / 'ct.json')

    def test_live_editions_and_questions(self):
        self.assertEqual([r['编号'] for r in self.rows],
                         [f'P{i:03}' for i in range(1, 212)] + [f'W{i:02}' for i in range(1, 14)] + list(WHO))
        expected, bank = {}, {}
        selected = {(a['topic'], a['index']) for a in self.who.values()}
        for stem in ('physics', 'biology'):
            data = read(ROOT / 'content/subjects' / (stem + '.json'))
            bank.update((q['id'], q) for q in data['questions'] if not q.get('preview'))
            for t in data['topics']:
                for i, e in enumerate(t.get('editions', [])):
                    site = urlsplit(e.get('reference', '')).hostname
                    if ((t['id'], i) in selected or
                            (t['subject'] == '物理' and e.get('grade', t['grade']) >= 10
                             and site and not site.endswith(('.cbern.com.cn', '.bdfz.net')))):
                        expected[t['id'], i] = (t, e)
        pairs = []
        self.assertEqual((len(expected), len({k for k, _ in expected})), (228, 66))
        for r in self.rows:
            key = r['知识点编号']
            t, e = expected.pop((key, int(r['登记索引'])))
            self.assertEqual((r['知识点'], r['学科'], int(r['主年级']), int(r['用书年级'])),
                             (t['title'], t['subject'], t['grade'], e.get('grade', t['grade'])))
            self.assertEqual([r[f] for f in ('资料', '册次', '单元', '章节', '登记网址', '阅读入口')],
                             [e.get(k, '') for k in ('name', 'volume', 'unit', 'chapter', 'reference', 'reader')])
            self.assertTrue(r['核查说明'])
            pair = r['基础题'], r['迁移题']
            self.assertEqual(pair, tuple(e.get('diagnostic_questions') or ('', '')))
            if pair[0]:
                for j, q in enumerate(pair):
                    self.assertEqual((bank[q]['topic'], bool(bank[q].get('transfer'))), (key, bool(j)))
                pairs.append(pair)
        self.assertFalse(expected)
        self.assertEqual((len(pairs), len(set(pairs)), len({q for p in pairs for q in p})), (133, 99, 187))

    def test_file_and_printed_pages(self):
        # Keyed by PDF number and by actual file leaf, including all cross-page ranges.
        std = {i: i - 3 for i in range(38, 45)}
        pages = [std, std, {303: 291, 768: 756, 793: 781, 794: 782, 821: 809, 826: 814},
                 {828: 810, 830: 812}, {1: ''}, {11: 2}, {1: ''}, {1: ''}, {9: 9},
                 {839: 821, 943: 925, 991: 973, 1017: 999, 1029: 1011, 1034: 1016},
                 {824: 809, 841: 826, 924: 909, 972: 957, 1017: 1002},
                 {17: 17}, {54: 54}, {1: ''}, {1: ''}, {1: ''}]
        ranges = {'P149': ('781–783', '793–795'), 'P161': ('814–815', '826–827'),
                  'P188': ('973–974', '991–992')}
        pdfs, source, signatures = [], {}, {}
        for r in self.rows:
            filename = r['校验文件']
            url, _, anchor = r['登记网址'].partition('#')
            self.assertEqual(source.setdefault(filename, url), url)
            self.assertRegex(r['SHA256'], r'^[0-9a-f]{64}$')
            self.assertEqual(signatures.setdefault(filename, r['SHA256']), r['SHA256'])
            if r['编号'].startswith('P'):
                if url not in pdfs:
                    pdfs.append(url)
                k = pdfs.index(url)
                self.assertEqual(filename, f'external/{k}.pdf')
                self.assertEqual(r['资料类别'], '物理课标' if k < 2 else '物理拓展读物')
                self.assertRegex(anchor, r'^page=[1-9]\d*$')
                leaf = int(anchor[5:])
                start = str(pages[k][leaf])
                self.assertEqual((r['书中页码'], r['PDF文件页']), ranges.get(r['编号'], (start, str(leaf))))
                self.assertEqual(r['PDF文件页'].split('–')[0], str(leaf))
            else:
                self.assertEqual(r['资料类别'], '世卫组织网页' if r['编号'] in WHO else '物理网页')
                self.assertEqual((r['书中页码'], r['PDF文件页']), ('', ''))
                self.assertTrue(filename.endswith('.html'))
        self.assertEqual(len(pdfs), 16)
        self.assertEqual(signatures['external/0.pdf'], signatures['external/1.pdf'])
        self.assertEqual(len(set(signatures.values())), 25)
        self.assertEqual(digest(json.dumps(signatures, sort_keys=True)),
                         '0a2331cd093ffb2bff364663de8c24e85f7fd550ab21ae793f42dd445b800394')
        counts = Counter((r['资料类别'], bool(r['书中页码'])) for r in self.rows)
        self.assertEqual(counts, {('物理课标', True): 144, ('物理拓展读物', True): 55,
                                  ('物理拓展读物', False): 12, ('物理网页', False): 13, ('世卫组织网页', False): 4})

    def test_who_companions_do_not_supply_web_folios(self):
        old = {r['id']: r['registered'] for r in read(HERE.parent / 'R797/proof.json')}
        self.assertEqual(list(self.who), list(WHO))
        for code, a in self.who.items():
            r = self.by_id[code]
            self.assertEqual((a['topic'], a['index'], a['chapter'], a['reference'], a['reader'], a['questions']),
                             (r['知识点编号'], int(r['登记索引']), r['章节'], r['登记网址'], r['阅读入口'],
                              [r['基础题'], r['迁移题']]))
            self.assertEqual((a['topic_grade'], a['grade']), (int(r['主年级']), int(r['用书年级'])))
            m = a['original']
            self.assertEqual((m['url'], m['sha256'], m['file'], m['printed'], m['pdf']),
                             (r['登记网址'].split('#')[0], r['SHA256'], r['校验文件'], None, None))
            self.assertTrue(a['same_bytes_as_R797'])
            self.assertFalse(a['counts_as_original_page'])
            self.assertEqual((m['url'], m['sha256'], a['index']),
                             tuple(old[code][k] for k in ('url', 'sha256', 'index')))
        for code, role, printed, leaf in [('V124', 'parallel', 44, 41), ('V125', 'parallel', 22, 22),
                                          ('V125', 'also', 42, 39), ('V130', 'parallel', 2, 9)]:
            doc = self.who[code][role]
            self.assertEqual((doc['printed'], doc['pdf'], doc['reader']), (printed, leaf, doc['url'] + f'#page={leaf}'))
            self.assertFalse(doc['counts_as_original_page'])
        self.assertEqual(self.who['V124']['comparison']['longest_common_span']['chars'], 281)
        self.assertNotIn('parallel', self.who['V129'])
        self.assertEqual([a['date'] for a in self.who['V129']['catalogs']], ['2022-12-02', '2025-08-11'])
        m = self.who['V130']
        self.assertEqual((m['catalog']['listed_pages'], m['parallel']['file_pages']), (99, 91))
        x = m['example']
        self.assertEqual([round(100 * x['count'] / z) for z in reversed(x['denominator_range'])],
                         x['printed_percentages'])
        self.assertEqual(x['printed_percentages'], [45, 56])

    def test_ct_comparison(self):
        ct = self.ct
        web = self.by_id['W01']
        self.assertEqual((ct['topic'], ct['index']), (web['知识点编号'], int(web['登记索引'])))
        self.assertEqual(ct['original'], dict(file=web['校验文件'], url=web['登记网址'], sha256=web['SHA256']))
        for label, date in [('document', 'July 2025'), ('prior', 'Dec. 2019')]:
            doc = ct[label]
            self.assertEqual((doc['date'], doc['pdf'], doc['printed']), (date, 1, None))
        related = [r for r in self.rows if r['知识点编号'] == ct['topic'] and r['校验文件'] == ct['prior']['file']]
        self.assertEqual([int(r['登记索引']) for r in related], [5, 6, 7])
        self.assertEqual(ct['prior']['indexes'], [5, 6, 7])
        for r in related:
            self.assertEqual((r['登记网址'], r['SHA256']), (ct['prior']['reader'], ct['prior']['sha256']))
        self.assertEqual([(c['letters'], c['matches_web'], c['matches_2019']) for c in ct['comparisons']],
                         [(470, True, True), (152, True, False)])

    if EVIDENCE:
        def test_original_files(self):
            base = Path(EVIDENCE).resolve()
            sources = {r['校验文件']: r['SHA256'] for r in self.rows}
            for name, value in files([self.who, self.ct]):
                self.assertEqual(sources.setdefault(name, value), value)
            for name, value in sources.items():
                path = (base / name).resolve()
                self.assertTrue(path.is_relative_to(base))
                hash_ = hashlib.sha256()
                with path.open('rb') as f:
                    for chunk in iter(lambda: f.read(1 << 20), b''):
                        hash_.update(chunk)
                self.assertEqual(hash_.hexdigest(), value, name)
            for code, row in self.who.items():
                page = (base / row['original']['file']).read_text()
                anchor = 'id="' + row['reader'].split('#')[1] + '"'
                self.assertIn(anchor, page)
                if code in ('V124', 'V125'):
                    end = '</div>' if code == 'V124' else '</p>'
                    span = body(page.split(anchor, 1)[1].split('<p>', 1)[1].split(end, 1)[0])
                    cmp = row['comparison']
                    self.assertEqual(dict(chars=len(span), sha256=digest(span)), cmp['web'])
                    if code == 'V125':
                        revised = (span.replace('to the real-time', 'to real-time').replace('opinions', 'opinion')
                                   .replace('health or', 'health, or').replace('(hazard) such', '(hazard), such'))
                        self.assertEqual(dict(chars=len(revised), sha256=digest(revised)), cmp['paper'])
                if code == 'V129':
                    for ref in row['catalogs']:
                        self.assertIn(ref['url'], page)
                if 'catalog' in row:
                    catalog = (base / row['catalog']['file']).read_text()
                    self.assertIn(row['parallel']['url'], html.unescape(catalog))
            with zipfile.ZipFile(base / self.ct['bundle']['file']) as z:
                self.assertEqual(z.read(self.ct['member']), (base / self.ct['document']['file']).read_bytes())
            page = (base / self.ct['original']['file']).read_text()
            self.assertIn(urlsplit(self.ct['bundle']['url']).path, page)
            text = letters(body(page))
            for c in self.ct['comparisons']:
                start = text.index(c['start'])
                span = text[start:text.index(c['end'], start) + len(c['end'])]
                self.assertEqual((len(span), digest(span)), (c['letters'], c['sha256']))


if __name__ == '__main__':
    unittest.main()
