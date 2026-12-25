"""Check the lower-grade glossary entries without remote files or downloaded textbooks."""
from collections import Counter, defaultdict
import json
import unittest

from grade_nine_routes import CONTENT, read


REVIEW = json.loads((CONTENT.parent / 'handoff/R718/words.json').read_bytes())
ROWS = REVIEW['entries']
PAIRS = {row['word']: row['edition']['diagnostic_questions'] for row in ROWS
         if '.junior-lexical-' in row['edition']['diagnostic_questions'][0]}
BOOKS = {
    '外研版初中英语（五四学制·新教材）': 'fltrp-54',
    '沪教版初中英语（五四学制·新教材）': 'shanghai-54',
    '外研版初中英语（新教材）': 'fltrp',
    '冀教版初中英语（2024年审定）': 'jijiao',
}


def book(e):
    half = 'upper' if e['volume'].endswith('上册') else 'lower'
    return f"{BOOKS[e['name']]}-grade{e['grade']}-{half}"


class VerbGlossaries(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.topics, cls.questions = {}, {}
        for bank in ('primary', 'junior-grade7', 'junior-grade8'):
            data = read(f'subjects/english-{bank}.json')
            cls.topics.update((t['id'], t) for t in data['topics'])
            cls.questions.update((q['id'], q) for q in data['questions'])
        cls.sections = {r['section']: r for r in read('standards/english.json')[REVIEW['source']]}
        cls.vocabulary = read('standards/english-vocabulary.json')

    def test_unique_placements_and_printed_sources(self):
        self.assertEqual(Counter(book(row['edition']) for row in ROWS), {
            'fltrp-54-grade6-upper': 8, 'fltrp-54-grade6-lower': 14, 'shanghai-54-grade6-upper': 4,
            'fltrp-54-grade7-upper': 8, 'shanghai-54-grade7-lower': 4, 'fltrp-grade7-upper': 10,
            'fltrp-grade7-lower': 16, 'jijiao-grade7-upper': 8, 'jijiao-grade7-lower': 2,
        })
        inventories = {b: read(f'textbooks/english-junior-{b}-vocabulary.json')
                       for b in {book(r['edition']) for r in ROWS}}
        entries = defaultdict(dict)
        pages, contexts = {}, {}
        for row in ROWS:
            e, word = row['edition'], row['word']
            inventory = inventories[book(e)]
            index = inventory['words'][word]
            is_list = e['unit'] == '附录词汇'
            if is_list:
                page = index['page'] if 'page' in index else index['pages'][0]
            else:
                page = index['alphabetical_page']
            self.assertEqual(row['printed'], page)
            # R729 uses the verified page image, previously only in the review.
            self.assertEqual(row['image'], inventory['pages'][str(page)])
            self.assertIn(f'第 {page} 页', e['location'])
            self.assertEqual(e['chapter'], ('词项 · ' if is_list else '字母表 · ') + word)
            self.assertEqual(e.get('band', '初中'), '初中')
            self.assertRegex(row['sha256'], r'^[0-9a-f]{64}$')
            self.assertEqual(pages.setdefault(row['image'], row['sha256']), row['sha256'])
            if row['image'] != e['reference']:
                self.assertEqual((book(e), word, page), ('fltrp-grade7-lower', 'understand', 148))
                self.assertIn('page_148_pid_110777', row['image'])
            key = book(e), word
            self.assertNotIn(e['unit'], entries[key])
            entries[key][e['unit']] = e['diagnostic_questions']
            if is_list:
                context = row['context']
                self.assertTrue(context['note'])
                self.assertGreater(context['printed'], 0)
                self.assertLess(context['printed'], page)
                self.assertRegex(context['sha256'], r'^[0-9a-f]{64}$')
                self.assertEqual(contexts.setdefault(context['image'], context['sha256']), context['sha256'])
        self.assertEqual((len(entries), len(pages), len(contexts)), (42, 62, 39))
        self.assertEqual(len({word for _, word in entries}), 26)
        for (name, _), items in entries.items():
            if name == 'fltrp-grade7-upper':
                self.assertEqual(set(items), {'附录词汇'})
            else:
                self.assertEqual(items['附录词汇'], items['附录 A–Z'])

    def test_fltrp_combined_indexes_and_guide(self):
        guide = (CONTENT.parent / 'handoff/R718/words.md').read_text()
        inventory = read('textbooks/english-junior-fltrp-grade7-upper-vocabulary.json')
        expected = {r['word'] for r in ROWS if book(r['edition']) == 'fltrp-grade7-upper'}
        seen = []
        self.assertEqual(len(REVIEW['additional_indexes']), 5)
        for row in REVIEW['additional_indexes']:
            page = row['printed']
            self.assertEqual(inventory['pages'][str(page)], row['image'])
            self.assertRegex(row['sha256'], r'^[0-9a-f]{64}$')
            self.assertIn(row['image'], guide)
            for word in row['words']:
                self.assertEqual(inventory['words'][word]['alphabetical_page'], page)
                seen.append(word)
        self.assertCountEqual(expected, seen)
        for page in REVIEW['printed']:
            self.assertIn(f"{REVIEW['pdf']}#page={page + 3}", guide)
        for row in ROWS:
            self.assertIn(row['image'], guide)
            if 'context' in row:
                self.assertIn(row['context']['image'], guide)
                self.assertIn(row['context']['note'], guide)
        dig, = [r['context'] for r in ROWS if r['word'] == 'dig' and 'context' in r]
        self.assertEqual(dig['printed'], 56)
        self.assertTrue(dig['image'].endswith('/image/62.jpg'))
        self.assertEqual(dig['sha256'], '0ad5e9b77b5960ef1090f02bc6706c1d788498c4bf8df0fd3ef8705b574ee4e4')
        for part in ('活动 3 第 4 条判断题', 'dug out', 'dig 的过去式'):
            self.assertIn(part, dig['note'])
        self.assertIn('不能由题面推断录音原话、实际金币数量或判断题答案', guide)

    def test_all_pairs_are_complete_and_registered(self):
        unique = set()
        for row in ROWS:
            topic = self.topics[row['topic']]
            e, word = row['edition'], row['word']
            self.assertEqual(topic['grade'], row['topic_grade'])
            self.assertLessEqual(topic['grade'], 7)
            live = dict(e, reference=row['image'])
            self.assertEqual(topic['editions'].count(live), 1)
            ids = e['diagnostic_questions']
            self.assertEqual(len(ids), 2)
            unique.add(tuple(ids))
            requirement = self.sections[row['section']]
            self.assertIn(row['topic'], requirement['topics'])
            self.assertEqual(requirement['reference'], REVIEW['pdf'] + '#page=23')
            assessed = {i['question'] for i in self.vocabulary[word] if i.get('assesses_term')}
            for i, qid in enumerate(ids):
                q = self.questions[qid]
                self.assertEqual(q['topic'], row['topic'])
                self.assertEqual(bool(q.get('transfer')), bool(i))
                self.assertIn(qid, requirement['questions'])
                self.assertIn(qid, assessed)
        self.assertEqual(len(unique), 28)
        self.assertEqual(Counter(row['section'] for row in ROWS),
                         {'二级 表10 词汇知识 1': 16, '三级 表10 词汇知识 2': 58})

    def test_jijiao_lesson_index(self):
        books = {s: read(f'textbooks/english-junior-jijiao-grade7-{s}.json')['lessons']
                 for s in ('upper', 'lower')}
        for row in ROWS:
            e = row['edition']
            if not book(e).startswith('jijiao'):
                continue
            lesson, = [lesson for lesson in books[book(e).split('-')[-1]]
                       if lesson['section'] == e['chapter'] and lesson['unit'] == e['unit']]
            self.assertEqual(lesson['topic'], row['topic'])
            self.assertEqual(lesson['questions'], e['diagnostic_questions'])
            self.assertEqual(lesson['requirements'], [row['section']])
            self.assertEqual(lesson['printed_pages'], [row['printed']])
            self.assertEqual(lesson['reference'], e['reference'])

    def test_original_conjugation_questions_remain(self):
        original = self.topics[REVIEW['prior_topic']]
        self.assertEqual(original['grade'], 8)
        remaining = {q for e in original['editions'] for q in e.get('diagnostic_questions', [])}
        prior = {q for row in ROWS for q in row['prior_questions']}
        self.assertEqual(len(prior), 53)
        self.assertTrue(prior <= remaining)
        self.assertTrue(all(self.questions[q]['topic'] == original['id'] for q in prior))
        self.assertFalse([e for e in original['editions'] if e.get('grade') in (6, 7)
                          and e.get('unit') in ('附录词汇', '附录 A–Z')])
        self.assertTrue(any(e.get('unit') == '附录不规则动词' and e.get('grade') == 7
                            for e in original['editions']))

    def test_new_lexical_answers_and_contexts(self):
        answers = {
            'leave': ('离开学校', 'leave the library at nine'), 'rise': ('向上', 'rise by five'),
            'lose': ('失去原有的技能', 'lose this match'), 'fall': ('从树上落下', 'fall from the roof'),
            'send': ('把水向上输送到叶片', 'send the map to the readers'),
            'grow': ('生长', 'by the window grow faster'),
            'set': ('创下新的校纪录', 'set a goal'), 'spend': ('画画用的时间', 'spend an hour at the exhibition'),
            'ride': ('骑自行车', 'ride horses to the farm'),
        }
        self.assertEqual(set(REVIEW['new_pairs']), set(answers))
        self.assertEqual(set(PAIRS), set(answers))
        for word, meanings in answers.items():
            for qid, expected in zip(PAIRS[word], meanings, strict=True):
                q = self.questions[qid]
                self.assertEqual(q['type'], 'choice')
                self.assertTrue(q['textbook_only'] and q['hint'] and q['feedback'])
                self.assertEqual(len(set(q['options'])), 3)
                option = q['options'][q['correct']]
                self.assertIn(expected, option)
                self.assertIn(word, (q['prompt'] + ' ' + option).lower())
