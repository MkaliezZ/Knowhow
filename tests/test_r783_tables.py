"""Cross-check the teacher CSV files against the two live subjects."""
from collections import Counter
from csv import DictReader
from io import StringIO
import json
from pathlib import Path
import unittest
from zipfile import ZipFile


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R783'


def table(raw):
    return list(DictReader(StringIO(raw.decode('utf-8-sig'))))


class WorkbookTables(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(HERE / 'Knowhow-R783-handoff.zip') as archive:
            cls.review = table(archive.read('review.csv'))
            cls.readings = table(archive.read('readings.csv'))
            cls.answers = table(archive.read('teacher/answers.csv'))
            cls.standards = table(archive.read('standards.csv'))

    def test_printed_evidence_and_pairs(self):
        self.assertEqual(Counter(r['学科'] for r in self.review), {'科学': 149, '地理': 3})
        self.assertEqual(len(self.readings), 173)
        science = [r for r in self.readings if r['题组'].startswith('S')]
        self.assertEqual(Counter(r['用途'] for r in science), {'原页依据': 102, '课堂背景': 66, '已纠正课序': 2})
        self.assertEqual(len({r['题组'] for r in science if r['与配题同页'] == '是'}), 111)
        self.assertEqual(len(self.answers), 304)
        self.assertEqual(len({r['题号'] for r in self.answers}), 304)
        for subject, stem in (('科学', 'science'), ('地理', 'geography')):
            data = json.loads((ROOT / f'content/subjects/{stem}.json').read_bytes())
            topics = {t['id']: t for t in data['topics']}
            bank = {q['id']: q for q in data['questions']}
            for g in self.review:
                if g['学科'] != subject:
                    continue
                topic = topics[g['知识点编号']]
                self.assertEqual(topic['title'], g['知识点'])
                self.assertEqual(topic['grade'], int(g['知识点主年级']))
                exercises = [g['基础题'], g['迁移题']]
                books = [e for e in topic['editions'] if e['reference'] == g['配题原件']
                         and e.get('diagnostic_questions') == exercises]
                self.assertTrue(books)
                self.assertEqual(books[0]['grade'], int(g['用书年级']))
                pages = [p for p in self.readings if p['题组'] == g['题组']]
                self.assertEqual(len(pages), int(g['阅读入口数']))
                for p in pages:
                    self.assertEqual(p['配题页'], g['配题页'])
                    self.assertEqual(p['与配题同页'] == '是', p['配题页'] == p['阅读页'])
                    self.assertIn(p['阅读原件'], [e['reference'] for e in topic['editions']])
                answers = [a for a in self.answers if a['题组'] == g['题组']]
                self.assertEqual([a['题号'] for a in answers], exercises)
                for answer in answers:
                    q = bank[answer['题号']]
                    key = 'ABCD'[q['correct']] if q['type'] == 'choice' else f"{q['value']} {q['unit']}"
                    self.assertEqual((answer['答案'], answer['解析']), (key, q['feedback']))

    def test_explicit_curriculum_evidence(self):
        def clauses(subject, standard):
            return json.loads((ROOT / f'content/standards/{subject}.json').read_bytes())[standard]
        rules = {'科学': clauses('science', 'moe-science-2025'),
                 '地理': clauses('geography', 'moe-senior-geography-2025')}
        counts = Counter()
        for g in self.review:
            matches = [c for c in rules[g['学科']] if g['知识点编号'] in c['topics']]
            evidence = [c for c in self.standards if c['题组'] == g['题组']]
            self.assertEqual(len(evidence), max(1, len(matches)))
            if not matches:
                self.assertEqual(evidence[0]['课标关联范围'], '暂无直接登记')
            for clause, row in zip(matches, evidence):
                self.assertEqual(clause['section'], row['课标条款'])
                self.assertEqual(clause['reference'], row['课标原件'])
                pair = g['基础题'] in clause['questions'], g['迁移题'] in clause['questions']
                kinds = {(False, False): '知识点', (True, False): '仅基础题',
                         (False, True): '仅迁移题', (True, True): '题组'}
                self.assertEqual(row['课标关联范围'], kinds[pair])
            both = sum(r['课标关联范围'] == '题组' for r in evidence)
            counts[g['学科'], bool(both)] += 1
            self.assertEqual(int(g['两题共同对应条款数']), both)
        self.assertEqual(counts, {('科学', True): 50, ('科学', False): 99, ('地理', True): 3})


if __name__ == '__main__':
    unittest.main()
