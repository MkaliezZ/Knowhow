"""Cross-check the shipped R806 readers against the original registrations and scans."""
from collections import Counter, defaultdict
import csv
import json
from pathlib import Path
import re
import unittest
from zipfile import ZipFile


ROOT = Path(__file__).resolve().parents[1]
PACK = ROOT / 'handoff/R806'
CONTENT = ROOT / 'content'
BOOK = '义务教育信息科技教学指南（国家平台）'
STEMS = ('information-technology', 'information-technology-senior')
MOBILE = 'it.senior-check-mobile-privacy-across-permission-storage-and-export'


def read(path):
    return json.loads(path.read_bytes())


def old_table(name):
    with (PACK.parent / 'R793' / name).open(encoding='utf-8-sig', newline='') as stream:
        return list(csv.DictReader(stream))


def script(package, name, variable):
    text = package.read(name).decode('utf-8')
    prefix = f'const {variable}='
    if not text.startswith(prefix) or not text.endswith(';\n'):
        raise ValueError(name)
    return json.loads(text[len(prefix):-2])


class GuideReader(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(PACK / 'Knowhow-R806-handoff.zip') as package:
            cls.data = script(package, 'data.js', 'catalog')
            cls.answers = script(package, 'keys.js', 'answers')
        cls.items = cls.data['items']
        cls.tasks = cls.data['tasks']
        cls.books = {r['教材编号']: r for r in old_table('books.csv') if r['教材'] == BOOK}
        cls.scans = {r['平台原图']: r for r in old_table('folios.csv') if r['教材编号'] in cls.books}
        cls.entries = {}
        cls.bank = {}
        for stem in STEMS:
            source = read(CONTENT / 'subjects' / f'{stem}.json')
            for topic in source['topics']:
                for index, entry in enumerate(topic.get('editions', [])):
                    if entry['name'] == BOOK:
                        cls.entries[topic['id'], index] = topic['grade'], entry
            cls.bank.update({q['id']: q for q in source['questions']})

    def test_student_copy(self):
        with (ZipFile(PACK / 'Knowhow-R806-handoff.zip') as package,
              ZipFile(PACK / 'Knowhow-R806-student.zip') as student):
            self.assertIsNone(package.testzip())
            self.assertEqual(len(package.namelist()), len(set(package.namelist())))
            self.assertCountEqual(student.namelist(), ['index.html', 'reader.js', 'reader.css', 'data.js'])
            for name in student.namelist():
                self.assertEqual(student.read(name), package.read(name))
            self.assertNotIn(b'keys.js', student.read('index.html'))
            self.assertIn(b'keys.js', package.read('teacher.html'))
            self.assertNotRegex(student.read('data.js'), rb'"(correct|feedback|tolerance|value|answers)"\s*:')

    def test_every_registration_and_folio(self):
        self.assertEqual((len(self.books), len(self.scans), len(self.items)), (9, 512, 992))
        self.assertCountEqual([(r['topic'], r['index']) for r in self.items], list(self.entries))
        self.assertEqual(Counter(r['grade'] for r in self.items),
                         dict(enumerate((33, 24, 132, 110, 113, 106, 128, 132, 214), 1)))
        by_scan = Counter(r['scan'] for r in self.items)
        with_questions = Counter(r['scan'] for r in self.items if r['questions'])
        self.assertEqual(by_scan.keys(), self.scans.keys())
        for ref, old in self.scans.items():
            self.assertEqual((by_scan[ref], with_questions[ref]),
                             (int(old['引用数']), int(old['有题入口数'])), ref)
        for row in self.items:
            key = row['topic'], row['index']
            topic_grade, entry = self.entries[key]
            with self.subTest(key=key):
                ref = entry['reference']
                old = self.scans[ref]
                book = self.books[old['教材编号']]
                self.assertEqual((row['scan'], row['image'], row['printed']),
                                 (ref, int(old['平台图号']), int(old['印刷页'])))
                self.assertTrue(ref.endswith(f"/{row['image']}.jpg"))
                self.assertEqual(row['grade'], int(book['年级']))
                self.assertEqual(entry['volume'], book['册次'])
                self.assertEqual((row['grade'], row['topic_grade']), (entry['grade'], topic_grade))
                self.assertEqual(row['image'] - row['printed'], 2 if row['grade'] == 2 else 1)
                chapter = entry['chapter']
                if chapter.startswith('术语'):
                    self.assertEqual((row['grade'], row['lesson']), (9, 0))
                    self.assertIn(row['printed'], range(176, 180))
                else:
                    self.assertEqual(row['lesson'], int(re.match(r'(?:活动|第)(\d+)', chapter)[1]))
                self.assertEqual(row['questions'], entry.get('diagnostic_questions', []))

    def test_read_only_and_cross_grade(self):
        self.assertEqual(Counter(len(r['questions']) for r in self.items), {0: 378, 2: 614})
        self.assertEqual(Counter(len(r['questions']) for r in self.items if r['lesson'] == 0),
                         {0: 16, 2: 32})
        different = [r for r in self.items if r['grade'] != r['topic_grade']]
        self.assertEqual((len(different), sum(bool(r['questions']) for r in different)), (183, 110))
        # The same image also appears in the senior subject file, as independent registrations.
        senior = {r['index']: r for r in self.items if r['topic'] == MOBILE}
        self.assertEqual(set(senior), {2, 3})
        for r in senior.values():
            self.assertEqual((r['topic_grade'], r['grade'], r['lesson'], r['image'], r['printed']),
                             (12, 7, 27, 131, 130))
        self.assertEqual(senior[2]['questions'], [])
        self.assertEqual(senior[3]['questions'], [MOBILE + '.ykt7-p130-' + s for s in ('basic', 'transfer')])
        for key in senior[3]['questions']:
            self.assertEqual(self.tasks[key]['rules'], [])

    def test_questions_and_answer_key(self):
        pairs = {tuple(r['questions']) for r in self.items if r['questions']}
        ids = {q for pair in pairs for q in pair}
        self.assertEqual((len(pairs), len(ids)), (322, 635))
        self.assertEqual(ids, self.tasks.keys())
        self.assertEqual(ids, self.answers.keys())
        self.assertEqual(Counter(t['type'] for t in self.tasks.values()), {'choice': 613, 'number': 22})
        self.assertEqual(sum('figure' in t for t in self.tasks.values()), 1)
        for row in self.items:
            for pos, key in enumerate(row['questions']):
                self.assertEqual((self.bank[key]['topic'], self.bank[key]['transfer']),
                                 (row['topic'], bool(pos)), key)
        for key, task in self.tasks.items():
            q = self.bank[key]
            with self.subTest(question=key):
                for field in ('type', 'prompt', 'options', 'unit', 'hint', 'transfer', 'figure'):
                    self.assertEqual(task.get(field), q.get(field), field)
                answer = {f: q[f] for f in ('correct', 'feedback', 'value', 'tolerance') if f in q}
                self.assertEqual(self.answers[key], answer)

    def test_direct_clause_links(self):
        locations = read(CONTENT / 'textbooks/standard-pages.json')
        expected = defaultdict(list)
        for stem in STEMS:
            for code, records in read(CONTENT / 'standards' / f'{stem}.json').items():
                for row in records:
                    section = row['section']
                    for key in row['questions']:
                        if key not in self.tasks:
                            continue
                        self.assertIn(self.bank[key]['topic'], row['topics'], key)
                        source = locations[code]
                        pages = [[n, n + 3, f"{source['url']}#page={n+3}"]
                                 for n in source['sections'][section]]
                        self.assertTrue(pages, section)
                        expected[key].append([code, section, pages])
        self.assertEqual((len(expected), sum(map(len, expected.values()))), (575, 1068))
        for key, task in self.tasks.items():
            self.assertCountEqual(task['rules'], expected.get(key, []), key)


if __name__ == '__main__':
    unittest.main()
