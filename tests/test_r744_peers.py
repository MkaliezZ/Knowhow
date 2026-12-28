"""Check review pairs and distinguish source-grade evidence from curriculum requirements."""
from collections import Counter, defaultdict
import csv
import io
import runpy
import unittest
from zipfile import ZipFile

from export_grade_practice import source_type
from grade_nine_routes import CONTENT, SOURCES
from page_reference import has_page
from test_r735_workbook import ROOT, read

HERE = ROOT / 'handoff/R744'
PREVIOUS = HERE.parent / 'R743/Knowhow-R743-handoff.zip'
GRADES = HERE / 'Knowhow-R744-grades-1-9.zip'
LIB = runpy.run_path(str(HERE / 'peers.py'))


def records(z, path):
    with io.TextIOWrapper(z.open(path), encoding='utf-8-sig', newline='') as f:
        yield from csv.DictReader(f)


def course_files(names):
    yield CONTENT / 'curriculum.json'
    for name in names:
        yield CONTENT / 'subjects' / (name + '.json')


class ReviewEvidence(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.targets = {}
        cls.calls = defaultdict(list)
        with ZipFile(PREVIOUS) as z:
            for row in records(z, 'teacher/全年级复习题号.csv'):
                for label in ('同科', '跨科'):
                    key = row[label + '编号']
                    pair = [row[label + '基础题'], row[label + '迁移题']]
                    value = row[label + '学科'], int(row[label + '年级']), pair
                    if cls.targets.setdefault(key, value) != value:
                        raise ValueError(('R743 同点题号不一致', key))
                    cls.calls[key].append((row['知识点编号'], int(row['年级'])))
        cls.primary = {k for k, (s, _, _) in cls.targets.items() if s in SOURCES}

    def test_source_grades_of_r743_math_and_english(self):
        # R743 uses the ordinary pair. Find the lowest *registered* year separately
        # for each question, including the lower bound of ranges. An unregistered
        # question has no evidence here and must never count as a higher year.
        self.assertEqual(len(self.primary), 4464)
        self.assertEqual(sum(len(self.calls[k]) for k in self.primary), 11240)
        current = {}
        with ZipFile(GRADES) as z:
            for grade in range(1, 10):
                for subject in SOURCES:
                    for r in records(z, f'grade-{grade}/{subject}/teacher/年级与学段.csv'):
                        key = r['知识点编号']
                        if key in self.primary:
                            self.assertEqual(self.targets[key][:2], (subject, grade))
                            self.assertNotIn(key, current)
                            current[key] = ([r['同页基础题'], r['同页迁移题']], r['教材原页'], r['教材位置'])
        self.assertEqual(current.keys(), self.primary)
        higher, kinds, visited, above_entry = {}, Counter(), set(), []
        names = ['math', 'english-primary', *(f'english-junior-grade{g}' for g in (7, 8, 9))]
        for path in course_files(names):
            data = read(path)
            for t in data['topics']:
                key = t['id']
                if key not in self.primary:
                    continue
                visited.add(key)
                subject, grade, old = self.targets[key]
                self.assertEqual((t['subject'], t['grade']), (subject, grade))
                pair, url, location = current[key]
                self.assertTrue(any(
                    e.get('grade') == grade and source_type(e) == '教材' and has_page(e) and
                    e['reference'] == url and e['location'] == location and
                    set(pair) <= set(e.get('diagnostic_questions', [])) for e in t['editions']), key)
                levels, sources = [], set()
                for qid in old:
                    editions = [e for e in t['editions'] if qid in e.get('diagnostic_questions', [])]
                    if not editions:
                        continue
                    first = min(e['grade'] if 'grade' in e else e['grade_range'][0] for e in editions)
                    if first > grade:
                        self.assertNotIn(qid, pair)
                        levels.append(first)
                        sources.update(source_type(e) for e in editions if has_page(e))
                if levels:
                    higher[key] = levels
                    if '教材' in sources:
                        kinds['教材'] += 1
                    else:
                        self.assertEqual(len(sources), 1)
                        kinds[next(iter(sources))] += 1
                    above_entry.extend(owner for owner, year in self.calls[key] if max(levels) > year)
            del data
        self.assertEqual(visited, self.primary)
        self.assertEqual(Counter(self.targets[k][0] for k in higher), {'英语': 78, '数学': 20})
        self.assertEqual(Counter(map(len, higher.values())), {1: 51, 2: 47})
        self.assertEqual(sum(map(len, higher.values())), 145)
        self.assertEqual(kinds, {'教材': 91, '补充资料': 6, '课标资料': 1})
        self.assertEqual(sum(len(self.calls[k]) for k in higher), 632)
        self.assertEqual(len(above_entry), 433)
        self.assertEqual(len(set(above_entry)), 433)
        changed = {k for k in self.primary if self.targets[k][2] != current[k][0]}
        self.assertEqual((len(changed), sum(len(self.calls[k]) for k in changed)), (985, 4009))

    def test_other_subjects_same_page_and_registration(self):
        peers = LIB['load_peers']()
        self.assertEqual(peers.keys(), self.targets.keys() - self.primary)
        self.assertEqual(len(peers), 2128)
        expected = {qid: (key, bool(i)) for key, p in peers.items() for i, qid in enumerate(p['ids'])}
        self.assertEqual(len(expected), 4256)
        found, seen, labels, domains = {}, set(), Counter(), {}
        for path in course_files(n for n, _ in LIB['SUBJECTS'].values()):
            data = read(path)
            domains.update({s: r['url'] for s, r in data.get('sources', {}).items() if r.get('url')})
            for q in data['questions']:
                if q['id'] in expected:
                    self.assertFalse(q.get('preview'))
                    found[q['id']] = q['topic'], bool(q.get('transfer'))
            for t in data['topics']:
                k = t['id']
                if k not in peers:
                    continue
                seen.add(k)
                p, (subject, grade, _) = peers[k], self.targets[k]
                self.assertEqual((t['subject'], t['grade']), (subject, grade))
                matches = [e for e in t['editions'] if e.get('reference') == p['source'] and
                           e['name'] + ' · ' + e['volume'] == p['book'] and e['location'] == p['location']
                           and set(p['ids']) <= set(e.get('diagnostic_questions', [])) and has_page(e)]
                self.assertTrue(matches, k)
                for e in matches:
                    self.assertNotEqual(e.get('band'), '高中')
                    if p['year'] is not None:
                        y = p['year']
                        self.assertTrue(1 <= y <= grade, k)
                        self.assertTrue(e.get('grade') == y or e.get('grade_range') == [y, y], k)
                        self.assertNotIn('课程标准', p['book'])
                    elif subject == '语文':
                        lo, hi = e['grade_range']
                        self.assertTrue(lo <= grade <= hi)
                        self.assertIn('课程标准', p['book'])
                        self.assertEqual((e['chapter'], e['reference']), (p['section'], p['standardUrl']))
                        self.assertIn('尚缺适龄教材同页证据', p['use'])
                    else:
                        self.assertEqual((subject, grade, e['grade_range']), ('历史', 9, [8, 9]))
                        self.assertIn('五四学制', p['book'])
                        self.assertIn('8至9年级', p['use'])
                labels[subject if p['year'] is None else ('同年级' if grade == p['year'] else '较早')] += 1
            del data
        self.assertEqual(found, expected)
        self.assertEqual(seen, peers.keys())
        self.assertEqual(labels, {'同年级': 2102, '较早': 10, '语文': 15, '历史': 1})
        self.assertEqual(sum(len(self.calls[k]) for k, p in peers.items() if p['year'] is None), 131)
        shared, current, changes = Counter(), Counter(), set()
        geography, = [s for s in read(ROOT / 'handoff/R759/standards.json')['pdfs']
                      if s['standard'] == 'moe-junior-geography-2025']
        # All 98 junior question lists in R759 still match R744. Use this
        # independent record to check the reconstruction against the live graph.
        with (ROOT / 'handoff/R759/standards.csv').open(encoding='utf-8-sig', newline='') as f:
            archived = {r['课标条目']: set(r['题目编号'].split('|')) for r in csv.DictReader(f)
                        if r['课标编号'] == geography['standard']}
        self.assertEqual(len(archived), 98)
        for subject, (name, source) in LIB['SUBJECTS'].items():
            by_key = defaultdict(list)
            for row in read(CONTENT / f'standards/{name}.json')[source]:
                for k in row['topics']:
                    if k in peers:
                        by_key[k].append(row)
            for k, p in peers.items():
                sub, grade, _ = self.targets[k]
                if sub != subject:
                    continue
                clauses = [c for c in by_key[k] if 'stage' not in c or
                           c['stage'] == min(4, (grade + 1) // 2)]
                cited = [c for c in clauses if c['section'] == p['section']]
                self.assertTrue(cited, k)
                for clause in cited:
                    if source == geography['standard']:
                        # Check the whole-book citation in R744 and the later page in R759.
                        self.assertEqual(p['standardUrl'], domains[source])
                        self.assertEqual(domains[source], geography['original_url'])
                        self.assertIn('按条目查课标全文', p['use'])
                        leaf = clause['printed_pages'][0] + geography['offset']
                        self.assertEqual(clause['reference'], geography['url'] + f'#page={leaf}')
                    else:
                        self.assertEqual(clause.get('reference') or domains[source], p['standardUrl'])
                pair = set(p['ids'])
                registered = any(pair <= set(c['questions']) for c in clauses)
                self.assertEqual(registered, any(pair <= set(c['questions']) for c in cited), k)
                current[registered] += 1
                if source == geography['standard']:
                    prior = any(pair <= archived[c['section']] for c in clauses)
                    self.assertEqual(prior, pair <= archived[p['section']], k)
                    if prior != registered:
                        changes.add((k, prior, registered))
                    registered = prior
                self.assertIs(p['shared'], registered, k)
                self.assertEqual('仅按知识点对照课标' in p['use'], not registered)
                shared[registered] += 1
        self.assertEqual(shared, {True: 1944, False: 184})
        self.assertEqual(current, {True: 1945, False: 183})
        self.assertEqual(changes, {('geography.rainforest-carbon-plot-sampling-and-area-weighting', False, True)})
        changed = {k for k, p in peers.items() if self.targets[k][2] != p['ids']}
        self.assertEqual((len(changed), sum(len(self.calls[k]) for k in changed)), (305, 1734))


if __name__ == '__main__':
    unittest.main()
