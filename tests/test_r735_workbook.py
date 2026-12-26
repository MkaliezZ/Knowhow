"""Cross-check R735 textbook choices against the live items, relations and archived workbooks."""
from collections import Counter
import csv
from hashlib import sha256
import io
import json
from pathlib import Path
import re
import unittest
from zipfile import ZipFile

from archive_placements import before_r735
from export_grade_practice import curriculum_entries

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R735'
PACK = HERE / 'Knowhow-R735-handoff.zip'
GRADES = HERE / 'Knowhow-R735-grades-1-9.zip'


def read(path):
    return json.loads(path.read_bytes())


def page(z, filename):
    return json.loads(z.read(filename).split(b'<script id="data" type="application/json">')[1].split(b'</script>')[0])


def table(z, filename):
    return list(csv.reader(io.StringIO(z.read(filename).decode('utf-8-sig'))))[1:]


class ShanghaiPractice(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = read(HERE / 'lessons.json')
        cls.state = read(HERE / 'state.json')
        with ZipFile(PACK) as z:
            cls.teacher, cls.student = page(z, 'index.html'), page(z, 'student/数学.html')
        cls.topics, cls.bank, cls.links = {}, {}, {}
        ids = {r['topic'] for r in cls.rows}
        ids.update(p['key'] for r in cls.teacher['rows'] for p in r['paths'])
        reading = (HERE / 'reading.md').read_text(encoding='utf-8')
        cls.english = re.findall(r'#topic=([a-z0-9.-]+)', reading)
        ids.update(cls.english)
        content = ROOT / 'content'
        for path in [content / 'curriculum.json', *sorted((content / 'subjects').glob('*.json'))]:
            data = read(path)
            cls.topics.update((r['id'], r) for r in data['topics'] if r['id'] in ids)
            cls.bank.update((q['id'], q) for q in data['questions'] if q['topic'] in ids and not q.get('preview'))
            for e in data['links']:
                a, b = e['prerequisite'], e['unlocks']
                if a in ids and b in ids and e['reason'].strip():
                    cls.links[frozenset((a, b))] = e['reason']
            del data
        cls.sections = {r['section']: r for r in read(content / 'standards/math.json')['moe-math-2025']}

    def test_printed_page_and_actual_question_pair(self):
        sources = read(HERE / 'sources.json')
        entries = curriculum_entries()
        self.assertEqual(len(self.rows), 85)
        self.assertEqual(len({(r['topic'], r['index']) for r in self.rows}), 85)
        self.assertEqual(len({r['topic'] for r in self.rows if r['added']}), 80)
        self.assertEqual(sum(r['added'] for r in self.rows), 84)
        self.assertEqual(sum(r['new'] for r in self.rows), 4)
        self.assertEqual([r['code'] for r in self.rows if not r['added']], ['H003'])
        self.assertEqual([r['code'] for r in self.rows if r['optional']], ['H120', 'H121', 'H122'])
        self.assertEqual(len({r['page'] for r in self.teacher['rows']}), 84)
        self.assertEqual(Counter(r['grade'] for r in self.teacher['rows']), {3: 1, 5: 4, 6: 58, 7: 22})
        self.assertEqual(len(self.teacher['rows']), 85)
        seen = set()
        for r, card in zip(self.rows, self.teacher['rows'], strict=True):
            code, t, b = r['code'], self.topics[r['topic']], r['edition']
            self.assertEqual(b, t['editions'][r['index']])
            self.assertEqual((card['id'], card['topic'], card['grade']), (code, t['id'], t['grade']))
            self.assertEqual((b['grade'], b['band'], b['volume']), (6, '初中', '六年级下册'))
            self.assertEqual((r['index'] >= len(before_r735(t['id'], t['editions']))), r['added'])
            ref = sources[b['reference']]
            self.assertRegex(ref['sha256'], '^[0-9a-f]{64}$')
            self.assertEqual((card['page'], card['image']), (ref['printed'], ref['image']))
            self.assertEqual(ref['image'], ref['printed']+7)
            self.assertTrue(b['reference'].endswith(f"/{ref['image']}.jpg"))
            self.assertIn(f"印刷第 {ref['printed']} 页", b['location'])
            self.assertIn(f"第 {ref['image']} 图", b['location'])
            self.assertEqual(r['optional'], '不作考试要求' in card['note'])
            s = self.sections[r['section']]
            self.assertIn(t['id'], s['topics'])
            self.assertEqual((card['section'], card['url']), (s['section'], entries['数学', s['section']][2]))
            self.assertEqual(card['token'], ['page', 6, b['name'], b['volume'], b['unit'], b['chapter'],
                                             b['reference'], b['location'], sorted(b['diagnostic_questions'])])
            for i, qid in enumerate(b['diagnostic_questions']):
                q = self.bank[qid]
                self.assertEqual((q['topic'], bool(q.get('transfer'))), (t['id'], bool(i)))
                self.assertEqual(self.teacher['solutions'][card['pair'][i]]['bankId'], qid)
                self.assertIn(qid, s['questions'])
                if r['added']:
                    self.assertEqual(not q.get('textbook_only'), r['new'])
                    self.assertIn(q['correct'], range(len(set(q['options']))))
                    self.assertTrue(q['hint'] and q['feedback'])
                seen.add(q['prompt'])
        self.assertEqual(len(seen), 170)

    def test_review_edges_and_embedded_items(self):
        self.assertNotIn('solutions', self.student)
        self.assertEqual(self.student['questions'], self.teacher['questions'])
        self.assertEqual(len(self.student['questions']), 424)
        for t, r in zip(self.teacher['rows'], self.student['rows'], strict=True):
            self.assertEqual(set(r), {'id', 'title', 'page', 'unit', 'pair', 'links', 'note'})
            self.assertEqual({k: t[k] for k in r}, r)
            self.assertEqual([p['label'] for p in t['paths']], ['同科', '跨科'])
            for i, (p, public) in enumerate(zip(t['paths'], r['links'], strict=True)):
                key = p['key']
                self.assertEqual(self.topics[key]['grade'], p['grade'])
                self.assertLessEqual(p['grade'], 6)
                self.assertEqual(self.topics[key]['subject'] == '数学', not i)
                via = t['paths'][0]['key'] if p['via'] else None
                if via:
                    self.assertEqual(p['via'], self.topics[via]['title'])
                    self.assertEqual(p['second'], self.links[frozenset((via, key))])
                self.assertEqual(p['first'], self.links[frozenset((t['topic'], via or key))])
                for mode, short in enumerate(public['pair']):
                    qid = self.teacher['solutions'][short]['bankId']
                    self.assertEqual(p['pair'][mode], qid)
                    q = self.bank[qid]
                    self.assertFalse(q.get('textbook_only'))
                    self.assertEqual((q['topic'], bool(q.get('transfer'))), (key, bool(mode)))
        with ZipFile(PACK) as z:
            for short, q in self.student['questions'].items():
                solution = self.teacher['solutions'][short]
                original = self.bank[solution['bankId']]
                self.assertEqual((q['prompt'], solution['feedback']), (original['prompt'], original['feedback']))
                self.assertEqual(q['options'], original.get('options', []))
                if original['type'] == 'choice':
                    self.assertTrue(solution['answer'].endswith(original['options'][original['correct']]))
                for field in ['figure', 'audio']:
                    if q[field]:
                        self.assertIn('student/'+q[field], z.namelist())
                if q['audio']:
                    self.assertTrue(solution['transcript'].strip())
                    self.assertEqual(z.read('student/'+q['audio']), (ROOT/'content/audio'/original['audio']).read_bytes())

    def test_reading_and_teacher_only_material(self):
        self.assertEqual(len(self.english), 6)
        a, b, *peers = self.english
        standards = {s['section']: s for s in read(ROOT/'content/standards/english.json')['en-comp-2025']}
        for key, section in [(a, '二级 表16 理解性技能 5'), (b, '二级 表16 理解性技能 3')]:
            self.assertIn(key, standards[section]['topics'])
        for i, peer in enumerate(peers):
            self.assertIn(frozenset((peer, a if i < 2 else b)), self.links)
            self.assertLessEqual(self.topics[peer]['grade'], 6)
        with ZipFile(PACK) as z:
            teacher = z.read('teacher/英语阅读与评分.md').decode()
            self.assertEqual(teacher, (HERE/'reading.md').read_text(encoding='utf-8'))
            self.assertEqual(z.read('student/英语阅读.md').decode().strip(), teacher.split('## 教师页')[0].strip())
            self.assertEqual(len(table(z, 'teacher/备课参考复核.csv')), 58)
            self.assertEqual(len(table(z, 'teacher/关联练习.csv')), 170)
            self.assertEqual(len(table(z, 'teacher/教材与课标.csv')), 85)
            checks = json.loads(z.read('sha256.json'))
            self.assertEqual(checks, {k: sha256(z.read(k)).hexdigest() for k in z.namelist() if k != 'sha256.json'})

    def test_grade_workbook(self):
        for path, field in [(PACK, 'sha256'), (GRADES, 'grades_sha256')]:
            self.assertEqual(sha256(path.read_bytes()).hexdigest(), self.state[field])
        with ZipFile(GRADES) as z:
            def entries(name):
                return [r for fn in z.namelist() if fn.endswith('/'+name) for r in table(z, fn)]
            pairs = entries('teacher/同页课标.csv')
            self.assertEqual(Counter(r[4] for r in pairs), {'教材两题同条登记': 9477, '预备级课堂观察': 82})
            ids = {r[0] for r in entries('student/题目.csv')}
            other = {r[1] for r in entries('student/分册补充题.csv')}
            self.assertEqual((len(ids), len(other), len(ids | other)), (23279, 1050, 24329))
            by_key = {r[0]: r for r in pairs}
            for r in self.rows:
                if r['new']:
                    row = by_key[r['topic']]
                    self.assertEqual(row[2:4], r['edition']['diagnostic_questions'])
                    self.assertEqual(row[5], r['section'])
                    self.assertTrue(set(row[2:4]) <= ids)
            self.assertEqual(len(by_key), 9559)
            self.assertEqual(len(entries('teacher/年级与学段.csv')), 9559)


if __name__ == '__main__':
    unittest.main()
