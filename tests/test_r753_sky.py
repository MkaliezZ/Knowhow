"""Check R753's pointer stars and multi-constellation timing examples offline."""
import json
from pathlib import Path
import re
import unittest
from urllib.parse import unquote

from page_reference import has_page, page_numbers


ROOT = Path(__file__).resolve().parents[1]
STANDARD = 'moe-senior-geography-2025'
# Reviewed PDF, digest, print page, PDF leaf, edition index, earlier pair, clause and its print page.
SOURCES = {
    'V037': ('https://www.phy.cuhk.edu.hk/astroworld/note.pdf',
             '8b86d4669cf5a8a9064965d8014b75f6a34ee8b767a2e0fb8b138ca1095fe08c',
             18, 18, 5, 'polaris', '高中选修1 · 天文学基础 · 1.1', 18),
    'V050': ('https://www.gps.gov/sites/default/files/2025-07/NIST.TN_.2189.pdf',
             'b4656471984670390aa3fcba719b4d6c3e3dc50caaf29bafe0f2af0db1fbc6eb',
             48, 56, 4, 'gnss', '高中选修8 · 地理信息技术应用 · 8.9', 26),
}


def read(path):
    return json.loads((ROOT / path).read_bytes())


class AstronomyAndNavigation(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.gaps = {r['id']: r for r in read('handoff/R751/remaining.json') if r['id'] in SOURCES}
        cls.rows = [r for r in read('handoff/R753/alternates.json') if r['id'] in SOURCES]
        geo = read('content/subjects/geography.json')
        keys = {g['topic'] for g in cls.gaps.values()}
        cls.topics = {t['id']: t for t in geo['topics'] if t['id'] in keys}
        cls.bank = {q['id']: q for q in geo['questions'] if q['topic'] in keys}
        cls.sections = read('content/standards/geography.json')[STANDARD]

    def test_original_web_lessons_and_distinct_printed_pages(self):
        self.assertCountEqual([r['id'] for r in self.rows], SOURCES)
        for row in self.rows:
            code = row['id']
            with self.subTest(code=code):
                url, sha, page, leaf, index, old, _, _ = SOURCES[code]
                gap = self.gaps[code]
                topic = self.topics[gap['topic']]
                self.assertEqual((topic['id'], topic['title'], topic['subject']), (row['topic'], row['title'], '地理'))
                self.assertEqual((topic['grade'], row['topic_grade'], row['grade'], row['end_grade']), (12,) * 4)
                originals = [e for e in topic['editions']
                             if (e['name'], e['volume']) == (gap['edition'], gap['volume'])]
                self.assertFalse(any(has_page(e) for e in originals))
                web, = [e for e in originals if e.get('diagnostic_questions')]
                self.assertEqual(web['reference'], gap['reference'])
                self.assertEqual(web['diagnostic_questions'],
                                 [f"{topic['id']}.r227-{old}-{mode}" for mode in ('basic', 'transfer')])
                anchor, *extra, online = row['sources']
                self.assertEqual(online, dict(gap['sources'][0], source_role='原网页'))
                self.assertEqual((online['printed'], online['pdf']), (None, None))
                self.assertEqual((row['format'], row['printed'], row['leaf'], row['index']), ('PDF', page, leaf, index))
                book = topic['editions'][index]
                for key in ('name', 'volume', 'band', 'grade', 'unit', 'chapter', 'location', 'reader', 'reference'):
                    self.assertEqual(row[key], book[key], key)
                self.assertTrue(has_page(book))
                self.assertEqual(page_numbers(book), (str(page), ''))
                self.assertIn(f'印刷第{page}页（PDF文件第{leaf}页）', book['location'])
                self.assertEqual((book['reader'], book['reference']), (url, f'{url}#page={leaf}'))
                self.assertEqual((anchor['url'], anchor['sha256'], anchor['printed'], anchor['pdf']),
                                 (book['reference'], sha, page, leaf))
                if code == 'V037':
                    self.assertEqual(extra, [])
                    self.assertEqual(book['volume'], '天文星象 · 學習筆記')
                    self.assertIn('第5节', anchor['locator'])
                    self.assertIn('Prince Chan', row['cover'])
                else:
                    self.assertIn('NIST Technical Note 2189', book['volume'])
                    self.assertIn('2021年11月', row['cover'])
                    self.assertIn('表8', anchor['locator'])
                    context, = extra
                    self.assertEqual((context['source_role'], context['printed'], context['pdf'],
                                      context['url'], context['sha256']),
                                     ('授时背景', 47, 55, url + '#page=55', sha))

    def test_curriculum_and_chapter_question_pools(self):
        for row in self.rows:
            with self.subTest(code=row['id']):
                _, _, page, _, index, _, section, printed = SOURCES[row['id']]
                topic = self.topics[row['topic']]
                self.assertEqual((row['subject'], topic['source'], row['standard'], row['section'], row['standard_kind']),
                                 ('地理', STANDARD, STANDARD, section, 'page'))
                proof, = row['standard_sources']
                self.assertEqual((proof['printed'], proof['pdf']), (printed, printed + 3))
                self.assertEqual(unquote(proof['url']), 'https://cdn.zizzs.com/zixunzhan/'
                                 f'普通高中地理课程标准日常修订版（2017年版2025年修订）1762763404306.pdf#page={printed + 3}')
                self.assertIn(section, proof['locator'])
                self.assertEqual(proof['sha256'], '1f3df5aca5c8d55e8528c6496ab76a7c8c8546424b80402c1f62d2ee88f8df9e')
                clause, = [c for c in self.sections if c['section'] == section]
                self.assertFalse(clause.get('preparation_only'))
                self.assertIn(topic['id'], clause['topics'])
                pair = [f"{topic['id']}.r753-p{page}-{mode}" for mode in ('basic', 'transfer')]
                self.assertIs(row['new'], True)
                self.assertEqual(row['questions'], pair)
                self.assertEqual(topic['editions'][index]['diagnostic_questions'], pair)
                self.assertLessEqual(set(pair), set(clause['questions']))
                for i, uid in enumerate(pair):
                    q = self.bank[uid]
                    self.assertEqual((q['topic'], q['type'], q['transfer']), (topic['id'], 'choice', bool(i)))
                    self.assertIs(q['textbook_only'], True)
                    self.assertEqual([j for j, e in enumerate(topic['editions'])
                                      if uid in e.get('diagnostic_questions', [])], [index])
                    self.assertIs(type(q['correct']), int)
                    self.assertIn(q['correct'], range(len(q['options'])))
                    self.assertEqual(len(set(q['options'])), len(q['options']))
                    self.assertTrue(all(s.strip() for s in (q['prompt'], q['hint'], q['feedback'], *q['options'])))

    def pair(self, code):
        row, = [r for r in self.rows if r['id'] == code]
        return [self.bank[k] for k in row['questions']]

    def test_pointer_direction_and_extension_from_dubhe(self):
        # The diagram measures five more spacings after passing Dubhe, in the Merak-to-Dubhe direction.
        first, rotated = self.pair('V037')
        self.assertIn('天璇在下，天枢在上', first['prompt'])
        self.assertIn('一格', first['prompt'])
        self.assertEqual(first['options'][first['correct']], '从天枢起，沿天璇指向天枢的方向再量约五格')
        self.assertIn('越过天枢后继续约五倍', first['feedback'])
        self.assertIn('天璇落在天枢的右边', rotated['prompt'])
        spacing, = re.findall(r'相距(\d+)毫米', rotated['prompt'])
        dubhe, merak = 0, int(spacing)  # Positive x points to the right on the rotated chart.
        offset = 5 * (dubhe - merak)
        self.assertEqual(offset, -40)
        direction = '左' if offset < 0 else '右'
        segment = f'向{direction}约{abs(offset)}毫米'
        self.assertEqual(rotated['options'][rotated['correct']], f'从天枢{segment}，北极星所在方位近似正北')
        self.assertIn(f'向{direction}延长约{abs(offset)}毫米', rotated['feedback'])
        self.assertIn('北半球', rotated['feedback'])

    def test_system_names_and_shared_frequency_do_not_imply_receiver_support(self):
        first, timing = self.pair('V050')
        systems = ['BeiDou', 'Galileo', 'GLONASS', 'GPS']
        self.assertIn('、'.join(systems[:3]) + ' 和 ' + systems[3], first['prompt'])
        self.assertEqual(first['options'][first['correct']], '四列都是全球卫星导航系统，GNSS 是这类系统的统称')
        # NIST TN 2189, Table 8. The receiver label is an additional, fictional premise.
        carriers = {'Galileo E1': '1.57542', 'GPS L1': '1.57542'}
        self.assertIn('Galileo 的 E1 和 GPS 的 L1 都列为' + carriers['Galileo E1'] + ' GHz', timing['prompt'])
        advertised, = re.findall('支持 ([A-Za-z]+ [A-Z][0-9]) 授时', timing['prompt'])
        requested, = re.findall('也能用 ([A-Za-z]+ [A-Z][0-9]) 授时', timing['prompt'])
        self.assertEqual((advertised, requested), ('GPS L1', 'Galileo E1'))
        self.assertEqual(carriers[advertised], carriers[requested])
        self.assertEqual(timing['options'][timing['correct']], f'尚不能，需核实设备支持的信号和授时功能是否包括 {requested}')
        self.assertIn('中心频率相同，但属于不同系统', timing['feedback'])
        self.assertIn(f'不能确认设备也支持 {requested} 授时', timing['feedback'])


if __name__ == '__main__':
    unittest.main()
