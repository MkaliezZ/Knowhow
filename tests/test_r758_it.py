"""R758 publisher lookup notes are not page evidence for the ten electives."""
import json
from pathlib import Path
import unittest

from check_r772_sessions import before_r772
from page_reference import has_page, page_numbers


ROOT = Path(__file__).resolve().parents[1]
STANDARD = 'moe-senior-information-technology-2025'
# Required evidence, earlier release, textbook grade, printed page, image / PDF leaf.
PROJECTS = {
    'V020': ('两处正文 输入规模 操作次数 辅助存储', 755, 11, 112, 119),
    'V021': ('贪心选择 适用条件 最优性', 754, 11, 89, 96),
    'V022': ('子问题划分 终止 合并', 755, 11, 131, 138),
    'V023': ('系数 读取次序 起始值 乘加', 757, 12, 13, 13),
    'V024': ('状态 初值 复用 递推', 757, 12, 20, 20),
    'V025': ('分支约束 撤销 本层选择', 757, 12, 6, 6),
    'V026': ('树图 节点访问次序', 754, 11, 88, 95),
    'V027': ('权限 保存 导出 风险 防控', 755, 10, 131, 140),
    'V028': ('使用场所 办理流程 前后变化', 754, 10, 37, 44),
    'V029': ('本地记录 存取 重开 核对结果', 757, 11, 69, 76),
}
STARTS = {'V027': 106, 'V028': 2, 'V029': 81}


def read(path):
    return json.loads((ROOT / path).read_bytes())


class ElectivesR758(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.notes = read('handoff/R758/information-technology.json')
        cls.gaps = {g['id']: g for g in read('handoff/R754/remaining.json')}
        bank = read('content/subjects/information-technology-senior.json')
        cls.topics = {t['id']: t for t in bank['topics']}
        cls.questions = {q['id']: q for q in bank['questions']}

    def check_source(self, source, url, digest):
        self.assertEqual((source['url'], source['sha256']), (url, digest))
        self.assertTrue(source['locator'].strip())
        self.assertIsNone(source['printed'])
        self.assertIsNone(source['pdf'])

    def test_catalogs_and_isbns(self):
        self.assertEqual((self.notes['status'], self.notes['new_original_pages']), ('index', 0))
        self.assertIn('目录起页仅用于索书', self.notes['scope'])
        old = read('handoff/R749/information-technology.json')['catalog_R749']
        expected = [
            ('9787542878250', 'G·4626', '73520fa32a95d3c2ee3433f69e06447f2b843d654c252868315a5671a60a8bea'),
            ('9787542871411', 'G·4176', '0a0ef48c9a91178b66ce85d9f02aa2554330117c9805e542d8ee57b363f7c2fe'),
        ]
        for book, prior, (digits, suffix, digest) in zip(self.notes['books'], old, expected, strict=True):
            self.assertEqual((book['publisher'], book['chief_editor']), ('上海科技教育出版社', '郑骏'))
            self.assertEqual(book['title'], '信息技术 ' + prior['volume'])
            self.assertEqual((book['isbn'], book['publication']), (prior['isbn'], prior['publication']))
            self.assertEqual((book['isbn13'], book['listing_suffix']), (digits, suffix))
            self.assertEqual(book['isbn'].replace('-', ''), digits)
            self.assertEqual(sum(int(d) * (1 if i % 2 == 0 else 3) for i, d in enumerate(digits)) % 10, 0)
            self.assertIsNone(book['edition'])
            self.assertIsNone(book['printing'])
            self.check_source(book['source'], prior['url'], digest)
            self.assertCountEqual([p['id'] for p in book['projects']], list(prior['projects']))
            for p in book['projects']:
                old_locator = prior['projects'][p['id']].split('，')[0]
                self.assertEqual(p['unit'] + p['project'], old_locator)

    def test_lookup_scope_and_contacts(self):
        request = self.notes['request']
        self.check_source(request['source'], 'https://www.sste.com/index.php/Tsub2.html?materials=2&orderway=desc',
                          '3adca8d1b110dddca5d9ed500dac9584fe24e30a8d6e3da7e08539700051578d')
        self.assertEqual(request['editorial'], {'phone': '021-64704112', 'email': 'kj_jishu@126.com'})
        self.assertEqual(request['distribution']['phone'], '021-64704878')
        general = request['general']
        self.check_source(general['source'], 'https://www.sste.com/p/contact.html',
                          'a863bdc60c7e07314bab997ff4a0af7011ab9ad1f5f01955d640347243e3e277')
        self.assertEqual((general['phone'], general['email']), ('021-53203393', 'market1@sste.com'))
        for term in 'ISBN 出版年月 授权 封面 扉页 版次 印次 版权页 正文完整页脚 跨页 未致电或发信'.split():
            self.assertIn(term, request['steps'])
        shnu, shanghai, worldcat = self.notes['libraries']
        self.check_source(shnu['source'], 'https://lib.shnu.edu.cn/_t763/a7/71/c26069a698225/page.psp',
                          '858f351ff0e79fe205db416654a2c1a1ca16572a065ebde209718685255dd49f')
        self.assertEqual(shnu['lookup'], 'https://findshnu.libsp.cn/#/Home')
        self.assertIn('未核实两册馆藏', shnu['scope'])
        self.assertEqual(shanghai['lookup'], 'https://vufind.library.sh.cn/')
        self.assertIn('不判断馆藏', shanghai['scope'])
        self.assertEqual(worldcat['lookup'], ['https://search.worldcat.org/search?q=bn%3A' + b['isbn13']
                                             for b in self.notes['books']])
        self.assertIn('未确认馆藏', worldcat['scope'])

    def test_original_entries_stay_unpaged(self):
        entries = [(b, p) for b in self.notes['books'] for p in b['projects']]
        self.assertCountEqual([p['id'] for _, p in entries], list(PROJECTS))
        for book, p in entries:
            code = p['id']
            with self.subTest(code=code):
                gap = self.gaps[code]
                self.assertEqual((gap['topic'], gap['kind']), (p['topic'], 'index'))
                self.assertEqual(gap['reference'], book['source']['url'])
                self.assertEqual(p['catalog_start'], STARTS.get(code))
                self.assertIsNone(p['printed'])
                self.assertIsNone(p['pdf'])
                for term in PROJECTS[code][0].split():
                    self.assertIn(term, p['request'])
                topic = self.topics[p['topic']]
                original, = [e for e in topic['editions']
                             if (e['name'], e['volume']) == (gap['edition'], gap['volume'])]
                original = before_r772(code, topic['id'], original)
                self.assertEqual((original['reference'], original['reader']), (gap['reference'], gap['reference']))
                self.assertEqual((topic['grade'], original['grade']), (12, 12))
                self.assertIn('出版社目录', original['location'])
                if code in STARTS:
                    self.assertIn(f'第{STARTS[code]}页起', original['location'])
                self.assertFalse(has_page(original))
                self.assertFalse(original.get('diagnostic_questions'))

    def test_existing_companion_pairs(self):
        rows = {(v, row['id']): row for v in (754, 755, 757)
                for row in read(f'handoff/R{v}/alternates.json') if row['subject'] == '信息科技'}
        clauses = read('content/standards/information-technology-senior.json')[STANDARD]
        selected = []
        for code, (_, release, grade, page, leaf) in PROJECTS.items():
            with self.subTest(code=code):
                # V029 and Mobile CSP V015 share one topic and the same R690 pair.
                row = rows[release, 'V015' if code == 'V029' else code]
                gap = self.gaps[code]
                self.assertEqual(row['topic'], gap['topic'])
                topic = self.topics[gap['topic']]
                book = topic['editions'][row['index']]
                self.assertNotEqual((book['name'], book['volume']), (gap['edition'], gap['volume']))
                for field in ('name', 'volume', 'reference', 'location', 'grade'):
                    self.assertEqual(book[field], row[field])
                self.assertTrue(has_page(book))
                self.assertEqual((row['topic_grade'], row['grade'], row['printed'], row['leaf']),
                                 (12, grade, page, leaf))
                pdf = code in ('V023', 'V024', 'V025')
                self.assertEqual(page_numbers(book), (str(page), '' if pdf else str(leaf)))
                proof, = row['sources']
                self.assertEqual((proof['url'], proof['printed'], proof['pdf' if pdf else 'image']),
                                 (book['reference'], page, leaf))
                self.assertEqual(row['standard'], STANDARD)
                clause, = [c for c in clauses if c['section'] == row['section']]
                self.assertIn(topic['id'], clause['topics'])
                suffix = 'r690.' if code == 'V029' else f'r{release}-p{page}-'
                pair = [f"{topic['id']}.{suffix}{kind}" for kind in ('basic', 'transfer')]
                self.assertEqual(row['questions'], pair)
                self.assertEqual(book['diagnostic_questions'], pair)
                for transfer, key in enumerate(pair):
                    question = self.questions[key]
                    self.assertEqual(question['topic'], topic['id'])
                    self.assertIs(question['transfer'], bool(transfer))
                    self.assertIs(question['textbook_only'], True)
                    self.assertEqual(clause['questions'].count(key), 1)
                selected.extend(pair)
        self.assertEqual(len(set(selected)), 20)


if __name__ == '__main__':
    unittest.main()
