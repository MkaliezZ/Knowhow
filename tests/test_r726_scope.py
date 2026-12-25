"""Reconstruct grade-specific math and English selectors without starting the server."""
from collections import Counter, defaultdict
import csv
import io
import unittest
from zipfile import ZipFile

from grade_nine_routes import CONTENT, read


BATCH = CONTENT.parent / 'handoff/R726'
PRIOR = BATCH.parent / 'R725/Knowhow-R725-index.zip'


def span(topic, page):
    grade = page.get('grade', topic['grade'])
    return page.get('grade_range', (grade, grade))


def band(grade):
    return '小学' if grade <= 6 else '初中'


def first_placements(topic):
    """An ID can appear at several grades, including a grade range."""
    first = {}
    for page in topic['editions']:
        lo, _ = span(topic, page)
        for qid in page.get('diagnostic_questions', ()):
            first[qid] = min(lo, first.get(qid, lo))
    return first


def selectors(topic, page):
    unit = page.get('unit', topic['unit'])
    return unit, page.get('chapter', unit)


def pool(topic, pages, grade, label, ordinary, mode):
    """Match the exact chapter before considering broader unit alternatives."""
    matches = [e for e in pages if label in selectors(topic, e)]
    if not matches:
        raise ValueError(f'No matching source for {topic["id"]} / {label}')
    exact = {q for e in matches if e.get('chapter') == label for q in e.get('diagnostic_questions', ())}
    if exact:
        return 'chapter', exact
    if grade < topic['grade']:
        return 'early', {q for e in matches for q in e.get('diagnostic_questions', ())}
    missing = {False, True} - {mode[q][1] for q in ordinary}
    if missing:
        # If a mode was removed, prefer the selected unit, then allow
        # another page of this same edition, volume and grade only.
        local = [p for p in matches if p.get('diagnostic_questions')]
        return 'supplemented', ordinary | {q for p in local or pages
                                            for q in p.get('diagnostic_questions', ())
                                            if mode[q][1] in missing}
    return 'ordinary', ordinary


def previous_gaps():
    """Independently find the R725 selectors that would skip an earlier placement."""
    offered, bare = defaultdict(set), []
    with ZipFile(PRIOR) as archive:
        for filename in archive.namelist():
            if not filename.endswith('.csv'):
                continue
            with io.TextIOWrapper(archive.open(filename), encoding='utf-8-sig') as f:
                rows = csv.reader(f)
                next(rows)
                for row in rows:
                    if int(row[1]) >= int(row[12]):
                        continue
                    key = row[10], int(row[1]), row[2], row[3]
                    if filename.endswith('/未单列题号.csv'):
                        bare.append((key, row[4], row[5]))
                    elif filename.endswith('/有题号.csv'):
                        offered[key].update(row[4:6])
    return {(*key, label) for key, unit, chapter in bare for label in (unit, chapter)
            if label and label not in offered[key]}


class GradeScopes(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.topics, cls.mode = {}, {}
        cls.ordinary, cls.books = defaultdict(set), defaultdict(list)
        for path in [CONTENT / 'curriculum.json', CONTENT / 'subjects/math.json',
                     *sorted((CONTENT / 'subjects').glob('english*.json'))]:
            data = read(path)
            for t in data['topics']:
                if t['subject'] not in ('数学', '英语'):
                    continue
                cls.topics[t['id']] = t
                for e in t['editions']:
                    lo, hi = span(t, e)
                    for grade in range(max(1, lo), min(9, hi) + 1):
                        stage = e.get('band', band(grade))
                        cls.books[t['id'], grade, stage, e['name'], e['volume']].append(e)
            for q in data['questions']:
                if not q.get('preview'):
                    cls.mode[q['id']] = q['topic'], bool(q.get('transfer'))
                    if not q.get('textbook_only'):
                        cls.ordinary[q['topic']].add(q['id'])

    def test_r725_skips_have_current_questions(self):
        old = previous_gaps()
        changes = read(BATCH / 'math.json')
        fixed = set()
        for r in changes:
            e, key = r['original'], r['target']
            grade = e['grade']
            fixed.add((r['topic'], grade, e['name'], e['volume'], e['unit']))
            t = self.topics[key]
            pages = self.books[key, grade, '小学', e['name'], e['volume']]
            kind, ids = pool(t, pages, grade, e['unit'], set(), self.mode)
            self.assertEqual(kind, 'chapter')
            self.assertEqual(ids, set(r['current']['diagnostic_questions']))
        self.assertEqual(len(old), 9)
        self.assertEqual(old, fixed)

    def test_current_book_selectors(self):
        counts = Counter()
        for (key, grade, stage, edition, volume), pages in self.books.items():
            pending = [e for e in pages if not e.get('diagnostic_questions')]
            if not pending:
                continue
            t = self.topics[key]
            first = first_placements(t)
            ordinary = {qid for qid in self.ordinary[key] if first.get(qid, grade) <= grade}
            for e in pending:
                counts[t['subject']] += 1
                for selector in set(selectors(t, e)):
                    where = key, grade, stage, edition, volume, selector
                    self.assertTrue(selector, where)
                    kind, ids = pool(t, pages, grade, selector, ordinary, self.mode)
                    self.assertEqual({self.mode[q] for q in ids}, {(key, False), (key, True)}, where)
                    self.assertFalse({q for q in ids if first.get(q, grade) > grade}, where)
                    if kind in ('ordinary', 'supplemented'):
                        self.assertGreaterEqual(grade, t['grade'], where)
                        self.assertEqual(ids & self.ordinary[key], ordinary, where)
                        for q in ids - ordinary:
                            self.assertTrue(any(q in p.get('diagnostic_questions', ()) for p in pages), where)
                            self.assertNotIn(self.mode[q], {self.mode[k] for k in ordinary}, where)
                    else:
                        # Every explicit exercise must belong to the selected
                        # grade and book, even when the same ID is reused later.
                        eligible = {q for p in pages if selector in selectors(t, p)
                                    for q in p.get('diagnostic_questions', ())}
                        self.assertTrue(ids <= eligible, where)
        self.assertEqual(counts.keys(), {'数学', '英语'})

    def test_main_grade_can_still_offer_both_modes(self):
        # A grade-only filter has no book. Only the missing modes may need
        # candidates from a textbook assigned to that very grade.
        for key, t in self.topics.items():
            grade = t['grade']
            if not 1 <= grade <= 9:
                continue
            first = first_placements(t)
            eligible = {q for q in self.ordinary[key] if first.get(q, grade) <= grade}
            modes = {self.mode[q] for q in eligible}
            if len(modes) < 2:
                for page in t['editions']:
                    lo, hi = span(t, page)
                    if lo <= grade <= hi:
                        modes.update(self.mode[q] for q in page.get('diagnostic_questions', ()))
            self.assertEqual(modes, {(key, False), (key, True)}, key)


if __name__ == '__main__':
    unittest.main()
