"""V205 · Cross-check PEP's navigation labels without assigning the missing figure a folio."""
from hashlib import sha256
import json
import os
from pathlib import Path
import unittest
from xml.etree import ElementTree


ROOT = Path(__file__).resolve().parents[1] / 'handoff'
CACHE = os.environ.get('R786_EVIDENCE')
LINKS = ['./200602/t20060223_247781.htm', './201008/t20100827_775504.htm']


def read(path):
    return json.loads((ROOT / path).read_bytes())


class TideNavigation(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.doc = read('R786/tide.json')
        cls.sources = {s['file']: s for s in cls.doc['sources']}

    def test_page_label_and_unverified_figure(self):
        doc = self.doc
        prior, = [r for r in read('R785/remaining.json') if r['id'] == 'V205']
        for key in ('id', 'topic', 'subject', 'edition', 'volume', 'kind', 'status', 'reference'):
            self.assertEqual(doc[key], prior[key])
        self.assertEqual(doc['kind'], 'pending')
        self.assertEqual(doc['reference'], read('R785/tide.json')['primary']['url'])
        self.assertIs(doc['counts_as_original_page'], False)
        for item in [doc] + doc['sources']:
            self.assertEqual((item['printed'], item['pdf']), (None, None))
        self.assertIn('图 2.28', doc['reason'])
        self.assertIn('印刷页仍待核', doc['reason'])
        self.assertEqual(len(self.sources), 10)
        records = [(s['file'], s['url'], s['sha256']) for s in doc['sources']]
        digest = sha256(json.dumps(records, separators=(',', ':')).encode()).hexdigest()
        self.assertEqual(digest, '3b19dfe436b9658cbe1dd1f7e0e1ca797d535e182d5fbafd3c6f39b24b609942')
        item = self.sources['vca682066.htm']
        self.assertEqual(item['url'], doc['primary'])
        self.assertEqual(item['linked_image'], 'http://www.pep.com.cn/images/200503/pic_259106.jpg')
        self.assertNotEqual(item['linked_image'], doc['reference'])
        for i, link in enumerate(LINKS):
            index = self.sources[f'index{i}.xml']
            self.assertEqual((index['ordinal'], index['label'], index['relative_link']), (64, '59', link))

    if CACHE:
        def test_archived_html_and_navigation(self):
            text = {}
            for name, source in self.sources.items():
                raw = (Path(CACHE) / 'tide' / name).read_bytes()
                self.assertEqual(sha256(raw).hexdigest(), source['sha256'], name)
                text[name] = raw.decode('gb18030')
            self.assertIn('/200503/ca682069.htm">第三节 月相和潮汐变化', text['vindex.htm'])
            for code, label, image in ((69, 56, 103), (66, 59, 106), (65, 60, 107)):
                name = f'vca6820{code}.htm'
                page = text[name]
                self.assertIn(f'<title>{label}</title>', page)
                self.assertIn(f'<div class=title>{label}</div>', page)
                self.assertIn('href=/gzdlixx1/index.htm', page)
                self.assertEqual(self.sources[name]['label'], str(label))
                path = f'/images/200503/pic_259{image}.jpg'
                self.assertIn('src="..' + path + '"', page)
                self.assertEqual(self.sources[name]['linked_image'], 'http://www.pep.com.cn' + path)
            self.assertIn('href="/200503/ca682065.htm">下一页', text['vca682066.htm'])
            self.assertIn('href="/200503/ca682066.htm">上一页', text['vca682065.htm'])
            anchors = read('R785/tide.json')['reference_pages']
            for i, link in enumerate(LINKS):
                xml = f'index{i}.xml'
                lesson = text[f'raw-lesson{i}.htm']
                self.assertIn("XML_FILE = '../" + self.sources[xml]['url'].split('/')[-1] + "';", lesson)
                nodes = ElementTree.fromstring(text[xml]).findall('./Documents/D')
                titles = [node.findtext('T').replace('&nbsp;', '').strip() for node in nodes]
                self.assertIn('宇宙与地球', titles[0])
                self.assertIn('太阳系与地月系', titles[41])
                for entry, pos in zip(anchors, (43, 54, 61), strict=True):
                    self.assertEqual(titles[pos - 1], entry['title'])
                self.assertIn('m_oCurrentDocId = ' + nodes[60].findtext('ID') + ';', lesson)
                self.assertEqual(titles[61:67], list(map(str, range(57, 63))))
                self.assertEqual(nodes[63].findtext('L'), link)
            self.assertIn('教师用书-选修1', text['jy0.htm'])
            self.assertRegex(text['jy0.htm'], r'1084948\.htm"[^>]*>\s*第三节\s*月相和潮汐变化')
            lookup = json.loads(text['result-106.json'])
            self.assertEqual('http://' + lookup['url'], self.sources['vca682066.htm']['linked_image'])
            self.assertEqual(lookup['archived_snapshots'], {})


if __name__ == '__main__':
    unittest.main()
