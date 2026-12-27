"""Check the R750 one-hop review archive and the single rain-gauge registration."""
from collections import Counter, defaultdict
from hashlib import sha256
import json
from pathlib import Path
from runpy import run_path
import unittest

from page_reference import has_page
from r761_placements import before_r777


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R750'
CONTENT = ROOT / 'content'

# Recommended year, then (topic year, book year, printed page) for each side.
PAGES = {
    'V041': (12, (12, 12, 103), (4, 4, 10)),
    'V042': (12, (12, 12, 13), (5, 6, 56)),
    'V044': (12, (11, 11, 60), (9, 9, 66)),
    'V048': (12, (12, 12, 77), (9, 9, 85)),
    'V049': (12, (12, 12, 43), (9, 9, 114)),
    'V147': (2, (2, 1, 35), (2, 2, 34)),
    'V148': (2, (2, 2, 14), (2, 2, 57)),
    'V151': (2, (1, 1, 59), (2, 2, 99)),
    'V166': (4, None, (2, 2, 26)),
    'V170': (4, None, (3, 3, 84)),
    'V175': (6, (4, 4, 61), None),
    'V176': (6, None, (6, 6, 33)),
    'V177': (6, (6, 6, 57), (6, 6, 38)),
    'V178': (2, (2, 1, 40), (1, 1, 55)),
}


def read(path):
    return json.loads(path.read_bytes())


def digest(value):
    # Canonical JSON from R749 (5c49f6bc). Tests need no Git history or network.
    return sha256(json.dumps(value, ensure_ascii=False, sort_keys=True,
                             separators=(',', ':')).encode()).hexdigest()


class R750Routes(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = read(HERE / 'alternates.json')
        cls.archive = read(HERE / 'routes.json')
        cls.routes = {r['id']: r for r in cls.archive}
        cls.main = {r['id']: r for r in cls.rows}
        cls.pairs = {(r['id'], side): r[side] for r in cls.archive
                     for side in ('same', 'cross') if r[side]}
        keys = {r['topic'] for r in cls.rows + list(cls.pairs.values())}
        ids = {qid for p in cls.pairs.values() for qid in p['questions']}
        cls.topics, cls.bank, cls.edges, cls.standards = {}, {}, defaultdict(list), {}
        for subject in ('science', 'geography', 'chemistry', 'chinese', 'civics'):
            pack = read(CONTENT / 'subjects' / f'{subject}.json')
            cls.topics.update((t['id'], t) for t in pack['topics'] if t['id'] in keys)
            cls.bank.update((q['id'], q) for q in pack['questions'] if q['id'] in ids)
            for edge in pack['links']:
                a, b = edge['prerequisite'], edge['unlocks']
                if a in keys and b in keys:
                    cls.edges[a, b].append(edge)
            del pack
            cls.standards.update(read(CONTENT / 'standards' / f'{subject}.json'))

    def test_rebuild_and_seven_new_edges(self):
        self.assertEqual(run_path(str(HERE / 'routes.py'))['build'](self.rows), self.archive)
        self.assertCountEqual((r['id'] for r in self.rows), PAGES.keys())
        self.assertCountEqual((r['id'] for r in self.archive), PAGES.keys())
        new = read(HERE / 'links.json')
        expected = [(self.pairs[code, 'cross']['topic'], self.main[code]['topic'])
                    for code in ('V041', 'V042', 'V044', 'V048', 'V049', 'V166')]
        # This direct science-to-geography edge is retained, but V044 uses
        # chemistry in its worksheet so it cannot repeat V166's main questions.
        expected.append((self.main['V166']['topic'], self.main['V044']['topic']))
        self.assertCountEqual(((e['prerequisite'], e['unlocks']) for e in new), expected)
        for edge in new:
            a, b = edge['prerequisite'], edge['unlocks']
            self.assertEqual(self.edges[a, b], [edge])
            self.assertNotEqual(self.topics[a]['subject'], self.topics[b]['subject'])
            self.assertLessEqual(self.topics[a]['grade'], self.topics[b]['grade'])
            self.assertEqual(edge['strength'], 'helpful')
            self.assertTrue(edge['reason'].strip())
        self.assertEqual(sum(p['link'] in new for p in self.pairs.values()), 6)

    def test_grade_page_direct_link_and_joint_clause(self):
        # These two historical routes linked to the entire geography PDF.
        # Verify both the exported source and the more precise live page.
        geography = read(CONTENT / 'curriculum.json')['sources']['moe-senior-geography-2025']['url']
        new_pages = {('V044', 'same'): 15, ('V049', 'same'): 22}
        self.assertEqual(Counter(side for _, side in self.pairs), {'same': 11, 'cross': 13})
        prior = 0
        for code, (year, same, cross) in PAGES.items():
            main, route = self.main[code], self.routes[code]
            self.assertEqual((route['topic'], route['questions']), (main['topic'], main['questions']))
            self.assertEqual(route['review_grade'], year)
            self.assertEqual(year, max(main['grade'], self.topics[main['topic']]['grade']))
            for side, target in [('same', same), ('cross', cross)]:
                with self.subTest(code=code, side=side):
                    peer = route[side]
                    if target is None:
                        self.assertIsNone(peer)
                        continue
                    self.assertEqual((peer['topic_grade'], peer['grade'], peer['printed']), target)
                    topic = self.topics[peer['topic']]
                    self.assertEqual((topic['grade'], topic['subject']), (target[0], peer['subject']))
                    self.assertEqual(peer['subject'] == main['subject'], side == 'same')
                    self.assertLessEqual(max(topic['grade'], peer['end_grade']), year)
                    edge = peer['link']
                    a, b = edge['prerequisite'], edge['unlocks']
                    self.assertEqual({a, b}, {main['topic'], topic['id']})
                    self.assertEqual(self.edges[a, b], [edge])
                    prior += a == topic['id']
                    ids = set(peer['questions'])
                    fields = ('name', 'volume', 'chapter', 'reference', 'location', 'grade')
                    editions = before_r777(topic) if peer['reference'].startswith(
                        'https://www.dljs.net/uploads/allimg/rjxx') else topic['editions']
                    book, = [e for e in editions if all(e.get(k) == peer[k] for k in fields)
                             and ids <= set(e.get('diagnostic_questions', []))]
                    self.assertTrue(has_page(book))
                    self.assertEqual(peer['end_grade'], book['grade'])
                    self.assertRegex(book['location'], rf'^(?:教材)?印刷第\s*{target[2]}\s*页')
                    clause, = [c for c in self.standards[peer['standard']]
                               if c['section'] == peer['section'] and topic['id'] in c['topics']
                               and ids <= set(c.get('questions', []))]
                    self.assertFalse(clause.get('preparation_only'))
                    self.assertTrue(peer['standard'].endswith('-2025'))
                    if (code, side) in new_pages:
                        page = new_pages[code, side]
                        self.assertEqual(peer['standard_reference'], geography)
                        self.assertEqual(clause['printed_pages'], [page])
                        self.assertTrue(clause['reference'].endswith(f'#page={page + 3}'))
                    elif clause.get('reference'):
                        self.assertEqual(peer['standard_reference'], clause['reference'])
        self.assertEqual(prior, 18)

    def test_original_question_ids_figures_and_numeric_units(self):
        main = {q for r in self.rows for q in r['questions']}
        self.assertEqual((len(main), len(self.bank)), (28, 48))
        self.assertTrue(main.isdisjoint(self.bank))
        self.assertEqual(digest(sorted(self.bank)),
                         'ed3bb2cf5837ebde07a5362615f4d08eb6869cb79722ddeaf9bff48c3e410332')
        figures = {}
        for key, peer in self.pairs.items():
            basic, transfer = [self.bank[q] for q in peer['questions']]
            self.assertEqual((basic['transfer'], transfer['transfer']), (False, True))
            self.assertEqual({basic['topic'], transfer['topic']}, {peer['topic']})
            self.assertEqual(peer['figures'], [q['id'] for q in (basic, transfer) if q.get('figure')])
            for q in (basic, transfer):
                if q.get('figure'):
                    figures[key] = [m['text'] for m in q['figure']['marks'] if m['type'] == 'label']
                if key == ('V044', 'cross'):
                    value, unit = (70 + 90 - 20, '万吨') if q['transfer'] else (32 + 18, '万立方米')
                    self.assertEqual((q['type'], q['value'], q['unit']), ('number', value, unit))
                else:
                    self.assertEqual(q['type'], 'choice')
                    self.assertIn(q['correct'], range(len(q['options'])))
        self.assertEqual(figures, {('V042', 'same'): ['陡沟', '扇顶', '旧中心线', '低槽', '低槽', '主河'],
                                   ('V175', 'same'): ['A', 'B', '海']})

    def test_v041_adds_existing_book_pair_to_second_stage_weather(self):
        row, = read(HERE / 'registration.json')
        peer = self.pairs['V041', 'cross']
        topic = 'science.interval-rain-depth-after-a-gauge-reset'
        pair = [f'{topic}.pep-hubei-g4l-2017-p10-{role}' for role in ('basic', 'transfer')]
        self.assertEqual((row['id'], row['topic'], row['questions']), ('V041', topic, pair))
        for field in ('subject', 'topic', 'questions', 'grade', 'printed', 'reference', 'standard', 'section'):
            self.assertEqual(row[field], peer[field])
        self.assertEqual((row['grade'], row['printed'], row['leaf']), (4, 10, 13))
        self.assertEqual((peer['name'], peer['volume']), ('人教/鄂教版（2017课标）', '四年级下册'))
        self.assertIn('印刷第10页（PDF文件第13页）', peer['location'])
        self.assertTrue(row['reference'].endswith('#page=13'))
        self.assertEqual(row['standard'], 'moe-science-2025')
        self.assertEqual(row['section'], '第二学段 · 印刷第79页 · 地球系统：读取温度、风向、风力及降水量的记录')
        clause, = [c for c in self.standards[row['standard']] if c['section'] == row['section']]
        self.assertEqual(clause['questions'][-4:], [topic + '.q1', topic + '.q2', *pair])
        before = dict(clause, questions=clause['questions'][:-2])
        self.assertEqual(before.pop('printed_pages'), [79])  # structured in R759
        self.assertEqual(digest(before), '578495c4ff7396c971f01f427aed368dba4d1e2e986d442417d9f21b0d1d0dba')
        for key, depth in zip(pair, (19 - 7, 10 - 4 + 9), strict=True):
            question = self.bank[key]
            self.assertIs(question['textbook_only'], True)
            self.assertEqual(question['options'][question['correct']], f'{depth}毫米')
        self.assertEqual(digest({key: self.bank[key] for key in pair}),
                         'af04d519929084467bffdc1ee39c7811d83834de42aa9a023b5c3fb454d6621d')


if __name__ == '__main__':
    unittest.main()
