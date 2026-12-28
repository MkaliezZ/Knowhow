"""Keep textbook pages, question-specific standards and earlier references distinct."""
from collections import Counter
import csv
import io
import json
from pathlib import Path
import re
import runpy
import unittest
from urllib.parse import urlparse
from zipfile import ZipFile

from r761_placements import additions

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R747'
BUILD = runpy.run_path(str(HERE / 'build.py'))
read, index = BUILD['read'], BUILD['index']


class ScienceReview(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = list(BUILD['records']())
        cls.old = index('../R745/science/alternates')
        cls.standards = read(ROOT / 'content/standards/science.json')['moe-science-2025']

    def test_source_specific_gaps(self):
        gaps = read('../R746/remaining.json')
        original = {r['id']: r for r in gaps if r['kind'] == 'standard'}
        self.assertEqual(list(original), [f'V{i}' for i in range(147, 178)])
        self.assertEqual(len(gaps), 212)
        images = {}
        for topic, entry, book, pair, ref, _ in self.rows:
            code = book['id']
            for field in ('topic', 'edition', 'volume'):
                self.assertEqual(original[code][field], ref[field])
            self.assertNotEqual(ref['edition'], entry['name'])
            for src in [ref, pair, *ref.get('additional', [])]:
                self.assertEqual(images.setdefault(src['url'], (src['printed'], src['sha256'])),
                                 (src['printed'], src['sha256']))
                self.assertRegex(src['sha256'], '^[a-f0-9]{64}$')
            for old in ref['previous']:
                self.assertEqual(old['pdf'], old['printed'] + 7)
                self.assertEqual(urlparse(old['url']).fragment, f"page={old['pdf']}")
            self.assertEqual(ref['previous'][0]['printed'], ref['printed'])
        self.assertEqual(len({r[3]['url'] for r in self.rows}), 20)
        self.assertEqual(len({r[4]['url'] for r in self.rows}), 19)

    def test_grade_and_page_roles(self):
        def stage(g):
            return next(i for i, end in enumerate([2, 4, 6, 9], 1) if g <= end)

        all_pages = set()
        changed = set()
        for topic, entry, book, pair, ref, _ in self.rows:
            code = book['id']
            self.assertEqual(stage(topic['grade']), stage(book['grade']))
            self.assertEqual(pair['stage'], '第' + '一二三四'[stage(book['grade']) - 1] + '学段')
            self.assertIn(pair['stage'], pair['section'])
            self.assertIn(f"印刷第{pair['printed']}页", pair['section'])
            if pair['printed'] != ref['printed']:
                changed.add(code)
            for p in [book, *book.get('support', [])]:
                all_pages.add((book['edition'], book['volume'], p['printed']))
                self.assertNotEqual('image' in p, 'pdf' in p)
                self.assertRegex(p['url'], '/'+str(p['image'])+r'\.jpg$' if 'image' in p else '#page='+str(p['pdf'])+'$')
                self.assertRegex(p.get('sha256', book['sha256']), '^[a-f0-9]{64}$')
                self.assertTrue(p['seen'])
            for leaf in book.get('front', []):
                self.assertTrue(leaf['url'].endswith(f"/{leaf['image']}.jpg"))
                self.assertRegex(leaf['sha256'], '^[a-f0-9]{64}$')
        self.assertEqual((len(all_pages), len({p[:2] for p in all_pages})), (39, 16))
        self.assertEqual(changed, {'V157', 'V158', 'V159', 'V162', 'V166'})
        self.assertEqual(sum(t['grade'] != b['grade'] for t, _, b, *_ in self.rows), 8)
        self.assertEqual([(s['id'], s['grade']) for *_, s, q in self.rows if s['stage'] == '第四学段'],
                         [('V157', 8), ('V158', 8)])

    def test_exact_corrections(self):
        edits = index('placements')
        self.assertEqual(set(edits), {'V147', 'V153', 'V160', 'V161', 'V169'})
        _, _, book, _, _, _ = self.rows[169-147]
        self.assertEqual((book['replaced']['printed'], book['replaced']['image']), (30, 35))
        self.assertEqual((book['printed'], book['image']), (31, 36))
        for topic, entry, b, _, _, _ in self.rows:
            e = edits.get(b['id'])
            if e and e.get('also_chapter'):
                second, = [v for v in topic['editions'] if v.get('chapter') == e['also_chapter']
                           and v.get('diagnostic_questions') == e['questions']]
                self.assertEqual(second['location'], entry['location'])
        fix, = read('corrections.json')
        topic, _, _, pair, source, _ = self.rows[162-147]
        self.assertEqual((topic['id'], source['printed'], pair['printed']), (fix['topic'], 49, 59))
        self.assertEqual([v['printed'] for v in source['additional']], [52, 60, 65])
        self.assertTrue(fix['topic_after'].items() <= topic.items())
        self.assertTrue(fix['after'].items() <= topic['editions'][0].items())
        target, = [c for c in self.standards if c['section'] == fix['section']]
        self.assertTrue(set(fix['questions']) <= set(target['questions']))
        self.assertFalse(set(pair['questions']) & set(fix['questions']))

    def test_only_eleven_new_question_references(self):
        current = Counter(q for c in self.standards for q in c['questions'])
        # R760 added eleven textbook pairs. Several share a V number or a clause.
        pages = read('../R760/pages.json')
        self.assertCountEqual([(r['id'], r['printed']) for r in pages], [
            ('V147', 10), ('V157', 14), ('V161', 22), ('V161', 54), ('V162', 20),
            ('V163', 70), ('V164', 31), ('V164', 55), ('V166', 7), ('V166', 63), ('V168', 59),
        ])
        new = {}
        for row in pages:
            self.assertEqual(row['standard'], 'moe-science-2025')
            pair = [f"{row['topic']}.r760-p{row['printed']}-{mode}" for mode in ('basic', 'transfer')]
            self.assertEqual(row['questions'], pair)
            section, = [c for c in self.standards if c['section'] == row['section']]
            self.assertIn(row['topic'], section['topics'])
            for qid in pair:
                new[qid] = row['section']
        self.assertEqual(len(new), 22)
        self.assertCountEqual([(q, c['section']) for c in self.standards for q in c['questions']
                               if '.r760-' in q], new.items())
        for qid in new:
            del current[qid]

        # Both original and supplementary textbook pairs use one existing clause each.
        for release in ('R761', 'R762', 'R763', 'R764', 'R767', 'R768', 'R787', 'R789', 'R790'):
            later = {q: row['section'] for row in additions(release).values()
                     if row['subject'] == '科学' for q in row['questions']}
            self.assertCountEqual([(q, c['section']) for c in self.standards for q in c['questions']
                                   if f'.{release.lower()}-' in q], later.items())
            for qid in later:
                del current[qid]

        # R767 linked the original hourly record questions to the same inquiry clause.
        tide = additions('R767')['V206']
        for suffix in ('.quarry-bay-hourly-01', '.quarry-bay-hourly-02'):
            qid = tide['topic'] + suffix
            self.assertEqual([c['section'] for c in self.standards for q in c['questions'] if q == qid],
                             [tide['section']])
            del current[qid]

        # Two *existing* questions gained a second clause. Retain the R747 count.
        plan, = [r for r in read('../R760/reuse.json') if r['id'] == 'V159']
        self.assertEqual(plan['section'], '第二学段 · 印刷第12页 · 学段目标：探究实践（5）')
        self.assertEqual(plan['questions'], self.old['V159']['edition']['diagnostic_questions'])
        for qid in plan['questions']:
            self.assertCountEqual([c['section'] for c in self.standards for q in c['questions'] if q == qid],
                                  [plan['section'], '第二学段 · 学业质量表2 · 探究计划、信息整理与反思（印刷第113页）'])
            current[qid] -= 1

        # Compare R747 to its predecessor after accounting for later pairs.
        for batch in ('R748/pages', 'R748/alternates', 'R749/alternates',
                      'R750/alternates', 'R750/registration', 'R753/alternates', 'R754/pages',
                      'R755/alternates'):
            for row in read(f'../{batch}.json'):
                if row['subject'] == '科学':
                    for key in row['questions']:
                        self.assertEqual(current[key], 1)
                        del current[key]
        delta = index('mappings')
        self.assertEqual(set(delta), {k for k, v in self.old.items() if v['section'] is None})
        self.assertEqual(len(delta), 6)
        self.assertEqual(len(current), 1490)
        added = [q for d in delta.values() for q in d['add']]
        self.assertEqual(len(set(added)), 11)
        self.assertTrue(all(current[q] == 1 for q in added))
        for code, d in delta.items():
            self.assertEqual(d['questions'], d['already'] + d['add'])
            self.assertEqual(len(d['already']), int(code == 'V164'))
            self.assertEqual(self.old[code]['edition']['diagnostic_questions'], d['questions'])
        self.assertEqual(len(set(current) - set(added)), 1479)

    def test_teacher_workbook(self):
        files = BUILD['documents']()
        with ZipFile(BUILD['PACK']) as z:
            self.assertEqual(z.namelist(), sorted(files))
            self.assertIsNone(z.testzip())
            for path, expected in files.items():
                self.assertEqual(z.read(path), expected)
                self.assertNotRegex(expected.decode(), r'(/Users/|target/|localhost|127\.0\.0\.1)')
        self.assertEqual(files['review.csv'], (HERE / 'review.csv').read_bytes())
        table = list(csv.DictReader(io.StringIO(files['review.csv'].decode('utf-8-sig'))))
        html = files['index.html'].decode()
        self.assertEqual([r['组号'] for r in table], list(self.old))
        self.assertEqual(html.count('<article '), 31)
        self.assertEqual(html.count('<svg '), 3)
        self.assertNotRegex(html, r'<script[^>]* src=|<iframe|<img ')
        ids = [r[k] for r in table for k in ('基础题号', '迁移题号')]
        self.assertEqual(len(set(ids)), 62)
        self.assertEqual(re.findall(r'<code>([^<]*)</code>', html), ids)
        for r in table:
            self.assertEqual(int(r['建议复习年级']), max(int(r['教材年级']), int(r['主年级'])))
        moon = read('moon.json')
        self.assertEqual(moon['registered'], moon['questions'][:1])
        self.assertEqual((moon['original']['grade'], moon['grade']), (2, 5))
        self.assertEqual(re.findall(r'<code>([^<]*)</code>', files['moon.html'].decode()), moon['questions'])
        self.assertFalse(set(ids) & set(moon['questions']))

    def test_secondary_sources_do_not_close_textbook_gaps(self):
        gaps = index('../R746/remaining')
        for r in read('papers.json') + read('science-review.json'):
            self.assertEqual(r['topic'], gaps[r['id']]['topic'])
            self.assertFalse(r.get('add'))
        it = read('information-technology.json')
        self.assertFalse(it['verified_2025_printed'])
        self.assertFalse(it['prior']['verified'])
        self.assertEqual(len(it['clauses']), 7)
        for name in ('information-technology', 'papers', 'science-review'):
            self.assertNotRegex((HERE / (name+'.json')).read_text(), r'target/|/Users/|localhost')


if __name__ == '__main__':
    unittest.main()
