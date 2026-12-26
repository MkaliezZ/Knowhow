"""Keep the original announcements, later reports and curriculum folios distinct."""
import hashlib
import json
import os
from pathlib import Path
import re
import unittest
from urllib.parse import quote, urldefrag


ROOT = Path(__file__).resolve().parents[1]
IDS = ('V041', 'V042', 'V044', 'V048', 'V049')
SENIOR = 'moe-senior-geography-2025'
HIGH_PDF = 'https://cdn.zizzs.com/zixunzhan/' + quote(
    '普通高中地理课程标准日常修订版（2017年版2025年修订）1762763404306.pdf')
HIGH_SHA = '1f3df5aca5c8d55e8528c6496ab76a7c8c8546424b80402c1f62d2ee88f8df9e'
JUNIOR_PDF = 'https://ncstatic.clewm.net/rsrc/2026/0929/16/999a631b17244b8d9df0ae4ccc1f141d.pdf'
JUNIOR_SHA = 'ae4f7c34ee636745d8dec515b38d4d96037bf174f77c96cb584e0f55e5d27d7e'
CLIMATE = 'https://www.cma.gov.cn/zfxxgk/gknr/qxbg/202602/W020260212534673830823.pdf'
MONTHLY = {
    'V048': ('water', 'wq', 1, '4.3', 21, '全国地表水水质月报',
             'https://www.mee.gov.cn/hjzl/shj/dbsszyb/202601/W020260130584424431431.pdf',
             'd1649705e5a82eb89e3abb74e6eb78165d36485f388f233239b95bc47f27e974'),
    'V049': ('air', 'aq', 2, '4.8', 22, '全国城市空气质量月报',
             'https://www.mee.gov.cn/hjzl/dqhj/cskqzlzkyb/202601/W020260130583204381295.pdf',
             'd93e9d8c0d13945331ddaf1a98a5b4d80e5b0acca320f778c98aa163a3bd0ed8'),
}


def load(name):
    return json.loads((ROOT / name).read_bytes())


class ChinaReadings(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.evidence = load('handoff/R759/china.json')
        cls.rows = {r['id']: r for r in cls.evidence['items']}
        cls.monthly = {r['id']: r for r in load('handoff/R759/alternates.json') if r['id'] in MONTHLY}
        records = load('content/subjects/geography.json')
        names = {r['topic'] for r in cls.rows.values()}
        cls.topics = {r['id']: r for r in records['topics'] if r['id'] in names}
        cls.bank = {q['id']: q for q in records['questions'] if q['topic'] in names}
        standards = load('content/standards/geography.json')
        cls.high = {r['section']: r for r in standards[SENIOR]}
        cls.junior = standards['moe-junior-geography-2025']

    def test_web_records_and_earlier_exercises_survive(self):
        original = {r['id']: r for r in load('handoff/R754/remaining.json')}
        old = {r['id']: r for r in load('handoff/R750/alternates.json')}
        self.assertCountEqual([r['id'] for r in self.evidence['items']], IDS)
        for code in IDS:
            with self.subTest(code=code):
                row, prev = self.rows[code], original[code]
                web = row['original']
                self.assertEqual((row['topic'], row['volume'], web['url']),
                                 (prev['topic'], prev['volume'], prev['reference']))
                self.assertEqual((prev['kind'], row['kind'], web['printed'], web['pdf']),
                                 ('web', 'web', None, None))
                editions = self.topics[row['topic']]['editions']
                self.assertTrue(any((e['name'], e['volume'], e['reference']) ==
                                    (prev['edition'], prev['volume'], web['url']) for e in editions))
                self.assertTrue(any(e['reference'] == old[code]['reference'] and
                                    e.get('diagnostic_questions') == old[code]['questions'] for e in editions))
                for qid in old[code]['questions']:
                    self.assertEqual(self.bank[qid]['topic'], prev['topic'])
                for item in [web, *row['comparison']]:
                    self.assertRegex(item['sha256'], r'^[a-f0-9]{64}$')
                    self.assertTrue(item['locator'])
        self.assertEqual(self.rows['V041']['original']['sha256'], self.rows['V042']['original']['sha256'])
        for code in ('V041', 'V042'):
            self.assertIn('基本', self.rows[code]['volume'])
            self.assertTrue(self.rows[code]['original']['title'].endswith('发布2025年全国自然灾害情况'))
        self.assertEqual(self.rows['V044']['original']['published'], '2026-06-30')
        self.assertIn('27229.3', self.rows['V044']['original']['locator'])

    def test_gazette_and_comparison_boundaries(self):
        gazette = self.evidence['gazette']
        self.assertEqual(gazette['url'], 'https://www.mem.gov.cn/gk/tzgg/yjglbgg/')
        for no, entry in zip(range(84, 89), gazette['contents'], strict=True):
            self.assertIn(f'总第{no}期', entry['locator'])
            self.assertTrue(entry['url'].startswith(gazette['url']))
            self.assertTrue(entry['url'].endswith('.pdf#page=1'))
            self.assertEqual((entry['printed'], entry['pdf']), (None, 1))
        for code, pages in [('V041', [32, 57]), ('V044', [47])]:
            for source, folio in zip(self.rows[code]['comparison'], pages, strict=True):
                self.assertEqual((source['printed'], source['pdf']), (folio, folio + 6))
                self.assertEqual(source['url'], CLIMATE + f'#page={folio + 6}')
                self.assertEqual(source['sha256'], '9648a7255848ebfb0ccb2dce7d14178145ab8a3eefbafee0b6352a7436942a8d')
        self.assertIn('6个登陆广东', self.rows['V041']['comparison'][1]['locator'])
        self.assertIn('地表水资源量', self.rows['V044']['comparison'][0]['locator'])
        for source in self.rows['V042']['comparison']:
            self.assertIn('paper.people.com.cn/rmrb/', source['url'])
            self.assertIn('/2024-08/29/', source['url'])
            self.assertEqual((source['printed'], source['pdf']), (4, None))
        self.assertIn('2024年', self.rows['V042']['limit'])

    def test_monthly_editions_and_standards(self):
        self.assertEqual(self.monthly.keys(), MONTHLY.keys())
        for code, (slug, _, folio, clause, page, title, base, digest) in MONTHLY.items():
            with self.subTest(code=code):
                row, pair = self.rows[code], self.monthly[code]
                topic = self.topics[row['topic']]
                section = '高中选修4 · 环境保护 · ' + clause
                self.assertEqual((topic['grade'], pair['grade'], pair['topic_grade'], pair['end_grade']), (12,) * 4)
                self.assertEqual(pair['topic'], topic['id'])
                self.assertEqual(pair['volume'], '2025年12月' + title)
                self.assertTrue(pair['new'])
                self.assertEqual((pair['printed'], pair['leaf']), (folio, folio + 2))
                self.assertEqual(pair['reference'], base + f'#page={folio + 2}')
                self.assertEqual(pair['reader'], row['comparison'][0]['url'])
                self.assertEqual(row['original']['published'], '2026-01-28')
                self.assertIn('2026年1月30日', row['comparison'][0]['locator'])
                self.assertIn('12月', row['limit'])
                for source in row['comparison'][1:] + pair['sources'] + pair['cover_sources']:
                    self.assertEqual(source['sha256'], digest)
                    self.assertEqual(source['url'], base + '#page=' + str(source['pdf']))
                    self.assertEqual(source['pdf'], 1 if source['printed'] is None else source['printed'] + 2)
                source, = pair['sources']
                self.assertEqual((source['url'], source['printed']), (pair['reference'], folio))
                cover, = pair['cover_sources']
                self.assertEqual(cover['pdf'], 1)
                book = topic['editions'][pair['index']]
                for key in ('name', 'volume', 'unit', 'grade', 'chapter', 'location', 'reference', 'reader'):
                    self.assertEqual(book[key], pair[key])
                self.assertEqual((pair['standard'], pair['section']), (SENIOR, section))
                std, = pair['standard_sources']
                self.assertEqual((std['sha256'], std['printed'], std['pdf']), (HIGH_SHA, page, page + 3))
                self.assertEqual(std['url'], HIGH_PDF + f'#page={page + 3}')
                self.assertEqual(self.high[section]['reference'], std['url'])
                self.assertEqual(self.high[section]['printed_pages'], [page])
                self.assertIn(topic['id'], self.high[section]['topics'])
                expected = [f"{topic['id']}.r759-{slug}-{role}" for role in ('basic', 'transfer')]
                self.assertEqual(pair['questions'], expected)
                self.assertEqual(book['diagnostic_questions'], expected)
                for transfer, qid in enumerate(expected):
                    q = self.bank[qid]
                    self.assertEqual((q['topic'], q['type']), (topic['id'], 'choice'))
                    self.assertIs(q['textbook_only'], True)
                    self.assertIs(q['transfer'], bool(transfer))
                    self.assertEqual(len(q['options']), 4)
                    self.assertEqual(len(set(q['options'])), 4)
                    self.assertIn(q['correct'], range(4))
                    self.assertTrue(q['hint'] and q['feedback'])
                    self.assertEqual([k for k, v in self.high.items() if qid in v['questions']], [section])
                    self.assertEqual([e for e in topic['editions'] if qid in e.get('diagnostic_questions', [])], [book])

    def check_answer(self, code, index, data, answer):
        q = self.bank[self.monthly[code]['questions'][index]]
        for fact in data:
            self.assertIn(fact, q['prompt'])
        self.assertEqual(q['options'][q['correct']], answer)
        return q['feedback']

    def test_water_classes_and_distinct_sections(self):
        nationwide = (15.2, 54.9, 21.9)
        rivers = (16.3, 56.7, 20.2)
        self.check_answer('V048', 0, [f'{n}%' for n in nationwide + rivers],
                          f'主要江河的优良断面比例高出{sum(rivers) - sum(nationwide):.1f}个百分点')
        feedback = self.check_answer('V048', 1, ['132个', '87个', '课堂假设', '40个'],
                                     f'{132 + 87 - 40}个')
        self.assertIn('重合', feedback)
        self.assertIn('题设', feedback)
        self.assertIn('课堂假设', self.monthly['V048']['location'])

    def test_air_city_counts_and_year_over_year_changes(self):
        self.check_answer('V049', 0, ['38城', '7城', '27城', '4城', '不足50%'],
                          f'约{4 / (7 + 27 + 4):.1%}')
        current = 100 - 65.6 - 3.2
        previous = 100 - (65.6 + 15.3) - (3.2 - 2.9)
        feedback = self.check_answer('V049', 1, ['2+36', '65.6%', '下降15.3个百分点', '3.2%', '上升2.9个百分点'],
                                     f'上升{current - previous:.1f}个百分点')
        for value in (current, previous):
            self.assertIn(f'{value:.1f}%', feedback)

    def test_110_numbered_senior_clauses(self):
        # Runs of printed folios in clause order. Elective 4.7 continues onto p.22.
        pages = {
            '高中必修 · 地理1': [10] * 4 + [11] * 8,
            '高中必修 · 地理2': [12] * 11,
            '高中选择性必修1 · 自然地理基础': [13] * 2 + [14] * 7,
            '高中选择性必修2 · 区域发展': [15] * 9,
            '高中选择性必修3 · 资源、环境与国家安全': [16] * 5 + [17] * 3,
            '高中选修1 · 天文学基础': [18] * 10,
            '高中选修4 · 环境保护': [21] * 7 + [22] * 5,
            '高中选修5 · 旅游地理': [22] * 2 + [23] * 7,
            '高中选修6 · 城乡规划': [23] * 3 + [24] * 7,
            '高中选修7 · 政治地理': [24] + [25] * 9,
            '高中选修9 · 地理野外实习': [27] * 10,
        }
        self.assertEqual(sum(map(len, pages.values())), 110)
        for module, folios in pages.items():
            number = re.search(r'\d+', module).group()
            for n, page in enumerate(folios, 1):
                section = f'{module} · {number}.{n}'
                clause = self.high[section]
                span = [21, 22] if section.endswith(' · 4.7') else [page]
                self.assertEqual(clause['printed_pages'], span, section)
                self.assertEqual(clause['reference'], HIGH_PDF + f'#page={page + 3}', section)

    def test_98_junior_geography_clauses(self):
        self.assertEqual(len(self.junior), 98)
        spanning = set()
        for row in self.junior:
            section = row['section']
            start, end = re.search(r'（印刷第(\d+)(?:–(\d+))?页）$', section).groups()
            self.assertEqual(row['printed_pages'], [int(start), int(end)] if end else [int(start)])
            self.assertEqual(row['reference'], JUNIOR_PDF + f'#page={int(start) + 3}')
            if end:
                spanning.add((int(start), int(end)))
        self.assertEqual(spanning, {(8, 9), (16, 17), (31, 32), (49, 50), (50, 51),
                                    (52, 53), (53, 54), (54, 55)})

    @unittest.skipUnless(os.getenv('R759_CHINA_EVIDENCE'), 'Optional local source captures')
    def test_local_documents(self):
        directory = Path(os.environ['R759_CHINA_EVIDENCE'])
        matrix = {
            'V041': ['climate.pdf', 'climate.pdf'],
            'V042': ['weather.html', 'weather.jpg'],
            'V044': ['climate.pdf'],
            'V048': ['wq.html', 'wq.pdf', 'wq.pdf'],
            'V049': ['aq.html', 'aq.pdf', 'aq.pdf'],
        }
        sources = [('climate.html', self.evidence['climate']), ('mem-index.html', self.evidence['gazette'])]
        sources.extend((f'mem{i}.pdf', r) for i, r in enumerate(self.evidence['gazette']['contents'], 84))
        for key, names in matrix.items():
            sources.append((('V041' if key == 'V042' else key) + '.html', self.rows[key]['original']))
            sources.extend(zip(names, self.rows[key]['comparison'], strict=True))
        sources.append(('junior.pdf', dict(url=JUNIOR_PDF, sha256=JUNIOR_SHA)))
        digests = {}
        for name, record in sources:
            if name not in digests:
                with (directory / name).open('rb') as stream:
                    digests[name] = hashlib.file_digest(stream, 'sha256').hexdigest()
            self.assertEqual(digests[name], record['sha256'], name)
            metadata = directory / (name + '.meta')
            if metadata.exists():
                self.assertEqual(urldefrag(record['url']).url, json.loads(metadata.read_bytes())['url'], name)


if __name__ == '__main__':
    unittest.main()
