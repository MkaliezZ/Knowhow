"""Offline scope of the R764 national textbook catalogue for V020–V029."""
from hashlib import sha256
import json
import os
from pathlib import Path
import re
import unittest


H = Path(__file__).resolve().parents[1] / 'handoff'
CACHE = os.environ.get('R764_CATALOG_EVIDENCE')
BASE = 'https://s-file-{}.ykt.cbern.com.cn/zxx/ndrs/resources/tch_material/'
TITLES = [
    '必修1 数据与计算', '必修2 信息系统与社会',
    '选择性必修1 数据与数据结构', '选择性必修2 网络基础', '选择性必修3 数据管理与分析',
    '选择性必修4 人工智能初步', '选择性必修5 三维设计与创意', '选择性必修6 开源硬件项目设计',
]


def read(path):
    return json.loads(path.read_bytes())


class TextbookCatalog(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.data = read(H / 'R764/catalog.json')

    def test_snapshot(self):
        d = self.data
        v = d['version']
        self.assertEqual((v['module'], v['module_version']), ('tch_material', 1779292744))
        self.assertEqual(v['url'], BASE.format(2) + 'version/data_version.json')
        self.assertEqual(v['sha256'], '640e4e0199c70e95758c644f908689f4fabd2503de8826e9e06a8c29cfd1a1d8')
        self.assertEqual([p['url'] for p in d['parts']],
                         [BASE.format(host) + f'part_{n}.json' for n, host in enumerate((2, 1, 1, 2), 100)])
        self.assertEqual([p['entries'] for p in d['parts']], [1000, 1000, 1000, 563])
        self.assertEqual(len({p['sha256'] for p in d['parts']}), 4)
        for p in d['parts']:
            self.assertRegex(p['sha256'], r'^[0-9a-f]{64}$')
        self.assertEqual((d['entries'], d['senior_it_entries']), (3563, 48))
        self.assertEqual(d['publisher'], '上海科技教育出版社')
        self.assertEqual([b['title'] for b in d['books']], ['普通高中教科书·信息技术' + t for t in TITLES])
        self.assertEqual(len({b['id'] for b in d['books']}), 8)
        self.assertEqual({b['part'] for b in d['books']}, {'part_101.json'})

    def test_unresolved_electives(self):
        books = read(H / 'R758/information-technology.json')['books']
        pending = {p['id']: p for p in read(H / 'R763/remaining.json')}
        self.assertEqual(self.data['new_original_pages'], 0)
        self.assertEqual([b['isbn'] for b in self.data['missing']], ['978-7-5428-7825-0', '978-7-5428-7141-1'])
        ids = []
        for entry, book in zip(self.data['missing'], books, strict=True):
            for field in ('title', 'isbn'):
                self.assertEqual(entry[field], book[field])
            for field in ('url', 'sha256'):
                self.assertEqual(entry[field], book['source'][field])
            self.assertEqual((entry['printed'], entry['pdf']), (None, None))
            self.assertEqual(entry['ids'], [project['id'] for project in book['projects']])
            for code in entry['ids']:
                row = pending[code]
                self.assertEqual((row['kind'], row['reference']), ('index', entry['url']))
                self.assertEqual('信息技术 ' + row['volume'], entry['title'])
                ids.append(code)
        self.assertEqual(ids, [f'V{n:03}' for n in range(20, 30)])

    @unittest.skipUnless(CACHE, 'set R764_CATALOG_EVIDENCE to a folder with version and part_100.json–part_103.json')
    def test_cached_catalog(self):
        def load(name, proof):
            content = (Path(CACHE) / name).read_bytes()
            self.assertEqual(sha256(content).hexdigest(), proof['sha256'])
            return json.loads(content)

        d = self.data
        manifest = load('version', d['version'])
        for field in ('module', 'module_version'):
            self.assertEqual(manifest[field], d['version'][field])
        self.assertEqual(manifest['urls'].split(','), [p['url'] for p in d['parts']])
        books, total, senior = [], 0, 0
        for part in d['parts']:
            filename = part['url'].rsplit('/', 1)[1]
            rows = load(filename, part)
            self.assertEqual(len(rows), part['entries'])
            total += len(rows)
            for r in rows:
                title = r['global_title']['zh-CN']
                self.assertNotRegex(re.sub(r'\s', '', title), r'算法初步|移动应用设计')
                if '高中' in title and '信息技术' in title:
                    senior += 1
                    if d['publisher'] in {p['name'] for p in r['provider_list']}:
                        books.append(dict(title=title, id=r['id'], part=filename))
        self.assertEqual((total, senior, books), (d['entries'], d['senior_it_entries'], d['books']))


if __name__ == '__main__':
    unittest.main()
