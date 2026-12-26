"""Audit R742 source registers, listening corrections and new math lessons offline."""
import csv
from hashlib import file_digest, sha256
import io
import json
import unittest
from urllib.parse import parse_qs, urlsplit
from zipfile import ZipFile

from grade_nine_routes import CONTENT, read

HERE = CONTENT.parent / 'handoff/R742'
PACK = HERE / 'Knowhow-R742-handoff.zip'
PREVIOUS_GRADES = HERE.parent / 'R741/Knowhow-R741-grades-1-9.zip'
MATH = 'moe-math-2025'
# Pin the sorted original URL/digest pairs independently of page notes and group order.
ORIGINALS = '36d8c4009d2aaebcde184d8be4f8ae7cfaf7fbe008a8c6fec864f4e3a75b5618'
# Earlier lesson, grade, printed textbook page, first printed standards page.
ADDITIONS = {
    'N001': ('M001', 1, 81, 44),
    'N002': ('M061', 1, 19, 44),
    'N003': ('M191', 2, 1, 12),
    'N004': ('M105', 2, 70, 44),
    'N005': ('M193', 2, 78, 43),
}
# Answer positions come from R741. Pin the intended response independently of the edit log.
LISTENING = {
    'E013': '黑板', 'E014': 'B', 'E017': '黑板旁的椅子上', 'E024': '🏊 游泳',
    'E028': '我的风筝已经飞上了天', 'E039': '晴、有风', 'E042': 'Thur → Sat',
    'E045': 'Ren 早餐 7:10，Pat 上学 8:00', 'E047': '天津', 'E050': '下雪',
    'E067': 'This is my father.',
}


class PrimarySources(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.books = read(HERE / 'sources.json')
        cls.standards = read(HERE / 'standards.json')
        with ZipFile(PACK) as z:
            with z.open('teacher/教材与课标.csv') as f:
                rows = list(csv.DictReader(io.TextIOWrapper(f, encoding='utf-8-sig')))
        cls.catalog = {r['组号']: r for r in rows}
        if len(cls.catalog) != len(rows):
            raise AssertionError('Duplicate group in 教材与课标.csv')

    def test_sources_and_original_digests(self):
        with ZipFile(PACK) as z:
            for name, file in [('原件索引', 'sources'), ('课标原件', 'standards'), ('教材说明核对', 'changes')]:
                self.assertEqual(z.read(f'teacher/{name}.json'), (HERE / f'{file}.json').read_bytes())
        self.assertEqual((len(self.books), len(self.standards)), (249, 9))
        self.assertEqual(sum('image' in r for r in self.books.values()), 143)
        originals = {}
        for index, field, total in [(self.books, '教材原页', 149), (self.standards, '课标原页', 2)]:
            self.assertEqual(len({url.partition('#')[0] for url in index}), total)
            self.assertCountEqual([c for r in index.values() for c in r['codes']], self.catalog.keys())
            for url, item in index.items():
                self.assertTrue(item['codes'], url)
                for code in item['codes']:
                    self.assertEqual(self.catalog[code][field], url, code)
                original, _, fragment = url.partition('#')
                digest = item['sha256']
                self.assertRegex(digest, r'^[0-9a-f]{64}$')
                self.assertEqual(originals.setdefault(original, digest), digest, url)
                self.assertEqual(urlsplit(url).scheme, 'https')
                self.assertGreater(item['printed'], 0)
                self.assertEqual(len({'image', 'pdf'} & item.keys()), 1, url)
                if 'image' in item:
                    self.assertFalse(fragment)
                    self.assertRegex(original, rf'/transcode/image/{item["image"]}\.jpg$')
                else:
                    self.assertEqual(fragment, f'page={item["pdf"]}')
        self.assertEqual((len(originals), len(set(originals.values()))), (151, 151))
        self.assertEqual(sha256(json.dumps(sorted(originals.items())).encode()).hexdigest(), ORIGINALS)

    def test_printed_pages_and_file_positions(self):
        for code, row in self.catalog.items():
            book = self.books[row['教材原页']]
            printed, volume = book['printed'], row['册次']
            self.assertEqual(book['book'], row['教材版本'] + ' · ' + volume, code)
            self.assertEqual(volume[:3], {'1': '一年级', '2': '二年级'}[row['主年级']])
            self.assertEqual((row['印刷页'], row['原件 SHA-256']), (str(printed), book['sha256']), code)
            self.assertEqual((row['平台图号'], row['PDF 文件页']),
                             (str(book.get('image', '')), str(book.get('pdf', ''))), code)
            location = row['教学依据']
            self.assertRegex(location, rf'^(?:印刷|教材|北师大版二年级[上下]册)第\s*{printed}\s*页', code)
            # These offsets apply only to the scanned editions pinned in this release.
            if 'image' in book:
                self.assertEqual(book['image'] - printed, 7 if book['book'].startswith('沪教版') else 5, code)
                if '国家平台第' in location:
                    self.assertRegex(location, rf'国家平台第\s*{book["image"]}\s*图', code)
            else:
                self.assertEqual(book['pdf'] - printed, {'上册': 5, '下册': 4}[volume[-2:]], code)
                self.assertRegex(location, rf'PDF(?: 文件)?第\s*{book["pdf"]}\s*页', code)
            standard = self.standards[row['课标原页']]
            self.assertEqual(standard['book'], row['学科'] + '课标')
            self.assertEqual(standard['printed'], int(row['课标印刷页']), code)
            self.assertEqual(standard['pdf'], standard['printed'] + 3)

    def test_pair_evidence_for_both_subjects(self):
        clauses = {r['section']: r for r in read('standards/math.json')[MATH]}
        english = read('standards/english-inventory.json')['en-comp-2025']
        preparatory = {r['section']: r for r in english['items'] if r['section'].startswith('预备级 表21 ')}
        observations = read('practice/english-preparatory-topics.json')
        by_topic = {r['topic']: r for r in observations}
        self.assertCountEqual([r['topic'] for r in observations],
                              [r['知识点编号'] for r in self.catalog.values() if r['学科'] == '英语'])
        for code, row in self.catalog.items():
            section, key = row['课标条目'], row['知识点编号']
            pair = [row['基础题'], row['迁移题']]
            if row['学科'] == '数学':
                clause = clauses[section]
                self.assertTrue(section.startswith('第一学段 · '), code)
                self.assertRegex(section, rf'印刷第{row["课标印刷页"]}(?:–\d+)?页$', code)
                self.assertIn(key, clause['topics'])
                for qid in pair:
                    self.assertIn(qid, clause['questions'])
            else:
                clause = preparatory[section]
                observation = by_topic[key]
                self.assertEqual([observation['basic'], observation['transfer']], pair, code)
                self.assertEqual(observation['section'], section)
                self.assertTrue(observation['observable'].strip())
                self.assertEqual((clause['scope'], clause['grade_range']), ('preparatory', [1, 2]))
                self.assertEqual(clause['printed_page'], int(row['课标印刷页']))
                self.assertEqual(row['课标原页'].partition('#')[0], english['reference'])
            self.assertEqual(row['课标目标'], clause['outcome'], code)

    def test_listening_corrections(self):
        edits = read(HERE / 'listening.json')
        self.assertEqual(edits.keys(), LISTENING.keys())
        wanted = {r['question'] for r in edits.values()}
        audio = {r['audio'] for r in edits.values()}
        self.assertEqual((len(wanted), len(audio)), (11, 11))

        # Keep only these questions from one shard and stream the archived CSV files.
        bank = [q for q in read('subjects/english-primary.json')['questions'] if q['id'] in wanted]
        self.assertCountEqual([q['id'] for q in bank], wanted)
        bank = {q['id']: q for q in bank}
        with (CONTENT / 'audio/english-listening-notes.csv').open(encoding='utf-8-sig') as f:
            notes = [r for r in csv.DictReader(f) if r['文件'] in audio]
        self.assertCountEqual([r['文件'] for r in notes], audio)
        notes = {r['文件']: (r['SHA256'], r['文本']) for r in notes}

        def selected(z, paths, key='题号'):
            rows = []
            for path in paths:
                with io.TextIOWrapper(z.open(path), encoding='utf-8-sig') as f:
                    rows.extend(r for r in csv.DictReader(f) if r[key] in wanted)
            self.assertCountEqual([r[key] for r in rows], wanted, paths)
            return {r[key]: r for r in rows}

        def fields(sheet, answer):
            return dict(prompt=sheet['题干'], options=[sheet[c] for c in 'ABCD' if sheet[c]],
                        hint=answer['提示'], feedback=answer['解析'])

        with PREVIOUS_GRADES.open('rb') as f:
            self.assertEqual(file_digest(f, 'sha256').hexdigest(),
                             read(PREVIOUS_GRADES.parent / 'state.json')['grades_sha256'])
        with ZipFile(PREVIOUS_GRADES) as z:
            old = selected(z, [f'grade-{g}/英语/student/题目.csv' for g in (1, 2)])
            old_keys = selected(z, [f'grade-{g}/英语/teacher/答案.csv' for g in (1, 2)])
        with ZipFile(PACK) as z:
            self.assertEqual(z.read('teacher/听力题核对.json'), (HERE / 'listening.json').read_bytes())
            sheets = selected(z, ['student/题目.csv'])
            answers = selected(z, ['teacher/答案解析.csv'])
            recordings = selected(z, ['teacher/录音.csv'], '题库题号')
            for code, edit in edits.items():
                with self.subTest(code=code):
                    qid, name = edit['question'], edit['audio']
                    q, row = bank[qid], self.catalog[code]
                    task = old[qid]['任务']
                    self.assertEqual(task, sheets[qid]['任务'])
                    self.assertEqual(qid, row[task + '题'])
                    self.assertEqual((q['topic'], q['type'], q['transfer'], q['audio']),
                                     (row['知识点编号'], 'choice', task == '迁移', name))
                    for record in (old[qid], old_keys[qid], sheets[qid], answers[qid]):
                        self.assertEqual(record['知识点编号'], q['topic'])
                    before = fields(old[qid], old_keys[qid])
                    after = fields(sheets[qid], answers[qid])
                    self.assertEqual(after, {k: q[k] for k in before})
                    changed = {k for k in before if before[k] != after[k]}
                    self.assertTrue(changed)
                    self.assertEqual(edit['before'], {k: before[k] for k in changed})
                    self.assertEqual(edit['after'], {k: after[k] for k in changed})
                    letter = old_keys[qid]['正确选项']
                    self.assertEqual(old_keys[qid]['参考答案'], old[qid][letter])
                    self.assertEqual((answers[qid]['正确选项'], q['correct']), (letter, 'ABCD'.index(letter)))
                    self.assertEqual((sheets[qid][letter], answers[qid]['参考答案']), (LISTENING[code],) * 2)

                    digest, text = notes[name]
                    self.assertEqual((edit['sha256'], edit['transcript']), (digest, text))
                    self.assertTrue(old[qid]['录音'].endswith('/content/audio/' + name))
                    with (CONTENT / 'audio' / name).open('rb') as f:
                        self.assertEqual(file_digest(f, 'sha256').hexdigest(), digest)
                    path = f'audio/{digest[:16]}.wav'
                    self.assertEqual(sheets[qid]['录音'], path)
                    with z.open('student/' + path) as f:
                        self.assertEqual(file_digest(f, 'sha256').hexdigest(), digest)
                    rec = recordings[qid]
                    self.assertEqual((rec['练习号'], rec['录音'], rec['原文'], rec['SHA-256']),
                                     (sheets[qid]['练习号'], '../student/' + path, text, digest))

    def test_five_new_math_lessons(self):
        rows = read(HERE / 'topics.json')
        self.assertCountEqual([r['code'] for r in rows], ADDITIONS.keys())
        ids = {r['topic']['id'] for r in rows}
        self.assertEqual(len(ids), 5)
        # Only the math shard is needed. Release its unrelated records before comparing.
        data = read('subjects/math.json')
        topics = [t for t in data['topics'] if t['id'] in ids]
        questions = [q for q in data['questions'] if q['topic'] in ids]
        links = [e for e in data['links'] if e['unlocks'] in ids]
        del data
        self.assertCountEqual(topics, [r['topic'] for r in rows])
        self.assertCountEqual(questions, [q for r in rows for q in r['questions']])
        self.assertCountEqual(links, [e for r in rows for e in r['links']])
        self.assertEqual(len({q['prompt'] for q in questions}), 10)
        tasks = read(HERE / 'tasks.json')
        for r in rows:
            code, topic = r['code'], r['topic']
            parent, grade, printed, standard = ADDITIONS[code]
            record, earlier = self.catalog[code], self.catalog[parent]
            self.assertEqual(r['source'], parent)
            self.assertEqual(record['教材原页'], earlier['教材原页'])
            self.assertEqual((record['主年级'], earlier['主年级']), (str(grade), str(grade)))
            self.assertEqual((int(record['印刷页']), int(record['课标印刷页'])), (printed, standard))
            self.assertEqual(record['课标条目'], r['section'])
            self.assertEqual((topic['id'], topic['title']), (record['知识点编号'], record['知识点']))
            self.assertEqual((topic['grade'], topic['source'], topic['subject'], topic['band']),
                             (grade, MATH, '数学', '小学'))
            book, = topic['editions']
            self.assertEqual((book['name'], book['grade'], book['band']), ('人教版（2022课标）', grade, '小学'))
            self.assertEqual((book['volume'], book['reference'], book['location']),
                             (record['册次'], record['教材原页'], record['教学依据']))
            reader = urlsplit(book['reader'])
            self.assertEqual(reader.netloc, 'basic.smartedu.cn')
            asset, = parse_qs(reader.query)['contentId']
            self.assertIn(f'/assets/{asset}.t/', book['reference'])
            pair = [record['基础题'], record['迁移题']]
            self.assertEqual(pair, [topic['id'] + '.q1', topic['id'] + '.q2'])
            self.assertEqual(book['diagnostic_questions'], pair)
            self.assertEqual([q['id'] for q in r['questions']], pair)
            for transfer, q in zip((False, True), r['questions'], strict=True):
                self.assertEqual((q['topic'], q['type']), (topic['id'], 'choice'))
                self.assertIs(q['transfer'], transfer)
                self.assertFalse(q.get('preview') or q.get('textbook_only'))
                self.assertEqual(len(q['options']), len(set(q['options'])))
                self.assertIn(q['correct'], range(len(q['options'])))
                self.assertTrue(all(q[k].strip() for k in ('prompt', 'hint', 'feedback')))
            same, cross = r['links']
            self.assertEqual(same['prerequisite'], earlier['知识点编号'])
            self.assertEqual([same['unlocks'], cross['unlocks']], [topic['id']] * 2)
            self.assertEqual(tasks[code], dict(topic=topic['id'], peer=cross['prerequisite'],
                                               activity=r['activity'], rubric=r['rubric']))


if __name__ == '__main__':
    unittest.main()
