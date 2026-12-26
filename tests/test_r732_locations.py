"""Compare the shipped location workbook to its independent course and source records."""
from collections import Counter, defaultdict
from hashlib import sha256
import csv
import io
import json
import subprocess
import sys
import unicodedata
import unittest
from urllib.parse import urlsplit
from zipfile import ZipFile

from archive_placements import outcomes_before_r743
from export_grade_practice import curriculum_entries, standard_rows
from grade_nine_routes import CONTENT, read

HERE = CONTENT.parent / 'handoff/R732'
REGISTER = '58ea5ddadc4d873656eedbd4b28cbe41c3e3e579703c60206bfd318ff602a53b'


def embedded(z):
    raw = z.read('index.html').split(b'<script id="data" type="application/json">')[1]
    return json.loads(raw.split(b'</script>')[0])


def normalize(s):
    return ''.join(c for c in unicodedata.normalize('NFKC', s).lower() if c.isalnum())


class LocationWorkbook(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(HERE/'Knowhow-R732-handoff.zip') as z:
            data = embedded(z)
            cls.groups = {r['id']: r for r in data['rows']}
            cls.questions = data['questions']
            cls.answers = data['solutions']
            with io.TextIOWrapper(z.open('teacher/关联.csv'), encoding='utf-8-sig', newline='') as f:
                cls.routes = list(csv.reader(f))[1:]
        cls.sources = read(HERE/'sources.json')
        cls.tasks = {}
        for name in ('math17', 'math89', 'english', 'six'):
            batch = read(HERE/(name+'.json'))
            if cls.tasks.keys() & batch.keys():
                raise AssertionError(name)
            cls.tasks.update(batch)
        targets = {r['topic'] for r in cls.groups.values()}
        needed = targets | {k for r in cls.routes for k in (r[4], r[6]) if k}
        ids = {a['bankId'] for a in cls.answers.values() if 'bankId' in a}
        ids.update(q for r in cls.routes for q in r[9:11])
        cls.topics, cls.bank, cls.edges, cls.prompts = {}, {}, defaultdict(set), set()
        for path in [CONTENT/'curriculum.json', *sorted((CONTENT/'subjects').glob('*.json'))]:
            data = read(path)
            for t in data['topics']:
                if t['id'] in needed:
                    cls.topics[t['id']] = t
            for edge in data['links']:
                a, b = edge['prerequisite'], edge['unlocks']
                if a in needed and b in needed:
                    cls.edges[frozenset((a, b))].add(edge['reason'])
            for q in data['questions']:
                if q['id'] in ids:
                    cls.bank[q['id']] = q
                if q['topic'] in targets:
                    cls.prompts.add(normalize(q['prompt']))
        cls.entries = outcomes_before_r743(curriculum_entries())
        selected = {k: q for k, q in cls.bank.items() if q['topic'] in targets}
        cls.registered = standard_rows(selected, {k: [cls.topics[k]['subject']] for k in targets})

    def test_download_offline(self):
        subprocess.run([sys.executable, '-I', '-B', str(HERE/'verify.py')], check=True, capture_output=True)

    def test_authored_pairs_are_distinct_and_teacher_marked(self):
        with ZipFile(HERE.parent/'R731/Knowhow-R731-handoff.zip') as z:
            existing = embedded(z)
        self.prompts.update(normalize(q['prompt']) for q in existing['questions'].values())
        prompts = set(self.prompts)
        for k, r in self.groups.items():
            self.assertEqual(r['classroom'], ['N'+k+'A', 'N'+k+'B'])
            for field, n in zip(('basic', 'transfer'), r['classroom']):
                a, q = self.answers[n], self.questions[n]
                self.assertNotIn('bankId', a)
                self.assertEqual(self.tasks[k][field], [q['prompt'], a['answer'], a['feedback']])
                self.assertEqual(self.tasks[k]['focus'], r['focus'])
                self.assertTrue(all(x.strip() for x in (q['prompt'], a['answer'], a['feedback'], r['focus'])))
                key = normalize(q['prompt'])
                self.assertNotIn(key, prompts, n)
                prompts.add(key)
        self.assertEqual(len(prompts) - len(self.prompts), 392)

    def test_live_curriculum_and_paired_bank_questions(self):
        sections, pages, questions = set(), defaultdict(set), set()
        for k, r in self.groups.items():
            section = r['section']
            sections.add((r['subject'], section))
            pages[r['subject']].add(r['standardUrl'])
            self.assertEqual(tuple(self.entries[r['subject'], section]),
                             (r['outcome'], r['number'], r['standardUrl']), k)
            self.assertEqual({self.questions[q]['mode'] for q in r['bank']}, {'基础', '迁移'})
            for q in r['bank']:
                name = self.answers[q]['bankId']
                self.assertEqual(self.bank[name]['topic'], r['topic'], k)
                self.assertEqual(bool(self.bank[name].get('transfer')), self.questions[q]['mode'] == '迁移', k)
                self.assertIn(section, {s for _, s in self.registered[name]}, k)
                questions.add(name)
        self.assertEqual(Counter(len(r['bank']) for r in self.groups.values()), {2: 196})
        self.assertEqual({k: len(v) for k, v in pages.items()}, {'数学': 30, '英语': 21})
        self.assertEqual((len(sections), len(questions)), (123, 368))

    def test_direct_and_two_step_related_tasks(self):
        self.assertEqual(len(self.routes), 392)
        self.assertEqual(sum(bool(row[6]) for row in self.routes), 13)
        for code, label, subject, level, peer, title, via, a, b, basic, transfer in self.routes:
            r = self.groups[code]
            self.assertEqual((subject, int(level), title), tuple(self.topics[peer][k] for k in ('subject', 'grade', 'title')))
            self.assertLessEqual(int(level), r['grade'])
            self.assertEqual(label == '同科', r['subject'] == subject)
            self.assertIn(a, self.edges[frozenset((r['topic'], via or peer))])
            if via:
                self.assertEqual(self.topics[via]['subject'], r['subject'])
                self.assertLessEqual(self.topics[via]['grade'], r['grade'])
                self.assertIn(b, self.edges[frozenset((via, peer))])
            for index, item in enumerate((basic, transfer)):
                q = self.bank[item]
                self.assertEqual((q['topic'], bool(q.get('transfer'))), (peer, bool(index)))
                self.assertFalse(q.get('preview') or q.get('textbook_only'))

    def test_position_changes_preserve_the_original_token(self):
        state = read(HERE/'state.json')
        self.assertEqual(set(self.groups), set(self.tasks))
        self.assertEqual(len({r['topic'] for r in self.groups.values()}), 169)
        self.assertEqual(Counter(r['subject'] for r in self.groups.values()), {'数学': 110, '英语': 86})
        self.assertEqual(len({r['alias'] for r in self.groups.values() if r['alias']}), 64)
        self.assertEqual(sum(bool(r['printed']) for r in self.groups.values()), 85)
        self.assertEqual(len(state['additional_printed']), 19)
        for code, page in state['additional_printed'].items():
            r = self.groups[code]
            self.assertEqual(r['printed'], page)
            self.assertIn('印刷第 '+page+' 页', r['place'])
        for code, field, page, printed in [('M1-0056', 'pdf', '37', '32'), ('M4-0390', 'image', '118', '113'),
                                            ('M4-0404', 'image', '120', '115'), ('M9-0327', 'image', '8', ''),
                                            ('E3-3690', 'pdf', '7', ''), ('M2-0086', 'pdf', '62', '')]:
            item = self.groups[code]
            self.assertEqual((item[field], item['printed']), (page, printed))
            self.assertEqual(item['location'], item['token'][7])
        self.assertIn('第 50 页', self.groups['M6-0196']['advice'])
        self.assertEqual(self.groups['M6-0196']['printed'], '59')

    def test_source_register_and_neighbors(self):
        self.assertEqual(sha256((HERE/'sources.json').read_bytes()).hexdigest(), REGISTER)
        self.assertEqual(len(self.sources), 265)
        self.assertEqual(len({x['sha256'] for x in self.sources.values()}), 263)
        neighbors = 0
        for url, info in self.sources.items():
            ref = urlsplit(url)
            self.assertEqual((ref.scheme, ref.fragment), ('https', ''))
            if 'image' in info:
                self.assertTrue(ref.path.endswith(f"/transcode/image/{info['image']}.jpg"))
            for n, pos in info.get('pages', {'0': info}).items():
                for key, inc in [('next', 1), ('previous', -1)]:
                    if key not in pos:
                        continue
                    neighbors += 1
                    self.assertNotIn('printed', pos)
                    if n == '0':
                        other = self.sources[pos[key]]
                        self.assertEqual(urlsplit(pos[key]).path.rsplit('/', 1)[0], ref.path.rsplit('/', 1)[0])
                        self.assertEqual(other['image'], info['image'] + inc)
                    else:
                        self.assertEqual(pos[key], url+'#page='+str(int(n)+inc))
                        other = info['pages'][str(int(n)+inc)]
                    if 'ordinal' in pos:
                        self.assertEqual(other['printed'], pos['ordinal']+inc)
        self.assertEqual(neighbors, 95)

    def test_web_and_print_are_separate(self):
        first, second = (self.groups[k] for k in ('M6-0777', 'M6-0778'))
        self.assertEqual(first['bank'], second['bank'])
        self.assertNotEqual(first['token'], second['token'])
        for r in (first, second):
            self.assertEqual((r['token'][0], r['printed'], r['pdf'], r['image']), ('section', '', '', ''))
            self.assertEqual(sum('#content:~:text=' in link for _, _, link in r['evidence']), 2)
            prints = [name for role, name, _ in r['evidence'] if role == '北京版六下对读']
            self.assertEqual(len(prints), 2)
            self.assertIn('第 25 页', prints[0])
            self.assertIn('第 26 页', prints[1])
        self.assertIn('不能据此断定真假或件数', self.groups['E6-7088']['advice'])

    def test_grade_guidance(self):
        age = read(HERE/'age.json')
        self.assertEqual(len(age), 14)
        self.assertEqual(sum(r['grade'] > r['main'] for r in self.groups.values()), 15)
        for code, r in self.groups.items():
            self.assertEqual(r['grade'], int(code[1]))
            self.assertEqual(code in age, r['grade'] < r['main'])
            if code in age:
                self.assertIn(age[code], r['advice'])
            self.assertEqual(self.topics[r['topic']]['grade'], r['main'])


if __name__ == '__main__':
    unittest.main()
