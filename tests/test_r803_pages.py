"""Check the page index and both offline views against the original curriculum files."""
from collections import Counter
import csv
from hashlib import sha256
import io
import json
import os
from pathlib import Path
import re
import unittest
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
BASE = ROOT / 'handoff/R803'
SUBJECTS = ['physics', 'chemistry', 'information-technology', 'science']
EVIDENCE = os.getenv('R803_EVIDENCE')


def load(path):
    return json.loads((ROOT / path).read_bytes())


def table(data):
    return list(csv.DictReader(io.StringIO(data.decode('utf-8-sig'))))


def js(data, name):
    prefix = 'const ' + name + '='
    raw = data.decode().strip()
    assert raw.startswith(prefix) and raw.endswith(';')
    return json.loads(raw[len(prefix):-1])


class CheckedPages(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.books = load('content/textbooks/standard-pages.json')
        cls.rules = {}
        cls.topics, cls.questions = {}, {}
        for name in SUBJECTS:
            cls.rules.update(load('content/standards/' + name + '.json'))
        for path in ['curriculum', *('subjects/' + s for s in SUBJECTS)]:
            reg = load('content/' + path + '.json')
            cls.topics.update({x['id']: x for x in reg['topics']})
            cls.questions.update({x['id']: x for x in reg['questions']})
        with ZipFile(BASE / 'Knowhow-R803-handoff.zip') as z:
            cls.data = js(z.read('data.js'), 'catalog')
            cls.answers = js(z.read('keys.js'), 'solutions')
            cls.index = table(z.read('rules.csv'))
            cls.cross = table(z.read('teacher/questions.csv'))
            if z.read('rules.csv') != (BASE / 'rules.csv').read_bytes():
                raise AssertionError('两份索引不同')

    def test_paginations(self):
        expected = {
            'moe-physics-2025': (67, 115, 27, 9), 'moe-senior-physics-2025': (74, 171, 34, 9),
            'moe-chemistry-2025': (83, 87, 24, 10), 'moe-senior-chemistry-2025': (108, 219, 57, 18),
            'moe-information-technology-2025': (70, 174, 28, 6), 'moe-science-2025': (189, 516, 68, 12),
        }
        self.assertEqual(set(expected), set(self.books))
        self.assertEqual(set(expected), set(self.rules))
        for code, rows in self.rules.items():
            book = self.books[code]
            pages = book['sections']
            self.assertEqual(set(pages), {row['section'] for row in rows})
            self.assertRegex(book['sha256'], r'^[a-f0-9]{64}$')
            self.assertEqual((book['leaves'], len(rows), len(set(n for p in pages.values() for n in p)),
                              sum(len(v) == 2 for v in pages.values())), expected[code])
            for i, row in enumerate(rows):
                label = row['section']
                p = pages[label]
                if code == 'moe-senior-chemistry-2025' and i == 27:
                    self.assertIn('内容要求2.7 学生必做实验', label)
                    self.assertEqual(p, [15, 16])
                else:
                    registered = row.get('printed_pages') or list(map(int, re.findall(r'\d+', label.rsplit('第', 1)[1])))
                    self.assertEqual(p, registered, label)
                self.assertGreater(p[0], 0)
                self.assertLessEqual(p[-1]+3, book['leaves'])
                self.assertEqual(p, list(range(p[0], p[-1]+1)))

    def test_join_and_csv(self):
        rows = [(k, r) for k, records in self.rules.items() for r in records]
        pairs = iter(self.cross)
        self.assertEqual((len(rows), len(self.cross)), (1282, 6947))
        all_ids, all_topics = set(), set()
        for (code, raw), rule, index in zip(rows, self.data['rules'], self.index, strict=True):
            section = raw['section']
            book = self.books[code]
            printed = book['sections'][section]
            self.assertEqual((rule['code'], index['课标编号'], index['原登记条款']), (code, code, section))
            self.assertEqual(rule['pages'], printed)
            self.assertEqual(rule['outcome'], raw['outcome'])
            self.assertNotRegex(rule['title'], r'第 *[0-9–—-]+ *页')
            self.assertEqual(index['课标印刷页'], '、'.join(map(str, printed)))
            self.assertEqual(index['PDF 文件页'], '、'.join(str(n+3) for n in printed))
            self.assertEqual([index['首页链接'], *index['续页链接'].split()],
                             [book['url'] + '#page=' + str(n+3) for n in printed])
            self.assertEqual(self.data['books'][code]['url'], book['url'])
            groups = rule['groups']
            self.assertEqual(set(groups), set(raw['topics']))
            self.assertCountEqual([q for ids in groups.values() for q in ids], raw['questions'])
            all_ids.update(raw['questions'])
            all_topics.update(raw['topics'])
            for t, ids in groups.items():
                self.assertTrue(ids)
                pair = next(pairs)
                self.assertEqual((pair['课标编号'], pair['原登记条款'], pair['知识点']), (code, section, t))
                self.assertEqual(int(pair['知识点年级']), self.topics[t]['grade'])
                self.assertEqual(pair['基础题'].split() + pair['迁移题'].split(), ids)
                for q in ids:
                    self.assertEqual(self.questions[q]['topic'], t)
                    self.assertEqual(self.questions[q].get('transfer', False), q in pair['迁移题'].split())
        self.assertIsNone(next(pairs, None))
        self.assertEqual(set(self.data['lessons']), all_topics)
        self.assertEqual(set(self.data['tasks']), all_ids)
        self.assertEqual(set(self.answers), all_ids)
        self.assertEqual((len(all_topics), len(all_ids)), (4956, 13269))

    def test_tasks_and_references(self):
        tasks = self.data['tasks']
        self.assertEqual(Counter(q['type'] for q in tasks.values()), dict(choice=11664, number=1604, text=1))
        self.assertEqual(sum('figure' in q for q in tasks.values()), 161)
        for key, q in tasks.items():
            raw = self.questions[key]
            self.assertFalse({'feedback','correct','value','accepted','case_sensitive','tolerance'} & set(q))
            self.assertEqual(q | self.answers[key],
                             {k:v for k,v in raw.items() if k not in ('id','topic','preview','textbook_only')})
        linked, entries = set(), 0
        for key, lesson in self.data['lessons'].items():
            raw = self.topics[key]
            self.assertEqual((lesson['title'], lesson['grade']), (raw['title'], raw['grade']))
            expected = []
            for e in raw.get('editions', []):
                ids = [q for q in e.get('diagnostic_questions', []) if q in tasks]
                if ids:
                    expected.append((ids, e['name'], e['volume'], e.get('grade', raw['grade']), e['reference'], e['location']))
                    linked.update(ids)
                    entries += 1
            self.assertEqual([(b['ids'],b['name'],b['volume'],b['grade'],b['url'],b['location'])
                              for b in lesson['books']], expected)
        self.assertEqual((len(linked), entries), (10823, 7117))

    @unittest.skipUnless(EVIDENCE, 'set R803_EVIDENCE to the local folder with six PDFs')
    def test_six_originals(self):
        for code, book in self.books.items():
            subject = code.removeprefix('moe-').removeprefix('senior-').removesuffix('-2025')
            path = Path(EVIDENCE) / subject / ('senior.pdf' if 'senior' in code else 'junior.pdf')
            data = path.read_bytes()
            self.assertTrue(data.startswith(b'%PDF-'))
            self.assertEqual(sha256(data).hexdigest(), book['sha256'])


if __name__ == '__main__':
    unittest.main()
