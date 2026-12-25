"""Check the R723 early math groups, including the four separate junior alternatives."""
from collections import Counter, defaultdict
import csv
import hashlib
import io
import json
import re
import unittest
from zipfile import ZipFile

from export_grade_practice import curriculum_entries, shared_rows, standard_rows
from grade_nine_routes import CONTENT, read


BATCH = CONTENT.parent / 'handoff/R724'
PRIOR = BATCH.parent / 'R723/Knowhow-R723-handoff.zip'
SOURCES = '41f5ea0f778a2647fb363420204da32a19aa3d982142357ac3caa870f9c14c48'
ANSWERS = '6831cd4c3370a0d748438470864cc4cd1c2514801ec7bc46a9f8acdf898d16a0'


def digest(rows):
    return hashlib.sha256(json.dumps(rows, sort_keys=True, separators=(',', ':')).encode()).hexdigest()


def teacher_rows(pack, name):
    with io.TextIOWrapper(pack.open(f'teacher/{name}.csv'), encoding='utf-8-sig') as f:
        return list(csv.reader(f))[1:]


def leaf(url):
    """Match a platform image and its PDF leaf by asset and file page, including the old PEP PDF."""
    if url.endswith('.jpg'):
        return re.search(r'/assets/([a-f0-9-]{36})\.t/', url)[1], int(url.rsplit('/', 1)[1][:-4])
    base, page = url.rsplit('#page=', 1)
    return base.rsplit('/', 1)[1], int(page)


def printed(location):
    return int(re.search(r'第\s*(\d+)\s*页', location)[1])


class MathAlignment(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = read(BATCH / 'math.json')
        cls.sources = read(BATCH / 'math-sources.json')
        cls.lessons = [r for r in read(BATCH / 'lessons.json') if r['topic'].startswith('math.')]
        cls.junior = {r['topic']: r for r in read(BATCH.parent / 'R721/math.json')}
        with ZipFile(PRIOR) as z:
            cls.before = {p[0]: p for p in teacher_rows(z, '分册选练')
                          if p[3] == '数学' and p[18] in ('按知识点查阅', '无义教条目')}
            cls.index = {code: (qid, state) for code, qid, state in teacher_rows(z, '逐题课标')}
        keys = {r['topic'] for r in cls.rows}
        for r in cls.rows:
            if r.get('alternative'):
                prior = cls.junior[r['alternative']]
                keys.update((prior['topic'], prior['same'], prior['cross']))
        cls.topics, cls.bank = {}, {}
        cls.edges, cls.active = set(), defaultdict(set)
        files = [CONTENT / 'curriculum.json']
        for pattern in ('math*.json', 'physics*.json'):
            files.extend(sorted((CONTENT / 'subjects').glob(pattern)))
        for path in files:
            data = read(path)
            cls.topics.update((t['id'], t) for t in data['topics'] if t['id'] in keys)
            for q in data['questions']:
                if q['topic'] in keys and not q.get('preview'):
                    cls.active[q['topic']].add(bool(q.get('transfer')))
                    if q['topic'].startswith('math.'):
                        cls.bank[q['id']] = q
            cls.edges.update(frozenset((e['prerequisite'], e['unlocks'])) for e in data['links']
                             if e['prerequisite'] in keys and e['unlocks'] in keys and e['reason'].strip())
        cls.evidence = standard_rows(cls.bank, {key: ['数学'] for key in keys})
        cls.pages = curriculum_entries()

    def check_pair(self, key, pair):
        self.assertEqual(len(pair), 2)
        for n, qid in enumerate(pair):
            q = self.bank[qid]
            self.assertEqual((q['topic'], bool(q.get('transfer'))), (key, bool(n)))
            self.assertTrue(all(q[k].strip() for k in ('prompt', 'hint', 'feedback')))

    def check_standard(self, pair, name):
        self.assertIn(name, {title for _, title in shared_rows(self.evidence, *pair)})
        outcome, first, direct = self.pages['数学', name]
        self.assertTrue(outcome.strip() and direct.endswith(f'#page={first + 3}'))

    def test_complete_baseline_and_book_pages(self):
        self.assertEqual(len(self.before), 17)
        self.assertEqual(len(self.rows), 14)
        self.assertEqual(len({tuple(r['questions']) for r in self.rows}), 14)
        self.assertCountEqual([g for r in self.rows for g in r['groups']], self.before.keys())
        self.assertCountEqual([r['group'] for r in self.sources], self.before.keys())
        self.assertEqual(digest(sorted(self.sources, key=lambda s: s['group'])), SOURCES)
        self.assertEqual(Counter(s['type'] for s in self.sources), {'JPEG': 13, 'PDF': 4})
        sources = {s['group']: s for s in self.sources}
        for r in self.rows:
            self.assertTrue(r['reason'].strip() and r['tip'].strip())
            self.check_pair(r['topic'], r['questions'])
            for group in r['groups']:
                with self.subTest(group=group):
                    p = self.before[group]
                    topic = self.topics[r['topic']]
                    self.assertEqual((p[1], p[12], int(p[14])), ('提前选练', r['topic'], topic['grade']))
                    self.assertEqual([self.index[code][0] for code in p[16:18]], r['questions'])
                    self.assertLess(int(p[2]), topic['grade'])
                    self.assertEqual(p[10], sources[group]['reference'])
                    entry, = [e for e in topic['editions']
                              if [e.get(k) for k in ('name', 'volume', 'unit', 'chapter')] == p[4:8]
                              and e.get('reference') == p[10] and e.get('grade', topic['grade']) == int(p[2])]
                    self.assertEqual(entry['diagnostic_questions'], r['questions'])
                    # R723 omitted the printed column on M0045 and M0047. The source
                    # location and image number independently retain the page.
                    number = printed(p[9])
                    self.assertEqual(printed(entry['location']), number)
                    offset = 5 if int(p[2]) <= 6 and '五四学制' not in p[4] else 7
                    self.assertEqual(leaf(p[10])[1], number + offset)
                    if group == 'M0013':
                        self.assertEqual(entry['band'], '初中')
                        self.assertIn('五四', r['tip'])
                    if group in ('M0011', 'M0012'):
                        self.assertEqual(entry['band'], '小学')
                        self.assertIn('提前选练', r['tip'])

    def test_compulsory_and_senior_evidence_stay_separate(self):
        additions, sections = set(), set()
        prior_status = {qid: state for qid, state in self.index.values()}
        for r in self.rows:
            with self.subTest(groups=r['groups']):
                key, pair = r['topic'], r['questions']
                if self.topics[key]['grade'] > 9:
                    self.assertEqual(r['section'], '')
                    self.assertTrue(r['alternative'])
                    for qid in pair:
                        self.assertFalse(self.evidence.get(qid))
                    continue
                self.assertNotIn('alternative', r)
                self.check_standard(pair, r['section'])
                stage = '第一学段' if self.before[r['groups'][0]][2] == '1' else '第四学段'
                self.assertTrue(r['section'].startswith(stage))
                sections.add(r['section'])
                for qid in pair:
                    if prior_status[qid] == '无题号登记':
                        additions.add(qid)
                    else:
                        self.assertEqual((qid, prior_status[qid]),
                                         ('math.parallelogram-opposite-edge-directions.q1', 'MS0009'))
        self.assertEqual((len(sections), len(additions)), (6, 19))

    def test_same_page_junior_alternatives_and_classroom_work(self):
        paired = {r['alternative']: r for r in self.rows if not r['section']}
        self.assertEqual((len(paired), sum(len(r['groups']) for r in paired.values())), (4, 6))
        self.assertCountEqual([r['topic'] for r in self.lessons], paired.keys())
        answers, prompts = [], set()
        for lesson in sorted(self.lessons, key=lambda x: x['topic']):
            key = lesson['topic']
            with self.subTest(topic=key):
                r, original = paired[key], self.junior[key]
                self.assertEqual((lesson['groups'], lesson['section']), (r['groups'], r['teaching_section']))
                self.assertEqual(lesson['section'], original['section'])
                ids = r['alternative_questions']
                self.assertEqual(ids, original['diagnostic_questions'])
                self.check_pair(key, ids)
                self.check_standard(ids, lesson['section'])
                t = self.topics[key]
                for group in r['groups']:
                    p = self.before[group]
                    self.assertEqual((t['band'], t['grade']), ('初中', int(p[2])))
                    self.assertEqual((original['edition'], original['volume']), (p[4], p[5]))
                    self.assertEqual(leaf(original['reference']), leaf(p[10]))
                    self.assertEqual(printed(p[9]), original['printed'])
                self.assertTrue(any(e.get('diagnostic_questions') == ids and e['name'] == original['edition']
                                    and e['volume'] == original['volume'] and e['reference'] == original['reference']
                                    and e.get('grade', t['grade']) == t['grade'] for e in t['editions']))
                for relation in ('same', 'cross'):
                    peer = original[relation]
                    self.assertIn(frozenset((key, peer)), self.edges)
                    self.assertEqual(self.topics[peer]['subject'] == '数学', relation == 'same')
                    self.assertLessEqual(self.topics[peer]['grade'], t['grade'])
                    self.assertEqual(self.active[peer], {False, True})
                self.assertIn(f"第{original['printed']}页", lesson['note'])
                for phase in ('basic', 'transfer'):
                    task = lesson[phase]
                    self.assertTrue(all(task[k].strip() for k in ('prompt', 'answer', 'explanation')))
                    prompts.add(task['prompt'])
                    answers.append((key, task['answer']))
        self.assertEqual(len(prompts), 8)
        self.assertTrue(prompts.isdisjoint(q['prompt'] for q in self.bank.values()))
        self.assertEqual(digest(answers), ANSWERS)


if __name__ == '__main__':
    unittest.main()
