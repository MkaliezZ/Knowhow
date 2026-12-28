"""R804. Cross-check the source records, module index and exported reader without a server."""
import csv
import hashlib
import io
import json
from collections import Counter, defaultdict
from pathlib import Path
import runpy
import unittest
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R804'
OLD = 'moe-senior-general-technology-2020'
COMMENTARY = 'senior-technology-engineering-2025-commentary'
CURRENT = 'moe-senior-technology-engineering-2025'


def content(name):
    return json.loads((ROOT / 'content' / (name + '.json')).read_bytes())


class EngineeringPages(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.bank = content('subjects/technology-engineering')
        cls.rules = content('standards/technology-engineering')
        cls.topics = {t['id']: t for t in cls.bank['topics']}
        cls.questions = {q['id']: q for q in cls.bank['questions']}
        build = runpy.run_path(str(HERE / 'build.py'))
        cls.catalog, cls.answers = build['index']()
        cls.tables = build['tables'](cls.catalog)

    def test_old_alignment_and_ten_commentary_topics(self):
        old, current = self.rules[OLD], self.rules[CURRENT]
        # Check the actual older clauses and question lists, not just their count.
        encoded = json.dumps(old, sort_keys=True, separators=(',', ':'), ensure_ascii=False).encode()
        self.assertEqual(hashlib.sha256(encoded).hexdigest(),
                         '47d6dec93997c852a3c2a864d19fece6902fe025bb2542f1c7efd57ec1ea40d0')
        for rule in old:
            self.assertEqual(rule['reference'], self.bank['sources'][OLD]['url'] +
                             '#page=' + str(rule['printed_pages'][0] + 8))
        old_topics = {key for r in old for key in r['topics']}
        old_ids = {key for r in old for key in r['questions']}
        self.assertEqual((len(old), len(old_topics), len(old_ids)), (50, 51, 145))
        self.assertEqual(old_topics, {k for k, t in self.topics.items() if t['source'] == OLD})
        added = {k for k, t in self.topics.items() if t['source'] == COMMENTARY}
        self.assertEqual((len(added), added), (10, self.topics.keys() - old_topics))
        self.assertEqual({q['topic'] for q in self.questions.values() if q['id'] in old_ids}, old_topics)
        self.assertEqual(Counter(self.questions[q]['topic'] in added for q in self.questions.keys() - old_ids),
                         {True: 26, False: 2})
        by_topic = defaultdict(set)
        for r in current:
            self.assertEqual(set(r['evidence_sources']), {self.topics[t]['source'] for t in r['topics']})
            for q in r['questions']:
                by_topic[self.questions[q]['topic']].add(q)
        for key in added:
            self.assertEqual(by_topic[key], {q for q, row in self.questions.items() if row['topic'] == key})

    def test_requirements_and_page_ranges(self):
        source = content('textbooks/engineering-standard')
        self.assertEqual(self.bank['sources'][CURRENT], dict(label=source['title'], url=source['url']))
        self.assertEqual(self.catalog['title'], source['title'])
        self.assertEqual((source['offset'], source['leaves']), (3, 105))
        labels = []
        for module in source['modules']:
            name = module['category'] + ' · ' + module['title']
            for i, requirement in enumerate(module['requirements'], 1):
                self.assertEqual(i, requirement['number'])
                labels.append((name, f'内容要求（{i}）', requirement['pages']))
            labels.append((name, '学业要求', module['academic']))
        self.assertEqual((len(source['modules']), len(labels)), (16, 141))
        rows = self.catalog['standards']
        self.assertEqual([(r['module'], r['title'], r['printed']) for r in rows], labels)
        self.assertEqual([(r['id'], r['printed'][0]) for r in rows if len(r['printed']) > 1],
                         [('S002', 11), ('S020', 16), ('S021', 18), ('S048', 27), ('S053', 30),
                          ('S055', 31), ('S065', 35), ('S099', 47), ('S105', 50), ('S114', 54),
                          ('S118', 55), ('S141', 62)])
        rules = {r['section']: r for r in self.rules[CURRENT]}
        self.assertEqual(len(rules), len(self.rules[CURRENT]))
        self.assertEqual([i for i, r in enumerate(rows, 1) if r['groups']], [*range(1, 50), 103, 105])
        all_ids = []
        for i, r in enumerate(rows, 1):
            self.assertEqual(r['id'], f'S{i:03}')
            pdf = [p + 3 for p in r['printed']]
            self.assertEqual(r['pdf'], pdf)
            self.assertEqual(r['refs'], [source['url'] + f'#page={p}' for p in pdf])
            rule = rules.pop(r['module'] + ' · ' + r['title'], None)
            if rule is None:
                self.assertEqual((r['groups'], r['outcome']), ({}, ''))
                self.assertTrue(r['reading'].strip())
                continue
            self.assertEqual((rule['printed_pages'], rule['pdf_pages'], rule['reference'], rule['outcome']),
                             (r['printed'], pdf, r['refs'][0], r['outcome']))
            self.assertTrue(r['outcome'].strip())
            self.assertEqual(list(r['groups']), rule['topics'])
            ids = [q for group in r['groups'].values() for q in group]
            self.assertEqual(len(set(ids)), len(ids))
            self.assertCountEqual(ids, rule['questions'])
            for topic, group in r['groups'].items():
                self.assertEqual({self.questions[q]['topic'] for q in group}, {topic})
            all_ids.extend(ids)
        self.assertFalse(rules)
        self.assertEqual(len(all_ids), 279)
        self.assertEqual(set(all_ids), self.questions.keys())

    def test_editions_and_question_membership(self):
        pages = content('textbooks/engineering-pages')
        evidence = json.loads((HERE / 'books.json').read_bytes())
        for p in evidence['pages']:
            self.assertEqual(pages[p['reference']], {k: p[k] for k in
                             ('printed', 'pdf', 'url', 'note', 'continuation') if k in p})
        entries = self.catalog['entries']
        self.assertEqual([e['id'] for e in entries], [f'B{i:03}' for i in range(1, 150)])
        self.assertEqual({e['original'] for e in entries}, pages.keys())
        self.assertEqual((len(pages), len({p['url'] for p in pages.values()})), (85, 80))
        self.assertEqual({(e['topic'], e['index']) for e in entries},
                         {(tid, i) for tid, t in self.topics.items() for i in range(len(t['editions']))})
        self.assertEqual(Counter((e['grade'], self.topics[e['topic']]['grade']) for e in entries),
                         {(10, 10): 47, (11, 11): 98, (11, 10): 3, (11, 12): 1})
        pairs = []
        for e in entries:
            tid = e['topic']
            registered = self.topics[tid]['editions'][e['index']]
            for key in ('volume', 'grade', 'unit', 'chapter', 'location'):
                self.assertEqual(e[key], registered[key])
            self.assertEqual(e['original'], registered['reference'])
            self.assertEqual(e['page'], pages[e['original']])
            ids = e['questions']
            self.assertEqual(ids, registered.get('diagnostic_questions', []))
            # A clause can cite only one member of this pair.
            self.assertEqual(e['standards'], [r['id'] for r in self.catalog['standards']
                             if set(ids).intersection(r['groups'].get(tid, []))])
            if ids:
                self.assertTrue(e['standards'])
                self.assertEqual([(self.questions[q]['topic'], self.questions[q]['transfer']) for q in ids],
                                 [(tid, False), (tid, True)])
                pairs.append(tuple(ids))
        self.assertEqual((len(pairs), len(set(pairs)), len(set().union(*pairs))), (116, 69, 138))
        spans = [e for e in entries if 'continuation' in e['page']]
        self.assertEqual(len(spans), 1)
        span = spans[0]['page']
        self.assertEqual((span['printed'], span['pdf']), (92, 99))
        self.assertEqual(span['continuation'], dict(printed=93, pdf=100,
                         url=span['url'].split('#')[0] + '#page=100'))
        for page, title in [(65, '控制器通信接口'), (82, '机器人控制策略实例')]:
            fixed = [e for e in entries if '机器人设计与制作' in e['volume'] and e['page']['printed'] == page]
            self.assertEqual([(e['index'], e['chapter'].split(' ·')[0]) for e in fixed], [(1, title), (2, title)])

    def test_direct_links_keep_direction(self):
        topics = dict(self.topics)
        links = list(self.bank['links'])
        for name in ['curriculum', 'subjects/physics', 'subjects/science', 'subjects/chemistry',
                     'subjects/geography', 'subjects/information-technology', 'subjects/information-technology-senior']:
            source = content(name)
            topics.update((t['id'], t) for t in source['topics']
                          if t['subject'] in {'技术与工程', '物理', '化学', '科学', '信息科技', '地理'})
            links.extend(source['links'])
        expected = [(r['prerequisite'], r['unlocks'], r['reason']) for r in links
                    if {r['prerequisite'], r['unlocks']} <= topics.keys()
                    and {r['prerequisite'], r['unlocks']} & self.topics.keys()]
        actual = [(r['before'], r['after'], r['reason']) for r in self.catalog['links']]
        self.assertCountEqual(actual, expected)
        self.assertEqual(len({(a, b) for a, b, _ in actual}), 143)
        self.assertEqual(sum(a in self.topics and b in self.topics for a, b, _ in actual), 74)
        names = self.topics.keys() | {k for a, b, _ in expected for k in (a, b)}
        self.assertEqual(self.catalog['topics'], {key: {f: topics[key][f] for f in ('title', 'subject', 'grade')}
                                                 for key in names})

    def test_student_tasks_and_teacher_keys(self):
        tasks = self.catalog['tasks']
        self.assertEqual(tasks.keys(), self.questions.keys())
        self.assertEqual(self.answers.keys(), tasks.keys())
        self.assertEqual(Counter(t['type'] for t in tasks.values()), {'choice': 171, 'number': 2})
        self.assertEqual(sum('figure' in t for t in tasks.values()), 3)
        for q, original in self.questions.items():
            self.assertEqual(tasks[q], {k: original[k] for k in
                             ('prompt', 'type', 'options', 'transfer', 'unit', 'figure', 'hint') if k in original})
            self.assertEqual(self.answers[q], {k: original[k] for k in
                             ('correct', 'feedback', 'value', 'tolerance') if k in original})

    def test_offline_reader(self):
        with ZipFile(HERE / 'Knowhow-R804-handoff.zip') as z:
            self.assertCountEqual(z.namelist(), ['index.html', 'teacher.html', 'reader.js', 'reader.css',
                                  'data.js', 'keys.js', 'standards.csv', 'editions.csv'])
            for filename, var, obj in [('data.js', 'catalog', self.catalog), ('keys.js', 'solutions', self.answers)]:
                text = z.read(filename).decode()
                prefix = f'const {var}='
                self.assertTrue(text.startswith(prefix) and text.endswith(';\n'))
                self.assertEqual(json.loads(text[len(prefix):-2]), obj)
            self.assertNotIn(b'keys.js', z.read('index.html'))
            self.assertIn(b'keys.js', z.read('teacher.html'))
            for file, data in self.tables.items():
                self.assertEqual(z.read(file), data)
                self.assertEqual(data, (HERE / file).read_bytes())
                rows = list(csv.DictReader(io.StringIO(data.decode('utf-8-sig'))))
                records = self.catalog['standards' if file == 'standards.csv' else 'entries']
                self.assertEqual(len(rows), len(records))
                for r, item in zip(rows, records):
                    self.assertEqual(r['索引'], item['id'])
                    if file == 'standards.csv':
                        self.assertEqual(r['原页'].split() + r['续页'].split(), item['refs'])
                        self.assertEqual(r['仅查阅项的主题'], item['reading'])
                        self.assertEqual(bool(item['reading']), not item['groups'])
                        self.assertEqual(r['题号'].split(), [q for group in item['groups'].values() for q in group])
                    else:
                        self.assertEqual(r['配题题号'].split(), item['questions'])
                        self.assertEqual(r['整册入口'], item['page']['url'])
                        self.assertEqual(r['续页'], item['page'].get('continuation', {}).get('url', ''))
                        self.assertEqual(r['课标索引'].split(), item['standards'])


if __name__ == '__main__':
    unittest.main()
