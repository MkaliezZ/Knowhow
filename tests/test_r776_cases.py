"""Check the FSC journal and RGS river material against the two distinct web lessons."""
from hashlib import sha256
import json
import os
from pathlib import Path
import re
import unittest


ROOT = Path(__file__).resolve().parents[1]
LOCAL = os.getenv('R776_EVIDENCE')
CASES = {
    'V058': ('weston.pdf', 'dunes.html', 'https://cdn.fieldstudiescouncil.net/fsj/fs2016_weston.pdf',
             'f1109a160a86dd2e5617978c6c261b0e199b79bb070502153b906d0fb388a083', 4, 3, 3, 3, 5, '9.4'),
    'V061': ('rivers.pdf', 'checklist.html', 'https://www.rgs.org/media/3qfgmhmn/riverprocessesandmanagementriversfieldwork.pdf',
             '97c9ad78d8c5bbb764822a52c95f0b566cd02f2745cc26b073dc42ab63729df9', 26, 20, None, 5, 7, '9.1'),
}


def read(name):
    return json.loads((ROOT / name).read_bytes())


def by_code(items):
    return {r['id']: r for r in items}


DATA = read('handoff/R776/cases.json')
ARCHIVE = by_code(read('handoff/R759/field.json')['checks'])


class Cases(unittest.TestCase):
    def test_distinct_sources(self):
        self.assertEqual(set(DATA), set(CASES))
        pending = by_code(read('handoff/R775/remaining.json'))
        for code, (_, _, url, digest, size, leaf, page, _, _, clause) in CASES.items():
            row = DATA[code]
            book, web = row['book'], row['original']
            self.assertFalse(row['counts_as_original_page'])
            self.assertFalse(row['direct_lesson'])
            self.assertEqual((row['section'], row['grade']), ('高中选修9 · 地理野外实习 · ' + clause, 12))
            self.assertEqual((book['url'], book['reference'], book['sha256']), (url, url + f'#page={leaf}', digest))
            self.assertEqual((book['pages'], book['pdf'], book['printed']), (size, leaf, page))
            self.assertEqual((web['url'], row['topic']), (pending[code]['reference'], pending[code]['topic']))
            self.assertEqual((web['printed'], web['pdf']), (None, None))
            for k in ('url', 'captured_url', 'section_sha256', 'questions', 'locator'):
                self.assertEqual(web[k], ARCHIVE[code]['original'][k])
        for term in ('E. Weston', 'PHILLIPS', '18/07/2016'):
            self.assertIn(term, DATA['V058']['book']['identity'])
        self.assertIn('插值图', DATA['V058']['book']['locator'])
        self.assertIn('Things to think about', DATA['V061']['book']['locator'])
        self.assertIn('不用这份材料作实际出行', DATA['V061']['scope'])
        extra = DATA['V058']['attachment']
        self.assertEqual((extra['pages'], extra['pdf'], extra['printed']), (2, 2, None))
        self.assertEqual(extra['url'], 'https://web.archive.org/web/20190421075149id_/' +
                         extra['link'].replace('http:', 'https:'))
        self.assertIn('Soil texture', extra['scope'])
        self.assertEqual(extra['sha256'], 'f06e047f6a4693e34b79a7a37c72c282f062b6ea0d8b8a5cb24fbdc5fca3f2c8')

    def test_assigned_pairs_and_evidence_limits(self):
        bank = read('content/subjects/geography.json')
        topics, questions = by_code(bank['topics']), by_code(bank['questions'])
        rules = read('content/standards/geography.json')['moe-senior-geography-2025']
        alts = by_code(read('handoff/R776/alternates.json'))
        keys = {'V058': [(0, ('总体趋势', '低值丘顶', '高值洼地')), (1, ('估计值', '假设', '样点', '放牧记录'))],
                'V061': [(2, ('前期记录缺失', '降雨', '水情资料')), (0, ('第一版', '签收依据', '第二版', '待核对'))]}
        for code, row in DATA.items():
            topic, alt = topics[row['topic']], alts[code]
            old, pos = CASES[code][7:9]
            source, book = topic['editions'][old], topic['editions'][pos]
            rule, = [r for r in rules if r['section'] == row['section']]
            self.assertEqual((rule['printed_pages'], rule['reference']), ([27], alt['standard_sources'][0]['url']))
            self.assertTrue(rule['reference'].endswith('#page=30'))
            self.assertIn(topic['id'], rule['topics'])
            self.assertEqual((topic['grade'], alt['index'], book['grade']), (12, pos, 12))
            self.assertEqual((source['reference'], source['diagnostic_questions']),
                             (row['original']['url'], row['original']['questions']))
            self.assertEqual(book['reader'], source['reference'])
            for k in ('name', 'volume', 'reference'):
                self.assertEqual(book[k], row['book'][k])
                self.assertEqual(alt[k], book[k])
            self.assertEqual((alt['leaf'], alt['printed'], alt['sources'][0]['sha256']),
                             tuple(row['book'][k] for k in ('pdf', 'printed', 'sha256')))
            self.assertEqual(row['questions'], book['diagnostic_questions'])
            self.assertEqual(row['questions'], alt['questions'])
            self.assertEqual([rule['questions'].count(k) for k in row['original']['questions'] + row['questions']],
                             [1, 1, 1, 1])
            for i, (answer, terms) in enumerate(keys[code]):
                q = questions[row['questions'][i]]
                self.assertEqual(q['id'], row['topic'] + '.r776-' + code.lower() + ('-transfer' if i else '-basic'))
                self.assertEqual((q['topic'], q['correct'], q['transfer'], q['textbook_only']),
                                 (row['topic'], answer, bool(i), True))
                for term in terms:
                    self.assertIn(term, q['options'][answer])

    @unittest.skipUnless(LOCAL, 'Set R776_EVIDENCE to the R776 evidence folder')
    def test_local_documents_and_assigned_links(self):
        folder = Path(LOCAL) / 'field'
        for code, row in DATA.items():
            pdf, html = CASES[code][:2]
            self.assertEqual(sha256((folder / pdf).read_bytes()).hexdigest(), row['book']['sha256'])
            raw = (folder / html).read_bytes()
            self.assertEqual(sha256(raw).hexdigest(), row['original']['sha256'])
            src = ARCHIVE[code]['original']
            start = raw.index(src['start_inclusive'].encode())
            end = raw.index(src['end_exclusive'].encode(), start + 1)
            self.assertEqual(sha256(raw[start:end]).hexdigest(), src['section_sha256'])
            links = re.findall(r'href=["\']([^"\']+)', raw.decode())
            self.assertFalse(any(row['book']['url'].rsplit('/', 1)[1] in a for a in links))
            if code == 'V058':
                extra = row['attachment']
                self.assertTrue(any(a.endswith(extra['link']) for a in links))
                self.assertEqual(sha256((folder / 'opal.pdf').read_bytes()).hexdigest(), extra['sha256'])


if __name__ == '__main__':
    unittest.main()
