"""Validate the reader and teacher export as they are distributed."""
from collections import Counter
import csv
import json
from pathlib import Path
import unittest
from zipfile import ZipFile

HERE = Path(__file__).resolve().parents[1] / 'handoff/R805'


def table(name):
    with (HERE / name).open(encoding='utf-8-sig', newline='') as f:
        return list(csv.DictReader(f))


def unpack(archive, name, variable):
    text = archive.read(name).decode()
    return json.loads(text.removeprefix(f'const {variable}=').removesuffix(';\n'))


class ReaderBundle(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(HERE / 'Knowhow-R805-handoff.zip') as pack:
            cls.data = unpack(pack, 'data.js', 'catalog')
            cls.keys = unpack(pack, 'keys.js', 'answers')
            for name in ('pages.csv', 'standards.csv', 'comparisons.csv', 'books.csv'):
                if pack.read(name) != (HERE / name).read_bytes():
                    raise ValueError(name)
            if b'keys.js' in pack.read('index.html') or b'keys.js' not in pack.read('teacher.html'):
                raise ValueError('答案文件入口异常')

    def test_student_archive_contains_only_the_reader(self):
        with (ZipFile(HERE / 'Knowhow-R805-handoff.zip') as full,
              ZipFile(HERE / 'Knowhow-R805-student.zip') as student):
            self.assertCountEqual(student.namelist(), ['index.html','reader.css','data.js','reader.js'])
            for name in student.namelist():
                self.assertEqual(student.read(name), full.read(name))

    def test_file_identity_and_scope(self):
        books = {r['教材编号']: r for r in table('books.csv')}
        self.assertEqual(Counter(r['核验范围'] for r in books.values()),
                         {'整册文件': 58, '所引文件页': 137})
        proof = json.loads((HERE / 'proof.json').read_bytes())
        for guide in json.loads((HERE / 'guides.json').read_bytes()):
            if guide['kind'] == '同版':
                proof[guide['uid']] = guide
        self.assertEqual(books.keys(), proof.keys())
        for uid, b in books.items():
            self.assertEqual(b['整册SHA-256（仅全文件核验）'], proof[uid].get('sha256',''))
            self.assertEqual('blocks' in proof[uid], b['核验范围'] == '所引文件页')
        rows = table('pages.csv')
        self.assertEqual(len(rows), 1146)
        self.assertEqual(len({r['整册对应页'] for r in rows}), 1099)
        for row, item in zip(rows, self.data['items'], strict=True):
            b = books[row['教材编号']]
            self.assertEqual(item['url'], b['整册入口'] + '#page=' + row['文件页'])
            self.assertEqual((row['编号'], row['原书影'], int(row['书中页']), row['原题号'].split()),
                             (item['id'], item['scan'], item['printed'], item['questions']))
        comparisons = self.data['comparisons']
        self.assertEqual((len(comparisons), len({e['url'] for e in comparisons})), (390, 368))
        self.assertFalse({e['scan'] for e in comparisons} & {r['原书影'] for r in rows})
        self.assertFalse(any('questions' in e for e in comparisons))

    def test_standards_are_question_specific(self):
        tasks = self.data['tasks']
        topics = {q: r['topic'] for r in self.data['items'] for q in r['questions']}
        self.assertEqual(tasks.keys(), self.keys.keys())
        self.assertEqual(tasks.keys(), topics.keys())
        self.assertEqual(len(tasks), 2204)
        expected = []
        for qid, q in tasks.items():
            self.assertFalse({'feedback', 'correct', 'value', 'tolerance'} & q.keys())
            self.assertIn('correct' if q['type'] == 'choice' else 'value', self.keys[qid])
            for code, section, refs in q['rules'] or [('', '', [])]:
                self.assertEqual(bool(code), bool(refs))
                for printed, leaf, url in refs:
                    self.assertEqual(leaf, printed + 3)
                    self.assertTrue(url.startswith('https://') and url.endswith(f'#page={leaf}'), url)
                expected.append((qid, topics[qid], code, section, ' '.join(r[2] for r in refs)))
        rows = table('standards.csv')
        actual = [(r['题号'], r['知识点编号'], r['课标编号'], r['题号直接对应的条款'], r['课标原页']) for r in rows]
        self.assertCountEqual(actual, expected)
        self.assertEqual(sum(bool(q['rules']) for q in tasks.values()), 1241)


if __name__ == '__main__':
    unittest.main()
