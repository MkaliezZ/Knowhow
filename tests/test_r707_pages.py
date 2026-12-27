"""R707 Grade 5 Beijing lessons, reciprocal reviews and cross-grade science selections."""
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
from archive_placements import current_science_reference
from r761_placements import before_r783

ROOT = Path(__file__).resolve().parents[1]
CONTENT = ROOT / 'content'
HERE = ROOT / 'handoff/R707'
BEFORE = HERE.parent / 'R706'
BOOKS = 'english.explain-a-book-preference'
HABIT = 'english.read-habit-advice-distinguish-tip-and-sign-rule'
SCALING = 'math.undo-equal-scaling'
SCIENCE = 'moe-science-2025'
# Primary grade, workbook grade, existing evidence grade and printed evidence page.
PRIOR = {
    'science.hygiene-classroom-paper-scenario': (5, 3, 5, 43),
    'science.operation-throughput-bottleneck-queues': (6, 3, 6, 92),
    'science.push-changes-speed-matched-span': (5, 3, 5, 47),
    'science.floating-object-shape': (4, 2, 3, 44),
    'science.plant-life-sequence-dated-record': (3, 2, 3, 30),
}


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
                     'subjects/english-links', 'subjects/chinese', 'subjects/civics', 'subjects/physical-education'):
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
        self.assertEqual(len(self.new), 70)
        self.assertEqual(len({p['topic'] for p in self.new}), 70)
        for subject, name, offset, units, clauses, numbers in [
                ('数学', '北京版（2022课标）', 6, 9, 15,
                 [3, 5, 7, 9, 10, 12, 14, 19, 24, 26, 28, 30, 33, 35, 39, 43, 44, 46, 52, 56,
                  60, 62, 64, 66, 68, 73, 75, 76, 78, 80, 84, 89, 92, 94, 98, 100, 105, 106, 111, 114]),
                ('英语', '北京版小学英语（平台教材）', 7, 8, 21,
                 [2, 5, 8, 11, 16, 19, 22, 25, 28, 30, 33, 36, 39, 44, 46,
                  50, 53, 56, 59, 62, 64, 67, 70, 73, 78, 81, 84, 87, 92, 94])]:
            group = [p for p in self.new if p['subject'] == subject]
            self.assertEqual([p['printed'] for p in group], numbers)
            self.assertEqual(len({p['section'] for p in group}), clauses)
            self.assertEqual(len({p['unit'] for p in group}), units)
            if subject == '英语':
                self.assertEqual(list(Counter(p['unit'] for p in group).values()), [4, 5, 4, 2, 5, 4, 4, 2])
                self.assertTrue(all(p['section'].startswith('二级 ') for p in group))
                self.assertEqual([int(m[1]) for p in group if (m := re.search(r'Lesson (\d+) ·', p['chapter']))],
                                 list(range(1, 29)))
                self.assertEqual([p['printed'] for p in group if 'Letters and Sounds' in p['chapter']], [28, 62])
            else:
                self.assertEqual(sum('综合实践活动' in p['unit'] for p in group), 4)
                self.assertTrue(all(p['section'].startswith('第三学段') for p in group))
            src = {s['url']: s['sha256'] for s in read(HERE / (group[0]['pack'] + '-sources.json'))}
            for p in group:
                self.assertEqual((p['volume'], p['name'], p['scope']), ('五年级上册', name, '普通'))
                self.assertEqual(p['leaf'], p['printed'] + offset)
                self.assertEqual(src[p['reference']], p['sha256'])
                self.assertEqual(src[p['standard_reference'].split('#')[0]], p['standard_sha256'])
        evidence = read(HERE / 'standard-evidence.json')
        self.assertEqual(len(evidence), 15)
        self.assertTrue(all(r['excerpt'].strip() for r in evidence))
        self.assertCountEqual([(code, r['section'], r['printed'], r['reference'], r['sha256'])
                               for r in evidence for code in r['activities']],
                              [(p['activity'], p['section'], p['standard_pages'], p['standard_reference'],
                                p['standard_sha256']) for p in self.new if p['subject'] == '数学'])
        for p in self.new + self.review:
            self.assertEqual((p['grade'], p['topic_grade']), (5, 5))
            self.assertTrue(p['reference'].endswith(f"/{p['leaf']}.jpg"))
            self.assertEqual(p['standard_start'], p['standard_pages'][0])
            self.assertEqual(self.entries[p['subject'], p['section']][1:],
                             [p['standard_start'], p['standard_reference']])
            self.assertEqual((p['section'], p['questions']), (p['route_section'], p['route_questions']))

    def test_both_question_modes_and_link_directions(self):
        records = list(reviewed_pairs(self.new + self.science))
        self.assertEqual(len(records), 89)
        self.assertEqual(len({q['id'] for _, pair, _ in records for q in pair}), 178)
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
        for name, count in [('math', 85), ('english', 42)]:
            records = read(HERE / f'{name}-sources.json')
            self.assertEqual(len(records), count)
            sources.update(s['sha256'] for s in records)
        sources.update(v for p in self.new + self.review + self.audit + read(HERE / 'related.json')
                       for k, v in p.items() if k.endswith('sha256'))
        self.assertEqual(len(sources), 182)
        sources.update(s['sha256'] for s in read(HERE / 'science-sources.json'))
        self.assertEqual(len(sources), 214)
        for digest in sources:
            self.assertRegex(digest, r'^[a-f0-9]{64}$')

    def test_science_append_preserves_previous_entries_and_curriculum_evidence(self):
        self.assertEqual(Counter(p['standard_action'] for p in self.science),
                         {'register': 14, 'retain': 4, 'register_prior_pair': 1})
        self.assertEqual(Counter(p['topic_grade'] for p in self.science), {1: 5, 2: 7, 3: 3, 4: 1, 5: 2, 6: 1})
        self.assertEqual(Counter(p['grade'] for p in self.science), {1: 7, 2: 7, 3: 5})
        self.assertEqual({p['topic'] for p in self.science if 'prior_evidence' in p}, PRIOR.keys())
        changes = read(HERE / 'changes.json')
        self.assertEqual(len(changes), len(self.science))
        additions = {(c['topic'], c['current']['reference']): c for c in changes}
        for p in self.science:
            key = p['topic']
            topic = self.topics[key]
            row = additions.pop((key, p['reference']))
            self.assertEqual((topic['grade'], row['action']), (p['topic_grade'], 'append'))
            self.assertEqual((p['subject'], p['standard'], p['format']), ('科学', SCIENCE, 'PDF'))
            editions = before_r783(topic)
            for placement in (row['previous'], row['current']):
                self.assertIn(placement, editions)
                self.assertEqual((placement['name'], placement['volume']), (p['name'], p['volume']))
            self.assertNotIn('diagnostic_questions', row['previous'])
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
            if key not in PRIOR:
                self.assertEqual(p['standard_action'], 'register')
                self.assertEqual(prior, p['questions'])
                self.assertEqual((p['topic_grade'] - 1) // 2, (p['grade'] - 1) // 2)
            else:
                proof = p['prior_evidence']
                action = 'register_prior_pair' if key == 'science.floating-object-shape' else 'retain'
                self.assertEqual(p['standard_action'], action)
                self.assertEqual((p['topic_grade'], p['grade'], proof['grade'], proof['printed']), PRIOR[key])
                self.assertEqual(proof['questions'], prior)
                self.assertEqual((proof['grade'] - 1) // 2, (p['topic_grade'] - 1) // 2)
                self.assertLess((p['grade'] - 1) // 2, (p['topic_grade'] - 1) // 2)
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
        retained = [p for p in self.science if p['standard_action'] != 'register']
        with patch('export_page_batch.read', side_effect=lambda f: files.get(f, empty)):
            self.assertEqual(len(list(reviewed_pairs(retained))), 5)
            for p in retained:
                foreign = next(other['standard_questions'] for other in retained if other['topic'] != p['topic'])
                for wrong in (dict(p, grade=p['topic_grade']), dict(p, topic_grade=p['grade']),
                              dict(p, standard_questions=p['questions']),
                              dict(p, standard_questions=p['standard_questions'][::-1]),
                              dict(p, standard_questions=foreign), dict(p, standard_action='register')):
                    with self.subTest(topic=p['topic'], action=p['standard_action']):
                        with self.assertRaises(ValueError):
                            list(reviewed_pairs([wrong]))

    def test_science_pdf_and_deferred_references(self):
        records = read(HERE / 'science-sources.json')
        src = {s['url']: s['sha256'] for s in records}
        editions = {
            ('2017', '三年级上册'): [11, 60], ('2022', '一年级上册'): [4, 10, 26],
            ('2022', '一年级下册'): [4, 28, 29, 43], ('2022', '二年级上册'): [7, 27, 28, 38, 54, 60],
            ('2022', '二年级下册'): [58], ('2022', '三年级上册'): [77], ('2022', '三年级下册'): [53, 83]}
        for (year, volume), pages in editions.items():
            name = f'人教/鄂教版（{year}课标）'
            self.assertEqual(sorted(p['printed'] for p in self.science
                                    if p['name'] == name and p['volume'] == volume), pages)
        self.assertEqual(sum(len(p.get('supporting_pages', [])) for p in self.science), 17)
        extra, = [p for p in self.science if p.get('standard_supporting_pages')]
        self.assertEqual(extra['standard_pages'], [9, 10])
        page, = extra['standard_supporting_pages']
        self.assertEqual(page['printed'], 10)
        self.assertNotEqual(page['reference'], extra['standard_reference'])
        self.assertEqual(src[page['reference']], page['sha256'])
        for p in self.science:
            book = p['reference'].split('#')[0]
            delta = 3 if '2017' in p['name'] else 5
            self.assertEqual(p['leaf'], p['printed'] + delta)
            self.assertTrue(p['reference'].endswith(f"#page={p['leaf']}"))
            self.assertIn(f"印刷第{p['printed']}页", p['location'])
            self.assertTrue(p['standard_check'].strip())
            for q in p.get('supporting_pages', []):
                self.assertTrue(p['supporting_note'].strip())
                self.assertEqual(q['leaf'], q['printed'] + delta)
                self.assertEqual(q['reference'], f"{book}#page={q['leaf']}")
                self.assertEqual(q['sha256'], p['sha256'])
            if p['topic'] in PRIOR:
                prior = p['prior_evidence']
                ref = prior['reference']
                self.assertEqual(src[ref.split('#')[0]], prior['sha256'])
                if p['topic'] == 'science.plant-life-sequence-dated-record':
                    self.assertTrue(prior['registration_reference'].endswith('&page=35'))
                    self.assertTrue(ref.endswith('#page=35'))
                else:
                    self.assertEqual(prior['registration_reference'], ref)
                if ref.endswith('.jpg'):
                    self.assertTrue(ref.endswith(f"/{prior['leaf']}.jpg"))
                else:
                    self.assertTrue(ref.endswith(f"#page={prior['leaf']}"))
            self.assertEqual(src[p['reference'].split('#')[0]], p['sha256'])
            self.assertEqual(src[p['standard_reference']], p['standard_sha256'])
            self.assertEqual(src[p['source_reference'].split('#')[0]], p['original_standard_sha256'])
            offset = 3 if '2017' in p['name'] else 7
            self.assertTrue(p['source_reference'].endswith(f"#page={p['original_standard_pages'][0] + offset}"))
        deferred = read(HERE / 'deferred.json')
        self.assertEqual(len(deferred), 14)
        self.assertEqual(len({item['topic'] for item in deferred}), 13)
        self.assertEqual(sum(len(item['checked']) for item in deferred), 54)
        self.assertEqual({p['topic'] for p in self.science} & {p['topic'] for p in deferred},
                         {'science.floating-object-shape'})
        for item in deferred:
            entry = item['edition']
            current = current_science_reference(item['topic'], entry)
            self.assertIn(current, before_r783(self.topics[item['topic']]))
            self.assertNotIn('diagnostic_questions', current)
            self.assertNotIn('diagnostic_questions', entry)
            self.assertTrue(item['reason'].strip() and item['standard_status'].strip() and item['checked'])
            # A catalog entry may remain unpaired even when a different edition has practice.
            self.assertFalse(any(p['topic'] == item['topic'] and p['name'] == entry['name']
                                 and p['volume'] == entry['volume'] for p in self.science))
            delta = 5
            if '2017' in entry['name']:
                delta = 3 if entry['volume'].endswith('上册') else 2
                self.assertEqual(src[entry['reference'].split('#')[0]], item['directory_sha256'])
            for q in item['checked']:
                self.assertEqual(q['leaf'], q['printed'] + delta)
                self.assertTrue(q['reference'].endswith(f"#page={q['leaf']}"))
                self.assertEqual(src[q['reference'].split('#')[0]], q['sha256'])

    def test_original_math_and_two_printings_of_english_page_three(self):
        anchor = read(HERE / 'placement-check.json')
        self.assertEqual((anchor['topic'], anchor['printed'], anchor['leaf']),
                         ('math.compute-distance-for-decimal-hours', 4, 10))
        self.assertIn(anchor['edition'], self.topics[anchor['topic']]['editions'])
        math, = [p for p in self.audit if p['topic'] == anchor['topic']]
        self.assertEqual((anchor['edition']['reference'], anchor['sha256']), (math['reference'], math['sha256']))
        self.assertEqual(math['questions'], anchor['edition']['diagnostic_questions'])
        self.assertEqual(math['pair_evidence'][0]['section'], anchor['section'])
        self.assertEqual(math['pair_evidence'][0]['printed_pages'], [24])
        editions = read(HERE / 'english-original.json')
        self.assertEqual(len(editions), 2)
        sources = {s['filename']: s for s in read(HERE / 'english-sources.json')}
        pair = [BOOKS + '.r665.basic', BOOKS + '.r665.transfer']
        for prefix, year in [('o1-', '2025'), ('e', '2026')]:
            page = sources[prefix + '10.jpg']
            copyright_page = sources[prefix + '3.jpg']
            self.assertIn(year, copyright_page['purpose'])
            self.assertEqual(copyright_page['url'], page['url'].removesuffix('10.jpg') + '3.jpg')
            entry, = [e for e in editions if e['reference'] == page['url']]
            self.assertIn(entry, self.topics[BOOKS]['editions'])
            self.assertEqual(entry['diagnostic_questions'], pair)
            p, = [p for p in self.audit if p['reference'] == entry['reference']]
            self.assertEqual((p['topic'], p['printed'], p['leaf'], p['sha256']), (BOOKS, 3, 10, page['sha256']))
            self.assertIn('二级 表16 表达性技能 3', [r['section'] for r in p['pair_evidence']])
        self.assertNotEqual(sources['e10.jpg']['sha256'], sources['o1-10.jpg']['sha256'])
        current = sources['e10.jpg']['url'].rsplit('/', 1)[0]
        self.assertTrue(all(p['reference'].rsplit('/', 1)[0] == current for p in self.new if p['subject'] == '英语'))

    def test_original_pairs_and_all_four_location_corrections(self):
        self.assertEqual(Counter(p['subject'] for p in self.audit), {'数学': 6, '英语': 20})
        self.assertEqual(len({p['reference'] for p in self.audit}), 26)
        self.assertEqual(len({p['sha256'] for p in self.audit}), 26)
        self.assertEqual(len({p['topic'] for p in self.audit}), 21)
        different = set()
        for p in self.audit + self.review:
            key = p['topic']
            topic = self.topics[key]
            self.assertEqual((p['grade'], topic['grade']), (5, 5))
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
        self.assertFalse(different)
        self.assertTrue({p['topic'] for p in self.audit}.isdisjoint(p['topic'] for p in self.review))
        repeated = {key for key, count in Counter(p['topic'] for p in self.audit).items() if count == 2}
        self.assertEqual(repeated, {BOOKS, 'math.count-decimal-units-in-a-grid',
                                    'english.match-a-season-to-several-clues',
                                    'english.retell-scenes-with-the-right-helper',
                                    'english.choose-practice-for-a-language-difficulty'})
        for key in repeated:
            first, second = [p for p in self.audit if p['topic'] == key]
            self.assertEqual(first['questions'], second['questions'])
            self.assertEqual(first['name'] == second['name'], key == BOOKS)
        corrections = read(HERE / 'corrections.json')
        self.assertEqual(len(corrections), 4)
        pages = {p['topic']: p for p in self.review}
        clues = {'MA5-E01': '转盘', 'EN5-E02': 'Self-check', 'EN5-E03': '礼物', 'MA5-E12': '俯视'}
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
        self.assertEqual(len(tasks), 102)
        catalog = {t['id']: t for t in read(CONTENT / 'practice/grade-review-tasks.json')}
        pages = {p['activity']: p for p in self.new + self.review}
        self.assertEqual(set(pages), {f'{tag}{i:02}' for tag, n in [('MA5-C', 40), ('EN5-C', 30),
                                                                    ('MA5-E', 16), ('EN5-E', 16)]
                                      for i in range(1, n + 1)})
        for task in tasks:
            key = task['id']
            p = pages.pop(key)
            self.assertEqual(task, catalog[key])
            self.assertEqual((task['grade'], task['subject'], task['topic'], task['peer']),
                             (5, p['subject'], p['topic'], p['cross']))
            self.assertTrue(all(task[k].strip() for k in ('mode', 'prompt', 'teacher', 'model')))
        self.assertFalse(pages)
        for key, line in [('EN5-C06', 'Please read me a story.'), ('EN5-C09', 'I can see a ship.'),
                          ('EN5-C11', 'I always feed the cat.'), ('EN5-C16', 'My uncle lives in Jinan.'),
                          ('EN5-C20', '① play ② fly ③ blue ④ clean'), ('EN5-C29', 'She likes football.')]:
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
        self.assertEqual(shortened, {p['topic'] for p in review} | {HABIT})
        self.assertEqual(current[HABIT][9], HABIT + ' → ' + SCALING)
        self.assertEqual(current[SCALING][9], SCALING + ' → ' + HABIT)
        self.assertEqual(Counter((r[0], r[9].count(' → ')) for r in current.values()),
                         {('英语', 1): 4677, ('数学', 1): 2231, ('数学', 2): 1786, ('英语', 2): 347})
        for p in new + review:
            key = p['topic']
            row = current[key]
            self.assertEqual(row[:2], [p['subject'], '5'])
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
        self.assertEqual(len(current), 22243)
        for p in read(HERE / 'audit.json'):
            self.assertTrue(set(p['questions']) <= current.keys())
        self.assertTrue(current.keys().isdisjoint(q for p in read(HERE / 'others.json') for q in p['questions']))

    def test_published_handoff_and_checksums(self):
        state = read(HERE / 'state.json')
        self.assertEqual(state['page_pairs'], {'数学': 40, '英语': 30, '科学': 19})
        self.assertEqual(state['supplement'], {'questions': 38, 'same_subject_links': 19, 'cross_subject_links': 19})
        self.assertEqual(state['shorter_paths'], {'math': 16, 'english': 17})
        for path in HERE.glob('*.zip'):
            if not path.name.endswith('-handoff.zip'):
                self.assertEqual(hashlib.sha256(path.read_bytes()).hexdigest(), state['sha256'][path.name])
        verify = runpy.run_path(str(HERE / 'verify.py'))
        verify['main'](HERE / 'Knowhow-R707-handoff.zip', HERE / 'Knowhow-R707-grade-routes.zip',
                       HERE / 'Knowhow-R707-grades-1-9.zip', BEFORE / 'Knowhow-R706-grade-routes.zip')


if __name__ == '__main__':
    unittest.main()
