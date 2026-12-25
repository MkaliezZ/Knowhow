"""R710 Beijing Grade 4, paired review activities and senior arts selections."""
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
HERE = ROOT / 'handoff/R710'
BEFORE = HERE.parent / 'R709'
DIGITS = 'math.pep4b-digits'
HOBBY = 'english.retell-a-hobby-with-the-right-person'
ARTS = 'moe-senior-arts-2020'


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
        cls.arts = read(HERE / 'others.json')
        cls.review = read(HERE / 'review.json')
        cls.audit = read(HERE / 'audit.json')
        pages = cls.new + cls.arts + cls.review + cls.audit
        wanted = {p['topic'] for p in pages}
        wanted.update(p['topic'] for p in read(HERE / 'deferred.json'))
        wanted.update(p['topic'] for p in read(HERE / 'age-boundary.json'))
        visible = wanted | {p[k] for p in pages for k in ('same', 'cross') if k in p}
        cls.topics, cls.questions, cls.links = {}, {}, {}
        cls.pep_six = {}
        for name in ('curriculum', 'subjects/math', 'subjects/english-primary', 'subjects/arts-senior',
                     'subjects/english-links', 'subjects/chinese', 'subjects/civics', 'subjects/physical-education',
                     'subjects/arts', 'subjects/science', 'subjects/history', 'subjects/physics',
                     'subjects/physical-education-senior'):
            data = read(CONTENT / f'{name}.json')
            if name in ('curriculum', 'subjects/english-primary'):
                for t in data['topics']:
                    editions = [e for e in t.get('editions', [])
                                if e['name'] == '人教版 PEP（三年级起点·新教材）' and e['volume'] == '六年级下册']
                    if editions:
                        cls.pep_six[t['id']] = editions
            cls.topics.update((t['id'], t) for t in data['topics'] if t['id'] in visible)
            cls.questions.update((q['id'], q) for q in data['questions'] if q['topic'] in wanted)
            for edge in data['links']:
                a, b = edge['prerequisite'], edge['unlocks']
                if a in wanted or b in wanted:
                    cls.links.setdefault((a, b), []).append(edge)
        cls.rows = {source: read(CONTENT / f'standards/{name}.json')[source]
                    for name, source in [('math', 'moe-math-2025'), ('english', 'en-comp-2025'),
                                         ('arts-senior', ARTS)]}
        cls.entries = curriculum_entries()

    def test_beijing_printed_pages_units_and_curriculum(self):
        self.assertEqual(len(self.new), 66)
        self.assertEqual(len({p['topic'] for p in self.new}), 66)
        for subject, name, offset, units, clauses, numbers in [
                ('数学', '北京版', 6, 9, 14,
                 [2, 5, 6, 8, 9, 10, 13, 18, 21, 23, 24, 25, 26, 28, 32, 35, 37, 38,
                  39, 42, 48, 52, 55, 56, 58, 61, 64, 66, 68, 71, 80, 81, 82, 83, 90, 93]),
                ('英语', '北京版小学英语（平台教材）', 6, 9, 26,
                 [2, 5, 8, 16, 19, 27, 28, 33, 37, 39, 42, 45, 46, 50, 53, 56, 61, 62,
                  64, 67, 70, 73, 76, 78, 82, 84, 87, 90, 94, 97])]:
            group = [p for p in self.new if p['subject'] == subject]
            self.assertEqual([p['printed'] for p in group], numbers)
            self.assertEqual(len({p['section'] for p in group}), clauses)
            self.assertEqual(len({p['unit'] for p in group}), units)
            if subject == '英语':
                self.assertEqual(Counter(p['unit'] for p in group), {
                    'Unit One': 3, 'Unit Two': 4, 'Unit Three': 4, 'Unit Four': 2, 'Unit Five': 5,
                    'Unit Six': 5, 'Unit Seven': 5, 'Unit Eight': 1, 'Reading for Pleasure': 1})
                self.assertTrue(all(p['section'].startswith('一级 ') for p in group))
                self.assertIn('How to Make Zongzi', group[-1]['chapter'])
                old = read(HERE / 'english-original.json')
                self.assertEqual(sorted(int(re.search(r'第 *(\d+) *页', p['location'])[1])
                                        for p in group + old if 'Letters and Sounds' in p['chapter']),
                                 [14, 28, 42, 62, 76, 90])
                lessons = {int(m[1]) for p in group if (m := re.search(r'Lesson (\d+) ·', p['chapter']))}
                self.assertEqual(lessons, set(range(1, 29)) - {4, 7, 9, 27})
                old_lessons = {int(m[1]) for p in old if (m := re.search(r'Lesson (\d+) ·', p['chapter']))}
                self.assertEqual(lessons | old_lessons, set(range(1, 29)))
            else:
                self.assertEqual(Counter(p['unit'] for p in group), {
                    '小数': 9, '小数加、减法': 6, '平行与相交': 3, '图形变换': 7, '解决问题': 4,
                    '“周末一日游”旅游计划': 1, '统计表': 3, '数学百花园': 1, '总复习': 2})
                self.assertTrue(all(p['section'].startswith('第二学段') for p in group))
                # Unit 6 covers negative numbers, placed in Grades 5–6 by the revised standard.
                self.assertFalse(any(72 <= p['printed'] <= 78 for p in group))
            src = {s['url']: s['sha256'] for s in read(HERE / (group[0]['pack'] + '-sources.json'))}
            for p in group:
                self.assertEqual((p['volume'], p['name'], p['scope']), ('四年级下册', name, '普通'))
                self.assertEqual(p['leaf'], p['printed'] + offset)
                self.assertEqual(src[p['reference']], p['sha256'])
                self.assertEqual(src[p['standard_reference'].split('#')[0]], p['standard_sha256'])
        evidence = read(HERE / 'standard-evidence.json')
        self.assertEqual(len(evidence), 14)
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
        records = list(reviewed_pairs(self.new + self.arts))
        self.assertEqual(len(records), 130)
        self.assertEqual(len({q['id'] for _, pair, _ in records for q in pair}), 2 * len(records))
        new_ids = {p['topic'] for p in self.new}
        for p, pair, guide in records:
            with self.subTest(topic=p['topic']):
                self.assertEqual(guide[12:14], p['questions'])
                self.assertEqual([bool(q.get('transfer')) for q in pair], [False, True])
                if p['subject'] == '艺术':
                    self.assertEqual(guide[27], p['classroom_observation'])
                else:
                    self.assertTrue(p['standard_reference'].endswith(f"#page={p['standard_pages'][0] + 3}"))
                self.assertEqual(guide[14], '课标题证')
                low, high = p.get('grade_range', (p['grade'], p['grade']))
                self.assertEqual(guide[3], p['topic_grade'])
                self.assertEqual(guide[4], str(low) if low == high else f'{low}–{high}')
                self.assertEqual(guide[19], p['subject'])
                self.assertNotEqual(guide[23], p['subject'])
                self.assertEqual((guide[21], guide[25]), (p['same'], p['cross']))
                self.assertTrue(guide[22].strip() and guide[26].strip() and p['grade_note'].strip())
                for role in ('same', 'cross'):
                    peer = p[role]
                    self.assertNotIn(peer, new_ids)
                    self.assertLessEqual(self.topics[peer]['grade'], min(low, p['topic_grade']))
                    a, b = peer, p['topic']
                    link, = self.links[a, b]
                    self.assertEqual(link['reason'], guide[22 if role == 'same' else 26])
                    self.assertNotIn((b, a), self.links)
                for q in pair:
                    self.assertEqual(bool(q.get('textbook_only')), p['subject'] == '艺术')
                    self.assertEqual((q['type'], len(q['options']), len(set(q['options']))), ('choice', 3, 3))
                    self.assertIn(q['correct'], range(3))
                    self.assertTrue(all(q[k].strip() for k in ('prompt', 'hint', 'feedback')))
                    self.assertFalse(q.get('audio') or q.get('preview'))

    def test_beijing_and_review_source_digests(self):
        sources = set()
        for name, count in [('math', 100), ('english', 55)]:
            records = read(HERE / f'{name}-sources.json')
            self.assertEqual(len(records), count)
            sources.update(s['sha256'] for s in records)
        sources.update(v for p in self.new + self.review + self.audit + read(HERE / 'related.json')
                       for k, v in p.items() if k.endswith('sha256'))
        self.assertEqual(len(sources), 191)
        sources.update(s['sha256'] for s in read(HERE / 'arts-sources.json'))
        self.assertEqual(len(sources), 204)
        for digest in sources:
            self.assertRegex(digest, r'^[a-f0-9]{64}$')

    def test_arts_twelve_volumes_keep_separate_pairs_and_prior_chapters(self):
        expected = {
            ('沪教', '选择性必修2 音乐情境表演'): [20, 26, 30, 41, 47, 57, 68, 74, 80, 99, 104, 110],
            ('沪教', '选择性必修5 影视与数字媒体艺术实践'): [77, 103, 109],
            ('粤教', '必修1 艺术与生活'): [2, 13, 18, 23, 38, 58, 62, 72, 74],
            ('粤教', '必修2 艺术与文化（上册）'): [44, 45, 48, 49, 57, 62, 66, 76, 83],
            ('粤教', '必修3 艺术与科学'): [17, 65],
            ('粤教', '选择性必修3 舞蹈创编与表演'): [22, 34, 46, 47, 64, 90],
            ('粤教', '选择性必修4 戏剧创编与表演'): [5, 33, 39, 54, 73, 83, 90],
            ('粤教', '选择性必修5 影视与数字媒体艺术实践'): [45, 98],
            ('人教', '必修1 艺术与生活'): [20, 58, 62, 67, 76, 80, 84, 88],
            ('人教', '选择性必修1 美术创意实践'): [24, 68, 77, 81],
            ('人教', '选择性必修2 音乐情境表演'): [20],
            ('人教', '选择性必修5 影视与数字媒体艺术实践'): [10],
        }
        self.assertEqual(len(self.arts), 64)
        frequencies = Counter(p['topic'] for p in self.arts)
        self.assertEqual(len(frequencies), 51)
        self.assertEqual(Counter(frequencies.values()), {1: 41, 2: 7, 3: 3})
        for (publisher, volume), printed in expected.items():
            self.assertCountEqual([p['printed'] for p in self.arts
                                   if p['name'] == publisher + '版高中艺术' and p['volume'] == volume], printed)
        changes = read(HERE / 'changes.json')
        updates = {(c['topic'], c['current']['name'], c['current']['volume']): c for c in changes}
        self.assertEqual((len(changes), len(updates)), (64, 64))
        introductions, same_page = set(), []
        for p in self.arts:
            key = p['topic']
            topic = self.topics[key]
            c = updates.pop((key, p['name'], p['volume']))
            old, current = c['previous'], c['current']
            self.assertEqual((p['subject'], p['band']), ('艺术', '高中'))
            self.assertEqual((p['grade'], p['topic_grade'], p['grade_range']),
                             (topic['grade'], topic['grade'], [topic['grade'], 12]))
            self.assertEqual((c['action'], old['grade_range']), ('append', [10, 12]))
            self.assertNotIn('diagnostic_questions', old)
            self.assertEqual(current['diagnostic_questions'], p['questions'])
            self.assertNotEqual(old['chapter'], current['chapter'])
            if old['reference'] == current['reference']:
                same_page.append((p['name'][:2], p['printed']))
            entries = [e for e in topic['editions'] if e['name'] == p['name'] and e['volume'] == p['volume']]
            self.assertEqual(entries[0], old)
            self.assertIn(current, entries[1:])
            for extra in entries[1:entries.index(current)]:
                self.assertNotIn('diagnostic_questions', extra)
                self.assertTrue(extra['reference'].endswith('#page=8'))
                introductions.add(extra['chapter'])
            for field in ('name', 'volume', 'chapter', 'unit', 'location', 'reader', 'reference', 'grade_range', 'band'):
                self.assertEqual(current[field], p[field])
            if p['name'] == '粤教版高中艺术':
                self.assertEqual(p['reader'], p['reference'].split('#')[0])
                self.assertNotIn('reader', old)
            else:
                self.assertIn(p['book'], p['reader'])
                self.assertEqual(p['reader'], old['reader'])
            self.assertTrue(p['classroom_observation'].strip())
            self.assertNotEqual(p['classroom_observation'], p['observation'])
            self.assertTrue(p['new_same'] and p['new_cross'])
            self.assertEqual((p['section'], p['standard_action'], p['standard_questions']),
                             (c['section'], 'register', p['questions']))
            self.assertEqual((c['standard_action'], c['standard_questions']), ('register', p['questions']))
        self.assertFalse(updates)
        self.assertCountEqual(same_page, [('粤教', 34), ('人教', 80), ('人教', 20), ('人教', 24),
                                          ('人教', 68), ('粤教', 2), ('粤教', 72), ('粤教', 62)])
        self.assertEqual(introductions, {'内于心外于形的音乐情境表演', '享受视听艺术的盛宴'})

    def test_arts_cross_edition_topics_keep_earlier_pairs_and_distinct_links(self):
        prior = [p for p in read(BEFORE / 'others.json') if p['topic'] in {t['topic'] for t in self.arts}]
        self.assertEqual(len(prior), 15)
        pages = self.arts + prior
        self.assertEqual(len({q for p in pages for q in p['questions']}), len(pages) * 2)
        self.assertEqual(len({(p['topic'], p['name'], p['volume']) for p in pages}), len(pages))
        for p in pages:
            entries = self.topics[p['topic']]['editions']
            entry, = [e for e in entries if e.get('diagnostic_questions') == p['questions']]
            self.assertEqual((entry['name'], entry['volume'], entry['reference'], entry['chapter']),
                             (p['name'], p['volume'], p['reference'], p['chapter']))
            self.assertTrue(all(self.questions[q]['textbook_only'] for q in p['questions']))
        for role in ('same', 'cross'):
            self.assertEqual(len({(p['topic'], p[role]) for p in self.arts}), 64)

    def test_arts_original_editions_questions_and_standard_evidence(self):
        originals = read(HERE / 'arts-original.json')
        self.assertEqual(len(originals), 51)
        self.assertEqual({p['topic'] for p in originals}, {p['topic'] for p in self.arts})
        self.assertEqual(sum(len(p['editions']) for p in originals), 270)
        prior_questions = {q['id'] for p in originals for q in p['questions']}
        self.assertEqual(len(prior_questions), 236)
        self.assertTrue(prior_questions.isdisjoint(q for p in self.arts for q in p['questions']))
        self.assertEqual(Counter(len(p['standard']) for p in originals), {0: 25, 1: 26})
        for snapshot in originals:
            key = snapshot['topic']
            live = self.topics[key]
            self.assertEqual((live['title'], live['grade']), (snapshot['title'], snapshot['grade']))
            original = snapshot['editions']
            self.assertEqual(live['editions'][:len(original)], original)
            for q in snapshot['questions']:
                self.assertEqual(q['topic'], key)
                self.assertEqual(self.questions[q['id']], q)
            prior = {q['id'] for q in snapshot['questions']}
            self.assertCountEqual(snapshot['standard'], [
                {'section': row['section'], 'questions': [q for q in row['questions'] if q in prior]}
                for row in self.rows[ARTS] if key in row['topics'] and prior.intersection(row['questions'])])

    def test_arts_out_of_band_topics_keep_only_their_original_senior_references(self):
        boundary = read(HERE / 'age-boundary.json')
        self.assertEqual(Counter(p['grade'] for p in boundary), {4: 3, 6: 1, 8: 3, 9: 2})
        self.assertEqual(sum(p['included_book'] for p in boundary), 8)
        used = {(p['name'], p['volume']) for p in self.arts}
        questions = {qid for p in self.arts for qid in p['questions']}
        for marker in boundary:
            key = marker['topic']
            topic = self.topics[key]
            book = marker['edition'], marker['volume']
            self.assertEqual((topic['grade'], topic['title']), (marker['grade'], marker['title']))
            self.assertEqual(marker['included_book'], book in used)
            self.assertNotIn(key, {p['topic'] for p in self.arts})
            entries = [e for e in topic['editions'] if (e['name'], e['volume']) == book]
            self.assertTrue(any(e.get('grade_range') == [10, 12] and not e.get('diagnostic_questions')
                                for e in entries))
            self.assertTrue(all(questions.isdisjoint(e.get('diagnostic_questions', [])) for e in entries))

    def test_arts_pdf_offsets_archived_2020_standard_and_deferred_topics(self):
        sources = read(HERE / 'arts-sources.json')
        self.assertEqual(len(sources), 13)
        files = {s['url']: s['sha256'] for s in sources}
        archive, = [s for s in sources if s['url'].endswith('.zip')]
        self.assertEqual(archive['archive_member'], '13.普通高中艺术课程标准（2017年版2020年修订）.pdf')
        self.assertEqual(archive['sha256'], '30204dfd2357c6d6f3bd66e55538f1fbb62a952459aff9c0293e3e2d608d004f')
        self.assertEqual(archive['member_sha256'], 'fbdaf07e7ca27e87f5bb7465a31df014c1f4fb811131cd142793ba1fa0b05c23')
        self.assertEqual(len({p['section'] for p in self.arts}), 22)
        rules = {r['section']: r for r in self.rows[ARTS]}
        self.assertEqual(len(rules), len(self.rows[ARTS]))
        self.assertEqual(len({p['reference'] for p in self.arts}), 64)
        self.assertEqual(len({p['sha256'] for p in self.arts}), 12)

        def verify_page(page, book, publisher):
            self.assertEqual(page['leaf'], page['printed'] + {'沪教': 5, '人教': 7, '粤教': 9}[publisher[:2]])
            self.assertEqual(page['reference'], book + '#page=' + str(page['leaf']))
            self.assertEqual(files[book], page['sha256'])

        supporting = []
        for p in self.arts:
            book = p['reference'].split('#')[0]
            verify_page(p, book, p['name'])
            self.assertEqual((p['standard'], p['format'], p['slide']), (ARTS, 'PDF', p['leaf']))
            for extra in p.get('supporting_pages', []):
                verify_page(extra, book, p['name'])
                supporting.append((p['topic'], p['printed'], extra['printed']))
            r = rules[p['section']]
            self.assertIn(p['topic'], r['topics'])
            self.assertTrue(set(p['questions']) <= set(r['questions']))
            self.assertEqual((p['standard_reference'], p['standard_archive_sha256']),
                             (archive['url'], archive['sha256']))
            self.assertEqual((p['standard_file'], p['standard_sha256']),
                             (archive['archive_member'], archive['member_sha256']))
            self.assertEqual((p['standard_pages'], p['standard_pdf_pages']), (r['printed_pages'], r['pdf_pages']))
            self.assertEqual(p['standard_pdf_pages'], [n + 8 for n in p['standard_pages']])
            self.assertEqual((r['reference'], r['archive_member']), (archive['url'], archive['archive_member']))
            self.assertIn('2020', p['standard_status'])
        self.assertEqual(supporting, [
            ('arts.senior-distinguish-recitative-and-aria-by-stage-time-and-word-setting', 76, 73)])
        self.assertEqual(Counter(tuple(p['standard_pages']) for p in self.arts if len(p['standard_pages']) > 1),
                         {(29, 30): 6, (11, 12): 3})
        deferred = read(HERE / 'deferred.json')
        self.assertEqual(len(deferred), 1)
        self.assertEqual(deferred[0]['topic'], 'arts.senior-test-alternative-motion-paths-from-one-painted-pose')
        self.assertEqual(len(deferred[0]['checked']), 5)
        self.assertTrue({p['topic'] for p in self.arts}.isdisjoint(d['topic'] for d in deferred))
        for d in deferred:
            old = d['edition']
            t = self.topics[d['topic']]
            self.assertEqual((d['topic_grade'], d['grade'], old['grade_range']), (t['grade'], t['grade'], [10, 12]))
            self.assertIn(old, t['editions'])
            self.assertNotIn('diagnostic_questions', old)
            self.assertTrue(d['reason'].strip() and d['standard_status'].strip() and d['checked'])
            for check in d['checked']:
                verify_page(check, old['reference'].split('#')[0], old['name'])

    def arts_catalog(self):
        pack = {'topics': list(self.topics.values()), 'questions': list(self.questions.values()),
                'links': [edge for edges in self.links.values() for edge in edges]}
        empty = {'topics': [], 'questions': [], 'links': []}
        files = {CONTENT / 'subjects/arts-senior.json': pack,
                 CONTENT / 'standards/arts-senior.json': {ARTS: self.rows[ARTS]}}
        return patch('export_page_batch.read', side_effect=lambda f: files.get(f, empty))

    def test_arts_filters_teaching_grades_per_edition(self):
        self.assertEqual(Counter(tuple(p['grade_range']) for p in self.arts), {(10, 12): 14, (11, 12): 50})
        with self.arts_catalog():
            for grade, count in ((10, 14), (11, 64), (12, 64)):
                eligible = [dict(p, grade=grade) for p in self.arts if p['topic_grade'] <= grade]
                self.assertEqual(len(list(reviewed_pairs(eligible))), count)
            for p in self.arts:
                for grade in (p['topic_grade'] - 1, 13):
                    with self.subTest(topic=p['topic'], book=p['name'], grade=grade), self.assertRaises(ValueError):
                        list(reviewed_pairs([dict(p, grade=grade)]))

    def test_arts_reject_wrong_range_pair_and_standard_member(self):
        p = next(p for p in self.arts if p['grade'] == 11)
        other = next(p for p in self.arts if p['grade'] == 10)
        with self.arts_catalog():
            self.assertEqual(len(list(reviewed_pairs([p, other]))), 2)
            repeated = next(k for k, n in Counter(r['topic'] for r in self.arts).items() if n == 3)
            first, second, third = [r for r in self.arts if r['topic'] == repeated]
            self.assertEqual(len(list(reviewed_pairs([first, second, third]))), 3)
            with self.assertRaises(ValueError):
                list(reviewed_pairs([dict(first, questions=second['questions'],
                                          standard_questions=second['questions'])]))
            with self.assertRaises(ValueError):
                list(reviewed_pairs([first, first]))
            for key, value in [('grade', 10), ('grade_range', [10, 12]), ('standard_file', 'wrong.pdf'),
                               ('standard_pdf_pages', p['standard_pages']), ('standard_pages', p['standard_pdf_pages']),
                               ('standard_questions', other['questions']), ('standard_action', 'retain')]:
                with self.subTest(field=key), self.assertRaises(ValueError):
                    list(reviewed_pairs([dict(p, **{key: value})]))

    def test_math_page_four_preserves_the_cross_publisher_pair(self):
        placements = read(HERE / 'placement-check.json')
        self.assertEqual([r['printed'] for r in placements], [4, 7, 16, 27, 30, 34, 36, 41, 50, 54, 60, 62, 65, 70, 79, 84, 92])
        math = {p['topic']: p for p in self.audit if p['subject'] == '数学'}
        files = {s['url']: s['sha256'] for s in read(HERE / 'math-sources.json')}
        for anchor in placements:
            key = anchor['topic']
            p = math.pop(key)
            entry = anchor['edition']
            self.assertIn(entry, self.topics[key]['editions'])
            self.assertEqual(entry['diagnostic_questions'], p['questions'])
            self.assertEqual((entry['reference'], anchor['printed'], anchor['leaf'], anchor['sha256']),
                             (p['reference'], p['printed'], p['printed'] + 6, p['sha256']))
            self.assertEqual(files[p['reference']], p['sha256'])
            self.assertEqual(files[anchor['standard_reference'].split('#')[0]], anchor['standard_sha256'])
            self.assertEqual(p['pair_evidence'], [dict(standard=anchor['standard'], section=anchor['section'],
                                                       reference=anchor['standard_reference'], questions=p['questions'],
                                                       printed_pages=anchor['standard_pages'])])
            self.assertEqual(len(anchor['checks']), 2)
            self.assertTrue(all(anchor[k].strip() for k in ('observation', 'excerpt', 'decision')))
        self.assertFalse(math)
        decimal = placements[0]
        self.assertEqual(decimal['topic'], DIGITS)
        pair = [DIGITS + '.pep-four-lower-chapter-review-p36-' + s for s in ('basic', 'transfer')]
        self.assertEqual(decimal['edition']['diagnostic_questions'], pair)
        self.assertEqual((decimal['printed'], decimal['leaf'], decimal['standard_pages']), (4, 10, [21]))
        shared = read(HERE / 'math-shared.json')
        self.assertCountEqual([e['edition']['name'] for e in shared], ['人教版（2011课标）', '人教版（旧版）'])
        self.assertEqual(len({e['reference'] for e in shared}), 1)
        related = read(HERE / 'related.json')
        for entry in shared:
            self.assertEqual((entry['topic'], entry['printed'], entry['leaf']), (DIGITS, 36, 41))
            self.assertEqual(entry['edition']['diagnostic_questions'], pair)
            self.assertEqual(entry['edition']['reference'], entry['reference'])
            self.assertIn(entry['edition'], self.topics[DIGITS]['editions'])
            self.assertIn({k: entry[k] for k in ('reference', 'printed', 'leaf', 'sha256')}, related)

    def test_beijing_fourth_grade_printings_and_original_english_lessons(self):
        papers = {'数学': ('math', 'b033e40e-3e39-4ea6-91e0-b5b267fa6e25'),
                  '英语': ('english', 'd81a9920-1ce0-4e99-9217-e68b1f9de9ec')}
        for subject, (prefix, book) in papers.items():
            sources = {r['url']: r['sha256'] for r in read(HERE / f'{prefix}-sources.json')}
            for p in self.audit + self.new:
                if p['subject'] == subject:
                    self.assertIn(book, p['reference'])
                    self.assertEqual(p['leaf'], p['printed'] + 6)
                    self.assertEqual(sources[p['reference']], p['sha256'])
        pages = {p['reference']: p for p in self.audit if p['subject'] == '英语'}
        self.assertCountEqual([p['printed'] for p in pages.values()],
                              [4, 11, 14, 22, 25, 30, 36, 44, 47, 52, 59, 66, 72, 81, 88, 92, 95])
        self.assertTrue(set(pages).isdisjoint(p['reference'] for p in self.new))
        original = read(HERE / 'english-original.json')
        self.assertEqual(len(original), 17)
        for entry in original:
            p = pages.pop(entry['reference'])
            self.assertIn(papers['英语'][1], entry['reader'])
            self.assertIn(entry, self.topics[p['topic']]['editions'])
            self.assertEqual(entry['diagnostic_questions'], p['questions'])
            self.assertEqual(entry['volume'], '四年级下册')
            if p['topic'] == HOBBY:
                self.assertEqual(p['questions'], [HOBBY + '.r662.basic', HOBBY + '.r662.transfer'])
                self.assertEqual((p['printed'], p['section']), (4, '一级 表11 语法知识 3'))
        self.assertFalse(pages)

    def test_pep_six_lower_keeps_old_print_and_classroom_activities_separate(self):
        sources = read(HERE / 'pep-sources.json')
        self.assertEqual(sources['older_print']['approval'], 2013)
        self.assertEqual(sources['decision']['approval'], 2024)
        self.assertIsNone(sources['decision']['isbn'])
        samples = {s['reference']: s['printed'] for s in sources['samples']['images'] if s['printed']}
        self.assertEqual(sorted(samples.values()), list(range(2, 8)))
        confirmed = [k for k, entries in self.pep_six.items() for e in entries
                     if e.get('reference') in samples and len(e.get('diagnostic_questions', [])) == 2]
        self.assertEqual((len(self.pep_six), sum(map(len, self.pep_six.values()))), (34, 62))
        self.assertEqual((len(set(confirmed)), len(confirmed)), (14, 23))
        pending = read(HERE / 'pep-review.json')
        tasks = read(CONTENT / 'practice/english-six-lower-activities.json')
        self.assertEqual({p['topic'] for p in pending}, self.pep_six.keys() - set(confirmed))
        for n, (p, task) in enumerate(zip(pending, tasks, strict=True), 1):
            self.assertEqual((p['id'], p['topic']), (f'EN6B-{n:02}', task['topic']))
            self.assertIsNone(p['book_printed'])
            self.assertEqual(p['new_questions'], [])
            entries = self.pep_six[p['topic']]
            self.assertEqual(len(entries), p['existing_registrations'])
            pairs = [e['diagnostic_questions'] for e in entries if e.get('diagnostic_questions')]
            if p['topic'] == 'english.timeline-past':
                # Unit 3 reuses the existing exercise without claiming a printed page.
                unit, = [e for e in entries if e.get('chapter', '').startswith('Unit 3 · 单元拓展')]
                self.assertIn('指定版正文待核', unit['location'])
                self.assertNotIn(unit['reference'], samples)
                self.assertEqual([unit['diagnostic_questions']], p['existing_pairs'])
                self.assertEqual(pairs, p['existing_pairs'] * 2)
            else:
                self.assertEqual(pairs, p['existing_pairs'])

    def test_original_pairs_and_thirteen_location_corrections(self):
        self.assertEqual(Counter(p['subject'] for p in self.audit), {'数学': 17, '英语': 17})
        for field in ('reference', 'sha256', 'topic'):
            self.assertEqual(len({p[field] for p in self.audit}), 34)
        originals = Counter()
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
                originals[entry['band']] += 1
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
                self.assertIn(p['section'], {r['section'] for r in rules})
            else:
                self.assertEqual(entry['location'], p['location'])
                self.assertIn(p['section'], {r['section'] for r in rules})
                self.assertEqual(entry['band'], p['band'])
                self.assertEqual(entry['band'], '小学')
        self.assertEqual(originals, {'小学': 34})
        self.assertTrue({p['topic'] for p in self.audit}.isdisjoint(p['topic'] for p in self.review))
        corrections = read(HERE / 'corrections.json')
        self.assertEqual(len(corrections), 13)
        self.assertEqual(sum('mirror' in c for c in corrections), 4)
        pages = {p['topic']: p for p in self.review}
        clues = {'MA4-F02': '午餐', 'MA4-F03': '左面', 'MA4-F04': '风向标', 'MA4-F07': '速度',
                 'EN4-F10': '洗碗机', 'MA4-F10': '度量衡', 'MA4-F11': '百僧百馍', 'MA4-F12': '自评表',
                 'EN4-F13': '小鸡', 'EN4-F14': '川剧', 'EN4-F15': '护士', 'EN4-F16': 'silk',
                 'MA4-F16': '乘法结合律'}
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
            aliases = {'人教版（旧版）', '人教版（2011课标）'}
            if before['name'] in aliases:
                other, = aliases - {before['name']}
                mirror = change['mirror']
                self.assertEqual(mirror['previous'], dict(before, name=other))
                self.assertEqual(mirror['current'], dict(after, name=other))
                self.assertIn(mirror['current'], self.topics[key]['editions'])
                self.assertNotIn(mirror['previous'], self.topics[key]['editions'])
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
        self.assertEqual(len(tasks), 98)
        catalog = {t['id']: t for t in read(CONTENT / 'practice/grade-review-tasks.json')}
        pages = {p['activity']: p for p in self.new + self.review}
        self.assertEqual(set(pages), {f'{tag}{i:02}' for tag, n in [('MA4-D', 36), ('EN4-D', 30),
                                                                    ('MA4-F', 16), ('EN4-F', 16)]
                                      for i in range(1, n + 1)})
        for task in tasks:
            key = task['id']
            p = pages.pop(key)
            self.assertEqual(task, catalog[key])
            self.assertEqual((task['grade'], task['subject'], task['topic'], task['peer']),
                             (4, p['subject'], p['topic'], p['cross']))
            self.assertTrue(all(task[k].strip() for k in ('mode', 'prompt', 'teacher', 'model')))
        self.assertFalse(pages)
        for key, line in [('EN4-D05', 'I’m afraid not. The floor is wet.'),
                          ('EN4-D07', 'peach、watch'), ('EN4-D08', 'Ada makes 50 jumps in one minute.'),
                          ('EN4-D11', 'thin、that、thanks、then'), ('EN4-D15', 'We often draw pictures.'),
                          ('EN4-D18', '先读 phone，再读 white'), ('EN4-D21', 'May I have a try?'),
                          ('EN4-F03', 'Now we’re in the study. I do my homework here.'),
                          ('EN4-F14', 'My mask is pink. It’s smiling.'),
                          ('EN4-D23', 'song、hungry、long'), ('MA4-D07', 'We need thirty tokens.'),
                          ('MA4-D10', 'The book is four yuan.'), ('MA4-D19', '先向下移3格，再向右移2格')]:
            self.assertIn(line, catalog[key]['teacher'])
            self.assertNotIn(line, catalog[key]['prompt'])
        intonation = catalog['EN4-D28']
        self.assertIn('Is it SUN-ny? ↗', intonation['prompt'])
        self.assertIn('It is SUN-ny. ↘', intonation['prompt'])
        self.assertIn('两次句尾都读成下降', intonation['teacher'])
        self.assertIn('第一句', intonation['model'])


class PublishedReview(unittest.TestCase):
    def test_grade_routes_keep_existing_questions_and_shorten_review_paths(self):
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
        self.assertEqual(shortened, {p['topic'] for p in review})
        self.assertEqual(Counter((r[0], r[9].count(' → ')) for r in current.values()),
                         {('英语', 1): 4819, ('数学', 1): 2391, ('数学', 2): 1738, ('英语', 2): 299})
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
            self.assertEqual(current[p['topic']][6:8], p['questions'])

    def test_grade_workbooks_keep_the_selection_boundary(self):
        expected = question_ids(BEFORE)
        expected.update(q for p in read(HERE / 'new.json') for q in p['questions'])
        current = question_ids(HERE)
        self.assertEqual(current, expected)
        self.assertEqual(len(current), 22655)
        for p in read(HERE / 'audit.json'):
            self.assertTrue(set(p['questions']) <= current.keys())
        self.assertTrue(current.keys().isdisjoint(q for p in read(HERE / 'others.json') for q in p['questions']))

    def test_grade_four_teacher_workbook_preserves_the_selected_edition(self):
        def selections(folder):
            with ZipFile(folder / f'Knowhow-{folder.name}-grades-1-9.zip') as archive:
                return {row[0]: row for subject in ('数学', '英语')
                        for row in rows(archive, f'grade-4/{subject}/teacher/同页选练.csv')}

        before, current = selections(BEFORE), selections(HERE)
        for p in read(HERE / 'new.json') + read(HERE / 'review.json'):
            row = current[p['topic']]
            self.assertEqual(row[2:4], ['4', '4'])
            self.assertEqual(row[6:], [p[k] for k in ('name', 'volume', 'unit', 'chapter', 'location',
                                                      'reference', 'reader')] + p['questions'])
        for p in read(HERE / 'audit.json'):
            key = p['topic']
            self.assertEqual(current[key], before[key])
            if key == DIGITS:
                self.assertEqual(current[key][6:8], ['人教版（2011课标）', '四年级下册'])
                self.assertEqual(current[key][11], read(HERE / 'math-shared.json')[0]['reference'])
                self.assertEqual(current[key][13:], p['questions'])
            else:
                self.assertEqual((current[key][11], current[key][13:]), (p['reference'], p['questions']))

    def test_published_handoff_and_checksums(self):
        state = read(HERE / 'state.json')
        self.assertEqual(state['page_pairs'], {'数学': 36, '英语': 30, '艺术': 64})
        self.assertEqual(state['supplement'], {'questions': 128, 'same_subject_links': 64, 'cross_subject_links': 64})
        self.assertEqual(state['shorter_paths'], {'math': 16, 'english': 16})
        for path in HERE.glob('*.zip'):
            if not path.name.endswith('-handoff.zip'):
                self.assertEqual(hashlib.sha256(path.read_bytes()).hexdigest(), state['sha256'][path.name])
        verify = runpy.run_path(str(HERE / 'verify.py'))
        verify['main'](HERE / 'Knowhow-R710-handoff.zip', HERE / 'Knowhow-R710-grade-routes.zip',
                       HERE / 'Knowhow-R710-grades-1-9.zip', BEFORE / 'Knowhow-R709-grade-routes.zip')


if __name__ == '__main__':
    unittest.main()
