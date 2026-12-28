"""Compare the R809 archives to the source books and question bank, without the builder."""
from collections import Counter, defaultdict
import csv
import json
from pathlib import Path
import re
import unittest
from zipfile import ZipFile


ROOT = Path(__file__).resolve().parents[1]
CONTENT = ROOT / 'content'
PACK = ROOT / 'handoff/R809'
OLD = ROOT / 'handoff/R789'
SUBJECTS = ('geography', 'science')


def read(path):
    return json.loads(path.read_bytes())


def rows(path):
    with path.open(encoding='utf-8-sig', newline='') as stream:
        return list(csv.DictReader(stream))


def assignment(archive, file, name):
    script = archive.read(file).decode('utf-8')
    prefix = f'const {name}='
    if not script.startswith(prefix) or not script.rstrip().endswith(';'):
        raise ValueError(file)
    return json.loads(script[len(prefix):].rstrip()[:-1])


class R809Sources(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.student = ZipFile(PACK / 'Knowhow-R809-student.zip')
        cls.addClassCleanup(cls.student.close)
        cls.full = ZipFile(PACK / 'Knowhow-R809-handoff.zip')
        cls.addClassCleanup(cls.full.close)
        data = assignment(cls.student, 'data.js', 'catalog')
        cls.items, cls.tasks = data['items'], data['tasks']
        cls.answers = assignment(cls.full, 'keys.js', 'answers')
        sources = [read(CONTENT / 'subjects' / (name + '.json')) for name in SUBJECTS]
        cls.topics = {t['id']: t for src in sources for t in src['topics']}
        cls.questions = {q['id']: q for src in sources for q in src['questions'] if not q.get('preview')}

    def test_separate_archives(self):
        public = ['index.html', 'reader.css', 'reader.js', 'data.js']
        tables = ['scans.csv', 'pages.csv', 'standards.csv']
        self.assertCountEqual(self.student.namelist(), public)
        self.assertCountEqual(self.full.namelist(), public + tables + ['teacher.html', 'keys.js'])
        for file in public:
            self.assertEqual(self.full.read(file), self.student.read(file), file)
        for file in tables + ['reader.css', 'reader.js']:
            self.assertEqual(self.full.read(file), (PACK / file).read_bytes(), file)
        template = (PACK / 'reader.html').read_text(encoding='utf-8')
        for file, role, key in [('index.html', '学生', ''), ('teacher.html', '教师', '<script src="keys.js"></script>')]:
            self.assertEqual(self.full.read(file).decode(), template.replace('@@view@@', role).replace('<!--keys-->', key))
        self.assertNotIn(b'keys.js', self.student.read('index.html'))
        self.assertEqual(set(assignment(self.student, 'data.js', 'catalog')), {'items', 'tasks'})

    def test_readings_and_page_order(self):
        entries = read(CONTENT / 'textbooks/geography-electives.json')
        old = {(r['知识点编号'], int(r['登记索引'])): r for r in rows(OLD / 'readings.csv') if r['原书影']}
        changes = {(r['topic'], r['index']): r for r in read(OLD / 'changes.json')}
        self.assertEqual((len(old), len(changes), len(entries)), (336, 331, 191))
        self.assertCountEqual([(x['topic'], x['index']) for x in self.items], old.keys())
        self.assertCountEqual([(tid, int(n)) for tid, group in entries.items() for n in group], old.keys())
        self.assertEqual(Counter((x['subject'], len(x['questions'])) for x in self.items),
                         {('地理', 2): 204, ('地理', 0): 131, ('科学', 2): 1})
        expected_rows = []
        for n, item in enumerate(self.items, 1):
            tid, j = item['topic'], item['index']
            key = tid, j
            topic, source, row = self.topics[tid], old[key], entries[tid][str(j)]
            entry = topic['editions'][j]
            self.assertEqual(row['previous'], entry, key)
            self.assertEqual((row['book'], row['subject']), (int(source['选修册']), topic['subject']))
            if key in changes:
                self.assertEqual(changes[key]['current'], entry, key)
            self.assertEqual(entry['grade'], 12)
            public = {k: entry[k] for k in ('name','volume','unit','chapter','location','reference','reader')}
            public.update(id=f'E{n:03}', topic=tid, index=j, subject=topic['subject'], topic_grade=topic['grade'],
                          title=topic['title'], code=source['题组'], questions=entry.get('diagnostic_questions', []),
                          book=int(source['选修册']), catalog=row['catalog'], pages=row['pages'])
            self.assertEqual(item, public, key)
            self.assertEqual(item['pages'][0]['url'], source['原书影'])
            previous = changes[key]['previous'] if key in changes else entry
            if source['题组'] == 'V205':
                images = [59]
            else:
                label = re.search(r'电子书影第([0-9、]+)页', previous['location'])
                self.assertIsNotNone(label, key)
                images = list(map(int, label[1].split('、')))
            self.assertEqual([p['image'] for p in item['pages']], images, key)
            for page in item['pages']:
                expected_rows.append((item['id'], item['code'], tid, str(j), str(item['book']),
                                      str(page['image']), page['url'], item['reference'], item['reader'],
                                      item['catalog'], ' '.join(item['questions']), item['subject'], item['name'],
                                      item['volume'], item['chapter'], item['location'], str(item['topic_grade']),
                                      item['title']))
        self.assertEqual(len(expected_rows), 460)
        columns = ('编号','原题组','知识点编号','登记下标','选修册号','书影编号','书影直达','原登记','章节入口',
                   '学校附件页','题号','学科','教材','册次','章节','定位依据','知识点主年级','知识点')
        self.assertEqual([tuple(r[k] for k in columns) for r in rows(PACK / 'pages.csv')], expected_rows)

    def test_distinct_practice_targets(self):
        paired = [item for item in self.items if item['questions']]
        frequency = Counter(item['topic'] for item in paired)
        self.assertEqual(Counter(frequency.values()), {1: 178, 2: 12, 3: 1})
        self.assertEqual(set(frequency), {item['topic'] for item in self.items})
        self.assertEqual(Counter(self.topics[key]['subject'] for key in frequency),
                         {'地理': 190, '科学': 1})
        pairs = defaultdict(list)
        for item in paired:
            pairs[tuple(item['questions'])].append(item['id'])
        self.assertEqual(len(pairs), 204)
        self.assertEqual([ids for ids in pairs.values() if len(ids) > 1], [['E174', 'E282']])

    def test_folios_and_exceptions(self):
        books = {b['book']: b for b in read(OLD / 'originals.json')}
        folios = {p['url']: p for b in books.values() for p in b['folios']}
        self.assertEqual((len(books), len(folios)), (7, 258))
        exceptions = {(b['book'], p['image']): (p['printed'], p['contents_page'])
                      for b in books.values() for p in b['folios'] if p['pdf'] is None}
        self.assertEqual(exceptions, {(3,66):(None,66), (3,76):(None,76), (5,63):(63,None)})
        book_of = {p['url']: b['book'] for b in books.values() for p in b['folios']}
        refs = defaultdict(list)
        for item in self.items:
            book = books[item['book']]
            first = item['pages'][0]
            url = book['url'] + '#page=' + str(first['pdf']) if first['pdf'] else first['url']
            self.assertEqual((item['catalog'], item['reference']), (book['catalog'], url))
            for p in item['pages']:
                self.assertEqual(p, {k: folios[p['url']][k] for k in ('url','image','pdf','printed','contents_page')})
                self.assertEqual(book_of[p['url']], item['book'])
                refs[p['url']].append(item['id'])
        scans = rows(PACK / 'scans.csv')
        self.assertCountEqual([r['书影直达'] for r in scans], folios.keys())
        for r in scans:
            u = r['书影直达']
            book = books[book_of[u]]
            self.assertTrue(refs[u], u)
            self.assertEqual(r['相关登记'].split(), refs[u])
            self.assertEqual((r['册名'], r['学校附件页'], r['PDF 总页数']),
                             (book['title'], book['catalog'], str(book['leaves'])))
            self.assertEqual(r['原图 SHA-256'], folios[u]['sha256'])
            self.assertEqual(r['R789 整册 SHA-256'], books[int(r['选修册号'])]['sha256'])
        for r in scans + rows(PACK / 'pages.csv'):
            f = folios[r['书影直达']]
            self.assertEqual(int(r['选修册号']), book_of[r['书影直达']])
            self.assertEqual(int(r['书影编号']), f['image'])
            for name, key in [('实印页','printed'), ('PDF 文件页','pdf'), ('目录起页','contents_page')]:
                self.assertEqual(r[name], str(f[key] or ''), r['书影直达'])

    def test_question_keys_and_direct_standards(self):
        counts = Counter(k for r in self.items for k in r['questions'])
        self.assertEqual(Counter(counts.values()), {1:404, 2:3})
        self.assertEqual(set(counts), set(self.tasks))
        self.assertEqual(set(counts), set(self.answers))
        for item in self.items:
            for pos, key in enumerate(item['questions']):
                q = self.questions[key]
                self.assertEqual((q['topic'], bool(q.get('transfer'))), (item['topic'], pos == 1))
        rules = defaultdict(set)
        for subject in SUBJECTS:
            for code, clauses in read(CONTENT / 'standards' / (subject + '.json')).items():
                for line in clauses:
                    for key in line.get('questions', []):
                        if key in counts:
                            rules[key].add((code, line['section']))
        self.assertEqual((len(rules), sum(map(len, rules.values()))), (405,421))
        expected = []
        for key, task in self.tasks.items():
            q = self.questions[key]
            code_pairs = rules.get(key, set())
            self.assertCountEqual([tuple(pair) for pair in task['rules']], code_pairs, key)
            safe = {k: q[k] for k in ('prompt','hint','type','options','figure') if k in q}
            self.assertEqual(task, dict(safe, transfer=bool(q.get('transfer')), rules=task['rules']), key)
            self.assertEqual(self.answers[key], {k: q[k] for k in ('correct','feedback')}, key)
            for code, section in code_pairs or {('', '')}:
                expected.append((key, q['topic'], '迁移' if task['transfer'] else '基础',
                                 '题号直引' if code else '未见题号直引', code, section))
        self.assertEqual(sum('figure' in q for q in self.tasks.values()), 51)
        fields = ('题号','知识点编号','题型','对应层次','课标编号','条款')
        self.assertCountEqual([tuple(r[k] for k in fields) for r in rows(PACK / 'standards.csv')], expected)


if __name__ == '__main__':
    unittest.main()
