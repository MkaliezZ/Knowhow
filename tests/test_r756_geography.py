"""Verify the R756 alternate readings against their original registrations and clauses."""
from collections import Counter
from hashlib import sha256
import json
from pathlib import Path
import unittest

from page_reference import has_page, page_numbers
from r761_placements import before_r788


ROOT = Path(__file__).resolve().parents[1]
STANDARD = 'moe-senior-geography-2025'
STANDARD_SHA = '1f3df5aca5c8d55e8528c6496ab76a7c8c8546424b80402c1f62d2ee88f8df9e'
# Edition index, printed page, leaf, clause, original pair suffix, URL, document digest.
SOURCES = {
    'V036': (4, 22, 28, '高中选修9 · 地理野外实习 · 9.8', 'r137-wmo-cumulus',
             'https://cloudatlas.wmo.int/docs/wmo_407_en-v2.pdf',
             '1b2c12876385fad62d7edb30ee312b4a6bdbcaba38285a01e6c9e5d33c424057'),
    'V055': (11, 4, 4, '高中选修4 · 环境保护 · 4.6', 'r230-paper',
             'https://www.epa.gov/sites/default/files/2021-03/documents/bird-ranges_td.pdf',
             'bffd4b2a057301dc3b8b462eb204ebe861849fbd5b32ba4055579a0e4ce8e5f1'),
    'V061': (6, 2, 2, '高中选修9 · 地理野外实习 · 9.1', 'r227-checklist',
             'https://www.rgs.org/media/4cxlkeg2/lakedistrictriskassessment.pdf',
             'a02a23d5f0e99adff729172d0eea862481dff3c932ecf824535c688b8c968d6a'),
}
# Before R756: prior edition rows and the two original question bodies in bank order.
SNAPSHOTS = {
    'V036': ('93b246993a855a9d4daf1b226792d9f052a4b11d290fca68634a64642acc5b90',
             '62cadeb6168a960f49c804497802eab6dd3913fee95544409e737efe7d79aee0'),
    'V055': ('ae6418044ced19d1ac04f6b4c074f37ee55de6ba248accdbe176b59ea26be007',
             '5dc525d9c032cc9ee39d3741bc9e06c8253c9c17d9965055ee94c199f6b1a3d0'),
    'V061': ('e5338eebe994b500913919b2a8d0050dcf4434e82a5d82287fb224e5dd712b99',
             '25e76eb09f77faa0395a43d109f07920cef4a7978adf866d904303c736ec3956'),
}


def read(path):
    return json.loads((ROOT / path).read_bytes())


def digest(rows):
    return sha256(json.dumps(rows, sort_keys=True, ensure_ascii=False, separators=(',', ':')).encode()).hexdigest()


class GeographyReadingsR756(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.originals = {r['id']: r for r in read('handoff/R754/remaining.json')}
        rows = read('handoff/R756/alternates.json')
        cls.records = [r for r in rows if r['id'] in SOURCES]
        cls.rows = {r['id']: r for r in cls.records}
        cls.clauses = read('content/standards/geography.json')[STANDARD]
        bank = read('content/subjects/geography.json')
        cls.topics = {t['id']: t for t in bank['topics']}
        cls.all_questions = bank['questions']
        cls.by_id = {q['id']: q for q in cls.all_questions}

    def pair(self, code):
        return [self.by_id[k] for k in self.rows[code]['questions']]

    def answer(self, q, text):
        self.assertEqual(q['options'].count(text), 1)
        self.assertEqual(q['correct'], q['options'].index(text))

    def test_originals_and_new_paged_sources(self):
        self.assertCountEqual([r['id'] for r in self.records], SOURCES.keys())
        for code, (index, page, leaf, section, suffix, url, document) in SOURCES.items():
            with self.subTest(code=code):
                row, old = self.rows[code], self.originals[code]
                item = self.topics[old['topic']]
                self.assertEqual((row['topic'], row['title']), (item['id'], item['title']))
                self.assertEqual((row['subject'], row['band'], item['source']), ('地理', '高中', STANDARD))
                self.assertEqual((row['grade'], row['end_grade'], row['topic_grade'], item['grade']), (12,) * 4)
                self.assertEqual(old['kind'], 'index' if code == 'V055' else 'web')
                self.assertTrue(all(s['printed'] is None and s['pdf'] is None for s in old['sources']))
                editions = before_r788(item)
                keys = [f"{item['id']}.{suffix}-{s}" for s in ('basic', 'transfer')]
                original, = [e for e in editions[:index] if e.get('diagnostic_questions') == keys]
                self.assertEqual((original['name'], original['volume'], original['reference']),
                                 (old['edition'], old['volume'], old['reference']))
                self.assertFalse(has_page(original))
                previous = [q for q in self.all_questions if q['id'] in keys]
                self.assertEqual((digest(editions[:index]), digest(previous)), SNAPSHOTS[code])

                self.assertEqual((row['index'], row['printed'], row['leaf'], row['format']), (index, page, leaf, 'PDF'))
                book = editions[index]
                for key in ('name', 'volume', 'grade', 'band', 'chapter', 'unit', 'reference', 'location', 'reader'):
                    self.assertEqual(row[key], book[key], key)
                self.assertNotEqual(book['volume'], old['volume'])
                self.assertIn(f'印刷第{page}页（PDF文件第{leaf}页）', book['location'])
                self.assertTrue(has_page(book))
                self.assertEqual(page_numbers(book), (str(page), ''))
                self.assertEqual(book['reference'], f'{url}#page={leaf}')
                source, = row['sources']
                self.assertEqual((source['url'], source['sha256'], source['printed'], source['pdf']),
                                 (book['reference'], document, page, leaf))
                front = row['cover_sources'][0]
                printed, number = (None, 2) if code == 'V036' else (1, 1)
                self.assertEqual((front['url'], front['sha256'], front['printed'], front['pdf']),
                                 (f'{url}#page={number}', document, printed, number))
                self.assertEqual((row['standard'], row['section'], row['standard_kind']), (STANDARD, section, 'page'))
                proof, = row['standard_sources']
                target = 21 if code == 'V055' else 27
                self.assertEqual((proof['printed'], proof['pdf'], proof['sha256']), (target, target+3, STANDARD_SHA))
                self.assertTrue(proof['url'].endswith(f'1762763404306.pdf#page={target+3}'))
                self.assertIn(section, proof['locator'])
                clause, = [c for c in self.clauses if c['section'] == section]
                self.assertFalse(clause.get('preparation_only'))
                self.assertIn(item['id'], clause['topics'])
                self.assertTrue(all(clause['questions'].count(k) == 1 for k in keys + row['questions']))

    def test_only_six_page_specific_choices_for_these_topics(self):
        expected = []
        for code, row in self.rows.items():
            topic = row['topic']
            index, page = SOURCES[code][:2]
            pair = [f'{topic}.r756-p{page}-{kind}' for kind in ('basic', 'transfer')]
            expected.extend(pair)
            self.assertEqual(row['questions'], pair)
            self.assertIs(row['new'], True)
            self.assertEqual(self.topics[topic]['editions'][index]['diagnostic_questions'], pair)
            for i, question in enumerate(self.pair(code)):
                self.assertEqual((question['topic'], question['type']), (topic, 'choice'))
                self.assertIs(question['transfer'], bool(i))
                self.assertIs(question['textbook_only'], True)
                self.assertTrue(all(v.strip() for v in [question['prompt'], question['hint'], question['feedback'],
                                                        *question['options']]))
                self.assertEqual(len(question['options']), 3)
                self.assertEqual(len(set(question['options'])), 3)
        topics = {r['topic'] for r in self.rows.values()}
        self.assertCountEqual([q['id'] for q in self.all_questions if q['topic'] in topics and '.r756-' in q['id']],
                              expected)
        usage = Counter(k for topic in self.topics.values() for book in topic['editions']
                        for k in book.get('diagnostic_questions', []) if k in expected)
        self.assertEqual(usage, Counter(expected))

    def test_cloud_photo_labels_are_not_times(self):
        row = self.rows['V036']
        historic = read('handoff/R748/clouds.json')
        photo, = [p for item in historic['image_records'] for p in item['older_photos'] if p['image_key'] == 4477]
        self.assertEqual(photo['reference'], row['reference'])
        self.assertEqual(photo['taken'], '1985-08-21')
        self.assertIn('Volume II', row['volume'])
        self.assertIn('1987', row['volume'])
        self.assertIn('2017', row['reason'])
        self.assertIn('09:15', row['sources'][0]['locator'])
        basic, transfer = self.pair('V036')
        self.assertIn('云底边缘清楚', basic['prompt'])
        self.assertIn('横向铺开', basic['prompt'])
        self.answer(basic, '下部云底较清楚，上部变得弥散并向两侧展开')
        self.assertIn('09:15', transfer['prompt'])
        self.answer(transfer, '补看09:16从原位置以同一朝向和焦距拍摄、能辨认同一云团的照片')
        self.assertIn('空间位置', transfer['feedback'])

    def test_coverage_and_causal_explanations(self):
        row = self.rows['V055']
        self.assertFalse(read('handoff/R753/paper.json')['official_page_seen'])
        self.assertIn('Bird Wintering Ranges', row['volume'])
        self.assertIn('1966–1967', row['sources'][0]['locator'])
        self.assertIn('Data Limitations', row['sources'][0]['locator'])
        self.assertIn('课堂另设', row['reason'])
        basic, transfer = self.pair('V055')
        self.assertIn('早期只有南部', basic['prompt'])
        self.answer(basic, '从各区样本达到可比水平的冬季开始，并核对各区观察投入')
        self.assertIn('北部新增了多处食物丰富的湿地', transfer['prompt'])
        self.answer(transfer, '补齐南北各地历年冬温、湿地与食物变化及观察投入相近的鸟数记录，分组对照')
        self.assertIn('不足以确定各自的作用大小', transfer['feedback'])

    def test_fieldwork_briefing_and_photo_provenance(self):
        row = self.rows['V061']
        self.assertEqual(row['volume'], 'Lake District Risk Assessment')
        self.assertIn('20/07/2009', row['cover_sources'][0]['locator'])
        self.assertIn('第6行', row['sources'][0]['locator'])
        self.assertIn('历史案例', row['standard_note'])
        basic, transfer = self.pair('V061')
        self.assertIn('监督职责和出现问题时的行动', basic['prompt'])
        self.answer(basic, '周老师负责乙组清点，人数不符时按校方预案立即报告领队，已确认知悉')
        self.assertIn('林地和镇区', transfer['prompt'])
        self.answer(transfer, '两地同季、尺度相近并标有地点和拍摄日期的照片，表中注明据存档影像判读')
        self.assertIn('影像所示范围', transfer['feedback'])


if __name__ == '__main__':
    unittest.main()
