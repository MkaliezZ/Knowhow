"""R705 Beijing Grade 3 pages, reciprocal reviews and art selections across grades."""
from collections import Counter
import csv
import hashlib
import io
from pathlib import Path
import runpy
import unittest
from unittest.mock import patch
from zipfile import ZipFile

from export_grade_practice import curriculum_entries
from export_page_batch import read, reviewed_pairs

ROOT = Path(__file__).resolve().parents[1]
CONTENT = ROOT / 'content'
HERE = ROOT / 'handoff/R705'
BEFORE = HERE.parent / 'R704'
NAMES = 'english.keep-names-with-speakers-in-a-first-meeting'
DIRECTION = 'english.follow-a-body-part-and-action-in-an-english-direction'
MIRROR = 'math.mirror-pose-one-change'
PRIOR = {
    'arts.read-a-worker-outfits-feature-through-the-job-it-supports': (1, 2, 34, 'register_prior_pair'),
    'arts.trace-a-facial-expression-to-changing-feature-shapes': (5, 3, 46, 'register_prior_pair'),
    'arts.find-a-class-life-event-and-plan-shots-for-a-short-film': (5, 6, 36, 'retain'),
    'arts.compare-formal-choices-and-give-evidence-for-an-art-critique': (6, 4, 12, 'retain'),
    'arts.compare-short-music-from-different-cultural-settings': (3, 2, 52, 'retain'),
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
        cls.arts = read(HERE / 'others.json')
        cls.review = read(HERE / 'review.json')
        cls.audit = read(HERE / 'audit.json')
        pages = cls.new + cls.arts + cls.review + cls.audit
        wanted = {p['topic'] for p in pages}
        visible = wanted | {p[k] for p in pages for k in ('same', 'cross') if k in p}
        cls.topics, cls.questions, cls.links = {}, {}, {}
        for name in ('curriculum', 'subjects/math', 'subjects/english-primary', 'subjects/arts',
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
                                         ('arts', 'moe-arts-2025')]}
        cls.entries = curriculum_entries()

    def test_beijing_printed_pages_units_and_curriculum(self):
        self.assertEqual(len(self.new), 66)
        self.assertEqual(len({p['topic'] for p in self.new}), 66)
        for subject, name, offset, units, clauses, numbers in [
                ('数学', '北京版（2022课标）', 5, 11, 13,
                 [3, 6, 10, 11, 12, 17, 18, 19, 21, 22, 24, 27, 29, 36, 37, 40, 47, 49,
                  52, 53, 56, 58, 59, 60, 63, 67, 69, 75, 76, 78, 81, 83, 84, 85, 90, 94]),
                ('英语', '北京版小学英语（2022课标）', 7, 8, 18,
                 [2, 4, 6, 10, 12, 14, 16, 18, 22, 24, 26, 28, 32, 34, 35,
                  38, 40, 42, 44, 48, 50, 52, 54, 58, 60, 62, 64, 68, 70, 71])]:
            group = [p for p in self.new if p['subject'] == subject]
            self.assertEqual([p['printed'] for p in group], numbers)
            self.assertEqual(len({p['section'] for p in group}), clauses)
            self.assertEqual(len({p['unit'] for p in group}), units)
            if subject == '英语':
                self.assertEqual(list(Counter(p['unit'] for p in group).values()), [4, 4, 4, 3, 4, 4, 4, 3])
                self.assertTrue(all(p['section'].startswith('一级 ') for p in group))
            else:
                self.assertEqual(sum('时间管理者' in p['unit'] for p in group), 4)
            src = {s['url']: s['sha256'] for s in read(HERE / (group[0]['pack'] + '-sources.json'))}
            for p in group:
                self.assertEqual((p['volume'], p['name'], p['scope']), ('三年级上册', name, '普通'))
                self.assertEqual(p['leaf'], p['printed'] + offset)
                self.assertEqual(src[p['reference']], p['sha256'])
                self.assertEqual(src[p['standard_reference'].split('#')[0]], p['standard_sha256'])
        evidence = read(HERE / 'standard-evidence.json')
        self.assertEqual(len(evidence), 13)
        self.assertTrue(all(r['excerpt'].strip() for r in evidence))
        self.assertCountEqual([(code, r['section'], r['printed'], r['reference'], r['sha256'])
                               for r in evidence for code in r['activities']],
                              [(p['activity'], p['section'], p['standard_pages'], p['standard_reference'],
                                p['standard_sha256']) for p in self.new if p['subject'] == '数学'])
        for p in self.new + self.review:
            self.assertEqual((p['grade'], p['topic_grade']), (3, 3))
            self.assertTrue(p['reference'].endswith(f"/{p['leaf']}.jpg"))
            self.assertEqual(p['standard_start'], p['standard_pages'][0])
            self.assertEqual(self.entries[p['subject'], p['section']][1:],
                             [p['standard_start'], p['standard_reference']])
            self.assertEqual((p['section'], p['questions']), (p['route_section'], p['route_questions']))

    def test_both_question_modes_and_link_directions(self):
        records = list(reviewed_pairs(self.new + self.arts))
        self.assertEqual(len(records), 80)
        new_ids = {p['topic'] for p in self.new}
        for p, pair, guide in records:
            with self.subTest(topic=p['topic']):
                self.assertEqual(guide[12:14], p['questions'])
                self.assertEqual([bool(q.get('transfer')) for q in pair], [False, True])
                self.assertTrue(p['standard_reference'].endswith(f"#page={p['standard_pages'][0] + 3}"))
                expected = '课标题证'
                if p['topic'] in PRIOR:
                    expected = '跨年级选练，沿用原知识点的课标题证 ' + '、'.join(p['standard_questions'])
                self.assertEqual(guide[14], expected)
                self.assertEqual(guide[19], p['subject'])
                self.assertNotEqual(guide[23], p['subject'])
                self.assertEqual((guide[21], guide[25]), (p['same'], p['cross']))
                self.assertTrue(guide[22].strip() and guide[26].strip() and p['grade_note'].strip())
                for peer in (p['same'], p['cross']):
                    self.assertNotIn(peer, new_ids)
                    self.assertLessEqual(self.topics[peer]['grade'], min(p['grade'], p['topic_grade']))
                    self.assertEqual(len(self.links.get((peer, p['topic']), [])), 1)
                    self.assertNotIn((p['topic'], peer), self.links)
                for q in pair:
                    self.assertEqual(bool(q.get('textbook_only')), p['subject'] == '艺术')
                    self.assertEqual((q['type'], len(q['options']), len(set(q['options']))), ('choice', 3, 3))
                    self.assertIn(q['correct'], range(3))
                    self.assertTrue(all(q[k].strip() for k in ('prompt', 'hint', 'feedback')))
                    self.assertFalse(q.get('audio') or q.get('preview'))

    def test_art_preserves_prior_placements_and_distinguishes_evidence_from_exercise(self):
        self.assertEqual(Counter(p['volume'] for p in self.arts),
                         {'一年级下册': 7, '三年级上册': 1, '三年级下册': 2,
                          '五年级上册': 2, '六年级上册': 1, '三年级上册（简谱）': 1})
        self.assertEqual({p['topic']: (p['grade'], p['topic_grade'], p['printed'], p['standard_action'])
                          for p in self.arts if p['standard_action'] != 'register'}, PRIOR)
        self.assertCountEqual([(p['grade'], p['topic_grade'], p['printed']) for p in self.arts
                               if p['grade'] != p['topic_grade'] and p['topic'] not in PRIOR],
                              [(3, 4, 13), (3, 4, 37)])
        changes = read(HERE / 'changes.json')
        self.assertEqual(len(changes), 14)
        self.assertEqual(sum('previous_topic_unit' in c for c in changes), 7)
        additions = {c['topic']: c for c in changes}
        rules = self.rows['moe-arts-2025']
        registered = {q for rule in rules for q in rule['questions']}
        for p in self.arts:
            key, selected, evidence = p['topic'], p['questions'], p['standard_questions']
            topic, row = self.topics[key], additions.pop(key)
            self.assertEqual((topic['grade'], row['action']), (p['topic_grade'], 'append'))
            self.assertEqual(p['volume'][0], '一二三四五六'[p['grade'] - 1])
            self.assertTrue(p['classroom_observation'].strip() and p['new_same'] and p['new_cross'])
            if 'previous_topic_unit' in row:
                self.assertNotEqual(row['previous_topic_unit'], row['current_topic_unit'])
                self.assertEqual(topic['unit'], row['current_topic_unit'])
            self.assertEqual(row['current']['diagnostic_questions'], selected)
            self.assertNotIn('diagnostic_questions', row['previous'])
            for placement in (row['previous'], row['current']):
                self.assertIn(placement, topic['editions'])
                self.assertEqual((placement['volume'], placement['grade']), (p['volume'], p['grade']))
            for field in ('standard_action', 'section', 'standard_questions'):
                self.assertEqual(row[field], p[field])
            rule, = [r for r in rules if r['section'] == p['section']]
            self.assertIn(key, rule['topics'])
            self.assertTrue(set(evidence) <= set(rule['questions']))
            if key in PRIOR:
                self.assertTrue(registered.isdisjoint(selected))
                self.assertTrue(any(e.get('diagnostic_questions') == evidence for e in topic['editions']))
            else:
                self.assertEqual(selected, evidence)
        self.assertFalse(additions)

    def test_export_rejects_replacing_prior_art_evidence(self):
        # Reuse a small, real subset instead of reading the full catalog for every mutation.
        packages = {'topics': list(self.topics.values()), 'questions': list(self.questions.values()),
                    'links': [edge for edges in self.links.values() for edge in edges]}
        empty = {'topics': [], 'questions': [], 'links': []}
        rules = [dict(r, questions=r['questions'][:]) for r in self.rows['moe-arts-2025']]
        files = {CONTENT / 'subjects/arts.json': packages,
                 CONTENT / 'standards/arts.json': {'moe-arts-2025': rules}}
        prior = [p for p in self.arts if p['topic'] in PRIOR]
        with patch('export_page_batch.read', side_effect=lambda f: files.get(f, empty)):
            self.assertEqual(len(list(reviewed_pairs(prior))), 5)
            for i, p in enumerate(prior):
                other = prior[i - 1]['standard_questions']
                rule, = [r for r in rules if r['section'] == p['section']]
                # Even coincidental membership in a shared row must not make another pair valid.
                rule['questions'].extend(p['questions'] + other)
                for wrong in (p['questions'], other, p['standard_questions'][::-1]):
                    with self.subTest(topic=p['topic'], wrong=wrong):
                        with self.assertRaisesRegex(ValueError, 'Invalid cross-grade evidence'):
                            list(reviewed_pairs([dict(p, standard_questions=wrong)]))
                with self.assertRaisesRegex(ValueError, 'Invalid question evidence'):
                    list(reviewed_pairs([dict(p, standard_action='register')]))

    def test_source_digests_art_alternates_and_transcriptions(self):
        sources = set()
        for name, count in [('math', 76), ('english', 42), ('arts', 69)]:
            records = read(HERE / f'{name}-sources.json')
            self.assertEqual(len(records), count)
            sources.update(s['sha256'] for s in records)
        sources.update(v for p in self.new + self.review + self.audit + read(HERE / 'related.json')
                       for k, v in p.items() if k.endswith('sha256'))
        self.assertEqual(len(sources), 269)
        for digest in sources:
            self.assertRegex(digest, r'^[a-f0-9]{64}$')
        records = read(HERE / 'arts-sources.json')
        src = {s['url']: s['sha256'] for s in records}
        by_file = {s['file']: s for s in records}
        self.assertEqual(Counter(Path(s['file']).suffix for s in records), {'.jpg': 60, '.html': 9})
        primary = {p['reference']: p['sha256'] for p in self.arts}
        self.assertEqual(len(primary), 14)
        for p in self.arts:
            self.assertEqual(p['slide'], p['printed'] + 7)
            self.assertTrue(p['reference'].endswith(f"/{p['slide']}.jpg"))
            self.assertEqual(src[p['reference']], p['sha256'])
            self.assertIsNone(p['standard_sha256'])
            self.assertIn('未复取原PDF', p['standard_check'])
            self.assertEqual(src[p['standard_transcription'].split('#')[0]], p['standard_transcription_sha256'])
        alternates = read(HERE / 'arts-alternate.json')
        self.assertEqual(len({s['paired_file'] for s in alternates}), 14)
        adjacent = set()
        for alt in alternates:
            original = by_file[alt['paired_file']]
            self.assertTrue(alt['identical'])
            self.assertNotEqual(alt['url'], original['url'])
            self.assertEqual(alt['sha256'], original['sha256'])
            if original['url'] not in primary:
                adjacent.add(alt['paired_file'])
        self.assertEqual(adjacent, {'a9.jpg', 'a39.jpg', 'a51.jpg'})
        self.assertEqual(read(HERE / 'deferred.json'), [])

    def test_original_page_five_and_all_three_printings_of_page_three(self):
        anchor = read(HERE / 'placement-check.json')
        self.assertEqual((anchor['topic'], anchor['printed'], anchor['leaf']),
                         ('math.partial-products-two-digit-place-value', 5, 10))
        self.assertIn(anchor['edition'], self.topics[anchor['topic']]['editions'])
        math, = [p for p in self.audit if p['topic'] == anchor['topic']]
        self.assertEqual((anchor['edition']['reference'], anchor['sha256']), (math['reference'], math['sha256']))
        self.assertEqual(math['questions'], anchor['edition']['diagnostic_questions'])
        self.assertEqual(math['pair_evidence'][0]['section'], anchor['section'])
        self.assertEqual(math['pair_evidence'][0]['printed_pages'], [22])
        self.assertNotEqual(anchor['section'], math['section'])
        editions = read(HERE / 'english-original.json')
        self.assertEqual(len(editions), 3)
        sources = {s['filename']: s for s in read(HERE / 'english-sources.json')}
        pair = [NAMES + '.r657.basic', NAMES + '.r657.transfer']
        for prefix, year, activity in [('o1-', '2024', 'Make and act'), ('o2-', '2025', 'Show and tell'),
                                       ('e', '2026', 'Show and tell')]:
            page = sources[prefix + '10.jpg']
            copyright_page = sources[prefix + '3.jpg']
            self.assertIn(year, copyright_page['purpose'])
            self.assertEqual(copyright_page['url'], page['url'].removesuffix('10.jpg') + '3.jpg')
            entry, = [e for e in editions if e['reference'] == page['url']]
            self.assertIn(entry, self.topics[NAMES]['editions'])
            self.assertEqual(entry['unit'], 'Unit 1 · ' + activity)
            self.assertIn(activity, entry['chapter'])
            self.assertEqual(entry['diagnostic_questions'], pair)
            p, = [p for p in self.audit if p['reference'] == entry['reference']]
            self.assertEqual((p['topic'], p['printed'], p['leaf'], p['sha256']), (NAMES, 3, 10, page['sha256']))
        current = sources['e10.jpg']['url'].rsplit('/', 1)[0]
        self.assertTrue(all(p['reference'].rsplit('/', 1)[0] == current for p in self.new if p['subject'] == '英语'))

    def test_original_pairs_and_all_five_location_corrections(self):
        self.assertEqual(Counter(p['subject'] for p in self.audit), {'数学': 6, '英语': 48})
        self.assertEqual(len({p['reference'] for p in self.audit}), 54)
        self.assertEqual(len({p['sha256'] for p in self.audit}), 49)
        self.assertEqual(len({p['topic'] for p in self.audit}), 18)
        different = set()
        for p in self.audit + self.review:
            key = p['topic']
            topic = self.topics[key]
            self.assertEqual((p['grade'], topic['grade']), (3, 3))
            self.assertTrue(p['reference'].endswith(f"/{p['leaf']}.jpg"))
            entry, = [e for e in topic['editions'] if e.get('reference') == p['reference']
                      and e.get('diagnostic_questions') == p['questions']]
            for field in ('name', 'volume', 'grade'):
                self.assertEqual(entry[field], p[field])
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
                    expected.append(dict(standard=standard, section=r['section'], questions=p['questions'],
                                         reference=reference, printed_pages=r.get('printed_pages', [first])))
                self.assertCountEqual(p['pair_evidence'], expected)
                if p['section'] not in {r['section'] for r in rules}:
                    different.add(key)
            else:
                self.assertEqual(entry['location'], p['location'])
                self.assertIn(p['section'], {r['section'] for r in rules})
        self.assertEqual(different, {'math.partial-products-two-digit-place-value', 'english.family-member-reference',
                                     'english.greeting-versus-leave-taking', 'english.alphabet-match-upper-and-lower'})
        corrections = read(HERE / 'corrections.json')
        self.assertEqual(len(corrections), 5)
        pages = {p['topic']: p for p in self.review}
        clues = {'EN3-E02': 'I have', 'MA3-E04': '玩具熊猫', 'MA3-E12': '分类统计表',
                 'EN3-E15': '夜间观测', 'MA3-E15': '午夜'}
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
                a, b = (p['cross'], key) if p['activity'] == 'MA3-E01' else (key, p['cross'])
                link, = self.links[a, b]
                self.assertTrue(link['reason'].strip())
                self.assertNotIn((b, a), self.links)

    def test_all_activities_and_explicit_teacher_scripts(self):
        tasks = read(HERE / 'lessons.json')
        self.assertEqual(len(tasks), 98)
        catalog = {t['id']: t for t in read(CONTENT / 'practice/grade-review-tasks.json')}
        pages = {p['activity']: p for p in self.new + self.review}
        self.assertEqual(set(pages), {f'{tag}{i:02}' for tag, n in [('MA3-C', 36), ('EN3-C', 30),
                                                                    ('MA3-E', 16), ('EN3-E', 16)]
                                      for i in range(1, n + 1)})
        for task in tasks:
            key = task['id']
            p = pages.pop(key)
            self.assertEqual(task, catalog[key])
            self.assertEqual((task['grade'], task['subject'], task['topic'], task['peer']),
                             (3, p['subject'], p['topic'], p['cross']))
            self.assertTrue(all(task[k].strip() for k in ('mode', 'prompt', 'teacher', 'model')))
        self.assertFalse(pages)
        for key, scripts in [('EN3-C02', ['Hi, Kim!', 'This is Leo.']), ('EN3-C13', ['Two dogs.', 'Five cats.']),
                             ('EN3-C28', ['Colour the book red.', 'Colour the star blue.'])]:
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
        self.assertEqual(shortened, {p['topic'] for p in review} | {DIRECTION})
        self.assertEqual(current[DIRECTION][9], DIRECTION + ' → ' + MIRROR)
        for p in new + review:
            key = p['topic']
            row = current[key]
            self.assertEqual(row[:2], [p['subject'], '3'])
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
        self.assertEqual(len(current), 21967)
        outside = Counter()
        for p in read(HERE / 'audit.json'):
            basic, transfer = p['questions']
            self.assertEqual(basic in current, transfer in current)
            if basic not in current:
                outside[p['topic']] += 1
        self.assertEqual(outside, {'english.alphabet-match-upper-and-lower': 8,
                                   'english.greeting-versus-leave-taking': 6, 'english.family-member-reference': 2})
        self.assertTrue(current.keys().isdisjoint(q for p in read(HERE / 'others.json') for q in p['questions']))

    def test_published_handoff_and_checksums(self):
        state = read(HERE / 'state.json')
        self.assertEqual(state['page_pairs'], {'数学': 36, '英语': 30, '艺术': 14})
        self.assertEqual(state['supplement'], {'questions': 28, 'same_subject_links': 14, 'cross_subject_links': 14})
        for path in HERE.glob('*.zip'):
            if not path.name.endswith('-handoff.zip'):
                self.assertEqual(hashlib.sha256(path.read_bytes()).hexdigest(), state['sha256'][path.name])
        verify = runpy.run_path(str(HERE / 'verify.py'))
        verify['main'](HERE / 'Knowhow-R705-handoff.zip', HERE / 'Knowhow-R705-grade-routes.zip',
                       HERE / 'Knowhow-R705-grades-1-9.zip', BEFORE / 'Knowhow-R704-grade-routes.zip')


if __name__ == '__main__':
    unittest.main()
