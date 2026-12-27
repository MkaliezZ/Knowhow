"""R763 same-book practice and optional replay from R763_EVIDENCE."""
from collections import Counter
from hashlib import file_digest
import json
import os
from pathlib import Path
import re
import unittest


ROOT = Path(__file__).resolve().parents[1]
H = ROOT / 'handoff/R763'
CACHE = os.environ.get('R763_EVIDENCE')
# Printed page, PDF leaf or platform image, book grade, topic grade, standard pages, lesson, clause.
PAGES = {
    'V182': (11, 14, 3, 6, [10], '第3课 食物的消化', '第三学段 · 印刷第10页 · 学段目标：科学思维（2）'),
    'V183': (24, 27, 3, 2, [19], '第7课 把它们分离', '第一学段 · 印刷第19页 · 物质的结构与性质：常见材料'),
    'V187': (45, 48, 2, 1, [9, 10], '第12课 改进小船', '第一学段 · 印刷第9–10页 · 学段目标：科学思维'),
    'V009': (56, 63, 10, 10, [16], '第二节 吃动平衡', '必修必学 · 健康教育 · 2.2'),
    'V095': (28, 33, 10, 12, [33], '综合探究 构建高水平社会主义市场经济体制', '选修1 财经与生活 · 内容要求 1.1'),
}
ANSWERS = {
    'V182': ('食物暴露出来的表面', '一幅内壁平滑，另一幅内壁有起伏'),
    'V183': ('水能穿过这张滤纸', '水穿过了乙。甲要防止水从边上绕过'),
    'V187': ('往左头，没有旗', '移到右边插旗的那头下方'),
    'V009': ('每包989千焦，储存要求还要查完整包装', '乙批同一时段的实际储存记录'),
    'V095': ('统计时还有800元税款待缴', '丙，款项已用于补缴原欠税款'),
}
SUBJECTS = {
    '科学': ('science', 'moe-science-2025'),
    '体育与健康': ('physical-education-senior', 'moe-senior-pe-health-2025'),
    '思想政治': ('politics', 'moe-senior-politics-2025'),
}
CATALOGS = {
    'https://huggingface.co/api/datasets/RainPPR/china-textbook-2021-hf': 'china-textbook-2021-hf.json',
    'https://huggingface.co/api/datasets/RainPPR/china-textbook': 'china-textbook.json',
    'https://huggingface.co/api/datasets/cq/Textbook_China': 'ex1',
    'https://api.github.com/repos/TapXWorld/ChinaTextbook/git/trees/master?recursive=1': 'tree3.json',
    'https://www.jczhijia.com/CourseChaptersList/9532.html': 'ex3',
    'https://www.logicclass.cn/bgzqkdzkbsxqc.html': 'ex6',
}
COLUMNS = {
    'https://ls.nefu.edu.cn/info/1051/8742.htm': 'fin2',
    'https://ls.nefu.edu.cn/info/1051/8892.htm': 'ex5',
    'https://ls.nefu.edu.cn/info/1051/9172.htm': 'fin1',
}


def read(path):
    return json.loads(path.read_bytes())


class OriginalPages(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.pages = read(H / 'pages.json')
        cls.prior = {r['id']: r for r in read(H.parent / 'R762/remaining.json')}
        cls.search = read(H / 'search.json')
        cls.topics, cls.bank, cls.standards = {}, {}, {}
        for stem, key in SUBJECTS.values():
            subject = read(ROOT / f'content/subjects/{stem}.json')
            cls.topics.update((t['id'], t) for t in subject['topics'])
            cls.bank.update((q['id'], q) for q in subject['questions'])
            clauses = read(ROOT / f'content/standards/{stem}.json')[key]
            cls.standards[key] = {c['section']: c for c in clauses}

    def test_exact_queue(self):
        self.assertCountEqual([p['id'] for p in self.pages], PAGES)
        self.assertEqual(len(self.prior), 177)
        pending = read(H / 'remaining.json')
        self.assertEqual(pending, [r for k, r in self.prior.items() if k not in PAGES])
        self.assertEqual(len(pending), 172)
        counts = Counter(r['subject'] for r in pending)
        self.assertEqual([counts[s] for s in SUBJECTS], [35, 2, 29])
        books = {p['id']: p['sources'][0]['sha256'] for p in self.pages}
        self.assertEqual(books['V182'], books['V183'])
        self.assertEqual(len(set(books.values())), 4)

    def test_same_edition_and_grade(self):
        for p in self.pages:
            code = p['id']
            with self.subTest(code=code):
                pp, leaf, grade, main, _, lesson, _ = PAGES[code]
                old = self.prior[code]
                self.assertEqual(old['kind'], 'partial')
                self.assertEqual((p['topic'], p['subject'], p['name'], p['volume']),
                                 (old['topic'], old['subject'], old['edition'], old['volume']))
                self.assertEqual((p['grade'], p['end_grade'], p['topic_grade']), (grade, grade, main))
                topic = self.topics[p['topic']]
                self.assertEqual((topic['title'], topic['subject'], topic['grade']), (p['title'], p['subject'], main))
                book = topic['editions'][p['index']]
                for field in ('name', 'volume', 'grade', 'unit', 'chapter', 'location', 'reference', 'reader'):
                    self.assertEqual(book[field], p[field])
                self.assertNotIn('grade_range', book)
                self.assertEqual(book['diagnostic_questions'], p['questions'])
                self.assertTrue(book['chapter'].startswith(f'{lesson} · 印刷第{pp}页 · '))
                original, = [e for e in topic['editions'] if e['name'] == p['name'] and e['volume'] == p['volume']
                             and not e.get('diagnostic_questions')]
                self.assertEqual(original['reader'], book['reader'])
                prior = old['sources'][0]
                self.assertEqual(original['reference'], prior['url'] if p['subject'] == '科学' else old['reference'])
                source, = p['sources']
                self.assertEqual((source['printed'], source['url'], source['sha256']),
                                 (pp, p['reference'], prior['sha256']))
                self.assertEqual((p['printed'], p['leaf']), (pp, leaf))
                cover = p['cover_sources']
                self.assertEqual(p['cover'], f"{p['name']} · {p['volume']}")
                self.assertEqual(cover[0]['locator'], p['cover'])
                self.assertEqual(cover[1]['locator'], f"目录 · {p['unit']} · {lesson}")
                self.assertTrue(all(c['printed'] is None for c in cover))
                if code == 'V009':
                    self.assertEqual(p['format'], 'JPEG')
                    self.assertIn('印刷第54页起', original['location'])
                    for text in ('2019年8月第1版', '2026年8月第13次印刷', '978-7-5548-2831-1'):
                        self.assertIn(text, cover[2]['locator'])
                    base = prior['url'].rsplit('/', 1)[0]
                    for proof, n in zip([*cover, source], (1, 6, 3, 63), strict=True):
                        self.assertEqual((proof['image'], proof['pdf'], proof['url']), (n, None, f'{base}/{n}.jpg'))
                        self.assertRegex(proof['sha256'], r'^[0-9a-f]{64}$')
                    label = '平台第63图'
                else:
                    self.assertEqual(p['format'], 'PDF')
                    base = prior['url'].split('#')[0]
                    for proof, n in zip([*cover, source], (1, 4, leaf), strict=True):
                        self.assertEqual((proof['pdf'], proof['url']), (n, f'{base}#page={n}'))
                        self.assertEqual(proof['sha256'], prior['sha256'])
                    label = f'PDF第{leaf}页'
                self.assertEqual(p['location'], f"印刷第{pp}页（{label}）。{source['locator']}{p['reason']}")

    def test_standards_and_ordered_questions(self):
        mapped = []
        images = {s['printed']: s for s in read(H.parent / 'R759/standard-summary.json')['pages']}
        for p in self.pages:
            code = p['id']
            with self.subTest(code=code):
                pp, _, _, _, pages, _, section = PAGES[code]
                _, key = SUBJECTS[p['subject']]
                self.assertEqual((p['standard'], p['standard_kind'], p['section']), (key, 'page', section))
                clause = self.standards[key][section]
                self.assertIn(p['topic'], clause['topics'])
                self.assertEqual(clause['printed_pages'], pages)
                proofs = p['standard_sources']
                self.assertEqual(proofs[0]['url'], clause['reference'])
                self.assertEqual(proofs[0]['locator'], p['standard_note'])
                for proof, n in zip(proofs, pages, strict=True):
                    self.assertEqual(proof['printed'], n)
                    if p['subject'] == '科学':
                        self.assertIsNone(proof['pdf'])
                        for field in ('url', 'sha256'):
                            self.assertEqual(proof[field], images[n][field])
                    else:
                        self.assertEqual(proof['pdf'], n + 3)
                        self.assertTrue(proof['url'].endswith(f'#page={n + 3}'))
                        self.assertRegex(proof['sha256'], r'^[0-9a-f]{64}$')
                if code == 'V187':
                    self.assertIn('续表', proofs[1]['locator'])
                self.assertIs(p['new'], True)
                pair = [f"{p['topic']}.r763-p{pp}-{mode}" for mode in ('basic', 'transfer')]
                self.assertEqual(p['questions'], pair)
                for i, qid in enumerate(pair):
                    mapped.append((key, section, qid))
                    q = self.bank[qid]
                    self.assertEqual((q['topic'], q['type'], q['transfer']), (p['topic'], 'choice', bool(i)))
                    self.assertIs(q['textbook_only'], True)
                    self.assertFalse(q.get('preview'))
                    self.assertTrue(all(q[k].strip() for k in ('prompt', 'feedback', 'hint')))
                    self.assertEqual((len(q['options']), len(set(q['options']))), (3, 3))
                    self.assertEqual([j for j, s in enumerate(q['options']) if ANSWERS[code][i] in s], [q['correct']])
        self.assertEqual(len(set(q for _, _, q in mapped)), 10)
        self.assertCountEqual([q for _, _, q in mapped], [q for q in self.bank if '.r763-' in q])
        self.assertCountEqual(mapped, [(key, section, q) for key, clauses in self.standards.items()
                                       for section, c in clauses.items() for q in c['questions'] if '.r763-' in q])

    def test_unpaged_search_records(self):
        self.assertEqual(set(self.search), {'V205', 'V037'})
        for code, urls in [('V205', CATALOGS), ('V037', COLUMNS)]:
            self.assertCountEqual([s['url'] for s in self.search[code]], urls)
            for s in self.search[code]:
                self.assertEqual((s['printed'], s['pdf']), (None, None))
                self.assertRegex(s['sha256'], r'^[0-9a-f]{64}$')
                self.assertTrue(s['locator'].strip())
        self.assertEqual([s['entries'] for s in self.search['V205'] if 'ref' in s], [2031, 489, 2083, 3112])
        self.assertEqual([s['date'] for s in self.search['V037']], ['2026-08-27', '2026-09-23', '2026-10-29'])
        september = self.search['V037'][1]
        for field in ('url', 'sha256'):
            self.assertEqual(september[field], self.prior['V037']['sources'][0][field])

    @unittest.skipUnless(CACHE, 'set R763_EVIDENCE for local textbook, curriculum and search files')
    def test_cached_originals(self):
        root = Path(CACHE)
        files = {}
        for p in self.pages:
            code = p['id']
            if code == 'V009':
                for proof in [*p['cover_sources'], *p['sources']]:
                    files[f"V009-{proof['image']}.jpg"] = proof['sha256']
            else:
                files[f'{code}.pdf'] = p['sources'][0]['sha256']
            for proof in p['standard_sources']:
                name = {'V009': 'phys.pdf', 'V095': 'pol.pdf'}.get(code, f"s{proof['printed']}.webp")
                self.assertEqual(files.setdefault(name, proof['sha256']), proof['sha256'])
        self.assertEqual(len(files), 13)
        for name, digest in files.items():
            with self.subTest(name=name), (root / 'main' / name).open('rb') as f:
                self.assertEqual(file_digest(f, 'sha256').hexdigest(), digest)

    @unittest.skipUnless(CACHE, 'set R763_EVIDENCE for the saved public catalogues and columns')
    def test_cached_search_scope(self):
        names = CATALOGS | COLUMNS
        for code, sources in self.search.items():
            for s in sources:
                name = names[s['url']]
                path = Path(CACHE) / 'search' / name
                with self.subTest(name=name), path.open('rb') as f:
                    self.assertEqual(file_digest(f, 'sha256').hexdigest(), s['sha256'])
                    if 'ref' in s:
                        listing = read(path)
                        self.assertEqual(listing['sha'], s['ref'])
                        if 'tree' in listing:
                            self.assertFalse(listing['truncated'])
                            paths = [item['path'] for item in listing['tree']]
                        else:
                            paths = [item['rfilename'] for item in listing['siblings']]
                        self.assertEqual(len(paths), s['entries'])
                        self.assertFalse(any('宇宙与地球' in re.sub(r'\s', '', p) for p in paths))
                        if '五册' in s['locator'] or '必修两册' in s['locator']:
                            self.assertEqual(sum(p.startswith('高中/地理/人教版-人民教育出版社/')
                                                 and p.endswith('.pdf') for p in paths), 5)
                    else:
                        text = path.read_text(encoding='utf-8')
                        if code == 'V037':
                            for token in ('凉水观星记', '吴雪娇', s['date']):
                                self.assertIn(token, text)
                            if s['url'] == self.prior[code]['reference']:
                                self.assertIn('寻北辨极', text)
                        else:
                            self.assertIn('宇宙与地球.pdf', text)


if __name__ == '__main__':
    unittest.main()
