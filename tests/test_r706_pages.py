"""R706 Grade 4 Beijing lessons, reciprocal reviews and PE selections spanning multiple grades."""
from collections import Counter
import csv
import hashlib
import io
from pathlib import Path
import re
import runpy
import unittest
from unittest.mock import patch
from zipfile import ZipFile

from export_grade_practice import curriculum_entries
from export_page_batch import read, reviewed_pairs

ROOT = Path(__file__).resolve().parents[1]
CONTENT = ROOT / 'content'
HERE = ROOT / 'handoff/R706'
BEFORE = HERE.parent / 'R705'
FEELINGS = 'english.match-worry-and-excitement-to-speakers'
SPORTS = 'english.sports-activity-name-and-action-phrase'
MENU = 'math.pep4b-menu'
ORDER = 'english.beijing-four-upper-match-each-order-to-a-menu-column'
FOOTBALL = 'pe.football-level-4-practice'
GAME = 'pe.preserve-a-traditional-game-while-adapting-participation'
ROUTE = 'pe.select-a-locomotor-action-for-a-route'


def rows(archive, name):
    with io.TextIOWrapper(archive.open(name), encoding='utf-8-sig', newline='') as stream:
        reader = csv.reader(stream)
        next(reader)
        yield from reader


def routes(folder):
    with ZipFile(folder / f'Knowhow-{folder.name}-grade-routes.zip') as archive:
        return {r[2]: r for r in rows(archive, 'grade-routes.csv')}


def question_ids(folder):
    with ZipFile(folder / f'Knowhow-{folder.name}-grades-1-9.zip') as archive:
        return Counter(r[0] for name in archive.namelist() if name.endswith('/student/题目.csv')
                       for r in rows(archive, name))


class PageReview(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.new = read(HERE / 'new.json')
        cls.pe = read(HERE / 'others.json')
        cls.review = read(HERE / 'review.json')
        cls.audit = read(HERE / 'audit.json')
        pages = cls.new + cls.pe + cls.review + cls.audit
        wanted = {p['topic'] for p in pages}
        wanted.update(p['topic'] for p in read(HERE / 'deferred.json'))
        visible = wanted | {p[k] for p in pages for k in ('same', 'cross') if k in p}
        cls.topics, cls.questions, cls.links = {}, {}, {}
        for name in ('curriculum', 'subjects/math', 'subjects/english-primary', 'subjects/physical-education',
                     'subjects/english-links', 'subjects/chinese', 'subjects/civics'):
            data = read(CONTENT / f'{name}.json')
            cls.topics.update((t['id'], t) for t in data['topics'] if t['id'] in visible)
            cls.questions.update((q['id'], q) for q in data['questions'] if q['topic'] in wanted)
            for edge in data['links']:
                a, b = edge['prerequisite'], edge['unlocks']
                if a in wanted or b in wanted:
                    cls.links.setdefault((a, b), []).append(edge)
        cls.rows = {source: read(CONTENT / f'standards/{name}.json')[source]
                    for name, source in [('math', 'moe-math-2025'), ('english', 'en-comp-2025'),
                                         ('physical-education', 'moe-pe-health-2025')]}
        cls.entries = curriculum_entries()

    def test_beijing_printed_pages_units_and_curriculum(self):
        self.assertEqual(len(self.new), 68)
        self.assertEqual(len({p['topic'] for p in self.new}), 68)
        for subject, name, offset, units, clauses, numbers in [
                ('数学', '北京版（2022课标）', 5, 11, 12,
                 [2, 4, 7, 12, 17, 21, 23, 24, 25, 29, 31, 35, 37, 38, 40, 44, 48, 50, 52,
                  54, 60, 62, 64, 68, 70, 72, 76, 78, 80, 85, 87, 88, 89, 92, 94, 95, 104, 105]),
                ('英语', '北京版小学英语（平台教材）', 7, 8, 19,
                 [2, 5, 8, 11, 14, 16, 19, 22, 25, 30, 33, 36, 39, 44, 46,
                  50, 53, 56, 59, 64, 67, 70, 73, 78, 81, 84, 87, 90, 92, 94])]:
            group = [p for p in self.new if p['subject'] == subject]
            self.assertEqual([p['printed'] for p in group], numbers)
            self.assertEqual(len({p['section'] for p in group}), clauses)
            self.assertEqual(len({p['unit'] for p in group}), units)
            if subject == '英语':
                self.assertEqual(list(Counter(p['unit'] for p in group).values()), [5, 4, 4, 2, 4, 4, 5, 2])
                self.assertTrue(all(p['section'].startswith('一级 ') for p in group))
                self.assertEqual([int(m[1]) for p in group if (m := re.search(r'Lesson (\d+) ·', p['chapter']))],
                                 list(range(1, 29)))
                self.assertEqual([p['printed'] for p in group if 'Letters and Sounds' in p['chapter']], [14, 90])
            else:
                self.assertEqual(sum('综合实践活动' in p['unit'] for p in group), 5)
                self.assertTrue(all(p['section'].startswith('第二学段') for p in group))
            src = {s['url']: s['sha256'] for s in read(HERE / (group[0]['pack'] + '-sources.json'))}
            for p in group:
                self.assertEqual((p['volume'], p['name'], p['scope']), ('四年级上册', name, '普通'))
                self.assertEqual(p['leaf'], p['printed'] + offset)
                self.assertEqual(src[p['reference']], p['sha256'])
                self.assertEqual(src[p['standard_reference'].split('#')[0]], p['standard_sha256'])
        evidence = read(HERE / 'standard-evidence.json')
        self.assertEqual(len(evidence), 12)
        self.assertTrue(all(r['excerpt'].strip() for r in evidence))
        self.assertCountEqual([(code, r['section'], r['printed'], r['reference'], r['sha256'])
                               for r in evidence for code in r['activities']],
                              [(p['activity'], p['section'], p['standard_pages'], p['standard_reference'],
                                p['standard_sha256']) for p in self.new if p['subject'] == '数学'])
        for p in self.new + self.review:
            self.assertEqual((p['grade'], p['topic_grade']), (4, 4))
            self.assertTrue(p['reference'].endswith(f"/{p['leaf']}.jpg"))
            self.assertEqual(p['standard_start'], p['standard_pages'][0])
            self.assertEqual(self.entries[p['subject'], p['section']][1:],
                             [p['standard_start'], p['standard_reference']])
            self.assertEqual((p['section'], p['questions']), (p['route_section'], p['route_questions']))

    def test_both_question_modes_and_link_directions(self):
        records = list(reviewed_pairs(self.new + self.pe))
        self.assertEqual(len(records), 80)
        new_ids = {p['topic'] for p in self.new}
        for p, pair, guide in records:
            with self.subTest(topic=p['topic']):
                self.assertEqual(guide[12:14], p['questions'])
                self.assertEqual([bool(q.get('transfer')) for q in pair], [False, True])
                self.assertTrue(p['standard_reference'].endswith(f"#page={p['standard_pages'][0] + 3}"))
                self.assertEqual(guide[14], '课标题证')
                low, high = p.get('grade_range', (p['grade'], p['grade']))
                self.assertEqual(guide[3], p['topic_grade'])
                self.assertEqual(guide[4], str(low) if low == high else f'{low}–{high}')
                self.assertEqual(guide[19], p['subject'])
                self.assertNotEqual(guide[23], p['subject'])
                self.assertEqual((guide[21], guide[25]), (p['same'], p['cross']))
                self.assertTrue(guide[22].strip() and guide[26].strip() and p['grade_note'].strip())
                for peer in (p['same'], p['cross']):
                    self.assertNotIn(peer, new_ids)
                    self.assertLessEqual(self.topics[peer]['grade'], min(low, p['topic_grade']))
                    a, b = peer, p['topic']
                    if b == ROUTE and a == p['same']:
                        a, b = b, a  # Keep the original direction of this existing edge.
                    self.assertEqual(len(self.links.get((a, b), [])), 1)
                    self.assertNotIn((b, a), self.links)
                for q in pair:
                    self.assertEqual(bool(q.get('textbook_only')), p['subject'] == '体育与健康')
                    self.assertEqual((q['type'], len(q['options']), len(set(q['options']))), ('choice', 3, 3))
                    self.assertIn(q['correct'], range(3))
                    self.assertTrue(all(q[k].strip() for k in ('prompt', 'hint', 'feedback')))
                    self.assertFalse(q.get('audio') or q.get('preview'))

    def test_pe_preserves_previous_entries_and_links_both_football_pairs(self):
        self.assertEqual(len(self.pe), 12)
        self.assertEqual(len({p['topic'] for p in self.pe}), 11)
        self.assertEqual(Counter(p['volume'] for p in self.pe), {
            '九年级全一册': 2, '体能全一册': 1, '其他民族民间传统体育类运动全一册': 1,
            '基本运动技能全一册': 6, '足球运动全一册': 2})
        self.assertEqual({p['topic']: p['grade_range'] for p in self.pe if 'grade_range' in p},
                         {GAME: [2, 3], FOOTBALL: [6, 8]})
        self.assertEqual([p['topic'] for p in self.pe if not p['new_same']], [ROUTE])
        self.assertTrue(all(p['new_cross'] for p in self.pe))
        changes = read(HERE / 'changes.json')
        self.assertEqual(len(changes), 12)
        additions = {(c['topic'], c['current']['reference']): c for c in changes}
        grades = Counter()
        for p in self.pe:
            key = p['topic']
            topic = self.topics[key]
            row = additions.pop((key, p['reference']))
            self.assertEqual((topic['grade'], row['action']), (p['topic_grade'], 'append'))
            self.assertEqual((p['standard_action'], p['standard_questions']), ('register', p['questions']))
            for field in ('standard_action', 'standard_questions', 'section'):
                self.assertEqual(row[field], p[field])
            for placement in (row['previous'], row['current']):
                self.assertIn(placement, topic['editions'])
                self.assertEqual((placement['name'], placement['volume']), (p['name'], p['volume']))
            self.assertNotIn('diagnostic_questions', row['previous'])
            self.assertEqual(row['current']['diagnostic_questions'], p['questions'])
            self.assertTrue(p['classroom_observation'].strip() and p['standard_check'].strip())
            low, high = p.get('grade_range', [p['grade']] * 2)
            grades.update(range(low, high + 1))
        self.assertFalse(additions)
        self.assertEqual(grades, {1: 6, 2: 1, 3: 1, 5: 1, 6: 1, 7: 1, 8: 1, 9: 3})
        football = {p['printed']: p for p in self.pe if p['topic'] == FOOTBALL}
        self.assertEqual(set(football), {97, 106})
        first, last = football[97], football[106]
        self.assertEqual((first['topic_grade'], last['topic_grade'], last['grade']), (9, 9, 9))
        self.assertNotIn('grade_range', last)
        self.assertTrue(set(first['questions']).isdisjoint(last['questions']))
        self.assertNotEqual(first['chapter'], last['chapter'])

    def test_reject_misplaced_or_widened_football_selections(self):
        # Isolate real PE records so each invalid input does not reload the full catalog.
        pack = {'topics': list(self.topics.values()), 'questions': list(self.questions.values()),
                'links': [edge for edges in self.links.values() for edge in edges]}
        empty = {'topics': [], 'questions': [], 'links': []}
        school = 'moe-pe-health-2025'
        files = {CONTENT / 'subjects/physical-education.json': pack,
                 CONTENT / 'standards/physical-education.json': {school: self.rows[school]}}
        first, last = sorted((p for p in self.pe if p['topic'] == FOOTBALL), key=lambda p: p['printed'])
        with patch('export_page_batch.read', side_effect=lambda f: files.get(f, empty)):
            self.assertEqual(len(list(reviewed_pairs([first, last]))), 2)
            for wrong in (dict(first, grade_range=[6, 9]), dict(first, grade=9),
                          dict(first, topic_grade=8), dict(first, questions=last['questions']),
                          dict(last, standard_questions=first['questions'])):
                with self.subTest(printed=wrong['printed'], grade=wrong['grade']):
                    with self.assertRaises(ValueError):
                        list(reviewed_pairs([wrong]))

    def test_sources_supporting_pages_and_two_deferred_placements(self):
        sources = set()
        for name, count in [('math', 71), ('english', 42), ('pe', 84)]:
            records = read(HERE / f'{name}-sources.json')
            self.assertEqual(len(records), count)
            sources.update(s['sha256'] for s in records)
        sources.update(v for p in self.new + self.review + self.audit + read(HERE / 'related.json')
                       for k, v in p.items() if k.endswith('sha256'))
        self.assertEqual(len(sources), 263)
        for digest in sources:
            self.assertRegex(digest, r'^[a-f0-9]{64}$')
        records = read(HERE / 'pe-sources.json')
        src = {s['url']: s['sha256'] for s in records}
        by_file = {s['file']: s for s in records}
        self.assertEqual(Counter(Path(s['file']).suffix for s in records), {'.jpg': 83, '.pdf': 1})
        self.assertEqual(Counter(p['material_kind'] for p in self.pe), {'学生用书': 2, '教师用书': 10})
        support = {}
        for p in self.pe:
            teacher = p['material_kind'] == '教师用书'
            self.assertEqual('教师用书' in p['name'], teacher)
            self.assertEqual(p['slide'], p['printed'] + (7 if teacher else 5))
            self.assertTrue(p['reference'].endswith(f"/{p['slide']}.jpg"))
            self.assertEqual(src[p['reference']], p['sha256'])
            self.assertEqual(src[p['standard_reference'].split('#')[0]], p['standard_sha256'])
            if p.get('supporting_pages'):
                self.assertTrue(p['supporting_note'].strip())
                support[p['printed']] = [q['printed'] for q in p['supporting_pages']]
                for q in p['supporting_pages']:
                    self.assertEqual(q['slide'], q['printed'] + 7)
                    self.assertEqual(src[q['reference']], q['sha256'])
                    self.assertEqual(q['reference'].rsplit('/', 1)[0], p['reference'].rsplit('/', 1)[0])
        self.assertEqual(support, {24: [101, 107], 196: [192, 194], 75: [6], 76: [75],
                                   97: [84, 86], 106: [100, 102]})
        alternates = read(HERE / 'pe-alternate.json')
        self.assertEqual(len({s['paired_file'] for s in alternates}), 17)
        for alt in alternates:
            original = by_file[alt['paired_file']]
            self.assertTrue(alt['identical'])
            self.assertNotEqual(alt['url'], original['url'])
            self.assertEqual(alt['sha256'], original['sha256'])
        self.assertEqual({k for k in by_file if k.startswith('cmp')}, {'cmpf15.jpg', 'cmpf19.jpg', 'cmpg38.jpg'})
        expected = {'pe.name-main-body-functions-and-where-a-baby-develops': range(10, 24),
                    'pe.changquan-level-3-officiating': range(23, 38)}
        for item in read(HERE / 'deferred.json'):
            self.assertEqual([q['printed'] for q in item['checked']], list(expected.pop(item['topic'])))
            self.assertIn(item['edition'], self.topics[item['topic']]['editions'])
            self.assertNotIn('diagnostic_questions', item['edition'])
            self.assertNotIn(item['topic'], {p['topic'] for p in self.pe})
            self.assertTrue(item['reason'].strip() and item['standard_status'].strip())
            for q in item['checked']:
                self.assertEqual(src[q['reference']], q['sha256'])
        self.assertFalse(expected)

    def test_original_math_and_two_printings_of_english_page_three(self):
        anchor = read(HERE / 'placement-check.json')
        self.assertEqual((anchor['topic'], anchor['printed'], anchor['leaf']),
                         ('math.large-integers-four-digit-groups', 5, 10))
        self.assertIn(anchor['edition'], self.topics[anchor['topic']]['editions'])
        math, = [p for p in self.audit if p['topic'] == anchor['topic']]
        self.assertEqual((anchor['edition']['reference'], anchor['sha256']), (math['reference'], math['sha256']))
        self.assertEqual(math['questions'], anchor['edition']['diagnostic_questions'])
        self.assertEqual(math['pair_evidence'][0]['section'], anchor['section'])
        self.assertEqual(math['pair_evidence'][0]['printed_pages'], [20, 21])
        editions = read(HERE / 'english-original.json')
        self.assertEqual(len(editions), 2)
        sources = {s['filename']: s for s in read(HERE / 'english-sources.json')}
        pair = [FEELINGS + '.r662.basic', FEELINGS + '.r662.transfer']
        for prefix, year in [('o1-', '2025'), ('e', '2026')]:
            page = sources[prefix + '10.jpg']
            copyright_page = sources[prefix + '3.jpg']
            self.assertIn(year, copyright_page['purpose'])
            self.assertEqual(copyright_page['url'], page['url'].removesuffix('10.jpg') + '3.jpg')
            entry, = [e for e in editions if e['reference'] == page['url']]
            self.assertIn(entry, self.topics[FEELINGS]['editions'])
            self.assertEqual(entry['diagnostic_questions'], pair)
            p, = [p for p in self.audit if p['reference'] == entry['reference']]
            self.assertEqual((p['topic'], p['printed'], p['leaf'], p['sha256']), (FEELINGS, 3, 10, page['sha256']))
            self.assertIn('一级 表15 理解性技能 5', [r['section'] for r in p['pair_evidence']])
        self.assertNotEqual(sources['e10.jpg']['sha256'], sources['o1-10.jpg']['sha256'])
        current = sources['e10.jpg']['url'].rsplit('/', 1)[0]
        self.assertTrue(all(p['reference'].rsplit('/', 1)[0] == current for p in self.new if p['subject'] == '英语'))

    def test_original_pairs_and_all_eight_location_corrections(self):
        self.assertEqual(Counter(p['subject'] for p in self.audit), {'数学': 4, '英语': 35})
        self.assertEqual(len({p['reference'] for p in self.audit}), 39)
        self.assertEqual(len({p['sha256'] for p in self.audit}), 35)
        self.assertEqual(len({p['topic'] for p in self.audit}), 23)
        different = set()
        for p in self.audit + self.review:
            key = p['topic']
            topic = self.topics[key]
            self.assertEqual((p['grade'], topic['grade']), (4, 4))
            self.assertTrue(p['reference'].endswith(f"/{p['leaf']}.jpg"))
            fields = ('name', 'volume', 'grade', 'reference')
            if 'activity' in p:
                fields += ('unit', 'chapter', 'location')
            entry, = [e for e in topic['editions'] if all(e.get(f) == p[f] for f in fields)
                      and e.get('diagnostic_questions') == p['questions']]
            for i, qid in enumerate(p['questions']):
                q = self.questions[qid]
                self.assertEqual((q['topic'], bool(q.get('transfer'))), (key, bool(i)))
            standard = 'moe-math-2025' if p['subject'] == '数学' else 'en-comp-2025'
            rules = [r for r in self.rows[standard] if key in r['topics'] and set(p['questions']) <= set(r['questions'])]
            self.assertTrue(rules)
            if 'previous_reference' in p:
                self.assertEqual((p['previous_reference'], p['previous_sha256']), (p['reference'], p['sha256']))
                self.assertTrue(p['reason'].strip())
                # The original route's section can differ from the actual edition questions.
                expected = []
                for r in rules:
                    _, first, reference = self.entries[p['subject'], r['section']]
                    printed = r.get('printed_pages')
                    if not printed:
                        match = re.search(r'印刷第([0-9–]+)页', r['section'])
                        printed = [int(n) for n in match[1].split('–')]
                    self.assertEqual(printed[0], first)
                    expected.append(dict(standard=standard, section=r['section'], questions=p['questions'],
                                         reference=reference, printed_pages=printed))
                self.assertCountEqual(p['pair_evidence'], expected)
                if p['section'] not in {r['section'] for r in rules}:
                    different.add(key)
            else:
                self.assertEqual(entry['location'], p['location'])
                self.assertIn(p['section'], {r['section'] for r in rules})
        self.assertEqual(different, {'english.read-class-timetable-day-period-and-room',
                                     'english.spatial-preposition-static', SPORTS})
        yilin, = [p for p in self.audit if p['topic'] == SPORTS]
        jijiao, = [p for p in self.review if p['topic'] == SPORTS]
        self.assertEqual((yilin['printed'], jijiao['printed']), (32, 26))
        self.assertTrue(yilin['name'].startswith('译林版') and jijiao['name'].startswith('冀教版'))
        self.assertTrue(set(yilin['questions']).isdisjoint(jijiao['questions']))
        corrections = read(HERE / 'corrections.json')
        self.assertEqual(len(corrections), 8)
        pages = {p['topic']: p for p in self.review}
        clues = {'MA4-E01': '排版', 'EN4-E02': '邀请', 'MA4-E08': '斜线', 'EN4-E13': '水滴',
                 'EN4-E14': 'on foot', 'EN4-E15': '球类', 'EN4-E16': '向日葵', 'MA4-E16': '余数'}
        for change in corrections:
            before, after = change['previous'], change['current']
            key = change['topic']
            p = pages[key]
            self.assertEqual(before.keys(), after.keys())
            self.assertEqual({k for k in before if before[k] != after[k]}, {'location'})
            self.assertIn(clues.pop(p['activity']), after['location'])
            self.assertEqual((after['location'], after['diagnostic_questions']), (p['location'], p['questions']))
            self.assertIn(after, self.topics[key]['editions'])
            self.assertNotIn(before, self.topics[key]['editions'])
        self.assertFalse(clues)

    def test_sixteen_reciprocal_reviews_keep_one_link_per_pair(self):
        pages = {p['topic']: p for p in self.review}
        self.assertEqual(Counter(p['subject'] for p in pages.values()), {'数学': 16, '英语': 16})
        for key, p in pages.items():
            peer = pages[p['cross']]
            self.assertEqual(peer['cross'], key)
            self.assertNotEqual(peer['subject'], p['subject'])
            self.assertEqual(p['activity'][2:], peer['activity'][2:])
            self.assertEqual(p['previous_route'].count(' → '), 2)
            self.assertEqual(p['route'], key + ' → ' + p['cross'])
            if p['subject'] == '数学':
                a, b = key, p['cross']
                link, = self.links[a, b]
                self.assertTrue(link['reason'].strip())
                self.assertNotIn((b, a), self.links)

    def test_all_activities_and_explicit_teacher_scripts(self):
        tasks = read(HERE / 'lessons.json')
        self.assertEqual(len(tasks), 100)
        catalog = {t['id']: t for t in read(CONTENT / 'practice/grade-review-tasks.json')}
        pages = {p['activity']: p for p in self.new + self.review}
        self.assertEqual(set(pages), {f'{tag}{i:02}' for tag, n in [('MA4-C', 38), ('EN4-C', 30),
                                                                    ('MA4-E', 16), ('EN4-E', 16)]
                                      for i in range(1, n + 1)})
        for task in tasks:
            key = task['id']
            p = pages.pop(key)
            self.assertEqual(task, catalog[key])
            self.assertEqual((task['grade'], task['subject'], task['topic'], task['peer']),
                             (4, p['subject'], p['topic'], p['cross']))
            self.assertTrue(all(task[k].strip() for k in ('mode', 'prompt', 'teacher', 'model')))
        self.assertFalse(pages)
        for key, scripts in [('EN4-C05', ['he、grape、these']), ('EN4-C07', ['It works!']),
                             ('EN4-C14', ['When I am sad']), ('EN4-C15', ['May I use your card?']),
                             ('EN4-C16', ['How about juice?']), ('EN4-C28', ['water、lantern、sister'])]:
            for line in scripts:
                self.assertIn(line, catalog[key]['teacher'])
                self.assertNotIn(line, catalog[key]['prompt'])


class PublishedReview(unittest.TestCase):
    def test_grade_routes_keep_existing_questions_and_shorten_thirty_three_paths(self):
        old, current = routes(BEFORE), routes(HERE)
        new, review = read(HERE / 'new.json'), read(HERE / 'review.json')
        self.assertEqual(current.keys() - old.keys(), {p['topic'] for p in new})
        self.assertFalse(old.keys() - current.keys())
        shortened = set()
        for key, previous in old.items():
            row = current[key]
            self.assertEqual(previous[:8] + previous[11:], row[:8] + row[11:])
            if previous[9].count(' → ') != row[9].count(' → '):
                self.assertEqual((previous[9].count(' → '), row[9].count(' → ')), (2, 1))
                shortened.add(key)
        self.assertEqual(shortened, {p['topic'] for p in review} | {MENU})
        self.assertEqual(current[MENU][9], MENU + ' → ' + ORDER)
        self.assertEqual(current[ORDER][9], ORDER + ' → ' + MENU)
        self.assertEqual(Counter((r[0], r[9].count(' → ')) for r in current.values()),
                         {('英语', 1): 4630, ('数学', 1): 2175, ('数学', 2): 1802, ('英语', 2): 364})
        for p in new + review:
            key = p['topic']
            row = current[key]
            self.assertEqual(row[:2], [p['subject'], '4'])
            self.assertEqual(row[5:10], [p['section'], *p['questions'], p['same'], key + ' → ' + p['cross']])
            if key in old:
                self.assertEqual(old[key][9], p['previous_route'])
        for p in read(HERE / 'audit.json'):
            self.assertEqual(old[p['topic']][8:10], [p['same'], p['route']])
            self.assertEqual(current[p['topic']][5], p['section'])

    def test_grade_workbooks_keep_the_selection_boundary(self):
        expected = question_ids(BEFORE)
        expected.update(q for p in read(HERE / 'new.json') for q in p['questions'])
        current = question_ids(HERE)
        self.assertEqual(current, expected)
        self.assertEqual(len(current), 22103)
        outside = Counter()
        for p in read(HERE / 'audit.json'):
            basic, transfer = p['questions']
            self.assertEqual(basic in current, transfer in current)
            if basic not in current:
                outside[p['topic']] += 1
        self.assertEqual(outside, {'english.spatial-preposition-static': 2, SPORTS: 1,
                                   'math.mixed-operations-priority-and-parentheses': 1})
        self.assertTrue(current.keys().isdisjoint(q for p in read(HERE / 'others.json') for q in p['questions']))

    def test_published_handoff_and_checksums(self):
        state = read(HERE / 'state.json')
        self.assertEqual(state['page_pairs'], {'数学': 38, '英语': 30, '体育与健康': 12})
        self.assertEqual(state['supplement'], {'questions': 24, 'same_subject_links': 11, 'cross_subject_links': 12})
        for path in HERE.glob('*.zip'):
            if not path.name.endswith('-handoff.zip'):
                self.assertEqual(hashlib.sha256(path.read_bytes()).hexdigest(), state['sha256'][path.name])
        verify = runpy.run_path(str(HERE / 'verify.py'))
        verify['main'](HERE / 'Knowhow-R706-handoff.zip', HERE / 'Knowhow-R706-grade-routes.zip',
                       HERE / 'Knowhow-R706-grades-1-9.zip', BEFORE / 'Knowhow-R705-grade-routes.zip')


if __name__ == '__main__':
    unittest.main()
