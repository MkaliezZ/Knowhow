"""Verify R755 primary science alternatives, evidence and the reused R749 pair."""
import csv
from html import unescape
from io import StringIO
import json
from pathlib import Path
import unittest
from zipfile import ZipFile

from page_reference import has_page, page_numbers
from r761_placements import before_r792


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R755'
STANDARD = 'moe-science-2025'
# Topic grade, book or recommended grade, print page, PDF leaf, section, file digest.
BOOKS = {
    'V149': (2, 2, 46, 49, '单元回顾',
             'a916fe23dd619c9b3fce5d686b37e040dbe573b394f1db1d3ce6bdd4b4af0284'),
    'V161': (4, 3, 45, 48, '第13课 呼吸器官',
             '75782606a864dc1c5f4567e84b57cf71596a99b469c1749f48bce9c86ae777ea'),
    'V201': (6, 6, 4, 8, 'Marble Valve',
             '7689a154c10c4cbc7eccf647b2ab24f2b7c918a4bde8e6d3fcc970a65c9b1e84'),
}


def read(path):
    return json.loads((ROOT / path).read_bytes())


class PrimaryScienceR755(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = [r for r in read(HERE / 'alternates.json') if r['subject'] == '科学']
        cls.gaps = {r['id']: r for r in read('handoff/R754/remaining.json')}
        cls.earlier = {r['id']: r for r in read('handoff/R747/clauses.json')}
        cls.earlier['V201'] = read('handoff/R750/valve.json')
        cls.sections = read('content/standards/science.json')[STANDARD]
        pack = read('content/subjects/science.json')
        cls.topics = {t['id']: t for t in pack['topics']}
        cls.questions = {q['id']: q for q in pack['questions']}
        cls.links = pack['links']

    def test_original_entries_preserved_and_printed_books_identified(self):
        self.assertCountEqual([r['id'] for r in self.rows], BOOKS)
        for row in self.rows:
            code = row['id']
            with self.subTest(code=code):
                main, grade, page, leaf, chapter, digest = BOOKS[code]
                gap = self.gaps[code]
                topic = self.topics[gap['topic']]
                self.assertEqual((row['topic'], row['title']), (topic['id'], topic['title']))
                self.assertEqual((row['topic_grade'], topic['grade'], row['grade'], row['end_grade']),
                                 (main, main, grade, grade))
                original = before_r792(topic)[0]
                self.assertEqual((original['name'], original['volume'], original['reference']),
                                 (gap['edition'], gap['volume'], gap['reference']))
                self.assertFalse(original.get('diagnostic_questions'))
                self.assertEqual(gap['kind'], 'partial' if code == 'V201' else 'standard')
                self.assertNotEqual((row['name'], row['volume']), (gap['edition'], gap['volume']))
                book = topic['editions'][row['index']]
                prior = topic['editions'][:row['index']]
                self.assertFalse(any((b['name'], b['volume']) == (row['name'], row['volume']) for b in prior))
                if code != 'V201':
                    self.assertTrue(any(b.get('diagnostic_questions') == self.earlier[code]['questions']
                                        and b['name'] == '人教/鄂教版（2022课标）' for b in prior))
                for field in ('name', 'volume', 'grade', 'band', 'chapter', 'unit', 'location', 'reader', 'reference'):
                    self.assertEqual(book[field], row[field], field)
                self.assertEqual((row['format'], row['printed'], row['leaf']), ('PDF', page, leaf))
                self.assertEqual(book['band'], '小学')
                self.assertTrue(has_page(book))
                self.assertEqual(page_numbers(book), (str(page), ''))
                self.assertIn(chapter, book['chapter'])
                self.assertIn(f'印刷第{page}页（PDF文件第{leaf}页）', book['location'])
                source = row['sources'][0]
                self.assertEqual((source['url'], source['printed'], source['pdf']), (book['reference'], page, leaf))
                self.assertTrue(row['cover_sources'])
                for scan in [source, *row['cover_sources']]:
                    self.assertEqual(scan['sha256'], digest)
                    self.assertEqual(scan['url'], f"{book['reader']}#page={scan['pdf']}")
                    self.assertTrue(scan['locator'].strip())
                if code == 'V201':
                    self.assertIn('Pumps from the Dump', row['volume'])
                    self.assertIn('indiascienceandtechnology.gov.in/', book['reader'])
                    self.assertIn('未指定', row['cover'] + row['standard_note'])
                    self.assertIn('六年级', row['standard_note'])
                    self.assertIn('81-7480-063-8', row['cover'])
                    self.assertIn('低压', row['location'])
                else:
                    self.assertEqual(book['name'], '人教/鄂教版（2017课标）')
                    self.assertEqual(book['volume'], '二年级上册' if code == 'V149' else '三年级上册')
                    self.assertIn('2018' if code == 'V149' else '2019', row['cover'])

    def test_curriculum_and_new_pairs(self):
        expected = [qid for row in self.rows for qid in row['questions']]
        self.assertCountEqual([qid for qid in self.questions if '.r755-' in qid], expected)
        for row in self.rows:
            code = row['id']
            with self.subTest(code=code):
                prior = self.earlier[code]
                self.assertEqual((row['standard'], row['section']), (STANDARD, prior['section']))
                self.assertEqual(row['standard_kind'], 'page')
                self.assertIn({'V149': '13.2②', 'V161': '5.5⑥', 'V201': '13.2②③'}[code], row['standard_note'])
                clause, = [c for c in self.sections if c['section'] == row['section']]
                self.assertIn(row['topic'], clause['topics'])
                scan, = row['standard_sources']
                old = prior['standard_sources'][0] if code == 'V201' else prior
                for field in ('printed', 'url', 'sha256'):
                    self.assertEqual(scan[field], old[field])
                self.assertEqual(clause['reference'], scan['url'])
                ids = [f"{row['topic']}.r755-p{row['printed']}-{role}" for role in ('basic', 'transfer')]
                self.assertEqual(row['questions'], ids)
                books = self.topics[row['topic']]['editions']
                self.assertEqual(books[row['index']]['diagnostic_questions'], ids)
                for transfer, qid in zip((False, True), ids):
                    self.assertEqual([i for i, b in enumerate(books) if qid in b.get('diagnostic_questions', [])],
                                     [row['index']])
                    self.assertEqual(clause['questions'].count(qid), 1)
                    q = self.questions[qid]
                    self.assertEqual((q['topic'], q['type']), (row['topic'], 'choice'))
                    self.assertIs(q['transfer'], transfer)
                    self.assertIs(q['textbook_only'], True)
                    self.assertFalse(q.get('figure') or q.get('preview'))
                    self.assertEqual(len(set(q['options'])), 3)
                    self.assertEqual(len(q['options']), 3)
                    self.assertIs(type(q['correct']), int)
                    self.assertIn(q['correct'], range(3))
                    self.assertTrue(all(v.strip() for v in (q['prompt'], *q['options'], q['hint'], q['feedback'])))

    def test_answers_follow_the_described_sketch_path_and_flow_records(self):
        def check(code, role, clues, solution):
            row, = [r for r in self.rows if r['id'] == code]
            q = self.questions[row['questions'][role]]
            for text in clues:
                self.assertIn(text, q['prompt'])
            for text in solution:
                self.assertIn(text, q['options'][q['correct']])

        check('V149', 0, ('甲板', '驾驶室'), ('驾驶室', '甲板上的小方屋'))
        check('V149', 1, ('船尾', '漏水'), ('补好船尾接缝', '像上次一样试水', '不漏'))
        check('V161', 0, ('吸气', '左肺'), ('通向左肺的支气管',))
        path = '气管→右支气管→右肺'
        check('V161', 1, (path, '呼气'), ('→'.join(reversed(path.split('→'))),))
        check('V201', 0, ('下往上', '上往下'), ('下方来水时上口有水流出', '上方来水时下口没有水流出'))
        check('V201', 1, ('低水压', '甲', '乙', '水滴'), ('乙', '这次', '不能断定'))

    def test_review_paths_stay_within_the_recommended_grade(self):
        paths = {r['id']: r for r in read(HERE / 'routes.json')}
        # Follow the arrow in the catalogue. V149 extends the sketch to material
        # choice, whereas V201 revisits how to read the direction of an arrow.
        peers = {
            'V149': ('science.material-flex-fit-purpose', 12, 'unlocks', '弯折'),
            'V201': ('science.direction-arrow-source-to-destination', 58, 'prerequisite', '箭头'),
        }
        for row in self.rows:
            path = paths[row['id']]
            limit = max(row['grade'], row['topic_grade'])
            self.assertEqual((path['topic'], path['questions'], path['review_grade']),
                             (row['topic'], row['questions'], limit))
            self.assertIsNone(path['cross'])
            pick = path['same']
            if row['id'] == 'V161':
                self.assertIsNone(pick)
                continue
            peer, page, direction, clue = peers[row['id']]
            self.assertEqual((pick['topic'], pick['subject'], pick['printed']), (peer, '科学', page))
            self.assertLessEqual(max(pick['topic_grade'], pick['end_grade']), limit)
            self.assertTrue(has_page(pick))
            self.assertIn(clue, pick['location'])
            edge = pick['link']
            self.assertEqual({edge['prerequisite'], edge['unlocks']}, {row['topic'], peer})
            self.assertEqual(edge[direction], peer)
            self.assertIn(edge, self.links)
            ids = pick['questions']
            self.assertEqual([bool(self.questions[k].get('transfer')) for k in ids], [False, True])
            self.assertTrue(all(self.questions[k]['topic'] == peer for k in ids))
            self.assertTrue(any(b['reference'] == pick['reference'] and b.get('diagnostic_questions') == ids
                                for b in self.topics[peer]['editions']))
            self.assertTrue(any(c['section'] == pick['section'] and set(ids) <= set(c['questions'])
                                for c in self.sections))

    def test_two_gaps_share_one_r749_classroom_pair(self):
        a, b = (self.gaps[code] for code in ('V182', 'V199'))
        self.assertNotEqual(a['edition'], b['edition'])
        self.assertEqual(a['topic'], b['topic'])
        old, = [r for r in read('handoff/R749/alternates.json') if r['topic'] == a['topic']]
        self.assertEqual((old['id'], old['grade'], old['topic_grade'], old['printed'], old['leaf']),
                         ('V199', 4, 6, 46, 53))
        self.assertNotIn(old['topic'], [r['topic'] for r in self.rows])
        with ZipFile(HERE.parent / 'R749/Knowhow-R749-handoff.zip') as archive:
            table = StringIO(archive.read('teacher/answers.csv').decode('utf-8-sig'))
            answers = [r for r in csv.DictReader(table) if r['组号'] == 'V199']
            self.assertEqual([r['题号'] for r in answers], old['questions'])
            for name in ('index.html', 'student/index.html'):
                page = unescape(archive.read(name).decode('utf-8'))
                self.assertEqual(page.count('<article id="V199"'), 1)
                card = page.split('<article id="V199"')[1].split('</article>')[0]
                for qid in old['questions']:
                    self.assertIn(self.questions[qid]['prompt'], card)


if __name__ == '__main__':
    unittest.main()
