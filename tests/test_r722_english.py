"""Check only R722's PEP placements, reviewed files and grade-specific tasks, offline."""
from collections import Counter, defaultdict
import hashlib
import json
import re
import unittest

from export_core_practice import question_rows
from export_grade_practice import shared_rows, standard_rows, volume_page
from grade_nine_routes import CONTENT, read
from grade_stage import english_use
from page_reference import has_page, page_numbers


REVIEW = CONTENT.parent / 'handoff/R722/english.json'
EDITION = '人教版 PEP（三年级起点·新教材）'
STANDARD = 'en-comp-2025'
# Grade, original headings and independent pairs. Some Grade 3 headings share an activity.
BOOKS = {
    '三年级上册': (3, 75, 60), '三年级下册': (3, 90, 68),
    '四年级上册': (4, 64, 64), '四年级下册': (4, 60, 60),
    '五年级上册': (5, 53, 53), '五年级下册': (5, 55, 55),
    '六年级上册': (6, 49, 49),
}
# Indexed original catalog rows before any changes, reviewed JPEG / complete PDF hashes,
# and selected answer text (independent of option ordering).
ORIGINAL = '113870274d7c1d494a5439557af6fe3fafaf4ad80d999c551c0d69fccc2ff1ef'
SCANS = '9591480acdddba57e0ea5446fa19187d8196467bae22a2432a1c1fd095aeaa2f'
ANSWERS = 'ec1e34401832904abdcad7d4a59e8bd24f8bc42f8948eff653b086cdd0ee02ac'


def digest(rows):
    data = json.dumps(sorted(rows), ensure_ascii=False, sort_keys=True, separators=(',', ':'))
    return hashlib.sha256(data.encode()).hexdigest()


def source(url):
    """CDN hosts vary even where two headings identify the same scanned page."""
    return re.sub(r'^https://r[123]-ndr[.]ykt[.]cbern[.]com[.]cn/', '/', url)


class EnglishReview(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = read(REVIEW)
        keys = {r['topic'] for r in cls.rows}
        peers = {r[k] for r in cls.rows for k in ('same', 'cross')}
        wanted = keys | peers
        ids = {qid for r in cls.rows for qid in r['diagnostic_questions']}
        cls.topics, cls.questions = {}, {}
        cls.practice, cls.links = defaultdict(set), set()
        cls.bindings = defaultdict(list)
        for path in [CONTENT / 'curriculum.json', *sorted((CONTENT / 'subjects').glob('*.json'))]:
            bank = read(path)
            for t in bank['topics']:
                if t['id'] in wanted:
                    cls.topics[t['id']] = t
                for page in t.get('editions', []):
                    for qid in page.get('diagnostic_questions', []):
                        if qid in ids:
                            cls.bindings[qid].append((t['id'], page))
            for q in bank['questions']:
                if q['id'] in ids:
                    cls.questions[q['id']] = q
                if q['topic'] in wanted and not q.get('preview') and not q.get('textbook_only'):
                    cls.practice[q['topic']].add(bool(q.get('transfer')))
            for edge in bank['links']:
                a, b = edge['prerequisite'], edge['unlocks']
                if a in wanted and b in wanted and edge.get('reason', '').strip():
                    cls.links.add(frozenset((a, b)))
        cls.evidence = standard_rows(cls.questions, {key: ['英语'] for key in keys})
        cls.rules = {s['section']: s for s in read('standards/english.json')[STANDARD]}
        inventory = read('standards/english-inventory.json')[STANDARD]
        cls.inventory = {s['section']: s for s in inventory['items']}
        cls.pdf = inventory['reference']

    def test_batch_and_aliases(self):
        self.assertEqual(Counter(r['volume'] for r in self.rows), {v: b[1] for v, b in BOOKS.items()})
        self.assertEqual(len({r['index'] for r in self.rows}), 446)
        self.assertEqual(len({r['topic'] for r in self.rows}), 138)
        self.assertEqual(digest([[r['index'], r['topic'], r['topic_grade'], r['original']]
                                 for r in self.rows]), ORIGINAL)
        self.assertEqual(digest([[r['index'], r['sha256'], r.get('end_sha256')] for r in self.rows]), SCANS)
        by_page, by_id = {}, {}
        for r in self.rows:
            # Different topics on the same sheet, or different sheets teaching one topic,
            # must not borrow each other's exercises.
            where = r['topic'], r['volume'], r['unit'], source(r['reference'])
            pair = tuple(r['diagnostic_questions'])
            self.assertEqual(len(set(pair)), 2)
            self.assertEqual(len(pair), 2)
            self.assertEqual(by_page.setdefault(where, pair), pair, r['index'])
            for qid in pair:
                self.assertEqual(by_id.setdefault(qid, where), where, qid)
        self.assertEqual(Counter(k[1] for k in by_page), {v: b[2] for v, b in BOOKS.items()})
        self.assertEqual(len(by_id), 818)
        self.assertEqual(self.questions.keys(), by_id.keys())

    def test_original_and_current_printed_sources(self):
        pdf_counts = Counter()
        for r in self.rows:
            index, old, grade = r['index'], r['original'], r['grade']
            with self.subTest(index=index):
                self.assertFalse(old.get('diagnostic_questions'))
                self.assertEqual(r['action'], '新增')
                self.assertEqual((r['subject'], r['edition'], grade), ('英语', EDITION, BOOKS[r['volume']][0]))
                self.assertEqual((old['name'], old['volume'], old['grade'], old['unit']),
                                 (EDITION, r['volume'], grade, r['unit']))
                printed = str(r['printed'])
                url = r['reference']
                if index == 39616:
                    # The Grade 4 shopping expressions are on printed p.86, not p.87.
                    self.assertEqual((page_numbers(old)[0], printed), ('87', '86'))
                    self.assertEqual(url, old['reference'].replace('/92.jpg', '/91.jpg'))
                else:
                    self.assertEqual((printed, url), (page_numbers(old)[0], old['reference']))
                if index == 41753:
                    # The pronunciation board and the town tour share printed p.77.
                    self.assertIn('Roll and say', r['chapter'])
                    self.assertIn('行程', r['chapter'])
                    self.assertIn('棋', r['evidence'])
                else:
                    # A chapter already in use can be qualified with its page number.
                    self.assertIn(r['chapter'], (old['chapter'], f"{old['chapter']} · 第{printed}页"))
                first = int(printed.split('–')[0])
                self.assertRegex(r['sha256'], r'^[0-9a-f]{64}$')
                if '.pdf#page=' in url:
                    self.assertEqual(r['hash_of'], 'PDF')
                    self.assertTrue(url.endswith(f'#page={first + 6}'))
                    pdf_counts[r['volume']] += 1
                else:
                    self.assertEqual(r['hash_of'], 'JPEG')
                    self.assertTrue(source(url).startswith('/edu_product/esp/assets/'))
                    self.assertTrue(url.endswith(f'/transcode/image/{first + 5}.jpg'))
                self.assertTrue(r['evidence'].strip() and r['follow_up'].strip())
                topic = self.topics[r['topic']]
                self.assertEqual((topic['subject'], topic['grade'], topic['title'], topic['band']),
                                 ('英语', r['topic_grade'], r['title'], '小学'))
                self.assertLessEqual(r['topic_grade'], grade)
                page = r['current']
                self.assertEqual(page['name'], EDITION)
                for key in ('grade', 'volume', 'unit', 'chapter', 'reference', 'location', 'reader',
                            'diagnostic_questions'):
                    self.assertEqual(page[key], r[key])
                self.assertTrue(has_page(page))
                self.assertEqual(page_numbers(page)[0], printed)
                self.assertEqual(page.get('band', '小学'), '小学')
                self.assertEqual(page['reader'], old['reader'])
                matches = [e for e in topic['editions'] if e['name'] == EDITION
                           and e.get('grade', topic['grade']) == grade and e['volume'] == r['volume']
                           and e.get('chapter') == r['chapter'] and e.get('diagnostic_questions')]
                self.assertEqual(matches, [page])
                self.assertNotIn(old, topic['editions'])
        self.assertEqual(pdf_counts, {'三年级下册': 4, '五年级下册': 55})

    def test_textbook_only_and_both_modes(self):
        answers, prompts = [], {}
        for r in self.rows:
            with self.subTest(index=r['index']):
                pair = r['diagnostic_questions']
                selected = [r['index']]
                first_page = int(r['printed'].split('–')[0])
                for mode, qid in enumerate(pair):
                    self.assertIn(f".r722-g{r['grade']}-p{first_page:03d}-", qid)
                    q = self.questions[qid]
                    self.assertEqual((q['topic'], q['type'], bool(q.get('transfer'))),
                                     (r['topic'], 'choice', bool(mode)))
                    self.assertTrue(q['textbook_only'])
                    self.assertFalse(any(q.get(k) for k in ('audio', 'figure', 'preview')))
                    self.assertTrue(all(q[k].strip() for k in ('prompt', 'hint', 'feedback')))
                    self.assertNotRegex(q['prompt'], '听录音|听音频|播放录音|根据上图|根据下图|如图所示')
                    self.assertEqual(prompts.setdefault(q['prompt'], qid), qid)
                    self.assertEqual(len(q['options']), 3)
                    self.assertEqual(len({o.strip() for o in q['options'] if o.strip()}), 3)
                    self.assertIs(type(q['correct']), int)
                    self.assertIn(q['correct'], range(3))
                    task, key = question_rows(q, r['grade'], r['title'], '', '')
                    self.assertEqual(task[4:6], ['迁移' if mode else '基础', '是'])
                    self.assertEqual(key[3:5], ['ABC'[q['correct']], q['options'][q['correct']]])
                    selected.append(key[4])
                    for topic, page in self.bindings[qid]:
                        self.assertEqual((topic, page['name'], page['grade'], page['volume'], page['unit']),
                                         (r['topic'], EDITION, r['grade'], r['volume'], r['unit']))
                        self.assertEqual(source(page['reference']), source(r['reference']))
                        self.assertEqual(page['diagnostic_questions'], pair)
                answers.append(selected)
        self.assertEqual(digest(answers), ANSWERS)

    def test_grade_supplements(self):
        # Match just this batch by ID, leaving older and future supplements independent.
        groups = defaultdict(list)
        for row in self.rows:
            groups[tuple(row['diagnostic_questions'])].append(row)
        published = [v for v in read('practice/volume-pairs.json')
                     if any(qid in self.questions for qid in v['diagnostic_questions'])]
        self.assertCountEqual((tuple(v['diagnostic_questions']) for v in published), groups.keys())
        for item in published:
            pair = tuple(item['diagnostic_questions'])
            with self.subTest(basic=pair[0]):
                batch = groups[pair]
                self.assertTrue(item['supplement_only'])
                self.assertCountEqual([item['chapter'], *item.get('aliases', [])],
                                      [r['chapter'] for r in batch])
                for r in batch:
                    for key in ('subject', 'topic', 'grade', 'same', 'cross', 'section'):
                        self.assertEqual(item[key], r[key])
                page = volume_page(item, self.topics[item['topic']], self.questions, self.evidence)
                primary, = [r for r in batch if r['chapter'] == item['chapter']]
                self.assertEqual(page, primary['current'])

    def test_grade_scope_and_shared_outcome(self):
        for r in self.rows:
            with self.subTest(index=r['index']):
                section, grade = r['section'], r['grade']
                raw, rule = self.inventory[section], self.rules[section]
                low, high = raw['grade_range']
                self.assertTrue(low <= grade <= high)
                english_use(grade, section)
                self.assertIn(section, {s for _, s in shared_rows(self.evidence, *r['diagnostic_questions'])})
                self.assertEqual(rule['reference'], f"{self.pdf}#page={raw['printed_page'] + 3}")
                self.assertTrue(rule['outcome'].strip())

    def test_direct_review_links(self):
        for r in self.rows:
            self.assertEqual(self.practice[r['topic']], {False, True}, r['topic'])
            for field in ('same', 'cross'):
                with self.subTest(index=r['index'], field=field):
                    key = r[field]
                    peer = self.topics[key]
                    self.assertNotEqual(key, r['topic'])
                    self.assertEqual(peer['subject'] == '英语', field == 'same')
                    self.assertTrue(1 <= peer['grade'] <= r['grade'])
                    self.assertIn(frozenset((r['topic'], key)), self.links)
                    self.assertEqual(self.practice[key], {False, True})


if __name__ == '__main__':
    unittest.main()
