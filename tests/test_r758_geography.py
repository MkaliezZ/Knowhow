"""R758 geography. Set R758_GEO_EVIDENCE to replay local captures without networking."""
import hashlib
import html
import json
import os
from pathlib import Path
import re
import unittest

from r761_placements import before_r789


ROOT = Path(__file__).resolve().parents[1]
DIAOYU = 'geography.diaoyu-dispute-dated-diplomatic-sources-and-claim-scope'
NANSHA = 'geography.south-china-sea-recent-baseline-documents-and-scope-of-dispute'
OCEAN = 'geography.deep-sea-observation-platforms-scale-sampling-and-evidence'
STANDARD = 'moe-senior-geography-2025'
SECTION = '高中选修2 · 海洋地理 · 2.11'
WHITE_PAPER = [DIAOYU + '.r138-china-whitepaper-2012-paper-' + kind for kind in ('basic', 'transfer')]


def read(path):
    return json.loads((ROOT / path).read_bytes())


class R758Geography(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.records = read('handoff/R758/geography.json')
        cls.rows = {r['id']: r for r in cls.records}
        cls.marine = read('handoff/R758/marine.json')
        cls.reading = cls.rows['V038']['shared_reading']
        cls.clauses = read('content/standards/geography.json')[STANDARD]
        cls.clause, = [c for c in cls.clauses if c['section'] == SECTION]
        bank = read('content/subjects/geography.json')
        cls.topics = {t['id']: t for t in bank['topics']}
        cls.questions = [q for q in bank['questions'] if q['topic'] in (DIAOYU, NANSHA, OCEAN)]

    def question(self, qid, transfer=False):
        q, = [q for q in self.questions if q['id'] == qid]
        self.assertEqual((q['topic'], q['type']), (qid.rsplit('.', 1)[0], 'choice'))
        self.assertIs(q.get('transfer', False), transfer)
        self.assertEqual((len(q['options']), len(set(q['options']))), (3, 3))
        self.assertIn(q['correct'], range(3))
        return q, q['options'][q['correct']]

    def test_figure_and_separate_text_box(self):
        image = self.rows['V038']['school_image']
        self.assertEqual(image['url'], 'https://www.dljs.net/uploads/allimg/rjxx2/84.jpg')
        self.assertEqual(image['sha256'], '8f207eee4484b5daa39a4f9d9e9a2feb58e4ec01101d43680854352c4ab136c7')
        # The scan shows figure 6.23, but no printed page number.
        self.assertIsNone(image['printed'])
        self.assertIsNone(image['pdf'])
        view, = [s for s in self.marine['sources'] if s['url'] == image['url']]
        self.assertEqual((view['sha256'], view['printed'], view['pdf']), (image['sha256'], None, None))
        self.assertEqual(self.marine['figure'], '6.23')
        self.assertIsNone(self.marine['printed'])
        for word in ('图6.23', '钓鱼岛的位置', '断面', '位置图', '南沙群岛', '文字'):
            self.assertIn(word, image['locator'])
        for key in (DIAOYU, NANSHA):
            with self.subTest(topic=key):
                topic = self.topics[key]
                self.assertEqual((topic['source'], topic['grade']), (STANDARD, 12))
                self.assertIn(key, self.clause['topics'])
                entries = [e for e in before_r789(topic) if e['reference'] == image['url']]
                exercise, = [e for e in entries if e.get('diagnostic_questions')]
                self.assertEqual(exercise['volume'], '选修2 海洋地理')
                qid = key + '.marine-84-basic'
                self.assertEqual(exercise['diagnostic_questions'], [qid, key + '.q3'])
                q, answer = self.question(qid)
                wording = ' '.join([q['prompt'], *q['options'], q['hint'], q['feedback']])
                if key == DIAOYU:
                    self.assertNotRegex(wording, '照片|景观照|岛屿景观')
                    for term in ('图6.23', '海底断面', '位置图'):
                        self.assertIn(term, q['prompt'])
                    self.assertIn('位置', answer)
                    self.assertIn('中国立场', answer)
                else:
                    self.assertNotRegex(wording, '南沙地图|地图|课本图|岛礁图')
                    self.assertNotIn('南沙群岛资料框及地图', ' '.join(e['location'] for e in entries))
                    self.assertIn('图6.23下方的南沙群岛文字', q['prompt'])
                    self.assertIn('照会', answer)
                    self.assertIn('日期', answer)

    def test_exploration_history_and_classroom_drilling_example(self):
        record = self.marine['exploration']
        self.assertEqual((record['id'], record['topic'], record['grade']), ('V040', OCEAN, 12))
        self.assertEqual(self.rows['V040']['topic'], OCEAN)
        self.assertIs(record['same_edition_printed'], False)
        self.assertEqual((record['web_image'], record['printed'], record['pdf']), (8, None, None))
        scan, = record['sources']
        self.assertEqual((scan['web_image'], scan['printed'], scan['pdf']), (8, None, None))
        self.assertEqual(scan['url'], 'https://www.dljs.net/uploads/allimg/rjxx2/8.jpg')
        self.assertEqual(scan['sha256'], '7c81fd50acc18e3e8a5db247f4648fed1e13ed4534903f9440ec0fd826d11c6a')
        self.assertEqual(record['reference'], scan['url'])
        intro, text = record['reader_sources']
        self.assertEqual(text['url'], 'https://www.dljs.net/dlkb/430/16160_4.html')
        self.assertEqual(text['sha256'], '5ce2d0edc9aa244fe112899a8fc3edd779bcef642db9fe6206529e37c8d4ca55')
        self.assertIn('8.jpg', text['locator'])
        self.assertIsNone(text['printed'])
        other, = record['book_sources']
        self.assertEqual(other['printed'], 5)
        self.assertIn('节首页', other['locator'])
        self.assertIn('课堂模拟资料', record['scope'])
        book, = [e for e in before_r789(self.topics[OCEAN]) if e['reference'] == scan['url']]
        self.assertEqual((book['volume'], book['grade']), ('选修2 海洋地理', 12))
        self.assertIn('未见印刷页脚', book['location'])
        self.assertNotRegex(book['location'], r'印刷第\s*8\s*页')
        pair = [OCEAN + '.r758-drilling-' + kind for kind in ('basic', 'transfer')]
        self.assertEqual(book['diagnostic_questions'], pair)
        self.assertEqual(record['questions'], pair)
        clause, = [c for c in self.clauses if c['section'] == '高中选修2 · 海洋地理 · 2.6']
        self.assertEqual(clause['printed_pages'], [19])
        self.assertEqual(clause['reference'], self.clause['reference'])
        self.assertIn(OCEAN, clause['topics'])
        for qid in pair:
            self.assertEqual(clause['questions'].count(qid), 1)
        basic, first = self.question(pair[0])
        transfer, second = self.question(pair[1], True)
        for q in (basic, transfer):
            self.assertIs(q['textbook_only'], True)
            self.assertNotRegex(q['prompt'], '卡罗琳海山|2017年|NOAA')
        self.assertIn('1872至1876年', basic['prompt'])
        self.assertIn('20世纪50年代以来的深海钻探', basic['prompt'])
        self.assertIn('深海钻探', first)
        self.assertIn('海底地形', first)
        self.assertIn('板块构造', basic['feedback'])
        self.assertIn('课堂', transfer['prompt'])
        self.assertIn('模拟资料', transfer['prompt'])
        self.assertIn('两处钻孔', transfer['prompt'])
        self.assertEqual(second, '用甲标出船经过的范围，用乙比较两个孔位的岩层')

    def test_2012_printed_reading_registered_once_in_the_elective(self):
        r = self.reading
        self.assertEqual((r['ids'], r['topic'], r['grade']), (['V038', 'V043'], DIAOYU, 12))
        self.assertEqual(self.rows['V043']['shared_reading_id'], 'V038')
        self.assertEqual(sum('shared_reading' in item for item in self.records), 1)
        self.assertEqual(r['questions'], WHITE_PAPER)
        self.assertIn('不能证明2025年', r['scope'])
        self.assertIn('2.11', r['alignment'])
        self.assertNotIn('未逐题列入2.11', r['alignment'])
        source, paper, standard = r['web'], r['print'], r['standard']
        self.assertEqual(source['sha256'], 'c1b7ff3b6e672b267ed0f2ab9cc331058b1892147eabbd9ab936b1fc90e027e6')
        self.assertIn('2012年9月25日', source['locator'])
        self.assertEqual((source['printed'], source['pdf']), (None, None))
        self.assertEqual(paper['url'], 'https://paper.people.com.cn/rmrbhwb/page/2012-09/26/02/hwbcjsy926b.pdf#page=1')
        self.assertEqual(paper['sha256'], '84242b2f09153577dba64fe94b078ee6204cb2cb4de3f29350db2af1b99dfb4b')
        self.assertEqual((paper['printed'], paper['pdf']), (2, 1))
        self.assertIn('2012年9月26日第02版', paper['locator'])
        book, = [e for e in self.topics[DIAOYU]['editions'] if e['reference'] == paper['url']]
        self.assertEqual((book['name'], book['volume'], book['reader']), (r['edition'], r['title'], source['url']))
        self.assertEqual(book['diagnostic_questions'], WHITE_PAPER)
        self.assertEqual((standard['section'], standard['printed'], standard['pdf']), (SECTION, 19, 22))
        self.assertEqual(standard['sha256'], '1f3df5aca5c8d55e8528c6496ab76a7c8c8546424b80402c1f62d2ee88f8df9e')
        self.assertEqual((self.clause['printed_pages'], self.clause['reference']), ([19], standard['url']))
        self.assertTrue(standard['url'].endswith('#page=22'))
        for qid in WHITE_PAPER:
            links = [c['section'] for c in self.clauses for k in c.get('questions', []) if k == qid]
            self.assertEqual(links, [SECTION])
        basic, first = self.question(WHITE_PAPER[0])
        transfer, second = self.question(WHITE_PAPER[1], True)
        self.assertIn('白皮书前言', basic['prompt'])
        self.assertEqual(first, '作者记国务院新闻办公室，另列所用报纸刊载日期和版号，短评单独登记。')
        self.assertIn('模拟展览', transfer['prompt'])
        self.assertEqual(second, '以文件正文中有出处的引文和章节为依据，把记者解释作为另一个条目。')

    def test_original_web_references_and_comparisons(self):
        self.assertCountEqual([r['id'] for r in self.records], ['V038', 'V043', 'V040'])
        pending = {r['id']: r for r in read('handoff/R754/remaining.json')}
        for code, row in self.rows.items():
            original = pending[code]
            self.assertEqual((row['topic'], row['reference']), (original['topic'], original['reference']))
            self.assertEqual(row['original'], original['sources'][0])
            self.assertIs(row['same_edition_printed'], False)
            self.assertIn('待核', row['decision'])
            edition, = [e for e in self.topics[row['topic']]['editions'] if e['reference'] == row['reference']]
            self.assertEqual((edition['name'], edition['volume']), (original['edition'], original['volume']))
            for proof in [row['original'], *row.get('checked_indexes', [])]:
                self.assertEqual((proof['printed'], proof['pdf']), (None, None))
        china, japan, cruise = [self.rows[k] for k in ('V038', 'V043', 'V040')]
        self.assertEqual((china['topic'], japan['topic']), (DIAOYU, DIAOYU))
        self.assertIn('刘劲松向横地晃', china['reason'])
        self.assertIn('金井召见赵宝钢', japan['reason'])
        self.assertTrue(japan['reference'].endswith('01228.html#maincontents'))
        self.assertTrue(japan['related'][0]['url'].endswith('01230.html'))
        self.assertIn('船越向吴江浩', japan['related'][0]['locator'])
        self.assertTrue(all(item['printed'] is None for item in japan['related']))
        self.assertEqual(japan['related'][-1]['pdf'], 3)
        self.assertIn('2019年 NOAA', cruise['reason'])
        for row, field, count, digest in (
            (china, 'same_text', 114, '670df5add1bd06c7bc14c7cc41e4296eb0d98aaefb416b06d53335237185604c'),
            (cruise, 'same_excerpt', 279, 'd9ecaf97005918fb0ccf8ff1923058ba4eb62e79ca83426dcc14e2733cadcfe1'),
        ):
            other = row['comparison']
            self.assertNotEqual(row['reference'], other['url'])
            self.assertEqual((other['printed'], other['pdf']), (None, None))
            self.assertEqual((row[field]['characters'], row[field]['sha256']), (count, digest))
        if os.environ.get('R758_GEO_EVIDENCE'):
            self.check_captures(Path(os.environ['R758_GEO_EVIDENCE']))

    def check_captures(self, folder):
        def capture(name, proof):
            raw = (folder / name).read_bytes()
            self.assertEqual(hashlib.sha256(raw).hexdigest(), proof['sha256'], name)
            return raw

        china, japan, cruise = [self.rows[k] for k in ('V038', 'V043', 'V040')]
        capture('PEP.jpg', china['school_image'])
        exploration = self.marine['exploration']
        capture('PEP8.jpg', exploration['sources'][0])
        index, text = exploration['reader_sources']
        self.assertIn(b'16160_4.html', capture('16160.html', index))
        self.assertIn(b'/uploads/allimg/rjxx2/8.jpg', capture('16160_4.html', text))
        chapter, = exploration['book_sources']
        capture('PEP-a.gif', chapter)
        self.assertIn(chapter['url'].encode(), capture('sz2.html', {'sha256': chapter['index_sha256']}))
        capture('HWB.pdf', self.reading['print'])
        capture('WP.html', self.reading['web'])
        for proof, name in zip(china['checked_indexes'], ('R05', 'R05-2', 'R05-3', 'R05-4', 'H05', 'H05-2'), strict=True):
            capture(name + '.html', proof)
        archived = capture('mofa-original.html', japan['original']).decode()
        for name in ('May 3, 2025', 'KANAI Masaaki', 'Zhao Baogang'):
            self.assertTrue(name in archived, name)
        for key, name in [('original', 'V038.html'), ('comparison', 'XH.html')]:
            content = capture(name, china[key]).decode()
            self.assertTrue(china['title'] in content)
            body, = re.findall('2025年5月4日，外交部亚洲司.+?海洋权益。', content)
            self.assertEqual(hashlib.sha256(body.encode()).hexdigest(), china['same_text']['sha256'])
        for key, name in [('original', 'V040.html'), ('comparison', 'V040-cas.html')]:
            content = capture(name, cruise[key]).decode()
            text = ''.join(html.unescape(re.sub('<[^>]*>', '', content)).split())
            start = text.index('卡罗琳海山地形', text.index('我国新一代海洋科学'))
            body = text[start:text.index('海山上的珊瑚林', start)]
            self.assertEqual(hashlib.sha256(body.encode()).hexdigest(), cruise['same_excerpt']['sha256'])


if __name__ == '__main__':
    unittest.main()
