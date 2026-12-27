"""Check the R758 download independently of the workbook renderer."""
from collections import Counter
import csv
from html import escape
from io import StringIO
import json
from pathlib import Path
import re
import unittest
from zipfile import ZipFile

from r761_placements import before_r789


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R758'
PACK = HERE / 'Knowhow-R758-handoff.zip'
INDEX = ('编号 学科 知识点编号 登记版本 登记册次 核查对象 正文印刷页 正文PDF页 证据入口 资料用途 待核内容 '
         '练习组号 练习来源 练习印刷页 练习入口 基础题号 迁移题号').split()
ANSWERS = ('组号 学科 教材起始年级 教材结束年级 知识点主年级 版本 册次 印刷页 文件或平台图序 章节 知识点 '
           '题型 题号 题干 选项 答案 讲解 题目来源 原页范围与题设 课标条目 课标核查 资料链接').split()
# The ten IT selections include the earlier Mobile CSP pair indexed under V015.
REUSE = {
    748: 'V181 V183 V186 V187 V188 V200 V204',
    749: 'V180 V189 V191 V194 V195 V199',
    753: 'V205',
    754: 'V021 V026 V028',
    755: 'V020 V022 V027 V201',
    757: 'V015 V023 V024 V025',
}


def read(path):
    return json.loads(path.read_bytes())


def rows(data):
    return list(csv.reader(StringIO(data.decode('utf-8-sig'))))


def article_map(html):
    items = re.findall(r'<article id="([^"]+)"(.*?)</article>', html, re.S)
    if len(items) != 29 or len(dict(items)) != 29:
        raise ValueError('Expected exactly 29 distinct exercise cards')
    return dict(items)


def question_pairs():
    selections = {}
    for version, codes in REUSE.items():
        source = read(HERE.parent / f'R{version}/alternates.json')
        for key in codes.split():
            p, = [p for p in source if p['id'] == key]
            code = 'V029' if key == 'V015' else key
            selections[code] = (p['topic'], p['questions'], p['printed'], p['format'] + str(p['leaf']))
    marine = read(HERE / 'marine.json')
    diaoyu, nansha = marine['topics']
    ocean = marine['exploration']['topic']
    selections['V038'] = (diaoyu, [diaoyu + '.r138-china-whitepaper-2012-paper-' + suffix
                                    for suffix in ('basic', 'transfer')], 2, 'PDF页1')
    selections['V040'] = (ocean, [ocean + '.r758-drilling-' + suffix
                                 for suffix in ('basic', 'transfer')], None, '书影编号8')
    for code, key in [('V043', diaoyu), ('G01', nansha)]:
        selections[code] = (key, [key + '.marine-84-basic', key + '.q3'], None, '书影编号84')
    return selections


class R758Package(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.pairs = question_pairs()
        wanted = {q for _, pair, _, _ in cls.pairs.values() for q in pair}
        cls.bank, cls.topics, cls.books = {}, {}, {}
        keys = {topic for topic, *_ in cls.pairs.values()}
        for stem in ('science', 'information-technology-senior', 'geography'):
            pack = read(ROOT / 'content/subjects' / (stem + '.json'))
            cls.topics.update((t['id'], t) for t in pack['topics'] if t['id'] in keys)
            cls.bank.update((q['id'], q) for q in pack['questions'] if q['id'] in wanted)
            del pack
        for code, (key, pair, _, _) in cls.pairs.items():
            book, = [e for e in before_r789(cls.topics[key]) if e.get('diagnostic_questions') == pair]
            cls.books[code] = book
        with ZipFile(PACK) as archive:
            cls.names = archive.namelist()
            cls.files = {name: archive.read(name) for name in cls.names}
        cls.teacher = cls.files['index.html'].decode()
        cls.student = cls.files['student/index.html'].decode()
        cls.cards = article_map(cls.teacher)
        cls.sheets = article_map(cls.student)
        cls.head, *cls.answers = rows(cls.files['teacher/answers.csv'])

    def test_worksheet_inventory(self):
        evidence = [f'teacher/{name}.json' for name in
                    ('science', 'information-technology', 'tide', 'geography', 'marine')]
        self.assertEqual(self.names, sorted(['index.html', 'student/index.html', 'teacher/answers.csv',
                                             'review.csv', *evidence]))
        for name in evidence:
            self.assertEqual(self.files[name], (HERE / Path(name).name).read_bytes(), name)
        self.assertEqual(self.files['review.csv'], (HERE / 'review.csv').read_bytes())
        for name in ('student/index.html', 'review.csv', 'teacher/answers.csv'):
            self.assertIn(f'href="{name}"', self.teacher)
        for html in (self.teacher, self.student):
            self.assertIn('R758', html)
            self.assertNotIn('R757', html)
        self.assertEqual(self.cards.keys(), self.pairs.keys())
        self.assertEqual(self.sheets.keys(), self.pairs.keys())
        self.assertEqual(self.head, ANSWERS)
        self.assertEqual(len(self.answers), 58)
        self.assertEqual(len(self.bank), 58)
        self.assertCountEqual([r[12] for r in self.answers], list(self.bank))
        self.assertEqual(Counter(r[1] for r in self.answers), {'科学': 30, '地理': 8, '信息科技': 20})
        self.assertEqual(Counter(r[17] for r in self.answers), {'沿用原题': 54, '本次新增': 2, '据书影修订': 2})
        self.assertNotIn('V182', self.cards)
        self.assertIn('V199', self.sheets)
        self.assertEqual(list(self.cards), list(self.sheets))
        self.assertEqual([r[0] for r in self.answers], [code for code in self.sheets for _ in range(2)])

    def test_original_sources_and_shared_exercises(self):
        head, *body = rows(self.files['review.csv'])
        self.assertEqual(head, INDEX)
        expected = set(self.pairs) - {'G01'} | {'V182'}
        self.assertCountEqual([r[0] for r in body], list(expected))
        self.assertCountEqual([r[11] for r in body], [*sorted(set(self.pairs) - {'G01'}), 'V199'])
        previous = {r['id']: r for r in read(HERE.parent / 'R754/remaining.json')}
        science = {r['id']: r for r in read(HERE / 'science.json')}
        for r in body:
            with self.subTest(code=r[0]):
                self.assertEqual(len(r), len(INDEX))
                old = previous[r[0]]
                self.assertEqual(r[:5], [old[k] for k in ('id', 'subject', 'topic', 'edition', 'volume')])
                self.assertTrue(all(r[j].strip() for j in (5, 8, 9, 10, 12)))
                code = 'V199' if r[0] == 'V182' else r[0]
                topic, pair, printed, _ = self.pairs[code]
                self.assertEqual((r[2], r[11], r[15:]), (topic, code, pair))
                book = self.books[code]
                self.assertEqual(r[12:15], [book['name'] + ' · ' + book['volume'], str(printed or ''), book['reference']])
                card = self.cards[code]
                self.assertIn('原登记材料　' + r[0] + ' · ', card)
                self.assertIn(escape(r[9] + r[10]), card)
                if r[0] in science:
                    record = science[r[0]]
                    proofs = record['sources']
                    self.assertEqual(r[6:8], ['、'.join(str(p[k]) for p in proofs) for k in ('printed', 'pdf')])
                    self.assertEqual(r[8:11], [proofs[0]['url'], record['scope'], record['limit']])
                    for proof in proofs:
                        self.assertIn(escape(proof['url']), card)
                    if r[0] == 'V181':
                        self.assertIn(escape(record['teaching_design']['url']), card)
                else:
                    self.assertEqual(r[6:8], ['', ''])
                    # V043 preserves the dated archive capture of the original announcement.
                    ref = old['sources'][0]['url'] if r[0] == 'V043' else old['reference']
                    self.assertEqual(r[8], ref)
                    self.assertIn(escape(ref), card)
                self.assertNotEqual(r[8], r[14])

    def test_teacher_answers_and_sources(self):
        for code, (key, pair, printed, leaf) in self.pairs.items():
            with self.subTest(code=code):
                topic, book = self.topics[key], self.books[code]
                card = self.cards[code]
                pair_rows = [r for r in self.answers if r[0] == code]
                self.assertEqual([r[12] for r in pair_rows], pair)
                self.assertIn(escape(book['reference']), card)
                for pos, r in enumerate(pair_rows):
                    q = self.bank[pair[pos]]
                    self.assertEqual(len(r), len(ANSWERS))
                    self.assertEqual((q['topic'], q['type'], bool(q.get('transfer'))), (key, 'choice', bool(pos)))
                    self.assertFalse(q.get('preview'))
                    self.assertEqual(r[1:8], [topic['subject'], str(book['grade']), str(book.get('end_grade', book['grade'])),
                                              str(topic['grade']), book['name'], book['volume'], str(printed or '')])
                    self.assertEqual(r[8], leaf)
                    if printed is None:
                        self.assertNotIn(f"印刷第{leaf.removeprefix('书影编号')}页", card)
                    self.assertEqual(r[9:12], [book['chapter'], topic['title'], ('基础', '迁移')[pos]])
                    options = [f'{chr(65 + i)}. {s}' for i, s in enumerate(q['options'])]
                    answer = options[q['correct']]
                    self.assertEqual(r[13:17], [q['prompt'], '  '.join(options), answer, q['feedback']])
                    origin = '本次新增' if code == 'V040' else (
                        '据书影修订' if code in ('V043', 'G01') and pos == 0 else '沿用原题')
                    self.assertEqual(r[17:19], [origin, book['location']])
                    self.assertIn(escape(r[19]), card)
                    self.assertIn(escape(r[20]), card)
                    self.assertEqual(r[21], book['reference'])
                    self.assertIn('<code>' + q['id'] + '</code>', card)
                    section = card.split('<code>' + q['id'] + '</code>')[1].split('</section>')[0]
                    self.assertIn(escape(q['prompt']), section)
                    self.assertEqual(re.findall(r'<li>(.*?)</li>', section), list(map(escape, q['options'])))
                    self.assertIn(f'<b>答案 {answer[0]}</b>　{escape(q["feedback"])}', section)

    def test_student_isolation_and_controls(self):
        self.assertNotRegex(self.student, r'答案|参考解法|teacher/|https?://|<script src| checked\b|data-(answer|correct)|class="answer"')
        self.assertEqual(self.student.count('<fieldset>'), 58)
        for code, (topic, pair, _, _) in self.pairs.items():
            with self.subTest(code=code):
                book = self.books[code]
                sheet = self.sheets[code]
                grade = max(self.topics[topic]['grade'], book['grade'])
                self.assertIn(f'data-grade="{book["grade"]}"', sheet)
                self.assertIn(f'data-review="{grade}"', sheet)
                fields = re.findall(r'<fieldset>(.*?)</fieldset>', sheet, re.S)
                for pos, (key, field) in enumerate(zip(pair, fields, strict=True)):
                    q = self.bank[key]
                    for hidden in (key, q['hint'], q['feedback']):
                        self.assertNotIn(escape(hidden), self.student)
                    kind = ('基础', '迁移')[pos]
                    self.assertIn(f'0{pos+1}　{kind}题</span>{escape(q["prompt"])}</legend>', field)
                    self.assertEqual(field.count('<input'), len(q['options']))
                    for k, option in enumerate(q['options']):
                        letter = chr(65 + k)
                        control = (f'<input type="radio" name="{code}-{pos}" value="{letter}">'
                                   f'<span class="letter">{letter}</span><span>{escape(option)}</span>')
                        self.assertIn(control, field)


if __name__ == '__main__':
    unittest.main()
