"""Check R757 downloads against the question bank and the preceding source ledger."""
from collections import Counter
import csv
from html import escape
from io import StringIO
import json
from pathlib import Path
import re
from runpy import run_path
import unittest
from zipfile import ZipFile

from page_reference import pack_stem


HERE = Path(__file__).resolve().parents[1] / 'handoff/R757'
BUILD = run_path(str(HERE / 'build.py'))
CONTENT = HERE.parents[1] / 'content'


def read(path):
    return json.loads(path.read_bytes())


def rows(data):
    return list(csv.reader(StringIO(data.decode('utf-8-sig'))))


def cells(*args):
    return ['' if v is None else str(v) for v in args]


class Workbook(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(BUILD['PACK']) as archive:
            cls.names = archive.namelist()
            cls.files = {name: archive.read(name) for name in cls.names}
        cls.pages = read(HERE / 'alternates.json')
        cls.paths = read(HERE / 'routes.json')
        cls.science = [p for version in (750, 755, 756, 757)
                       for p in read(HERE.parent / f'R{version}/alternates.json')
                       if 'V147' <= p['id'] <= 'V177']
        cls.science.sort(key=lambda p: (max(p['grade'], p['topic_grade']), p['id']))
        cls.main, cls.review, cls.collection = [
            rows(cls.files[f'teacher/{prefix}answers.csv'])[1:]
            for prefix in ('', 'review-', 'science-')]
        peers = [p[side] for p in cls.paths for side in ('same', 'cross') if p[side]]
        records = cls.pages + cls.science + peers
        topics = {p['topic'] for p in records}
        wanted = {qid for p in records for qid in p['questions']}
        cls.bank, cls.edges = {}, {}
        stems = sorted({pack_stem(t) for t in topics})
        for src in [CONTENT / 'curriculum.json', *(CONTENT / 'subjects' / f'{s}.json' for s in stems)]:
            data = read(src)
            selected = {q['id']: q for q in data['questions'] if q['id'] in wanted}
            if src.name == 'curriculum.json':
                cls.core = set(selected)
            cls.bank.update(selected)
            for edge in data['links']:
                key = edge['prerequisite'], edge['unlocks']
                if all(t in topics for t in key):
                    cls.edges[key] = edge
            del data

    def table(self, name):
        return rows(self.files[f'teacher/{name}.csv'])[1:]

    def test_download(self):
        rebuilt = BUILD['documents']()
        self.assertEqual(self.names, sorted(rebuilt))
        for name, data in self.files.items():
            self.assertEqual(data, rebuilt[name], name)
            if name.endswith('.csv'):
                head, *body = rows(data)
                self.assertTrue(body and all(len(r) == len(head) for r in body), name)
        for filename, member in BUILD['PUBLIC'].items():
            self.assertEqual((HERE / filename).read_bytes(), self.files[member])
        self.assertEqual({n for n in self.names if n.startswith('student/')},
                         {'student/index.html', 'student/review.html', 'student/science.html'})

    def test_ledger_delta(self):
        name = 'teacher/originals.csv'
        with ZipFile(BUILD['PREV'] / 'Knowhow-R756-handoff.zip') as archive:
            previous = rows(archive.read(name))
        current = rows(self.files[name])
        self.assertEqual(len(current), 228)
        groups = {p['id']: p for p in self.pages}
        self.assertEqual([b[0] for a, b in zip(previous, current, strict=True) if a != b], sorted(groups))
        audit = {p['id']: p for p in read(HERE / 'originals.json')}
        checks = []
        for old, new in zip(previous, current, strict=True):
            self.assertEqual(old[:12], new[:12])
            code = new[0]
            if code not in groups:
                continue
            p, a = groups[code], audit[code]
            self.assertFalse(any(old[12:]) or new[10])
            self.assertEqual(new[12:], cells(p['name'], p['volume'], p['printed'], p['reference'],
                                            'R757', p['location']))
            self.assertRegex(a['sha256'], r'^[0-9a-f]{64}$')
            checks.append([*old[:5], old[8], a['locator'], a['result'], a.get('source_url', a['reference']),
                           a['sha256'], *new[12:16]])
        self.assertEqual(self.table('source-check'), checks)
        pending = {r[0]: r for r in current[1:] if not r[10]}
        self.assertEqual(set(pending), {p['id'] for p in read(HERE.parent / 'R754/remaining.json')})
        self.assertEqual((len(pending), sum(bool(r[16]) for r in pending.values())), (194, 102))

    def test_unique_questions_and_shared_pairs(self):
        main, review, science = ({r[col] for r in data} for data, col in
                                 ((self.main, 13), (self.review, 7), (self.collection, 13)))
        self.assertEqual([len(s) for s in (self.main, self.review, self.collection)], [62, 68, 62])
        self.assertEqual([len(s) for s in (main, review, science)], [62, 68, 62])
        self.assertFalse(main & review)
        self.assertEqual(main & science,
                         {q for p in self.pages if p['subject'] == '科学' for q in p['questions']})
        v152 = next(p for p in self.science if p['id'] == 'V152')
        v159 = next(p for p in self.paths if p['id'] == 'V159')
        self.assertEqual(v152['questions'], v159['same']['questions'])
        self.assertEqual(review & science, set(v152['questions']))
        self.assertEqual(main | review | science, set(self.bank))
        self.assertEqual(len(self.bank), 164)
        self.assertEqual(Counter(r[18] for r in self.main), {'本次新增': 16, '沿用原题': 46})
        self.assertEqual({r[18] for r in self.collection}, {'沿用原题'})

    def choice(self, p, pos):
        key = p['questions'][pos]
        q = self.bank[key]
        self.assertEqual((q['topic'], q['type'], bool(q.get('transfer'))), (p['topic'], 'choice', bool(pos)))
        labels = [f'{chr(65+i)}. {s}' for i, s in enumerate(q['options'])]
        return [key, q['prompt'], '  '.join(labels), labels[q['correct']], q['feedback']]

    def test_book_indexes_sources_and_answers(self):
        self.assertEqual({p['id'] for p in self.science}, {f'V{i}' for i in range(147, 178)})
        for pages, answers, prefix, filename in (
                (self.pages, self.main, '', 'review.csv'),
                (self.science, self.collection, 'science-', 'teacher/science-index.csv')):
            index = rows(self.files[filename])[1:]
            self.assertEqual(len(index), 31)
            teacher = self.files['science.html' if prefix else 'index.html'].decode()
            sources = []
            for i, (p, row) in enumerate(zip(pages, index, strict=True)):
                code, role = p['id'], row[2]
                grade = max(p['grade'], p['topic_grade'])
                urls = ' '.join(s['url'] for s in p['standard_sources'])
                leaf = p['format'] + str(p['leaf'])
                self.assertEqual(row, cells(code, p['subject'], role, p['title'], p['grade'], p['topic_grade'],
                                           grade, p['name'], p['volume'], p['chapter'], p['printed'], leaf,
                                           p['reference'], p['location'], p['section'], p['standard_note'],
                                           urls, *p['questions']))
                for field, label in [('sources', role), ('cover_sources', '版本'), ('standard_sources', '课标')]:
                    for src in p.get(field, []):
                        sources.append(cells(code, src.get('source_role', label), src['locator'], src.get('printed'),
                                             src.get('pdf'), src.get('image'), src['url'], src['sha256']))
                block = teacher.split(f'<article id="{code}"')[1].split('</article>')[0]
                for pos, kind in enumerate(('基础', '迁移')):
                    expected = self.choice(p, pos)
                    origin = '本次新增' if not prefix and p.get('new') else '沿用原题'
                    self.assertEqual(answers[2*i + pos], cells(
                        code, p['subject'], p['grade'], p['end_grade'], p['topic_grade'], grade,
                        p['name'], p['volume'], p['printed'], leaf, p['chapter'], p['title'], kind,
                        *expected, origin, p['location'], p['section'], p['standard_note'], p['reference'], role, urls))
                    self.assertIn(f'<code>{expected[0]}</code>', block)
                    self.assertIn(f'<b>答案 {expected[3][0]}</b>　{escape(expected[4])}', block)
            self.assertEqual(self.table(prefix + 'sources'), sources)

    def test_direct_review_links_and_answers(self):
        teacher = self.files['index.html'].decode()
        routes, answers = [], []
        for path, p in zip(self.paths, self.pages, strict=True):
            code, grade = p['id'], max(p['grade'], p['topic_grade'])
            self.assertEqual((path['id'], path['topic'], path['questions'], path['review_grade']),
                             (code, p['topic'], p['questions'], grade))
            self.assertEqual(f'href="student/review.html#{code}"' in teacher, bool(path['same'] or path['cross']))
            for field, scope in [('same', '同科'), ('cross', '跨科')]:
                peer = path[field]
                if not peer:
                    continue
                if code == 'V035' and field == 'cross':
                    self.assertEqual(peer['questions'], ['civics.private-info.q1', 'civics.private-info.q2'])
                    self.assertTrue(set(peer['questions']) <= self.core)
                self.assertEqual(peer['subject'] == p['subject'], field == 'same')
                self.assertLessEqual(max(peer['topic_grade'], peer['grade'], peer['end_grade']), grade)
                start, end = peer['link']['prerequisite'], peer['link']['unlocks']
                self.assertEqual({start, end}, {p['topic'], peer['topic']})
                self.assertEqual(peer['link'], self.edges[start, end])
                direction = '先学' if start == peer['topic'] else '后续'
                head = [code, grade, scope, direction]
                detail = [peer[k] for k in ('title', 'topic_grade', 'grade', 'name', 'volume', 'chapter',
                                            'printed', 'reference', 'section', 'standard_reference')]
                routes.append(cells(*head, p['topic'], peer['topic'], peer['subject'], *detail,
                                    *peer['questions'], '', peer['link']['reason']))
                for pos, kind in enumerate(('基础', '迁移')):
                    *question, feedback = self.choice(peer, pos)
                    answers.append(cells(*head, peer['subject'], kind, '单选', *question, '', '', feedback,
                                         '', peer['topic'], *detail))
        self.assertEqual(Counter(r[2] for r in routes), {'同科': 22, '跨科': 12})
        self.assertEqual(Counter(r[3] for r in routes), {'先学': 27, '后续': 7})
        self.assertEqual(self.table('routes'), routes)
        self.assertEqual(self.review, answers)

    def test_lessons_and_standards(self):
        lessons = self.table('science')
        self.assertEqual(len(lessons), 13)
        for r, plan in zip(lessons, read(HERE / 'lessons.json'), strict=True):
            self.assertEqual(r, cells(*(plan[k] for k in ('id', 'grade', 'review_grade', 'goal', 'lead', 'basic',
                                                         'transfer', 'check', 'boundary', 'prior', 'reference'))))
            for name in ('index.html', 'science.html'):
                block = self.files[name].decode().split(f'<article id="{r[0]}"')[1].split('</article>')[0]
                for text in r[4:9]:
                    self.assertIn(escape(text), block)
        standards = self.table('standards')
        self.assertEqual(Counter(r[1] for r in standards), {
            '高中选修2 · 海洋地理': 11, '高中选修3 · 自然灾害与防治': 10,
            '高中选修8 · 地理信息技术应用': 10, '选修模块 1 算法初步': 8, '选修模块 2 移动应用设计': 9})
        self.assertEqual(len({r[2] for r in standards}), 48)
        self.assertEqual(sum('–' in r[3] for r in standards), 2)
        for subject, _, _, printed, pdf, url, digest in standards:
            src = next(p['standard_sources'][0] for p in self.pages if p['subject'] == subject)
            self.assertEqual(pdf, '–'.join(str(int(n) + 3) for n in printed.split('–')))
            self.assertEqual(url, src['url'].partition('#')[0] + '#page=' + pdf.split('–')[0])
            self.assertEqual(digest, src['sha256'])

    def test_student_isolation_and_question_order(self):
        for name, title, key, col, figures in (
                ('index', '分册练习与专题阅读', self.main, 13, ['V053']),
                ('review', '关联复习', self.review, 7, []),
                ('science', '小学科学合册', self.collection, 13, ['V158'])):
            html = self.files[f'student/{name}.html'].decode()
            self.assertIn(f'<title>{title} · 学生用 · Knowhow R757</title>', html)
            self.assertIn(f'<h1>{title}</h1>', html)
            self.assertEqual(re.findall(r'<a href="([^"]+)"', html),
                             ['review.html', 'science.html'] if name == 'index' else ['index.html'])
            if name == 'science':
                self.assertIn('13 组与本轮主练相同', html)
                self.assertIn('V152 也用于 V159 的同科复习', html)
                # Pupil sheets follow textbook grade. The teacher index follows review grade.
                key = sorted(key, key=lambda r: (int(r[2]), r[0]))
            # One distractor legitimately contains the word 答案.
            self.assertNotRegex(html.replace('只写出想要的答案', ''),
                                r'答案|teacher/|https?://|<script src| checked\b|data-(answer|correct)|class="answer"')
            blocks = [part.partition('</fieldset>')[0] for part in html.split('<fieldset>')[1:]]
            self.assertEqual([r[0] for r, b in zip(key, blocks, strict=True) if '<svg' in b], figures)
            for i, (r, block) in enumerate(zip(key, blocks, strict=True)):
                q = self.bank[r[col]]
                self.assertNotIn(escape(q['feedback']), html)
                kind = '迁移' if i % 2 else '基础'
                self.assertIn(f'0{i%2+1}　{kind}题</span>{escape(q["prompt"])}</legend>', block)
                route = ('-same' if r[2] == '同科' else '-cross') if name == 'review' else ''
                group = f'{r[0]}{route}-{i%2}'
                controls = re.findall(r'<input type="radio" name="([^"]+)" value="([A-Z])">'
                                      r'<span class="letter">([A-Z])</span><span>(.*?)</span>', block)
                self.assertEqual(controls, [(group, letter, letter, escape(text))
                                            for letter, text in zip('ABCDEFGH', q['options'])])
                self.assertEqual(block.count('<svg'), int(bool(q.get('figure'))))
                if q.get('figure'):
                    self.assertIn(escape(q['figure']['caption']), block)


if __name__ == '__main__':
    unittest.main()
