"""Regressions for the textbook questions that used a separate standards pair in R687."""
from collections import Counter
import hashlib
import json
from pathlib import Path
import runpy
import unittest
from zipfile import ZipFile

from export_grade_practice import curriculum_entries, curriculum_guide

ROOT = Path(__file__).resolve().parents[1]
BATCH = ROOT / 'handoff/R688'
VERIFY = runpy.run_path(str(BATCH / 'verify.py'))


def read(path):
    return json.loads(path.read_bytes())


class ReviewedPairs(unittest.TestCase):
    def test_yilin_extension_reuses_page_without_adding_a_publisher_lesson(self):
        page, = [p for p in read(BATCH / 'pages.json') if p['name'].startswith('译林版')]
        parent, suffix, extension = page['unit'].rpartition(' · ')
        self.assertEqual((parent, suffix, extension), ('附录语法复查', ' · ', '原创迁移练习'))
        pack = read(ROOT / 'content/subjects/english-junior-grade9.json')
        placements = [(t['id'], e) for t in pack['topics'] for e in t.get('editions', [])
                      if e['name'] == page['name'] and e['volume'] == page['volume']
                      and e.get('reference') == page['reference'] and e.get('grade') == page['grade']]
        self.assertTrue(any(e.get('unit') == parent and len(e.get('diagnostic_questions', [])) == 2
                            for _, e in placements))
        extra, = [e for topic, e in placements if topic == page['topic'] and e.get('unit') == page['unit']]
        self.assertIn('原创迁移练习：', extra['location'])
        self.assertEqual(extra['diagnostic_questions'], page['questions'])

    def test_grade_guide_uses_recorded_pages_and_keeps_observations_separate(self):
        entries = curriculum_entries()
        for key, page in [(('数学', '第四学段 · 图形与几何 · 内容要求 2. 图形的变化（5）图形的投影③ · 印刷第69页'), 69),
                          (('英语', '附录 3 第 137 页 · 不规则动词 · write'), 137),
                          (('英语', '三级 表9 语音知识 5'), 19)]:
            self.assertEqual(entries[key][1], page)
            self.assertTrue(entries[key][2].endswith(f'.pdf#page={page + 3}'))
        sheet = [[], ['a', '问候', 'q1', 'q2', '预备级课堂观察', '预备级 表21 说唱 2', 'p1', 'p2'],
                 ['b', '拼读', 'q3', 'q4', '教材两题同条登记', '三级 表9 语音知识 5', 'q3', 'q4']]
        _, prep, reading = curriculum_guide('英语', sheet, entries, {'a': {'observable': '听完后回应'}})
        self.assertEqual(prep[5], 35)
        self.assertEqual(prep[7:], ['p1', 'p2', '听完后回应'])
        self.assertEqual(reading[7:], ['q3', 'q4', ''])

    def test_retain_textbook_questions_and_original_standard_evidence(self):
        with ZipFile(ROOT / 'handoff/R687/Knowhow-R687-grades-1-9.zip') as z:
            previous = {r[0]: (r[2:4], r[5], r[6:8])
                        for n in z.namelist() if n.endswith('/同页课标.csv')
                        for r in VERIFY['table'](z, n[:-4]) if r[4] == '另用登记题组'}
        records = VERIFY['reviewed']()
        self.assertEqual({p['topic']: (p['questions'], p['prior_section'], p['prior_questions'])
                          for p in records}, previous)
        self.assertEqual(Counter(p['subject'] for p in records), {'数学': 405, '英语': 23})
        self.assertEqual(Counter(p['subject'] for p in records if p['section'] != p['prior_section']),
                         {'数学': 48, '英语': 11})
        self.assertTrue(all(p['note'].strip() for p in records))

    def test_current_pages_and_eligible_peers(self):
        pages = read(BATCH / 'pages.json')
        records = VERIFY['reviewed']()
        targets = {p['topic'] for p in pages + records}
        wanted = {p['topic']: [(p['same'], True), (p['cross'], False)] for p in pages}
        wanted.update({p['topic']: [(p['new_cross'], False)] for p in records if 'new_cross' in p})
        peers = {k for expected in wanted.values() for k, _ in expected}
        topics, questions, links = {}, {}, {}
        content = ROOT / 'content'
        for path in [content / 'curriculum.json', *sorted((content / 'subjects').glob('*.json'))]:
            pack = read(path)
            topics.update({t['id']: t for t in pack['topics'] if t['id'] in targets or t['id'] in peers})
            questions.update({q['id']: q for q in pack['questions'] if q['topic'] in targets})
            links.update({(e['prerequisite'], e['unlocks']): e for e in pack['links']
                          if e['unlocks'] in wanted and e['reason'].strip()})
        standards = {(source, r['section']): r for name in ('math', 'english')
                     for source, rows in read(content / f'standards/{name}.json').items()
                     for r in rows}
        inventory = read(content / 'standards/english-inventory.json')['en-comp-2025']['items']
        ranges = {r['section']: r['grade_range'] for r in inventory if 'grade_range' in r}
        for p in pages + records:
            key = p['topic']
            with self.subTest(topic=key):
                topic = topics[key]
                for field in ('subject', 'grade', 'title'):
                    self.assertEqual(topic[field], p[field])
                if p['subject'] == '英语':
                    lo, hi = ranges[p['section']]
                    self.assertTrue(lo <= p['grade'] <= hi, p['section'])
                self.assertTrue(any(e.get('reference') == p['reference']
                                    and e.get('diagnostic_questions') == p['questions']
                                    and e.get('grade', topic['grade']) == p['grade']
                                    and all(e.get(k) == p[k] for k in ('name', 'volume', 'unit', 'chapter'))
                                    for e in topic['editions']))
                for prefix in ('', 'prior_') if 'prior_section' in p else ('',):
                    row = standards[p['standard'], p[prefix + 'section']]
                    self.assertIn(key, row['topics'])
                    for i, qid in enumerate(p[prefix + 'questions']):
                        self.assertIn(qid, row['questions'])
                        q = questions[qid]
                        self.assertEqual((q['topic'], q.get('transfer', False)), (key, bool(i)))
                        self.assertFalse(q.get('preview'))
                for peer, same in wanted.get(key, []):
                    self.assertEqual(links[peer, key]['strength'], 'helpful')
                    self.assertEqual(topics[peer]['subject'] == topic['subject'], same)
                    self.assertLessEqual(topics[peer]['grade'], topic['grade'])

    def test_worksheets_and_index(self):
        state = read(BATCH / 'state.json')
        for name, expected in state['sha256'].items():
            if name.endswith(('-core-nine.zip', '-practice.zip')):
                continue
            self.assertEqual(hashlib.sha256((BATCH / name).read_bytes()).hexdigest(), expected)
        VERIFY['verify'](BATCH / 'Knowhow-R688-handoff.zip',
                         grades=BATCH / 'Knowhow-R688-grades-1-9.zip',
                         routes=BATCH / 'Knowhow-R688-grade-routes.zip')
