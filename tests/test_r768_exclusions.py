"""Disambiguate the two SSTE electives from previews of similarly numbered courses."""
from hashlib import sha256
import html
import json
import os
from pathlib import Path
import re
import unittest

from check_r772_sessions import before_r772
from page_reference import has_page


ROOT = Path(__file__).resolve().parents[1]
LOCAL = os.environ.get('R768_EVIDENCE')
PREVIEWS = [
    ('选择性必修1 数据与数据结构', '91706324', '978-7-5428-7732-1', '978-7-5428-7732-1',
     '2022年7月第1版，2025年12月第8次印刷', 'eee603eb5c9964e0b7c5005d634863940652bf42913b66d9910cff5a820a0195'),
    ('选择性必修2 网络基础', '153291', '978-7-5428-7470-2', '978-7-5428-7733-8',
     '2022年7月第1版，2026年8月第9次印刷', '1d37f38ff1383dd52717e368b4b0ac4c982fde9f43a9c63305afe16ffe68d823'),
]


def read(name):
    return json.loads((ROOT / name).read_bytes())


def compact(markup):
    return re.sub(r'\s+', '', html.unescape(re.sub('<[^>]*>', '', markup)))


class Electives(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.doc = read('handoff/R768/exclusions.json')
        cls.catalog = read('handoff/R764/catalog.json')
        cls.gaps = {r['id']: r for r in read('handoff/R768/remaining.json') if 'V020' <= r['id'] <= 'V029'}
        bank = read('content/subjects/information-technology-senior.json')
        cls.topics = {t['id']: t for t in bank['topics']}

    def original(self, code):
        old = self.gaps[code]
        book, = [e for e in self.topics[old['topic']]['editions']
                 if (e['name'], e['volume']) == (old['edition'], old['volume'])]
        return before_r772(code, old['topic'], book)

    def test_elective_catalog_only(self):
        self.assertEqual(self.doc['new_original_pages'], 0)
        self.assertIs(self.doc['counts_as_original_page'], False)
        self.assertEqual(list(self.gaps), [f'V{i:03d}' for i in range(20, 30)])
        previous = read('handoff/R758/information-technology.json')['books']
        starts = {}
        for row, target, old in zip(self.doc['excluded'], self.catalog['missing'], previous, strict=True):
            self.assertEqual((row['target'], row['target_isbn'], row['target_url'], row['ids']),
                             (target['title'], target['isbn'], target['url'], target['ids']))
            for key in ('chief_editor', 'publication', 'publisher'):
                self.assertEqual(row[key], old[key])
            self.assertEqual((row['printed'], row['pdf']), (None, None))
            self.assertEqual(row['projects'], [{k: p[k] for k in ('id', 'unit', 'project', 'catalog_start')}
                                               for p in old['projects']])
            self.assertEqual([p['id'] for p in row['projects']], row['ids'])
            for p in row['projects']:
                gap, book = self.gaps[p['id']], self.original(p['id'])
                self.assertEqual((gap['kind'], '信息技术 ' + gap['volume']), ('index', row['target']))
                self.assertEqual((book['reference'], gap['reference']), (row['target_url'], row['target_url']))
                self.assertEqual(book['grade'], 12)
                self.assertFalse(has_page(book))
                self.assertFalse(book.get('diagnostic_questions'))
                self.assertIn('出版社目录', book['location'])
                self.assertTrue(book['unit'].startswith(p['unit']))
                self.assertTrue(book['chapter'].startswith(p['project'].split('、')[0] + ' '))
                if p['catalog_start'] is not None:
                    starts[p['id']] = p['catalog_start']
                    self.assertIn(f"第{p['catalog_start']}页起", book['location'])
        self.assertEqual(starts, {'V027': 106, 'V028': 2, 'V029': 81})

    def test_previews_and_national_catalog(self):
        for row, expected in zip(self.doc['excluded'], PREVIEWS, strict=True):
            title, number, preview_isbn, cover_isbn, printing, digest = expected
            preview, cover = row['preview'], row['official_cover']
            self.assertEqual(row['actual_title'], title)
            self.assertEqual(preview['url'], f'https://www.yeyulingfeng.com/wendang/{number}.html')
            self.assertEqual((preview['isbn'], cover['isbn']), (preview_isbn, cover_isbn))
            self.assertNotIn(row['target_isbn'], {preview_isbn, cover_isbn})
            self.assertEqual((cover['image'], cover['printing'], cover['sha256']), (1, printing, digest))
            book, = [b for b in self.catalog['books'] if b['title'] == '普通高中教科书·信息技术' + title]
            self.assertIn('/assets/' + book['id'] + '.t/zh-CN/', cover['url'])
            self.assertTrue(cover['url'].endswith('/transcode/image/1.jpg'))
            for key in ('target_sha256', 'catalog_sha256'):
                self.assertRegex(row[key], '^[0-9a-f]{64}$')
            self.assertRegex(preview['sha256'], '^[0-9a-f]{64}$')
        self.assertIsNone(self.doc['lecture']['sha256'])
        self.assertIn('必修一', self.doc['lecture']['locator'])

    @unittest.skipUnless(LOCAL, 'Optional R768_EVIDENCE/it snapshots')
    def test_local_sources(self):
        def checked(name, digest):
            raw = (Path(LOCAL) / 'it' / name).read_bytes()
            self.assertEqual(sha256(raw).hexdigest(), digest, name)
            return raw

        for i, (row, original, preview) in enumerate(zip(self.doc['excluded'], ('algorithm', 'mobile'),
                                                        ('data', 'network'), strict=True), start=1):
            raw = checked(original + '.html', row['target_sha256']).decode()
            text = compact(raw)
            self.assertIn(compact(row['target']), text)
            self.assertIn('ISBN：' + row['target_isbn'], text)
            self.assertIn('著译者：' + row['chief_editor'] + '主编', text)
            self.assertIn('出版时间：' + row['publication'], text)
            for tab in ('messages', 'fujian'):
                body = re.search(f'id="{tab}">(.*?)</div>', raw, re.S)[1]
                self.assertEqual(compact(body), '')
                self.assertNotRegex(body, r'<(?:img|iframe|a)\b')
            catalog = compact(re.search('id="profile">(.*?)</div>', raw, re.S)[1])
            self.assertEqual(sha256(catalog.encode()).hexdigest(), row['catalog_sha256'])
            for p in row['projects']:
                book = self.original(p['id'])
                unit = re.split(r'第[一二三四五]单元', catalog.split(compact(book['unit']), 1)[1], maxsplit=1)[0]
                self.assertIn(compact(book['chapter']), unit)
                if p['id'] == 'V020':
                    self.assertIn('项目十三寻找重复数据', unit)
                if p['catalog_start']:
                    self.assertRegex(unit, re.escape(compact(book['chapter'])) + r'[^…]+…+' +
                                     str(p['catalog_start']) + r'(?!\d)')
            markup = checked(preview + '.html', row['preview']['sha256']).decode()
            self.assertIn('选修' + str(i), re.search('<title>(.*?)</title>', markup, re.S)[1])
            body = compact(markup).split('文档文本内容', 1)[1][:1200]
            self.assertIn(compact(row['actual_title']), body)
            self.assertIn(row['preview']['isbn'], body)
            self.assertNotIn(row['target_isbn'], body)
            if i == 1:
                self.assertIn('2025年7月第7次印刷', body)
            image = checked(preview + '-1.jpg', row['official_cover']['sha256'])
            self.assertTrue(image.startswith(b'\xff\xd8\xff'))


if __name__ == '__main__':
    unittest.main()
