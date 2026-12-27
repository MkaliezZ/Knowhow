"""R769 art review. Keep the school stage, book range and two standards distinct."""
from hashlib import sha256
import json
import os
from pathlib import Path
import unittest


ROOT = Path(__file__).resolve().parents[1]
H = ROOT / 'handoff/R769'
CACHE = os.getenv('R769_EVIDENCE')
JUNIOR = 'https://fxzx.qpedu.cn/wcm.files/upload/CMSfxzx/202603/202603190908007.pdf'
PREVIOUS = 'https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220420582364678888.pdf'
SENIOR = 'https://www.moe.gov.cn/srcsite/A26/s8001/202006/W020200603315372317586.zip'
REGISTERED_SHA = 'e1aacbb2969063ed20f6ac1b6396d557409630e54a1cbeaa30fc89a8aa7af2de'
PREVIOUS_SHA = '7c5c688f5e1b9d8e5c2a0ef908055322df67bb36d5b85ca1c540f1c35807230d'
SENIOR_SHA = 'fbdaf07e7ca27e87f5bb7465a31df014c1f4fb811131cd142793ba1fa0b05c23'
# Topic grade, new edition index, chapter opening, selected pages, stage, clause page,
# scope of the public transcription, evidence on the primary printed page.
ROWS = {
    'V208': (9, 3, 86, (89,), 4, 69, 'AR-S4-VA-02.3', '早春图'),
    'V209': (8, 2, 17, (19, 20), 4, 68, 'AR-S4-VA-02.1', '选物构图'),
    'V210': (6, 2, 7, (9, 10), 3, 60, 'AR-S3-VA-02.3', '分染'),
    'V211': (9, 3, 83, (86, 87), 4, 71, 'AR-S4-VA-05.3', '视平线'),
    'V212': (4, 2, 68, (71, 70), 2, 56, 'AR-S2-VA-03.2', '文案'),
    'V213': (4, 3, 61, (32, 31), 2, 55, 'AR-S2-VA-02.1', '支撑'),
    'V214': (4, 2, 78, (82, 80), 2, 57, 'AR-S2-VA-05.1', '垃圾桶'),
    'V222': (8, 2, 42, (44,), 4, 26, 'AR-S4-MU-01.3', '尾奏'),
    'V223': (8, 2, 42, (45,), 4, 26, 'AR-S4-MU-01.2', '常用伴奏'),
}
# Each check couples the given condition to the correct option and a reason.
ANSWERS = {
    'V208': [('高远', 1, '仰望', '山脚'), ('深远', 0, '遮住部分后山', '渐淡')],
    'V209': [('高瓶', 2, '两杯分居', '底边'), ('果实', 0, '观看路线', '排列')],
    'V210': [('白描', 0, '墨线', '以线造型'), ('铅笔位置稿', 1, '侧按成瓣', '运笔')],
    'V211': [('平视', 1, '视平线', '中心'), ('展签', 2, '错配次数', '配对')],
    'V212': [('周五午休', 2, '图书馆前', '时间'), ('截止日期', 0, '相同距离', '深浅')],
    'V213': [('向前倾倒', 1, '加粗腿部', '支撑'), ('接缝', 2, '仅一件', '接触面积')],
    'V214': [('挡住', 0, '队尾可见', '遮挡'), ('无人折返', 1, '比较比例', '预期')],
    'V222': [('悲愤', 2, '变化再现', '速度'), ('高音区', 0, '相同的音程', '尾奏')],
    'V223': [('齐唱', 1, '人声转到钢琴', '和声'), ('重复音型', 2, '转交弦乐', '伴奏')],
}


def read(file):
    return json.loads(file.read_bytes())


def index(file):
    rows = read(file)
    result = {r['id']: r for r in rows}
    if len(rows) != len(result):
        raise ValueError(f'Duplicate record in {file}')
    return result


class ArtReview(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.records = index(H / 'junior.json')
        cls.pages = {k: p for k, p in index(H / 'pages.json').items() if p['subject'] == '艺术'}
        cls.old = index(H.parent / 'R768/remaining.json')
        source = read(ROOT / 'content/subjects/arts.json')
        cls.topics = {t['id']: t for t in source['topics']}
        cls.questions = {q['id']: q for q in source['questions'] if '.r769-' in q['id']}
        cls.clauses = read(ROOT / 'content/standards/arts.json')['moe-arts-2025']
        cls.senior = read(ROOT / 'content/standards/arts-senior.json')['moe-senior-arts-2020']

    def test_registered_and_new_editions(self):
        self.assertEqual(self.pages.keys(), ROWS.keys())
        self.assertEqual(self.records.keys(), ROWS.keys())
        self.assertFalse(ROWS.keys() & index(H / 'remaining.json').keys())
        self.assertEqual(len({(p['name'], p['volume']) for p in self.pages.values()}), 3)
        for k, p in self.pages.items():
            with self.subTest(k):
                grade, idx, start, printed, _, _, _, anchor = ROWS[k]
                first = 11 if 'V209' <= k <= 'V214' else 10
                old = self.old[k]
                t = self.topics[p['topic']]
                self.assertEqual((p['topic'], p['title']), (old['topic'], t['title']))
                self.assertEqual((p['topic_grade'], t['grade'], p['index']), (grade, grade, idx))
                self.assertEqual((p['name'], p['volume']), (old['edition'], old['volume']))
                self.assertEqual((p['grade'], p['end_grade']), (first, 12))
                prior, = [e for e in t['editions'][:idx] if e['reference'] == old['reference']]
                self.assertEqual(prior['grade_range'], [10, 12])
                self.assertFalse(prior.get('diagnostic_questions'))
                e = t['editions'][idx]
                self.assertEqual((e['band'], e['grade_range']), ('高中', [first, 12]))
                self.assertNotIn('grade', e)
                for field in ('name', 'volume', 'unit', 'chapter', 'location', 'reference', 'reader'):
                    self.assertEqual(e[field], p[field])
                self.assertEqual(e['diagnostic_questions'], p['questions'])
                self.assertIn('高中复习', p['location'])
                self.assertIn(p['reason'], p['location'])
                self.assertEqual(old['sources'][0]['printed'], start)
                self.assertNotIn(start, printed)
                self.assertEqual([s['printed'] for s in p['sources']], list(printed))
                self.assertIn(anchor, p['sources'][0]['locator'])
                self.assertIn(f'印刷第{printed[0]}页', p['chapter'])
                self.assertEqual(p['printed'], printed[0])
                self.assertEqual((p['format'], p['leaf'], p['reference']),
                                 ('PDF', p['sources'][0]['pdf'], p['sources'][0]['url']))
                self.assertEqual([s['pdf'] for s in p['cover_sources']],
                                 [1, 3, 8] if k >= 'V222' else [1, 3, 6] if k == 'V208' else [1, 3])
                for s in p['cover_sources'] + p['sources']:
                    self.assertEqual(s['sha256'], old['sources'][0]['sha256'])
                    self.assertEqual(s['url'], old['reference'].split('#')[0] + f"#page={s['pdf']}")
                    if s['printed'] is not None:
                        self.assertEqual(s['pdf'], s['printed'] + (9 if k >= 'V222' else 7))
        self.assertIn('建筑模型', self.pages['V213']['reason'])
        self.assertIn('泥塑', self.pages['V213']['chapter'])
        self.assertIn('没有为两幅作品指定', self.pages['V208']['reason'])
        self.assertIn('不能证明', self.pages['V222']['reason'])
        self.assertIn('另设', self.pages['V223']['reason'])

    def test_two_editions_and_transcription_scope(self):
        self.assertEqual(len({r['transcription']['sha256'] for r in self.records.values()}), 7)
        self.assertEqual(len({r['comparison_2022']['pdf'] for r in self.records.values()}), 8)
        for k, p in self.pages.items():
            with self.subTest(k):
                _, _, _, _, stage, printed, code, _ = ROWS[k]
                r = self.records[k]
                self.assertEqual((r['topic'], r['section']), (p['topic'], p['section']))
                c, = [c for c in self.clauses if c['section'] == p['section']]
                self.assertEqual((p['standard'], c['stage']), ('moe-arts-2025', stage))
                self.assertIn(p['topic'], c['topics'])
                self.assertEqual(c['printed_pages'], [printed])
                self.assertEqual(c['reference'], r['registered_2025']['url'])
                official, = p['standard_sources']
                for field in ('url', 'printed', 'pdf', 'sha256'):
                    self.assertEqual(official[field], r['registered_2025'][field])
                for name, url, offset, digest in [('registered_2025', JUNIOR, 3, REGISTERED_SHA),
                                                  ('comparison_2022', PREVIOUS, 7, PREVIOUS_SHA)]:
                    s = r[name]
                    self.assertEqual((s['printed'], s['pdf'], s['sha256']), (printed, printed+offset, digest))
                    self.assertEqual(s['url'], f'{url}#page={printed+offset}')
                self.assertIn('403', r['registered_2025']['locator'])
                self.assertIn('只作对读', r['limit'])
                tr = r['transcription']
                self.assertEqual(tr['code'], code)
                self.assertEqual(tr['url'], 'https://www.kebiao.org/standards/'+code.split('.')[0]+'#'+code)
                self.assertEqual(tr['scan_page'], printed + (4 if k == 'V210' else 3))
                direct = k in ('V208', 'V222', 'V223')
                self.assertEqual(tr['scope'], '同条学业要求' if direct else '同一学习任务')
                self.assertIn('学业要求' if direct else '内容要求', p['section'])
                if not direct:
                    self.assertIn('不能', r['limit'])

    def test_senior_reading_is_not_the_assigned_clause(self):
        senior_ids = {q for c in self.senior for q in c['questions']}
        self.assertFalse(senior_ids & self.questions.keys())
        for k, p in self.pages.items():
            with self.subTest(k):
                num, clause = ((14, '内容要求 2.4') if k == 'V208' else
                               (16, '学业要求（1）') if k >= 'V222' else (20, '内容要求 4.3'))
                s = p['senior_source']
                self.assertEqual((s['url'], s['sha256']), (SENIOR, SENIOR_SHA))
                self.assertEqual((s['printed'], s['pdf']), (num, num + 8))
                self.assertIn(clause, p['senior_section'])
                self.assertIn(f'印刷第{num}页', p['senior_section'])
                self.assertIn('13', s['locator'])
                if num != 16:
                    self.assertIn(p['senior_section'], [c['section'] for c in self.senior])
                for q in p['questions']:
                    self.assertEqual([c['section'] for c in self.clauses for i in c['questions'] if i == q],
                                     [p['section']])

    def test_all_eighteen_answers(self):
        self.assertEqual(len(self.questions), 18)
        self.assertEqual({q for p in self.pages.values() for q in p['questions']}, self.questions.keys())
        self.assertEqual(len({q['prompt'] for q in self.questions.values()}), 18)
        for k, p in self.pages.items():
            for i, (given, answer, finding, reason) in enumerate(ANSWERS[k]):
                with self.subTest(k, transfer=i):
                    q = self.questions[p['questions'][i]]
                    suffix = 'transfer' if i else 'basic'
                    self.assertEqual(q['id'], f"{p['topic']}.r769-p{p['printed']}-{suffix}")
                    self.assertEqual((q['topic'], q['type']), (p['topic'], 'choice'))
                    self.assertIs(q['transfer'], bool(i))
                    self.assertIs(q['textbook_only'], True)
                    self.assertFalse(q.get('audio'))
                    self.assertTrue(q['hint'].strip())
                    self.assertIn(given, q['prompt'])
                    self.assertEqual(len(q['options']), 3)
                    self.assertEqual(len(set(q['options'])), 3)
                    self.assertEqual(q['correct'], answer)
                    self.assertIn(finding, q['options'][answer])
                    self.assertIn(reason, q['feedback'])

    @unittest.skipUnless(CACHE, 'Set R769_EVIDENCE for local textbook, standard and transcript captures')
    def test_local_files(self):
        files = {'arts/2022.pdf': PREVIOUS_SHA, 'main/senior.pdf': SENIOR_SHA}
        for k, p in self.pages.items():
            book = {'V208': 'arts/V208.pdf', 'V222': 'arts/V222.pdf', 'V223': 'arts/V222.pdf'}
            name = book.get(k, 'main/visual.pdf')
            self.assertEqual(files.setdefault(name, p['sources'][0]['sha256']), p['sources'][0]['sha256'])
            tr = self.records[k]['transcription']
            code = tr['code'].split('.')[0]
            name = 'arts/' + {'AR-S4-MU-01': 'MU-01', 'AR-S4-VA-02': 'VA-02'}.get(code, code) + '.html'
            self.assertEqual(files.setdefault(name, tr['sha256']), tr['sha256'])
            item = (Path(CACHE) / name).read_text().split('id="'+tr['code']+'"', 1)[1].split('</li>', 1)[0]
            self.assertIn('学业要求', item)
            self.assertIn(f"课标第 {tr['scan_page']} 页", item)
        self.assertEqual(len(files), 12)
        for file, digest in files.items():
            with self.subTest(file):
                h = sha256()
                with (Path(CACHE) / file).open('rb') as stream:
                    for part in iter(lambda: stream.read(1024*1024), b''):
                        h.update(part)
                self.assertEqual(h.hexdigest(), digest)


if __name__ == '__main__':
    unittest.main()
