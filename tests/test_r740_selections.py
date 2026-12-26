"""Verify R740's 227 teacher selections against the R739 workbook and live registrations."""
from collections import Counter
import csv
import io
import json
from pathlib import Path
import unittest
from zipfile import ZipFile

from export_core_practice import safe


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R740'
CONTENT = ROOT / 'content'
HEADER = ('组号 学科 教材起始年级 教材结束年级 主年级 版本 册次 知识点编号 知识点 R739选题方式 '
          '原基础题 原迁移题 课标来源 课标条目 课标目标 选练基础题 选练迁移题 选练说明 年级提示 待核原因 资料定位').split()
SUBJECTS = ('arts arts-senior biology chemistry english geography history information-technology '
            'information-technology-senior math physical-education physical-education-senior politics science').split()
PREFIX = '同知识点对照，所选两题未共同登记 · '


def read(path):
    return json.loads(path.read_bytes())


def table(archive, filename):
    return list(csv.reader(io.StringIO(archive.read(filename).decode('utf-8-sig'), newline='')))


class VolumeSelections(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.remaining = read(HERE / 'remaining.json')
        cls.choices = read(HERE / 'selection.json')
        with ZipFile(HERE / 'Knowhow-R740-handoff.zip') as z:
            cls.header, *cls.rows = table(z, 'teacher/分册课标选练.csv')
        with ZipFile(HERE.parent / 'R739/Knowhow-R739-handoff.zip') as z:
            data = z.read('index.html').split(b'<script id="data" type="application/json">')[1]
            prior = json.loads(data.split(b'</script>')[0])
            cls.register = {line[0]: line for line in table(z, 'teacher/分册查证.csv')[1:]}
        cls.prior = {r['id']: r for r in prior['rows']}
        cls.ids = {short: s['bankId'] for short, s in prior['solutions'].items()}
        topics = {r['topic'] for r in cls.remaining}
        wanted = {q for row in cls.rows for q in row[10:12] + row[15:17]}
        cls.topics, cls.bank, cls.clauses = {}, {}, {}
        files = ['english-primary' if name == 'english' else name for name in SUBJECTS]
        for path in [CONTENT / 'curriculum.json', *(CONTENT / 'subjects' / (name + '.json') for name in files)]:
            data = read(path)
            cls.topics.update((t['id'], t) for t in data['topics'] if t['id'] in topics)
            cls.bank.update((q['id'], q) for q in data['questions'] if q['id'] in wanted)
            del data
        for name in SUBJECTS:
            for source, entries in read(CONTENT / 'standards' / (name + '.json')).items():
                for entry in entries:
                    if isinstance(entry, dict) and topics.intersection(entry.get('topics', [])):
                        cls.clauses[source, entry['section']] = entry

    def test_placement_order_and_counts(self):
        self.assertEqual(self.header, HEADER)
        self.assertEqual(len(self.rows), 227)
        self.assertEqual([r[0] for r in self.rows], [r['id'] for r in self.remaining])
        self.assertTrue(all(len(r) == len(HEADER) for r in self.rows))
        self.assertEqual(Counter(r[9] for r in self.rows), {'本章已有题': 93, '同知识点另选题': 134})
        self.assertEqual(len({q for r in self.rows for q in r[10:12]}), 418)
        self.assertEqual(len({q for r in self.rows for q in r[15:17]}), 414)
        self.assertEqual(len({tuple(r[12:14]) for r in self.rows}), 167)
        self.assertEqual(sum(r[10:12] != r[15:17] for r in self.rows), 38)
        self.assertEqual(len(self.choices), 14)
        self.assertLessEqual(self.choices.keys(), {r[0] for r in self.rows if self.prior[r[0]]['aligned']})

    def check_pair(self, key, pair):
        self.assertEqual(len(pair), 2)
        for qid, mode in zip(pair, (False, True)):
            question = self.bank[qid]
            self.assertFalse(question.get('preview'))
            self.assertEqual(question['topic'], key)
            self.assertIs(question.get('transfer', False), mode)

    def test_original_lessons_and_grade_notes(self):
        for row, item in zip(self.rows, self.remaining, strict=True):
            code, key = item['id'], item['topic']
            with self.subTest(group=code):
                old, topic = self.prior[code], self.topics[key]
                for field in ('subject', 'topic', 'edition', 'volume'):
                    self.assertEqual(old[field], item[field])
                for field in ('subject', 'grade', 'title'):
                    self.assertEqual(old[field], topic[field])
                self.assertEqual(row[:10], [code, old['subject'], str(old['year']), str(old['end']), str(old['grade']),
                                            old['edition'], old['volume'], key, old['title'], old['note']])
                self.assertEqual(row[10:12], [self.ids[q] for q in old['pair']])
                self.check_pair(key, row[10:12])
                self.assertEqual(row[18:], [safe(old['caution']), safe(item['reason']), safe(item['reference'])])

    def test_selected_pairs_use_one_registered_requirement(self):
        revised_pairs, revised_sections = set(), set()
        for row in self.rows:
            code, key = row[0], row[7]
            with self.subTest(group=code):
                old, registry = self.prior[code], self.register[code]
                default = registry[19:21]
                self.assertEqual(default, [self.ids[q] for q in old['aligned'] or old['pair']])
                previous = [registry[16], registry[17].removeprefix(PREFIX)]
                change = self.choices.get(code)
                if change:
                    self.assertTrue(change['reason'].strip())
                    self.assertEqual(row[15:18], [*change['pair'], safe(change['reason'])])
                    self.assertEqual(row[12:14], [change['source'], change['section']])
                    if default != change['pair']:
                        revised_pairs.add(code)
                    if previous != row[12:14]:
                        revised_sections.add(code)
                else:
                    reason = ('原选两题未共同登记，另列同一知识点的课标题。' if old['aligned'] else '原选两题已共同登记。')
                    self.assertEqual(row[15:18], [*default, reason])
                    self.assertEqual(row[12:14], previous)
                self.check_pair(key, row[15:17])
                self.assertEqual(bool(old['aligned']), row[10:12] != row[15:17])
                clause = self.clauses[row[12], row[13]]
                self.assertEqual(clause['topics'].count(key), 1)
                self.assertIn(self.topics[key]['source'], clause.get('evidence_sources', [row[12]]))
                self.assertTrue(clause['outcome'].strip())
                self.assertEqual(row[14], safe(clause['outcome']))
                for qid in row[15:17]:
                    self.assertEqual(clause['questions'].count(qid), 1)
        self.assertEqual(revised_pairs, {'V113', 'V119', 'V120', 'V144'})
        self.assertEqual(revised_sections, revised_pairs | {'V112', 'V121'})


if __name__ == '__main__':
    unittest.main()
