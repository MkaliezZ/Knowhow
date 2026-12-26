"""R762 source identities, curriculum and offline replay of the original files."""
from collections import Counter
from hashlib import file_digest, sha256
import html
import json
import os
from pathlib import Path
import re
import unittest


ROOT = Path(__file__).resolve().parents[1]
H = ROOT / 'handoff/R762'
CACHE = os.environ.get('R762_EVIDENCE')
# Textbook page, PDF leaf, contents leaf, grade, topic grade, curriculum page and leaf.
PAGES = {
    'V181': (23, 26, 4, 3, 3, 20, None, '把它们分离', '粒径'),
    'V186': (45, 48, 4, 2, 5, 20, None, '改进小船', '浮沉'),
    'V188': (13, 15, 3, 2, 5, 36, None, '单元导入', '反射光路'),
    'V191': (19, 22, 4, 5, 5, 10, None, '孩子与父母', '科学思维（1）'),
    'V199': (66, 71, 5, 3, 6, 10, None, '消化器官', '科学思维（2）'),
    'V200': (84, 89, 5, 3, 5, 43, None, '运动中的能量', '斜面'),
    'V218': (56, 61, 6, 11, 11, 20, 28, '技以载艺', '内容要求 4.3'),
    'V219': (96, 101, 6, 11, 11, 20, 28, '极简臻美', '内容要求 4.3'),
    'V221': (76, 81, 6, 11, 11, 27, 35, '第四课 打', '内容要求 7.1'),
}
ANSWERS = {
    'V181': ('在加水之前', '用乙网，收集留在网上'),
    'V186': ('单凭这点还不能判断', '依次轻放进同一盆清水'),
    'V188': ('太阳 → 右上方的月面 → 孩子', '月面反射的光仍能'),
    'V191': ('女孩的鼻尖和镜中女孩的鼻尖', '仍在原横线上，镜面右边第2格'),
    'V199': ('整条弯曲盘绕', '取出展平'),
    'V200': ('没测上坡拉力', '拉力小1牛'),
    'V218': ('完整圆周', '只互换两件'),
    'V219': ('被面部轮廓遮住处收住', '保留较短的肘腕间距'),
    'V221': ('重音正好落在两人恢复动作时', '乙版重音正逢再动'),
}
ART = {'V218': '978-7-5720-0662-3', 'V219': '978-7-5720-0672-2', 'V221': '978-7-5720-0663-0'}
SUBJECTS = {'科学': ('science', 'moe-science-2025'), '艺术': ('arts-senior', 'moe-senior-arts-2020')}


def read(path):
    return json.loads(path.read_bytes())


class OriginalPages(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.pages = read(H / 'pages.json')
        cls.prior = {r['id']: r for r in read(H.parent / 'R761/remaining.json')}
        cls.geo = read(H / 'geography.json')
        cls.it = read(H / 'information-technology.json')
        cls.cloud = read(H / 'cloud-atlas.json')
        cls.energy = read(H / 'chemistry.json')
        cls.topics, cls.bank, cls.standards = {}, {}, {}
        for stem, standard in SUBJECTS.values():
            content = read(ROOT / f'content/subjects/{stem}.json')
            cls.topics.update((t['id'], t) for t in content['topics'])
            cls.bank.update((q['id'], q) for q in content['questions'])
            clauses = read(ROOT / f'content/standards/{stem}.json')[standard]
            cls.standards[standard] = {c['section']: c for c in clauses}

    def test_exact_queue(self):
        self.assertCountEqual([p['id'] for p in self.pages], PAGES)
        self.assertEqual(len(self.prior), 186)
        pending = read(H / 'remaining.json')
        self.assertEqual(pending, [r for k, r in self.prior.items() if k not in PAGES])
        counts = Counter(r['subject'] for r in pending)
        self.assertEqual(len(pending), 177)
        self.assertEqual([counts[s] for s in ('科学', '地理', '信息科技', '生物', '化学')], [38, 27, 15, 13, 4])
        self.assertEqual(len({p['sources'][0]['sha256'] for p in self.pages}), 9)

    def test_originals_and_grade_ranges(self):
        for p in self.pages:
            k = p['id']
            with self.subTest(code=k):
                pp, leaf, toc, grade, main, _, _, lesson, _ = PAGES[k]
                old = self.prior[k]
                self.assertEqual(old['kind'], 'partial')
                self.assertEqual((p['topic'], p['subject'], p['name'], p['volume']),
                                 (old['topic'], old['subject'], old['edition'], old['volume']))
                self.assertEqual((p['grade'], p['end_grade'], p['topic_grade']),
                                 (grade, 12 if k in ART else grade, main))
                self.assertEqual((p['printed'], p['leaf'], p['format']), (pp, leaf, 'PDF'))
                topic = self.topics[p['topic']]
                self.assertEqual((topic['title'], topic['subject'], topic['grade']), (p['title'], p['subject'], main))
                e = topic['editions'][p['index']]
                for field in ('name', 'volume', 'unit', 'chapter', 'location', 'reference', 'reader'):
                    self.assertEqual(e[field], p[field])
                self.assertEqual(e.get('grade_range', [e.get('grade')] * 2), [grade, p['end_grade']])
                self.assertEqual(e['diagnostic_questions'], p['questions'])
                self.assertIn(lesson, e['chapter'])
                self.assertIn(f'印刷第{pp}页', e['chapter'])
                original, = [x for x in topic['editions'] if x['name'] == p['name'] and x['volume'] == p['volume']
                             and not x.get('diagnostic_questions')]
                self.assertEqual(original['reader'], e['reader'])
                if k in ART:
                    self.assertEqual(original['grade_range'], [10, 12])
                    self.assertIn(ART[k], p['cover_sources'][2]['locator'])
                else:
                    self.assertEqual(original.get('grade', main), grade)
                source, = p['sources']
                base = old['sources'][0]['url'].split('#')[0]
                leaves = [1, toc, 3, leaf] if k in ART else [1, toc, leaf]
                for proof, n in zip([*p['cover_sources'], source], leaves, strict=True):
                    self.assertEqual((proof['pdf'], proof['url']), (n, f'{base}#page={n}'))
                    self.assertEqual(proof['sha256'], old['sources'][0]['sha256'])
                self.assertIn(p['volume'], p['cover_sources'][0]['locator'])
                self.assertIn(p['unit'], p['cover_sources'][1]['locator'])
                self.assertIn(lesson, p['cover_sources'][1]['locator'])
                self.assertEqual((source['printed'], source['url']), (pp, p['reference']))
                self.assertEqual(p['location'], f"印刷第{pp}页（PDF第{leaf}页）。{source['locator']}{p['reason']}")

    def test_clauses_and_question_pairs(self):
        links = []
        images = {s['printed']: s for s in read(H.parent / 'R759/standard-summary.json')['pages']}
        for p in self.pages:
            k = p['id']
            with self.subTest(code=k):
                pp, _, _, _, _, printed, leaf, _, marker = PAGES[k]
                _, std = SUBJECTS[p['subject']]
                self.assertEqual((p['standard'], p['standard_kind']), (std, 'page'))
                self.assertIn(marker, p['section'])
                clause = self.standards[std][p['section']]
                self.assertIn(p['topic'], clause['topics'])
                proof, = p['standard_sources']
                self.assertEqual((proof['printed'], proof['pdf']), (printed, leaf))
                self.assertIn(p['standard_note'], proof['locator'])
                self.assertEqual(clause['printed_pages'], [printed])
                self.assertEqual(clause['reference'], proof['url'])
                if k in ART:
                    self.assertIn(clause['archive_member'], proof['locator'])
                    self.assertEqual(clause['pdf_pages'], [leaf])
                else:
                    for field in ('sha256', 'url'):
                        self.assertEqual(proof[field], images[printed][field])
                pair = [f"{p['topic']}.r762-p{pp}-{mode}" for mode in ('basic', 'transfer')]
                self.assertIs(p['new'], True)
                self.assertEqual(p['questions'], pair)
                for i, qid in enumerate(pair):
                    links.append((std, p['section'], qid))
                    q = self.bank[qid]
                    self.assertEqual((q['topic'], q['type'], q['transfer']), (p['topic'], 'choice', bool(i)))
                    self.assertIs(q['textbook_only'], True)
                    self.assertTrue(all(q[f].strip() for f in ('prompt', 'hint', 'feedback')))
                    self.assertEqual((len(q['options']), len(set(q['options']))), (3, 3))
                    self.assertEqual([n for n, s in enumerate(q['options']) if ANSWERS[k][i] in s], [q['correct']])
        self.assertEqual(len(set(q for _, _, q in links)), 18)
        self.assertCountEqual([q for _, _, q in links], [q for q in self.bank if '.r762-' in q])
        self.assertCountEqual(links, [(std, section, q) for std, clauses in self.standards.items()
                                    for section, c in clauses.items() for q in c['questions'] if '.r762-' in q])

    def test_web_editions_keep_source_ids(self):
        self.assertEqual(self.cloud['id'], 'V036')
        self.assertEqual(self.cloud['reference'], self.prior['V036']['reference'])
        self.assertEqual(self.cloud['topic'], self.prior['V036']['topic'])
        self.assertIs(self.cloud['counts_as_original_page'], False)
        self.assertEqual(self.cloud['section'], '§2.3.9.8')
        self.assertEqual(self.energy['id'], 'V033')
        self.assertEqual(self.energy['original']['url'], self.prior['V033']['reference'])
        self.assertEqual(self.energy['duration']['normalized_characters'], 173)
        for source in (self.cloud, self.energy['original'], self.energy['republication']):
            self.assertIsNone(source['printed'])
            self.assertIsNone(source['pdf'])

    def test_it_access_is_not_a_textbook_page(self):
        self.assertEqual(self.it['ids'], [f'V{i:03}' for i in range(20, 30)])
        self.assertTrue(set(self.it['ids']).isdisjoint(PAGES))
        self.assertEqual(self.it['new_original_pages'], 0)
        self.assertEqual(len({r['url'] for r in self.it['sources']}), 4)
        for s in self.it['sources']:
            self.assertIsNone(s['printed'])
            self.assertIsNone(s['pdf'])
            self.assertRegex(s['sha256'], r'^[a-f0-9]{64}$')
            self.assertTrue(s['note'] and s['locator'])

    def test_geography_stays_web_only(self):
        self.assertEqual(self.geo['ids'], ['V046', 'V047'])
        for code in self.geo['ids']:
            self.assertEqual(self.geo['original']['url'], self.prior[code]['reference'])
        for s in [self.geo['original'], *self.geo['comparison']['parts'], *self.geo['additional']]:
            self.assertIsNone(s['printed'])
            self.assertIsNone(s['pdf'])
            self.assertRegex(s['sha256'], r'^[a-f0-9]{64}$')
        a, b = self.geo['segments']
        self.assertEqual(a['original'], a['copy'])
        self.assertNotEqual(b['original'], b['copy'])

    @unittest.skipUnless(CACHE, 'set R762_EVIDENCE to the local original-file directory')
    def test_cached_sources(self):
        root = Path(CACHE)
        files = {}
        for p in self.pages:
            k = p['id']
            folder = root / ('art' if k in ART else 'main')
            files[folder / f'{k}.pdf'] = p['sources'][0]['sha256']
            rule, = p['standard_sources']
            name = 'standard.pdf' if k in ART else f"s{rule['printed']}.webp"
            self.assertEqual(files.setdefault(folder / name, rule['sha256']), rule['sha256'])
        self.assertEqual(len(files), 14)
        for name, source in zip(('4', 'cn2', 'cn22', 'cn1', 'other3'),
                                [self.geo['original'], *self.geo['comparison']['parts'], *self.geo['additional']],
                                strict=True):
            files[root / 'geo' / (name + '.html')] = source['sha256']
        for name, source in zip(('cat3', 'sh', 'lib4', 'dz'), self.it['sources'], strict=True):
            files[root / 'it' / name] = source['sha256']
        for name, source in zip(('preface.html', 'hko.html', 'announce.html'), self.cloud['sources'], strict=True):
            self.assertEqual(source['file'], name)
            files[root / 'cloud' / name] = source['sha256']
        for name, key in [('cat3', 'original'), ('cat6', 'republication')]:
            path = root / 'chem' / name
            files[path] = self.energy[key]['sha256']
            raw = re.sub(r'<(script|style|svg)\b[^>]*>.*?</\1>', '', path.read_text(encoding='utf-8'), flags=re.I | re.S)
            body = re.sub(r'\s+', '', html.unescape(re.sub(r'<[^>]*>', '', raw)))
            end = 'Principalcontributor:AprilLee'
            text = body[body.index('Drivenlargely'):body.index(end) + len(end)]
            sample = text[text.index('Abattery’sdurationistheratio'):text.index('Actualoperationofbatteries')]
            for part, item in [(text, self.energy), (sample, self.energy['duration'])]:
                self.assertEqual(len(part), item['normalized_characters'])
                self.assertEqual(sha256(part.encode()).hexdigest(), item['normalized_sha256'])
        for path, digest in files.items():
            with self.subTest(file=path.name), path.open('rb') as f:
                self.assertEqual(file_digest(f, 'sha256').hexdigest(), digest)

        def text(name, encoding):
            raw = (root / 'geo' / (name + '.html')).read_bytes().decode(encoding, 'replace')
            raw = re.sub(r'<(script|style)[^>]*>.*?</\1>', '', raw, flags=re.S)
            return re.sub(r'\s+', '', html.unescape(re.sub(r'<[^>]*>', '', raw)))

        original = text('4', 'utf8')
        copy = text('cn2', 'gb18030') + text('cn22', 'gb18030')
        for segment in self.geo['segments']:
            result = []
            for body, stop, key in ((original, 'stop_excluded', 'original'), (copy, 'copy_stop_excluded', 'copy')):
                start = body.index(segment['start'])
                part = body[start:body.index(segment[stop], start)]
                self.assertEqual(len(part), segment[key]['characters'])
                self.assertEqual(sha256(part.encode()).hexdigest(), segment[key]['body_sha256'])
                result.append(part)
            self.assertEqual(result[0].replace(',', '，'), result[1])


if __name__ == '__main__':
    unittest.main()
