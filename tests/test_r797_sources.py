"""Independent checks for the R797 packet and original-source boundaries."""
from collections import Counter
import csv
import io
import json
import os
from pathlib import Path
import re
from runpy import run_path
import unittest
import xml.etree.ElementTree as ET
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
H = ROOT / 'handoff'
HERE = H / 'R797'
BUILD = run_path(str(HERE / 'build.py'))
V = BUILD['V']
EVIDENCE = os.environ.get('R797_EVIDENCE')


def table(raw):
    return list(csv.DictReader(io.StringIO(raw.decode('utf-8-sig'))))


def read(path):
    return json.loads(path.read_bytes())


class Sources(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.proof = read(HERE / 'proof.json')
        cls.rows, cls.files = BUILD['collect']()
        cls.entries = {r['id']: r for r in cls.rows}
        cls.by_id = {r['id']: r for r in cls.proof}

    def test_scope_and_placements(self):
        gaps = {r['登记号']: r for r in table((H / 'R792/remaining.csv').read_bytes())
                if r['学科'] not in ('英语', '数学')}
        self.assertEqual(list(gaps), [x['id'] for x in self.proof])
        self.assertEqual(len(gaps), 76)
        self.assertEqual(len({x['知识点编号'] for x in gaps.values()}), 70)
        stem = [x for x in self.rows if x['subject'] not in ('历史', '思想政治')]
        self.assertEqual(Counter(x['status'] for x in stem),
                         {'网页未见分页': 44, '仅目录或索引': 10, '仅观测数据': 1})
        for rows, totals in [(stem, (55, 110, 107, 214)), (self.rows, (76, 151, 144, 288))]:
            pairs = [tuple(q['id'] for q in g[side]['questions']) for g in rows
                     for side in ('registered', 'parallel') if g[side]['questions']]
            self.assertEqual((len(rows), len(pairs), len(set(pairs)), len(set().union(*pairs))), totals)
        by_key = {(x['登记号'], x['材料']): x for x in table(self.files['readings.csv'])}
        self.assertEqual(len(by_key), 152)
        bank, topics = {}, {}
        for stem in V['STEMS'].values():
            data = read(ROOT / 'content/subjects' / (stem + '.json'))
            topics.update((t['id'], t) for t in data['topics'])
            bank.update((q['id'], q) for q in data['questions'])
        for code, g in self.entries.items():
            pending = gaps[code]
            t = topics[pending['知识点编号']]
            self.assertEqual((g['title'], g['status']), (t['title'], pending['原登记状态']))
            for label, side in [('原登记', 'registered'), ('另册', 'parallel')]:
                row, entry = by_key[code, label], g[side]
                self.assertEqual(row['原版页码已核'], '否')
                e = t['editions'][int(row['原登记索引'])]
                book_grade = e.get('grade_range', e.get('grade', t['grade']))
                label_grade = '–'.join(map(str, book_grade)) if isinstance(book_grade, list) else str(book_grade)
                self.assertEqual((entry['grade'], row['用书年级'], row['知识点主年级']),
                                 (book_grade, label_grade, str(t['grade'])))
                if label == '原登记':
                    self.assertEqual((row['另册印刷页'], row['另册PDF文件页']), ('', ''))
                    self.assertEqual(row['原登记链接'], pending['原登记链接'])
                    self.assertEqual((e['name'], e['volume']), (pending['版本'], pending['册次']))
                else:
                    self.assertEqual(row['原登记链接'], e['reference'])
                    self.assertNotEqual((e['name'], e['volume']), (pending['版本'], pending['册次']))
                    self.assertEqual(bool(row['另册印刷页']), code != 'V086')
                self.assertEqual([q['id'] for q in entry['questions']], e.get('diagnostic_questions', []))
                for q, transfer in zip(entry['questions'], [False, True]):
                    official = bank[q['id']]
                    self.assertEqual((official['topic'], bool(official.get('transfer'))), (t['id'], transfer))
                    for k in ('prompt', 'options', 'correct', 'feedback'):
                        self.assertEqual(q[k], official[k])
                    self.assertEqual(bool(q.get('figureHtml')), bool(official.get('figure')))

    def test_sources_stay_separate(self):
        self.assertEqual(self.entries['V065']['registered']['questions'], [])
        self.assertEqual(self.entries['V065']['registered']['extra']['url'], read(HERE / 'chronicle.json')['wire']['url'])
        self.assertIn('第五叶背至第六叶正', self.entries['V086']['parallel']['position'])
        self.assertNotIn('印刷第', self.entries['V086']['parallel']['position'])
        self.assertIn('第 164 图', self.entries['V088']['parallel']['position'])
        for k, page in [('V042', 35), ('V052', 31)]:
            self.assertTrue(self.entries[k]['parallel']['url'].endswith(f'/{page}.jpg'))
        for k in ('V124', 'V130'):
            self.assertTrue(self.entries[k]['parallel']['url'].startswith('https://cdn.who.int/'))
        self.assertEqual(self.entries['V143']['registered']['url'].split('/')[-1], '556412')
        self.assertEqual(len({r['parallel']['file'] for r in self.proof}), 65)
        self.assertEqual(len({r['parallel']['url'] for r in self.proof}), 70)
        self.assertEqual(len({f['file'] for row in self.proof for f in V['files'](row)}), 126)

    def test_companion_scan_matches_both_page_numbers(self):
        gaps, topics, _ = V['registry']()
        for code in ('V042', 'V052'):
            gap = gaps[code]
            row = self.by_id[code]['parallel']
            topic = topics[gap['topic']]
            book = topic['editions'][row['index']]
            for edit in [{'reference': book['reference'].split('#')[0] + '#page=1'},
                         {'location': re.sub('第[0-9]+页', '第1页', book['location'], count=1)},
                         {'location': re.sub('PDF第[0-9]+页', 'PDF第1页', book['location'])}]:
                editions = topic['editions'].copy()
                editions[row['index']] = book | edit
                with self.subTest(code=code, field=edit), self.assertRaises(ValueError):
                    V['parallel'](code, gap, row, topic | {'editions': editions})

    def test_reject_conflation(self):
        for code, side, edit in [('V020', 'parallel', {'index': 0}),
                                 ('V035', 'parallel', {'url': self.entries['V035']['registered']['url']}),
                                 ('V044', 'parallel', {'sha256': '0' * 64}),
                                 ('V124', 'parallel', {'url': 'https://cdn.who.int/example.pdf#page=7'}),
                                 ('V053', 'registered', {'index': 2}),
                                 ('V135', 'registered', {'file': '../other.html'})]:
            with self.subTest(code=code), self.assertRaises(ValueError):
                rows = [x if x['id'] != code else x | {side: x[side] | edit} for x in self.proof]
                list(V['verified'](rows))

    def test_archive_and_links(self):
        expected = BUILD['documents']()
        with ZipFile(BUILD['PACK']) as archive:
            self.assertEqual(archive.namelist(), sorted(expected))
            self.assertIsNone(archive.testzip())
            for name, data in expected.items():
                self.assertTrue(archive.read(name) == data, name)
                self.assertNotIn(Path(name).suffix, ('.pdf', '.jpg', '.xlsx'))
                if name.endswith('.md'):
                    for link in re.findall(r'\]\(([^)]+)\)', data.decode()):
                        if not link.startswith(('https://', 'http://')):
                            self.assertIn('teacher/' + link, expected)
        for name in BUILD['TABLES']:
            self.assertEqual(expected[name], (HERE / name).read_bytes())
        self.assertEqual(len(table(expected['teacher/answers.csv'])), 288)

    @unittest.skipUnless(EVIDENCE, 'Optional local evidence')
    def test_replay_and_statistics(self):
        folder = Path(EVIDENCE)
        self.assertEqual(V['replay'](self.proof, folder), 126)
        record = self.by_id['V076']['registered']['attachment']
        self.assertEqual(record['url'], self.entries['V076']['registered']['extra']['url'])
        with ZipFile(folder / record['file']) as book:
            sheets = ET.fromstring(book.read('xl/workbook.xml')).findall('.//{*}sheet')
            strings = [''.join(it.itertext()) for it in ET.fromstring(book.read('xl/sharedStrings.xml'))]
            for i, sheet in enumerate(sheets, 1):
                visible = i <= 3
                self.assertEqual(sheet.get('state', 'visible'), 'visible' if visible else 'hidden')
                self.assertEqual(sheet.get('name'), f'附表{i}' if visible else f'12月用{i-3}')
                raw = ET.fromstring(book.read(f'xl/worksheets/sheet{i}.xml'))
                cells = {v.get('r'): v.findtext('{*}v') for v in raw.iterfind('.//{*}c')}
                self.assertIn('2024年' if visible else '2021年', strings[int(cells['A1'])])
                if not visible:
                    continue
                self.assertEqual(strings[int(cells['A6'])], '总计')
                if i in (1, 3):
                    self.assertEqual([cells[col + '6'] for col in 'BDF'], ['1377661.8', '1173148.2', '74310.5'])
                else:
                    self.assertEqual(float(cells['B6']), round(74310.5 / 1377661.8 * 100, 2))
            self.assertEqual(len(sheets), 6)


if __name__ == '__main__':
    unittest.main()
