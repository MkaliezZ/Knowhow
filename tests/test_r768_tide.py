"""R768 V205: archival HTML identifies two chapter links, not a printed figure page."""
import hashlib
import json
import os
from pathlib import Path
import re
import unittest
from urllib.parse import urljoin, urlsplit

from r761_placements import before_r789


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R768'
ARCHIVE = 'https://web.archive.org/web/'
VERSIONS = (
    ('20100425110612', '20070715002547', '/gzdl/jszx/kbjc/dzkb/xx1/',
     './200602/t20060223_247778.htm', 'W020070306520673739550.jpg'),
    ('20140916110401', '20120630164304', '/gzdl/jszx/tbjxzy/kbjc/dzkb/xx1/',
     './201008/t20100827_775511.htm', 'W020100827393052889709.jpg'),
)


def load(path):
    return json.loads(path.read_bytes())


def gap(release):
    row, = [x for x in load(HERE.parent / release / 'remaining.json') if x['id'] == 'V205']
    return row


class Tide(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.report = load(HERE / 'tide.json')
        cls.sources = cls.report['sources']

    def test_original_remains_unpaginated(self):
        row = gap('R768')
        self.assertEqual(row, gap('R767'))
        for key in ('id', 'topic', 'edition', 'volume', 'reference'):
            self.assertEqual(self.report[key], row[key])
        self.assertEqual(row['kind'], 'pending')
        self.assertEqual(row['reference'], 'https://www.dljs.net/uploads/allimg/rjxx1/59.jpg')
        self.assertIsNone(self.report['printed'])
        self.assertIs(self.report['counts_as_original_page'], False)
        self.assertIn('存档日期不能确定教材的印次', self.report['scope'])
        self.assertIn('不推算印刷页', self.report['scope'])
        for name in ('pages', 'alternates'):
            self.assertNotIn('V205', {x['id'] for x in load(HERE / (name + '.json'))})
        topic, = [t for t in load(ROOT / 'content/subjects/science.json')['topics'] if t['id'] == row['topic']]
        book, = [e for e in before_r789(topic) if e['reference'] == row['reference']]
        self.assertEqual((book['name'], book['volume'], book['grade']), (row['edition'], row['volume'], 12))
        self.assertIn('图 2.28', book['location'])
        self.assertNotIn('印刷第', book['location'])
        self.assertFalse(book.get('diagnostic_questions'))

    def test_archived_links_and_different_book(self):
        self.assertEqual([s['kind'] for s in self.sources],
                         ['index', 'section', 'index', 'section', 'different_book'])
        for s in self.sources:
            self.assertIsNone(s['printed'])
            self.assertIsNone(s['pdf'])
            self.assertRegex(s['sha256'], '^[a-f0-9]{64}$')
        for i, (contents_time, chapter_time, path, relative, illustration) in enumerate(VERSIONS):
            contents, chapter = self.sources[2*i:2*i+2]
            self.assertEqual((contents['archive_timestamp'], chapter['archive_timestamp']),
                             (contents_time, chapter_time))
            base = 'http://www.pep.com.cn' + path
            self.assertEqual(contents['url'].replace(':80/', '/'), ARCHIVE + contents_time + '/' + base)
            self.assertEqual(contents['relative_link'], relative)
            actual = urljoin(base, relative)
            self.assertEqual(chapter['url'], ARCHIVE + chapter_time + '/' + actual)
            self.assertEqual(chapter['image_link'], ARCHIVE + chapter_time + 'im_/' + urljoin(actual, illustration))
            self.assertEqual(chapter['image_status'], 404)
            self.assertIn(illustration, chapter['locator'])
        earlier = load(HERE.parent / 'R748/tides.json')['sources'][-1]
        self.assertEqual(earlier['printed'], 56)
        self.assertIn('图2.24', earlier['locator'])
        self.assertEqual(earlier['url'].split('/')[-1], VERSIONS[1][-1])
        self.assertIn('无法核对两处图片字节', self.sources[3]['locator'])
        other = self.sources[-1]
        self.assertEqual(other['url'], 'https://www.yeyulingfeng.com/wendang/91694848.html')
        self.assertIn('自然地理基础', other['locator'])
        self.assertIn('虎跳峡', other['locator'])

    @unittest.skipUnless(os.environ.get('R768_EVIDENCE'), 'Optional local HTML snapshots')
    def test_local_html(self):
        folder = Path(os.environ['R768_EVIDENCE']) / 'tide'
        for src in self.sources:
            filename = src['file']
            self.assertEqual(Path(filename).name, filename)
            data = (folder / filename).read_bytes()
            self.assertEqual(hashlib.sha256(data).hexdigest(), src['sha256'])
            if src['kind'] == 'different_book':
                text = re.sub(r'\s+', '', data.decode('utf-8'))
                self.assertIn('选择性必修1自然地理基础', text)
                self.assertIn('图2.28金沙江虎跳峡的“V”形河谷', text)
                continue
            raw = data.decode('gb18030')
            self.assertIn(src['archive_timestamp'], raw)
            self.assertIn('第三节 月相和潮汐变化', raw)
            if src['kind'] == 'index':
                self.assertIn('href="' + src['relative_link'] + '"', raw)
                self.assertIn('电子课本', raw)
            else:
                src_path = urlsplit(src['image_link']).path
                self.assertIn('src="' + src_path + '"', raw)
                self.assertEqual(re.findall(r'oldsrc="([^"]+)"', raw), [src_path.split('/')[-1]])


if __name__ == '__main__':
    unittest.main()
