"""Keep the invite entries for four junior textbooks on a vocabulary-only pair."""
import unittest
from urllib.parse import urlsplit

from grade_nine_routes import CONTENT, read


WORD = 'english.resolve-a-word-sense-from-grammatical-role'
PAIR = [f'{WORD}.pep8-upper-dictionary-invite-{kind}' for kind in ('basic', 'transfer')]
CONDITIONAL = 'english.second-conditional-hypothesis'
ORIGINAL = [CONDITIONAL + '.appendix3-invite-basic', CONDITIONAL + '.q4']
VOCABULARY = '三级 表10 词汇知识 2'
# Vocabulary index, edition, volume, assigned grade, printed pages and platform image numbers.
BOOKS = [
    ('fltrp-grade7-lower', '外研版初中英语（新教材）', '七年级下册', 7, (135, 144), (140, 149)),
    ('fltrp-54-grade8-upper', '外研版初中英语（五四学制·新教材）', '八年级上册', 8, (116, 122), (122, 128)),
    ('shanghai-54-grade6-lower', '沪教版初中英语（五四学制·新教材）', '六年级下册', 6, (121, 126), (128, 133)),
    ('jijiao-grade7-upper', '冀教版初中英语（2024年审定）', '七年级上册', 7, (135, 139), (142, 146)),
]
ENTRIES = [('附录词汇', '词项 · invite'), ('附录 A–Z', '字母表 · invite')]


class InviteVocabulary(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.entries = []
        for grade in (7, 8, 9):
            bank = read(f'subjects/english-junior-grade{grade}.json')
            if grade == 7:
                cls.questions = {q['id']: q for q in bank['questions'] if q['id'] in PAIR}
            for topic in bank['topics']:
                for entry in topic['editions']:
                    if entry.get('chapter', '').endswith('invite'):
                        cls.entries.append((topic['id'], topic['grade'], entry))

    def test_four_unit_lists_and_four_alphabetical_lists(self):
        lessons = read('textbooks/english-junior-jijiao-grade7-upper.json')['lessons']
        for stem, edition, volume, grade, pages, images in BOOKS:
            index = read(f'textbooks/english-junior-{stem}-vocabulary.json')
            word = index['words']['invite']
            self.assertEqual((word['pages'], word['alphabetical_page']), ([pages[0]], pages[1]))
            for (unit, chapter), page, image in zip(ENTRIES, pages, images, strict=True):
                with self.subTest(book=stem, page=page):
                    ref = index['pages'][str(page)]
                    self.assertTrue(urlsplit(ref).path.endswith(f'/image/{image}.jpg'))
                    hits = [(key, main_grade, e) for key, main_grade, e in self.entries
                            if (e['name'], e['volume'], e['chapter']) == (edition, volume, chapter)]
                    self.assertEqual(len(hits), 1)
                    key, main_grade, entry = hits[0]
                    self.assertEqual((key, main_grade, entry['grade']), (WORD, 7, grade))
                    self.assertEqual((entry['unit'], entry['reference']), (unit, ref))
                    self.assertIn(f'第 {page} 页', entry['location'])
                    self.assertEqual(entry['diagnostic_questions'], PAIR)
                    if stem == 'jijiao-grade7-upper':
                        lesson, = [row for row in lessons if row['section'] == chapter]
                        self.assertEqual((lesson['unit'], lesson['printed_pages'], lesson['reference']),
                                         (unit, [page], ref))
                        self.assertEqual((lesson['topic'], lesson['questions'], lesson['requirements']),
                                         (WORD, PAIR, [VOCABULARY]))

    def test_pair_assesses_invite(self):
        basic, transfer = (self.questions[q] for q in PAIR)
        for q in (basic, transfer):
            self.assertEqual(q['topic'], WORD)
            self.assertTrue(q['textbook_only'])
        self.assertEqual((basic['type'], basic['transfer']), ('choice', False))
        self.assertEqual(basic['options'][basic['correct']], 'invite')
        self.assertEqual((transfer['type'], transfer['transfer'], transfer['accepted']), ('text', True, ['invite']))
        self.assertIn('___ our neighbours to the school concert', transfer['prompt'])
        index = read('standards/english-vocabulary.json')['invite']
        assessed = [row['question'] for row in index if row.get('assesses_term')]
        for qid in PAIR + ORIGINAL:
            self.assertEqual(assessed.count(qid), 1, qid)
        rule, = [r for r in read('standards/english.json')['en-comp-2025'] if r['section'] == VOCABULARY]
        self.assertIn(WORD, rule['topics'])
        self.assertTrue(set(PAIR) <= set(rule['questions']))

    def test_teacher_references(self):
        folder = CONTENT.parent / 'handoff/R717'
        guide = (folder / 'grammar.md').read_text()
        evidence = read(folder / 'invite.json')
        self.assertEqual((evidence['topic'], evidence['questions'], evidence['section']),
                         (WORD, PAIR, VOCABULARY))
        rule, = [r for r in read('standards/english.json')['en-comp-2025'] if r['section'] == VOCABULARY]
        self.assertEqual(evidence['standard_reference'], rule['reference'])
        self.assertIn(rule['reference'], guide)
        self.assertEqual(len(evidence['books']), 4)
        for (stem, name, volume, grade, pages, _), page in zip(BOOKS, (53, 75, 35, 100), strict=True):
            book, = [b for b in evidence['books'] if (b['edition'], b['volume']) == (name, volume)]
            self.assertEqual(book['grade'], grade)
            self.assertIn(book['context'], guide)
            index = read(f'textbooks/english-junior-{stem}-vocabulary.json')
            for field, printed in zip(('word', 'alphabetical', 'lesson'), (*pages, page), strict=True):
                ref = book[field]
                self.assertEqual(ref['printed'], printed)
                self.assertIn(ref['reference'], guide)
                self.assertRegex(ref['sha256'], '^[a-f0-9]{64}$')
                if field != 'lesson':
                    self.assertEqual(ref['reference'], index['pages'][str(printed)])
                else:
                    path = urlsplit(index['pages'][str(pages[0])]).path
                    self.assertEqual(urlsplit(ref['reference']).path.rsplit('/', 1)[0],
                                     path.rsplit('/', 1)[0])

    def test_grade_nine_and_curriculum_keep_original_invite_pair(self):
        # R704 covers the separate reading passage and its grammar alignment.
        kept = [e for key, grade, e in self.entries if key == CONDITIONAL and grade == 9]
        self.assertCountEqual([(e['volume'], e['chapter']) for e in kept],
                              [('九年级下册', '初中总词表 · invite'), ('附录3 · 三级词汇', 'invite')])
        for e in kept:
            self.assertEqual(e['diagnostic_questions'], ORIGINAL)
            if e['chapter'] == 'invite':
                self.assertEqual(e['grade_range'], [7, 9])
                self.assertIn('第 111 页', e['location'])
