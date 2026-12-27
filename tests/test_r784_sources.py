"""R784 · Verify the 284 revised locators, without assigning textbook status to a standard."""
from collections import Counter, defaultdict
from hashlib import sha256
import json
import os
from pathlib import Path
import re
import unittest

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R784'
CACHE = os.environ.get('R784_EVIDENCE')
RULE = '普通高中物理课程标准（2025年修订）'
MODERN = '人教版（2022课标）'
LEGACY = '人教版'
SCIENCE = '人教/鄂教版（2022课标）'

# Count, book grade, verified file-to-print offset for each edition.
BOOKS = {
    (MODERN, '八年级上册'): (50, 8, 7),
    (MODERN, '八年级下册'): (56, 8, 5),
    (MODERN, '九年级全一册'): (69, 9, 7),
    (LEGACY, '八年级上册'): (12, 8, 5),
    (LEGACY, '八年级下册'): (4, 8, 4),
    (LEGACY, '九年级全一册'): (10, 9, 7),
    (SCIENCE, '二年级上册'): (1, 2, 5),
    (SCIENCE, '三年级上册'): (8, 3, 5),
    (SCIENCE, '三年级下册'): (4, 3, 5),
    (RULE, '选修1 · 物理学与社会发展'): (26, 12, 3),
    (RULE, '选修2 · 物理学与技术应用'): (24, 12, 3),
    (RULE, '选修3 · 近代物理学初步'): (20, 12, 3),
}
CORRECTIONS = {
    'science.magnet-poles-test': ('第1课', '第2课 磁极间的作用', 8),
    'science.solid-liquid-gas-shape-volume': ('第6课', '第7课 比较气体、液体和固体', 31),
    'science.breathing-model-moving-boundary': ('第15课', '第14课 呼吸器官', 71),
    'physics.distinguish-below-audible-and-above-audible-sound-from-sound-that-is-simply-weak':
        ('声的利用', '声音的特性', 39),
    'physics.trace-light-from-a-source-via-a-nonluminous-object-to-the-eye-and-locate-an-obstruction':
        ('光的直线传播', '光的反射', 93),
    'physics.predict-the-direction-of-density-change-from-volume-change-at-constant-mass':
        ('密度的应用', '密度', 147),
}


def digest(values):
    raw = json.dumps(sorted(values), ensure_ascii=False, sort_keys=True, separators=(',', ':'))
    return sha256(raw.encode()).hexdigest()


class BookSources(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = json.loads((HERE / 'locations.json').read_bytes())
        cls.sources = json.loads((HERE / 'sources.json').read_bytes())

    def test_placements_and_only_intended_changes(self):
        topics = {}
        for stem in ['science', 'physics']:
            data = json.loads((ROOT / f'content/subjects/{stem}.json').read_bytes())
            topics[stem] = {t['id']: t for t in data['topics']}
        self.assertEqual(len(self.rows), 284)
        self.assertEqual(len({(r['topic'], r['index']) for r in self.rows}), 284)
        self.assertEqual(len({r['topic'] for r in self.rows}), 245)
        self.assertEqual(Counter(r['scope'] for r in self.rows), dict(direct=246, context=32, conflict=6))
        self.assertEqual({r['topic'] for r in self.rows if r['scope'] == 'conflict'}, set(CORRECTIONS))
        # Pin the complete pre-revision editions (including keys absent from older records).
        self.assertEqual(digest((r['stem'], r['topic'], r['index'], r['previous']) for r in self.rows),
                         '7a0ab2a506da7d60fcf0200710f85b4578db597490fe667075e76d83753c4ab1')
        counts = Counter()
        for r in self.rows:
            with self.subTest(topic=r['topic'], index=r['index']):
                stem = r['stem']
                topic = topics[stem][r['topic']]
                old, now = r['previous'], r['current']
                self.assertEqual(r['subject'], {'physics': '物理', 'science': '科学'}[stem])
                self.assertEqual(topic['title'], r['title'])
                self.assertEqual(topic['editions'][r['index']], now)
                self.assertNotIn('diagnostic_questions', now)
                expected = dict(old, location=now['location'], reference=now['reference'])
                if r['scope'] == 'conflict':
                    earlier, corrected, printed = CORRECTIONS[r['topic']]
                    self.assertIn(earlier, old['location'])
                    self.assertEqual((r['chapter'], r['printed']), (corrected, printed))
                    if stem == 'physics':
                        self.assertEqual(old['unit'], earlier)
                        expected['unit'] = corrected
                self.assertEqual(now, expected)
                key = now['name'], now['volume']
                counts[key] += 1
                _, grade, offset = BOOKS[key]
                self.assertEqual(now.get('grade', topic['grade']), grade)
                self.assertGreater(r['printed'], 0)
                self.assertEqual(r['pdf'], r['printed'] + offset)
                self.assertIn(r['chapter'], now['location'])
                self.assertTrue(r['note'] and r['note'] in now['location'])
                self.assertEqual('课堂背景。' in now['location'], r['scope'] == 'context')
                self.assertEqual('已校正课次。' in now['location'], r['scope'] == 'conflict')
        self.assertEqual(counts, {key: spec[0] for key, spec in BOOKS.items()})

    def test_school_books_and_standard_have_distinct_locators(self):
        files = {s['url']: s['file'] for s in self.sources}
        self.assertEqual(len(files), 177)
        self.assertEqual(len(set(files.values())), 177)
        self.assertEqual(digest((s['url'], s['sha256']) for s in self.sources),
                         '4fcf43e5fb60ba71d98f44f39512e81f84380051c860e1687c724f1ee98b0972')
        self.assertEqual(len({r['current']['reference'] for r in self.rows}), 198)
        used = set()
        clauses = set()
        for r in self.rows:
            now, old = r['current'], r['previous']
            url, _, anchor = now['reference'].partition('#')
            used.add(url)
            printed, leaf = r['printed'], r['pdf']
            if now['name'] == MODERN:
                uid = old['reference'].split('contentId=')[1].split('&')[0]
                self.assertIn(f'/assets/{uid}.t/', url)
                self.assertTrue(url.endswith(f'/image/{leaf}.jpg'))
                self.assertFalse(anchor)
                label = f'国家平台第{leaf}图'
            else:
                self.assertTrue(files[url].endswith('.pdf'))
                self.assertEqual(anchor, f'page={leaf}')
                label = f'PDF第{leaf}页'
            prefix = ''
            if now['name'] == RULE:
                prefix = '课标'
                code = now['unit'].split()[0]
                self.assertEqual(old['location'], f'第{printed}页 · {code}')
                self.assertEqual(r['chapter'], code + ' · ' + now['chapter'].split(' ', 1)[1])
                self.assertTrue(url.startswith('https://www.scmlzx.cn/'))
                clauses.add(code)
            self.assertTrue(now['location'].startswith(f'{prefix}印刷第{printed}页（{label}）'))
        self.assertEqual(len(clauses), 49)
        self.assertLessEqual(used, set(files))
        # The 16 additional images identify the books and their contents.
        self.assertEqual(len(set(files) - used), 16)
        for url in set(files) - used:
            self.assertRegex(url, r'/image/[1-7]\.jpg$')

    @unittest.skipUnless(CACHE, 'Set R784_EVIDENCE to verify the original books, images and standard.')
    def test_local_originals(self):
        import pypdfium2 as pdf
        from PIL import Image

        pages = defaultdict(list)
        for r in self.rows:
            pages[r['current']['reference'].split('#')[0]].append(r)
        for source in self.sources:
            url, name = source['url'], source['file']
            with self.subTest(file=name):
                path = Path(CACHE) / name
                h = sha256()
                with path.open('rb') as f:
                    for chunk in iter(lambda: f.read(1 << 20), b''):
                        h.update(chunk)
                self.assertEqual(h.hexdigest(), source['sha256'])
                if name.endswith('.jpg'):
                    with Image.open(path) as img:
                        self.assertEqual(img.format, 'JPEG')
                        self.assertGreater(img.height, img.width)
                        img.load()
                    for r in pages[url]:
                        self.assertEqual(int(Path(url).stem), r['pdf'])
                    continue
                with pdf.PdfDocument(path) as doc:
                    for r in pages[url]:
                        self.assertTrue(1 <= r['pdf'] <= len(doc))
                        page = doc[r['pdf'] - 1]
                        text = page.get_textpage().get_text_bounded().strip()
                        folio = r['printed']
                        if r['stem'] == 'science':
                            self.assertRegex(text, rf'(?<!\d){folio}\s*仅供个人学习使用')
                        elif r['current']['name'] == RULE:
                            self.assertRegex(text.splitlines()[0], rf'\b{folio}\b')
                            code = r['current']['unit'].split()[0]
                            self.assertRegex(text, rf'(?m)^{re.escape(code)}\s+')
                        elif r['current']['volume'] == '八年级下册':
                            self.assertIn(folio, (63, 65, 72, 78))
                            self.assertTrue(list(page.get_objects(filter=[pdf.raw.FPDF_PAGEOBJ_IMAGE])))
                        else:
                            self.assertRegex(text.splitlines()[0], rf'\b{folio}\b')


if __name__ == '__main__':
    unittest.main()
