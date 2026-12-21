"""R709 Beijing Grade 3, paired review activities and senior arts selections."""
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
HERE = ROOT / 'handoff/R709'
BEFORE = HERE.parent / 'R708'
PRODUCT = 'math.partial-products-two-digit-place-value'
POSITION = 'english.answer-where-with-in-or-on'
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
        visible = wanted | {p[k] for p in pages for k in ('same', 'cross') if k in p}
        cls.topics, cls.questions, cls.links = {}, {}, {}
        for name in ('curriculum', 'subjects/math', 'subjects/english-primary', 'subjects/arts-senior',
                     'subjects/english-links', 'subjects/chinese', 'subjects/civics', 'subjects/physical-education',
                     'subjects/arts', 'subjects/science', 'subjects/history'):
            data = read(CONTENT / f'{name}.json')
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
                ('数学', '北京版（2022课标）', 6, 10, 21,
                 [2, 3, 5, 9, 14, 15, 16, 18, 19, 20, 25, 28, 31, 32, 34, 41, 43, 44, 46, 51, 53,
                  54, 57, 61, 64, 67, 71, 73, 74, 79, 85, 88, 90, 95, 97, 98]),
                ('英语', '北京版小学英语（2022课标）', 7, 8, 23,
                 [4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 35, 38, 42, 44, 46,
                  48, 52, 54, 56, 58, 60, 64, 66, 70, 72])]:
            group = [p for p in self.new if p['subject'] == subject]
            self.assertEqual([p['printed'] for p in group], numbers)
            self.assertEqual(len({p['section'] for p in group}), clauses)
            self.assertEqual(len({p['unit'] for p in group}), units)
            if subject == '英语':
                self.assertEqual(list(Counter(p['unit'] for p in group).values()), [4, 5, 5, 2, 4, 4, 4, 2])
                self.assertTrue(all(p['section'].startswith('一级 ') for p in group))
                self.assertEqual([p['printed'] for p in group if 'Letters and Sounds' in p['chapter']],
                                 [10, 20, 30, 46, 56, 66])
                self.assertIn('Culture Corner', group[-1]['chapter'])
                lessons = {int(m[1]) for p in group if (m := re.search(r'Lesson (\d+) ·', p['chapter']))}
                self.assertEqual(lessons, set(range(2, 29)) - {16, 20, 25, 27})
                old = read(HERE / 'english-original.json')
                old_lessons = {int(m[1]) for p in old if (m := re.search(r'Lesson (\d+) ·', p['chapter']))}
                # The two page 3 games in Lesson 1 have different printed titles.
                self.assertEqual(lessons | old_lessons | {1}, set(range(1, 29)))
            else:
                projects = Counter(p['unit'] for p in group if not re.match('^[一二三四五六七八] ', p['unit']))
                self.assertEqual(projects, {'曹冲称象的故事': 2, '年、月、日的秘密': 2})
                self.assertTrue(all(p['section'].startswith('第二学段') for p in group))
            src = {s['url']: s['sha256'] for s in read(HERE / (group[0]['pack'] + '-sources.json'))}
            for p in group:
                self.assertEqual((p['volume'], p['name'], p['scope']), ('三年级下册', name, '普通'))
                self.assertEqual(p['leaf'], p['printed'] + offset)
                self.assertEqual(src[p['reference']], p['sha256'])
                self.assertEqual(src[p['standard_reference'].split('#')[0]], p['standard_sha256'])
        evidence = read(HERE / 'standard-evidence.json')
        self.assertEqual(len(evidence), 21)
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
        self.assertEqual(len(records), 112)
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
        for name, count in [('math', 107), ('english', 60)]:
            records = read(HERE / f'{name}-sources.json')
            self.assertEqual(len(records), count)
            sources.update(s['sha256'] for s in records)
        sources.update(v for p in self.new + self.review + self.audit + read(HERE / 'related.json')
                       for k, v in p.items() if k.endswith('sha256'))
        self.assertEqual(len(sources), 199)
        sources.update(s['sha256'] for s in read(HERE / 'arts-sources.json'))
        self.assertEqual(len(sources), 207)
        for digest in sources:
            self.assertRegex(digest, r'^[a-f0-9]{64}$')

    def test_arts_seven_volumes_preserve_original_chapters_and_ranges(self):
        expected = {
            '必修1 艺术与生活': [6, 14, 22, 59, 83, 100],
            '必修2 艺术与文化（上册）': [6, 14, 23, 32, 58, 74, 93],
            '必修2 艺术与文化（下册）': [25, 48, 74, 101],
            '必修3 艺术与科学': [14, 87, 102],
            '选择性必修1 美术创意实践': [15, 20, 36, 47, 64, 71, 83, 91, 96, 103],
            '选择性必修3 舞蹈创编与表演': [11, 18, 26, 34, 39, 45, 55, 65],
            '选择性必修4 戏剧创编与表演': [10, 37, 43, 49, 54, 66, 82, 94],
        }
        self.assertEqual(len(self.arts), 46)
        self.assertEqual(len({p['topic'] for p in self.arts}), 46)
        self.assertEqual(Counter(tuple(p['grade_range']) for p in self.arts), {(10, 12): 14, (11, 12): 32})
        for volume, printed in expected.items():
            self.assertCountEqual([p['printed'] for p in self.arts if p['volume'] == volume], printed)
        changes = read(HERE / 'changes.json')
        self.assertEqual(len(changes), 46)
        updates = {c['topic']: c for c in changes}
        introductions = {}
        same_page = []
        for p in self.arts:
            key = p['topic']
            topic = self.topics[key]
            c = updates.pop(key)
            old, current = c['previous'], c['current']
            self.assertEqual((p['subject'], p['name'], p['band']), ('艺术', '沪教版高中艺术', '高中'))
            self.assertEqual((p['grade'], p['topic_grade'], p['grade_range']),
                             (topic['grade'], topic['grade'], [topic['grade'], 12]))
            self.assertEqual((c['action'], old['grade_range']), ('append', [10, 12]))
            self.assertNotIn('diagnostic_questions', old)
            self.assertEqual(current['diagnostic_questions'], p['questions'])
            self.assertNotEqual(old['chapter'], current['chapter'])
            if old['reference'] == current['reference']:
                same_page.append((key, p['printed']))
            entries = [e for e in topic['editions'] if e['name'] == p['name'] and e['volume'] == p['volume']]
            self.assertEqual(entries[0], old)
            self.assertIn(current, entries[1:])
            for extra in entries[1:entries.index(current)]:
                self.assertNotIn('diagnostic_questions', extra)
                self.assertTrue(extra['reference'].endswith('#page=8'))
                introductions[key] = extra['chapter']
            for field in ('name', 'volume', 'chapter', 'unit', 'location', 'reader', 'reference', 'grade_range', 'band'):
                self.assertEqual(current[field], p[field])
            self.assertIn(p['book'], p['reader'])
            self.assertTrue(p['classroom_observation'].strip())
            self.assertNotEqual(p['classroom_observation'], p['observation'])
            self.assertTrue(p['new_same'] and p['new_cross'])
            self.assertEqual((p['section'], p['standard_action'], p['standard_questions']),
                             (c['section'], 'register', p['questions']))
            self.assertEqual((c['standard_action'], c['standard_questions']), ('register', p['questions']))
        self.assertFalse(updates)
        self.assertEqual(same_page, [('arts.senior-observe-and-paint-time-specific-light', 36)])
        self.assertEqual(introductions, {
            'arts.senior-compare-built-form-with-adjacent-place-evidence': '走进艺术视界',
            'arts.senior-expand-an-observed-work-rhythm-into-group-dance': '绪论',
            'arts.senior-assign-stage-handoffs-with-an-observable-done-condition': '绪论',
        })

    def test_arts_pdf_offsets_archived_2020_standard_and_deferred_topics(self):
        sources = read(HERE / 'arts-sources.json')
        self.assertEqual(len(sources), 8)
        files = {s['url']: s['sha256'] for s in sources}
        archive, = [s for s in sources if s['url'].endswith('.zip')]
        self.assertEqual(archive['archive_member'], '13.普通高中艺术课程标准（2017年版2020年修订）.pdf')
        self.assertEqual(archive['sha256'], '30204dfd2357c6d6f3bd66e55538f1fbb62a952459aff9c0293e3e2d608d004f')
        self.assertEqual(archive['member_sha256'], 'fbdaf07e7ca27e87f5bb7465a31df014c1f4fb811131cd142793ba1fa0b05c23')
        self.assertEqual(len({p['section'] for p in self.arts}), 21)
        rules = {r['section']: r for r in self.rows[ARTS]}
        self.assertEqual(len(rules), len(self.rows[ARTS]))
        self.assertEqual(len({p['reference'] for p in self.arts}), 46)
        self.assertEqual(len({p['sha256'] for p in self.arts}), 7)

        def verify_page(page, book):
            self.assertEqual(page['leaf'], page['printed'] + 5)
            self.assertEqual(page['reference'], book + '#page=' + str(page['leaf']))
            self.assertEqual(files[book], page['sha256'])

        supporting = []
        for p in self.arts:
            book = p['reference'].split('#')[0]
            verify_page(p, book)
            self.assertEqual((p['standard'], p['format'], p['slide']), (ARTS, 'PDF', p['leaf']))
            for extra in p.get('supporting_pages', []):
                verify_page(extra, book)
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
        self.assertEqual(supporting, [('arts.senior-compare-gesture-of-ink-and-musical-line', 6, 13)])
        span, = [p for p in self.arts if len(p['standard_pages']) > 1]
        self.assertEqual((span['standard_pages'], span['standard_pdf_pages']), ([11, 12], [19, 20]))
        for label in ('1.2', '2.1', '6.2'):
            self.assertTrue(any(f'内容要求 {label} ·' in p['section'] for p in self.arts))

        deferred = read(HERE / 'deferred.json')
        self.assertEqual(len(deferred), 7)
        self.assertEqual(len({d['topic'] for d in deferred}), 7)
        self.assertTrue({p['topic'] for p in self.arts}.isdisjoint(d['topic'] for d in deferred))
        self.assertEqual(sum(len(d['checked']) for d in deferred), 25)
        for d in deferred:
            old = d['edition']
            t = self.topics[d['topic']]
            self.assertEqual((d['topic_grade'], d['grade'], old['grade_range']), (t['grade'], t['grade'], [10, 12]))
            self.assertIn(old, t['editions'])
            self.assertNotIn('diagnostic_questions', old)
            self.assertTrue(d['reason'].strip() and d['standard_status'].strip() and d['checked'])
            for check in d['checked']:
                verify_page(check, old['reference'].split('#')[0])

    def test_arts_reject_wrong_range_pair_and_standard_member(self):
        pack = {'topics': list(self.topics.values()), 'questions': list(self.questions.values()),
                'links': [edge for edges in self.links.values() for edge in edges]}
        empty = {'topics': [], 'questions': [], 'links': []}
        files = {CONTENT / 'subjects/arts-senior.json': pack,
                 CONTENT / 'standards/arts-senior.json': {ARTS: self.rows[ARTS]}}
        p = next(p for p in self.arts if p['grade'] == 11)
        other = next(p for p in self.arts if p['grade'] == 10)
        with patch('export_page_batch.read', side_effect=lambda f: files.get(f, empty)):
            self.assertEqual(len(list(reviewed_pairs([p, other]))), 2)
            for key, value in [('grade', 10), ('grade_range', [10, 12]), ('standard_file', 'wrong.pdf'),
                               ('standard_pdf_pages', p['standard_pages']), ('standard_pages', p['standard_pdf_pages']),
                               ('standard_questions', other['questions']), ('standard_action', 'retain')]:
                with self.subTest(field=key), self.assertRaises(ValueError):
                    list(reviewed_pairs([dict(p, **{key: value})]))

    def test_math_page_four_uses_edition_evidence_and_not_the_route_pair(self):
        placements = read(HERE / 'placement-check.json')
        self.assertEqual([r['printed'] for r in placements], [4, 8, 17, 24, 35, 50, 56, 80, 87, 91, 99])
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
        partial, = [p for p in self.audit if p['topic'] == PRODUCT]
        self.assertEqual((partial['printed'], partial['leaf']), (4, 10))
        self.assertEqual(partial['questions'], [PRODUCT + '.r657.basic', PRODUCT + '.r657.transfer'])
        self.assertIn('印刷第20–21页', partial['section'])
        proof, = partial['pair_evidence']
        self.assertEqual(proof['printed_pages'], [22])
        self.assertIn('用分步计算处理多位数乘除法', proof['section'])
        pack = read(HERE / 'partial-products.json')
        self.assertEqual(placements[0]['topic'], PRODUCT)
        self.assertEqual(pack['edition'], placements[0]['edition'])
        self.assertIn(pack['edition'], self.topics[PRODUCT]['editions'])
        self.assertEqual([q['id'] for q in pack['questions']], placements[0]['edition']['diagnostic_questions'])
        pair = [self.questions[q] for q in partial['questions']]
        self.assertEqual(pack['questions'], pair)
        self.assertEqual([q['options'][q['correct']] for q in pair], ['230', '改成14×10'])

    def test_two_printings_keep_different_page_three_games_and_one_pair(self):
        sources = {s['filename']: s for s in read(HERE / 'english-sources.json')}
        original = read(HERE / 'english-original.json')
        pages = {p['reference']: p for p in self.audit if p['subject'] == '英语'}
        self.assertEqual(len(original), 15)
        for entry in original:
            p = pages.pop(entry['reference'])
            self.assertIn(entry, self.topics[p['topic']]['editions'])
            self.assertEqual(entry['diagnostic_questions'], p['questions'])
            self.assertEqual((entry['volume'], p['leaf']), ('三年级下册', p['printed'] + 7))
        self.assertFalse(pages)
        games = [e for e in original if e['diagnostic_questions'][0] == POSITION + '.r657.basic']
        self.assertEqual(len(games), 2)
        for tag, game, date, reader in [
                ('o', 'Play and ask', '2024 年 12 月第 1 次印刷', '5bd0a1a5-4465-48f7-ac81-825b4b941eea'),
                ('e', 'Play and talk', '2026 年 1 月第 2 次印刷', '5b9deb85-4480-4103-8ed8-8b013847d95a')]:
            entry, = [e for e in games if e['unit'] == 'Unit 1 · ' + game]
            self.assertIn(game, entry['chapter'])
            self.assertIn(reader, entry['reader'])
            self.assertEqual(entry['diagnostic_questions'], [POSITION + '.r657.basic', POSITION + '.r657.transfer'])
            self.assertEqual(entry['reference'], sources[tag + '10.jpg']['url'])
            self.assertIn(date, sources[tag + '3.jpg']['purpose'])
        second = 'b41825c8-e0b0-4965-825f-40d43b42e365'
        english = [p for p in self.new if p['subject'] == '英语']
        current = next(e['reader'] for e in games if 'talk' in e['unit'])
        self.assertTrue(all(second in p['reference'] and p['reader'] == current for p in english))
        old_pages = {p['printed'] for p in self.audit if p['subject'] == '英语'}
        self.assertTrue(old_pages.isdisjoint(p['printed'] for p in english))
        lesson, = [p for p in english if p['printed'] == 54]
        self.assertIn('Lesson 22 · This Is My Week', lesson['chapter'])
        self.assertEqual(lesson['reference'], sources['e61.jpg']['url'])

    def test_original_pairs_and_nine_location_corrections(self):
        self.assertEqual(Counter(p['subject'] for p in self.audit), {'数学': 11, '英语': 15})
        self.assertEqual(len({p['reference'] for p in self.audit}), 26)
        self.assertEqual(len({p['sha256'] for p in self.audit}), 26)
        self.assertEqual(len({p['topic'] for p in self.audit}), 25)
        originals = Counter()
        different = set()
        for p in self.audit + self.review:
            key = p['topic']
            topic = self.topics[key]
            self.assertEqual((p['grade'], topic['grade']), (3, 3))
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
                self.assertEqual(entry['band'], '小学')
        self.assertEqual(originals, {'小学': 26})
        self.assertEqual(different, {PRODUCT})
        self.assertTrue({p['topic'] for p in self.audit}.isdisjoint(p['topic'] for p in self.review))
        repeated = {k: n for k, n in Counter(p['topic'] for p in self.audit).items() if n > 1}
        self.assertEqual(repeated, {POSITION: 2})
        corrections = read(HERE / 'corrections.json')
        self.assertEqual(len(corrections), 9)
        pages = {p['topic']: p for p in self.review}
        clues = {'EN3-F01': '家务', 'MA3-F02': '完全重合', 'EN3-F03': 'hobby',
                 'MA3-F06': '学号', 'MA3-F08': '重复', 'MA3-F09': '曲别针',
                 'EN3-F13': '饮水', 'EN3-F14': '教师另读', 'MA3-F16': '周长和面积'}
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
        self.assertEqual(len(tasks), 98)
        catalog = {t['id']: t for t in read(CONTENT / 'practice/grade-review-tasks.json')}
        pages = {p['activity']: p for p in self.new + self.review}
        self.assertEqual(set(pages), {f'{tag}{i:02}' for tag, n in [('MA3-D', 36), ('EN3-D', 30),
                                                                    ('MA3-F', 16), ('EN3-F', 16)]
                                      for i in range(1, n + 1)})
        for task in tasks:
            key = task['id']
            p = pages.pop(key)
            self.assertEqual(task, catalog[key])
            self.assertEqual((task['grade'], task['subject'], task['topic'], task['peer']),
                             (3, p['subject'], p['topic'], p['cross']))
            self.assertTrue(all(task[k].strip() for k in ('mode', 'prompt', 'teacher', 'model')))
        self.assertFalse(pages)
        for key, line in [('EN3-D04', 'bag、big、bat'), ('EN3-D06', 'It’s rainy and cold.'),
                          ('EN3-D09', 'pen、egg、bed'), ('EN3-D14', 'pig、sit、hat、big'),
                          ('EN3-D15', 'It’s rainy. I sing.'), ('EN3-D20', 'I see a shop.'),
                          ('EN3-D24', 'up、bus、run、mum'), ('EN3-D25', 'I’d like bread, please.'),
                          ('EN3-D28', 'cat、bed、pig、dog、sun、cap'), ('EN3-F05', 'It has a big mouth.'),
                          ('EN3-F08', 'B is a student from the UK.'), ('EN3-F14', 'Hello, May. Six.')]:
            self.assertIn(line, catalog[key]['teacher'])
            self.assertNotIn(line, catalog[key]['prompt'])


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
                         {('英语', 1): 4773, ('数学', 1): 2339, ('数学', 2): 1754, ('英语', 2): 315})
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
            default_pair = [PRODUCT + '.q1', PRODUCT + '.q2'] if p['topic'] == PRODUCT else p['questions']
            self.assertEqual(current[p['topic']][6:8], default_pair)

    def test_grade_workbooks_keep_the_selection_boundary(self):
        expected = question_ids(BEFORE)
        expected.update(q for p in read(HERE / 'new.json') for q in p['questions'])
        current = question_ids(HERE)
        self.assertEqual(current, expected)
        self.assertEqual(len(current), 22523)
        for p in read(HERE / 'audit.json'):
            if p['topic'] == PRODUCT:
                self.assertTrue(current.keys().isdisjoint(p['questions']))
                self.assertTrue(expected.keys().isdisjoint(p['questions']))
            else:
                self.assertTrue(set(p['questions']) <= current.keys())
        self.assertTrue(current.keys().isdisjoint(q for p in read(HERE / 'others.json') for q in p['questions']))

    def test_grade_three_teacher_workbook_preserves_the_selected_edition(self):
        def selections(folder):
            with ZipFile(folder / f'Knowhow-{folder.name}-grades-1-9.zip') as archive:
                return {row[0]: row for subject in ('数学', '英语')
                        for row in rows(archive, f'grade-3/{subject}/teacher/同页选练.csv')}

        before, current = selections(BEFORE), selections(HERE)
        for p in read(HERE / 'new.json') + read(HERE / 'review.json'):
            row = current[p['topic']]
            self.assertEqual(row[2:4], ['3', '3'])
            self.assertEqual(row[6:], [p[k] for k in ('name', 'volume', 'unit', 'chapter', 'location',
                                                      'reference', 'reader')] + p['questions'])
        for p in read(HERE / 'audit.json'):
            key = p['topic']
            self.assertEqual(current[key], before[key])
            if key == PRODUCT:
                # The workbook selects Shanghai. The route uses q1/q2, the Beijing chapter its own R657 pair.
                self.assertEqual(current[key][6:8], ['沪教版（五四学制，2022课标）', '三年级上册'])
                self.assertEqual(current[key][13:], [PRODUCT + '.r384-ma-p15-basic', PRODUCT + '.r384-ma-p15-transfer'])
            elif key == POSITION:
                self.assertEqual(current[key][8], 'Unit 1 · Play and talk')
                self.assertEqual(current[key][13:], p['questions'])
            else:
                self.assertEqual((current[key][11], current[key][13:]), (p['reference'], p['questions']))

    def test_published_handoff_and_checksums(self):
        state = read(HERE / 'state.json')
        self.assertEqual(state['page_pairs'], {'数学': 36, '英语': 30, '艺术': 46})
        self.assertEqual(state['supplement'], {'questions': 92, 'same_subject_links': 46, 'cross_subject_links': 46})
        self.assertEqual(state['shorter_paths'], {'math': 16, 'english': 16})
        for path in HERE.glob('*.zip'):
            if not path.name.endswith('-handoff.zip'):
                self.assertEqual(hashlib.sha256(path.read_bytes()).hexdigest(), state['sha256'][path.name])
        verify = runpy.run_path(str(HERE / 'verify.py'))
        verify['main'](HERE / 'Knowhow-R709-handoff.zip', HERE / 'Knowhow-R709-grade-routes.zip',
                       HERE / 'Knowhow-R709-grades-1-9.zip', BEFORE / 'Knowhow-R708-grade-routes.zip')


if __name__ == '__main__':
    unittest.main()
