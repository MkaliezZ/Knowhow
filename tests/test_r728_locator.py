"""Exercise R728's locator against the original 18 R727 page lists."""
from collections import Counter
from importlib.util import module_from_spec, spec_from_file_location
import json
from pathlib import Path
import re
import unittest
from urllib.parse import parse_qs, urlsplit
from zipfile import ZipFile


HANDOFF = Path(__file__).resolve().parents[1] / 'handoff'
PACK = HANDOFF / 'R727/Knowhow-R727-pages.zip'
SPEC = spec_from_file_location('r728_locator', HANDOFF / 'R728/locator.py')
LOCATOR = module_from_spec(SPEC)
SPEC.loader.exec_module(LOCATOR)

GRADES = {
    'math': ('数学', [314, 526, 586, 1091, 784, 776, 1068, 1209, 1113]),
    'english': ('英语', [17, 65, 3904, 3500, 4013, 7091, 10377, 12892, 11852]),
}
# For each group, counts of platform image, PDF leaf, and standalone scan.
SOURCES = {
    '已有页码': (40651, 1974, 771),
    '印刷页': (10234, 4300, 0),
    '教材页': (1610, 1084, 0),
    '词表页': (421, 0, 0),
    '旧印次书影页': (0, 0, 6),
    '页序': (78, 6, 0),
    '附页': (6, 0, 0),
    '仅原件定位': (9, 28, 0),
}


class PageLocator(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.pages = {}
        cls.lists = {}
        with ZipFile(PACK) as archive:
            for book in GRADES:
                for grade in range(1, 10):
                    html = archive.read(f'{book}-{grade}.html')
                    block = html.split(b'<script id="data" type="application/json">')[1]
                    data = json.loads(block.split(b'</script>')[0])
                    rows = data['rows']
                    cls.lists[book, grade] = data['subject'], data['grade'], [r['id'] for r in rows]
                    for row in rows:
                        inputs = {k: row[k] for k in ('printed', 'location', 'reference')}
                        cls.pages[row['id']] = inputs, LOCATOR.locate(inputs.copy())

    def test_all_lists_and_original_ids(self):
        self.assertEqual(len(self.pages), 61178)
        for book, (subject, counts) in GRADES.items():
            for grade, total in enumerate(counts, 1):
                ids = [f'{book[0].upper()}{grade}-{i:04d}' for i in range(1, total + 1)]
                self.assertEqual(self.lists[book, grade], (subject, grade, ids))

    def test_distributed_pages_retain_original_groups_and_routes(self):
        batch = HANDOFF/'R728'
        changes = json.loads((batch/'changes.json').read_bytes())
        state = json.loads((batch/'state.json').read_bytes())
        counts, labels = Counter(), Counter()
        corrected = set()
        marker = b'<script id="data" type="application/json">'

        def data(z, name):
            return json.loads(z.read(name).split(marker)[1].split(b'</script>')[0])

        with ZipFile(PACK) as old, ZipFile(batch/'Knowhow-R728-handoff.zip') as new:
            guide = {r['id']: r for r in data(new, 'teacher/备课.html')['rows']}
            for stem, grade in self.lists:
                name = f'{stem}-{grade}.html'
                before, after = data(old, name), data(new, name)
                rows, updated = before.pop('rows'), after.pop('rows')
                self.assertEqual(before, after)
                for previous, row in zip(rows, updated, strict=True):
                    code = previous['id']
                    if code in changes:
                        edited = changes[code]
                        self.assertEqual({k: previous[k] for k in edited['before']}, edited['before'])
                        previous.update(edited['after'])
                        corrected.add(code)
                    had_number = bool(previous['printed'])
                    previous.update(LOCATOR.locate(previous))
                    if had_number:
                        labels['已有页码'] += 1
                    elif previous.get('printed'):
                        labels[previous.get('pageKind', '印刷页')] += 1
                    else:
                        labels['页序' if 'ordinal' in previous else '附页' if 'insert' in previous else '仅文件定位'] += 1
                    if previous['status'] == '分开查阅':
                        card = guide.pop(code)
                        for key in ('lesson', 'focus', 'section', 'standardUrl'):
                            previous[key] = card[key]
                        previous['status'] = '课堂观察' if grade <= 2 else '备课参考'
                        self.assertIn(card['hint'], row['note'], code)
                        self.assertIn(card['school'], row['note'], code)
                        previous['note'] = row['note']
                    self.assertEqual(row, previous, code)
                    counts[row['status']] += 1
            self.assertFalse(guide)
        self.assertEqual(corrected, changes.keys())
        self.assertEqual(counts, state['standards'])
        self.assertEqual(labels, state['page_labels'])

    def test_source_numbers_from_urls_and_captions(self):
        counts = Counter()
        for key, (row, result) in self.pages.items():
            url = urlsplit(row['reference'])
            text = row['location']
            got = {k: result[k] for k in ('image', 'pdf') if k in result}
            if url.hostname.endswith('.ykt.cbern.com.cn'):
                self.assertIn('/transcode/image/', url.path, key)
                self.assertEqual(got, {'image': Path(url.path).stem}, key)
                counts['image'] += 1
                if url.query:
                    self.assertEqual(url.query, 'original=1', key)
                    counts['original'] += 1
                if match := re.search(r'国家平台(?:第\s*(\d+)\s*图|图\s*(\d+))', text):
                    self.assertEqual(got['image'], match[1] or match[2], key)
                    counts['image stated'] += 1
            elif url.fragment:
                page, = parse_qs(url.fragment)['page']
                self.assertEqual(got, {'pdf': page}, key)
                counts['pdf'] += 1
                if match := re.search(r'(?:PDF\s*(?:文件)?|文件)第\s*(\d+)\s*页', text):
                    self.assertEqual(got['pdf'], match[1], key)
                    counts['pdf stated'] += 1
            else:
                self.assertIn(Path(url.path).suffix.lower(), ('.jpg', '.jpeg', '.webp'), key)
                self.assertEqual(got, {}, key)
                counts['scan'] += 1
        self.assertEqual(counts, {'image': 53009, 'original': 1122, 'image stated': 8000,
                                  'pdf': 7392, 'pdf stated': 2135, 'scan': 777})

    def test_first_book_page_and_distinct_numbering_systems(self):
        groups, forms = Counter(), Counter()
        for key, (row, result) in self.pages.items():
            text = row['location']
            source = 'image' if 'image' in result else 'pdf' if 'pdf' in result else 'scan'
            extra = {k: v for k, v in result.items() if k not in ('image', 'pdf')}
            # Unnumbered leaves may refer to a later printed page as evidence.
            # The first number in their own label is an ordinal or insert number.
            if text.startswith(('章首页序', '人物页序', '单元扉页序', '附录扉页序',
                                '学习印记（教学页序', '总览第', '目录第', '书中第')) or '无页脚章首页' in text:
                kind = '页序'
                expected = {'ordinal': re.search(r'\d+', text)[0]}
            elif text.startswith(('教材附页', '附页')):
                kind = '附页'
                expected = {'insert': re.search(r'\d+', text)[0]}
            elif text.startswith('PDF文件第') or re.search('未见印刷页码|未标印刷页码|无印刷页码', text):
                kind = '仅原件定位'
                expected = {}
            else:
                # Read the first page expression without consulting the locator's
                # patterns. Subsequent index pages and related examples are separate.
                match = re.search(r'第\s*([\d、–—]+)\s*页', text)
                self.assertIsNotNone(match, key)
                page = match[1].replace('—', '–')
                if row['printed']:
                    kind = '已有页码'
                    expected = {}
                    self.assertEqual(row['printed'], page, key)
                elif '印刷第' in text:
                    kind = '印刷页'
                    expected = {'printed': page}
                else:
                    if text.startswith(('第', '北师大版')):
                        kind = '教材页'
                    elif text.startswith('旧印次公开书影'):
                        kind = '旧印次书影页'
                    else:
                        self.assertTrue(text.startswith(('Unit ', '人名', '地名和地点',
                                                         '其他词项', '不规则动词表')), key)
                        kind = '词表页'
                    expected = {'printed': page, 'pageKind': kind}
                forms['discrete' if '、' in page else 'range' if '–' in page else 'single'] += 1
            if kind in ('页序', '附页', '仅原件定位'):
                self.assertEqual(row['printed'], '', key)
            self.assertEqual(extra, expected, key)
            groups[kind, source] += 1
        self.assertEqual(forms, {'single': 60456, 'range': 586, 'discrete': 9})
        self.assertEqual(groups, {(kind, src): n for kind, counts in SOURCES.items()
                                  for src, n in zip(('image', 'pdf', 'scan'), counts) if n})

    def test_index_pages_do_not_replace_word_locations(self):
        indexed = Counter()
        for key, (row, result) in self.pages.items():
            match = re.search(r'A–Z\s*索引第\s*(\d+)\s*页', row['location'])
            if match:
                self.assertNotIn(match[1], result['printed'].split('、'), key)
                indexed[result.get('pageKind', '印刷页')] += 1
        self.assertEqual(indexed, {'印刷页': 298, '词表页': 258})
        self.assertEqual(self.pages['E7-3930'][1],
                         {'printed': '133、138', 'pageKind': '词表页', 'image': '138'})

    def test_anchor_pages_and_exceptions(self):
        cases = {
            'E3-1484': {'image': '8'},  # Unnumbered opening.
            'E3-3628': {'ordinal': '1', 'image': '6'},  # Before printed page 2.
            'M8-1111': {'ordinal': '152', 'image': '158'},  # Before printed page 153.
            'M3-0285': {'insert': '1', 'image': '110'},
            'E8-11609': {'ordinal': '91', 'pdf': '100'},
            'M2-0085': {'pdf': '62'},  # No legible printed number.
            'M5-0535': {'printed': '99', 'pageKind': '教材页', 'pdf': '103'},
            'E7-5838': {'printed': '32', 'pageKind': '旧印次书影页'},
            'E5-0004': {'printed': '26–27', 'image': '29'},
            'E9-10284': {'printed': '188、189、190、193、194', 'pdf': '191'},
            'E9-4055': {'printed': '138、141', 'pageKind': '教材页', 'image': '144'},
            'E7-5635': {'image': '25'},  # Keep registered 18; 19 is supplementary.
        }
        for key, expected in cases.items():
            self.assertEqual(self.pages[key][1], expected, key)
        self.assertEqual(self.pages['E7-5635'][0]['printed'], '18')

    def test_reject_invalid_ranges(self):
        for expression in ('12–8', '2—4、18–16', '8–9–10'):
            with self.assertRaises(ValueError, msg=expression):
                LOCATOR.locate({'printed': '', 'reference': '', 'location': f'印刷第{expression}页'})


if __name__ == '__main__':
    unittest.main()
