"""R765 source boundaries, printed folios and independent traversal checks."""
import hashlib
import json
import os
from pathlib import Path
import unittest

from r761_placements import before_r789


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R765'
CACHE = os.environ.get('R765_EVIDENCE')
IMAGES = {
    1: 'eee603eb5c9964e0b7c5005d634863940652bf42913b66d9910cff5a820a0195',
    3: '00e96d0563ce0bdf6d6621e3fcd576cddbea32b024a998f842a70f1a22535ded',
    7: '565d0a8f9f723510a90f3a643ce26e61c24cf2c1fcc16e2a863a49c9c20c28e2',
    96: '82e9ff206f81018cf38a47f6dd3ff88f779f322c6c651c04e7d348bc500d8d58',
    97: '39067a3a24126f2375482252171f150fa963eafa52100819df55a36591a898ac',
    98: 'ea49ed770e74eceeecf116e8be3ecbb085315bea77c6740a758fb5ac50786139',
}
BASE = ('https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/'
        'a9b4af5a-f005-479b-a5b2-ab2524954488.t/zh-CN/1772437676076/transcode/image/')


def read(path):
    return json.loads(path.read_bytes())


def order(records, *, post=False):
    token = next(records)
    if token == '#':
        return []
    left, right = order(records, post=post), order(records, post=post)
    return left + right + [token] if post else left + [token] + right


class Sources(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.page, = read(HERE / 'alternates.json')
        cls.old = {r['id']: r for r in read(HERE.parent / 'R764/remaining.json')}

    def digest(self, name, expected):
        if CACHE:
            with (Path(CACHE) / name).open('rb') as f:
                self.assertEqual(hashlib.file_digest(f, 'sha256').hexdigest(), expected, name)

    def test_tide_credits_not_a_printed_page(self):
        note = read(HERE / 'tide.json')
        old = self.old['V205']
        for key in ('id', 'topic', 'edition', 'volume', 'status'):
            self.assertEqual(note[key], old[key])
        self.assertEqual(note['volume'], '选修1 宇宙与地球')
        self.assertIsNone(note['printed'])
        editor, copyright_page = note['sources']
        self.assertIn('主编刘南，副主编朱光良，绘图李宏庆、郭威', editor['locator'])
        self.assertIn('2005年6月第1版，7月第1次印刷，ISBN 7-107-18668-X', copyright_page['locator'])
        self.assertIn('未给出图2.28所在页', note['limit'])
        self.assertIn('第56页图2.24', note['limit'])
        original = read(HERE.parent / 'R748/tides.json')['sources'][0]
        for k in ('url', 'index', 'sha256', 'index_sha256'):
            self.assertEqual(copyright_page[k], original[k])
        self.assertEqual(editor['url'], 'https://images.szxuexiao.com/uploadimages/keben/W020100827393112255548.gif')
        self.assertEqual(editor['sha256'], '3f4281b2e19e7ffa82f35a0212e8e4ed99b36f5b0c7c8c15e6becc4ac821381a')
        self.assertEqual(editor['index_sha256'], '7f2225c823a2b15c7b0cfc396abd3fcf41f1f04ccfb5df227dd16d312c594625')
        for source, n, image, index in [(editor, 8214, 'editor.gif', 'board.htm'),
                                         (copyright_page, 8213, 'sz.gif', 'h8213')]:
            self.assertEqual(source['index'], f'https://zxkeben.szxuexiao.com/html/{n}.html')
            self.assertEqual((source['printed'], source['pdf']), (None, None))
            self.digest('tide/' + image, source['sha256'])
            self.digest('tide/' + index, source['index_sha256'])
        topic, = [t for t in read(ROOT / 'content/subjects/science.json')['topics'] if t['id'] == old['topic']]
        edition, = [e for e in before_r789(topic) if (e['name'], e['volume']) == (old['edition'], old['volume'])]
        self.assertEqual(edition['reference'], 'https://www.dljs.net/uploads/allimg/rjxx1/59.jpg')
        self.assertFalse(edition.get('diagnostic_questions'))

    def test_textbook_folios(self):
        p = self.page
        for part in ('普通高中教科书 信息技术 选择性必修1 数据与数据结构', '郑骏', '上海科技教育出版社',
                     '2022年7月第1版', '2025年12月第8次印刷', '978-7-5428-7732-1'):
            self.assertIn(part, p['cover'])
        left, right = p['neighbors']
        main, = p['sources']
        self.assertEqual(([r['image'] for r in p['cover_sources']], left['image'], main['image'], right['image']),
                         ([1, 3, 7], 96, 97, 98))
        self.assertEqual((p['printed'], p['leaf'], p['reference']), (90, 97, BASE + '97.jpg'))
        self.assertEqual(main['mirror'], main['url'].replace('r2-ndr', 'r3-ndr'))
        self.assertIn('图4-12', left['locator'])
        self.assertIn('单元练习第1题', main['locator'])
        self.assertIn('第3题', main['locator'])
        self.assertIn('未印页脚', right['locator'])
        for source in p['cover_sources'] + [left, main, right]:
            n = source['image']
            url = BASE + f'{n}.jpg'
            self.assertIn(source['url'], (url, url.replace('r2-ndr', 'r3-ndr')))
            self.assertEqual((source['printed'], source['pdf']), ({96: 89, 97: 90}.get(n), None))
            self.assertEqual(source['sha256'], IMAGES[n])
            self.digest(f'it/{n}.jpg', IMAGES[n])

    def test_topic_section_and_traversals(self):
        p, old = self.page, self.old['V026']
        self.assertEqual((p['id'], p['subject'], p['topic']), ('V026', '信息科技', old['topic']))
        self.assertEqual((old['volume'], p['volume']), ('选修1 算法初步', '选择性必修1 数据与数据结构'))
        self.assertEqual((p['grade'], p['end_grade'], p['topic_grade'], p['index']), (11, 11, 12, 6))
        pack = read(ROOT / 'content/subjects/information-technology-senior.json')
        topic, = [t for t in pack['topics'] if t['id'] == p['topic']]
        self.assertEqual((topic['title'], topic['grade']), (p['title'], 12))
        self.assertEqual(topic['editions'][0]['reference'], old['reference'])
        prev, = [a for a in read(HERE.parent / 'R754/alternates.json') if a['id'] == 'V026']
        for entry in (prev, p):
            book = topic['editions'][entry['index']]
            for key in ('name', 'volume', 'reference', 'chapter', 'grade'):
                self.assertEqual(book[key], entry[key])
            self.assertEqual(book['diagnostic_questions'], entry['questions'])
        self.assertEqual(p['standard'], 'moe-senior-information-technology-2025')
        self.assertEqual(p['section'], '选修模块 1 算法初步 · 内容要求 1.4 · 印刷第33页')
        rules = read(ROOT / 'content/standards/information-technology-senior.json')[p['standard']]
        clause, = [r for r in rules if r['section'] == p['section']]
        src, = p['standard_sources']
        self.assertEqual((src['printed'], src['pdf'], clause['printed_pages']), (33, 36, [33]))
        self.assertEqual(src['url'], clause['reference'])
        self.assertTrue(src['url'].endswith('#page=36'))
        self.assertEqual(src['sha256'], 'bcbc9c5d7e07b1941c52fd8280ea194fbf4d923700c2ddcd36906ebd9c453d73')
        self.digest('main/standard.pdf', src['sha256'])
        self.assertIn(p['topic'], clause['topics'])
        self.assertTrue(set(prev['questions'] + p['questions']) <= set(clause['questions']))
        pair = [p['topic'] + '.r765-p90-' + role for role in ('basic', 'transfer')]
        self.assertEqual(p['questions'], pair)
        bank = {q['id']: q for q in pack['questions'] if '.r765-' in q['id']}
        self.assertEqual(set(pair), bank.keys())
        for i, sequence in enumerate(('1 0 # 1 # # 1 # #', 'M A # D # # B C # # #')):
            q, tokens = bank[pair[i]], iter(sequence.split())
            answer = (' ' if i else '').join(order(tokens, post=not i))
            self.assertEqual(list(tokens), [])
            self.assertIn(sequence if i else '左孩子只有一个右孩子', q['prompt'])
            self.assertEqual((q['topic'], q['transfer'], q['textbook_only']), (p['topic'], bool(i), True))
            self.assertEqual(q['options'][q['correct']], answer)
            self.assertEqual(q['options'].count(answer), 1)


if __name__ == '__main__':
    unittest.main()
