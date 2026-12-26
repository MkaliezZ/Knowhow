"""R757 alternate readings and geography anchors. Optional R757_SOURCE_EVIDENCE points to local captures."""
import csv
import hashlib
import json
import os
from pathlib import Path
import re
import unittest
from urllib.parse import unquote

from page_reference import has_page, page_numbers


ROOT = Path(__file__).resolve().parents[1]
PACK = ROOT / 'handoff/R757'
GEO = 'moe-senior-geography-2025'
GEOGRAPHY_URL = 'https://cdn.zizzs.com/zixunzhan/普通高中地理课程标准日常修订版（2017年版2025年修订）1762763404306.pdf'
STANDARDS = {
    'geography': (GEO, '1f3df5aca5c8d55e8528c6496ab76a7c8c8546424b80402c1f62d2ee88f8df9e'),
    'history': ('moe-senior-history-2025', 'e6a59194686cff7d33eb9232cdbef7e2666fa09c3427094f4f2b9ed74ba665bb'),
    'biology': ('moe-biology-2025', '7085de949f5431e307d75ec267948ce8743c6a1a4e020fc05f62bc96bd3dc7ad'),
}
MODULES = {2: ('海洋地理', 11, 19), 3: ('自然灾害与防治', 10, 20), 8: ('地理信息技术应用', 10, 26)}
PEP = 'https://jks-ai.bdfz.net/pdf/e2c5fb9c-9a73-4f1a-8fb5-10b1299c7f5c'
PEP_SHA = '4cae01e59becda4c627006cfd745c399bb082605b00e068739e9abfca3fb3c13'
# Edition index, book grade, topic grade, print, leaf, section, standard print, capture, URL, digest.
SOURCES = {
    'V034': (10, 12, 12, 5, 5, '史学入门 1.7', 33, 'V034-10.pdf',
             'https://www.concordia.ca/content/dam/artsci/history/docs/History-Writing-Guide.pdf',
             '83f64f85e55cb18d84c36e501e25852826306cf3fe4788df7f660b90d5ad4a83'),
    'V035': (3, 12, 12, 1611, 1623, '高中选修8 · 地理信息技术应用 · 8.10', 26, 'V035-3.pdf',
             'https://docs.qgis.org/3.40/pdf/en/QGIS-3.40-DesktopUserGuide-en.pdf',
             '0a673f01cfa5935c23006586b3952e6fee3650e502b453f50af1444e9e30da0c'),
    'V040': (7, 12, 12, 35, 35, '高中选修2 · 海洋地理 · 2.6', 19, 'V040-4.pdf',
             'https://repository.library.noaa.gov/view/noaa/22906/noaa_22906_DS1.pdf',
             '6d8efe4ce8a98ab729c9f4954388406dad02588299aed7e65720216e286b53cb'),
    'V045': (2, 10, 12, 113, 118, '高中选修3 · 自然灾害与防治 · 3.9', 20, 'V045-2.pdf', PEP, PEP_SHA),
    'V053': (2, 10, 12, 119, 124, '高中选修8 · 地理信息技术应用 · 8.8', 26, 'V045-2.pdf', PEP, PEP_SHA),
    'V135': (2, 8, 8, 91, 96, '生物的多样性 · 2.4.2（第13页）', 13, 'V135-2.pdf',
             'https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/f4e7eb1c-2a75-4bc5-8fb9-404a108e1b84.t/'
             'zh-CN/1772437406622/transcode/image/96.jpg',
             'fb7d1d265815022cfe877d83dfa3d2ad9a2af2b81a6c2d658c7a81fef37604c7'),
}
PAIRS = {
    'V034': ('sources-counter-basic', 'q3'),
    'V035': ('qgis340-en-1623-basic', 'qgis340-en-1623-transfer'),
    'V040': ('r757-p35-basic', 'r757-p35-transfer'),
}


def read(path):
    return json.loads(path.read_bytes())


class R757Sources(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = {r['id']: r for r in read(PACK / 'alternates.json') if r['id'] in SOURCES}
        cls.orig = {r['id']: r for r in read(PACK / 'originals.json')}
        cls.pending = {r['id']: r for r in read(ROOT / 'handoff/R754/remaining.json')}
        ids = {cls.pending[k]['topic'] for k in SOURCES}
        cls.topics, cls.questions, cls.standards = {}, {}, {}
        for subject, (standard, _) in STANDARDS.items():
            bank = read(ROOT / f'content/subjects/{subject}.json')
            cls.topics.update((t['id'], t) for t in bank['topics'] if t['id'] in ids)
            for q in bank['questions']:
                if q['topic'] in ids:
                    cls.questions.setdefault(q['id'], []).append(q)
            cls.standards[standard] = read(ROOT / f'content/standards/{subject}.json')[standard]

    def pair(self, code):
        return [self.questions[key][0] for key in self.rows[code]['questions']]

    def answer(self, question, expected):
        self.assertEqual(question['options'].count(expected), 1)
        self.assertEqual(question['correct'], question['options'].index(expected))

    def test_31_elective_clauses_and_export(self):
        expected = {}
        for module, (name, count, page) in MODULES.items():
            for i in range(1, count + 1):
                section = f'高中选修{module} · {name} · {module}.{i}'
                expected[section] = [20, 21] if (module, i) == (3, 10) else [page]
        clauses = [c for c in self.standards[GEO] if re.match(r'高中选修[238] ', c['section'])]
        with (PACK / 'standards.csv').open(encoding='utf-8-sig', newline='') as f:
            exported = [r for r in csv.DictReader(f) if r['学科'] == '地理']
        self.assertEqual(len(expected), 31)
        self.assertCountEqual([c['section'] for c in clauses], expected.keys())
        self.assertCountEqual([r['条款'] for r in exported], expected.keys())
        for c in clauses:
            section = c['section']
            with self.subTest(section=section):
                pages = expected[section]
                self.assertEqual(c['printed_pages'], pages)
                self.assertEqual(unquote(c['reference']), f'{GEOGRAPHY_URL}#page={pages[0]+3}')
                row, = [r for r in exported if r['条款'] == section]
                self.assertEqual(row['模块'], section.rsplit(' · ', 1)[0])
                self.assertEqual(row['印刷页'], '–'.join(map(str, pages)))
                self.assertEqual(row['PDF页'], '–'.join(str(p+3) for p in pages))
                self.assertEqual((row['首面链接'], row['原件SHA-256']), (c['reference'], STANDARDS['geography'][1]))

    def test_originals_remain_unpaginated_and_alternates_match_live_editions(self):
        self.assertCountEqual([r['id'] for r in read(PACK / 'alternates.json') if r['id'] in SOURCES], SOURCES.keys())
        for code, spec in SOURCES.items():
            with self.subTest(code=code):
                idx, grade, main, printed, leaf, section, page, _, base, digest = spec
                row, old, original = self.rows[code], self.pending[code], self.orig[code]
                key = old['topic']
                topic = self.topics[key]
                self.assertEqual((row['topic'], row['title'], row['subject']), (key, topic['title'], old['subject']))
                self.assertEqual((original['topic'], original['reference'], old['kind']), (key, old['reference'], 'web'))
                registered = [e for e in topic['editions'] if e['reference'] == old['reference']
                              and (e['name'], e['volume']) == (old['edition'], old['volume'])]
                self.assertTrue(registered)
                self.assertFalse(any(map(has_page, registered)))
                self.assertNotEqual(old['reference'], row['reference'])
                self.assertEqual((row['index'], row['grade'], row['end_grade'], row['topic_grade'], topic['grade']),
                                 (idx, grade, grade, main, main))
                book = topic['editions'][idx]
                for field in ('name', 'volume', 'grade', 'unit', 'chapter', 'location', 'reference', 'reader'):
                    self.assertEqual(row[field], book[field], field)
                body = row['sources'][0]
                image = code == 'V135'
                url = base if image else f'{base}#page={leaf}'
                self.assertEqual((row['printed'], row['leaf'], row['format']), (printed, leaf, '平台图' if image else 'PDF'))
                self.assertEqual((book['reference'], body['url'], body['sha256']), (url, url, digest))
                self.assertEqual((body['printed'], body['pdf'], body.get('image')),
                                 (printed, None if image else leaf, leaf if image else None))
                self.assertTrue(has_page(book))
                self.assertEqual(page_numbers(book), (str(printed), str(leaf) if image else ''))
                if not image:
                    cover, = row['cover_sources']
                    self.assertEqual((cover['url'], cover['pdf'], cover['sha256']), (base + '#page=1', 1, digest))
                standard, std_sha = STANDARDS[key.split('.')[0]]
                self.assertEqual((row['standard'], topic['source'], row['section'], row['standard_kind']),
                                 (standard, standard, section, 'page'))
                proof, = row['standard_sources']
                self.assertEqual((proof['printed'], proof['pdf'], proof['sha256']), (page, page+3, std_sha))
                self.assertTrue(proof['url'].endswith(f'#page={page+3}'))
                clause, = [c for c in self.standards[standard] if c['section'] == section]
                if standard == GEO:
                    self.assertEqual(proof['url'], clause['reference'])
                self.assertIn(key, clause['topics'])
                ids = [key + '.' + suffix for suffix in PAIRS.get(code, ('q1', 'q3'))]
                self.assertEqual(row['questions'], ids)
                self.assertEqual(book['diagnostic_questions'], ids)
                self.assertIs(row['new'], code == 'V040')
                for i, qid in enumerate(ids):
                    q, = self.questions[qid]
                    self.assertEqual(clause['questions'].count(qid), 1)
                    self.assertEqual((q['topic'], q['type']), (key, 'choice'))
                    self.assertIs(q.get('transfer', False), bool(i))
                    self.assertIs(q.get('textbook_only', False), code == 'V040')
                    self.assertEqual(len(q['options']), 3)
                    self.assertEqual(len(set(q['options'])), 3)
                    self.assertTrue(all(s.strip() for s in [q['prompt'], *q['options'], q['hint'], q['feedback']]))

    def test_atlantic_dive_counts_and_specimen_totals(self):
        row = self.rows['V040']
        self.assertIn('10.25923/9ry2-fn95', row['cover'])
        self.assertIn('第二航段', row['volume'])
        self.assertIn('卡罗琳海山', self.pending['V040']['volume'])
        basic, transfer = self.pair('V040')
        self.assertIn('布莱克海台中部', basic['prompt'])
        self.assertIn('两次潜器下潜', basic['prompt'])
        self.assertIn('只留海底起伏图', basic['prompt'])
        self.answer(basic, '调查区内哪些位置出现了隆起')
        dives, bio, geo, total, divisor = map(int, re.findall(r'\d+', transfer['prompt']))
        self.assertEqual((dives, bio, geo), (4, 166, 12))
        self.assertEqual((total, divisor), (bio + geo, dives))
        self.assertIn(f'保护区有{dives}次下潜', transfer['prompt'])
        self.assertIn(f'本航段取得{bio}件生物标本和{geo}件地质标本', transfer['prompt'])
        self.assertIn(f'{total}件按航段汇总', transfer['feedback'])
        self.answer(transfer, f'这{dives}次下潜各自取得的标本件数')

    def test_textbook_and_web_evidence_have_distinct_roles(self):
        for code in ('V045', 'V053', 'V135'):
            row, original = self.rows[code], self.orig[code]
            page, *extra, web = row['sources']
            self.assertEqual(web['source_role'], '对读网页')
            self.assertEqual((web['url'], web['sha256']), (original['reference'], original['sha256']))
            for item in [*extra, web]:
                self.assertIsNone(item['printed'])
                self.assertIsNone(item['pdf'])
                self.assertNotEqual(page['sha256'], item['sha256'])
        risk, drill, city = self.rows['V045']['sources']
        self.assertIn('图6.18', risk['locator'])
        self.assertIn('路线', risk['locator'])
        self.assertIn('另查学校演练指南', self.rows['V045']['reason'])
        self.assertEqual(drill['url'], 'https://jyt.hunan.gov.cn/jyt/sjyt/xxgk/yjgl/202601/t20260106_33887548.html')
        self.assertEqual(drill['sha256'], 'a76b5ea26c0c7a1b08a107ff66484f532863cb1181e8b5da0d2643e43c516c95')
        self.assertEqual(city['sha256'], self.pending['V045']['sources'][0]['sha256'])
        self.assertIn('R754', self.orig['V045']['result'])
        during, route = self.pair('V045')
        self.assertIn('已经明显晃动', during['prompt'])
        self.assertIn('坚固课桌', during['prompt'])
        self.answer(during, '在近处坚固遮挡下伏低并护住头颈')
        self.assertIn('主出口标有落物风险', route['prompt'])
        self.answer(route, '核对备选安全出口并练习统一切换')
        comparison, nasa = self.rows['V053']['sources']
        self.assertIn('图6.28', comparison['locator'])
        self.assertIn('舟曲', comparison['locator'])
        self.assertIn('不能从舟曲影像推断', self.rows['V053']['reason'])
        self.assertIn('Landsat', nasa['locator'])
        self.assertEqual(nasa['sha256'], '8b8871602189e75e9bbd9d738cb6fd298774e52d114d9eb5574590a0fc9bfff9')
        dates, extent = self.pair('V053')
        self.assertIn('NASA', dates['prompt'])
        self.assertIn('2 月 1 日与 4 月 30 日', dates['prompt'])
        self.assertIn('深蓝', extent['prompt'])
        self.answer(dates, '对照同一位置，并核对日期、波段及图注')
        self.answer(extent, '后期图像显示湖盆积水范围增加，损失需补证')
        self.assertIn('巡护员', self.rows['V135']['sources'][0]['locator'])
        self.assertIn('另设', self.rows['V135']['reason'])
        observation, law = self.pair('V135')
        self.answer(observation, '在允许区域保持距离，用现有影像或望远镜记录')
        self.answer(law, '查主管部门现行公开资料，并保留日期及管辖范围')

    def test_historical_counterexamples_and_qgis_subsets(self):
        self.assertIn('Gavin Taylor', self.rows['V034']['cover'])
        self.assertIn('虚构', self.rows['V034']['reason'])
        shops, scope = self.pair('V034')
        self.assertIn('三家在周一、两家在周三', shops['prompt'])
        self.answer(shops, '改为“已查到的五家分两天恢复营业”，并注明两组记录。')
        self.answer(scope, '实质收窄结论并在正文解释反例')
        self.assertIn('25.2.4', self.rows['V035']['sources'][0]['locator'])
        self.assertIn('没有说明 Google 地图', self.rows['V035']['standard_note'])
        local, share = self.pair('V035')
        self.assertIn('未保存湿地图层', local['prompt'])
        self.assertIn('10个样点', local['prompt'])
        self.assertIn('3处公共观察站', share['prompt'])
        self.answer(local, '已复制的10个样点；还需检查是否另外准备了所需背景图层')
        self.answer(share, '在独立副本中只选定3处公共站，核查记录与字段后再交付')

    @unittest.skipUnless(os.environ.get('R757_SOURCE_EVIDENCE'), 'Optional original captures')
    def test_local_sources(self):
        import pypdfium2 as pdf
        folder = Path(os.environ['R757_SOURCE_EVIDENCE'])
        files = {spec[7]: spec[-1] for spec in SOURCES.values()}
        files.update({subject + '.pdf': sha for subject, (_, sha) in STANDARDS.items()})
        files['drill.pdf'] = self.rows['V045']['sources'][1]['sha256']
        # Shenzhen's archived digest is checked against R754 above. It was not downloaded anew.
        files.update({k + '.pdf': self.orig[k]['sha256'] for k in SOURCES if k != 'V045'})
        for name, sha in files.items():
            with (folder / name).open('rb') as stream:
                self.assertEqual(hashlib.file_digest(stream, 'sha256').hexdigest(), sha, name)

        def page(filename, leaf, printed):
            with pdf.PdfDocument(folder / filename) as doc:
                pg = doc[leaf-1]
                w, h = pg.get_size()
                text = pg.get_textpage()
                margin = text.get_text_bounded(0, h*.93, w, h) if filename == 'V034-10.pdf' else (
                    text.get_text_bounded(0, 0, w, h*.095))
                self.assertRegex(margin, rf'(?<!\d){printed}(?!\d)')
                return ''.join(text.get_text_range().replace('\u200b', '').split())

        for module, (_, count, printed) in MODULES.items():
            body = page('geography.pdf', printed+3, printed)
            self.assertEqual(re.findall(rf'{module}\.\d+', body), [f'{module}.{i}' for i in range(1, count+1)])
            if module == 3:
                self.assertTrue(body.endswith('灾情监测和评估中的'))
                self.assertIn('21运用。【教学提示】', page('geography.pdf', 24, 21))
        markers = {
            'V034': ('contradictoryevidence',),
            'V035': ('25.2.4OfflineEditingPlugin', 'Onlysynchronizeselectedfeatures'),
            'V040': ('centralBlakePlateau', 'TwoROVdives', 'fourROVdives', '166biologicaland12geologicalspecimens'),
            'V045': ('图6.18', '应急避难场所的最佳路线'),
            'V053': ('图6.28甘肃舟曲', '勾勒出泥石流的范围'),
        }
        for code, terms in markers.items():
            spec = SOURCES[code]
            text = page(spec[7], spec[4], spec[3])
            for term in terms:
                self.assertTrue(term in text, (code, term))
        self.assertIn('1.7综合探究', page('history.pdf', 36, 33))
        self.assertTrue((folder / 'V135-2.pdf').read_bytes().startswith(b'\xff\xd8'))


if __name__ == '__main__':
    unittest.main()
