"""Check FSC illustrations against their journal figures without repaginating the lessons."""
from contextlib import closing
from hashlib import sha256
import json
import os
from pathlib import Path
import re
from statistics import correlation
import unittest

ROOT = Path(__file__).resolve().parents[1]
EVIDENCE = os.getenv('R793_EVIDENCE')


def read(path):
    return json.loads((ROOT / path).read_bytes())


def indexed(rows):
    return {r['id']: r for r in rows}


FIELD = read('handoff/R793/field.json')
WEB = FIELD['web']
FIGS = indexed(FIELD['figures'])
OLD = indexed(read('handoff/R759/field.json')['checks'])
# Journal filename, date, volume, article pagination, printed folio, PDF leaf,
# figure, neighbouring references (printed, leaf), lesson fragment and WordPress image.
CHECKS = {
    'juniper': ('vol4.5_121', 1978, 4, '671–692', 672, 2, '1', [(671, 1)], 'cross', 126060),
    'doniford': ('vol4.2_100', 1975, 4, '117–129', 121, 7, '3', [(126, 12), (128, 14)], 'cross', 122344),
    'rhinog': ('vol3.2_67', 1970, 3, '193–218', None, 15, '3a', [(205, 14)], 'sketch', 122534),
    'mosedale': ('vol10.2_271', 2002, 10, '177–206', 179, 3, '1', [], 'mapping', 122347),
}


class Field(unittest.TestCase):
    def test_original_anchors_and_pairs(self):
        self.assertEqual([r['id'] for r in FIELD['checks']], ['V059', 'V060'])
        self.assertEqual(WEB['post'], 'post-124464')
        self.assertEqual(WEB['captured_url'], 'https://web.archive.org/web/20251008025504/' + WEB['url'])
        pending = indexed(read('handoff/R792/remaining.json'))
        anchors = indexed(read('handoff/R788/anchors.json'))
        library = read('content/subjects/geography.json')
        subjects = indexed(library['topics'])
        bank = indexed(library['questions'])
        clauses = read('content/standards/geography.json')['moe-senior-geography-2025']
        for row in FIELD['checks']:
            code = row['id']
            with self.subTest(group=code):
                old = OLD[code]['original']
                for key in ('topic', 'subject', 'grade', 'title', 'index', 'reference', 'reader', 'questions'):
                    self.assertEqual(row[key], anchors[code][key])
                self.assertEqual(row['reference'], pending[code]['reference'])
                self.assertEqual(row['reference'], WEB['url'] + '#' + row['anchor'])
                self.assertEqual(row['reader'], WEB['captured_url'] + '#' + row['anchor'])
                self.assertEqual(row['section_sha256'], old['section_sha256'])
                self.assertEqual(row['questions'], old['questions'])
                self.assertEqual((row['printed'], row['pdf']), (None, None))
                self.assertIs(row['counts_as_original_page'], False)
                topic = subjects[row['topic']]
                src = topic['editions'][row['index']]
                self.assertEqual((topic['grade'], src['grade']), (12, 12))
                self.assertEqual(src['reference'], row['reference'])
                self.assertEqual(src['reader'], row['reader'])
                self.assertEqual(src['diagnostic_questions'], row['questions'])
                rule, = [r for r in clauses if r['section'] == row['section']]
                self.assertIn(topic['id'], rule['topics'])
                for qid, transfer in zip(row['questions'], [False, True], strict=True):
                    self.assertIn(qid, rule['questions'])
                    self.assertEqual((bank[qid]['topic'], bank[qid]['transfer']), (row['topic'], transfer))
                self.assertEqual(row['figures'], ['juniper', 'doniford'] if code == 'V059' else ['rhinog'])
                for name in row['figures']:
                    self.assertEqual(FIGS[name]['anchor'], row['anchor'])
                    self.assertEqual(FIGS[name]['relation'], 'embedded')

    def test_article_pages_and_limits(self):
        self.assertEqual([r['id'] for r in FIELD['figures']], list(CHECKS))
        self.assertEqual(FIGS['mosedale']['relation'], 'adjacent')
        for key, expected in CHECKS.items():
            row = FIGS[key]
            img, paper = row['image'], row['paper']
            self.assertEqual(paper['journal'], 'Field Studies')
            self.assertEqual(paper['url'], 'https://cdn.fieldstudiescouncil.net/fsj/' + expected[0] + '.pdf')
            self.assertEqual(paper['reference'], paper['url'] + '#page=' + str(paper['pdf']))
            self.assertEqual(tuple(paper[k] for k in ('year','volume','pages','printed','pdf','figure')), expected[1:7])
            self.assertEqual([(r['printed'], r['pdf']) for r in row['context']], expected[7])
            self.assertEqual((row['anchor'], img['attachment']), expected[8:])
            self.assertTrue(img['url'].startswith('https://www.field-studies-council.org/wp-content/uploads/2021/08/'))
            self.assertTrue(img['url'].endswith(f"-{img['width']}x{img['height']}.jpg"))
            self.assertEqual(row['compare']['clockwise'], 90 if key == 'mosedale' else 0)
        terms = {
            'juniper': ('30米', '10米', '估测', '干谷'),
            'doniford': ('1米', '冰水沉积', '冰缘过程', '不能仅凭图'),
            'rhinog': ('SH 643286', '海拔450米', '西南向坡面', '观察方向', '无可见印刷页码'),
            'mosedale': ('500米', '1–20', '21和22', '相邻小节'),
        }
        for key, words in terms.items():
            for word in words:
                self.assertIn(word, FIGS[key]['locator'] + FIGS[key]['boundary'])
        assets = [WEB] + [f[k] for f in FIGS.values() for k in ('image', 'paper')]
        self.assertEqual(len({e['sha256'] for e in assets}), 9)
        for obj in assets:
            self.assertRegex(obj['file'], r'^field/[A-Za-z0-9_-]+\.(?:pdf|jpg|html)$')
            self.assertRegex(obj['sha256'], r'^[a-f0-9]{64}$')

    @unittest.skipUnless(EVIDENCE, 'Set R793_EVIDENCE to check the archived lesson, four images and four PDFs')
    def test_saved_attachments(self):
        def checked(item):
            raw = (Path(EVIDENCE) / item['file']).read_bytes()
            self.assertEqual(len(raw), item['bytes'])
            self.assertEqual(sha256(raw).hexdigest(), item['sha256'])
            return raw

        html = checked(WEB)
        self.assertIn(b'id="post-124464"', html)
        fragments = {}
        for row in FIELD['checks']:
            old = OLD[row['id']]['original']
            start = html.index(old['start_inclusive'].encode())
            end = html.index(old['end_exclusive'].encode(), start)
            body = html[start:end]
            self.assertEqual(sha256(body).hexdigest(), row['section_sha256'])
            fragments[row['anchor']] = body
        fragments['mapping'] = html[html.index(b'id="mapping"'):html.index(b'id="sediment"')]
        self.assertIn(b'fluvioglacial deposits in west Somerset', fragments['cross'])
        self.assertIn(b'numbers 1-20', fragments['mapping'])
        for row in FIGS.values():
            image = row['image']
            with self.subTest(asset=row['id']):
                self.assertTrue(checked(image).startswith(b'\xff\xd8\xff'))
                self.assertTrue(checked(row['paper']).startswith(b'%PDF-'))
                src = b'src="https://web.archive.org/web/20251008025504im_/' + image['url'].encode() + b'"'
                tag, = [tag for tag in re.findall(rb'<img\b[^>]+>', fragments[row['anchor']]) if src in tag]
                self.assertIn(f'wp-image-{image["attachment"]}"'.encode(), tag)

    @unittest.skipUnless(EVIDENCE, 'Set R793_EVIDENCE to compare the drawings with journal scans')
    def test_visual_correspondence(self):
        try:
            from PIL import Image
            import pypdfium2
        except ImportError:
            self.skipTest('Install Pillow and pypdfium2 for image comparison')
        root = Path(EVIDENCE)
        for key, row in FIGS.items():
            paper, compare = row['paper'], row['compare']
            with self.subTest(asset=key), closing(pypdfium2.PdfDocument(root / paper['file'])) as doc:
                with closing(doc[paper['pdf'] - 1]) as page:
                    page_image = page.render(scale=compare['scale']).to_pil().convert('L')
                area = page_image.rotate(-compare['clockwise'], expand=True).crop(compare['box'])
                with Image.open(root / row['image']['file']) as source:
                    self.assertEqual(source.size, (row['image']['width'], row['image']['height']))
                    size = (100, round(100 * source.height / source.width))
                    # Area averaging at low resolution tolerates scan noise and JPEG compression.
                    a, b = [image.resize(size, Image.Resampling.BOX).tobytes()
                            for image in (area, source.convert('L'))]
                self.assertGreater(correlation(a, b), 0.74 if key == 'juniper' else 0.90)


if __name__ == '__main__':
    unittest.main()
