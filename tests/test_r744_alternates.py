"""Audit sixth-grade alternate pairs separately from the 21 unresolved original pages."""
import csv
import io
import re
import runpy
import unittest

from export_grade_practice import curriculum_entries
from grade_nine_routes import CONTENT, SOURCES, read
from page_reference import has_page

HERE = CONTENT.parent / 'handoff/R744'
CODES = ['V109'] + [f'V{i}' for i in range(224, 244)]
PAGES = dict(zip(CODES, [26, 99, 2, 30, 11, 83, 9, 83, 95, 88, 35, 16, 71, 46, 49, 20, 64, 42, 23, 111, 55],
                 strict=True))
SHANGHAI = 'english.she54-six-upper-distinct-reply-boundaries'


def printed(text):
    return [int(p) for p in re.findall(r'印刷第\s*(\d+)\s*页', text)]


class AlternateLessons(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        module = runpy.run_path(str(HERE / 'alternates.py'))
        cls.rows = module['load_alternates']()
        cls.table = module['teacher_table'](cls.rows)
        cls.privacy = read(HERE / 'privacy.json')
        cls.original = {r['id']: r for r in read(HERE.parent / 'R740/remaining.json')
                        if r['id'] in CODES}
        cls.sources = read(HERE.parent / 'R741/alternate-sources.json')
        wanted = {r['topic'] for r in cls.original.values()} | {SHANGHAI}
        ids = {q for row in cls.rows.values() for q in row['ids']} | set(cls.privacy['comparison'])
        cls.topics, cls.questions = {}, {}
        for file in ('curriculum.json', 'subjects/english-primary.json', 'subjects/math.json'):
            data = read(file)
            cls.topics.update((t['id'], t) for t in data['topics'] if t['id'] in wanted)
            cls.questions.update((q['id'], q) for q in data['questions'] if q['id'] in ids)
            del data
        cls.entries = curriculum_entries()
        cls.clauses = {(subject, c['section']): c for subject, (file, key) in SOURCES.items()
                       for c in read(f'standards/{file}.json')[key]
                       if ids.intersection(c['questions'])}

    def registered(self, row, ids, book, grade):
        topic = self.topics[row['topic']]
        self.assertEqual(book['grade'], grade)
        self.assertEqual(book['diagnostic_questions'], ids)
        self.assertTrue(has_page(book))
        clause = (topic['subject'], row['section'])
        self.assertEqual(row['standardUrl'], self.entries[clause][2])
        self.assertIn(topic['id'], self.clauses[clause]['topics'])
        for qid, transfer in zip(ids, (False, True), strict=True):
            q = self.questions[qid]
            self.assertEqual((q['topic'], bool(q.get('transfer'))), (topic['id'], transfer))
            self.assertFalse(q.get('preview'))
            self.assertIn(qid, self.clauses[clause]['questions'])

    def test_20_registered_single_page_pairs(self):
        self.assertEqual(list(self.rows), CODES)
        self.assertEqual(set(self.original), set(CODES))
        self.assertEqual(len({q for row in self.rows.values() for q in row['ids']}), 42)
        self.assertEqual(len(self.questions), 42)  # 40 selected plus the two fifth-grade controls.
        for code, row in self.rows.items():
            with self.subTest(code=code):
                original = self.original[code]
                topic = self.topics[original['topic']]
                self.assertEqual((row['topic'], row['grade'], row['year']), (topic['id'], topic['grade'], 6))
                self.assertEqual(row['grade'], {'V238': 7, 'V241': 5}.get(code, 6))
                self.assertNotEqual(row['book'], f"{original['edition']} · {original['volume']}")
                self.assertNotEqual(row['source'], original['reference'])
                self.assertEqual(printed(row['location']), [PAGES[code]])
                self.assertEqual('五四学制' in row['book'], code in ('V227', 'V229', 'V241'))
                if code == 'V241':
                    continue
                book, = (b for b in topic['editions'] if b.get('reference') == row['source']
                         and b.get('diagnostic_questions') == row['ids'])
                self.assertEqual(row['book'], f"{book['name']} · {book['volume']}")
                self.assertEqual(printed(book['location']), [PAGES[code]])
                self.assertIn(book['band'], row['use'])
                self.registered(row, row['ids'], book, 6)
                if code in ('V225', 'V228', 'V237'):
                    self.assertIn('2013年审定' if code == 'V225' else '冀教版', row['book'])
                else:
                    old = self.sources[row['source']]
                    self.assertEqual((old['book'], old['printed'], old['codes']), (row['book'], PAGES[code], [code]))

    def test_v241_keeps_the_fifth_grade_clause_separate(self):
        row, p = self.rows['V241'], self.privacy
        self.assertFalse(p['registered'] or p['counts_as_target_page'])
        self.assertIn('未登记', row['use'])
        self.assertIn('课标仅对应小学五下', row['use'])
        self.assertEqual((p['topic_grade'], p['grade'], p['page'], p['pdf']), (5, 6, 23, 32))
        self.assertEqual((p['standard'], p['standard_id']), ('二级 表16 理解性技能 1', 'en-comp-2025'))
        self.assertEqual((row['source'], row['book'], row['section']), (p['url'], p['source'], p['standard']))
        ref = self.topics[SHANGHAI]['editions'][0]
        self.assertEqual((ref['grade'], ref['band'], ref['reference']), (6, '初中', p['url']))
        self.assertEqual(printed(ref['location']), [23])
        self.assertEqual(row['ids'], [q['id'] for q in p['questions']])
        for q, transfer, answer in zip(p['questions'], (False, True), (1, 2), strict=True):
            self.assertNotIn(q['id'], self.questions)
            self.assertIn('r744', q['id'])
            self.assertEqual((q['topic'], q['type'], q['transfer'], q['correct']),
                             (row['topic'], 'choice', transfer, answer))
            self.assertFalse(any(q['id'] in c['questions'] for c in self.clauses.values()))
        control = p['comparison_source']
        self.assertEqual((control['grade'], control['page'], control['pdf']), (5, 5, 11))
        book, = (b for b in self.topics[row['topic']]['editions'] if b.get('reference') == control['url'])
        self.assertEqual(printed(book['location']), [5])
        self.assertEqual(control['source'], f"{book['name']} · {book['volume']}")
        self.registered(row, p['comparison'], book, 5)
        self.assertEqual([self.questions[q]['correct'] for q in p['comparison']], [2, 0])
        for source, version in ((p, 'R741'), (control, 'R743')):
            manifest = read(HERE.parent / version / 'sources.json')
            pdf, fragment = source['url'].split('#page=')
            self.assertEqual(int(fragment), source['pdf'])
            self.assertEqual({(r['book'], r['sha256']) for url, r in manifest.items()
                              if url.partition('#')[0] == pdf}, {(source['source'], source['sha256'])})
        standard = read(HERE.parent / 'R743/standards.json')[row['standardUrl']]
        self.assertEqual((standard['printed'], standard['pdf'], standard['sha256']),
                         (p['standard_page'], p['standard_pdf'], p['standard_sha256']))

    def test_teacher_csv(self):
        self.assertTrue(self.table.startswith(b'\xef\xbb\xbf'))
        lines = list(csv.DictReader(io.StringIO(self.table.decode('utf-8-sig'))))
        self.assertEqual([r['组号'] for r in lines], CODES)
        for line in lines:
            code = line['组号']
            row = self.rows[code]
            self.assertIn('待核', line['原页核验状态'])
            self.assertEqual(line['知识点'], self.topics[row['topic']]['title'])
            self.assertEqual([line[k] for k in ('主年级', '教材年级', '选练版本与册次', '教材位置', '教材原页',
                                               '基础题', '迁移题', '课标条目', '课标原页', '选练提示', '知识点编号')],
                             [str(row['grade']), '6', row['book'], row['location'], row['source'],
                              *row['ids'], row['section'], row['standardUrl'], row['use'], row['topic']])
            self.assertEqual('未登记' in line['课标适用范围'], code == 'V241')
            self.assertEqual([line[k] for k in ('五下原页', '五下基础题', '五下迁移题')],
                             [self.privacy['comparison_source']['url'], *self.privacy['comparison']]
                             if code == 'V241' else ['', '', ''])


if __name__ == '__main__':
    unittest.main()
