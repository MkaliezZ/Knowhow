"""Replay V052 across NASA's six historical HTML screens and one current article."""
from collections import Counter
from hashlib import sha256
from html import unescape
import json
import os
from pathlib import Path
import re
import unittest

from r761_placements import before_r788

ROOT = Path(__file__).resolve().parents[1]
LOCAL = os.environ.get('R782_EVIDENCE')
HOST = 'https://web.archive.org/web/'
ORIGINAL = 'http://earthobservatory.nasa.gov/Features/FalseColor/'
SCREENS = (
    ('eo2014.html', '20140509204558', 159, 191, 1457, 1481),
    ('eo2.html', '20140606015842', 116, 175, 1485, 1519),
    ('eo3.html', '20140627042818', 116, 173, 1523, 1563),
    ('eo4.html', '20140606023108', 116, 135, 1567, 1585),
    ('eo5.html', '20140606024146', 116, 169, 1589, 1623),
    ('eo-archived6.html', '20140510234300', 116, 212, 1627, 1743),
)
IMAGES = (('nir.jpg', '20140822042045', 139, 1668), ('swir.jpg', '20140822032045', 153, 1682))


def load(name):
    return json.loads((ROOT / name).read_bytes())


def text(lines, bounds):
    first, last = bounds
    fragment = '\n'.join(lines[first-1:last])
    return ' '.join(unescape(re.sub('<[^>]*>', '', fragment)).split())


class ColorArticle(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.row = load('handoff/R782/color.json')
        cls.previous, = [x for x in load('handoff/R770/imagery.json') if x['id'] == 'V052']
        cls.sources = {x['file']: x for x in cls.row['sources']}

    def test_article_and_screen_numbers(self):
        r = self.row
        old, = [x for x in load('handoff/R781/remaining.json') if x['id'] == 'V052']
        for k in ('id', 'subject', 'topic', 'reference', 'edition', 'volume', 'kind', 'status'):
            self.assertEqual(r[k], old[k])
        for k in ('topic', 'grade', 'questions', 'reference', 'section', 'standard_pages'):
            self.assertEqual(r[k], self.previous[k])
        self.assertIsNone(r['printed'])
        self.assertIsNone(r['pdf'])
        self.assertIs(r['counts_as_original_page'], False)
        self.assertEqual(r['kind'], 'web')
        for k in ('title', 'reason', 'locator', 'tip'):
            self.assertRegex(r[k], '[一-龥]')
        self.assertNotRegex(json.dumps(r), r'@|/Users/|/home/|file:|target/R782')
        c = r['comparison']
        self.assertEqual((c['archive_date'], c['current_date']), ('2014-03-04', '2014-03-14'))
        for term in (c['archive_date'], c['current_date'], '网页分页', '同版印刷页', '课堂设例'):
            self.assertIn(term, r['reason'])
        self.assertEqual(len(r['sources']), 10)
        self.assertEqual(len(self.sources), 10)
        for file, entry in self.sources.items():
            self.assertEqual(Path(file).name, file)
            self.assertGreater(entry['bytes'], 0)
            self.assertRegex(entry['sha256'], '^[a-f0-9]{64}$')
            self.assertTrue(entry['locator'])
        for n, (file, stamp, a, b, x, y) in enumerate(SCREENS, 1):
            src = self.sources[file]
            url = ORIGINAL + f'page{n}.php' if n > 1 else ORIGINAL.replace('.gov/', '.gov:80/')
            self.assertEqual((src['screen'], src['url']), (n, HOST + stamp + 'id_/' + url))
            self.assertEqual((src['body']['archive_lines'], src['body']['current_lines']), ([a, b], [x, y]))
        self.assertEqual(r['primary'], self.sources['eo-archived6.html']['url'])
        self.assertEqual(self.sources['eo-archived6.html']['sha256'],
                         '0d1d96c87de4c9178ac136371b8e1b94cd8711ae498afc7173bc5611f1087c4f')
        self.assertEqual(self.sources['nasa.html']['url'] + '#hds-sidebar-nav-5', r['reference'])
        self.assertEqual(self.sources['eo-cdx-files.json']['url'],
                         'https://web.archive.org/cdx/search/cdx?url=earthobservatory.nasa.gov/Features/FalseColor/*'
                         '&output=json&filter=statuscode:200&collapse=urlkey&fl=original,mimetype')
        self.assertEqual((c['characters'], c['sha256']),
                         (23041, '4b0ba89d4d56745d573b4b582d74b30dcb2705a82f6f00c3b70afc019a520a6c'))
        self.assertEqual(c['algeria'], dict(archive_lines=[132, 162], current_lines=[1657, 1689], characters=2903,
                                           sha256='0662d963e0afeb038639874c1b3de4d5fde59865a1079b50ffd33f6e5301c9cb'))
        for n, (file, stamp, _, _) in enumerate(IMAGES, 1):
            img = self.sources[file]
            previous = self.previous['sources'][n]
            self.assertEqual(img['url'], HOST + stamp + 'id_/' + ORIGINAL + 'images/' + previous['file'])
            self.assertEqual((img['sha256'], img['current'], img['bands']),
                             (previous['sha256'], previous['url'], previous['bands']))
            self.assertEqual(img['bands'].index('近红外'), n-1)

    def test_original_questions_and_standard(self):
        r = self.row
        subject = load('content/subjects/geography.json')
        topic, = [t for t in subject['topics'] if t['id'] == r['topic']]
        book, = [e for e in before_r788(topic) if e.get('reference') == r['reference']]
        self.assertEqual(book['diagnostic_questions'], r['questions'])
        self.assertEqual((book['name'], book['volume'], book['reference']), (r['edition'], r['volume'], r['reference']))
        self.assertEqual((topic['grade'], book['grade'], r['grade']), (12, 12, 12))
        self.assertEqual(book['reader'], self.sources['nasa.html']['url'])
        self.assertEqual((r['standard'], r['section']), ('moe-senior-geography-2025', '高中选修8 · 地理信息技术应用 · 8.8'))
        rule, = [c for c in load('content/standards/geography.json')[r['standard']] if c['section'] == r['section']]
        self.assertEqual(rule['printed_pages'], r['standard_pages'])
        self.assertIn(r['topic'], rule['topics'])
        self.assertLessEqual(set(r['questions']), set(rule['questions']))
        by_id = {q['id']: q for q in subject['questions'] if q['topic'] == r['topic']}
        a, b = [by_id[k] for k in r['questions']]
        self.assertEqual((a['transfer'], b['transfer']), (False, True))
        self.assertRegex(a['options'][a['correct']], '近红外.*显示.*组合')
        self.assertIn('模拟', b['prompt'])
        red_a, nir_a, red_b, nir_b = map(float, re.findall(r'0\.\d+', b['prompt']))
        self.assertGreater(nir_a, red_a)
        self.assertLess(nir_b, red_b)
        self.assertRegex(b['options'][b['correct']], '甲.*核验')

    def cached(self, file):
        src = self.sources[file]
        raw = (Path(LOCAL) / 'journal' / file).read_bytes()
        self.assertEqual((len(raw), sha256(raw).hexdigest()), (src['bytes'], src['sha256']), file)
        return raw

    def check_text(self, value, record):
        self.assertEqual((len(value), sha256(value.encode()).hexdigest()), (record['characters'], record['sha256']))

    @unittest.skipUnless(LOCAL, 'Set R782_EVIDENCE to replay all six NASA screens.')
    def test_body_dates_and_navigation(self):
        r = self.row
        c = r['comparison']
        current = self.cached('nasa.html').decode().splitlines()
        self.assertIn('article:published_time', current[31])
        self.assertIn(c['current_date'], current[31])
        self.assertIn('id="hds-sidebar-nav-5"', current[1626])
        body = []
        for file, *_ in SCREENS:
            lines = self.cached(file).decode().splitlines()
            if file == 'eo2014.html':
                self.assertIn(r['volume'], lines[148])
                self.assertIn(c['archive_date'], lines[20])
                self.assertIn('March 4, 2014', lines[152])
                for name in ('Holli Riebeek', 'Robert Simmon'):
                    self.assertIn(name, ' '.join(lines[150:152]))
                    self.assertIn(name, current[1746])
                self.assertEqual(re.findall(r"href='page(\d)\.php'", lines[209]), list('23456'))
                self.assertIn('href="printall.php"', lines[213])
            record = self.sources[file]['body']
            archived = text(lines, record['archive_lines'])
            self.assertEqual(archived, text(current, record['current_lines']))
            self.check_text(archived, record)
            body.append(archived)
        self.check_text(' '.join(body), c)
        index = json.loads(self.cached('eo-cdx-files.json'))
        self.assertEqual(index[0], ['original', 'mimetype'])
        self.assertIn([ORIGINAL + 'printall.php', 'text/html'], index)
        self.assertEqual(Counter(mime for _, mime in index[1:]), {'text/html': 18, 'image/png': 3, 'image/jpeg': 18})

    @unittest.skipUnless(LOCAL, 'Set R782_EVIDENCE to replay both Algeria composite images and captions.')
    def test_algeria_composites(self):
        archived = self.cached('eo-archived6.html').decode().splitlines()
        current = self.cached('nasa.html').decode().splitlines()
        block = self.row['comparison']['algeria']
        example = text(archived, block['archive_lines'])
        self.assertEqual(example, text(current, block['current_lines']))
        self.check_text(example, block)
        self.assertIn('Algeria', example)
        self.assertIn('near infrared light as red', example)
        self.assertIn('vegetated areas are bright green', example)
        for file, _, old_line, new_line in IMAGES:
            img = self.sources[file]
            self.assertIn('src="images/' + img['url'].split('/')[-1] + '"', archived[old_line-1])
            self.assertIn('href="' + img['current'] + '"', current[new_line-1])
            raw = self.cached(file)
            self.assertTrue(raw.startswith(b'\xff\xd8\xff') and raw.endswith(b'\xff\xd9'))


if __name__ == '__main__':
    unittest.main()
