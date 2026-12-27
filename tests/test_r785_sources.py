"""R785 — compare the 64 page links to the archived editions and their originals."""
from collections import Counter, defaultdict
from hashlib import sha256
import json
import os
from pathlib import Path
import re
import unittest
from urllib.parse import urlsplit


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R785'
CACHE = os.environ.get('R785_EVIDENCE')
SUBJECTS = {'biology': '生物', 'chemistry': '化学', 'geography': '地理', 'physics': '物理'}
JUNIOR = '人教版（2022课标）'
SENIOR = '人教版（2017课标）'


def digest(rows):
    raw = json.dumps(sorted(rows), ensure_ascii=False, sort_keys=True, separators=(',', ':'))
    return sha256(raw.encode()).hexdigest()


class SourcePages(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = json.loads((HERE / 'locations.json').read_bytes())
        cls.sources = json.loads((HERE / 'sources.json').read_bytes())

    def test_only_reference_and_location_changed(self):
        self.assertEqual(len(self.rows), 64)
        self.assertEqual(len({r['topic'] for r in self.rows}), 64)
        self.assertEqual(Counter(r['scope'] for r in self.rows), {'direct': 49, 'context': 15})
        # Complete unpaginated edition records from before R785, including their positions.
        self.assertEqual(digest((r['stem'], r['topic'], r['index'], r['previous']) for r in self.rows),
                         '0ce172fe137176e3fc1535f8aa0f5d2b5e3f9a75ff2db3f8e87af144b4481725')
        grades = Counter()
        for stem, subject in SUBJECTS.items():
            rows = [r for r in self.rows if r['stem'] == stem]
            wanted = {r['topic'] for r in rows}
            subject_file = ROOT / f'content/subjects/{stem}.json'
            topics = {t['id']: t for t in json.loads(subject_file.read_bytes())['topics']
                      if t['id'] in wanted}
            for r in rows:
                with self.subTest(topic=r['topic']):
                    topic = topics[r['topic']]
                    old, now = r['previous'], r['current']
                    self.assertEqual(r['subject'], subject)
                    self.assertEqual(r['title'], topic['title'])
                    grades[stem, topic['grade'], now['grade']] += 1
                    self.assertEqual(topic['editions'][r['index']], now)
                    self.assertNotIn('diagnostic_questions', now)
                    self.assertNotEqual(old['location'], now['location'])
                    self.assertNotEqual(old['reference'], now['reference'])
                    self.assertEqual(now, dict(old, reference=now['reference'], location=now['location']))
                    self.assertTrue(r['chapter'].strip() and r['note'].strip())
        # The reading grade is later than the topic grade for 16 placements.
        self.assertEqual(grades, {
            ('biology', 8, 11): 3, ('biology', 10, 10): 12, ('biology', 11, 11): 12,
            ('chemistry', 9, 9): 8, ('chemistry', 9, 11): 4, ('chemistry', 10, 10): 1,
            ('chemistry', 10, 11): 9, ('chemistry', 11, 11): 6, ('chemistry', 12, 12): 1,
            ('geography', 12, 12): 6, ('physics', 12, 12): 2,
        })

    def test_editions_and_page_links(self):
        files = {s['url']: s['file'] for s in self.sources}
        self.assertEqual(len(files), 31)
        self.assertEqual(len(files), len(self.sources))
        self.assertEqual(len(set(files.values())), len(files))
        self.assertEqual(digest((s['url'], s['sha256']) for s in self.sources),
                         '2c9f155c43158075654e91743cef2d4b806f8c0551d1d7868e1a2d51482466fc')
        # Different topics sometimes read the same page, with different classroom uses.
        self.assertEqual(len({r['current']['reference'] for r in self.rows}), 61)
        self.assertEqual(digest((r['topic'], r['index'], r['scope'], r['printed'], r['pdf'],
                                 r['current']['reference']) for r in self.rows),
                         '6b8da7fd2255f52af02497d9b48ee333ed31c7b362e0beea3d1ae875c8a85276')
        used, junior_ids = set(), {}
        school = defaultdict(list)
        for r in self.rows:
            with self.subTest(topic=r['topic']):
                old, now = r['previous'], r['current']
                url, _, anchor = now['reference'].partition('#')
                used.add(url)
                leaf, printed = r['pdf'], r['printed']
                self.assertGreater(printed, 0)
                self.assertGreater(leaf, 0)
                self.assertIn(url, files)
                self.assertTrue(url.startswith('https://'))
                if now['name'] in {JUNIOR, SENIOR}:
                    self.assertEqual(r['chapter'], old['unit'])
                    self.assertEqual(r['stem'], 'chemistry')
                    self.assertIn(old['reference'].split('/')[-2], url)
                    school[now['volume']].append((printed, leaf))
                else:
                    self.assertTrue(now['name'].startswith(('OpenStax', 'BCcampus')))
                if now['name'] == JUNIOR:
                    junior_ids[now['volume']] = old['reference'].split('/')[-2]
                    self.assertTrue(urlsplit(url).hostname.endswith('.ykt.cbern.com.cn'))
                    self.assertTrue(url.endswith(f'/image/{leaf}.jpg'))
                    self.assertFalse(anchor)
                    label = f'国家平台第{leaf}图'
                else:
                    self.assertTrue(files[url].endswith('.pdf'))
                    self.assertEqual(anchor, f'page={leaf}')
                    label = f'PDF第{leaf}页'
                scope = '课堂背景。' if r['scope'] == 'context' else ''
                self.assertEqual(now['location'],
                                 f"印刷第{printed}页（{label}） · {r['chapter']}。{scope}{r['note']}")
        self.assertEqual({k: sorted(v) for k, v in school.items()}, {
            '九年级上册': [(4, 11), (48, 55), (72, 79), (80, 87), (107, 114), (119, 126)],
            '九年级下册': [(77, 82), (82, 87)],
            '选择性必修1 化学反应原理': [
                (8, 13), (17, 22), (24, 29), (29, 34), (31, 36), (31, 36), (33, 38),
                (47, 52), (50, 55), (58, 63), (65, 70), (96, 101), (97, 102), (98, 103),
                (100, 105), (104, 109), (110, 115), (112, 117),
            ],
        })
        # Cover, imprint, contents and the three additional pages cited in the notes.
        extras = {(url.split('/assets/')[1].split('.t/')[0], int(Path(url).stem))
                  for url in files.keys() - used}
        self.assertEqual(extras, {(junior_ids['九年级上册'], n) for n in (1, 2, 3, 4, 5, 101, 153)}
                         | {(junior_ids['九年级下册'], n) for n in (1, 2, 3, 4, 121)})

    def test_extension_readings(self):
        rows = [r for r in self.rows if r['current']['name'].startswith(('OpenStax', 'BCcampus'))]
        self.assertEqual(Counter(r['current']['name'].split()[0] for r in rows),
                         {'OpenStax': 32, 'BCcampus': 6})
        self.assertEqual(len({r['current']['reference'].split('#')[0] for r in rows}), 10)
        # Two sections of the same abridged Chemistry 2e PDF have different offsets.
        reduced = [r for r in rows if 'Chemistry2e-OpenStax-reduced-size.pdf' in r['current']['reference']]
        self.assertEqual(sorted((r['printed'], r['pdf']) for r in reduced),
                         [(162, 172), (203, 213), (326, 286)])
        reading = next(r for r in rows if r['topic'] == 'biology.speciation-branching-and-isolation-evidence')
        self.assertTrue(reading['chapter'].startswith('20.2'))
        self.assertEqual((reading['printed'], reading['pdf'], reading['scope']), (819, 828, 'context'))
        self.assertIn('图20.8', reading['note'])

    @unittest.skipUnless(CACHE, 'Set R785_EVIDENCE to verify the original PDF and JPEG files.')
    def test_local_originals(self):
        import pypdfium2 as pdf
        from PIL import Image

        by_url = defaultdict(list)
        for r in self.rows:
            by_url[r['current']['reference'].split('#')[0]].append(r)
        for source in self.sources:
            url, name = source['url'], source['file']
            with self.subTest(file=name):
                path = Path(CACHE) / name
                h = sha256()
                with path.open('rb') as stream:
                    for chunk in iter(lambda: stream.read(1 << 20), b''):
                        h.update(chunk)
                self.assertEqual(h.hexdigest(), source['sha256'])
                if name.endswith('.jpg'):
                    with Image.open(path) as image:
                        self.assertEqual(image.format, 'JPEG')
                        self.assertGreater(image.height, image.width)
                        image.load()
                    for r in by_url[url]:
                        self.assertEqual(Path(url).stem, str(r['pdf']))
                    continue
                with pdf.PdfDocument(path) as doc:
                    for r in by_url[url]:
                        with self.subTest(topic=r['topic'], leaf=r['pdf']):
                            self.assertTrue(1 <= r['pdf'] <= len(doc))
                            page = doc[r['pdf'] - 1]
                            text = page.get_textpage()
                            height = page.get_height()
                            # Inspect the page margins. Some reduced editions skip blocks of leaves.
                            edge = text.get_text_bounded(top=59, bottom=0)
                            edge += '\n' + text.get_text_bounded(top=height, bottom=height - 59)
                            folio = r['printed']
                            self.assertRegex(edge, rf'(?m)(?:^\s*{folio}\b|\b{folio}\s*$)')
                            self.check_labels(r, text.get_text_bounded())
                            page.close()

    def check_labels(self, row, body):
        """A correct page link alone cannot catch a mistyped figure or table number."""
        labels = {'图': 'Figure', '表': 'Table', '例': 'Example', '式': 'Equation'}
        local = row['current']['name'] == SENIOR
        for tag, numbers in re.findall(r'([图表例式])(\d+[.-]\d+(?:\.\d+)?(?:[、和]\d+[.-]\d+)*)',
                                       row['note']):
            for number in re.split('[、和]', numbers):
                label = tag if local else labels[tag]
                self.assertRegex(body, rf'(?i){label}\s*{re.escape(number)}(?!\d)')


if __name__ == '__main__':
    unittest.main()
