"""Cross-check R737 exercises against the 58 archived review entries and the live graph."""
from collections import Counter
from hashlib import sha256
import json
import unittest
from zipfile import ZipFile

from archive_placements import before_r735
from export_grade_practice import curriculum_entries
from grade_nine_routes import CORE
from page_reference import has_page, page_numbers
from test_r735_workbook import ROOT, page, read, table

HERE = ROOT / 'handoff/R737'
PACK = HERE / 'Knowhow-R737-handoff.zip'
GRADES = HERE / 'Knowhow-R737-grades-1-9.zip'
OPENERS = {'E4-3122': 1, 'E4-3124': 25, 'E4-3128': 13, 'E4-3133': 37}


class ReviewPractice(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = read(HERE / 'lessons.json')
        cls.tasks = read(HERE / 'tasks.json')
        cls.edges = read(HERE / 'links.json')
        cls.sources = read(HERE / 'sources.json')
        with ZipFile(HERE.parent / 'R729/Knowhow-R729-handoff.zip') as z:
            cls.earlier = {r['id']: r for year in range(1, 10) for subject in ('math', 'english')
                           for r in page(z, f'{subject}-{year}.html')['rows'] if r['status'] == '备课参考'}
        with ZipFile(PACK) as z:
            cls.teacher = page(z, 'index.html')
            cls.student = page(z, 'student/练习.html')
            cls.catalog = table(z, 'teacher/教材与课标.csv')
            cls.paths = table(z, 'teacher/关联练习.csv')
            cls.scores = table(z, 'teacher/开放任务与评分.csv')
        cls.cards = {r['id']: r for r in cls.teacher['rows']}
        keys = {r['topic'] for r in cls.rows} | {r['topic'] for r in cls.earlier.values()}
        keys.update(r[4] for r in cls.paths)
        keys.update(e[k] for e in cls.edges for k in ('prerequisite', 'unlocks'))
        cls.topics, cls.bank, cls.links, cls.directed = {}, {}, {}, {}
        content = ROOT / 'content'
        for path in [content / 'curriculum.json', *sorted((content / 'subjects').glob('*.json'))]:
            data = read(path)
            cls.topics.update((t['id'], t) for t in data['topics'] if t['id'] in keys)
            cls.bank.update((q['id'], q) for q in data['questions'] if q['topic'] in keys and not q.get('preview'))
            for e in data['links']:
                a, b = e['prerequisite'], e['unlocks']
                if a in keys and b in keys and e['reason'].strip():
                    cls.directed[a, b] = e
                    cls.links[frozenset((a, b))] = e['reason']
            del data
        cls.entries = curriculum_entries()
        cls.standards = {(subject, r['section']): r
                         for subject, name, source in [('英语', 'english', 'en-comp-2025'),
                                                       ('数学', 'math', 'moe-math-2025')]
                         for r in read(content / f'standards/{name}.json')[source]}

    def test_earlier_entries_and_new_pairs(self):
        self.assertEqual(len(self.earlier), 58)
        self.assertEqual(len(self.rows), 58)
        self.assertEqual(set(self.cards), set(self.earlier))
        self.assertEqual(set(self.tasks), set(self.cards))
        self.assertCountEqual([r['code'] for r in self.rows], self.earlier.keys())
        self.assertEqual(len({r['topic'] for r in self.rows}), 30)
        self.assertEqual(Counter(r['code'][:2] for r in self.rows if r['new']), {'E4': 12, 'E5': 1})
        old_ids, current = set(), set()
        for r in self.rows:
            code, origin, book = r['code'], r['origin'], r['edition']
            old, card = self.earlier[code], self.cards[code]
            self.assertEqual([origin[k] for k in ('topic', 'chapter', 'reference', 'page', 'questions')],
                             [old['topic'], old['chapter'], old['reference'], old['printed'],
                              old['basic'] + old['transfer']])
            old_book = self.topics[origin['topic']]['editions'][origin['index']]
            self.assertEqual(old_book['reference'], origin['reference'])
            self.assertCountEqual(old_book['diagnostic_questions'], origin['questions'])
            old_ids.update(origin['questions'])
            t = self.topics[r['topic']]
            self.assertTrue(r['added'])
            self.assertEqual(book, t['editions'][r['index']])
            self.assertGreaterEqual(r['index'], len(before_r735(t['id'], t['editions'])))
            self.assertEqual((card['topic'], card['title'], card['subject']), (t['id'], t['title'], t['subject']))
            self.assertEqual((card['year'], book['grade']), (int(code[1]), int(code[1])))
            self.assertLessEqual(t['grade'], book['grade'])
            section = self.standards[t['subject'], r['section']]
            self.assertIn(t['id'], section['topics'])
            self.assertEqual(card['section'], r['section'])
            self.assertEqual(card['url'], self.entries[t['subject'], r['section']][2])
            self.assertEqual(card['outcome'], section['outcome'])
            pair = book['diagnostic_questions']
            self.assertEqual(len(pair), 2)
            self.assertEqual(card['token'], ['page', book['grade'], *(book[k] for k in
                             ('name', 'volume', 'unit', 'chapter', 'reference', 'location')), sorted(pair)])
            for i, qid in enumerate(pair):
                q = self.bank[qid]
                self.assertEqual((q['topic'], bool(q.get('transfer')), q['type']), (t['id'], bool(i), 'choice'))
                self.assertEqual(bool(q.get('textbook_only')), not r['new'])
                self.assertIn(qid, section['questions'])
                self.assertEqual(len(set(q['options'])), 3)
                self.assertIn(q['correct'], range(3))
                solution = self.teacher['solutions'][card['pair'][i]]
                self.assertEqual(solution['bankId'], qid)
                self.assertIn(q['options'][q['correct']], solution['answer'])
                self.assertIn(r['section'], solution['sections'])
                current.add(qid)
        self.assertEqual((len(old_ids), len(current)), (102, 116))
        self.assertTrue(old_ids <= self.bank.keys())
        self.assertTrue(current.isdisjoint(old_ids))
        self.assertEqual(len({self.bank[q]['prompt'] for q in current}), 116)

    def test_page_evidence_and_openings(self):
        self.assertEqual(len(self.sources), 65)
        expected = {r[k]['reference'] for r in self.rows for k in ('origin', 'edition')}
        expected.update(p['url'] for r in self.rows for p in r['support'])
        self.assertEqual(set(self.sources), expected)
        for ref, s in self.sources.items():
            self.assertRegex(s['sha256'], '^[0-9a-f]{64}$')
            self.assertTrue(ref.endswith(f"#page={s['pdf']}" if 'pdf' in s else f"/{s['image']}.jpg"))
        moved = {}
        for r in self.rows:
            code, b = r['code'], r['edition']
            card, source = self.cards[code], self.sources[b['reference']]
            self.assertTrue(has_page(b))
            printed, image = page_numbers(b)
            self.assertEqual(printed, str(source['printed'] or ''))
            self.assertEqual(image, str(source.get('image', '')))
            self.assertEqual((card['originalPage'], card['originalUrl']), (r['origin']['page'], r['origin']['reference']))
            self.assertEqual((card['reference'], card['page'], card['inferred']),
                             (b['reference'], source['printed'] or source['sequence'], code in OPENERS))
            if card['originalUrl'] != b['reference']:
                moved[code] = card['page']
            if code not in OPENERS:
                self.assertFalse(r['support'])
                continue
            self.assertIn('无页脚', b['location'])
            self.assertIsNone(source['printed'])
            self.assertEqual(source['sequence'], OPENERS[code])
            evidence = [self.sources[p['url']] for p in r['support']]
            self.assertTrue(any(s['printed'] is None and '目录' in p['evidence']
                                for p, s in zip(r['support'], evidence)))
            self.assertIn((source['image']+1, OPENERS[code]+1), [(s['image'], s['printed']) for s in evidence])
            for p in r['support']:
                self.assertEqual(p['url'].split('/assets/')[1].rsplit('/', 1)[0],
                                 b['reference'].split('/assets/')[1].rsplit('/', 1)[0])
        self.assertEqual(moved, {'M5-0535': 84, 'M6-0569': 41, 'E8-6804': 123, 'E8-10369': 85,
                                 'E9-9127': 183, 'E9-9138': 134, 'E9-10175': 169, 'E9-10179': 160})
        changes = read(HERE / 'changes.json')
        self.assertCountEqual([c['code'] for c in changes], OPENERS.keys())
        for change in changes:
            t = self.topics[change['topic']]
            i = change['index']
            for stage, b in [('before', before_r735(t['id'], t['editions'])[i]), ('after', t['editions'][i])]:
                self.assertEqual(b['reference'], change['reference'])
                self.assertEqual(change[stage], {k: b[k] for k in ('chapter', 'location')})

    def test_student_and_teacher_material(self):
        self.assertEqual(set(self.student), {'rows', 'questions'})
        self.assertEqual(self.student['questions'], self.teacher['questions'])
        self.assertEqual(set(self.teacher['solutions']), set(self.student['questions']))
        for short, q in self.student['questions'].items():
            self.assertEqual(set(q), {'type', 'prompt', 'options', 'mode', 'caption', 'unit', 'figure', 'audio'})
            solution = self.teacher['solutions'][short]
            original = self.bank[solution['bankId']]
            self.assertEqual((q['prompt'], q['options']), (original['prompt'], original.get('options', [])))
            self.assertEqual(solution['feedback'], original['feedback'])
        fields = ('id', 'title', 'subject', 'year', 'volume', 'page', 'inferred', 'unit', 'note', 'pair', 'links', 'activity')
        self.assertEqual(self.student['rows'], [{k: card[k] for k in fields} for card in self.teacher['rows']])
        for listing in [self.catalog, self.scores]:
            self.assertCountEqual((r[0] for r in listing), self.cards.keys())
        public = json.dumps(self.student, ensure_ascii=False)
        reuse = {r['id']: r['transfer'] for r in read(HERE.parent / 'R736/english.json')}
        for r in self.rows:
            code, b = r['code'], r['edition']
            task, card = self.tasks[code], self.cards[code]
            for k in ('activity', 'rubric'):
                self.assertEqual(card[k], task[k])
                self.assertTrue(task[k].strip())
            self.assertNotIn(task['rubric'], public)
            self.assertTrue(task['evidence'].strip())
            self.assertIn(task['evidence'], card['location'])
            self.assertNotIn(task['evidence'], public)
            self.assertEqual(card['location'], b['location'])
            for supporting in r['support']:
                self.assertIn(supporting['evidence'], card['evidence'])
            self.assertEqual(card['activitySection'], task['activity_section'])
            self.assertEqual(card['activityUrl'], self.entries[card['subject'], task['activity_section']][2])
            score = next(r for r in self.scores if r[0] == code)
            goal, number, url = self.entries[card['subject'], task['activity_section']]
            source = 'R736 迁移阅读' if code in reuse else 'R737 新编'
            self.assertEqual(score, [code, task['activity'], task['rubric'], task['activity_section'],
                                     goal, str(number), url, source])
            if code in reuse:
                self.assertEqual(task['activity'], reuse[code][0])
                self.assertIn(reuse[code][1], task['rubric'])
            row = next(r for r in self.catalog if r[0] == code)
            s = self.sources[card['reference']]
            self.assertEqual(row[1:5], [str(s.get(k) or '') for k in ('printed', 'image', 'pdf', 'sequence')])
            self.assertEqual(row[5:14], [card['subject'], str(card['year']), str(card['grade']), b['name'],
                                         b['volume'], b['chapter'], card['title'], card['topic'], card['section']])
            goal, number, url = self.entries[card['subject'], card['section']]
            self.assertEqual(row[14:], [goal, str(number), url, card['reference'], s['sha256'], b['location'],
                                        card['originalPage'], card['originalUrl'],
                                        ' '.join(p['url'] for p in r['support']), *b['diagnostic_questions']])

    def test_review_paths(self):
        self.assertEqual(len({(e['prerequisite'], e['unlocks']) for e in self.edges}), 27)
        for e in self.edges:
            self.assertEqual(self.directed[e['prerequisite'], e['unlocks']], e)
        self.assertEqual(len(self.paths), 116)
        for code, card in self.cards.items():
            self.assertEqual([p['label'] for p in card['paths']], ['同科', '跨科'])
            for p, peer in zip(card['paths'], card['links'], strict=True):
                row = next(r for r in self.paths if r[:2] == [code, p['label']])
                t = self.topics[p['key']]
                self.assertEqual(row, [code, p['label'], t['subject'], str(t['grade']), t['id'], t['title'],
                                       '', p['first'], '', *p['pair']])
                self.assertEqual(self.links[frozenset((card['topic'], t['id']))], p['first'])
                self.assertLessEqual(t['grade'], card['year'])
                self.assertEqual(t['subject'] == card['subject'], p['label'] == '同科')
                self.assertEqual(set(peer), {'subject', 'grade', 'title', 'pair'})
                self.assertEqual([self.teacher['solutions'][k]['bankId'] for k in peer['pair']], p['pair'])
                self.assertEqual(len(p['pair']), 2)
                for i, qid in enumerate(p['pair']):
                    q = self.bank[qid]
                    self.assertFalse(q.get('textbook_only'))
                    self.assertEqual((q['topic'], bool(q.get('transfer'))), (t['id'], bool(i)))

    def test_archive_and_grade_export(self):
        state = read(HERE / 'state.json')
        for path, field in [(PACK, 'sha256'), (GRADES, 'grades_sha256')]:
            self.assertEqual(sha256(path.read_bytes()).hexdigest(), state[field])
        with ZipFile(PACK) as z:
            self.assertEqual(json.loads(z.read('teacher/原件索引.json')), self.sources)
            self.assertEqual(json.loads(z.read('sha256.json')),
                             {k: sha256(z.read(k)).hexdigest() for k in z.namelist() if k != 'sha256.json'})
        with ZipFile(GRADES) as z:
            def entries(name):
                return [r for fn in z.namelist() if fn.endswith('/'+name) for r in table(z, fn)]
            pairs = entries('teacher/同页课标.csv')
            self.assertEqual(Counter(r[4] for r in pairs), {'教材两题同条登记': 9495, '预备级课堂观察': 82})
            ids = {r[0] for r in entries('student/题目.csv')}
            other = {r[1] for r in entries('student/分册补充题.csv')}
            self.assertEqual((len(ids), len(other), len(ids | other)), (23315, 1050, 24365))
            by_key = {r[0]: r for r in pairs}
            self.assertEqual(len(by_key), 9577)
            guide = entries('teacher/年级与学段.csv')
            self.assertEqual(len(guide), 9577)
            self.assertEqual(sum(r[9] == '分条查阅' for r in guide), 235)
            for r in self.rows:
                qids = r['edition']['diagnostic_questions']
                if r['new']:
                    entry = by_key[r['topic']]
                    self.assertEqual(entry[2:4], qids)
                    self.assertEqual(entry[5], r['section'])
                    self.assertTrue(set(qids) <= ids)
                else:
                    self.assertTrue(set(qids).isdisjoint(ids))


    def test_supplementary_readings_preserve_the_publisher_index(self):
        fields = ('name', 'volume', 'reference', 'grade')
        extensions = [r for r in self.rows if r['edition']['unit'].endswith(' · 原创迁移练习')]
        self.assertEqual(len(extensions), 20)
        need = {(b['name'], b['volume'], b['reference'], b['grade'], b['unit'].removesuffix(' · 原创迁移练习'))
                for b in (r['edition'] for r in extensions)}
        for grade in (7, 8, 9):
            data = read(ROOT / f'content/subjects/english-junior-grade{grade}.json')
            for t in data['topics']:
                for b in t['editions']:
                    if len(b.get('diagnostic_questions', [])) == 2:
                        need.discard((*[b.get(k) for k in fields], b.get('unit')))
            del data
        self.assertFalse(need)
        for r in extensions:
            self.assertIn('原创迁移练习：', r['edition']['location'])

    def test_all_grade_review_lookup(self):
        with ZipFile(PACK) as z:
            data = page(z, 'teacher/全年级复习.html')['rows']
            grid = table(z, 'teacher/全年级复习题号.csv')
            summary = table(z, 'teacher/分年级核对.csv')
            self.assertEqual(z.read('teacher/分年级核对.csv'), (HERE/'grades.csv').read_bytes())
        self.assertEqual(len(summary), 18)
        self.assertEqual([sum(int(r[i]) for r in summary) for i in range(2, 7)], [9577, 9495, 82, 7809, 1768])
        self.assertEqual(len(data), 9577)
        self.assertEqual(Counter(len(r['route']) for r in data), {1: 7809, 2: 1768})
        with ZipFile(GRADES) as z:
            by_key = {r[2]: r for name in z.namelist() if name.endswith('/teacher/选练.csv') for r in table(z, name)}
            lessons = {r[0]: r for name in z.namelist() if name.endswith('/teacher/年级与学段.csv')
                       for r in table(z, name)}
        self.assertEqual(set(by_key), {r['key'] for r in data})
        pairs = {}
        for item, line in zip(data, grid, strict=True):
            key = item['key']
            lesson = lessons[key]
            self.assertEqual(line[2:4], [key, item['title']])
            self.assertEqual(item['ids'], lesson[14:16])
            self.assertEqual([item['source'], item['section'], item['standardUrl']], [lesson[13], *lesson[16:18]])
            self.assertEqual(item['same']['key'], by_key[key][8])
            route = item['route']
            self.assertEqual([key] + [p['key'] for p in route], by_key[key][9].split(' → '))
            for i, peer in enumerate([item['same'], route[0] if len(route) == 2 else None, route[-1]]):
                values = line[12+i*7:19+i*7]
                if not peer:
                    self.assertEqual(values, [''] * 7)
                    continue
                self.assertLessEqual(peer['grade'], item['grade'])
                self.assertIn(peer['subject'], CORE)
                self.assertEqual(peer['subject'] == item['subject'], i != 2)
                self.assertEqual(values, [peer['subject'], str(peer['grade']), peer['key'], peer['title'],
                                          peer['reason'], *peer['ids']])
                for transfer, qid in enumerate(peer['ids']):
                    pairs[qid] = (peer['key'], bool(transfer))
        for path in [ROOT/'content/curriculum.json', *sorted((ROOT/'content/subjects').glob('*.json'))]:
            for q in read(path)['questions']:
                if q['id'] in pairs:
                    self.assertFalse(q.get('preview') or q.get('textbook_only'))
                    self.assertEqual(pairs.pop(q['id']), (q['topic'], bool(q.get('transfer'))))
        self.assertFalse(pairs)


if __name__ == '__main__':
    unittest.main()
