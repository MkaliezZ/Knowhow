"""Cross-check the published textbook index with the catalog and the grade workbook."""
from collections import Counter, defaultdict
import csv
import io
import unittest
from zipfile import ZipFile

from grade_nine_routes import CONTENT, SOURCES, read

HERE = CONTENT.parent / 'handoff/R726'


def table(archive, name):
    with archive.open(name) as raw:
        rows = csv.reader(io.TextIOWrapper(raw, encoding='utf-8-sig', newline=''))
        next(rows)
        yield from rows


class TextbookIndex(unittest.TestCase):
    def test_index_evidence(self):
        topics, questions = {}, {}
        edges = defaultdict(set)
        for path in [CONTENT / 'curriculum.json', *sorted((CONTENT / 'subjects').glob('*.json'))]:
            data = read(path)
            for t in data['topics']:
                topics[t['id']] = t['subject'], t['grade']
            for q in data['questions']:
                if not q.get('preview'):
                    questions[q['id']] = q['topic'], bool(q.get('transfer'))
            for link in data['links']:
                if link['reason'].strip():
                    a, b = link['prerequisite'], link['unlocks']
                    edges[a].add(b)
                    edges[b].add(a)

        sections = defaultdict(set)
        for subject, (file, source) in SOURCES.items():
            for outcome in read(f'standards/{file}.json')[source]:
                listed = set(outcome['topics'])
                for qid in outcome['questions']:
                    if qid in questions:
                        key = questions[qid][0]
                        if key in listed and topics[key][0] == subject:
                            sections[qid].add(outcome['section'])

        counts, routes, selected = Counter(), Counter(), set()
        with ZipFile(HERE / 'Knowhow-R726-index.zip') as z:
            for name in ('math', 'english-1-6', 'english-7-9'):
                for row in table(z, name + '.csv'):
                    subject, grade, key = row[0], int(row[1]), row[10]
                    self.assertEqual(topics[key], (subject, int(row[12])))
                    basic, transfer = (s.split('、') for s in row[18:20])
                    for mode, ids in enumerate((basic, transfer)):
                        for qid in ids:
                            self.assertEqual(questions[qid], (key, bool(mode)), qid)
                    pair = basic + transfer
                    common = set.intersection(*(sections[q] for q in pair))
                    if row[21]:
                        self.assertIn(row[21], common, key)
                    else:
                        self.assertFalse(common, key)
                    counts[row[20]] += 1
                    if row[13]:
                        selected.update(pair)
                    same, via, cross = row[22:25]
                    self.assertIn(same, edges[key])
                    self.assertEqual(topics[same][0], subject)
                    if via:
                        self.assertIn(via, edges[key])
                        self.assertEqual(topics[via][0], subject)
                    self.assertIn(cross, edges[via or key])
                    self.assertNotEqual(topics[cross][0], subject)
                    for peer in filter(None, (same, via, cross)):
                        self.assertTrue(1 <= topics[peer][1] <= grade, (key, peer, grade))
                    routes[bool(via)] += 1
        self.assertEqual(counts, {'同条登记': 63352, '分开查阅': 142, '高中拓展': 34})
        self.assertEqual(routes, {False: 58212, True: 5316})
        with ZipFile(HERE / 'Knowhow-R726-handoff.zip') as z:
            self.assertEqual(selected, {r[1] for r in table(z, 'student/题目.csv')
                                        if not r[1].startswith('R726-')})
        with ZipFile(HERE.parent / 'R725/Knowhow-R725-grades-1-9.zip') as z:
            grade_ids = set()
            for name in z.namelist():
                if name.endswith(('/student/题目.csv', '/student/分册补充题.csv')):
                    with z.open(name) as raw:
                        reader = csv.DictReader(io.TextIOWrapper(raw, encoding='utf-8-sig', newline=''))
                        grade_ids.update(r['题号'] for r in reader)
        self.assertEqual((len(selected), len(grade_ids)), (3949, 24321))
        self.assertEqual((len(selected & grade_ids), len(selected | grade_ids)), (3297, 24973))


if __name__ == '__main__':
    unittest.main()
