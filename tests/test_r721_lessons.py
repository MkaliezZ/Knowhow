"""Offline checks for the twelve new math lessons and 23 English textbook selections."""
from collections import Counter
import hashlib
import re
import unittest
from urllib.parse import unquote, urlsplit

from export_core_practice import question_rows
from export_grade_practice import curriculum_entries, shared_rows, standard_rows, volume_page
from grade_nine_routes import CONTENT, read


HERE = CONTENT.parent / 'handoff/R721'
KEYS = {
    'math': 'BB CC AC AB BA CA AB BA CB AC BC CA'.split(),
    'english': 'AB CC CB BC AB CA AB CC AB BC AB AA CC BC AA CB AA BA BC CB AB AB CC'.split(),
}
PAGES = {
    'math': '107 169 53 54 4 5 6 8 10 12 17 22'.split(),
    'english': '15 142 36 37 62 75 59 36–37 57 26 100 12 40 157 23 65 94 36 16 109 62 63 39'.split(),
}
GRADES = {'math': '889988888888', 'english': '87887888888888999997449'}


class Lessons(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.batches = {tag: read(HERE / f'{tag}.json') for tag in KEYS}
        cls.rows = cls.batches['math'] + cls.batches['english']
        cls.ids = {r['topic'] for r in cls.rows}
        wanted = cls.ids | {r[k] for r in cls.rows for k in ('same', 'cross')}
        cls.topics, cls.questions, cls.edges = {}, {}, {}
        for file in [CONTENT / 'curriculum.json', *sorted((CONTENT / 'subjects').glob('*.json'))]:
            data = read(file)
            cls.topics.update((t['id'], t) for t in data['topics'] if t['id'] in wanted)
            cls.questions.update((q['id'], q) for q in data['questions'] if q['topic'] in cls.ids)
            cls.edges.update((frozenset((e['prerequisite'], e['unlocks'])), e)
                             for e in data['links'] if e['prerequisite'] in wanted and e['unlocks'] in wanted)
        cls.evidence = standard_rows(cls.questions, {r['topic']: [r['subject']] for r in cls.rows})
        cls.entries = curriculum_entries()
        cls.inventory = {e['section']: e for e in read(CONTENT / 'standards/english-inventory.json')
                         ['en-comp-2025']['items']}
        cls.supplement = read(CONTENT / 'practice/volume-pairs.json')

    def test_book_sources_and_printed_pages(self):
        # Bind the source digests in the same order as the K/E handouts. K03 and K04
        # point at two consecutive leaves of one PDF rather than separate images.
        digests = '\n'.join(r['sha256'] for r in self.rows)
        self.assertEqual(hashlib.sha256(digests.encode()).hexdigest(),
                         'd030e26e2371f7df18e25ba2810a69ab5849007ab40ed66e6a423bb7405e29f7')
        self.assertEqual(len({r['sha256'] for r in self.rows}), 34)
        for tag, rows in self.batches.items():
            self.assertEqual([str(r['printed']) for r in rows], PAGES[tag])
            self.assertEqual(''.join(str(r['grade']) for r in rows), GRADES[tag])
            for i, r in enumerate(rows, 1):
                with self.subTest(batch=tag, n=i):
                    url = urlsplit(r['reference'])
                    self.assertEqual(url.scheme, 'https')
                    self.assertIn(f"第{r['printed']}页", r['location'].replace(' ', ''))
                    # E08 is a two-page reading. The exercise is on the second leaf.
                    page = int(str(r['printed']).split('–')[-1])
                    if tag == 'math' and i in (3, 4):
                        self.assertEqual((r['hash_of'], r['edition']), ('PDF', '人教版（旧版）'))
                        self.assertEqual((url.netloc, url.fragment), ('cdn.jsdelivr.net', f'page={page + 7}'))
                        self.assertIn('ChinaTextbook@de89447d696c521cb3873d3224a387271a697323', url.path)
                        self.assertIn('数学九年级上册.pdf', unquote(url.path))
                        continue
                    self.assertEqual(r.get('hash_of', 'JPEG'), 'JPEG')
                    self.assertRegex(url.netloc, r'^r[123]-ndr\.ykt\.cbern\.com\.cn$')
                    shift = 7 if tag == 'math' else 9 if r['edition'].startswith('人教') else 1
                    self.assertTrue(url.path.endswith(f'/transcode/image/{page + shift}.jpg'))
                    self.assertIn('/edu_product/esp/assets/', url.path)
        self.assertEqual(self.rows[2]['sha256'], self.rows[3]['sha256'])
        self.assertEqual(self.rows[2]['reference'].split('#')[0], self.rows[3]['reference'].split('#')[0])

    def test_effective_grade_alignment_and_graph(self):
        self.assertEqual(len({r['topic'] for r in self.batches['math']}), 12)
        self.assertEqual(Counter(r['grade'] for r in self.batches['english']), {4: 2, 7: 3, 8: 12, 9: 6})
        revisits = {i: (r['topic_grade'], r['grade']) for i, r in enumerate(self.batches['english'], 1)
                    if r['grade'] != r['topic_grade']}
        self.assertEqual(revisits, {1: (7, 8), 3: (7, 8), 4: (7, 8), 20: (4, 7), 23: (6, 9)})
        for r in self.rows:
            key, grade, subject, section = (r[k] for k in ('topic', 'grade', 'subject', 'section'))
            topic, ids = self.topics[key], r['diagnostic_questions']
            with self.subTest(topic=key, chapter=r['chapter']):
                self.assertEqual((topic['subject'], topic['title'], topic['grade']),
                                 (subject, r['title'], r['topic_grade']))
                self.assertIn(section, [s for _, s in shared_rows(self.evidence, *ids)])
                outcome, page, url = self.entries[subject, section]
                self.assertTrue(outcome.strip() and url.endswith(f'#page={page + 3}'))
                if subject == '数学':
                    self.assertEqual((topic['source'], topic['grade']), ('moe-math-2025', grade))
                    self.assertTrue(section.startswith('第四学段'))
                    self.assertIn(f'印刷第{page}', section)
                else:
                    if section in self.inventory:
                        lo, hi = self.inventory[section]['grade_range']
                        self.assertLessEqual(lo, grade)
                        self.assertLessEqual(grade, hi)
                    else:
                        # The abbreviations appendix is referenced directly by printed
                        # page. It has no independent grade interval in the inventory.
                        self.assertEqual((section, page), ('附录 3 第 132 页 国家和机构名称缩写', 132))
                    record, = [s for s in self.supplement if s['diagnostic_questions'] == ids]
                    for field in ('topic', 'grade', 'subject', 'section', 'same', 'cross'):
                        self.assertEqual(record[field], r[field])
                page_entry = volume_page(r, topic, self.questions, self.evidence)
                self.assertEqual(page_entry['name'], r['edition'])
                self.assertEqual(page_entry.get('band', '小学' if grade == 4 else '初中'),
                                 '小学' if grade == 4 else '初中')
                for field in ('grade', 'volume', 'unit', 'chapter', 'reference', 'location'):
                    self.assertEqual(page_entry[field], r[field])
                self.assertTrue(r['follow_up'].strip())
                for field in ('same', 'cross'):
                    peer = self.topics[r[field]]
                    self.assertTrue(1 <= peer['grade'] <= grade)
                    self.assertEqual(peer['subject'] == subject, field == 'same')
                    edge = self.edges[frozenset((key, r[field]))]
                    self.assertTrue(edge['reason'].strip())
        # Two consecutive Four seasons pages must remain independently selectable.
        spring, autumn = self.batches['english'][20:22]
        self.assertEqual(spring['topic'], autumn['topic'])
        for row in (spring, autumn):
            self.assertEqual(row['chapter'], f"Story time · Four seasons · 第{row['printed']}页")

    def test_pairs_and_teacher_guides(self):
        ids, prompts = set(), set()
        for tag, rows in self.batches.items():
            prefix = 'K' if tag == 'math' else 'E'
            lines = [line for line in (HERE / f'{tag}.md').read_text().splitlines()
                     if line.startswith(f'| {prefix}')]
            for i, (r, letters, line) in enumerate(zip(rows, KEYS[tag], lines, strict=True), 1):
                with self.subTest(code=f'{prefix}{i:02}'):
                    self.assertTrue(line.startswith(f'| {prefix}{i:02} |'))
                    self.assertIn(r['reference'], line)
                    self.assertIn('、'.join(letters), line)
                    self.assertIn(self.entries[r['subject'], r['section']][2], line)
                    for j, (qid, letter) in enumerate(zip(r['diagnostic_questions'], letters, strict=True)):
                        q = self.questions[qid]
                        self.assertNotIn(qid, ids)
                        self.assertNotIn(q['prompt'], prompts)
                        ids.add(qid)
                        prompts.add(q['prompt'])
                        self.assertEqual((q['topic'], q['type'], bool(q.get('transfer'))),
                                         (r['topic'], 'choice', bool(j)))
                        self.assertEqual(bool(q.get('textbook_only')), tag == 'english')
                        self.assertFalse(any(q.get(k) for k in ('preview', 'audio', 'figure')))
                        self.assertTrue(q['hint'].strip() and q['feedback'].strip())
                        self.assertEqual((len(q['options']), len(set(q['options']))), (3, 3))
                        _, solution = question_rows(q, r['grade'], r['title'], '', '')
                        self.assertEqual(solution[3:5], [letter, q['options']['ABC'.index(letter)]])
        self.assertEqual(len(ids), 70)


if __name__ == '__main__':
    unittest.main()
