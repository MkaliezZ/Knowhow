"""R764 science books, curriculum stages, questions and optional local originals."""
import csv
from hashlib import file_digest
import json
import os
from pathlib import Path
import unittest

from r761_placements import before_r792


ROOT = Path(__file__).resolve().parents[1]
H = ROOT / 'handoff/R764'
CACHE = os.environ.get('R764_EVIDENCE')
STD = 'moe-science-2025'
# Printed page, PDF leaf or platform image, book grade, topic grade, curriculum pages, lesson.
PAGES = {
    'V180': (7, 9, 1, 2, [9, 10], '第2课 多姿多彩的花'),
    'V204': (98, 103, 4, 2, [102], '第19课 制作与展示'),
    'V157': (13, 20, 9, 6, [43], '第二节 轮轴与滑轮'),
    'V158': (158, 165, 7, 5, [36], '第四章 第3节'),
    'V167': (48, 48, 4, 4, [85], '第14课 减量、再用与回收塑料'),
}
# Original curriculum supplement grade and page, distinct from the newly used book and clause.
SUPPLEMENTS = {'V157': (8, 44), 'V158': (8, 38), 'V167': (4, 85)}
COMPANIONS = {'V180': ('R749', 8, 16), 'V204': ('R748', 16, 21)}
COVERS = {'V180': [1, 2, 3], 'V204': [1, 3, 5], 'V157': [1, 6, 3], 'V158': [1, 2], 'V167': [1, 3, 2]}
ANSWERS = {
    'V180': ('土里的根伸向哪边', '细根分开伸进土团'),
    'V204': ('分别弹两根，听音高能否分开', '照原样放4个垫圈，观察半分钟'),
    'V157': ('手转大轮的外缘，让绳子绕在细轴上', '较粗的圆套固定在手柄上'),
    'V158': ('头部的线向下接到墙的下方', '从孔的高度下方往上移到和孔同高'),
    'V167': ('空塑料瓶和空钢罐', '只保留去盖空瓶卡'),
}


def read(path):
    return json.loads(path.read_bytes())


class ScienceSources(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.originals = read(H / 'pages.json')
        cls.others = read(H / 'alternates.json')
        cls.pages = cls.originals + cls.others
        cls.prior = {p['id']: p for p in read(H.parent / 'R763/remaining.json')}
        cls.companions = read(H / 'companions.json')
        science = read(ROOT / 'content/subjects/science.json')
        cls.topics = {t['id']: t for t in science['topics']}
        cls.bank = {q['id']: q for q in science['questions']}
        cls.rules = {c['section']: c for c in read(ROOT / 'content/standards/science.json')[STD]}
        cls.images = {i['printed']: i for i in read(H.parent / 'R759/standard-summary.json')['pages']}

    def test_only_original_books_leave_queue(self):
        self.assertCountEqual([p['id'] for p in self.originals], COMPANIONS)
        self.assertCountEqual([p['id'] for p in self.others], SUPPLEMENTS)
        pending = read(H / 'remaining.json')
        self.assertEqual((len(self.prior), len(pending)), (172, 170))
        self.assertEqual(pending, [r for k, r in self.prior.items() if k not in COMPANIONS])
        for p in self.pages:
            code = p['id']
            with self.subTest(code=code):
                old = self.prior[code]
                topic = self.topics[old['topic']]
                self.assertEqual((p['topic'], p['subject'], p['title']), (topic['id'], '科学', topic['title']))
                old_book, = [e for e in before_r792(topic) if e['name'] == old['edition']
                             and e['volume'] == old['volume'] and not e.get('diagnostic_questions')]
                book = topic['editions'][p['index']]
                for key in ('name', 'volume', 'grade', 'unit', 'chapter', 'location', 'reference', 'reader'):
                    self.assertEqual(book[key], p[key])
                self.assertEqual(book['diagnostic_questions'], p['questions'])
                _, _, grade, main, _, lesson = PAGES[code]
                self.assertEqual((p['grade'], p['end_grade'], p['topic_grade'], topic['grade']),
                                 (grade, grade, main, main))
                self.assertNotIn('grade_range', book)
                self.assertEqual(book['band'], '初中' if grade > 6 else '小学')
                self.assertTrue(book['chapter'].startswith(f"{lesson} · 印刷第{p['printed']}页 · "))
                if code in SUPPLEMENTS:
                    prior_grade, prior_page = SUPPLEMENTS[code]
                    self.assertEqual((old['kind'], old_book['grade']), ('standard', prior_grade))
                    self.assertEqual(old['sources'][0]['printed'], prior_page)
                    self.assertEqual(old_book['reference'], self.images[prior_page]['url'])
                    self.assertEqual(old_book['reference'], old['reference'])
                    self.assertIn(f'印刷第{prior_page}页', old_book['location'])
                    self.assertNotEqual(p['name'], old['edition'])
                    self.assertNotEqual(p['reference'], old['reference'])
                else:
                    self.assertEqual(old['kind'], 'partial')
                    self.assertEqual((p['name'], p['volume'], p['reader']),
                                     (old['edition'], old['volume'], old_book['reader']))
                    source = old['sources'][0]
                    self.assertEqual(old_book['reference'], source['url'])
                    self.assertEqual(source['sha256'], p['sources'][0]['sha256'])
                    self.assertEqual(p['reference'], source['url'].split('#')[0] + f"#page={p['leaf']}")

    def test_original_files_and_printed_pages(self):
        axle, = [p for p in read(H.parent / 'R760/pages.json') if p['id'] == 'V157']
        prior_images = {i['file']: i for i in axle['proofs']}
        for p in self.pages:
            code = p['id']
            with self.subTest(code=code):
                pp, leaf, *_ = PAGES[code]
                source, = p['sources']
                self.assertEqual((p['printed'], p['leaf'], p['format']), (pp, leaf, 'JPEG' if code == 'V157' else 'PDF'))
                self.assertEqual((source['printed'], source['url']), (pp, p['reference']))
                self.assertEqual(p['cover'], f"{p['name']} · {p['volume']}")
                cover = p['cover_sources']
                proofs = [*cover, source]
                for n, proof in zip([*COVERS[code], leaf], proofs, strict=True):
                    self.assertTrue(proof['locator'].strip())
                    self.assertRegex(proof['sha256'], r'^[0-9a-f]{64}$')
                    if code == 'V157':
                        self.assertEqual((proof['image'], proof['pdf']), (n, None))
                        self.assertEqual(proof['url'], p['reference'].rsplit('/', 1)[0] + f'/{n}.jpg')
                        if n != 6:
                            archived = prior_images[f'axle{n}.jpg']
                            for key in ('url', 'sha256'):
                                self.assertEqual(proof[key], archived[key])
                    else:
                        self.assertEqual((proof['pdf'], proof.get('image')), (n, None))
                        self.assertEqual(proof['url'], p['reference'].split('#')[0] + f'#page={n}')
                        self.assertEqual(proof['sha256'], source['sha256'])
                label = '平台第20图' if code == 'V157' else f'PDF第{leaf}页'
                self.assertEqual(p['location'], f"印刷第{pp}页（{label}）。{source['locator']}{p['reason']}")
                if code == 'V157':
                    self.assertNotEqual(p['topic'], axle['topic'])
                    self.assertEqual(p['reader'], axle['reader'])
                    self.assertIn('978-7-5760-7164-1', cover[2]['locator'])
                if code == 'V167':
                    self.assertIn('科学补充阅读', p['name'])
                    self.assertIn('四年级教师用书', p['reason'])
                    self.assertIn('2022年3月修订', cover[2]['locator'])
                    self.assertIn('978-1-74380-042-3', cover[2]['locator'])
                    self.assertEqual([x['printed'] for x in cover], [None, 3, 2])
                    self.assertTrue(p['reference'].startswith('https://nre.tas.gov.au/Documents/'))

    def test_curriculum_and_pairs(self):
        links = []
        for p in self.pages:
            code = p['id']
            with self.subTest(code=code):
                pp, _, _, grade, pages, _ = PAGES[code]
                self.assertEqual((p['standard'], p['standard_kind'], p['new']), (STD, 'page', True))
                self.assertTrue(p['section'].startswith('第' + '一二三'[(grade - 1) // 2] + '学段'))
                clause = self.rules[p['section']]
                self.assertIn(p['topic'], clause['topics'])
                self.assertEqual(clause['printed_pages'], pages)
                proofs = p['standard_sources']
                self.assertEqual(clause['reference'], proofs[0]['url'])
                self.assertEqual(''.join(s['locator'] for s in proofs), p['standard_note'])
                for page, proof in zip(pages, proofs, strict=True):
                    self.assertEqual((proof['printed'], proof['pdf']), (page, None))
                    for key in ('url', 'sha256'):
                        self.assertEqual(proof[key], self.images[page][key])
                pair = [f"{p['topic']}.r764-p{pp}-{mode}" for mode in ('basic', 'transfer')]
                self.assertEqual(p['questions'], pair)
                for i, qid in enumerate(pair):
                    links.append((p['section'], qid))
                    q = self.bank[qid]
                    self.assertEqual((q['topic'], q['type'], q['transfer']), (p['topic'], 'choice', bool(i)))
                    self.assertIs(q['textbook_only'], True)
                    self.assertFalse(q.get('preview'))
                    self.assertTrue(all(q[key].strip() for key in ('prompt', 'feedback', 'hint')))
                    self.assertEqual((len(q['options']), len(set(q['options']))), (3, 3))
                    self.assertEqual([j for j, s in enumerate(q['options']) if ANSWERS[code][i] in s], [q['correct']])
        self.assertEqual(len(set(q for _, q in links)), 10)
        self.assertCountEqual([q for _, q in links], [q for q in self.bank if '.r764-' in q])
        self.assertCountEqual(links, [(key, q) for key, c in self.rules.items() for q in c['questions'] if '.r764-' in q])

    def test_grade_index_uses_only_matching_science_topics(self):
        with (H.parent / 'R760/review.csv').open(encoding='utf-8-sig', newline='') as f:
            header, *old = csv.reader(f)
        with (H / 'grades.csv').open(encoding='utf-8-sig', newline='') as f:
            columns, *rows = csv.reader(f)
        self.assertEqual(columns, header + ['练习包'])
        self.assertEqual(len(rows), 34)
        previous = [r + ['R760'] for r in old if r[2] == r[16] and r[7] == '科学']
        self.assertEqual(len(previous), 31)
        self.assertCountEqual([r for r in rows if r[-1] == 'R760'], previous)
        new = {p['id']: p for p in self.others}
        self.assertCountEqual([r[0] for r in rows if r[-1] == 'R764'], new)
        codes = {f'V{n}' for n in range(147, 178)}
        self.assertCountEqual([r[0] for r in rows], codes | {'V161B', 'V164B', 'V166B'})
        self.assertEqual({r[1] for r in rows}, codes)
        questions = []
        for values in rows:
            row = dict(zip(columns, values, strict=True))
            group, code = row['组号'], row['登记号']
            self.assertEqual(group.removesuffix('B'), code)
            topic = self.prior[code]['topic']
            self.assertEqual((row['配题学科'], row['科学知识点'], row['配题知识点']), ('科学', topic, topic))
            pair = [row['基础题号'], row['迁移题号']]
            if row['练习包'] == 'R764':
                self.assertEqual(pair, new[code]['questions'])
            for i, qid in enumerate(pair):
                q = self.bank[qid]
                self.assertEqual((q['topic'], q.get('transfer', False)), (topic, bool(i)))
            questions.extend(pair)
        self.assertEqual(len(set(questions)), 68)

    def test_companion_images_are_separate_editions(self):
        self.assertCountEqual([c['id'] for c in self.companions], COMPANIONS)
        for c in self.companions:
            code = c['id']
            rev, printed, image = COMPANIONS[code]
            alt, = [e for e in read(H.parent / rev / 'alternates.json') if e['id'] == code]
            self.assertEqual((c['prior'], c['source']), (rev, alt['sources'][0]))
            expected = ('第3课 载重小船 · 印刷第16页 · 比较不同船形的载重记录'
                        if code == 'V204' else alt['chapter'])
            self.assertEqual(c['title'], expected)
            self.assertEqual((c['source']['printed'], c['source']['image']), (printed, image))
            self.assertEqual((c['topic'], c['name'], c['volume']), (alt['topic'], alt['name'], alt['volume']))
            self.assertEqual(c['topic'], self.prior[code]['topic'])
            self.assertNotEqual(c['name'], self.prior[code]['edition'])
            self.assertTrue(c['purpose'].strip())

    @unittest.skipUnless(CACHE, 'set R764_EVIDENCE for local books and page images')
    def test_cached_files(self):
        files = {}
        for p in self.pages:
            code = p['id']
            if code == 'V157':
                for s in [*p['cover_sources'], *p['sources']]:
                    files[f"early/axle{s['image']}.jpg"] = s['sha256']
            else:
                path = 'late/tas.pdf' if code == 'V167' else f'main/{code}.pdf'
                files[path] = p['sources'][0]['sha256']
            for s in p['standard_sources']:
                path = {'V157': 'early/s43.webp', 'V167': 'late/s85.webp'}.get(code, f"main/{s['printed']}.webp")
                files[path] = s['sha256']
        for c in self.companions:
            files[f"main/{c['id']}-pair.jpg"] = c['source']['sha256']
        self.assertEqual(len(files), 16)
        for path, digest in files.items():
            with self.subTest(path=path), (Path(CACHE) / path).open('rb') as f:
                self.assertEqual(file_digest(f, 'sha256').hexdigest(), digest)


if __name__ == '__main__':
    unittest.main()
