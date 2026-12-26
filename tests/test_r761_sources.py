"""R761 textbook, curriculum and exercise bindings. Optional local source replay."""
from hashlib import file_digest
import json
import os
from pathlib import Path
import unittest


ROOT = Path(__file__).resolve().parents[1]
H = ROOT / 'handoff/R761'
CACHE = os.environ.get('R761_EVIDENCE')
# Textbook grade, topic grade, printed page, PDF leaf, contents leaf, curriculum
# page, curriculum leaf (None for a page image), lesson and requirement markers.
PAGES = {
    'V091': (10, 12, 57, 62, 4, 33, 36, '践行社会责任', '内容要求 2.1'),
    'V092': (10, 12, 8, 13, 4, 34, 37, '两个毫不动摇', '内容要求 4.1'),
    'V094': (10, 12, 46, 51, 4, 33, 36, '我国的个人收入分配', '内容要求 3.1'),
    'V133': (11, 11, 82, 90, 8, 75, 78, '人体通过特异性免疫对抗病原体', '科学思维水平2'),
    'V189': (5, 6, 25, 28, 4, 10, None, '灭绝的远古动物', '科学思维（2）'),
    'V194': (6, 6, 45, 48, 4, 10, None, '各种各样的自然资源', '科学思维（2）'),
    'V195': (6, 5, 3, 6, 4, 12, None, '生物的栖息地', '探究实践（1）'),
    'V201': (6, 6, 34, 39, 5, 103, None, '水力发电', '工程设计与物化'),
}
# Text in the correct option, independent of option order.
ANSWERS = {
    'V091': ('全家上月的消费总支出', '个人占比高10个百分点'),
    'V092': ('12.7万亿元', '同一统计范围的准确营收和利润'),
    'V094': ('持有该公司股票', '甲归入股东权益，乙归入债权'),
    'V133': ('另两种形状均标“不匹配”', '印章无法区分两种形状'),
    'V189': ('要查挖出前的层位', '甲层先沉积'),
    'V194': ('图片总张数', '同一范围内的淡水总量'),
    'V195': ('左、中、右各区按相同规则选格', '事先选定的六个格号'),
    'V201': ('没画反向来水时门的状态', '从出口反向送水时门贴合'),
}
SUBJECTS = {'科学': ('science', 'moe-science-2025'),
            '生物': ('biology', 'moe-senior-biology-2025'),
            '思想政治': ('politics', 'moe-senior-politics-2025')}
IT_FILES = ('disk.html', 'disk-public.html', 'disk-home.html', 'shop1.html', 'shop1-cover.png',
            'huijiao.html', 'ed2019.html', 'old1.html', 'old2.html', 'lesson.html', 'whty.pdf')


def read(path):
    return json.loads(path.read_bytes())


class SourcesR761(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.pages = read(H / 'pages.json')
        cls.prior = {r['id']: r for r in read(H.parent / 'R754/remaining.json')}
        cls.it = read(H / 'information-technology.json')
        cls.topics, cls.bank, cls.clauses = {}, {}, {}
        for stem, standard in SUBJECTS.values():
            subject = read(ROOT / f'content/subjects/{stem}.json')
            cls.topics.update((t['id'], t) for t in subject['topics'])
            cls.bank.update((q['id'], q) for q in subject['questions'])
            clauses = read(ROOT / f'content/standards/{stem}.json')[standard]
            cls.clauses[standard] = {c['section']: c for c in clauses}

    def test_exact_change_and_no_it_credit(self):
        self.assertCountEqual([p['id'] for p in self.pages], PAGES.keys())
        self.assertEqual(len(self.prior), 194)
        self.assertEqual(read(H / 'remaining.json'), [r for k, r in self.prior.items() if k not in PAGES])
        self.assertEqual(len({p['sources'][0]['sha256'] for p in self.pages}), 6)
        self.assertEqual(self.it['new_original_pages'], 0)
        self.assertIn('V020–V029', self.it['scope'])
        self.assertEqual(len({s['url'] for s in self.it['sources']}), len(IT_FILES))
        for s in self.it['sources']:
            self.assertTrue(s['url'].startswith('https://'))
            self.assertTrue(s['locator'])
            self.assertRegex(s['sha256'], r'^[0-9a-f]{64}$')
            self.assertIsNone(s.get('printed'))

    def test_original_edition_and_textbook_pages(self):
        for p in self.pages:
            code = p['id']
            with self.subTest(code=code):
                grade, main, printed, leaf, toc, _, _, lesson, _ = PAGES[code]
                old = self.prior[code]
                self.assertEqual(old['kind'], 'partial')
                self.assertEqual((p['topic'], p['subject'], p['name'], p['volume']),
                                 (old['topic'], old['subject'], old['edition'], old['volume']))
                self.assertEqual((p['grade'], p['end_grade'], p['topic_grade']), (grade, grade, main))
                self.assertEqual((p['printed'], p['leaf'], p['format']), (printed, leaf, 'PDF'))
                topic = self.topics[p['topic']]
                self.assertEqual((topic['title'], topic['subject'], topic['grade']), (p['title'], p['subject'], main))
                book = topic['editions'][p['index']]
                for field in ('name', 'volume', 'unit', 'chapter', 'grade', 'location', 'reference', 'reader'):
                    self.assertEqual(book[field], p[field], field)
                self.assertIn(lesson, p['chapter'])
                self.assertIn(f'印刷第{printed}页', p['chapter'])
                self.assertEqual(book['diagnostic_questions'], p['questions'])
                # Retain the pre-existing reader even where it uses another mirror.
                original, = [e for e in topic['editions'] if e['name'] == p['name']
                             and e['volume'] == p['volume'] and not e.get('diagnostic_questions')]
                self.assertEqual(original['reader'], p['reader'])
                self.assertEqual(original.get('grade', main), grade)
                source, = p['sources']
                cover, contents, *imprint = p['cover_sources']
                base = old['sources'][0]['url'].split('#')[0]
                leaves = [1, toc, 2] if code == 'V133' else [1, toc]
                for s, n in zip([*p['cover_sources'], source], [*leaves, leaf], strict=True):
                    self.assertEqual((s['pdf'], s['url']), (n, f'{base}#page={n}'))
                    self.assertEqual(s['sha256'], old['sources'][0]['sha256'])
                self.assertTrue(cover['locator'].startswith(f"{p['name']} · {p['volume']}"))
                if code == 'V133':
                    self.assertIn('2021年1月第1版，2026年7月第11次印刷', cover['locator'])
                    self.assertIn('978-7-5341-8680-6', imprint[0]['locator'])
                self.assertIn(p['unit'], contents['locator'])
                self.assertIn(lesson, contents['locator'])
                self.assertEqual((source['printed'], source['url']), (printed, p['reference']))
                self.assertEqual(p['location'], f"印刷第{printed}页（PDF第{leaf}页）。{source['locator']}{p['reason']}")

    def test_curriculum_and_both_questions(self):
        mapped = []
        images = {s['printed']: s['url'] for s in read(H.parent / 'R759/standard-summary.json')['pages']}
        for p in self.pages:
            with self.subTest(code=p['id']):
                _, _, printed, _, _, sp, sl, _, marker = PAGES[p['id']]
                _, std = SUBJECTS[p['subject']]
                self.assertEqual((p['standard'], p['standard_kind']), (std, 'page'))
                self.assertIn(marker, p['section'])
                clause = self.clauses[std][p['section']]
                self.assertIn(p['topic'], clause['topics'])
                proof, = p['standard_sources']
                self.assertEqual((proof['printed'], proof['pdf']), (sp, sl))
                self.assertEqual(proof['locator'], p['standard_note'])
                self.assertEqual(clause['printed_pages'], [sp])
                self.assertEqual(clause['reference'], proof['url'])
                self.assertRegex(proof['sha256'], r'^[0-9a-f]{64}$')
                if sl is None:
                    self.assertTrue(p['section'].startswith('第三学段 · '))
                    self.assertEqual(proof['url'], images[sp])
                else:
                    self.assertTrue(proof['url'].endswith(f'#page={sl}'))
                self.assertIs(p['new'], True)
                expected = [f"{p['topic']}.r761-p{printed}-{mode}" for mode in ('basic', 'transfer')]
                self.assertEqual(p['questions'], expected)
                for i, qid in enumerate(expected):
                    mapped.append((std, p['section'], qid))
                    q = self.bank[qid]
                    self.assertEqual((q['topic'], q['type'], q['transfer']), (p['topic'], 'choice', bool(i)))
                    self.assertIs(q['textbook_only'], True)
                    self.assertTrue(all(q[k].strip() for k in ('prompt', 'feedback', 'hint')))
                    self.assertEqual((len(q['options']), len(set(q['options']))), (3, 3))
                    answer = ANSWERS[p['id']][i]
                    self.assertEqual([n for n, text in enumerate(q['options']) if answer in text], [q['correct']])
        self.assertEqual(len(set(q for _, _, q in mapped)), 16)
        self.assertCountEqual([q for _, _, q in mapped], [q for q in self.bank if '.r761-' in q])
        self.assertCountEqual(mapped, [(std, section, q) for std, clauses in self.clauses.items()
                                      for section, c in clauses.items() for q in c['questions'] if '.r761-' in q])

    @unittest.skipUnless(CACHE, 'set R761_EVIDENCE to the R761 download directory')
    def test_cached_sources(self):
        digests = {}
        for p in self.pages:
            stem, _ = SUBJECTS[p['subject']]
            book = ('V091' if stem == 'politics' else p['id']) + '.pdf'
            source = p['standard_sources'][0]
            standard = f"science{source['printed']}.webp" if stem == 'science' else stem + '.pdf'
            for name, record in ((book, p['sources'][0]), (standard, source)):
                path = Path(CACHE) / 'main' / name
                self.assertEqual(path.with_name(name + '.src').read_text().strip().split('#')[0],
                                 record['url'].split('#')[0])
                self.assertEqual(digests.setdefault(path, record['sha256']), record['sha256'])
        self.assertEqual(len(digests), 6 + 5)
        for name, record in zip(IT_FILES, self.it['sources'], strict=True):
            digests[Path(CACHE) / 'it' / name] = record['sha256']
        for path, expected in digests.items():
            with self.subTest(file=path.name), path.open('rb') as f:
                self.assertEqual(file_digest(f, 'sha256').hexdigest(), expected)


if __name__ == '__main__':
    unittest.main()
