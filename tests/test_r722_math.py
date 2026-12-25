"""Check the R722 math placements directly against the catalog, standards and answer bank."""
from collections import Counter
import hashlib
import json
import re
import unittest
from urllib.parse import urlsplit

from export_grade_practice import curriculum_entries, shared_rows, standard_rows, volume_page
from grade_nine_routes import CONTENT, read


BATCH = CONTENT.parent / 'handoff/R722'
ADDED = {0, 5, 10, 12, 20, 30, 36, 39, 40}
PEP_NAMES = ('人教版（2011课标）', '人教版（旧版）')
SOURCES = '241efdced1aec114418de75d8b1b5b27ff31506e4851497a2159a2afa13017ce'
ANSWERS = '9cfd666d6c5bdd45a0a82d53c0ca56945776f4d943b6f325c0a85ea49473f9ea'


def digest(values):
    return hashlib.sha256(json.dumps(values, separators=(',', ':')).encode()).hexdigest()


def leaf(reference):
    """Compare the same edition across National Platform JPEG and PDF readers."""
    url = urlsplit(reference)
    if url.path.endswith('.jpg'):
        asset = re.search(r'/assets/([a-f0-9-]{36})\.t/', url.path)[1]
        return asset, int(url.path.split('/')[-1][:-4])
    return url.path.split('/')[-1], int(url.fragment.removeprefix('page='))


class MathPlacements(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = sorted(read(BATCH / 'math.json'), key=lambda r: r['index'])
        keys = {r[k] for r in cls.rows for k in ('topic', 'same', 'cross')}
        ids = {k for r in cls.rows for k in r['diagnostic_questions']}
        cls.topics, cls.bank, cls.edges, cls.ready = {}, {}, set(), set()
        for path in [CONTENT / 'curriculum.json', *sorted((CONTENT / 'subjects').glob('*.json'))]:
            data = read(path)
            cls.topics.update((t['id'], t) for t in data['topics'] if t['id'] in keys)
            for q in data['questions']:
                if q['topic'] in keys and not q.get('preview'):
                    cls.ready.add((q['topic'], bool(q.get('transfer'))))
                if q['id'] in ids:
                    cls.bank[q['id']] = q
            cls.edges.update(frozenset((e['prerequisite'], e['unlocks'])) for e in data['links']
                             if e['prerequisite'] in keys and e['unlocks'] in keys and e['reason'].strip())
        cls.standards = standard_rows(cls.bank, {r['topic']: ['数学'] for r in cls.rows})
        cls.source_pages = curriculum_entries()
        cls.extra = read(CONTENT / 'practice/volume-pairs.json')

    def test_original_locations_and_independent_selection(self):
        self.assertEqual([r['index'] for r in self.rows], list(range(41)))
        self.assertEqual(len({r['topic'] for r in self.rows}), 37)
        self.assertEqual(Counter(r['grade'] for r in self.rows),
                         {1: 1, 3: 1, 4: 6, 5: 3, 7: 6, 8: 22, 9: 2})
        self.assertEqual(Counter(r['edition'] for r in self.rows),
                         {'人教版（2022课标）': 36, '人教版（2011课标）': 5})
        self.assertEqual(Counter(r['hash_of'] for r in self.rows), {'JPEG': 20, 'PDF': 21})
        self.assertEqual(digest([(r['edition'], r['volume'], r['printed'], r['reference'], r['sha256'])
                                 for r in self.rows]), SOURCES)
        for r in self.rows:
            with self.subTest(index=r['index']):
                topic, before, after = self.topics[r['topic']], r['original'], r['current']
                self.assertEqual((topic['subject'], topic['grade'], topic['title']),
                                 ('数学', r['topic_grade'], r['title']))
                self.assertEqual((r['subject'], after['name'], after.get('reader', '')),
                                 ('数学', r['edition'], r['reader']))
                self.assertFalse(before.get('diagnostic_questions'))
                self.assertEqual(after, dict(before, chapter=r['chapter'],
                                             diagnostic_questions=r['diagnostic_questions']))
                for field in ('grade', 'volume', 'unit', 'chapter', 'location', 'reference'):
                    self.assertEqual(after[field], r[field])
                if before['chapter'] != after['chapter']:
                    self.assertEqual(after['chapter'], before['chapter'] + f" · 第{r['printed']}页")
                self.assertNotIn(before, topic['editions'])
                # M37 and M38 both appear under the two catalog names for this printing.
                names = PEP_NAMES if r['index'] in (36, 37) else (after['name'],)
                for name in names:
                    with self.subTest(edition=name):
                        scope = [e for e in topic['editions'] if e['name'] == name
                                 and e['volume'] == after['volume'] and e.get('chapter') == after['chapter']
                                 and e.get('grade', topic['grade']) == r['grade']]
                        self.assertEqual(scope.count(dict(after, name=name)), 1)
                        actual = {qid for e in scope for qid in e.get('diagnostic_questions', [])}
                        self.assertEqual(actual, set(r['diagnostic_questions']))
                        if r['index'] in (36, 37):
                            self.assertEqual(len(scope), 1)
                source, number = leaf(r['reference'])
                page = int(r['printed'].split('–')[0])
                offset = 4 if r['edition'] == '人教版（2011课标）' and r['volume'] == '四年级上册' else (
                    5 if r['grade'] <= 6 else 7)
                self.assertEqual(number, page + offset)
                if r['hash_of'] == 'JPEG':
                    self.assertRegex(urlsplit(r['reference']).netloc, r'^r[123]-ndr\.ykt\.cbern\.com\.cn$')
                else:
                    self.assertIn(source, r['reader'])
                    self.assertTrue(r['reference'].endswith(f'#page={number}'))
                location = r['location'].replace(' ', '')
                expected = number if 'PDF文件第' in location else r['printed']
                self.assertIn(f'第{expected}页', location)
                self.assertTrue(r['evidence'].strip() and r['follow_up'].strip())

    def test_new_and_reused_questions(self):
        self.assertEqual(Counter(r['action'] for r in self.rows), {'新增': 9, '复用': 32})
        self.assertEqual({r['index'] for r in self.rows if r['action'] == '新增'}, ADDED)
        self.assertEqual(len(self.bank), 82)
        self.assertEqual(Counter(q['type'] for q in self.bank.values()), {'choice': 77, 'number': 5})
        answers = []
        for r in self.rows:
            key, ids = r['topic'], r['diagnostic_questions']
            topic = self.topics[key]
            fresh = r['index'] in ADDED
            with self.subTest(index=r['index']):
                self.assertEqual(len(ids), 2)
                if fresh:
                    record, = [s for s in self.extra if s['diagnostic_questions'] == ids]
                    for field in ('topic', 'grade', 'section', 'subject', 'same', 'cross'):
                        self.assertEqual(record[field], r[field])
                    expected = r['current']
                    if r['index'] == 36:
                        expected = dict(expected, name='／'.join(PEP_NAMES))
                    self.assertEqual(volume_page(record, topic, self.bank, self.standards), expected)
                else:
                    # A matching pair elsewhere in the topic, even in the same grade,
                    # is insufficient. The earlier entry must point to this exact leaf.
                    donors = [e for e in topic['editions'] if e != r['current']
                              and e['name'] == r['edition'] and e['volume'] == r['volume']
                              and e.get('grade', topic['grade']) == r['grade']
                              and e.get('diagnostic_questions') == ids
                              and leaf(e['reference']) == leaf(r['reference'])]
                    self.assertTrue(donors)
                    self.assertTrue(any(f"第{r['printed']}页" in e['location'].replace(' ', '') for e in donors))
                for i, qid in enumerate(ids):
                    q = self.bank[qid]
                    self.assertEqual((q['topic'], bool(q.get('transfer')), bool(q.get('textbook_only'))),
                                     (key, bool(i), fresh))
                    self.assertFalse(q.get('preview'))
                    self.assertTrue(q['prompt'].strip() and q['hint'].strip() and q['feedback'].strip())
                    if q['type'] == 'choice':
                        self.assertEqual(len(q['options']), len(set(q['options'])))
                        self.assertTrue(0 <= q['correct'] < len(q['options']))
                        answers.append((qid, q['options'][q['correct']]))
                    else:
                        answers.append((qid, (q['value'], q.get('unit', ''))))
                    if fresh:
                        self.assertIn('.r722-', qid)
                        self.assertEqual((q['type'], len(q['options'])), ('choice', 3))
        self.assertEqual(digest(answers), ANSWERS)

    def test_grade_standards_and_direct_links(self):
        # Review in a later grade may cite a prior learning stage. New earlier-grade
        # placements require exercise evidence suited to the grade of the book.
        self.assertEqual([(r['grade'], r['topic_grade']) for r in self.rows
                          if r['grade'] < r['topic_grade']], [(1, 2), (3, 5)])
        for r in self.rows:
            with self.subTest(index=r['index']):
                grade, section = r['grade'], r['section']
                self.assertIn(section, {s for _, s in shared_rows(self.standards, *r['diagnostic_questions'])})
                outcome, printed, direct = self.source_pages['数学', section]
                self.assertTrue(outcome.strip() and direct.endswith(f'#page={printed + 3}'))
                self.assertIn(f'印刷第{printed}', section)
                stage = '一二三四'.index(section[1]) + 1
                self.assertLessEqual(stage, min(4, (grade + 1) // 2))
                if r['index'] in ADDED:
                    self.assertEqual(stage, min(4, (grade + 1) // 2))
                for kind in ('same', 'cross'):
                    peer = self.topics[r[kind]]
                    self.assertTrue(1 <= peer['grade'] <= grade)
                    self.assertEqual(peer['subject'] == '数学', kind == 'same')
                    self.assertIn(frozenset((peer['id'], r['topic'])), self.edges)
                    for transfer in (False, True):
                        self.assertIn((peer['id'], transfer), self.ready)


if __name__ == '__main__':
    unittest.main()
