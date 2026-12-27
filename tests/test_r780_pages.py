"""Eight previously unpaired printed scans, plus a distinct USGS annual report."""
import csv
from hashlib import sha256
import json
import os
from pathlib import Path
import re
import unittest

from test_r779_scans import article_image


ROOT = Path(__file__).resolve().parents[1]
CACHE = os.getenv('R780_EVIDENCE')
STANDARD = 'moe-senior-geography-2025'
# Course clause and printed page, source feature, then what each answer must identify.
CASES = {
    'G4-55-1': ('6.8', 24, '图3.8', ('金山卫', '建港.*铁路'), ('保护地', '保护地外.*货运支线')),
    'G4-57-1': ('6.8', 24, '图3.11', ('废水', '风向.*流向'), ('西吹向东', '居民点以东.*取水口以南')),
    'G4-61-1': ('6.8', 24, '表3.4', ('过境货车', '跨区通行.*枢纽'), ('校门', '分时.*过街时段.*路线')),
    'G5-19-1': ('3.5', 20, '图1.28', ('月径流', '丰枯差异.*减小'), ('边坡', '相近降雨.*排水出口.*冲沟')),
    'G5-35-1': ('3.7', 20, '图2.12', ('四川', '松散泥石.*暴雨径流'), ('两沟', '坡度.*松散物质.*降雨')),
    'G6-20-1': ('4.5', 21, '图2.7', ('藻类', '氮磷浓度.*排水量.*河道'), ('总磷', '先查甲.*3倍.*持续监测')),
    'G6-56-1': ('4.5', 21, '世界水日活动', ('漏水点', '同一水表.*读数之差'), ('冲厕', '^14立方米$')),
    'G7-31-1': ('8.8', 26, '图3.8', ('反射曲线', '近红外.*样点'), ('假彩色', '第一片.*红色显示值.*样点')),
    'V056': ('4.1', 21, '逐小时', ('溶解氧', '同一站.*昼夜.*逐小时'), ('模拟记录', '清晨.*较低.*其他观测')),
}
NEW_READERS = {55: '16114_4.html', 57: '16113.html', 61: '16113_5.html'}


def load(name):
    return json.loads((ROOT / name).read_bytes())


class R780Pages(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = load('handoff/R780/pages.json')
        bank = load('content/subjects/geography.json')
        cls.questions = {q['id']: q for q in bank['questions'] if '.r780-' in q['id']}
        cls.topics = {t['id']: t for t in bank['topics']}

    def test_exact_gap_in_printed_images(self):
        with (ROOT / 'handoff/R779/review.csv').open(encoding='utf-8-sig', newline='') as f:
            old = list(csv.DictReader(f))
        evidence = load('handoff/R779/scans.json') + load('handoff/R779/extra.json')
        printed = {s['reference']: s for s in evidence if s['printed'] is not None}
        paired = {r['原书影'] for r in old if r['题组']}
        additions = [r for r in self.rows if r['book'] is not None]
        self.assertEqual([r['id'] for r in self.rows], list(CASES))
        self.assertEqual((len(printed), len(printed.keys() & paired), len(additions)), (62, 54, 8))
        self.assertEqual({r['reference'] for r in additions}, printed.keys() - paired)
        for r in additions:
            proof = printed[r['reference']]
            b, n = r['book'], r['image']
            self.assertEqual(r['id'], f'G{b}-{n}-1')
            for field in ('book', 'image', 'printed', 'footer', 'position'):
                self.assertEqual(r[field], proof[field])
            self.assertEqual(r['sha256'], proof['image_sha256'])
            self.assertTrue(r['location'].startswith(f'印刷第{n}页（入口书影页脚）'))
            self.assertIn(f' · 书影{n} · ', r['chapter'])
            # A reference in a multi-image note is not a prior assigned question pair.
            self.assertTrue(any(e['知识点编号'] == r['topic'] and e['册名'] == r['volume']
                                and str(n) in m[1].split('、') for e in old
                                if (m := re.search(r'电子书影第([0-9、]+)页', e['定位说明']))))
            if b == 4:
                self.assertNotIn('reader', proof)
                self.assertEqual(r['reader'], 'https://www.dljs.net/dlkb/435/' + NEW_READERS[n])
                self.assertRegex(r['reader_sha256'], '^[0-9a-f]{64}$')
            else:
                for field in ('reader', 'reader_sha256'):
                    self.assertEqual(r[field], proof[field])

    def test_new_jersey_report_not_original_webpage(self):
        r = self.rows[-1]
        doc = load('handoff/R780/nj.json')
        comparison = doc['comparison']
        self.assertEqual((r['id'], r['topic']), ('V056', doc['topic']))
        self.assertFalse(comparison['counts_as_original_page'])
        self.assertNotEqual(r['reader'], doc['reference'])
        self.assertEqual((r['reference'], r['sha256']), (comparison['url'], comparison['sha256']))
        self.assertEqual(r['reference'], r['reader'] + '#page=5')
        self.assertEqual((r['book'], r['image'], r['printed'], comparison['pdf']), (None, None, 5, 5))
        self.assertEqual((r['footer'], r['position']), ('WATER RESOURCES DATA—NEW JERSEY, 2005', '右上'))
        for term in ('6个站', '7天', '逐小时', '模拟'):
            self.assertIn(term, r['location'])

    def test_each_pair_and_independent_curriculum_page(self):
        source, = [s for s in load('handoff/R759/standards.json')['pdfs'] if s['standard'] == STANDARD]
        rules = load('content/standards/geography.json')
        selected = []
        for r in self.rows:
            code = r['id']
            section, page, marker, basic, transfer = CASES[code]
            topic = self.topics[r['topic']]
            self.assertEqual((topic['subject'], topic['grade'], topic['source']), ('地理', 12, STANDARD))
            self.assertEqual((r['grade'], r['topic_grade'], r['end_grade']), (12, 12, 12))
            self.assertIn(marker, r['location'])
            self.assertEqual(r['standard'], STANDARD)
            self.assertEqual(topic['section'].split()[0], section)
            self.assertEqual(r['section'].split(' · ')[-1], section)
            clause, = [c for c in rules[STANDARD] if c['section'] == r['section']]
            self.assertIn(topic['id'], clause['topics'])
            for pages, url in [(r['standard_pages'], r['standard_reference']),
                               (clause['printed_pages'], clause['reference'])]:
                self.assertEqual(pages, [page])
                self.assertEqual(url, source['url'] + f'#page={page + 3}')
            for role, (prompt, answer) in [('basic', basic), ('transfer', transfer)]:
                key = f"{topic['id']}.r780-{code.lower()}-{role}"
                selected.append(key)
                self.assertEqual(key, r['questions'][int(role == 'transfer')])
                self.assertEqual([(s, c['section']) for s, entries in rules.items()
                                  for c in entries for q in c['questions'] if q == key], [(STANDARD, r['section'])])
                q = self.questions[key]
                self.assertEqual((q['topic'], q['type'], q['transfer']), (topic['id'], 'choice', role == 'transfer'))
                self.assertTrue(q['textbook_only'])
                self.assertIn(prompt, q['prompt'])
                self.assertEqual(len(set(q['options'])), 3)
                self.assertEqual([i for i, v in enumerate(q['options']) if re.search(answer, v)], [q['correct']], key)
        self.assertCountEqual(selected, self.questions.keys())

    def test_numerical_evidence(self):
        def transfer(code):
            return self.questions[next(r['questions'][1] for r in self.rows if r['id'] == code)]
        water = transfer('G6-56-1')
        before, repaired, reuse = map(int, re.findall(r'(\d+)立方米', water['prompt']))
        self.assertEqual(water['options'][water['correct']], f'{before - (repaired - reuse)}立方米')
        colors = transfer('G7-31-1')
        a, b = map(int, re.findall(r'(\d+)%', colors['prompt']))
        self.assertIn(f'{a - b}个百分点', colors['feedback'])
        oxygen = transfer('V056')
        afternoon, dawn = map(int, re.findall(r'(\d+)毫克/升', oxygen['prompt']))
        self.assertIn(f'低{afternoon - dawn}毫克/升', oxygen['feedback'])

    @unittest.skipUnless(CACHE, 'Set R780_EVIDENCE to verify the supplied files')
    def test_source_bytes(self):
        root = Path(CACHE)
        for r in self.rows:
            b, n = r['book'], r['image']
            source = root / ('nj/intro.05.pdf' if b is None else f'main/b{b}_{n}.img')
            data = source.read_bytes()
            self.assertEqual(sha256(data).hexdigest(), r['sha256'], source)
            if b is None:
                self.assertTrue(data.startswith(b'%PDF-'))
                continue
            self.assertEqual(data[:4] + data[8:12], b'RIFFWEBP')
            if b == 4:
                article = (root / 'main' / NEW_READERS[n]).read_bytes()
                self.assertEqual(sha256(article).hexdigest(), r['reader_sha256'])
                self.assertEqual(article_image(article, False), r['reference'])


if __name__ == '__main__':
    unittest.main()
