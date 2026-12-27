"""R708 Grade 6 Beijing lessons, reciprocal reviews and cross-grade science selections."""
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

from check_r708_sessions import FESTIVAL, historical_editions
from export_grade_practice import curriculum_entries
from export_page_batch import read, reviewed_pairs
from archive_placements import current_science_reference
from r761_placements import before_r783

ROOT = Path(__file__).resolve().parents[1]
CONTENT = ROOT / 'content'
HERE = ROOT / 'handoff/R708'
BEFORE = HERE.parent / 'R707'
TRIP = 'english.jieli6b-role-p47'
GREETING = 'english.address-the-speaker-in-a-morning-greeting'
ORGANIC = 'science.compare-organic-material-uses-and-life-cycle-evidence'
WATER = 'science.water-downhill-route'
SCIENCE = 'moe-science-2025'


def stage(grade):
    return min((grade + 1) // 2, 4)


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
        cls.science = read(HERE / 'others.json')
        cls.review = read(HERE / 'review.json')
        cls.audit = read(HERE / 'audit.json')
        pages = cls.new + cls.science + cls.review + cls.audit
        wanted = {p['topic'] for p in pages}
        wanted.update(p['topic'] for p in read(HERE / 'deferred.json'))
        visible = wanted | {p[k] for p in pages for k in ('same', 'cross') if k in p}
        cls.topics, cls.questions, cls.links = {}, {}, {}
        for name in ('curriculum', 'subjects/math', 'subjects/english-primary', 'subjects/science',
                     'subjects/english-links', 'subjects/chinese', 'subjects/civics', 'subjects/physical-education',
                     'subjects/biology', 'subjects/geography'):
            data = read(CONTENT / f'{name}.json')
            cls.topics.update((t['id'], t) for t in data['topics'] if t['id'] in visible)
            cls.questions.update((q['id'], q) for q in data['questions'] if q['topic'] in wanted)
            for edge in data['links']:
                a, b = edge['prerequisite'], edge['unlocks']
                if a in wanted or b in wanted:
                    cls.links.setdefault((a, b), []).append(edge)
        cls.rows = {source: read(CONTENT / f'standards/{name}.json')[source]
                    for name, source in [('math', 'moe-math-2025'), ('english', 'en-comp-2025'),
                                         ('science', SCIENCE)]}
        cls.entries = curriculum_entries()

    def test_beijing_printed_pages_units_and_curriculum(self):
        self.assertEqual(len(self.new), 74)
        self.assertEqual(len({p['topic'] for p in self.new}), 74)
        for subject, name, offset, units, clauses, numbers in [
                ('数学', '北京版（2022课标）', 5, 12, 16,
                 [1, 3, 8, 9, 13, 15, 16, 17, 21, 23, 29, 30, 32, 33, 36, 37, 40, 44, 46, 48,
                  50, 55, 57, 62, 65, 67, 69, 71, 74, 78, 80, 84, 87, 89, 91, 92, 93, 94, 99, 103]),
                ('英语', '北京版小学英语（平台教材）', 7, 8, 21,
                 [2, 5, 8, 11, 14, 16, 19, 22, 25, 28, 30, 33, 36, 39, 42, 44, 46,
                  50, 53, 56, 59, 62, 64, 67, 70, 73, 76, 78, 81, 84, 87, 90, 92, 94])]:
            group = [p for p in self.new if p['subject'] == subject]
            self.assertEqual([p['printed'] for p in group], numbers)
            self.assertEqual(len({p['section'] for p in group}), clauses)
            self.assertEqual(len({p['unit'] for p in group}), units)
            if subject == '英语':
                self.assertEqual(list(Counter(p['unit'] for p in group).values()), [5, 5, 5, 2, 5, 5, 5, 2])
                self.assertTrue(all(p['section'].startswith('二级 ') for p in group))
                self.assertEqual([int(m[1]) for p in group if (m := re.search(r'Lesson (\d+) ·', p['chapter']))],
                                 list(range(1, 29)))
                self.assertEqual([p['printed'] for p in group if 'Letters and Sounds' in p['chapter']],
                                 [14, 28, 42, 62, 76, 90])
            else:
                projects = Counter(p['unit'] for p in group if p['unit'].startswith('综合实践活动'))
                self.assertEqual(projects, {'综合实践活动 制订1分钟跳绳标准': 2, '综合实践活动 制订家庭理财方案': 2,
                                            '综合实践活动 营养午餐': 2})
                self.assertTrue(all(p['section'].startswith('第三学段') for p in group))
            src = {s['url']: s['sha256'] for s in read(HERE / (group[0]['pack'] + '-sources.json'))}
            for p in group:
                self.assertEqual((p['volume'], p['name'], p['scope']), ('六年级上册', name, '普通'))
                self.assertEqual(p['leaf'], p['printed'] + offset)
                self.assertEqual(src[p['reference']], p['sha256'])
                self.assertEqual(src[p['standard_reference'].split('#')[0]], p['standard_sha256'])
        evidence = read(HERE / 'standard-evidence.json')
        self.assertEqual(len(evidence), 16)
        self.assertTrue(all(r['excerpt'].strip() for r in evidence))
        self.assertCountEqual([(code, r['section'], r['printed'], r['reference'], r['sha256'])
                               for r in evidence for code in r['activities']],
                              [(p['activity'], p['section'], p['standard_pages'], p['standard_reference'],
                                p['standard_sha256']) for p in self.new if p['subject'] == '数学'])
        for p in self.new + self.review:
            self.assertEqual((p['grade'], p['topic_grade']), (6, 6))
            self.assertTrue(p['reference'].endswith(f"/{p['leaf']}.jpg"))
            self.assertEqual(p['standard_start'], p['standard_pages'][0])
            self.assertEqual(self.entries[p['subject'], p['section']][1:],
                             [p['standard_start'], p['standard_reference']])
            self.assertEqual((p['section'], p['questions']), (p['route_section'], p['route_questions']))

    def test_both_question_modes_and_link_directions(self):
        records = list(reviewed_pairs(self.new + self.science))
        self.assertEqual(len(records), 102)
        self.assertEqual(len({q['id'] for _, pair, _ in records for q in pair}), 204)
        new_ids = {p['topic'] for p in self.new}
        for p, pair, guide in records:
            with self.subTest(topic=p['topic']):
                self.assertEqual(guide[12:14], p['questions'])
                self.assertEqual([bool(q.get('transfer')) for q in pair], [False, True])
                if p['subject'] == '科学':
                    mode = '课标题证'
                    if p['standard_action'] != 'register':
                        mode = '跨年级选练，沿用原知识点的课标题证 ' + '、'.join(p['standard_questions'])
                    self.assertEqual(guide[14], mode)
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
                    self.assertEqual(bool(q.get('textbook_only')), p['subject'] == '科学')
                    self.assertEqual((q['type'], len(q['options']), len(set(q['options']))), ('choice', 3, 3))
                    self.assertIn(q['correct'], range(3))
                    self.assertTrue(all(q[k].strip() for k in ('prompt', 'hint', 'feedback')))
                    self.assertFalse(q.get('audio') or q.get('preview'))

    def test_beijing_and_review_source_digests(self):
        sources = set()
        for name, count in [('math', 102), ('english', 44)]:
            records = read(HERE / f'{name}-sources.json')
            self.assertEqual(len(records), count)
            sources.update(s['sha256'] for s in records)
        sources.update(v for p in self.new + self.review + self.audit + read(HERE / 'related.json')
                       for k, v in p.items() if k.endswith('sha256'))
        self.assertEqual(len(sources), 205)
        sources.update(s['sha256'] for s in read(HERE / 'science-sources.json'))
        self.assertEqual(len(sources), 244)
        for digest in sources:
            self.assertRegex(digest, r'^[a-f0-9]{64}$')

    def test_science_append_preserves_previous_entries_and_curriculum_evidence(self):
        self.assertEqual(Counter(p['standard_action'] for p in self.science), {'register': 27, 'retain': 1})
        self.assertEqual(Counter(p['topic_grade'] for p in self.science), {1: 1, 4: 4, 5: 9, 6: 3, 7: 4, 8: 5, 9: 2})
        self.assertEqual(Counter(p['grade'] for p in self.science), {3: 1, 4: 4, 5: 4, 6: 8, 7: 3, 8: 5, 9: 3})
        self.assertEqual([p['topic'] for p in self.science if 'prior_evidence' in p], [WATER])
        counts = Counter(p['topic'] for p in self.science)
        self.assertEqual((len(counts), counts[ORGANIC]), (26, 3))
        uses = [p for p in self.science if p['topic'] == ORGANIC]
        self.assertEqual({(p['name'][:2], p['volume'], p['printed']) for p in uses},
                         {('武汉', '科学七年级下册', 207), ('浙江', '科学八年级下册', 153), ('浙江', '科学九年级上册', 177)})
        self.assertEqual(len({tuple(p['questions']) for p in uses}), 3)
        for field in ('same', 'cross'):
            self.assertEqual(len({p[field] for p in uses}), 3)
        changes = read(HERE / 'changes.json')
        self.assertEqual(len(changes), len(self.science))
        self.assertEqual(sum(c['previous'] is None for c in changes), 15)
        additions = {(c['topic'], c['current']['reference']): c for c in changes}
        for p in self.science:
            key = p['topic']
            topic = self.topics[key]
            row = additions.pop((key, p['reference']))
            self.assertEqual((topic['grade'], row['action']), (p['topic_grade'], 'append'))
            self.assertEqual((p['subject'], p['standard'], p['format']), ('科学', SCIENCE, 'PDF'))
            matching = [e for e in topic['editions'] if e['name'] == p['name'] and e['volume'] == p['volume']]
            if row['previous'] is None:
                self.assertTrue(p['name'].startswith('人教/鄂教版'))
                self.assertEqual(matching, [row['current']])
            else:
                self.assertNotIn('diagnostic_questions', row['previous'])
                if key == 'science.draw-and-check-climate-graphs':
                    # Another unpaired reference to the same book covers the chart on printed page 170.
                    first, other, appended = matching
                    self.assertEqual((first, appended), (row['previous'], row['current']))
                    self.assertIn('印刷第170页', other['location'])
                    self.assertEqual(other['reference'], first['reference'].split('#')[0] + '#page=177')
                    self.assertNotIn('diagnostic_questions', other)
                else:
                    self.assertEqual(matching, [row['previous'], row['current']])
            self.assertEqual((row['current']['grade'], row['current']['chapter']), (p['grade'], p['chapter']))
            if 'previous_topic_unit' in row:
                self.assertEqual(row['current_topic_unit'], topic['unit'])
                self.assertNotEqual(row['previous_topic_unit'], topic['unit'])
            self.assertEqual(row['current']['diagnostic_questions'], p['questions'])
            self.assertTrue(p['classroom_observation'].strip() and p['grade_note'].strip())
            rule, = [r for r in self.rows[SCIENCE] if r['section'] == p['section']]
            self.assertIn(key, rule['topics'])
            self.assertEqual(rule['reference'], p['standard_reference'])
            printed = re.search(r'印刷第([0-9–]+)页', p['section'])
            self.assertEqual([int(i) for i in printed[1].split('–')], p['standard_pages'])
            self.assertTrue(p['new_same'] and p['new_cross'])
            for field in ('standard_action', 'standard_questions', 'section'):
                self.assertEqual(row[field], p[field])
            prior = p['standard_questions']
            self.assertTrue(set(prior) <= set(rule['questions']))
            self.assertTrue(p['section'].startswith('第' + '一二三四'[stage(topic['grade']) - 1] + '学段'))
            if key != WATER:
                self.assertEqual(p['standard_action'], 'register')
                self.assertEqual(prior, p['questions'])
                self.assertEqual(stage(p['topic_grade']), stage(p['grade']))
            else:
                proof = p['prior_evidence']
                self.assertEqual(p['standard_action'], 'retain')
                self.assertEqual((p['topic_grade'], p['grade'], proof['grade'], proof['printed']), (1, 3, 1, 9))
                self.assertEqual((p['name'], p['printed'], proof['name']), ('苏教版（2022课标）', 43, '大象社版（2022课标）'))
                self.assertEqual(proof['questions'], prior)
                self.assertEqual(prior, [WATER + '.dx-wheel-and-channel', WATER + '.q2'])
                source, = [e for e in topic['editions'] if e.get('reference') == proof['registration_reference']
                           and e.get('diagnostic_questions') == prior]
                for field in ('name', 'volume', 'grade', 'chapter'):
                    self.assertEqual(source[field], proof[field])
                self.assertNotEqual(p['grade'], p['topic_grade'])
                self.assertTrue(set(p['questions']).isdisjoint(prior))
                self.assertFalse(any(set(p['questions']).intersection(rule['questions'])
                                     for rule in self.rows[SCIENCE]))
                self.assertIn(prior, [e.get('diagnostic_questions') for e in topic['editions']])
                for order, qid in enumerate(prior):
                    q = self.questions[qid]
                    self.assertEqual((q['topic'], bool(q.get('transfer'))), (key, bool(order)))
        self.assertFalse(additions)

    def test_science_reject_wrong_question_evidence_and_teaching_grades(self):
        pack = {'topics': list(self.topics.values()), 'questions': list(self.questions.values()),
                'links': [edge for edges in self.links.values() for edge in edges]}
        empty = {'topics': [], 'questions': [], 'links': []}
        files = {CONTENT / 'subjects/science.json': pack,
                 CONTENT / 'standards/science.json': {SCIENCE: self.rows[SCIENCE]}}
        p, = [p for p in self.science if p['standard_action'] != 'register']
        shared = [row for row in self.science if row['topic'] == ORGANIC]
        with patch('export_page_batch.read', side_effect=lambda f: files.get(f, empty)):
            self.assertEqual(len(list(reviewed_pairs([p] + shared))), 4)
            for wrong in (dict(p, grade=p['topic_grade']), dict(p, topic_grade=p['grade']),
                          dict(p, standard_questions=p['questions']),
                          dict(p, standard_questions=p['standard_questions'][::-1]),
                          dict(p, standard_questions=shared[0]['questions']), dict(p, standard_action='register'),
                          dict(shared[0], questions=shared[1]['questions']),
                          dict(shared[0], standard_questions=shared[1]['questions'])):
                with self.subTest(topic=wrong['topic'], action=wrong['standard_action']):
                    with self.assertRaises(ValueError):
                        list(reviewed_pairs([wrong]))

    def test_science_pdf_and_deferred_references(self):
        records = read(HERE / 'science-sources.json')
        src = {s['url']: s['sha256'] for s in records}
        # Keep the PDF offset per volume. Even the two 2014 books differ.
        self.assertEqual(len(records), 39)
        self.assertEqual(len({p['section'] for p in self.science}), 25)
        self.assertCountEqual([(p['printed'], q['printed']) for p in self.science
                               for q in p.get('supporting_pages', [])],
                              [(140, 141), (122, 121), (177, 176), (43, 42), (9, 7)])
        water, = [p for p in self.science if p.get('standard_supporting_pages')]
        self.assertEqual((water['topic'], water['standard_pages']), (WATER, [9, 10]))
        self.assertEqual([q['printed'] for q in water['standard_supporting_pages']], [10])
        editions = {
            ('人教/鄂教版（2017课标）', '五年级上册'): (3, [59, 62, 64, 65]),
            ('人教/鄂教版（2017课标）', '六年级上册'): (3, [45, 51, 64]),
            ('人教/鄂教版（2017课标）', '六年级下册'): (3, [46]),
            ('人教/鄂教版（2017课标）', '四年级下册'): (3, [59, 61]),
            ('人教/鄂教版（2022课标）', '六年级上册'): (5, [55, 56, 57, 79]),
            ('人教/鄂教版（2022课标）', '四年级上册'): (5, [5]),
            ('苏教版（2022课标）', '三年级上册'): (5, [43]),
            ('苏教版（2022课标）', '四年级上册'): (5, [9]),
            ('华东师范大学出版社《科学》（2014年第一版）', '科学九年级下册'): (5, [182]),
            ('华东师范大学出版社《科学》（2022年版课程标准修订教材）', '科学八年级上册'): (7, [177, 187]),
            ('武汉出版社《科学》（2022年版课程标准修订教材）', '科学七年级上册'): (7, [165]),
            ('武汉出版社《科学》（2022年版课程标准修订教材）', '科学七年级下册'): (7, [207]),
            ('武汉出版社《科学》（2022年版课程标准修订教材）', '科学八年级下册'): (7, [140]),
            ('浙江教育出版社《科学》（2014年第一版）', '科学九年级下册'): (7, [122]),
            ('浙江教育出版社《科学》（2022年版课程标准修订教材）', '科学七年级上册'): (7, [177]),
            ('浙江教育出版社《科学》（2022年版课程标准修订教材）', '科学八年级上册'): (6, [153]),
            ('浙江教育出版社《科学》（2022年版课程标准修订教材）', '科学八年级下册'): (7, [153]),
            ('浙江教育出版社《科学》（2022年版课程标准修订教材）', '科学九年级上册'): (6, [177]),
        }
        self.assertEqual({(p['name'], p['volume']) for p in self.science}, editions.keys())
        for (name, volume), (delta, pages) in editions.items():
            group = [p for p in self.science if (p['name'], p['volume']) == (name, volume)]
            self.assertEqual(sorted(p['printed'] for p in group), pages)
            for p in group:
                book = p['reference'].split('#')[0]
                self.assertEqual(p['sha256'], src[book])
                self.assertEqual(p['leaf'], p['printed'] + delta)
                self.assertTrue(p['reference'].endswith(f"#page={p['leaf']}"))
                self.assertIn(f"印刷第{p['printed']}页", p['location'].replace(' ', ''))
                self.assertTrue(p['standard_check'].strip())
                if '2014年第一版' in p['name']:
                    self.assertIn('2022', p['standard_check'])
                    self.assertIn('不能反推', p['standard_check'])
                for q in p.get('supporting_pages', []):
                    self.assertTrue(p['supporting_note'].strip())
                    self.assertEqual(q['leaf'], q['printed'] + delta)
                    self.assertEqual(q['reference'], f"{book}#page={q['leaf']}")
                    self.assertEqual(q['sha256'], p['sha256'])
                if p['topic'] == WATER:
                    prior = p['prior_evidence']
                    self.assertEqual(prior['registration_reference'], prior['reference'])
                    self.assertTrue(prior['reference'].endswith('#page=14'))
                    self.assertEqual(src[prior['reference'].split('#')[0]], prior['sha256'])
                self.assertEqual(src[p['standard_reference']], p['standard_sha256'])
                for q in p.get('standard_supporting_pages', []):
                    self.assertIn(q['printed'], p['standard_pages'][1:])
                    self.assertEqual(src[q['reference']], q['sha256'])
                self.assertEqual(src[p['source_reference'].split('#')[0]], p['original_standard_sha256'])
                offset = 3 if '2017' in name else 7
                self.assertTrue(p['source_reference'].endswith(f"#page={p['original_standard_pages'][0] + offset}"))

        # Check the revised observations separately from the data supplied by the exercises.
        plastic, = [p for p in self.science if p['topic'] == ORGANIC and p['grade'] == 7]
        self.assertIn('包装、管道', plastic['observation'])
        virus, = [p for p in self.science if p['topic'] == 'science.junior-read-microbe-figures']
        self.assertTrue(virus['chapter'].startswith('5.1 病毒的结构和功能'))
        self.assertEqual(virus['reader'], virus['reference'].split('#')[0])
        solution, = [p for p in self.science if p['topic'] == 'science.separate-water-composition-from-physical-form']
        self.assertIn('样品质量和回收记录均为补充材料', solution['observation'])

        deferred = read(HERE / 'deferred.json')
        directory, = [r for r in records if r['file'] == 'record.pdf']
        self.assertEqual(sum('directory_sha256' in d for d in deferred), 6)
        self.assertEqual(len(deferred), 13)
        self.assertEqual(len({d['topic'] for d in deferred}), 12)
        self.assertEqual(sum(len(d['checked']) for d in deferred), 52)
        self.assertTrue({p['topic'] for p in self.science}.isdisjoint(d['topic'] for d in deferred))
        for d in deferred:
            entry = d['edition']
            topic = self.topics[d['topic']]
            self.assertEqual((topic['grade'], entry.get('grade', topic['grade'])), (d['topic_grade'], d['grade']))
            current = current_science_reference(d['topic'], entry)
            self.assertIn(current, before_r783(topic))
            self.assertNotIn('diagnostic_questions', current)
            self.assertTrue(d['reason'].strip() and d['standard_status'].strip() and d['checked'])
            self.assertNotIn('diagnostic_questions', entry)
            delta, _ = editions[entry['name'], entry['volume']]
            if entry['reference'].split('#')[0] == directory['url']:
                self.assertEqual(d['directory_sha256'], directory['sha256'])
            else:
                self.assertNotIn('directory_sha256', d)
            book, = {p['reference'].split('#')[0] for p in self.science
                     if (p['name'], p['volume']) == (entry['name'], entry['volume'])}
            for checked in d['checked']:
                self.assertEqual(checked['leaf'], checked['printed'] + delta)
                self.assertEqual(checked['reference'], f"{book}#page={checked['leaf']}")
                self.assertEqual(checked['sha256'], src[book])

    def test_original_math_and_beijing_jieli_shared_trip_pair(self):
        anchor = read(HERE / 'placement-check.json')
        self.assertEqual((anchor['topic'], anchor['printed'], anchor['leaf']),
                         ('math.pep6a-land-factor', 5, 10))
        self.assertIn(anchor['edition'], self.topics[anchor['topic']]['editions'])
        math, = [p for p in self.audit if p['topic'] == anchor['topic']]
        self.assertEqual((anchor['edition']['reference'], anchor['sha256']), (math['reference'], math['sha256']))
        self.assertEqual(math['questions'], anchor['edition']['diagnostic_questions'])
        self.assertEqual(len(math['pair_evidence']), 2)
        self.assertEqual(math['pair_evidence'][0]['section'], anchor['section'])
        self.assertEqual([e['section'] for e in math['pair_evidence']], [
            '第三学段 · 数与代数 · 内容要求 1. 数与运算（3） · 印刷第24页',
            '第三学段 · 数与代数 · 内容要求 2. 数量关系（6） · 印刷第24页'])
        self.assertIn('水量', anchor['edition']['location'])
        math_files = {s['url']: s['sha256'] for s in read(HERE / 'math-sources.json')}
        self.assertEqual(math_files[anchor['edition']['reference']], anchor['sha256'])
        self.assertEqual(math_files[anchor['standard_reference'].split('#')[0]], anchor['standard_sha256'])
        self.assertTrue(all(e['reference'] == anchor['standard_reference'] for e in math['pair_evidence']))
        self.assertIn('板报', math['reason'])
        self.assertIn('住房', math['reason'])
        self.assertTrue(all(e['printed_pages'] == [24] for e in math['pair_evidence']))
        entry, = read(HERE / 'english-original.json')
        sources = {s['filename']: s for s in read(HERE / 'english-sources.json')}
        page, copyright_page = sources['e10.jpg'], sources['e3.jpg']
        self.assertIn('2026 年 7 月第 1 次印刷', copyright_page['purpose'])
        self.assertEqual(copyright_page['url'], page['url'].removesuffix('10.jpg') + '3.jpg')
        self.assertIn('899e51ef-9692-440a-bba8-a1aacdec0584', entry['reader'])
        self.assertEqual((entry['reference'], entry['volume']), (page['url'], '六年级上册'))
        editions = self.topics[TRIP]['editions']
        self.assertEqual([e for e in editions if e['name'] == '北京版小学英语（平台教材）'], [entry])
        p, = [p for p in self.audit if p['topic'] == TRIP]
        self.assertEqual((p['reference'], p['printed'], p['leaf'], p['sha256']), (page['url'], 3, 10, page['sha256']))
        source = sources['jieli.pdf']
        self.assertEqual(source['sha256'], '133f4acca518b35e471ba475f31f7fedb055b595162ae66c1fe27e49bf26e70a')
        self.assertIn('第 47 页，PDF 第 53 页', source['purpose'])
        self.assertEqual(source['url'], 'https://jks-ai.bdfz.net/pdf/74d234e0-f633-4f6a-ac1d-82c29f3902ba')
        other, = [e for e in editions if e['name'] == '接力版小学英语（三年级起点·刘文渊主编）']
        self.assertEqual((other['grade'], other['volume'], other['reference']), (6, '六年级下册', source['url'] + '#page=53'))
        self.assertEqual(other, read(HERE / 'english-related.json'))
        self.assertIn('第47页', other['chapter'])
        self.assertIn('印刷第 47 页', other['location'])
        pair = [TRIP + '.read', TRIP + '.apply']
        for ids in (entry['diagnostic_questions'], other['diagnostic_questions'], p['questions']):
            self.assertEqual(ids, pair)
        proof, = p['pair_evidence']
        self.assertEqual((proof['section'], proof['printed_pages'], proof['questions']), ('二级 表16 表达性技能 1', [27], pair))
        questions = [self.questions[k] for k in pair]
        self.assertEqual([q['options'][q['correct']] for q in questions], ['To a village.', 'What did you do?'])
        current = page['url'].rsplit('/', 1)[0]
        self.assertTrue(all(p['reference'].rsplit('/', 1)[0] == current for p in self.new if p['subject'] == '英语'))

    def test_original_pairs_and_all_seven_location_corrections(self):
        self.assertEqual(Counter(p['subject'] for p in self.audit), {'数学': 6, '英语': 23})
        self.assertEqual(len({p['reference'] for p in self.audit}), 29)
        self.assertEqual(len({p['sha256'] for p in self.audit}), 29)
        self.assertEqual(len({p['topic'] for p in self.audit}), 27)
        middle = {'EN6-E07': 57, 'EN6-E08': 72, 'EN6-E09': 95, 'EN6-E10': 78, 'EN6-E11': 79, 'EN6-E16': 74}
        originals = Counter()
        different = set()
        for p in self.audit + self.review:
            key = p['topic']
            topic = self.topics[key]
            self.assertEqual((p['grade'], topic['grade']), (6, 6))
            self.assertTrue(p['reference'].endswith(f"/{p['leaf']}.jpg"))
            fields = ('name', 'volume', 'grade', 'reference')
            if 'activity' in p:
                fields += ('unit', 'chapter', 'location')
            entry, = [e for e in historical_editions(topic, p) if all(e.get(f) == p[f] for f in fields)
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
                self.assertEqual(entry['band'], p['band'])
                if p['activity'] in middle:
                    self.assertEqual((topic['band'], entry['band']), ('小学', '初中'))
                    self.assertEqual(entry['name'], '外研版初中英语（五四学制·新教材）')
                    self.assertEqual(entry['volume'], '六年级下册' if p['activity'] == 'EN6-E16' else '六年级上册')
                    self.assertEqual(p['printed'], middle.pop(p['activity']))
                else:
                    self.assertEqual(entry['band'], '小学')
        self.assertFalse(middle)
        self.assertEqual(originals, {'小学': 24, '初中': 5})
        self.assertEqual(different, {FESTIVAL})
        holiday, = [p for p in self.audit if p['topic'] == FESTIVAL]
        proof, = holiday['pair_evidence']
        self.assertEqual((holiday['section'], holiday['printed']), ('二级 表6 人与社会 7', 46))
        self.assertIn('重阳节', holiday['reason'])
        self.assertEqual((proof['section'], proof['printed_pages']), ('二级 表16 理解性技能 8', [26]))
        calendar = read(HERE / 'yilin-calendar.json')
        self.assertIn(calendar['edition'], self.topics[FESTIVAL]['editions'])
        self.assertEqual(calendar['edition']['reference'], holiday['reference'])
        self.assertEqual(calendar['edition']['diagnostic_questions'], holiday['questions'])
        self.assertEqual(calendar['questions'], [self.questions[q] for q in holiday['questions']])
        self.assertTrue({p['topic'] for p in self.audit}.isdisjoint(p['topic'] for p in self.review))
        repeated = {k: n for k, n in Counter(p['topic'] for p in self.audit).items() if n > 1}
        self.assertEqual(repeated, {GREETING: 3})
        entries = [e for e in self.topics[GREETING]['editions']
                   if e.get('reference') in {p['reference'] for p in self.audit if p['topic'] == GREETING}]
        self.assertEqual(len({e['reader'] for e in entries}), 3)
        self.assertEqual(len({e['chapter'] for e in entries}), 1)
        for entry in entries:
            self.assertEqual(entry['diagnostic_questions'], [GREETING + '.r667.basic', GREETING + '.r667.transfer'])
        corrections = read(HERE / 'corrections.json')
        self.assertEqual(len(corrections), 7)
        pages = {p['topic']: p for p in self.review}
        clues = {'EN6-E01': 'Get ready', 'MA6-E01': '跳绳', 'EN6-E04': 'Match and say',
                 'EN6-E05': 'Think and say', 'MA6-E09': '丝带', 'EN6-E13': 'kilometre', 'EN6-E16': '书店'}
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
        self.assertEqual(len(tasks), 106)
        catalog = {t['id']: t for t in read(CONTENT / 'practice/grade-review-tasks.json')}
        pages = {p['activity']: p for p in self.new + self.review}
        self.assertEqual(set(pages), {f'{tag}{i:02}' for tag, n in [('MA6-C', 40), ('EN6-C', 34),
                                                                    ('MA6-E', 16), ('EN6-E', 16)]
                                      for i in range(1, n + 1)})
        for task in tasks:
            key = task['id']
            p = pages.pop(key)
            self.assertEqual(task, catalog[key])
            self.assertEqual((task['grade'], task['subject'], task['topic'], task['peer']),
                             (6, p['subject'], p['topic'], p['cross']))
            self.assertTrue(all(task[k].strip() for k in ('mode', 'prompt', 'teacher', 'model')))
        self.assertFalse(pages)
        for key, line in [('EN6-C02', 'When did May help at the museum?'), ('EN6-C05', 'Here is a chair.'),
                          ('EN6-C10', '① year ② earth ③ wear'), ('EN6-C15', 'I see a door.'),
                          ('EN6-C16', 'Leo took a train to the lake.'), ('EN6-C23', 'I’ll wear a white shirt'),
                          ('EN6-C32', 'The HORSE is tall.'), ('EN6-C33', 'She painted pictures.')]:
            self.assertIn(line, catalog[key]['teacher'])
            self.assertNotIn(line, catalog[key]['prompt'])
        # Read-along tasks intentionally print the words students practise.
        for key, line, hint in [('EN6-C22', 'Put it on. Thank you.', '再分句示范'),
                                ('EN6-C27', 'big box', '不要求夸张停顿')]:
            self.assertIn(line, catalog[key]['prompt'])
            self.assertIn(line, catalog[key]['teacher'])
            self.assertIn(hint, catalog[key]['teacher'])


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
                         {('英语', 1): 4727, ('数学', 1): 2287, ('数学', 2): 1770, ('英语', 2): 331})
        for p in new + review:
            key = p['topic']
            row = current[key]
            self.assertEqual(row[:2], [p['subject'], '6'])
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
        self.assertEqual(len(current), 22391)
        for p in read(HERE / 'audit.json'):
            if p['topic'] == FESTIVAL:
                self.assertTrue(current.keys().isdisjoint(p['questions']))
                self.assertTrue(expected.keys().isdisjoint(p['questions']))
            else:
                self.assertTrue(set(p['questions']) <= current.keys())
        self.assertTrue(current.keys().isdisjoint(q for p in read(HERE / 'others.json') for q in p['questions']))

    def test_published_handoff_and_checksums(self):
        state = read(HERE / 'state.json')
        self.assertEqual(state['page_pairs'], {'数学': 40, '英语': 34, '科学': 28})
        self.assertEqual(state['supplement'], {'questions': 56, 'same_subject_links': 28, 'cross_subject_links': 28})
        self.assertEqual(state['shorter_paths'], {'math': 16, 'english': 16})
        for path in HERE.glob('*.zip'):
            if not path.name.endswith('-handoff.zip'):
                self.assertEqual(hashlib.sha256(path.read_bytes()).hexdigest(), state['sha256'][path.name])
        verify = runpy.run_path(str(HERE / 'verify.py'))
        verify['main'](HERE / 'Knowhow-R708-handoff.zip', HERE / 'Knowhow-R708-grade-routes.zip',
                       HERE / 'Knowhow-R708-grades-1-9.zip', BEFORE / 'Knowhow-R707-grade-routes.zip')


if __name__ == '__main__':
    unittest.main()
