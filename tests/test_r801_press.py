"""V146. Keep the museum reports separate from adjacent wire copy."""
import csv
from hashlib import sha256
import html
import json
import os
from pathlib import Path
import re
import unittest
from urllib.parse import urljoin


HERE = Path(__file__).resolve().parents[1] / 'handoff/R801'
RECORD = json.loads((HERE / 'press.json').read_bytes())
WEB = RECORD['registered']
LN, OVERSEAS = RECORD['newspapers']
ARCHIVE = json.loads((HERE.parent / 'R798/press.json').read_bytes())['museum']


def compact(text):
    return ''.join(text.split())


class Press(unittest.TestCase):
    def test_boundaries(self):
        old = next(r for r in json.loads((HERE.parent / 'R792/remaining.json').read_bytes())
                   if r['id'] == 'V146')
        for k in ('id', 'topic', 'status'):
            self.assertEqual(RECORD[k], old[k])
        self.assertFalse(RECORD['counts_as_original_page'])
        self.assertEqual(WEB['url'], old['reference'])
        self.assertEqual(WEB['sha256'], old['sources'][0]['sha256'])
        for k in ('url', 'date', 'title', 'printed', 'pdf', 'sha256'):
            self.assertEqual(WEB[k], ARCHIVE['sources'][0][k])
        self.assertEqual((WEB['printed'], WEB['pdf']), (None, None))
        self.assertEqual(WEB['paragraph_sha256'], ARCHIVE['paragraph_sha256'])
        with (HERE.parent / 'R797/readings.csv').open(encoding='utf-8-sig', newline='') as f:
            readings = {r['材料']: r for r in csv.DictReader(f) if r['登记号'] == 'V146'}
        self.assertEqual(readings['原登记']['原登记链接'], WEB['url'])
        self.assertEqual(readings['另册']['另册印刷页'], '4')
        self.assertEqual(WEB['display'], dict(place='哈尔滨', steles=3000,
                                               people_on_list=2805, unnamed_steles=195))
        self.assertEqual(RECORD['other_story']['doves'], 3000)
        self.assertEqual(RECORD['other_story']['place'], '南京')
        guide = (HERE / 'press.md').read_text(encoding='utf-8')
        self.assertIn(readings['另册']['原登记链接'], guide)
        for news, paper, prefix in ((LN, '辽宁日报', 'https://epaper.lnd.com.cn/lnrbepaper/pc/att/'),
                                    (OVERSEAS, '人民日报海外版', 'https://paper.people.com.cn/rmrbhwb/pc/attachement/')):
            self.assertEqual((news['publisher'], news['date'], news['printed'], news['pdf']),
                             (paper, '2024-12-14', 3, 1))
            self.assertTrue(news['url'].startswith(prefix + '202412/14/'))
            self.assertNotEqual(news['sha256'], readings['另册']['SHA-256'])
            self.assertIn(news['url'] + '#page=1', guide)
            self.assertIn(news['title'], guide)
            self.assertIn(news['other_story'], guide)

    def test_downloads_if_supplied(self):
        directory = os.getenv('R801_EVIDENCE')
        if not directory:
            return
        import pypdfium2

        def read(source):
            data = (Path(directory) / source['file']).read_bytes()
            self.assertEqual((len(data), sha256(data).hexdigest()),
                             (source['bytes'], source['sha256']), source['file'])
            return data

        text = compact(html.unescape(re.sub(r'<[^>]+>', '', read(WEB).decode())))
        for label in ('来源', '撰稿人'):
            self.assertIn(label + '：' + WEB['credit'], text)
        start = text.index('本次还原')
        section = text[start:start + ARCHIVE['characters']]
        self.assertEqual(sha256(section.encode()).hexdigest(), WEB['paragraph_sha256'])
        for phrase in ('3000个长方形石碑', '2805名', '195个无名石碑'):
            self.assertIn(phrase, section)
        layout = OVERSEAS['layout']
        links = {urljoin(layout['url'], ref)
                 for ref in re.findall('href="([^"]+)"', read(layout).decode())}
        self.assertLessEqual({OVERSEAS['article']['url'], OVERSEAS['url']}, links)
        article = compact(read(OVERSEAS['article']).decode())
        self.assertIn('殉难者名单墙', article)
        self.assertNotIn('3000只和平鸽', article)
        for news in (LN, OVERSEAS):
            with pypdfium2.PdfDocument(read(news)) as doc:
                self.assertEqual(len(doc), 1)
                text = compact(doc[0].get_textpage().get_text_bounded())
            self.assertIn(news['section'], text[:35])
            self.assertIn('032024年12月14日', text[:35])
            for phrase in (news['title'], news['credit'], '殉难者名单墙',
                           RECORD['other_story']['credit'], '3000只和平鸽'):
                self.assertIn(compact(phrase), text)
            self.assertEqual(text.count('3000'), 1)
            for phrase in ('长方形石碑', '2805', '195个无名石碑'):
                self.assertNotIn(phrase, text)


if __name__ == '__main__':
    unittest.main()
