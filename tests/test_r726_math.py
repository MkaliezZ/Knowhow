"""Check the nine R725 math selectors which skipped their earlier-grade topics."""
import csv
import hashlib
import io
import json
import re
import unittest
from zipfile import ZipFile

from export_grade_practice import curriculum_entries, shared_rows, standard_rows
from grade_nine_routes import CONTENT, edition_evidence, read
from grade_stage import reference_level
from page_reference import page_numbers


BATCH = CONTENT.parent / 'handoff/R726'
PRIOR = BATCH.parent / 'R725/Knowhow-R725-index.zip'
SOURCES = '24a978740c964eb6eb0bf992deb12a54ecba5c7d431254785335d3e85dc5c2f9'
PRINTED = {158: 22, 186: 9, 432: 20, 1567: 37, 410: 88, 430: 12, 1427: 101, 444: 113, 445: 30}
MOVED = {
    430: 'math.find-when-a-group-ticket-costs-less-as-the-child-to-adult-mix-changes',
    1427: 'math.random-repeated-results-data-tendency-limits',
}


def rows(archive, filename):
    with io.TextIOWrapper(archive.open('math/' + filename), encoding='utf-8-sig') as stream:
        return list(csv.reader(stream))[1:]


def book(row):
    return row[10], row[1], row[2], row[3]  # topic, selected grade, edition, volume


def answer(q):
    return q['options'][q['correct']] if q['type'] == 'choice' else q['value']


class MathSelectors(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(PRIOR) as archive:
            bare = rows(archive, '未单列题号.csv')
            paired = rows(archive, '有题号.csv')
        # A younger grade can only use a matching book placement, never
        # the ordinary bank of a later grade. Check both selectors.
        cls.before, cls.long = {}, {}
        for i, old in enumerate(bare):
            if int(old[1]) >= int(old[12]):
                continue
            same = [p for p in paired if book(p) == book(old)]
            if any(old[4] in p[4:6] for p in same):
                continue
            cls.before[i] = old
            cls.long[i], = [p for p in same if old[5] in p[4:6]]
        cls.rows = read(BATCH / 'math.json')
        cls.by_index = {r['index']: r for r in cls.rows}
        keys = {r[k] for r in cls.rows for k in ('topic', 'target')}
        cls.topics, cls.bank, cls.new = {}, {}, set()
        for path in ('curriculum.json', 'subjects/math.json'):
            data = read(path)
            cls.topics.update((t['id'], t) for t in data['topics'] if t['id'] in keys)
            cls.bank.update((q['id'], q) for q in data['questions']
                            if q['topic'] in keys and not q.get('preview'))
            cls.new.update(q['id'] for q in data['questions']
                           if q['topic'].startswith('math.') and '.r726-' in q['id'])
        cls.direct = standard_rows(cls.bank, {key: ['数学'] for key in keys})
        cls.entries = curriculum_entries()

    def test_all_skipped_units_now_have_an_exact_chapter(self):
        self.assertEqual(self.before.keys(), PRINTED.keys())
        self.assertCountEqual([r['index'] for r in self.rows], self.before.keys())
        manifest = sorted((r['index'], r['topic'], r['n'], r['original'], r['reference'], r['sha256'])
                          for r in self.rows)
        data = json.dumps(manifest, sort_keys=True, separators=(',', ':')).encode()
        self.assertEqual(hashlib.sha256(data).hexdigest(), SOURCES)
        for i, r in self.by_index.items():
            with self.subTest(index=i):
                old, page = r['original'], r['current']
                key, grade = r['target'], old['grade']
                prior = self.before[i]
                origin = self.topics[r['topic']]
                self.assertEqual((prior[10], int(prior[12])), (r['topic'], origin['grade']))
                self.assertEqual(prior[1:6], [str(grade), old['name'], old['volume'], old['unit'], old['chapter']])
                self.assertEqual(prior[7:10], [old['location'], old['reference'], old['reader']])
                self.assertLess(grade, origin['grade'])
                self.assertNotIn(old, origin['editions'])
                self.assertEqual(key, MOVED.get(i, r['topic']))
                t = self.topics[key]
                self.assertEqual(t['subject'], '数学')
                self.assertEqual(t['grade'], grade if i in MOVED else origin['grade'])
                if i not in MOVED:
                    self.assertEqual(r['target_n'], r['n'])
                self.assertEqual(t['editions'][r['target_n']], page)
                self.assertEqual([e for e in t['editions'] if e['name'] == old['name']
                                  and e['volume'] == old['volume'] and e.get('grade', t['grade']) == grade
                                  and e.get('chapter') == old['unit']], [page])
                self.assertEqual(page['unit'], old['chapter'])
                self.assertEqual(page.get('band', t['band']), '小学')
                self.assertTrue(r['note'].strip())
                self.assertEqual(page['reference'], old['reference'])
                self.assertEqual(page_numbers(page)[0], str(PRINTED[i]))
                # The PDF leaf and the JPEG refer to the same asset. For 摸球与记录
                # file page 106 is printed page 101, not the two-box exercise.
                asset = old['reference'].split('/pdf/')[1].split('#')[0]
                leaf = PRINTED[i] + 5
                self.assertTrue(old['reference'].endswith(f'#page={leaf}'))
                self.assertIn(f'/assets/{asset}.t/', r['reference'])
                self.assertTrue(r['reference'].endswith(f'/transcode/image/{leaf}.jpg'))

    def test_long_titles_and_separate_grade_two_exercise(self):
        for i, r in self.by_index.items():
            with self.subTest(index=i):
                prior, key = self.long[i], r['topic']
                anchor, = [e for e in self.topics[key]['editions']
                           if [e['name'], e['volume'], e.get('unit'), e.get('chapter')] == prior[2:6]
                           and str(e.get('grade', self.topics[key]['grade'])) == prior[1]]
                self.assertEqual(anchor['reference'], prior[8])
                self.assertEqual(page_numbers(anchor)[0], prior[6])
                pair = r['current']['diagnostic_questions']
                previous = prior[15:17]
                self.assertEqual(anchor['diagnostic_questions'], pair if i == 186 else previous)
                if i == 158:
                    self.assertEqual(pair, previous)
                elif i in MOVED:
                    self.assertTrue(set(pair).isdisjoint(previous))
                else:
                    self.assertEqual(pair[0], previous[0])
                    self.assertNotEqual(pair[1], previous[1])
                if i == 1427:
                    self.assertEqual(page_numbers(anchor), ('106', '111'))
                    for box in ('甲盒', '乙盒'):
                        self.assertIn(box, self.bank[previous[1]]['prompt'])
        r = self.by_index[186]
        key, pair = r['target'], r['current']['diagnostic_questions']
        t = self.topics[key]
        self.assertEqual(t['grade'], 2)
        grade_one = [e for e in t['editions'] if e.get('grade') == 1]
        self.assertTrue(any(e.get('reference') == r['reference'] for e in grade_one))
        self.assertTrue(any(e.get('reference') == r['original']['reference'] for e in grade_one))
        old = key + '.q2'
        self.assertEqual(self.long[186][16], old)
        for e in grade_one:
            self.assertNotIn(old, e.get('diagnostic_questions', []))
        q = self.bank[old]
        self.assertEqual((q['topic'], q['transfer']), (key, True))
        self.assertFalse(q.get('textbook_only'))
        self.assertIn('28＋49', q['prompt'])
        self.assertEqual(answer(q), '先前已多加1，最后还应减1')
        self.assertIn(r['section'], {s for _, s in shared_rows(self.direct, key + '.q1', old)})
        self.assertNotIn((old, r['section']), edition_evidence())
        for qid in pair:
            values = re.findall(r'\d+', self.bank[qid]['prompt'])
            self.assertIn('9', values)
            self.assertLessEqual(max(map(int, values)), 20)

    def test_questions_outcomes_and_answers(self):
        adults = min(a for a in range(13) if a * 15 + (12 - a) * 5 > 12 * 10)
        expected = {
            158: ('4＋3＝2＋5', 6 + 3 - 4),
            186: ('还回1个', f'放回 1 颗，剩 {13 - 9} 颗'),
            432: ('4 盘', f'补 {5 * 3 - 13} 张蓝纸'),
            1567: ('还要查两把秤的一斤各合多少克。', f'2 斤还多 {2 * (600 - 500)} 克'),
            410: ('5 个', f'60÷4＝{(15 + 0 + 21 + 24) // 4}（页）'),
            430: (f'团体票省 {6 * 18 + 4 * 8 - 10 * 12} 元', f'{adults} 名'),
            1427: ('盒中红球可能比黄球多', '按原来的方法多摸几轮，分颜色记录每轮的结果'),
            444: ('蓝色', '仍然相同，因为两种颜色各占半个转盘'),
            445: ('8 倍', f'{2 ** 3 - 1} 倍'),
        }
        seen = set()
        for i, r in self.by_index.items():
            with self.subTest(index=i):
                pair = r['current']['diagnostic_questions']
                self.assertEqual(len(pair), 2)
                self.assertEqual(tuple(answer(self.bank[q]) for q in pair), expected[i])
                for mode, qid in enumerate(pair):
                    q = self.bank[qid]
                    self.assertEqual((q['topic'], bool(q.get('transfer'))), (r['target'], bool(mode)))
                    self.assertTrue(all(q[k].strip() for k in ('prompt', 'hint', 'feedback')))
                    if qid in self.new:
                        suffix = 'transfer' if mode else 'basic'
                        self.assertEqual(qid, f"{r['target']}.r726-p{PRINTED[i]}-{suffix}")
                        self.assertTrue(q['textbook_only'])
                        self.assertEqual(q['type'], 'choice')
                        self.assertEqual((len(q['options']), len(set(q['options']))), (3, 3))
                        self.assertIn(q['correct'], range(len(q['options'])))
                        seen.add(qid)
                self.assertIn(r['section'], {s for _, s in shared_rows(self.direct, *pair)})
                self.assertTrue(r['section'].startswith(reference_level('数学', r['current']['grade'])))
                outcome, printed, link = self.entries['数学', r['section']]
                self.assertTrue(outcome.strip() and link.endswith(f'#page={printed + 3}'))
        self.assertEqual(seen, self.new)
        self.assertEqual(len(seen), 10)


if __name__ == '__main__':
    unittest.main()
