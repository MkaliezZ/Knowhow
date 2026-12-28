"""Check the R741 Grade 6 exercises and the archived whole-school route index."""
from collections import Counter, defaultdict
from hashlib import sha256
import json
import re
import unittest
from zipfile import ZipFile

from r811_archive import historical_edge
from export_core_practice import TYPES, safe
from export_grade_practice import curriculum_entries
from grade_nine_routes import CORE, SOURCES
from page_reference import has_page, page_numbers
from test_r735_workbook import ROOT, page, read, table

HERE = ROOT / 'handoff/R741'
PACK = HERE / 'Knowhow-R741-handoff.zip'
GRADES = HERE / 'Knowhow-R741-grades-1-9.zip'
PREVIOUS = HERE.parent / 'R740/Knowhow-R740-handoff.zip'
BASELINE = '3170a7d3d128cbd532761691cc7c0d0dd1dde60c'


def cells(values):
    return [str(safe(v)) for v in values]


class GradeSixDirectPractice(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.tasks = read(HERE / 'tasks.json')
        cls.edges = read(HERE / 'links.json')
        cls.sources = read(HERE / 'sources.json')
        cls.state = read(HERE / 'state.json')
        cls.standard_sources = read(HERE / 'standards.json')
        with ZipFile(PREVIOUS) as z:
            # The historical cohort must not shrink when additional direct links are published.
            old = page(z, 'teacher/全年级复习.html')['rows']
            cls.previous = {}
            for subject, prefix in [('数学', 'M'), ('英语', 'E')]:
                indirect = [r for r in old if r['subject'] == subject and r['grade'] == 6 and len(r['route']) == 2]
                cls.previous.update((f'{prefix}{i:03d}', r) for i, r in enumerate(indirect, 1))
            cls.old_keys = {r['key'] for r in old}
            cls.old_indirect = {r['key'] for r in old if len(r['route']) == 2}
            del old
        with ZipFile(PACK) as z:
            cls.teacher = page(z, 'index.html')
            cls.student = page(z, 'student/练习.html')
            cls.review = page(z, 'teacher/全年级复习.html')['rows']
            cls.catalog = table(z, 'teacher/教材与课标.csv')
            cls.paths = table(z, 'teacher/关联练习.csv')
            cls.scores = table(z, 'teacher/跨科追问与解析.csv')
        cls.cards = {r['id']: r for r in cls.teacher['rows']}
        cls.by_key = {r['key']: r for r in cls.review}
        # Keep the full question text and editions only for the classroom workbook.
        wanted = {v['bankId'] for v in cls.teacher['solutions'].values()}
        keys = {r['topic'] for r in cls.cards.values()}
        cls.topics, cls.editions, cls.items, cls.bank = {}, {}, {}, {}
        cls.links, cls.directed = defaultdict(set), {}
        content = ROOT / 'content'
        for path in [content / 'curriculum.json', *sorted((content / 'subjects').glob('*.json'))]:
            data = read(path)
            for t in data['topics']:
                cls.topics[t['id']] = t['subject'], t.get('grade'), t['title']
                if t['id'] in keys:
                    cls.editions[t['id']] = t['editions']
            for q in data['questions']:
                if q.get('preview'):
                    continue
                cls.items[q['id']] = q['topic'], bool(q.get('transfer')), bool(q.get('textbook_only'))
                if q['id'] in wanted:
                    cls.bank[q['id']] = q
            for e in data['links']:
                e = historical_edge(e)
                a, b = e['prerequisite'], e['unlocks']
                if e['reason'].strip():
                    cls.links[frozenset((a, b))].add(e['reason'])
                    if a in keys or b in keys:
                        cls.directed[a, b] = e
            del data
        cls.entries = curriculum_entries()
        cls.standards = {(subject, r['section']): r for subject, (name, source) in SOURCES.items()
                         for r in read(content / f'standards/{name}.json')[source]}

    def test_grade_six_cohort_and_links(self):
        self.assertEqual(sha256(PREVIOUS.read_bytes()).hexdigest(), read(PREVIOUS.parent/'state.json')['sha256'])
        self.assertEqual((self.state['revision'], self.state['baseline']), ('R741', BASELINE))
        self.assertEqual(Counter(k[0] for k in self.previous), {'M': 96, 'E': 18})
        self.assertCountEqual([r['id'] for r in self.teacher['rows']], self.previous.keys())
        self.assertEqual(self.tasks.keys(), self.previous.keys())
        self.assertEqual(len({v['topic'] for v in self.tasks.values()}), 114)
        self.assertEqual(len(self.edges), 114)
        self.assertEqual(len({t['peer'] for t in self.tasks.values()}), 90)
        self.assertFalse({t['peer'] for t in self.tasks.values()} & {t['topic'] for t in self.tasks.values()})
        added = {}
        for e in self.edges:
            a, b = e['prerequisite'], e['unlocks']
            self.assertEqual(self.directed[a, b], e)
            self.assertEqual(e['strength'], 'helpful')
            added[frozenset((a, b))] = e['reason']
        self.assertEqual(len(added), 114)
        used = set()
        paths = {(r[0], r[1]): r for r in self.paths}
        self.assertEqual((len(paths), len(self.paths)), (228, 228))
        for code, old in self.previous.items():
            task, card = self.tasks[code], self.cards[code]
            key = old['key']
            self.assertEqual((task['topic'], card['topic'], card['year']), (key, key, 6))
            current = self.by_key[key]
            for k in ('key', 'ids', 'subject', 'title', 'book', 'location', 'source', 'section', 'standardUrl'):
                self.assertEqual(current[k], old[k], (code, k))
            self.assertEqual(current['code'], code)
            self.assertEqual([p['key'] for p in current['route']], [task['peer']])
            self.assertEqual([p['label'] for p in card['paths']], ['同科', '跨科'])
            for p, link, target in zip(card['paths'], card['links'], [current['same'], current['route'][0]], strict=True):
                peer = p['key']
                subject, grade, title = self.topics[peer]
                reason = p['first']
                self.assertEqual((peer, reason, p['pair']), (target['key'], target['reason'], target['ids']))
                self.assertFalse(p['via'] or p['second'])
                self.assertEqual(paths[code, p['label']], cells([code, p['label'], subject, grade, peer, title,
                                                               '', reason, '', *p['pair']]))
                self.assertEqual((link['subject'], link['grade'], link['title']), (subject, grade, title))
                self.assertEqual([self.teacher['solutions'][q]['bankId'] for q in link['pair']], p['pair'])
                if p['label'] == '跨科':
                    self.assertEqual(peer, task['peer'])
                    self.assertEqual(self.directed[peer, key]['reason'], reason)
                    self.assertEqual(added.pop(frozenset((key, peer))), reason)
            used.update(card['pair'])
            for link in card['links']:
                used.update(link['pair'])
        self.assertFalse(added)
        self.assertEqual(used, self.teacher['questions'].keys())
        self.assertEqual(len({q for c in self.cards.values() for q in c['pair']}), 228)

    def test_book_positions_and_standards(self):
        self.assertEqual(len(self.sources), 110)
        self.assertEqual(sum('image' in r for r in self.sources.values()), 67)
        self.assertEqual(sum('pdf' in r for r in self.sources.values()), 43)
        self.assertEqual(self.sources.keys(), {r['source'] for r in self.previous.values()})
        self.assertEqual(len({s['sha256'] for s in self.sources.values() if 'image' in s}), 67)
        self.assertEqual(len({s['sha256'] for s in self.sources.values() if 'pdf' in s}), 6)
        self.assertCountEqual([c for s in self.sources.values() for c in s['codes']], self.previous.keys())
        self.assertCountEqual([r[0] for r in self.catalog], self.cards.keys())
        # A single image backs both edition labels. Never normalize either one.
        shared = self.previous['M042']['source']
        self.assertEqual(shared, self.previous['M055']['source'])
        self.assertEqual({url for url, src in self.sources.items() if 'books' in src}, {shared})
        self.assertEqual(self.sources[shared]['books'], {
            'M042': '人教版（旧版） · 六年级下册',
            'M055': '人教版（2011课标） · 六年级下册',
        })
        self.assertEqual((self.sources[shared]['printed'], self.sources[shared]['image']), (66, 71))
        self.assertEqual(len(self.standard_sources), 20)
        self.assertEqual(self.standard_sources.keys(), {v['standardUrl'] for v in self.previous.values()})
        self.assertCountEqual([c for s in self.standard_sources.values() for c in s['codes']], self.previous.keys())
        self.assertEqual(Counter(s['sha256'] for s in self.standard_sources.values()), {
            '01f4a577f991c4a5c63eaeeed22008c0e99172d0d8771b3636efcacea7e4d601': 13,
            'a08998470dd3c81bce1d05d3be34d0a5421cd10822c0f8917839bc92d0b1e4c9': 7,
        })
        missing_prefix = set()
        for row in self.catalog:
            code = row[0]
            card, old = self.cards[code], self.previous[code]
            k, sec, ref, ids = (old[f] for f in ('key', 'section', 'source', 'ids'))
            subject, grade, title = self.topics[k]
            self.assertEqual((subject, grade, title), (card['subject'], 6, card['title']))
            index = card['index']
            book, evidence = self.editions[k][index], self.sources[ref]
            self.assertTrue(has_page(book))
            self.assertEqual(book.get('grade', grade), 6)
            self.assertEqual(book['name']+' · '+book['volume'], old['book'])
            self.assertEqual((card['edition'], card['volume'], card['unit']),
                             (book['name'], book['volume'], book['unit']))
            self.assertEqual((book['reference'], book['location']), (ref, old['location']))
            self.assertEqual((card['reference'], card['location']), (ref, old['location']))
            self.assertEqual(book['diagnostic_questions'], ids)
            self.assertEqual(card['token'], ['page', 6, *(book[x] for x in
                             ('name', 'volume', 'unit', 'chapter', 'reference', 'location')), sorted(ids)])
            printed, image = page_numbers(book)
            pdf = str(evidence.get('pdf', ''))
            # Some book descriptions give the volume first, or the printed page at the end.
            if not printed:
                missing_prefix.add(code)
                if subject == '数学':
                    self.assertTrue(book['name'].startswith('北师大版'), code)
                    match = re.match(r'北师大版(六年级[上下]册)第\s*(\d+)\s*页（PDF 文件第\s*(\d+)\s*页）',
                                     book['location'])
                    self.assertIsNotNone(match, code)
                    self.assertEqual((match[1], match[3]), (book['volume'], pdf), code)
                    printed = match[2]
                else:
                    self.assertIn(code, ('E012', 'E018'))
                    match = re.search(r'（印刷第\s*(\d+)\s*页）$', book['location'])
                    self.assertIsNotNone(match, code)
                    printed = match[1]
            self.assertEqual((printed, image), (str(evidence['printed']), str(evidence.get('image', ''))))
            label = evidence['books'][code] if 'books' in evidence else evidence['book']
            self.assertEqual((card['page'], label), (int(printed), old['book']))
            self.assertIn(code, evidence['codes'])
            self.assertNotEqual(bool(image), bool(pdf), code)
            self.assertRegex(evidence['sha256'], '^[0-9a-f]{64}$')
            self.assertTrue(ref.endswith('#page='+pdf if pdf else '/'+image+'.jpg'))
            entry = self.standards[subject, sec]
            self.assertIn(k, entry['topics'])
            goal, number, url = self.entries[subject, sec]
            source = self.standard_sources[url]
            self.assertIn(code, source['codes'])
            self.assertEqual((source['book'], source['printed'], source['pdf']),
                             (subject + '课标', int(number), int(number) + 3))
            self.assertTrue(url.endswith('#page=' + str(source['pdf'])))
            self.assertEqual((card['section'], card['outcome'], card['url']), (sec, goal, url))
            self.assertEqual(row, cells([code, subject, grade, book['name'], book['volume'], book['chapter'],
                                         printed, image, pdf, book['location'], ref, evidence['sha256'], k,
                                         title, sec, goal, number, url, *ids, index]))
            for i, short in enumerate(card['pair']):
                solution = self.teacher['solutions'][short]
                self.assertEqual(solution['bankId'], ids[i])
                self.assertIn(ids[i], entry['questions'])
                self.assertIn(sec, solution['sections'])
                self.assertEqual(self.items[ids[i]][:2], (k, bool(i)))

        self.assertEqual({c for c in missing_prefix if c.startswith('E')}, {'E012', 'E018'})
        self.assertEqual(len(missing_prefix), 32)

    def test_student_and_teacher_separation(self):
        fields = ('id', 'title', 'subject', 'year', 'edition', 'volume', 'unit', 'page', 'note', 'pair', 'links', 'activity')
        public = [{k: c[k] for k in fields} for c in self.teacher['rows']]
        self.assertEqual(self.student, {'rows': public, 'questions': self.teacher['questions']})
        self.assertCountEqual([r[0] for r in self.scores], self.cards.keys())
        self.assertEqual(len({t['activity'] for t in self.tasks.values()}), 114)
        student = json.dumps(self.student, ensure_ascii=False)
        for score in self.scores:
            code = score[0]
            task, card = self.tasks[code], self.cards[code]
            subject, year, title = self.topics[task['peer']]
            self.assertTrue(task['activity'].strip() and task['rubric'].strip())
            self.assertEqual((card['activity'], card['rubric']), (task['activity'], task['rubric']))
            self.assertNotIn(task['rubric'], student)
            self.assertEqual(score, cells([code, card['title'], subject, year, title, card['paths'][1]['first'],
                                           task['activity'], task['rubric']]))

    def test_question_ids_answers_and_media(self):
        solutions = self.teacher['solutions']
        self.assertEqual(solutions.keys(), self.student['questions'].keys())
        self.assertEqual(len(solutions), len(self.bank))
        with ZipFile(PACK) as z:
            sheets = table(z, 'student/题目.csv')
            answers = table(z, 'teacher/答案解析.csv')
            clips = {r[0]: r for r in table(z, 'teacher/录音.csv')}
            self.assertCountEqual([r[0] for r in sheets], solutions.keys())
            self.assertCountEqual([r[0] for r in answers], solutions.keys())
            for sheet, key in zip(sheets, answers, strict=True):
                short, qid = sheet[:2]
                q, item, solution = self.bank[qid], self.student['questions'][short], solutions[short]
                topic = q['topic']
                _, year, title = self.topics[topic]
                self.assertEqual(qid, solution['bankId'])
                self.assertEqual(solution['feedback'], q['feedback'])
                self.assertEqual(key[:4], cells([short, qid, topic, title]))
                self.assertEqual(key[9:], cells([q['hint'], q['feedback']]))
                options = q.get('options', [])
                mode = '迁移' if q.get('transfer') else '基础'
                figure = f'figures/{short}.svg' if q.get('figure') else ''
                audio = ''
                if q.get('audio'):
                    clip = (ROOT/'content/audio'/q['audio']).read_bytes()
                    digest = sha256(clip).hexdigest()
                    audio = 'audio/'+digest[:16]+'.wav'
                    self.assertEqual(z.read('student/'+audio), clip)
                    self.assertTrue(solution['transcript'].strip())
                    self.assertEqual(clips[short], [short, qid, '../student/'+audio, solution['transcript'], digest])
                if figure:
                    self.assertIn('student/'+figure, z.namelist())
                caption = q.get('figure', {}).get('caption', '')
                self.assertEqual(item, dict(prompt=q['prompt'], options=options, mode=mode, type=TYPES[q['type']],
                                            unit=q.get('unit', ''), caption=caption, figure=figure, audio=audio))
                self.assertEqual(sheet, cells([short, qid, topic, year, item['type'], mode,
                                               '是' if q.get('textbook_only') else '否', q['prompt'],
                                               *options, *(['']*(4-len(options))), item['unit'], caption, figure, audio, '']))
                if q['type'] == 'choice':
                    letter, value = 'ABCD'[q['correct']], options[q['correct']]
                    expected, answer = [letter, value, '', '', ''], letter+' · '+value
                elif q['type'] == 'number':
                    expected = ['', q['value'], q['unit'], q['tolerance'], '']
                    answer = f"{q['value']:g} {q['unit']}".strip()
                else:
                    expected = ['', json.dumps(q['accepted'], ensure_ascii=False), '', '',
                                '是' if q.get('case_sensitive') else '否']
                    answer = ' 或 '.join(q['accepted'])
                self.assertEqual(key[4:9], cells(expected))
                self.assertEqual(solution['answer'], answer)

    def test_archives_and_counts(self):
        for path, field in [(PACK, 'sha256'), (GRADES, 'grades_sha256')]:
            self.assertEqual(sha256(path.read_bytes()).hexdigest(), self.state[field])
            with ZipFile(path) as z:
                self.assertEqual(len(z.namelist()), len(set(z.namelist())))
                self.assertIsNone(z.testzip())
        with ZipFile(PACK) as z:
            self.assertEqual(json.loads(z.read('teacher/原件索引.json')), self.sources)
            self.assertEqual(json.loads(z.read('teacher/课标原件.json')), self.standard_sources)
            self.assertEqual(z.read('teacher/数学课标补登.json'), (HERE/'registrations.json').read_bytes())
            self.assertEqual(z.read('teacher/分册原件.json'), (HERE/'alternate-sources.json').read_bytes())
            self.assertEqual(z.read('teacher/分年级核对.csv'), (HERE/'grades.csv').read_bytes())
            self.assertEqual(json.loads(z.read('sha256.json')),
                             {k: sha256(z.read(k)).hexdigest() for k in z.namelist() if k != 'sha256.json'})
            # Count the main workbook by its own question IDs. Volume practice
            # has separate sheets and may share media files with the main pages.
            for filename in ('teacher/分册选练.html', 'student/分册选练.html', 'student/分册题目.csv',
                             'teacher/分册答案.csv', 'teacher/分册录音.csv', 'teacher/分册对照.csv'):
                self.assertIn(filename, z.namelist())
            extra = page(z, 'student/分册选练.html')
            self.assertEqual(self.state['volumes'], dict(groups=21, questions=84, sources=23, same_topic=20))
            self.assertEqual(len(extra['rows']), self.state['volumes']['groups'])
            self.assertCountEqual((r['id'] for r in extra['rows']), ['V109', *(f'V{i}' for i in range(224, 244))])
            self.assertEqual(len(extra['questions']), self.state['volumes']['questions'])
            self.assertFalse(self.student['questions'].keys() & extra['questions'].keys())
            for field, key in [('images', 'figure'), ('recordings', 'audio')]:
                names = {q[key] for q in self.student['questions'].values() if q[key]}
                self.assertEqual(self.state[field], len(names))
                extras = {q[key] for q in extra['questions'].values() if q[key]}
                suffix = '.svg' if key == 'figure' else '.wav'
                self.assertEqual({'student/' + name for name in names | extras},
                                 {n for n in z.namelist() if n.endswith(suffix)})
        self.assertEqual(self.state['by_subject'], Counter(row[2] for row in self.scores))
        self.assertEqual(self.state['by_subject'], {'语文': 52, '英语': 42, '道德与法治': 15, '数学': 5})
        self.assertEqual(self.state['sections'], len({c['section'] for c in self.cards.values()}))
        self.assertEqual(self.state['questions'], len(self.teacher['questions']))
        for field, count in dict(groups=114, main=228, paths=228, activities=114, sections=45, pages=110,
                                 review=330, questions=558, images=5, recordings=2,
                                 grade_topics=9586, grade_questions=23333, grade_supplementary=1050,
                                 grade_total=24383, direct_routes=8165, via_routes=1421).items():
            self.assertEqual(self.state[field], count)
        self.assertEqual(self.state['review'], self.state['questions'] - self.state['main'])

    def test_grade_exports_and_all_review_routes(self):
        with ZipFile(PACK) as z:
            detail = table(z, 'teacher/全年级复习题号.csv')
            summary = table(z, 'teacher/分年级核对.csv')
        self.assertEqual(len(self.review), 9586)
        self.assertEqual(self.old_keys, self.by_key.keys())
        changed = {r['key'] for r in self.previous.values()}
        self.assertEqual(self.old_indirect - changed, {r['key'] for r in self.review if len(r['route']) == 2})
        self.assertEqual(Counter(len(r['route']) for r in self.review), {1: 8165, 2: 1421})
        self.assertEqual(Counter(r['subject'] for r in self.review if r['grade'] == 6), {'数学': 370, '英语': 744})
        self.assertTrue(all(len(r['route']) == 1 for r in self.review if r['grade'] in (6, 9)))
        self.assertEqual(Counter(r['subject'] for r in self.review if r['grade'] == 9), {'数学': 618, '英语': 809})
        codes = {t['topic']: code for code, t in self.tasks.items()}
        with ZipFile(GRADES) as z:
            def entries(name):
                return [row for fn in z.namelist() if fn.endswith('/'+name) for row in table(z, fn)]
            groups = table(z, 'summary.csv')
            self.assertEqual(len(groups), 18)
            self.assertEqual([sum(int(r[i]) for r in groups) for i in (2, 3)], [9586, 23333])
            regular = {r[0] for r in entries('student/题目.csv')}
            extra = {r[1] for r in entries('student/分册补充题.csv')}
            self.assertEqual((len(regular), len(extra), len(regular | extra)), (23333, 1050, 24383))
            pairs = entries('teacher/同页课标.csv')
            self.assertEqual(Counter(r[4] for r in pairs), {'教材两题同条登记': 9504, '预备级课堂观察': 82})
            for r in pairs:
                item = self.by_key[r[0]]
                self.assertEqual((r[2:4], r[5]), (item['ids'], item['section']))
            choices = {r[2]: r for r in entries('teacher/选练.csv')}
            guide = {r[0]: r for r in entries('teacher/年级与学段.csv')}
            self.assertCountEqual((r[0] for r in pairs), self.old_keys)
            self.assertEqual(choices.keys(), self.old_keys)
            self.assertEqual(guide.keys(), self.old_keys)
            self.assertEqual(sum(r[9] == '分条查阅' for r in guide.values()), 235)
        counts = defaultdict(Counter)
        for item, line in zip(self.review, detail, strict=True):
            key, subject, year = item['key'], item['subject'], item['grade']
            group = counts[year, subject]
            group['total'] += 1
            group['early'] += item['section'].startswith('预备级 ')
            same, route = item['same'], item['route']
            group['direct'] += len(route) == 1
            code = codes.get(key, '')
            self.assertEqual(item.get('code', ''), code)
            self.assertEqual(self.topics[key], (subject, year, item['title']))
            self.assertEqual(item['ids'], guide[key][14:16])
            self.assertTrue(set(item['ids']) <= regular)
            self.assertEqual([item['location'], item['source'], item['section'], item['standardUrl']],
                             guide[key][12:14] + guide[key][16:18])
            self.assertEqual(item['standardUrl'], self.entries[subject, item['section']][2])
            self.assertEqual(same['key'], choices[key][8])
            self.assertEqual([key]+[p['key'] for p in route], choices[key][9].split(' → '))
            self.assertEqual(route[-1]['subject'], choices[key][10])
            expected = [code, subject, year, key, item['title'], item['book'], item['location'], item['source'],
                        item['section'], item['standardUrl'], *item['ids'], '直接' if len(route) == 1 else '先复习同科']
            for i, peer in enumerate((same, route[0] if len(route) == 2 else None, route[-1])):
                if not peer:
                    expected.extend(['']*7)
                    continue
                target = peer['key']
                start = route[0]['key'] if i == 2 and len(route) == 2 else key
                # Check each stored hop, without recalculating a shortest path in a later revision.
                self.assertIn(peer['reason'], self.links[frozenset((start, target))])
                self.assertEqual((peer['subject'], peer['grade'], peer['title']), self.topics[target])
                self.assertIn(peer['subject'], CORE)
                self.assertEqual(peer['subject'] == subject, i != 2)
                self.assertTrue(1 <= peer['grade'] <= year)
                self.assertEqual([self.items[q] for q in peer['ids']], [(target, False, False), (target, True, False)])
                expected.extend([peer['subject'], peer['grade'], target, peer['title'], peer['reason'], *peer['ids']])
            self.assertEqual(line, cells(expected))
        self.assertEqual(len(summary), 18)
        for row in summary:
            c = counts.pop((int(row[0]), row[1]))
            self.assertEqual(list(map(int, row[2:])), [c['total'], c['total']-c['early'], c['early'],
                                                       c['direct'], c['total']-c['direct']])
        self.assertFalse(counts)


if __name__ == '__main__':
    unittest.main()
