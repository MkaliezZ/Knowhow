"""Cross-check R744 route choices against the graph, two grade packs and R743 ordinary pairs."""
from collections import Counter, defaultdict
import json
import unittest
from zipfile import ZipFile

from export_core_practice import safe
from export_grade_practice import curriculum_entries
from grade_nine_routes import CONTENT, SOURCES
from page_reference import has_page
from r811_archive import historical_edges
from test_r735_workbook import read, table
from test_r744_peers import HERE, GRADES, LIB, PREVIOUS, records

PACK = HERE / 'Knowhow-R744-handoff.zip'
OLD_GRADES = HERE.parent / 'R743/Knowhow-R743-grades-1-9.zip'
FRACTIONS = 'english.read-an-english-fraction-and-mixed-number'
CHARTS = '三级 八年级 表18 理解性技能 8'
GRAMMAR = '三级 表11 语法知识 3'
FRACTION_GOAL = '在用量说明和制作记录中，结合数词形式读写分数和带分数，核对完整单位数和所取份数。'


def script(z, path, name):
    raw = z.read(path)
    prefix = f'window.{name}='.encode()
    if not raw.startswith(prefix) or not raw.endswith(b';\n'):
        raise ValueError(path)
    return json.loads(raw[len(prefix):-2])


def cells(*row):
    return ['' if x is None else str(safe(x)) for x in row]


class WorkbookRoutes(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.state = read(HERE / 'state.json')
        with ZipFile(PACK) as z:
            guide = script(z, 'teacher/guide.js', 'GUIDE')
            cls.info = guide['info']
            cls.bank_ids = {code: s['id'] for code, s in guide['solutions'].items()}
            del guide
            cls.cards = script(z, 'student/data.js', 'PRACTICE')['cards']
        cls.code = {p['key']: c for c, p in cls.info.items() if c.startswith(('M', 'E', 'X'))}
        cls.main = {k for k, c in cls.code.items() if not c.startswith('X')}
        cls.extra = cls.code.keys() - cls.main
        cls.old, cls.old_ids = {}, {}
        with ZipFile(PREVIOUS) as z:
            for r in records(z, 'teacher/全年级复习题号.csv'):
                key = r['知识点编号']
                if key in cls.old or r['跨科路径'] != '直接':
                    raise ValueError(key)
                cls.old[key] = r
                for label in ('同科', '跨科'):
                    k = r[label + '编号']
                    pair = [r[label + '基础题'], r[label + '迁移题']]
                    if cls.old_ids.setdefault(k, pair) != pair:
                        raise ValueError(k)
        # Keep only placement matches, original minimum years and graph metadata.
        cls.sources, cls.first, cls.questions, cls.links = {}, {}, {}, defaultdict(set)
        # A relation between two junior topics may be stored in a different
        # subject file, including english-senior.json. The endpoints determine age.
        edges = []
        for path in [CONTENT / 'curriculum.json', *sorted((CONTENT / 'subjects').glob('*.json'))]:
            data = read(path)
            for t in data['topics']:
                k = t['id']
                if k not in cls.code:
                    continue
                page = cls.info[cls.code[k]]
                pair = set(page['ids'])
                matches = [e for e in t['editions'] if e.get('reference') == page['source']
                           and e.get('location') == page['location'] and e['name'] + ' · ' + e['volume'] == page['book']
                           and pair <= set(e.get('diagnostic_questions', [])) and has_page(e)]
                cls.sources[k] = (t['subject'], t['grade'], t['title'], matches)
                if k in cls.main and k in cls.old_ids:
                    for q in cls.old_ids[k]:
                        years = [e['grade'] if 'grade' in e else e['grade_range'][0] for e in t['editions']
                                 if q in e.get('diagnostic_questions', [])]
                        if years:
                            cls.first[q] = min(years)
            for q in data['questions']:
                if q['topic'] in cls.code and not q.get('preview'):
                    cls.questions[q['id']] = (q['topic'], bool(q.get('transfer')))
            edges.extend(data['links'])
            del data
        for edge in historical_edges(edges):
            a, b = edge['prerequisite'], edge['unlocks']
            if a in cls.code and b in cls.code and edge['reason'].strip():
                cls.links[frozenset((a, b))].add(edge['reason'])

    def test_grade_workbooks_and_curriculum(self):
        self.assertEqual(self.old.keys(), self.main)
        self.assertEqual(len(self.main), 9601)
        self.assertEqual(len(self.extra), 2128)
        self.assertEqual(self.sources.keys(), self.code.keys())
        registered = defaultdict(set)
        for subject, (name, source) in SOURCES.items():
            for item in read(CONTENT / f'standards/{name}.json')[source]:
                topics = set(item['topics'])
                for q in item['questions']:
                    if q in self.questions and self.questions[q][0] in topics:
                        registered[q].add((subject, item['section']))
        entries = curriculum_entries()
        prep = {r['topic']: r for r in read(CONTENT / 'practice/english-preparatory-topics.json')}
        seen, usage = set(), Counter()
        with ZipFile(OLD_GRADES) as old, ZipFile(GRADES) as new:
            for year in range(1, 10):
                for subject in SOURCES:
                    folder = f'grade-{year}/{subject}/teacher/'

                    def worksheet(name):
                        path = folder + name + '.csv'
                        self.assertTrue(old.read(path) == new.read(path), path)
                        result = {}
                        for r in records(new, path):
                            key = r['知识点编号']
                            self.assertNotIn(key, result)
                            result[key] = r
                        return result

                    selected = worksheet('选练')
                    pages = worksheet('同页选练')
                    guidance = worksheet('年级与学段')
                    observation = worksheet('预备级观察记录') if subject == '英语' and year < 3 else {}
                    self.assertEqual(guidance.keys(), pages.keys())
                    self.assertEqual(guidance.keys(), selected.keys())
                    self.assertEqual(observation.keys(), guidance.keys() & prep.keys())
                    for key, g in guidance.items():
                        self.assertNotIn(key, seen)
                        seen.add(key)
                        code = self.code[key]
                        p, c = self.info[code], self.cards[code]
                        r, b, previous = selected[key], pages[key], self.old[key]
                        usage[p['use']] += 1
                        self.assertEqual((subject, year, year), (c['subject'], c['grade'], p['year']))
                        self.assertEqual((p['title'], p['title']), (g['知识点'], previous['知识点']))
                        self.assertEqual((r['同科编号'], r['跨科查阅路径'], r['目标学科']),
                                         (previous['同科编号'], key + ' → ' + previous['跨科编号'], previous['跨科学科']))
                        self.assertEqual([r['同科关联理由'], r['逐步关联理由']], cells(*p['reasons']))
                        self.assertEqual([b['主年级'], b['选练年级'], b['用途'], b['资料类型']],
                                         [str(year), str(year), '同年级', '教材'])
                        self.assertEqual(p['ids'], [b['基础题'], b['迁移题']])
                        self.assertEqual(p['ids'], [g['同页基础题'], g['同页迁移题']])
                        self.assertEqual(p['ids'], [previous['同页基础题'], previous['同页迁移题']])
                        self.assertTrue(any(e.get('grade') == year and e['chapter'] == b['栏目']
                                            for e in self.sources[key][3]), key)
                        self.assertEqual((p['book'], p['source'], p['location']),
                                         (b['版本'] + ' · ' + b['册次'], b['原页'], b['位置']))
                        self.assertEqual((p['book'], p['source'], p['location']),
                                         (g['版本'] + ' · ' + g['册次'], g['教材原页'], g['教材位置']))
                        self.assertEqual((p['use'], p['advice'], p['system']),
                                         (g['同页用途'], g['同页教学建议'], g['教材学制说明']))
                        self.assertEqual((p['section'], p['standardUrl']), (g['同页登记条目'], g['同页课标原文']))
                        self.assertEqual((p['section'], p['standardUrl']), (previous['对应条目'], previous['课标原文']))
                        goal, _, url = entries[subject, p['section']]
                        if subject == '英语' and p['section'] == GRAMMAR:
                            self.assertTrue(goal.endswith(FRACTION_GOAL))
                            goal = goal.removesuffix(FRACTION_GOAL)
                        self.assertEqual((p['goal'], p['standardUrl']), (goal, url))
                        if key in prep:
                            activity = prep[key]
                            self.assertEqual(p['use'], '课堂观察')
                            self.assertEqual([*p['ids'], p['section']],
                                             [activity['basic'], activity['transfer'], activity['section']])
                            self.assertEqual(p['observe'], [observation[key][field] for field in
                                             ('课堂任务', '首次用语与准备', '首次观察要点', '再次观察', '再次观察要点')])
                        else:
                            self.assertNotIn('observe', p)
                            for q in p['ids']:
                                if key == FRACTIONS:
                                    self.assertEqual((subject, p['section']), ('英语', CHARTS))
                                    self.assertEqual(registered[q], {('英语', GRAMMAR)}, q)
                                else:
                                    self.assertIn((subject, p['section']), registered[q], key)
        self.assertEqual(seen, self.main)
        self.assertEqual(usage, self.state['by_use'])
        self.assertEqual([usage[k] for k in ('课堂观察', '后段体验', '五四衔接', '词表参考')], [82, 42, 14, 4])

    def test_card_pairs_and_teacher_sources(self):
        peers = LIB['load_peers'](self.extra)
        with ZipFile(PACK) as z:
            sources = table(z, 'teacher/出处.csv')
        self.assertEqual(len(sources), 11729)
        self.assertCountEqual((r[0] for r in sources), self.code.values())
        self.assertEqual({c for c in self.cards if c.startswith(('M', 'E', 'X'))}, set(self.code.values()))
        pairs = set()
        for row in sources:
            code = row[0]
            p, card = self.info[code], self.cards[code]
            key = p['key']
            subject, year, title, placements = self.sources[key]
            self.assertNotIn('title', card)
            self.assertEqual((card['subject'], card['grade'], p['title']), (subject, year, title))
            self.assertTrue(placements, key)
            self.assertEqual(len(card['pair']), 2)
            self.assertEqual([self.bank_ids[q] for q in card['pair']], p['ids'])
            self.assertEqual([self.questions[q] for q in p['ids']], [(key, False), (key, True)])
            pairs.update(p['ids'])
            self.assertEqual(row, cells(code, subject, year, key, title, p['year'], p['book'], p['location'],
                                        p['source'], p['section'], p['standardUrl'], p['use'], p.get('advice', ''), *p['ids']))
            if key in self.extra:
                self.assertNotIn('peers', card)
                self.assertNotIn('reasons', p)
                self.assertEqual({f: p[f] for f in peers[key]}, peers[key])
            else:
                self.assertEqual(len(card['peers']), 2)
                self.assertEqual(len(p['reasons']), 2)
        self.assertEqual(len(pairs), 23458)
        self.assertEqual(sum(p['year'] is None for p in peers.values()), 16)
        self.assertEqual(sum(not p['shared'] for p in peers.values()), 184)

    def test_direct_routes_and_replacements(self):
        with ZipFile(PACK) as z:
            routes = table(z, 'teacher/复习.csv')
            adjustments = table(z, 'teacher/复习题调整.csv')
            summary = table(z, 'teacher/分年级核对.csv')
            self.assertEqual(z.read('teacher/分年级核对.csv'), (HERE / 'grades.csv').read_bytes())
        self.assertCountEqual([r[0] for r in routes], [self.code[k] for k in self.main])
        changed, higher, higher_uses, above_entry = [], set(), 0, set()
        lessons, observations, limits, listening, targets = (Counter() for _ in range(5))
        for code, c in self.cards.items():
            if code.startswith('L'):
                listening[c['grade'], c['subject']] += 1
        for row in routes:
            code = row[0]
            card, p = self.cards[code], self.info[code]
            key, title = p['key'], p['title']
            old = self.old[key]
            grade, sub = card['grade'], card['subject']
            lessons[grade, sub] += 1
            observations[grade, sub] += 'observe' in p
            same, cross = card['peers']
            a, b = p['reasons']
            self.assertEqual(row, cells(code, sub, grade, title, same, self.info[same]['title'], a,
                                        cross, self.cards[cross]['subject'], self.info[cross]['title'], b))
            for i, label in enumerate(('同科', '跨科')):
                peer = card['peers'][i]
                linked, rec = self.cards[peer], self.info[peer]
                dest = rec['key']
                targets[dest] += 1
                self.assertEqual(dest, old[label + '编号'])
                self.assertEqual(peer, self.code[dest])
                self.assertNotEqual(dest, key)
                self.assertEqual(linked['subject'] == sub, i == 0)
                self.assertTrue(1 <= linked['grade'] <= grade)
                self.assertEqual(cells(linked['subject'], linked['grade'], rec['title'], p['reasons'][i]),
                                 [old[label + f] for f in ('学科', '年级', '知识点', '关联理由')])
                self.assertIn(p['reasons'][i], self.links[frozenset((key, dest))])
                if rec['year'] is None:
                    self.assertEqual(label, '跨科')
                    limits[grade, sub] += 1
                else:
                    self.assertTrue(1 <= rec['year'] <= linked['grade'])
                original = self.old_ids[dest]
                if original != rec['ids']:
                    changed.append([key, label, dest, dest, *original, *rec['ids']])
                if dest in self.main:
                    # Only old IDs with an actual later placement count. A missing
                    # registration does not prove the old exercise was for older pupils.
                    last = max(self.first.get(qid, 0) for qid in original)
                    if last > linked['grade']:
                        higher.add(dest)
                        higher_uses += 1
                        self.assertNotEqual(original, rec['ids'])
                        self.assertEqual(rec['year'], linked['grade'])
                        if last > grade:
                            above_entry.add((key, label))
        self.assertEqual((len(higher), higher_uses, len(above_entry)), (98, 632, 433))
        followups = {code: task for part in ('math', 'early', 'late')
                     for code, task in read(HERE / f'bridge-{part}.json').items()}
        self.assertEqual(set(followups), {self.code[k] for k in higher})
        self.assertEqual(set(followups), {c for c, v in self.cards.items() if 'activity' in v})
        self.assertEqual(set(followups), {c for c, v in self.info.items() if 'rubric' in v})
        self.assertEqual(len({a['prompt'] for a in followups.values()}), 98)
        with ZipFile(PACK) as z:
            tasks = table(z, 'teacher/关联追问.csv')
        expected_tasks = []
        for code, task in followups.items():
            self.assertEqual(task['topic'], self.info[code]['key'])
            self.assertEqual(task['prompt'], self.cards[code]['activity'])
            self.assertEqual(task['answer'], self.info[code]['rubric'])
            self.assertTrue(task['prompt'].strip() and task['answer'].strip())
            expected_tasks.append(cells(code, task['topic'], self.info[code]['title'],
                                        task['prompt'], task['answer'], targets[task['topic']]))
        self.assertEqual(tasks, expected_tasks)
        self.assertEqual((self.state['activities'], self.state['activity_uses']), (98, 632))
        self.assertEqual(targets.keys(), self.old_ids.keys())
        self.assertEqual((len(targets), targets.total()), (6592, 19202))
        self.assertEqual(adjustments, changed)
        replaced = {r[3] for r in changed}
        self.assertEqual((len(changed), len(replaced), len(replaced & self.main)), (5743, 1290, 985))
        self.assertEqual(sum(r[3] in self.main for r in changed), 4009)
        self.assertEqual(limits.total(), 131)
        expected = []
        for year in range(1, 10):
            for subject in SOURCES:
                n, count = lessons[year, subject], observations[year, subject]
                expected.append(cells(year, subject, n, n-count, count, n, n, limits[year, subject],
                                      listening[year, subject]))
        self.assertEqual(summary, expected)
        stats = dict(groups=len(self.main), main_questions=2*len(self.main), paths=targets.total(),
                     other_subject_targets=len(self.extra), topic_only=184, range_targets=16,
                     range_uses=limits.total(), changed_uses=len(changed), changed_targets=len(replaced),
                     changed_math_english=len(replaced & self.main), added_review_questions=2*len(self.extra))
        self.assertEqual({k: self.state[k] for k in stats}, stats)


if __name__ == '__main__':
    unittest.main()
