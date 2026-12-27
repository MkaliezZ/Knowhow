"""V075 is an online explanation with a publisher's catalogue locator only."""
from hashlib import sha256
from html import unescape
import json
import os
from pathlib import Path
import re
import unittest


ROOT = Path(__file__).resolve().parents[1]
EVIDENCE = os.getenv('R780_EVIDENCE')


def read(name):
    return json.loads((ROOT / name).read_bytes())


def visible(raw):
    text = re.sub(r'<!--.*?-->|<(script|style|noscript)\b[^>]*>.*?</\1>', '', raw, flags=re.S | re.I)
    return ''.join(unescape(re.sub(r'<[^>]+>', '', text)).split())


class CpiSources(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.doc = read('handoff/R780/cpi.json')
        cls.book = cls.doc['book']
        cls.library = cls.book['library']

    def test_unpaginated_registration(self):
        doc = self.doc
        self.assertEqual(doc['id'], 'V075')
        gap, = [r for r in read('handoff/R779/remaining.json') if r['id'] == doc['id']]
        self.assertEqual((doc['topic'], doc['title'], doc['reference']),
                         (gap['topic'], gap['volume'], gap['reference']))
        self.assertEqual(gap['kind'], 'web')
        topic, = [t for t in read('content/subjects/politics.json')['topics'] if t['id'] == doc['topic']]
        entry, = [e for e in topic['editions'] if e.get('reference') == doc['reference']]
        self.assertEqual((entry['name'], entry['volume'], entry['grade'], entry['chapter']),
                         (gap['edition'], doc['title'], 10, '代表规格品与权数'))
        self.assertNotIn('115', entry['location'])
        self.assertEqual(doc['sources'][0]['sha256'], gap['sources'][0]['sha256'])
        self.assertEqual(doc['primary'], 'https://www.zgtjcbs.com/tongjipujiduwu/5693')
        self.assertEqual([s['url'] for s in doc['sources']],
                         [doc['reference'], doc['primary'], 'https://ci.nii.ac.jp/ncid/BD1980479X'])
        for source in doc['sources']:
            self.assertEqual((source['printed'], source['pdf']), (None, None))
            self.assertRegex(source['sha256'], r'^[0-9a-f]{64}$')
            self.assertTrue(source['locator'].strip())
        self.assertIn('未核到', doc['reason'])
        self.assertIn('目录起页', doc['reason'])
        self.assertNotIn('questions', doc)

    def test_book_and_adjacent_headings(self):
        book, library = self.book, self.library
        self.assertEqual(book['name'], '领导干部基本统计知识问答')
        self.assertEqual((book['published'], self.doc['web_published']), ('2024-06-19', '2025/02/28 10:00'))
        self.assertEqual((library['published_month'], library['printing_month'], library['printing']),
                         ('2024-06', '2025-04', 4))
        self.assertEqual((library['ncid'], library['extent']), ('BD1980479X', '2, 7, 477p'))
        self.assertEqual(book['isbn'], '978-7-5035-7410-8')
        isbn = book['isbn'].replace('-', '')
        self.assertEqual(isbn, library['isbn'])
        self.assertEqual(sum(int(d) * (1 if i % 2 == 0 else 3) for i, d in enumerate(isbn)) % 10, 0)
        self.assertEqual([(r['number'], r['heading'], r['start']) for r in book['catalog']], [
            (35, '什么是调查失业率?', 111), (36, self.doc['title'] + '?', 115),
            (37, '工业生产者出厂价格指数（PPI）是如何编制的?', 122)])

    @unittest.skipUnless(EVIDENCE, 'Set R780_EVIDENCE to check the three original records')
    def test_original_html(self):
        pages = []
        for name, source in zip(('V075', 'www.cpi', 'ci'), self.doc['sources']):
            raw = (Path(EVIDENCE) / 'main' / (name + '.html')).read_bytes()
            self.assertEqual(sha256(raw).hexdigest(), source['sha256'], name)
            pages.append(raw.decode('utf-8'))
        article, catalog, library = pages
        book, record = self.book, self.library
        for name, value in [('ArticleTitle', self.doc['title']), ('PubDate', self.doc['web_published']),
                            ('ContentSource', '《' + book['name'] + '》')]:
            self.assertIn(f'name="{name}" content="{value}"', article)
        self.assertRegex(visible(article), '三、CPI的编制方法.*?（三）代表规格品.*?（六）权数设置')
        publisher = visible(catalog)
        self.assertIn(book['name'] + '作者：' + book['author'].replace(' ', '') + '出版社：' + book['publisher']
                      + 'ISBN：' + book['isbn'] + '出版时间：' + book['published'], publisher)
        self.assertIn(''.join(f"{r['number']}.{r['heading']}{r['start']}" for r in book['catalog']), publisher)
        self.assertIn('href="' + self.doc['sources'][2]['url'] + '"', library)
        for term in (book['name'], ':'.join(record['publishers']) + ',2024.6', '第4次印刷(2025.4)',
                     record['ncid'] + 'ISBN' + record['isbn'], record['extent'].replace(' ', '')):
            self.assertIn(term, visible(library))


if __name__ == '__main__':
    unittest.main()
