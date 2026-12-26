"""Compare the shipped unit workbook to its independent course and source records."""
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

from archive_placements import before_r742, outcomes_before_r743
from export_grade_practice import curriculum_entries, standard_rows
from grade_nine_routes import CONTENT, read

HERE = CONTENT.parent / 'handoff/R731'
REGISTER = '87af8cb58056265ccdc9374ae64945e7b424a581ab3f294e3ed230e296634614'


def embedded(z):
    raw = z.read('index.html').split(b'<script id="data" type="application/json">')[1]
    return json.loads(raw.split(b'</script>')[0])


def normalize(s):
    return ''.join(c for c in unicodedata.normalize('NFKC', s).lower() if c.isalnum())


class UnitWorkbook(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(HERE/'Knowhow-R731-handoff.zip') as z:
            data = embedded(z)
            cls.groups = {r['id']: r for r in data['rows']}
            cls.questions = data['questions']
            cls.answers = data['solutions']
            with io.TextIOWrapper(z.open('teacher/关联.csv'), encoding='utf-8-sig', newline='') as f:
                cls.routes = list(csv.reader(f))[1:]
        cls.new = {k: v for k, v in cls.groups.items() if v['grade'] < 9}
        cls.sources = read(HERE/'sources.json')
        cls.tasks = {}
        for name in ('primary', 'math456', 'math1278', 'english78'):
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

    def test_all_grades_without_mutating_previous_pairs(self):
        with ZipFile(HERE.parent/'R730/Knowhow-R730-handoff.zip') as z:
            prior = embedded(z)
        self.assertEqual(len(self.groups), 741)
        self.assertEqual(set(self.new), set(self.tasks))
        self.assertEqual(Counter(r['grade'] for r in self.new.values()),
                         {1: 48, 2: 38, 3: 89, 4: 98, 5: 82, 6: 57, 7: 63, 8: 72})
        for old in prior['rows']:
            now = self.groups[old['id']]
            for key in ('topic', 'token', 'bank', 'supplement', 'pick', 'origin', 'original', 'paths'):
                self.assertEqual(now[key], old[key], (old['id'], key))
            if old['grade'] == 9:
                self.assertEqual(now, old)
        for key, q in prior['questions'].items():
            self.assertEqual(self.questions[key], q)
            self.assertEqual(self.answers[key], prior['solutions'][key])

    def test_authored_pairs_are_distinct_and_teacher_marked(self):
        prompts = set(self.prompts)
        for k, r in self.groups.items():
            self.assertEqual(r['classroom'], ['N'+k+'A', 'N'+k+'B'])
            for field, n in zip(('basic', 'transfer'), r['classroom']):
                a, q = self.answers[n], self.questions[n]
                self.assertNotIn('bankId', a)
                if k in self.new:
                    self.assertEqual(self.tasks[k][field], [q['prompt'], a['answer'], a['feedback']])
                    self.assertEqual(self.tasks[k]['focus'], r['focus'])
                self.assertTrue(all(x.strip() for x in (q['prompt'], a['answer'], a['feedback'], r['focus'])))
                key = normalize(q['prompt'])
                self.assertNotIn(key, prompts, n)
                prompts.add(key)
        self.assertEqual(len(prompts) - len(self.prompts), 1482)

    def test_grade_ranges_and_source_records(self):
        age = read(HERE/'age.json')
        self.assertEqual(len(age), 41)
        self.assertEqual({k for k, r in self.new.items() if r['grade'] < r['main']}, set(age))
        self.assertEqual(sum(r['grade'] > r['main'] for r in self.new.values()), 71)
        for code, r in self.new.items():
            t = self.topics[r['topic']]
            self.assertEqual((t['subject'], t['grade'], t['title']), (r['subject'], r['main'], r['title']))
            if code in age:
                self.assertIn(age[code], r['advice'])
            places = [[], []]
            for e in before_r742(t['id'], t['editions']):
                g = e.get('grade', t['grade'])
                lo, hi = e.get('grade_range', (g, g))
                if not lo <= r['grade'] <= hi:
                    continue
                if [e.get(k) for k in ('name', 'volume', 'unit')] != [r['edition'], r['volume'], r['unit']]:
                    continue
                if (e.get('location'), e.get('reference')) == (r['origin'], r['original']):
                    places[0].append(e)
                if all(e.get(k) == r[k] for k in ('chapter', 'location', 'reference')):
                    if sorted(e.get('diagnostic_questions', [])) == r['token'][-1]:
                        places[1].append(e)
            self.assertTrue(all(places), code)

    def test_live_curriculum_and_paired_bank_questions(self):
        sections, pages, questions = set(), defaultdict(set), set()
        for k, r in self.new.items():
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
        self.assertEqual(Counter(len(r['bank']) for r in self.new.values()), {2: 539, 3: 1, 4: 7})
        self.assertEqual({k: len(v) for k, v in pages.items()}, {'数学': 31, '英语': 27})
        self.assertEqual((len(sections), len(questions)), (226, 1040))

    def test_direct_and_two_step_related_tasks(self):
        self.assertEqual(len(self.routes), 1482)
        self.assertEqual(sum(bool(row[6]) for row in self.routes), 209)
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

    def test_verified_register_matches_source_types(self):
        self.assertEqual(sha256((HERE/'sources.json').read_bytes()).hexdigest(), REGISTER)
        self.assertEqual(len({s['sha256'] for s in self.sources.values()}), 602)
        kinds = Counter(v['kind'] for v in self.sources.values())
        self.assertEqual((len(self.sources), kinds['国家平台书影'], kinds['人教社配套目录']), (608, 591, 11))
        for url, s in self.sources.items():
            parts = urlsplit(url)
            self.assertEqual((parts.scheme, parts.fragment), ('https', ''))
            if 'image' in s:
                self.assertTrue(parts.path.endswith(f"/transcode/image/{s['image']}.jpg"))
                self.assertNotEqual('printed' in s, 'ordinal' in s)
            if 'pages' in s:
                offset = 3 if '课标' in s['kind'] else 6 if '英语' in s['kind'] else 5
                for n, page in s['pages'].items():
                    self.assertEqual(int(n) - page, offset, url)

    def test_openers_and_two_page_readings(self):
        def ref(url):
            return self.sources[url.split('#')[0]]

        for k, r in self.new.items():
            records = {name: (text, url) for name, text, url in r['evidence']}
            original = ref(r['original'])
            self.assertEqual(records['原入口'][1], original.get('url', r['original']))
            self.assertEqual(records['实际选题'][1], r['reference'])
            self.assertEqual(records['课标'][1], r['standardUrl'])
            if 'ordinal' in original:
                self.assertIn(k, {'M1558', 'M0360', 'M0436', 'M1523', 'M1531'})
                self.assertIn('无页脚', records['原入口'][0])
                front = ref(records['首页后页'][1])
                self.assertEqual(front['image'], original['image']+1)
                self.assertEqual(front['printed'], original['ordinal']+1)
            actual = ref(r['reference'])
            if 'image' in actual:
                self.assertEqual(str(actual['printed']), r['printed'].split('–')[0], k)
        for k, first in (('P0057', 48), ('J0110', 93)):
            r = self.new[k]
            self.assertEqual(r['printed'], f'{first}–{first+1}')
            self.assertEqual(ref(r['evidence'][-1][-1])['printed'], first+1)
        self.assertIn('九上', self.new['J0124']['advice'])
        self.assertIn('附录', self.new['J0064']['kind'])
        self.assertTrue(self.new['J0064']['evidence'][-1][-1].endswith('#page=133'))
