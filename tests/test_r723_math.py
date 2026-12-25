"""Offline regression checks for the nine R722 math units skipped by early-grade selection."""
from collections import Counter, defaultdict
from hashlib import sha256
import json
import re
import unittest
from urllib.parse import urlsplit

from export_grade_practice import curriculum_entries, shared_rows, standard_rows
from grade_nine_routes import CONTENT, read


BATCH = CONTENT.parent / 'handoff/R723'
SOURCES = 'dca32153b3a756ccd91887fb5cb8c901b0961f5d9b97f3b4e023adf6545b66de'
LESSONS = 'cf6682e07a866aef948585b48cee0d2463ad59abea1bf91cff1b75be763ba079'
ANSWERS = {
    11: ('47 根，十位表示 40 根', '6 捆和 0 根散棒'),
    50: ('个位写 2，进 1', '十位算 3＋2＋1，得 62 张'),
    54: ('3 个十和 13 个一', '3 满盒和 5 支散笔'),
    89: ('每袋有 4 颗', '甲每人 4 朵，乙扎成 4 束'),
    90: ('够用 3 个整天，还剩 2 张', '甲能吃 6 天，乙每天吃 6 根'),
    133: ('7＋6＝13', '6＋8＝14，少算 1 个，应剩 7 个'),
    225: ('前一个先算 4×5，后一个先算 28－4', '改成（18＋12）÷6，先合计再平均分'),
    259: ('每行6个，排4行', 22),
    369: ('6/9', '4/10'),
}
# The two corrected pages reach an age-appropriate cross-subject activity via another math topic.
VIA = {
    259: ('math.pep3b-rectangle-perimeter', 'arts.sketch-a-functional-improvement-with-a-measurable-constraint'),
    369: ('math.fraction-numerator-counting-unit', 'it.choose-a-part-to-whole-display'),
}


def digest(data):
    return sha256(json.dumps(data, sort_keys=True, separators=(',', ':')).encode()).hexdigest()


def chapter_pool(topic, entry):
    """An exact chapter with a question list takes priority over the broader unit."""
    ids = set()
    for e in topic['editions']:
        if any(e.get(k) != entry[k] for k in ('name', 'volume', 'chapter')):
            continue
        grade = e.get('grade', topic['grade'])
        low, high = e.get('grade_range', (grade, grade))
        if low <= entry['grade'] <= high and e.get('band', '小学') == '小学':
            ids.update(e.get('diagnostic_questions', []))
    return ids


class MathUnits(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = sorted(read(BATCH / 'math.json'), key=lambda r: r['id'])
        ids = {qid for r in cls.rows for qid in r['current']['diagnostic_questions']}
        keys = {r['topic'] for r in cls.rows} | {r['lesson']['topic'] for r in cls.rows}
        peers = keys | {via for via, cross in VIA.values()}
        cls.topics, cls.bank, cls.grades = {}, {}, {}
        cls.neighbors, cls.ready = defaultdict(set), defaultdict(set)
        for path in [CONTENT / 'curriculum.json', *sorted((CONTENT / 'subjects').glob('*.json'))]:
            data = read(path)
            for t in data['topics']:
                cls.grades[t['id']] = (t['subject'], t['grade'])
                if t['id'] in keys:
                    cls.topics[t['id']] = t
            for q in data['questions']:
                if not q.get('preview'):
                    cls.ready[q['topic']].add(bool(q.get('transfer')))
                if q['id'] in ids or '.r723-unit-' in q['id'] and q['topic'].startswith('math.'):
                    cls.bank[q['id']] = q
            for link in data['links']:
                a, b = link['prerequisite'], link['unlocks']
                if (a in peers or b in peers) and link['reason'].strip():
                    cls.neighbors[a].add(b)
                    cls.neighbors[b].add(a)
        cls.standards = standard_rows(cls.bank, {k: ['数学'] for k in keys})
        cls.source_pages = curriculum_entries()

    def test_sources_and_corrected_placements(self):
        self.assertEqual([r['id'] for r in self.rows], sorted(ANSWERS))
        self.assertEqual(Counter(r['grade'] for r in self.rows), {1: 4, 2: 2, 3: 2, 5: 1})
        self.assertEqual(len({r['sha256'] for r in self.rows}), 7)
        self.assertEqual(digest([(r['id'], r['topic'], r['original'], r['sha256'])
                                 for r in self.rows]), SOURCES)
        for r in self.rows:
            with self.subTest(id=r['id']):
                before, after = r['original'], r['current']
                old, target = self.topics[r['topic']], self.topics[r['lesson']['topic']]
                self.assertEqual((old['title'], old['grade']), (r['title'], r['topic_grade']))
                self.assertEqual((r['grade'], r['scope']['mode']), (old['grade'] - 1, 'skipped'))
                self.assertNotIn(before, old['editions'])
                self.assertEqual(target['editions'].count(after), 1)
                for field in ('name', 'volume', 'grade', 'unit'):
                    self.assertEqual(before[field], after[field])
                source = urlsplit(before['reference'])
                self.assertEqual(urlsplit(after['reference']).path, source.path)
                for entry in (before, after):
                    self.assertRegex(entry['reference'], r'^https://r[123]-ndr\.ykt\.cbern\.com\.cn/')
                    page = int(re.search(r'第\s*(\d+)\s*页', entry['location'])[1])
                    self.assertTrue(source.path.endswith(f'/transcode/image/{page + 5}.jpg'))
                if r['id'] in VIA:
                    self.assertNotEqual(old['id'], target['id'])
                    self.assertFalse(any(urlsplit(e.get('reference', '')).path == source.path
                                         for e in old['editions']))
                    # Removing the wrong page must not remove the original topic's correct page.
                    kept = 64 if r['id'] == 259 else 77
                    self.assertTrue(any(e['volume'] == before['volume'] and e['name'] == before['name']
                                        and f'第{kept}页' in e['location'].replace(' ', '')
                                        and e.get('diagnostic_questions') for e in old['editions']))
                else:
                    self.assertEqual(old['id'], target['id'])
                    expected = dict(before, chapter=before['unit'],
                                    diagnostic_questions=after['diagnostic_questions'])
                    if r['id'] == 133:
                        self.assertIn('延伸', after['location'])
                        self.assertIn('延伸', r['lesson']['note'])
                        expected['location'] = after['location']
                    self.assertEqual(after, expected)
                names = [after['name']]
                if r['id'] == 369:
                    names.append('人教版（2011课标）')
                for name in names:
                    selected = dict(after, name=name)
                    self.assertEqual(target['editions'].count(selected), 1)
                    self.assertEqual(chapter_pool(target, selected), set(after['diagnostic_questions']))

    def test_selected_pairs_and_written_exercises(self):
        self.assertEqual(len(self.bank), 18)
        self.assertEqual(len({q['prompt'] for q in self.bank.values()}), 18)
        self.assertEqual(digest([r['lesson'] for r in self.rows]), LESSONS)
        prompts = set()
        for r in self.rows:
            with self.subTest(id=r['id']):
                lesson, ids = r['lesson'], r['current']['diagnostic_questions']
                self.assertEqual(lesson['id'], r['id'])
                self.assertTrue(lesson['note'].strip())
                self.assertEqual(len(ids), 2)
                for n, phase in enumerate(('basic', 'transfer')):
                    task, q = lesson[phase], self.bank[ids[n]]
                    self.assertTrue(all(task[k].strip() for k in ('prompt', 'answer', 'explanation')))
                    prompts.add(task['prompt'])
                    self.assertEqual((q['topic'], bool(q.get('transfer'))), (lesson['topic'], bool(n)))
                    self.assertFalse(q.get('preview'))
                    self.assertTrue(all(q[k].strip() for k in ('prompt', 'hint', 'feedback')))
                    if r['id'] not in VIA:
                        self.assertEqual(q['id'], f"{q['topic']}.r723-unit-{r['id']}-{phase}")
                        self.assertTrue(q['textbook_only'])
                    else:
                        self.assertNotIn('.r723-unit-', q['id'])
                    if r['id'] == 259 and n == 1:
                        self.assertEqual((q['type'], q['value'], q['tolerance']), ('number', ANSWERS[259][1], 0))
                    else:
                        self.assertEqual((q['type'], len(q['options']), len(set(q['options']))), ('choice', 3, 3))
                        self.assertIn(q['correct'], range(3))
                        self.assertEqual(q['options'][q['correct']], ANSWERS[r['id']][n])
        self.assertEqual(len(prompts), 18)

    def test_book_stage_and_peer_routes(self):
        for r in self.rows:
            with self.subTest(id=r['id']):
                topic, grade = r['lesson']['topic'], r['grade']
                shared = shared_rows(self.standards, *r['current']['diagnostic_questions'])
                self.assertIn(r['section'], {name for _, name in shared})
                stage = '一二三'[(grade - 1) // 2]
                self.assertTrue(r['section'].startswith(f'第{stage}学段'))
                outcome, printed, direct = self.source_pages['数学', r['section']]
                self.assertTrue(outcome.strip() and direct.endswith(f'#page={printed + 3}'))

                def available(key, same):
                    subject, level = self.grades[key]
                    return (1 <= level <= grade and (subject == '数学') == same
                            and self.ready[key] == {False, True})

                if r['id'] in VIA:
                    via, cross = VIA[r['id']]
                    self.assertIn(via, self.neighbors[topic])
                    self.assertIn(cross, self.neighbors[via])
                    self.assertTrue(available(via, True) and available(cross, False))
                else:
                    for same in (True, False):
                        self.assertTrue(any(available(k, same) for k in self.neighbors[topic]))


if __name__ == '__main__':
    unittest.main()
