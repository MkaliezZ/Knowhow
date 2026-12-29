"""Reconstruct the R725 volume gaps and compare the two subjects' main recommendations."""
from collections import Counter, defaultdict
import csv
from hashlib import sha256
import io
import json
import unittest
from zipfile import ZipFile

from archive_placements import before_r735
from grade_nine_routes import CONTENT, early_evidence, edition_evidence, evidence, read
from r811_archive import historical_edges


BATCH = CONTENT.parent / 'handoff/R725'
STANDARDS = {'数学': ('math', 'moe-math-2025'), '英语': ('english', 'en-comp-2025')}
# Sorted (question, section) differences against R724. A partial match in
# R724 remains evidence for that question when we reconstruct the old groups.
ADDITIONS = '4f5b2828d0745a028bbd84a08a24462975e46ddb1eb414069ad4c8203e1cb9b2'
FRACTIONS = 'english.read-an-english-fraction-and-mixed-number'
CHARTS = '三级 八年级 表18 理解性技能 8'
GRAMMAR = '三级 表11 语法知识 3'


class VolumeAudit(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.state = read(BATCH / 'state.json')
        cls.topics, cls.questions = {}, {}
        subjects = CONTENT / 'subjects'
        for path in [CONTENT / 'curriculum.json', subjects / 'math.json', *sorted(subjects.glob('english*.json'))]:
            data = read(path)
            cls.topics.update((t['id'], t) for t in data['topics'] if t['subject'] in STANDARDS)
            cls.questions.update((q['id'], (q['topic'], bool(q.get('transfer')), bool(q.get('textbook_only'))))
                                 for q in data['questions'] if not q.get('preview'))
        cls.prep = {r['topic'] for r in read('practice/english-preparatory-topics.json')}
        cls.rows, cls.direct = {}, defaultdict(set)
        for subject, (file, source) in STANDARDS.items():
            cls.rows[subject] = read(BATCH / f'{file}.json')
            for r in read(f'standards/{file}.json')[source]:
                listed = set(r['topics'])
                for q in r['questions']:
                    if q in cls.questions and cls.questions[q][0] in listed:
                        cls.direct[q].add(r['section'])
        cls.added = read('practice/edition-question-sections.json')
        cls.delta = {(q, section) for section, ids in cls.added.items() for q in ids}

    def test_additions_are_exact_and_distinct(self):
        self.assertEqual((len(self.added), sum(map(len, self.added.values()))), (526, 11083))
        self.assertEqual(len({q for q, _ in self.delta}), 11083)
        # Restore only the four pairs that R828 moved from chart reading to grammar.
        fractions = {q for q, _ in self.delta if self.questions[q][0] == FRACTIONS}
        self.assertEqual(len(fractions), 8)
        self.assertTrue(all(self.direct[q] == {GRAMMAR} for q in fractions))
        original = {(q, CHARTS if q in fractions else section) for q, section in self.delta}
        encoded = json.dumps(sorted(original), separators=(',', ':')).encode()
        self.assertEqual(sha256(encoded).hexdigest(), ADDITIONS)
        self.assertFalse(self.delta & early_evidence())
        self.assertEqual(edition_evidence() - early_evidence(), self.delta)
        self.assertFalse([(q, section) for q, section in self.delta if section not in self.direct[q]])
        wanted = {(q, r['section']) for rows in self.rows.values() for r in rows
                  if r['section'] for q in r['questions']}
        self.assertFalse(original - wanted)
        for regs, counts in ((original, {'数学': 3569, '英语': 7514}),
                             (wanted - original, {'数学': 60, '英语': 99})):
            self.assertEqual(Counter(self.topics[self.questions[q][0]]['subject'] for q, _ in regs), counts)

    def test_reconstruct_all_missing_placements(self):
        # Retain R724 early placements. Intersect over *every* ID, including
        # the larger review sets, before expanding an edition's grade range.
        before = {q: {s for s in sections if (q, s) not in self.delta}
                  for q, sections in self.direct.items()}
        claims, gaps = {}, {}
        for subject, rows in self.rows.items():
            for r in rows:
                self.assertEqual(self.topics[r['topic']]['subject'], subject)
                for grade, n in r['records']:
                    signature = r['topic'], grade, n
                    self.assertNotIn(signature, claims)
                    section = r['section']
                    if r['topic'] == FRACTIONS:
                        self.assertEqual(section, CHARTS)
                        section = GRAMMAR
                    claims[signature] = tuple(r['questions']), section

        books = {k: list(before_r735(k, t['editions'])) for k, t in self.topics.items()}
        for subject, count in (('math', 9), ('english', 4)):
            edits = read(BATCH.parent / 'R726' / f'{subject}.json')
            self.assertEqual(len(edits), count)
            # R727 appended an old-edition alias for each R726 PEP 2011
            # PDF. Verify the complete entry, including its question IDs,
            # before undoing any R726 move (notably index 430).
            if subject == 'math':
                aliases = [e for e in edits if e['current']['name'] == '人教版（2011课标）']
                self.assertCountEqual([e['index'] for e in aliases], [410, 430, 445])
                for edit in aliases:
                    pages = books[edit['target']]
                    alias = dict(edit['current'], name='人教版（旧版）')
                    self.assertEqual(pages[-1], alias, edit['index'])
                    self.assertEqual(pages.count(alias), 1, edit['index'])
                    pages.pop()
            # Two old math headings moved to a different topic. The English
            # additions kept the original unit and appended a dedicated heading.
            for edit in reversed(edits):
                pages = books[edit['target']]
                self.assertEqual(pages.pop(edit['target_n']), edit['current'])
                original = books[edit['topic']]
                if subject == 'math':
                    original.insert(edit['n'], edit['original'])
                else:
                    self.assertEqual(original[edit['n']], edit['original'])
        mental = 'math.mental-round-ten-compensate-add-subtract'
        page = books[mental][2]
        self.assertEqual(page['diagnostic_questions'], [mental+'.one-lower-page-basic', mental+'.r726-p9-transfer'])
        books[mental][2] = dict(page, diagnostic_questions=[mental+'.one-lower-page-basic', mental+'.q2'])

        index, workbook = Counter(), defaultdict(Counter)
        unassigned = 0
        for key, t in self.topics.items():
            main = t['grade']
            for n, e in enumerate(books[key]):
                level = e.get('grade', main)
                lo, hi = e.get('grade_range', (level, level))
                grades = range(max(1, lo), min(9, hi) + 1)
                if not grades:
                    continue
                ids = tuple(e.get('diagnostic_questions', ()))
                if not ids:
                    unassigned += len(grades)
                    continue
                self.assertEqual({self.questions[q][:2] for q in ids}, {(key, False), (key, True)})
                old = set.intersection(*(before.get(q, set()) for q in ids))
                common = set.intersection(*(self.direct[q] for q in ids))
                for grade in grades:
                    sig = key, grade, n
                    if common:
                        kind = '同条登记'
                    elif main > 9:
                        kind = '高中拓展'
                    elif key in self.prep:
                        kind = '课堂观察' if main == grade else '预备级复习'
                    else:
                        kind = '另查题组'
                    index[kind] += 1
                    if grade < main or old:
                        self.assertTrue(common or main > 9, sig)
                        continue
                    gaps[sig] = ids
                    self.assertIn(sig, claims)
                    self.assertEqual(claims[sig][0], ids, sig)
                    if common:
                        self.assertIn(claims[sig][1], common, sig)
                    else:
                        self.assertEqual(claims[sig][1], '', sig)
                    book = 'M' if t['subject'] == '数学' else 'P' if grade <= 6 else 'J'
                    workbook[book][kind] += 1

        self.assertEqual(gaps.keys(), claims.keys())
        self.assertEqual((len(gaps), len({k for k, _, _ in gaps}), len({q for ids in gaps.values() for q in ids})),
                         (8801, 1892, 11508))
        self.assertEqual(index, {'同条登记': 61217, '另查题组': 34, '课堂观察': 82, '预备级复习': 24, '高中拓展': 32})
        self.assertEqual(unassigned, 2135)
        self.assertEqual((index, unassigned), (self.state['index'], self.state['unassigned']))
        self.assertEqual(tuple(self.state[k] for k in ('entries', 'topics', 'diagnostics')), (8801, 1892, 11508))
        self.assertEqual(workbook, {'M': {'同条登记': 1941, '另查题组': 2},
                                    'P': {'同条登记': 1629, '课堂观察': 82, '预备级复习': 24},
                                    'J': {'同条登记': 5091, '另查题组': 32}})
        for prefix, status in workbook.items():
            record = self.state['workbooks'][prefix]
            self.assertEqual((status, sum(status.values())), (record['status'], record['entries']))

    def test_index_review_paths(self):
        """Every intermediate and end topic has a usable pair at or before the selected grade."""
        info, edges, ordinary = {}, defaultdict(set), defaultdict(set)
        links = []
        for path in [CONTENT / 'curriculum.json', *sorted((CONTENT / 'subjects').glob('*.json'))]:
            data = read(path)
            info.update((t['id'], (t['subject'], t['grade'])) for t in data['topics'])
            for q in data['questions']:
                if not q.get('preview') and not q.get('textbook_only'):
                    ordinary[q['topic']].add(bool(q.get('transfer')))
            links.extend(data['links'])
        for link in historical_edges(links):
            if link['reason'].strip():
                a, b = link['prerequisite'], link['unlocks']
                edges[a].add(b)
                edges[b].add(a)
        paths = Counter()
        with ZipFile(BATCH / 'Knowhow-R725-index.zip') as archive:
            for book in ('math', 'english-1-6', 'english-7-9'):
                with archive.open(book + '/有题号.csv') as stream:
                    rows = csv.DictReader(io.TextIOWrapper(stream, encoding='utf-8-sig', newline=''))
                    for row in rows:
                        key, grade = row['知识点编号'], int(row['选练年级'])
                        same, mid, cross = row['同科复习'], row['跨科经由'], row['跨科复习']
                        self.assertEqual(info[key], (row['学科'], int(row['主年级'])))
                        self.assertIn(same, edges[key])
                        if mid:
                            self.assertIn(mid, edges[key])
                        self.assertIn(cross, edges[mid or key])
                        for peer in filter(None, (same, mid, cross)):
                            subject, level = info[peer]
                            self.assertNotEqual(peer, key)
                            self.assertEqual(subject == row['学科'], peer != cross, peer)
                            self.assertTrue(1 <= level <= grade, (key, grade, peer))
                            self.assertEqual(ordinary[peer], {False, True}, peer)
                        paths['经同科' if mid else '直接跨科'] += 1
        self.assertEqual(paths, {'直接跨科': 56826, '经同科': 4563})
        self.assertEqual(paths, self.state['paths'])

    def test_main_grade_recommendations_unchanged(self):
        # R723 is the last published main-grade table before the two batches
        # of volume-only evidence. Compare actual selections, not just counts.
        topics = {k: t for k, t in self.topics.items() if 1 <= t['grade'] <= 9}
        chosen = evidence(self.questions, topics)
        with ZipFile(BATCH.parent / 'R723/Knowhow-R723-grade-routes.zip') as z:
            with io.TextIOWrapper(z.open('grade-routes.csv'), encoding='utf-8-sig') as f:
                rows = csv.reader(f)
                next(rows)
                expected = {row[2]: (row[0], int(row[1]), *row[4:8]) for row in rows}
        self.assertEqual(len(expected), 9555)
        self.assertEqual(chosen.keys(), topics.keys())
        for key, old in expected.items():
            t = topics[key]
            if key == FRACTIONS:
                self.assertEqual(old[3], CHARTS)
                old = (*old[:3], GRAMMAR, *old[4:])
            self.assertEqual((t['subject'], t['grade'], *chosen[key][1:]), old, key)


if __name__ == '__main__':
    unittest.main()
