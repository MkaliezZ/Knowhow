"""Audit R743 textbook and standards evidence against the archived R742 grade worksheets."""
from collections import defaultdict
import csv
from hashlib import file_digest, sha256
import io
import json
import re
import unittest
from urllib.parse import urlsplit
from zipfile import ZipFile

from export_core_practice import listening_scripts
from grade_nine_routes import CONTENT, SOURCES, read


HERE = CONTENT.parent / 'handoff/R743'
PACK = HERE / 'Knowhow-R743-handoff.zip'
PREVIOUS = HERE.parent / 'R742/Knowhow-R742-grades-1-9.zip'
ORIGINALS = '055fd69a90af61ab6a38586c085c4701caea4ddb60fdeb86db683b2ccae29ac4'
# Sequence from the table of contents, then platform image number. Neither is a printed folio.
OPENINGS = {'M0603': (39, 46), 'M0740': (24, 33), 'M0746': (1, 10),
            'M0753': (145, 154), 'M0972': (123, 130)}
# Earlier lesson, grade, textbook page, standards page, and intended answers.
ADDITIONS = {
    'N0001': ('M0073', 3, 93, 22, '(9－2)×3', '小禾多2枚'),
    'N0002': ('M0186', 4, 119, 21, '用2辆四轮车换掉2辆两轮车', '8颗装4袋，5颗装8袋'),
    'N0003': ('M0434', 5, 54, 34, '3个', 'D到C′到B′到A'),
    'N0004': ('M0495', 7, 67, 69, '(－5,10)', '(－2,9)'),
    'N0005': ('M0709', 8, 141, 15, 'a＋b＝4，3a＋b＝8', '使用两组不同的解，得到a＝3，b＝1'),
    'N0006': ('E0009', 3, 12, 25, 'We’re from China.', 'I’m Lin. We’re from Shanghai.'),
    'N0007': ('E0029', 4, 32, 14, '玩具车', 'there，it'),
    'N0008': ('E0052', 5, 75, 32, '第17页', '第11页和第19页'),
    'N0009': ('E0083', 7, 12, 16, '在体育馆内必须穿运动鞋', '课后进音乐室练琴，食物留在外面'),
    'N0010': ('E0162', 8, 87, 16, 'Of course. I’m listening.', 'Would you like me to listen or help you think of ideas?'),
}
EXTENSIONS = {
    'M0186': '从两种物品的试排结果出发，保持总件数不变，比较每次替换产生的差额。',
    'E0029': '读懂简短的英语提醒，分清所指的物品和地点。',
}
LISTENING = {
    ('E0036', '迁移'): 'prompt', ('E0045', '基础'): 'feedback', ('E0045', '迁移'): 'feedback',
    ('E0072', '迁移'): 'feedback', ('E0076', '迁移'): 'prompt', ('E0079', '迁移'): 'options',
    ('E0124', '基础'): 'prompt', ('E0124', '迁移'): 'prompt', ('E0125', '迁移'): 'prompt',
}


def rows(archive, name):
    with archive.open(name) as raw:
        yield from csv.DictReader(io.TextIOWrapper(raw, encoding='utf-8-sig'))


class Evidence(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.books = read(HERE / 'sources.json')
        cls.standards = read(HERE / 'standards.json')
        cls.clauses = {(subject, r['section']): r for subject, (file, source) in SOURCES.items()
                       for r in read(f'standards/{file}.json')[source]}
        with ZipFile(PACK) as z:
            catalog = list(rows(z, 'teacher/教材与课标.csv'))
            cls.peers = {(r['组号'], r['路径']): r for r in rows(z, 'teacher/关联练习.csv') if r['组号'] in ADDITIONS}
        cls.catalog = {r['组号']: r for r in catalog}
        if len(catalog) != 1238 or len(cls.catalog) != 1238:
            raise AssertionError('Expected 1238 distinct catalog rows')
        wanted = {r['知识点编号'] for c, r in cls.catalog.items() if c not in ADDITIONS}
        cls.previous = {}
        with ZipFile(PREVIOUS) as z:
            for table in ('同页选练', '课标查阅'):
                old = [r for name in z.namelist() if name.endswith('/teacher/' + table + '.csv')
                       for r in rows(z, name) if r['知识点编号'] in wanted]
                cls.previous[table] = {r['知识点编号']: r for r in old}
                if len(old) != 1228 or cls.previous[table].keys() != wanted:
                    raise AssertionError(f'R742 {table}: missing or repeated source lesson')
        # Read the large subject files once for both the new lessons and listening edits.
        cls.records = read(HERE / 'topics.json')
        ids = {r['topic']['id'] for r in cls.records}
        cls.expected_audio = {cls.catalog[c][task + '题']: (c, task) for c, task in LISTENING}
        cls.topics, cls.questions, cls.links, cls.audio = [], [], [], []
        for file in ('math', 'english-primary', 'english-junior-grade7', 'english-junior-grade8'):
            shard = read(f'subjects/{file}.json')
            cls.topics.extend(t for t in shard['topics'] if t['id'] in ids)
            cls.questions.extend(q for q in shard['questions'] if q['topic'] in ids)
            cls.links.extend(e for e in shard['links'] if e['unlocks'] in ids or e['prerequisite'] in ids)
            cls.audio.extend(q for q in shard['questions'] if q['id'] in cls.expected_audio)
            del shard

    def test_originals_and_mirror_images(self):
        # The workbook test covers the package layout. Pin the actual source URLs
        # and file digests, keeping distinct page fragments of a PDF together.
        originals = {}
        by_hash = defaultdict(set)
        for url, entry in (self.books | self.standards).items():
            original = url.partition('#')[0]
            digest = entry['sha256']
            self.assertEqual(originals.setdefault(original, digest), digest, url)
            by_hash[digest].add(original)
        self.assertEqual((len(self.books), len(self.standards)), (1101, 60))
        self.assertEqual((len(originals), len(by_hash)), (831, 829))
        self.assertEqual(sha256(json.dumps(sorted(originals.items())).encode()).hexdigest(), ORIGINALS)
        duplicates = {frozenset(group) for group in by_hash.values() if len(group) > 1}
        for a, b in [('M0854', 'M0924'), ('E0006', 'E0021')]:
            left, right = (self.catalog[c]['教材原页'] for c in (a, b))
            duplicates.remove(frozenset((left, right)))
            self.assertNotEqual(urlsplit(left).netloc, urlsplit(right).netloc)
            self.assertEqual(urlsplit(left).path, urlsplit(right).path)
            for field in ('book', 'printed', 'image'):
                self.assertEqual(self.books[left][field], self.books[right][field])
        self.assertFalse(duplicates)
        for url, entry in read(HERE.parent / 'R742/standards.json').items():
            self.assertEqual(originals[url.partition('#')[0]], entry['sha256'])

    def test_nonstandard_locations(self):
        self.assertEqual(sum('image' in v for v in self.books.values()), 808)
        self.assertEqual(sum('pdf' in v for v in self.books.values()), 292)
        for code, (sequence, image) in OPENINGS.items():
            row = self.catalog[code]
            page = self.books[row['教材原页']]
            self.assertEqual((page['sequence'], page['image'], row['印刷页']), (sequence, image, ''))
            self.assertRegex(row['教学依据'], rf'国家平台第\s*{image}\s*图')
            if '推定' in row['教学依据']:
                self.assertIn(f'第一节（印刷第{sequence + 1}页）', row['教学依据'])
        for code in ('M0076', 'M0325'):
            row = self.catalog[code]
            self.assertEqual((row['印刷页'], row['PDF 文件页']), ('', '3'))
            self.assertIn('原件无印刷页码', row['教学依据'])
        spread = self.books[self.catalog['E0149']['教材原页']]
        self.assertEqual((spread['printed'], spread['end'], spread['image']), (26, 27, 27))
        scan = self.catalog['E0181']
        self.assertEqual((scan['印刷页'], scan['平台图号'], scan['PDF 文件页']), ('75', '', ''))
        self.assertTrue(urlsplit(scan['教材原页']).path.endswith('/page.jpg'))

    def test_r742_chapters_and_formal_registrations(self):
        with PREVIOUS.open('rb') as stream:
            self.assertEqual(file_digest(stream, 'sha256').hexdigest(),
                             read(HERE.parent / 'R742/state.json')['grades_sha256'])
        additions = {self.catalog[c]['课标条目']: text for c, text in EXTENSIONS.items()}
        for code, row in self.catalog.items():
            subject, key = row['学科'], row['知识点编号']
            section = row['课标条目']
            clause = self.clauses[subject, section]
            self.assertEqual(row['课标目标'], clause['outcome'], code)
            self.assertIn(key, clause['topics'])
            for kind in ('基础题', '迁移题'):
                self.assertIn(row[kind], clause['questions'])
            standard = self.standards[row['课标原页']]
            if 'printed_pages' in clause:
                first = clause['printed_pages'][0]
                self.assertEqual(clause['reference'], row['课标原页'], code)
            else:
                first = int(re.search(r'第 *(\d+)(?:–\d+)? *页', section)[1])
            self.assertEqual((standard['book'], standard['printed'], standard['pdf']),
                             (subject + '课标', first, first + 3), code)
            self.assertEqual(row['课标印刷页'], str(first))
            if code in ADDITIONS:
                continue
            page, earlier = (self.previous[t][key] for t in ('同页选练', '课标查阅'))
            for current, prior in [('知识点', '知识点'), ('主年级', '主年级'), ('教材版本', '版本'), ('册次', '册次'),
                                   ('栏目', '栏目'), ('教学依据', '位置'), ('教材原页', '原页'),
                                   ('基础题', '基础题'), ('迁移题', '迁移题')]:
                self.assertEqual(row[current], page[prior], (code, current))
            self.assertEqual(earlier['对应方式'], '教材两题同条登记')
            self.assertEqual((section, str(first), row['课标原页'], row['基础题'], row['迁移题']),
                             (earlier['课标或活动条目'], earlier['起始印刷页'], earlier['课标原文'],
                              earlier['登记基础题或课前题'], earlier['登记迁移题或课前题']), code)
            self.assertEqual(row['课标目标'], earlier['考查内容（项目概括）'] + additions.get(section, ''), code)

    def test_listening_edits(self):
        edits = read(HERE / 'listening.json')
        self.assertEqual(len(self.expected_audio), 9)
        self.assertEqual(edits.keys(), self.expected_audio.keys())
        self.assertCountEqual([q['id'] for q in self.audio], edits)
        self.assertEqual(len({q['audio'] for q in self.audio}), 9)
        scripts = listening_scripts(CONTENT)

        def selected(z, paths, field='题号'):
            matches = [r for path in paths for r in rows(z, path) if r[field] in edits]
            self.assertCountEqual([r[field] for r in matches], edits)
            return {r[field]: r for r in matches}

        def worksheets(archive):
            with ZipFile(archive) as z:
                def grade_csv(path):
                    return selected(z, [f'grade-{g}/英语/{path}.csv' for g in (4, 5, 7, 8)])
                return grade_csv('student/题目'), grade_csv('teacher/答案')

        def fields(sheet, key):
            return dict(prompt=sheet['题干'], options=[sheet[c] for c in 'ABCD' if sheet[c]],
                        hint=key['提示'], feedback=key['解析'])

        old, keys = worksheets(PREVIOUS)
        current, answers = worksheets(HERE / 'Knowhow-R743-grades-1-9.zip')
        with ZipFile(PACK) as z:
            self.assertEqual(z.read('teacher/听力题核对.json'), (HERE / 'listening.json').read_bytes())
            clips = selected(z, ['teacher/录音.csv'], '题库题号')
            for q in self.audio:
                qid, name = q['id'], q['audio']
                code, task = self.expected_audio[qid]
                field, edit = LISTENING[code, task], edits[qid]
                self.assertEqual((edit['code'], q['topic'], q['type'], q['transfer']),
                                 (code, self.catalog[code]['知识点编号'], 'choice', task == '迁移'))
                before = fields(old[qid], keys[qid])
                after = fields(current[qid], answers[qid])
                self.assertEqual(after, {k: q[k] for k in before}, qid)
                self.assertEqual({k for k in before if before[k] != after[k]}, {field}, qid)
                self.assertEqual(edit['before'], {field: before[field]})
                self.assertEqual(edit['after'], {field: after[field]})
                letter = 'ABCD'[q['correct']]
                for sheet, key in [(old[qid], keys[qid]), (current[qid], answers[qid])]:
                    self.assertEqual((sheet['任务'], key['正确选项'], key['参考答案']), (task, letter, sheet[letter]))
                    self.assertTrue(sheet['录音'].endswith('/content/audio/' + name))
                self.assertEqual(edit['source'], 'content/audio/AUDIO-SOURCES.md')
                self.assertEqual(edit['audio'], 'content/audio/' + name)
                digest = sha256((CONTENT / 'audio' / name).read_bytes()).hexdigest()
                self.assertEqual((edit['sha256'], edit['transcript']), (digest, scripts[name]))
                clip = clips[qid]
                path = f'student/audio/{digest[:16]}.wav'
                self.assertEqual((clip['录音'], clip['SHA-256'], clip['原文']), ('../' + path, digest, scripts[name]))
                self.assertEqual(sha256(z.read(path)).hexdigest(), digest)

    def test_new_lessons(self):
        records = self.records
        self.assertCountEqual([r['code'] for r in records], ADDITIONS)
        tasks = read(HERE / 'tasks.json')
        ids = {r['topic']['id'] for r in records}
        self.assertEqual(len(ids), 10)
        topics, questions, links = self.topics, self.questions, self.links
        self.assertCountEqual(topics, [r['topic'] for r in records])
        self.assertCountEqual(questions, [q for r in records for q in r['questions']])
        self.assertCountEqual(links, [e for r in records for e in r['links']])
        self.assertCountEqual(links, [e for e in read(HERE / 'links.json') if e['unlocks'] in ids])
        self.assertEqual(len({q['prompt'] for q in questions}), 20)
        for record in records:
            code, topic = record['code'], record['topic']
            parent, grade, printed, first, *answers = ADDITIONS[code]
            row, previous = self.catalog[code], self.catalog[parent]
            subject, key = topic['subject'], topic['id']
            self.assertEqual(record['source'], parent)
            self.assertEqual((key, topic['title'], subject), (row['知识点编号'], row['知识点'], row['学科']))
            self.assertEqual((int(row['印刷页']), int(row['课标印刷页'])), (printed, first))
            for field in ('学科', '主年级', '教材版本', '册次', '教材原页', '课标条目', '课标原页'):
                self.assertEqual(row[field], previous[field], (code, field))
            clause = self.clauses[subject, record['section']]
            self.assertIn(topic['source'], clause['evidence_sources'])
            self.assertEqual(row['课标条目'], record['section'])
            self.assertEqual((topic['grade'], topic['band']), (grade, '小学' if grade < 7 else '初中'))
            book, = topic['editions']
            if code == 'N0010':
                self.assertEqual(book['unit'], 'Unit 6 Friendship · 原页专练 · 原创迁移练习')
                self.assertTrue(book['location'].startswith('印刷第87页（国家平台第94图）。'))
                self.assertIn('原创迁移练习：', book['location'])
            self.assertEqual((book['grade'], book['band'], book['name'], book['volume']),
                             (grade, topic['band'], row['教材版本'], row['册次']))
            self.assertEqual((book['reference'], book['chapter'], book['location']),
                             (row['教材原页'], row['栏目'], row['教学依据']))
            self.assertEqual(book['reader'], self.previous['同页选练'][previous['知识点编号']]['阅读入口'])
            pair = [row['基础题'], row['迁移题']]
            self.assertEqual(pair, [key + '.q1', key + '.q2'])
            self.assertEqual(book['diagnostic_questions'], pair)
            for i, q in enumerate(record['questions']):
                self.assertEqual((q['topic'], q['id'], q['type']), (key, pair[i], 'choice'))
                self.assertIs(q['transfer'], bool(i))
                self.assertFalse(q.get('preview') or q.get('textbook_only'))
                self.assertEqual(len(q['options']), len(set(q['options'])))
                self.assertIn(q['correct'], range(len(q['options'])))
                self.assertEqual(q['options'][q['correct']], answers[i])
                self.assertTrue(all(q[k].strip() for k in ('prompt', 'hint', 'feedback')))
            same, cross = record['links']
            self.assertEqual(same['prerequisite'], previous['知识点编号'])
            for label, edge in [('同科', same), ('跨科', cross)]:
                peer = self.peers[code, label]
                self.assertEqual((edge['unlocks'], edge['strength']), (key, 'helpful'))
                self.assertEqual((edge['prerequisite'], edge['reason']), (peer['复习点编号'], peer['关联理由']))
                self.assertTrue(edge['reason'].strip())
                self.assertEqual(peer['经由'], '')
                self.assertEqual(peer['学科'] == subject, label == '同科')
                self.assertIn(int(peer['主年级']), range(1, grade + 1))
            self.assertEqual(tasks[code], dict(topic=key, peer=cross['prerequisite'],
                                               activity=record['activity'], rubric=record['rubric']))


if __name__ == '__main__':
    unittest.main()
