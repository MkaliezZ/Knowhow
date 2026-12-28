"""R768 science. Distinguish textbook level, topic clause and original index entry."""
from fractions import Fraction
import hashlib
import json
import os
from pathlib import Path
import re
import unittest

from r761_placements import before_r792


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R768'
MOE = 'moe-science-2025'
# Topic grade, textbook grade, new edition index, printed page, platform image,
# assigned science clause page, registration page and original textbook figure or box.
EXPECTED = {
    'V157': (6, 8, 4, 115, 120, 43, 44, '图12.3-6'),
    'V158': (5, 8, 6, 90, 97, 36, 38, '图4.1-6、4.1-7'),
    'V167': (4, 4, 5, 105, 110, 85, 85, '活动园'),
}
PAGES = {
    'V157': ('八年级下册', 'e721ecde3af2f6e0350355b4add46ef3fb7bc6d5cc6c35c5c4d8b91503b4b77a'),
    'V158': ('八年级上册', '5661b291f81d1e144f9dbcf8c68fb8e1c6d2bb78ebf1419471c0cfc85bf1dfc8'),
    'V167': ('四年级下册', '6fc8c039c9a062fefebc813783f2a7e69ffeeba67ac1d9ac61c0246f3e1fb9bf'),
}


def read(path):
    return json.loads(path.read_bytes())


def index(path):
    rows = read(path)
    by_id = {x['id']: x for x in rows}
    if len(by_id) != len(rows):
        raise ValueError(f'Repeated group in {path.name}')
    return by_id


class Science(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.pages = index(HERE / 'alternates.json')
        pack = read(ROOT / 'content/subjects/science.json')
        cls.topics = {t['id']: t for t in pack['topics']}
        cls.questions = {q['id']: q for q in pack['questions']}
        cls.clauses = read(ROOT / 'content/standards/science.json')[MOE]

    def test_book_grade_and_registered_volume(self):
        self.assertEqual(self.pages.keys(), EXPECTED.keys())
        earlier = index(HERE.parent / 'R764/alternates.json')
        before = index(HERE.parent / 'R767/remaining.json')
        remaining = index(HERE / 'remaining.json')
        self.assertTrue(self.pages.keys().isdisjoint(index(HERE / 'pages.json')))
        for code, row in self.pages.items():
            prior, gap = earlier[code], remaining[code]
            main, grade, i, page, leaf, _, _, marker = EXPECTED[code]
            topic = self.topics[row['topic']]
            self.assertEqual(gap, before[code])
            self.assertEqual((gap['kind'], gap['topic'], gap['subject']), ('standard', topic['id'], '科学'))
            self.assertEqual((row['title'], row['subject'], row['topic_grade']), (topic['title'], '科学', main))
            self.assertEqual((topic['grade'], row['grade'], row['end_grade'], row['index']), (main, grade, grade, i))
            self.assertEqual((row['printed'], row['leaf'], row['format']), (page, leaf, 'JPEG'))
            self.assertEqual(row['name'], '统编版道德与法治（五四学制）' if code == 'V167' else '人教版物理（2022课标）')
            self.assertEqual(row['volume'], PAGES[code][0])
            self.assertNotEqual(row['name'], prior['name'])
            self.assertEqual(prior['index'], i - 1)
            self.assertEqual(topic['editions'][i-1]['diagnostic_questions'], prior['questions'])
            entry = topic['editions'][i]
            self.assertEqual(entry['band'], '小学' if grade == 4 else '初中')
            for key in ('name', 'volume', 'grade', 'unit', 'chapter', 'location', 'reference', 'reader'):
                self.assertEqual(entry[key], row[key], (code, key))
            self.assertIn(f'印刷第{page}页（国家平台第{leaf}图）', row['location'])
            self.assertIn(row['reason'], row['location'])
            image, = row['sources']
            self.assertIn(marker, image['locator'])
            self.assertEqual((image['url'], image['printed'], image['image']), (entry['reference'], page, leaf))
            self.assertEqual(image['sha256'], PAGES[code][1])
            self.assertEqual([s['image'] for s in row['cover_sources']], [1, 3])
            self.assertIn(row['volume'], row['cover'])
            self.assertIn('人民教育出版社', row['cover'])
            self.assertIn('未标明印次', row['cover_sources'][1]['locator'])
            base = entry['reference'].rsplit('/', 1)[0]
            for source in row['cover_sources'] + [image]:
                self.assertEqual(source['url'], f"{base}/{source['image']}.jpg")
                self.assertIsNone(source['pdf'])
                self.assertRegex(source['sha256'], r'^[a-f0-9]{64}$')

    def test_originating_subject_uses_the_same_image(self):
        for stem, codes in [('physics', ('V157', 'V158')), ('civics', ('V167',))]:
            originals = read(ROOT / 'content/subjects' / (stem + '.json'))['topics']
            for code in codes:
                row = self.pages[code]
                fields = ('reference', 'reader', 'volume', 'unit', 'grade')
                self.assertTrue(any(all(e.get(k) == row[k] for k in fields)
                                    for t in originals for e in t['editions']), code)

    def test_clause_and_registration_are_independent(self):
        registered = index(HERE.parent / 'R747/standards.json')
        proof = {s['printed']: s for s in read(HERE.parent / 'R759/standard-summary.json')['pages']}
        previous = index(HERE.parent / 'R764/alternates.json')
        additions = {}
        for code, row in self.pages.items():
            main, grade, i, page, _, assigned, original, _ = EXPECTED[code]
            old = registered[code]
            self.assertEqual((old['topic'], old['topic_grade'], old['grade']), (row['topic'], main, grade))
            entry, = [e for e in before_r792(self.topics[row['topic']])
                      if (e['name'], e['volume']) == (old['edition'], old['volume'])]
            self.assertEqual((entry['reference'], entry['grade']), (old['url'], grade))
            self.assertFalse(entry.get('diagnostic_questions'))
            self.assertEqual((row['standard'], row['section']), (MOE, previous[code]['section']))
            clause, = [c for c in self.clauses if c['section'] == row['section']]
            self.assertIn(row['topic'], clause['topics'])
            self.assertEqual(clause['printed_pages'], [assigned])
            base, = row['standard_sources']
            registered_page = row['registration_source']
            self.assertEqual((base['url'], base['printed']), (clause['reference'], assigned))
            self.assertEqual((registered_page['url'], registered_page['printed']), (old['url'], original))
            self.assertIn(old['stage'], registered_page['locator'])
            self.assertEqual(base['url'] == registered_page['url'], code == 'V167')
            for src in (base, registered_page):
                stored = proof[src['printed']]
                self.assertEqual((src['sha256'], src['url'], src['pdf']), (stored['sha256'], stored['url'], None))
            pair = [f"{row['topic']}.r768-p{page}-{role}" for role in ('basic', 'transfer')]
            self.assertIs(row['new'], True)
            self.assertEqual(self.topics[row['topic']]['editions'][i]['diagnostic_questions'], pair)
            self.assertEqual(row['questions'], pair)
            for transfer, qid in enumerate(pair):
                q = self.questions[qid]
                self.assertEqual((q['topic'], q['type'], q.get('transfer', False), q['textbook_only']),
                                 (row['topic'], 'choice', bool(transfer), True))
                self.assertTrue(q['hint'] and q['feedback'])
                self.assertEqual(len(q['options']), 3)
                self.assertEqual(len(set(q['options'])), 3)
                self.assertIn(q['correct'], range(3))
                additions[qid] = row['section']
        self.assertEqual(len(additions), 6)
        self.assertEqual({qid for qid in self.questions if '.r768-' in qid}, additions.keys())
        self.assertCountEqual([(q, c['section']) for c in self.clauses for q in c['questions'] if '.r768-' in q],
                              additions.items())

    def item(self, code, position):
        q = self.questions[self.pages[code]['questions'][position]]
        return q['prompt'], q['options'][q['correct']]

    def test_wheel_and_axle_controlled_comparison(self):
        prompt, answer = self.item('V157', 0)
        self.assertIn('固定在一起', prompt)
        self.assertEqual(answer, '外沿对应轮，细轴对应轴，两者一起转动。')
        prompt, answer = self.item('V157', 1)
        self.assertEqual(re.findall(r'(\d+)厘米', prompt), ['6', '3'])
        self.assertIn('第二次把锁调松了', prompt)
        for term in ('固定锁的松紧', '同一位置起转', '沿圆周', '刚能转动时的力'):
            self.assertIn(term, answer)

    def test_pinhole_paths(self):
        basic, red = self.item('V158', 0)
        transfer, prediction = self.item('V158', 1)
        for prompt in (basic, transfer):
            self.assertIn('红点在小孔左上方', prompt)
            self.assertIn('蓝点在小孔左下方', prompt)
        self.assertIn('上半部挡住', basic)
        self.assertIn('右侧足够大的屏', transfer)
        self.assertIn('向右移远', transfer)
        # A ray from (-2, y) crosses the hole at (0, 0); compare screens at x=1 and x=3.
        def heights(x):
            return {color: -Fraction(y*x, 2) for color, y in [('红点', 1), ('蓝点', -1)]}
        near, far = heights(1), heights(3)
        self.assertEqual([color for color, h in near.items() if h < 0], [red.split('，')[0]])
        self.assertGreater(far['蓝点'] - far['红点'], near['蓝点'] - near['红点'])
        self.assertIn('交点上下分得更开', prediction)

    def test_material_does_not_determine_acceptance(self):
        prompt, answer = self.item('V167', 0)
        self.assertIn('只收干燥的废报纸', prompt)
        self.assertEqual(answer, '只有干燥的废报纸。')
        prompt, answer = self.item('V167', 1)
        self.assertIn('仅收空塑料瓶', prompt)
        self.assertIn('塑料气泡膜交给专门回收点', prompt)
        self.assertIn('接收气泡膜的专门回收点', answer)
        self.assertIn('课堂设例', self.pages['V167']['reason'])

    @unittest.skipUnless(os.environ.get('R768_EVIDENCE'), 'Optional local textbook and standard images')
    def test_original_files(self):
        folder = Path(os.environ['R768_EVIDENCE']) / 'main'
        originals = {}
        for code, row in self.pages.items():
            for image in row['cover_sources'] + row['sources']:
                originals[f"{code}-{image['image']}.jpg"] = image['sha256']
            originals[code + '.webp'] = row['registration_source']['sha256']
            if code != 'V167':
                originals[code + '-base.webp'] = row['standard_sources'][0]['sha256']
        self.assertEqual(len(originals), 14)
        for name, sha in originals.items():
            with (folder / name).open('rb') as stream:
                self.assertEqual(hashlib.file_digest(stream, 'sha256').hexdigest(), sha, name)


if __name__ == '__main__':
    unittest.main()
