"""R704 Grade 9 page links, paired activities and five-four primary PE selections."""
from collections import Counter
import csv
import hashlib
import io
from pathlib import Path
import runpy
import unittest
from zipfile import ZipFile

from export_grade_practice import page_pair, shared_rows, standard_rows
from export_page_batch import read, reviewed_pairs

ROOT = Path(__file__).resolve().parents[1]
CONTENT = ROOT / 'content'
HERE = ROOT / 'handoff/R704'
BEFORE = HERE.parent / 'R703'
CONDITIONAL = 'english.second-conditional-hypothesis'
CLAUSE = '附录 4 第 141 页 · 三（七）2 状语从句'


def rows(archive, name):
    with io.TextIOWrapper(archive.open(name + '.csv'), encoding='utf-8-sig', newline='') as stream:
        reader = csv.reader(stream)
        next(reader)
        yield from reader


def question_ids(path):
    with ZipFile(path) as archive:
        return Counter(row[0] for name in archive.namelist() if name.endswith('/student/题目.csv')
                       for row in rows(archive, name[:-4]))


def routes(folder):
    with ZipFile(folder / f'Knowhow-{folder.name}-grade-routes.zip') as archive:
        return {r[2]: r for r in rows(archive, 'grade-routes')}


class PageReview(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.new = read(HERE / 'new.json')
        cls.pe = read(HERE / 'others.json')
        cls.review = read(HERE / 'review.json')
        cls.audit = read(HERE / 'audit.json')
        wanted = {p['topic'] for p in cls.new + cls.pe + cls.review + cls.audit} | {CONDITIONAL}
        wanted.update(p['topic'] for p in read(HERE / 'deferred.json'))
        cls.topics = {}
        cls.questions = {}
        for pack in ('math', 'english-junior-grade9', 'physical-education'):
            data = read(CONTENT / f'subjects/{pack}.json')
            cls.topics.update((t['id'], t) for t in data['topics'] if t['id'] in wanted)
            cls.questions.update((q['id'], q) for q in data['questions'] if q['topic'] in wanted)

        previous = {p['topic']: [p['subject']] for p in cls.audit + cls.review}
        previous[CONDITIONAL] = ['英语']
        cls.evidence = standard_rows({k: q for k, q in cls.questions.items() if q['topic'] in previous}, previous)

    def test_exact_grade_nine_pages_and_standards(self):
        self.assertEqual(len({p['topic'] for p in self.new}), len(self.new))
        self.assertEqual(Counter(p['subject'] for p in self.new), {'数学': 32, '英语': 26})
        for subject, volume, name, offset, numbers in [
                ('数学', '九年级上册', '浙教版数学（平台教材）', 2,
                 [6, 14, 22, 26, 30, 35, 38, 50, 59, 62, 66, 68, 82, 86, 96, 99, 104, 107,
                  110, 112, 117, 129, 134, 135, 140, 144, 154, 160, 163, 167, 170, 172]),
                ('英语', '九年级下册', '沪外教版英语（平台教材）', 5,
                 [2, 6, 10, 15, 19, 21, 23, 29, 33, 35, 38, 48, 50, 51, 52, 53, 64, 66, 68, 73, 78, 80, 82, 87, 90, 95])]:
            group = [p for p in self.new if p['subject'] == subject]
            self.assertEqual([p['printed'] for p in group], numbers)
            src = {p['url']: p['sha256'] for p in read(HERE / (group[0]['pack'] + '-sources.json'))}
            for p in group:
                self.assertEqual((p['volume'], p['name'], p['scope']), (volume, name, '普通'))
                self.assertEqual(p['leaf'], p['printed'] + offset)
                self.assertEqual(src[p['reference']], p['sha256'])
                self.assertEqual(src[p['standard_reference'].split('#')[0]], p['standard_sha256'])
        evidence = read(HERE / 'standard-evidence.json')
        self.assertEqual(len(evidence), 20)
        self.assertTrue(all(r['excerpt'].strip() for r in evidence))
        self.assertCountEqual([(code, r['section'], r['printed'], r['reference'], r['sha256'])
                               for r in evidence for code in r['activities']],
                              [(p['activity'], p['section'], p['standard_pages'], p['standard_reference'],
                                p['standard_sha256']) for p in self.new if p['subject'] == '数学'])
        for p in self.new + self.review:
            self.assertEqual((p['grade'], p['topic_grade']), (9, 9))
            self.assertTrue(p['reference'].endswith(f"/{p['leaf']}.jpg"))
            self.assertEqual(p['standard_start'], p['standard_pages'][0])
            self.assertEqual((p['section'], p['questions']), (p['route_section'], p['route_questions']))

    def test_both_modes_and_both_subject_links(self):
        records = list(reviewed_pairs(self.new + self.pe))
        self.assertEqual(len(records), 82)
        for p, pair, guide in records:
            with self.subTest(topic=p['topic'], grade=p['grade']):
                self.assertEqual(guide[12:14], p['questions'])
                self.assertEqual([bool(q.get('transfer')) for q in pair], [False, True])
                self.assertTrue(p['standard_reference'].endswith(f"#page={p['standard_pages'][0] + 3}"))
                self.assertEqual(guide[19], p['subject'])
                self.assertNotEqual(guide[23], p['subject'])
                self.assertEqual((guide[21], guide[25]), (p['same'], p['cross']))
                self.assertTrue(guide[22].strip() and guide[26].strip())
                self.assertTrue(p['grade_note'].strip())
                for q in pair:
                    self.assertEqual(bool(q.get('textbook_only')), p['subject'] == '体育与健康')
                    self.assertEqual((q['type'], len(set(q['options']))), ('choice', 3))
                    self.assertIn(q['correct'], range(3))
                    self.assertTrue(all(q[field].strip() for field in ('prompt', 'hint', 'feedback')))

    def test_pe_preserves_main_grades_and_two_separate_spectator_pairs(self):
        self.assertEqual(Counter(p['topic_grade'] for p in self.pe), {1: 4, 2: 4, 3: 5, 4: 5, 5: 3, 6: 3})
        self.assertEqual(Counter(p['grade'] for p in self.pe), {1: 7, 2: 1, 3: 3, 4: 6, 5: 7})
        self.assertEqual(len({p['topic'] for p in self.pe}), 23)
        key = 'pe.observe-a-competition-using-one-rule-and-a-complete-event'
        pairs = [p for p in self.pe if p['topic'] == key]
        self.assertCountEqual([(p['grade'], p['printed'], p['topic_grade']) for p in pairs],
                              [(3, 38, 5), (5, 29, 5)])
        self.assertEqual(len({q for p in pairs for q in p['questions']}), 4)
        changes = read(HERE / 'changes.json')
        self.assertEqual(len(changes), 24)
        additions = {(c['topic'], c['current']['reference']): c for c in changes}
        for p in self.pe:
            topic = self.topics[p['topic']]
            row = additions.pop((p['topic'], p['reference']))
            self.assertEqual((topic['grade'], row['action']), (p['topic_grade'], 'append'))
            self.assertEqual(p['name'], '沪教版体育与健康（五四学制）')
            self.assertEqual(p['volume'], '一二三四五'[p['grade'] - 1] + '年级全一册')
            self.assertTrue(p['classroom_observation'].strip() and p['new_same'] and p['new_cross'])
            self.assertEqual(row['current']['diagnostic_questions'], p['questions'])
            self.assertNotIn('diagnostic_questions', row['previous'])
            for placement in (row['previous'], row['current']):
                self.assertIn(placement, topic['editions'])
                self.assertEqual((placement['volume'], placement['grade']), (p['volume'], p['grade']))
        self.assertFalse(additions)

    def test_pe_primary_alternate_supplement_and_deferred_pages(self):
        src = {s['url']: s['sha256'] for s in read(HERE / 'pe-sources.json')}
        self.assertEqual(len(src), 54)
        primary = {(p['grade'], p['printed']): p['sha256'] for p in self.pe}
        self.assertEqual(len(primary), 24)
        for p in self.pe:
            self.assertEqual(p['slide'], p['printed'] + 5)
            self.assertTrue(p['reference'].endswith(f"/{p['slide']}.jpg"))
            self.assertEqual(src[p['reference']], p['sha256'])
            self.assertEqual(src[p['standard_reference'].split('#')[0]], p['standard_sha256'])
        compared = read(HERE / 'pe-alternate.json')
        self.assertCountEqual([(p['grade'], p['printed']) for p in compared], [k for k in primary if k[0] <= 3])
        for p in compared:
            self.assertEqual(p['identical'], primary[p['grade'], p['printed']] == p['sha256'])
        self.assertEqual({(p['grade'], p['printed']) for p in compared if not p['identical']},
                         {(1, 57), (3, 35)})
        supplement, = read(HERE / 'pe-supplement.json')
        olympics, = [p for p in self.pe if p['topic'] == 'pe.compare-ancient-and-modern-olympic-games-in-context']
        self.assertEqual((olympics['grade'], olympics['printed']), (5, 38))
        self.assertEqual(supplement['url'], olympics['reference'].rsplit('/', 1)[0] + '/47.jpg')
        self.assertIn('第42页', supplement['description'])
        self.assertNotIn(supplement['sha256'], primary.values())
        entry, = read(HERE / 'deferred.json')
        self.assertEqual((entry['topic'], entry['grade']), ('pe.name-main-body-functions-and-where-a-baby-develops', 2))
        self.assertEqual([p['printed'] for p in entry['checked']], list(range(10, 24)))
        for p in entry['checked']:
            self.assertEqual(src[p['reference']], p['sha256'])
        self.assertIn(entry['edition'], self.topics[entry['topic']]['editions'])
        self.assertNotIn(entry['topic'], {p['topic'] for p in self.pe})

    def test_all_source_digests(self):
        sources = {p['sha256'] for name in ('math', 'english', 'conditional', 'pe')
                   for p in read(HERE / f'{name}-sources.json')}
        sources.update(value for p in self.new + self.review + self.audit + read(HERE / 'related.json')
                       for field, value in p.items() if field.endswith('sha256'))
        self.assertEqual(len(sources), 233)
        sources.update(p['sha256'] for name in ('alternate', 'supplement')
                       for p in read(HERE / f'pe-{name}.json'))
        self.assertEqual(len(sources), 236)
        for value in sources:
            self.assertRegex(value, r'^[a-f0-9]{64}$')

    def test_grade_nine_original_pages_and_ten_corrections(self):
        self.assertEqual(Counter(p['subject'] for p in self.audit), {'数学': 8, '英语': 5})
        self.assertEqual(len({p['reference'] for p in self.audit}), 13)
        anchor = read(HERE / 'placement-check.json')
        self.assertEqual((anchor['topic'], anchor['printed'], anchor['leaf']), ('math.parabola-point-constraints', 8, 10))
        self.assertIn(anchor['edition'], self.topics[anchor['topic']]['editions'])
        pages = {p['topic']: p for p in self.audit + self.review}
        self.assertEqual(len(pages), 45)
        questions = {qid: self.questions[qid] for p in pages.values() for qid in p['questions']}
        for key, p in pages.items():
            topic = self.topics[key]
            self.assertEqual((p['grade'], topic['grade']), (9, 9))
            self.assertTrue(p['reference'].endswith(f"/{p['leaf']}.jpg"))
            entry, = [e for e in topic['editions'] if e.get('reference') == p['reference']
                      and e.get('diagnostic_questions') == p['questions']]
            for field in ('name', 'volume', 'grade'):
                self.assertEqual(entry[field], p[field])
            basic, transfer = p['questions']
            self.assertFalse(questions[basic].get('transfer'))
            self.assertTrue(questions[transfer]['transfer'])
            self.assertTrue(all(questions[q]['topic'] == key for q in p['questions']))
            self.assertIn(p['section'], [name for _, name in shared_rows(self.evidence, basic, transfer)])
            if 'previous_reference' in p:
                self.assertEqual((p['previous_reference'], p['previous_sha256']), (p['reference'], p['sha256']))
                self.assertTrue(p['reason'].strip())
            else:
                self.assertEqual(entry['location'], p['location'])
        changes = read(HERE / 'corrections.json')
        self.assertEqual(Counter(pages[x['topic']]['subject'] for x in changes), {'数学': 5, '英语': 5})
        self.assertEqual(len({x['topic'] for x in changes}), 10)
        for change in changes:
            before, after = change['previous'], change['current']
            key = change['topic']
            revised = {'location'}
            if key == 'math.sh54-9a-feasible-peak':
                revised.add('chapter')
                self.assertIn('第36页', after['chapter'])
                self.assertIn('喷泉', after['chapter'])
                self.assertIn('喷泉', after['location'])
                self.assertIn('把坐标原点取在拱轴下方', self.topics[key]['aliases'])
                placements = read(CONTENT / 'textbooks/five-four-r391.json')['math']['placements']
                match, = [x for x in placements if x['topic'] == key]
                self.assertEqual(match['entry'], after)
                self.assertEqual((match['printed'], match['leaf'], match['sha256']), (36, 43, pages[key]['sha256']))
            self.assertEqual(before.keys(), after.keys())
            self.assertEqual({k for k in before if before[k] != after[k]}, revised)
            self.assertEqual(after['chapter'], pages[key]['chapter'])
            self.assertEqual((after['location'], after['diagnostic_questions']),
                             (pages[key]['location'], pages[key]['questions']))
            self.assertIn(after, self.topics[key]['editions'])
            self.assertNotIn(before, self.topics[key]['editions'])

    def test_sixteen_reciprocal_activities_use_one_directed_link_each(self):
        pages = {p['topic']: p for p in self.review}
        self.assertEqual(Counter(p['subject'] for p in pages.values()), {'数学': 16, '英语': 16})
        links = Counter((e['prerequisite'], e['unlocks'])
                        for e in read(CONTENT / 'subjects/english-links.json')['links'] if e['reason'].strip())
        for key, p in pages.items():
            peer = pages[p['cross']]
            self.assertEqual(peer['cross'], key)
            self.assertNotEqual(peer['subject'], p['subject'])
            self.assertEqual(p['activity'][2:], peer['activity'][2:])
            self.assertEqual(p['previous_route'].count(' → '), 2)
            self.assertEqual(p['route'], key + ' → ' + p['cross'])
            if p['subject'] == '数学':
                self.assertEqual(links[key, p['cross']], 1)
                self.assertEqual(links[p['cross'], key], 0)

    def test_classroom_material_for_each_activity(self):
        tasks = read(HERE / 'lessons.json')
        self.assertEqual(len(tasks), 90)
        catalog = {t['id']: t for t in read(CONTENT / 'practice/grade-review-tasks.json')}
        pages = {p['activity']: p for p in self.new + self.review}
        for task in tasks:
            key = task['id']
            p = pages.pop(key)
            self.assertEqual(task, catalog[key])
            self.assertEqual((task['grade'], task['subject'], task['topic'], task['peer']),
                             (9, p['subject'], p['topic'], p['cross']))
            self.assertTrue(all(task[k].strip() for k in ('mode', 'prompt', 'teacher', 'model')))
        self.assertFalse(pages)

    def test_conditional_reading_keeps_the_vocabulary_entry_and_both_outcomes(self):
        conditional = read(HERE / 'conditional.json')
        self.assertEqual(conditional['topic'], CONDITIONAL)
        reading = conditional['entry']
        topic = self.topics[CONDITIONAL]
        self.assertEqual((reading['name'], reading['volume'], reading['grade']),
                         ('沪教版初中英语（五四学制·2013年审定）', '九年级下册', 9))
        self.assertIn('The great flood', reading['chapter'])
        self.assertEqual(reading['unit'], 'Unit 4 Natural disasters · 原创迁移练习')
        self.assertIn('原创迁移练习：', reading['location'])
        parent = reading['unit'].removesuffix(' · 原创迁移练习')
        book = read(CONTENT / 'textbooks/english-junior-shanghai-54-grade9-lower-2013.json')
        lesson, = [row for row in book['lessons'] if row['unit'] == parent
                   and row['reference'] == reading['reference']]
        self.assertIn(51, lesson['printed_pages'])
        self.assertEqual(len(lesson['questions']), 2)
        self.assertIn('第 51 页', reading['location'])
        self.assertIn(reading, topic['editions'])
        vocab, = [e for e in topic['editions'] if e.get('reader') == reading['reader']
                  and e['reference'].endswith('/128.jpg')]
        self.assertIn('第 118 页', vocab['location'])
        self.assertIn('invite', vocab['chapter'])
        sources = {s['filename']: s for s in read(HERE / 'conditional-sources.json')}
        for entry, leaf in ((reading, 61), (vocab, 128)):
            self.assertEqual(entry['reference'], sources[f'e{leaf}.jpg']['url'])
            self.assertTrue(entry['reference'].endswith(f'/{leaf}.jpg'))
        q1, q4, invite = [CONDITIONAL + '.' + suffix for suffix in ('q1', 'q4', 'appendix3-invite-basic')]
        self.assertEqual(reading['diagnostic_questions'], [q1, q4])
        self.assertEqual(vocab['diagnostic_questions'], [invite, q4])
        for qid, answer in [(q1, 'would find'), (q4, 'If we had more seats, we would invite more people.'), (invite, '邀请')]:
            q = self.questions[qid]
            self.assertEqual(q['options'][q['correct']], answer)
            self.assertEqual(q['transfer'], qid == q4)
        rules = read(CONTENT / 'standards/english.json')['en-comp-2025']
        clause, = [r for r in rules if r['section'] == CLAUSE]
        self.assertEqual(clause['printed_pages'], [141])
        self.assertEqual(clause['reference'], sources['e.pdf']['url'] + '#page=144')
        self.assertIn(CONDITIONAL, clause['topics'])
        self.assertTrue({q1, q4} <= set(clause['questions']))
        self.assertNotIn(invite, clause['questions'])
        word, = [r for r in rules if r['section'] == '附录 3 三级词汇表新增词目 · 印刷第 111 页']
        self.assertIn(CONDITIONAL, word['topics'])
        self.assertTrue({invite, q4} <= set(word['questions']))
        reviewed = read(CONTENT / 'practice/grade-page-pairs.json')[CONDITIONAL]
        self.assertEqual(reviewed, {'reference': reading['reference'], 'questions': [q1, q4]})
        # The ordinary route still starts with the invite vocabulary pair.
        row = ['英语'] + [''] * 5 + [invite, q4] + [''] * 3 + [q1, CONDITIONAL + '.q2']
        questions = {k: q for k, q in self.questions.items() if q['topic'] == CONDITIONAL}
        self.assertEqual(page_pair(topic, questions, row, self.evidence, reviewed=reviewed), (reading, [q1, q4]))


class PublishedReview(unittest.TestCase):
    def test_grade_routes_preserve_questions_and_shorten_review_paths(self):
        old, current = routes(BEFORE), routes(HERE)
        new = read(HERE / 'new.json')
        self.assertEqual(current.keys() - old.keys(), {p['topic'] for p in new})
        self.assertFalse(old.keys() - current.keys())
        for p in new + read(HERE / 'review.json') + read(HERE / 'audit.json'):
            key = p['topic']
            row = current[key]
            self.assertEqual(row[:2], [p['subject'], '9'])
            self.assertEqual(row[5:9], [p['section'], *p['questions'], p['same']])
            self.assertEqual(row[9], p['route'] if 'route' in p else key + ' → ' + p['cross'])
            if key in old:
                self.assertEqual(old[key][5:9], row[5:9])
                self.assertEqual(old[key][9], p.get('previous_route', row[9]))
        with ZipFile(HERE / 'Knowhow-R704-grades-1-9.zip') as archive:
            prefix = 'grade-9/英语/teacher/'
            entry, = [r for r in rows(archive, prefix + '同页选练') if r[0] == CONDITIONAL]
            rule, = [r for r in rows(archive, prefix + '同页课标') if r[0] == CONDITIONAL]
            expected = read(HERE / 'conditional.json')['entry']
            self.assertEqual(entry[10:15], [expected['location'], expected['reference'], expected['reader'],
                                             *expected['diagnostic_questions']])
            self.assertEqual(rule[2:4], expected['diagnostic_questions'])
            self.assertEqual(rule[5:], [CLAUSE, *expected['diagnostic_questions']])

    def test_grade_workbooks_add_only_the_new_math_and_english_questions(self):
        expected = question_ids(BEFORE / 'Knowhow-R703-grades-1-9.zip')
        expected.update(q for p in read(HERE / 'new.json') for q in p['questions'])
        self.assertEqual(question_ids(HERE / 'Knowhow-R704-grades-1-9.zip'), expected)

    def test_published_handoff_and_checksums(self):
        state = read(HERE / 'state.json')
        self.assertEqual(state['page_pairs'], {'数学': 32, '英语': 26, '体育与健康': 24})
        self.assertEqual(state['supplement'], {'questions': 48, 'same_subject_links': 24, 'cross_subject_links': 24})
        for f in HERE.glob('*.zip'):
            if not f.name.endswith('-handoff.zip'):
                self.assertEqual(hashlib.sha256(f.read_bytes()).hexdigest(), state['sha256'][f.name])
        grades = HERE / 'Knowhow-R704-grades-1-9.zip'
        verify = runpy.run_path(str(HERE / 'verify.py'))
        verify['main'](HERE / 'Knowhow-R704-handoff.zip', HERE / 'Knowhow-R704-grade-routes.zip',
                       grades, BEFORE / 'Knowhow-R703-grade-routes.zip')


if __name__ == '__main__':
    unittest.main()
