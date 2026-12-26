"""Check the offline page picker against live placements, questions and graph edges."""
from collections import Counter, defaultdict
import csv
import io
import json
import shutil
import subprocess
import unittest
from zipfile import ZipFile

from export_grade_practice import curriculum_entries, standard_rows
from grade_nine_routes import CONTENT, read
from grade_stage import edition_note, english_use, reference_level
from archive_placements import before_r730, before_r735
from page_reference import has_page, page_numbers


HERE = CONTENT.parent / 'handoff/R727'
PACK = HERE / 'Knowhow-R727-pages.zip'
TEMPLATE = (HERE / 'pages.html.in').read_text(encoding='utf-8')
COUNTS = {'数学': 7467, '英语': 53711}
BOOKS = ('人教版（2011课标）', '人教版（旧版）')
R728_SLOTS = {
    'E9-6017': 7, 'E9-6034': 8, 'E9-6570': 7, 'E9-8263': 4, 'E9-9090': 9,
    'E9-9104': 23, 'E9-9105': 24, 'E9-9110': 29, 'E9-9138': 62,
    'E9-10174': 10, 'E9-10197': 3, 'E9-10341': 2, 'E9-10370': 1, 'E9-10380': 1,
}


def placement(grade, key, book, questions, band):
    return (grade, key, band, book.get('name', book.get('edition')), book['volume'],
            book['unit'], book['chapter'], book['location'], book['reference'], frozenset(questions))


class PageIndex(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.expected, cls.excluded = Counter(), Counter()
        cls.topics, cls.bank, cls.edges = {}, {}, defaultdict(set)
        cls.ordinary = defaultdict(set)
        cls.aliases = [(r['target'], r['current']) for r in read(HERE.parent / 'R726/math.json')
                       if r['current']['name'] == BOOKS[0]]
        cls.variants = {}
        # R728 corrected two descriptive fields on 14 English pages. Some
        # entries share a URL, so identify each by topic and edition index.
        changes = read(HERE.parent / 'R728/changes.json')
        if {code: r['index'] for code, r in changes.items()} != R728_SLOTS:
            raise AssertionError('Unexpected R728 correction list or edition indices')
        pending = {(r['topic'], r['index']): code for code, r in changes.items()}
        # Verify the live image links before reconstructing the R727 index,
        # which excluded these reader/collection URLs from its fixed pages.
        promoted = {(r['topic'], r['index']): r for r in read(HERE.parent / 'R729/changes.json')}
        if len(promoted) != 62:
            raise AssertionError('Unexpected number of R729 images')
        cls.restored = {}
        for path in [CONTENT / 'curriculum.json', *sorted((CONTENT / 'subjects').glob('*.json'))]:
            data = read(path)
            for edge in data['links']:
                if edge['reason'].strip():
                    a, b = edge['prerequisite'], edge['unlocks']
                    cls.edges[a].add(b)
                    cls.edges[b].add(a)
            for q in data['questions']:
                if not q.get('preview'):
                    cls.bank[q['id']] = dict(topic=q['topic'], transfer=bool(q.get('transfer')))
                    if not q.get('textbook_only'):
                        cls.ordinary[q['topic']].add(bool(q.get('transfer')))
            for topic in data['topics']:
                key, main, subject = topic['id'], topic['grade'], topic['subject']
                cls.topics[key] = subject, topic['title'], main
                if subject not in COUNTS:
                    continue
                if any(k == key for k, _ in cls.aliases):
                    cls.variants[key] = topic['editions']
                for index, book in enumerate(before_r735(key, topic['editions'])):
                    book = before_r730(key, index, book)
                    if updated := promoted.pop((key, index), None):
                        if (not has_page(book) or subject != '英语'
                                or any(book[k] != v for k, v in updated['after'].items())):
                            raise AssertionError((key, index))
                        book = dict(book, **updated['before'])
                        if has_page(book):
                            raise AssertionError('Already a fixed page in R727')
                    if code := pending.pop((key, index), None):
                        change = changes[code]
                        before, after = change['before'], change['after']
                        if (subject != '英语' or book.get('grade') != 9 or book['volume'] != '九年级上册'
                                or set(before) != {'chapter', 'location'} or before.keys() != after.keys()
                                or any(book[field] != after[field] or before[field] == after[field] for field in before)
                                or book['reference'] != change['reference']
                                or change['evidence'][0]['reference'] != book['reference']):
                            raise AssertionError(f'R728 catalog correction does not match {code}: {key}[{index}]')
                        book = dict(book, **before)
                        cls.restored[code] = placement(9, key, book, book['diagnostic_questions'],
                                                       book.get('band', '初中'))
                    grade = book.get('grade', main)
                    lo, hi = book.get('grade_range', (grade, grade))
                    for year in range(max(1, lo), min(9, hi) + 1):
                        if main > 9:
                            cls.excluded['高中拓展'] += 1
                        elif not book.get('diagnostic_questions'):
                            cls.excluded['未单列题号'] += 1
                        elif not has_page(book):
                            cls.excluded['无固定页定位'] += 1
                        else:
                            band = book.get('band', '小学' if year <= 6 else '初中')
                            cls.expected[placement(year, key, book, book['diagnostic_questions'], band)] += 1
        if cls.restored.keys() != changes.keys():
            raise AssertionError(f'Missing or duplicate R728 placements: {changes.keys() - cls.restored.keys()}')
        if promoted:
            raise AssertionError(promoted.keys())
        cls.direct = standard_rows(cls.bank, cls.topics)
        cls.outcomes = curriculum_entries()

    def check_questions(self, subject, grade, row):
        code = row['id']
        ids = row['basic'] + row['transfer']
        self.assertTrue(row['basic'] and row['transfer'], code)
        self.assertEqual(len(ids), len(set(ids)), code)
        for mode, group in enumerate(('basic', 'transfer')):
            for qid in row[group]:
                q = self.bank[qid]
                self.assertEqual((q['topic'], q['transfer']), (row['topic'], bool(mode)), (code, qid))
        common = set.intersection(*(self.direct[qid] for qid in ids))
        self.assertTrue(row['note'].strip(), code)
        if '五四' in row['edition']:
            self.assertIn(edition_note(subject, grade, row['edition']), row['note'], code)
        if not common:
            self.assertEqual((row['status'], row['section'], row['standardUrl']), ('分开查阅', '', ''), code)
            return
        self.assertEqual(row['status'], '同条登记', code)
        section = row['section']
        self.assertIn(section, {name for _, name in common}, code)
        self.assertEqual(row['standardUrl'], self.outcomes[subject, section][2], code)
        if subject == '英语':
            try:
                label, _ = english_use(grade, section)
            except ValueError:
                label = '跨级查阅'
        else:
            label = '同学段' if section.startswith(reference_level(subject, grade)) else '跨学段查阅'
        self.assertTrue(row['note'].startswith(label), code)

    def check_routes(self, subject, grade, row):
        self.assertNotEqual(row['same'][0], row['cross'][0], row['id'])
        cross = [row['via'], row['cross']] if row['via'] else [row['cross']]
        for path in ([row['same']], cross):
            self.assertEqual(len(path), len({step[0] for step in path}), row['id'])
            start = row['topic']
            for key, title, main in path:
                self.assertIn(key, self.edges[start], (row['id'], start, key))
                other, name, year = self.topics[key]
                self.assertEqual((title, main), (name, year), key)
                self.assertEqual(other != subject, key == row['cross'][0], row['id'])
                self.assertTrue(key != row['topic'] and 1 <= main <= grade, (row['id'], key))
                self.assertEqual(self.ordinary[key], {True, False}, key)
                start = key

    def test_every_exported_record(self):
        state = read(HERE / 'pages-state.json')
        self.assertEqual(self.excluded, {'高中拓展': 34, '未单列题号': 2124, '无固定页定位': 195})
        self.assertEqual(self.excluded, state['excluded'])
        headings = {}
        with ZipFile(HERE.parent / 'R726/Knowhow-R726-index.zip') as previous:
            for name in ('math.csv', 'english-1-6.csv', 'english-7-9.csv'):
                with io.TextIOWrapper(previous.open(name), encoding='utf-8-sig', newline='') as source:
                    for r in csv.reader(source):
                        if r[14] in ('同页同栏', '同页参照'):
                            self.assertNotIn(r[13], headings)
                            headings[r[13]] = r
        self.assertEqual(len(headings), 1218)
        self.assertEqual(state['headings'], len(headings))
        remaining = self.expected.copy()
        counts, statuses, paths = Counter(), Counter(), Counter()
        keys, questions = set(), set()
        prefix, suffix = TEMPLATE.split('<!--data-->')
        with ZipFile(PACK) as z:
            for subject, name, letter in [('数学', 'math', 'M'), ('英语', 'english', 'E')]:
                for grade in range(1, 10):
                    html = z.read(f'{name}-{grade}.html').decode()
                    self.assertTrue(html.startswith(prefix) and html.endswith(suffix), (name, grade))
                    raw = html[len(prefix):-len(suffix)]
                    self.assertNotIn('<', raw)
                    data = json.loads(raw)
                    self.assertEqual((data['subject'], data['grade']), (subject, grade))
                    self.assertEqual(len(data['rows']), state['totals'][subject][grade-1])
                    counts[subject] += len(data['rows'])
                    for n, row in enumerate(data['rows'], 1):
                        code, key = row['id'], row['topic']
                        self.assertEqual(code, f'{letter}{grade}-{n:04d}')
                        self.assertEqual(self.topics[key], (subject, row['title'], row['main']), code)
                        self.assertTrue(has_page(row) and row['reference'].startswith('https://'), code)
                        self.assertEqual(row['printed'], page_numbers(row)[0], code)
                        ids = row['basic'] + row['transfer']
                        record = placement(grade, key, row, ids, row['band'])
                        if code in self.restored:
                            self.assertEqual(record, self.restored[code], code)
                        self.assertGreater(remaining[record], 0, (code, record))
                        remaining[record] -= 1
                        for group, unit, chapter in row.get('headings', []):
                            src = headings.pop(group)
                            self.assertEqual(src[:6], [subject, str(grade), row['edition'], row['volume'],
                                                       unit, chapter], group)
                            self.assertEqual(src[10], key, group)
                            self.assertEqual(src[15:20], [row['unit'], row['chapter'], row['reference'],
                                                         '、'.join(row['basic']), '、'.join(row['transfer'])], group)
                            if group == 'P0256':
                                self.assertEqual((chapter, row['printed']), ('B Read and write', '8'))
                        self.check_questions(subject, grade, row)
                        self.check_routes(subject, grade, row)
                        keys.add(key)
                        questions.update(ids)
                        statuses[row['status']] += 1
                        paths['经同科' if row['via'] else '直接跨科'] += 1
        self.assertFalse(headings)
        self.assertFalse(+remaining, remaining.most_common(3))
        self.assertEqual(counts, COUNTS)
        self.assertEqual((len(keys), len(questions)), (state['topics'], state['questions']))
        self.assertEqual((statuses, paths), (state['standards'], state['paths']))

    def test_three_legacy_aliases(self):
        self.assertEqual(len(self.aliases), 3)
        with ZipFile(PACK) as z:
            for key, page in self.aliases:
                grade = page['grade']
                rows = json.loads(z.read(f'math-{grade}.html').split(
                    b'<script id="data" type="application/json">')[1].split(b'</script>')[0])['rows']
                for name in BOOKS:
                    self.assertEqual(self.variants[key].count(dict(page, name=name)), 1, key)
                pair = [r for r in rows if r['topic'] == key and r['edition'] in BOOKS
                        and r['chapter'] == page['chapter'] and r['reference'] == page['reference']]
                self.assertCountEqual([r['edition'] for r in pair], BOOKS, key)
                a, b = pair
                self.assertEqual(dict(a, id=b['id'], edition=b['edition']), b, key)


class PageInteraction(unittest.TestCase):
    def test_packaged_lookup(self):
        """Exercise an exported file locally when jsdom is already available."""
        node = shutil.which('node')
        if not node or subprocess.run([node, '-e', "try{require('jsdom')}catch{process.exit(1)}"]).returncode:
            self.skipTest('Optional browser test requires Node and an existing jsdom installation')
        with ZipFile(PACK) as z:
            html = z.read('math-4.html')
        # Execute only the checked-in script, even when this test runs on its own.
        before, after = TEMPLATE.encode().split(b'<!--data-->')
        self.assertTrue(html.startswith(before) and html.endswith(after))
        self.assertNotIn(b'<', html[len(before):-len(after)])
        script = r"""
const assert = require('node:assert/strict');
const {JSDOM} = require('jsdom');
const {window: w} = new JSDOM(require('fs').readFileSync(0,'utf8'),
  {url:'file:///lookup/math-4.html',runScripts:'dangerously'});
const get = id => w.document.getElementById(id);
const {rows} = JSON.parse(get('data').textContent);
const cards = () => [...get('results').querySelectorAll('article')];
const set = (id,value) => {
  get(id).value = value;
  get(id).dispatchEvent(new w.Event(id === 'query' ? 'input' : 'change'));
};
assert.equal(cards().length,10);
get('next').click();
assert(cards()[0].textContent.includes(rows[10].id));
get('back').click();
const row = rows.find(r => r.edition==='人教版（旧版）' && r.printed==='88' && r.chapter==='平均数');
set('edition',row.edition);
set('volume',row.volume);
set('query','第８８页 ' + row.chapter + ' ' + row.transfer[0]);
assert.equal(cards().length,1);
const card = cards()[0];
assert(card.textContent.includes(row.id));
const links = [...card.querySelectorAll('a')].map(a => a.href);
for (const href of [row.reference,row.standardUrl,'http://127.0.0.1:8799/#topic='+row.topic])
  assert(links.includes(href),href);
get('clear').click();
set('query','M1566 度量衡的故事 第9页');
assert.equal(cards().length,1);
assert(cards()[0].textContent.includes('同页原栏目 · M1566'));
set('query','<img src="missing">');
assert(!get('empty').hidden && !cards().length);
get('clear').click();
assert.equal(cards().length,10);
let printed = false;
w.print = () => {
  printed = true;
  assert.equal(w.document.querySelectorAll('body.single article.chosen').length,1);
  assert(cards()[1].classList.contains('chosen'));
  w.dispatchEvent(new w.Event('afterprint'));
};
cards()[1].querySelector('button').click();
assert(printed && !w.document.querySelector('.single,.chosen'));
w.close();
"""
        subprocess.run([node, '-e', script], input=html, check=True, timeout=60)


if __name__ == '__main__':
    unittest.main()
