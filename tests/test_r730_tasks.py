"""Check R730's independent Grade 9 tasks against the original R726 unit references."""
from collections import Counter, defaultdict
import csv
import io
from itertools import product
import json
from math import atan, degrees, hypot, radians, tan
import re
import unicodedata
import unittest
from zipfile import ZipFile

from export_grade_practice import curriculum_entries, standard_rows
from grade_nine_routes import CONTENT, read
from grade_stage import english_use, reference_level
from page_reference import has_page, page_numbers


HERE = CONTENT.parent / 'handoff/R730'
R726 = HERE.parent / 'R726/Knowhow-R726-handoff.zip'
R729 = HERE.parent / 'R729/Knowhow-R729-handoff.zip'
SEPARATE = {'J0148', 'J0178'}
DEPENDENCY = re.compile(r'如图|由图可知|见下图|见右图|看图[回答写]|观察[上下左右]图|(?:根据|参照|结合|观看)(?:上图|下图|右图|左图|配图|图示|插图|前文|上题)'
                        r'|根据录音|听(?:第[一二三四五六七八九十\d]+段|录音|对话|音频|短文)|播放音频|听后回答|上一题|见教材|扫描二维码|https?://')


def table(z, name):
    with io.TextIOWrapper(z.open(f'teacher/{name}.csv'), encoding='utf-8-sig', newline='') as file:
        rows = csv.reader(file)
        next(rows)
        yield from rows


def selections(groups):
    """Only retain the selected Grade 9 references, never the full offline workbook."""
    with ZipFile(R729) as z:
        for name in ('english-9.html', 'math-9.html'):
            html = z.read(name)
            marker = b'<script id="data" type="application/json">'
            start = html.index(marker) + len(marker)
            raw = html[start:html.index(b'</script>', start)]
            del html
            for page in json.loads(raw)['rows']:
                for code, kind, *alias in page.get('alternatives', []):
                    if code in groups:
                        yield code, (page, kind, alias)
            del raw


def normalized(text):
    return ''.join(unicodedata.normalize('NFKC', text).casefold().split())


def entries_at_nine(topic):
    for e in topic['editions']:
        year = e.get('grade', topic['grade'])
        lo, hi = e.get('grade_range', (year, year))
        if lo <= 9 <= hi:
            yield e


class UnitTasks(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.math = read(HERE / 'math.json')
        cls.english = read(HERE / 'english.json')
        cls.tasks = {**cls.english, **cls.math}
        cls.edits = read(HERE / 'changes.json')
        with ZipFile(R726) as z:
            originals = [r for r in table(z, '原入口') if r[2] == '9' and r[14] == '同单元参照']
            cls.excluded = {r[0] for r in originals if int(r[13]) > 9}
            cls.origins = {r[0]: r for r in originals if int(r[13]) <= 9}
            cls.routes = {r[0]: r for r in table(z, '选练对照') if r[0] in cls.origins}
            cls.picked = {r[0]: r for r in table(z, '题目出处') if r[0] in cls.origins}
            cls.related = [r for r in table(z, '关联') if r[0] in cls.origins]
        cls.pages = dict(selections(cls.origins))
        targets = {r[11] for r in cls.origins.values()}
        keys = targets | {key for r in cls.related for key in (r[4], r[6]) if key}
        questions = {q for s in cls.picked.values() for q in s[5:9] if q}
        questions.update(q for r in cls.related for q in r[9:11])
        cls.topics, cls.bank, cls.edges, cls.prompts = {}, {}, defaultdict(set), set()
        for path in [CONTENT / 'curriculum.json', *sorted((CONTENT / 'subjects').glob('*.json'))]:
            data = read(path)
            for t in data['topics']:
                if t['id'] in keys:
                    cls.topics[t['id']] = t if t['id'] in targets else {
                        k: t[k] for k in ('subject', 'title', 'grade')}
            for edge in data['links']:
                a, b = edge['prerequisite'], edge['unlocks']
                if a in keys and b in keys and edge['reason'].strip():
                    cls.edges[frozenset((a, b))].add(edge['reason'])
            for q in data['questions']:
                if q['id'] in questions:
                    cls.bank[q['id']] = q
                if q['topic'] in targets:
                    cls.prompts.add(normalized(q['prompt']))
            del data
        cls.direct = standard_rows(cls.bank, {k: [t['subject']] for k, t in cls.topics.items()})
        cls.outcomes = curriculum_entries()

    def test_exact_unit_scope(self):
        self.assertEqual(self.excluded, {'J0245', 'J0246'})
        self.assertEqual(len(self.origins), 194)
        for mapping in (self.tasks, self.picked, self.pages, self.routes):
            self.assertEqual(mapping.keys(), self.origins.keys())
        self.assertEqual(self.math.keys(), {k for k, r in self.origins.items() if r[1] == '数学'})
        self.assertEqual(self.english.keys(), {k for k, r in self.origins.items() if r[1] == '英语'})
        self.assertEqual(Counter(self.origins[k][5] for k in self.math), {
            '第二十五章 概率初步': 2, '第二十六章 反比例函数': 17, '第二十七章 相似': 36,
            '第二十八章 锐角三角函数': 37, '第二十九章 投影与视图': 34})
        self.assertEqual(Counter(self.origins[k][4] for k in self.english),
                         {'九年级上册': 35, '九年级下册': 31, '七至九年级': 2})
        self.assertEqual(len({r[11] for r in self.origins.values()}), 192)
        self.assertEqual(len({p['id'] for p, _, _ in self.pages.values()}), 194)
        self.assertEqual(self.edits.keys(), {'M1136'})

    def test_live_placements_and_question_modes(self):
        for code, r in self.origins.items():
            group, chosen = self.routes[code], self.picked[code]
            page, kind, alias = self.pages[code]
            self.assertEqual(group[:15], r, code)
            self.assertEqual(kind, '同单元参照')
            self.assertEqual(alias, [r[5], r[6], r[8], r[9]], code)
            self.assertEqual([page[k] for k in ('unit', 'chapter', 'location', 'reference')], chosen[1:5], code)
            self.assertEqual((page['mode'], page['topic'], page['title'], page['main']),
                             ('page', r[11], r[12], int(r[13])), code)
            self.assertEqual([page['basic'], page['transfer']], [[chosen[5]], [chosen[6]]], code)
            topic = self.topics[r[11]]
            self.assertEqual((topic['subject'], topic['title'], topic['grade']), (r[1], r[12], int(r[13])), code)
            in_unit = [e for e in entries_at_nine(topic) if [e['name'], e['volume'], e['unit']] == r[3:6]]
            original, = [e for e in in_unit if not e.get('diagnostic_questions')
                         and [e.get('chapter', ''), e['location'], e['reference']] == [r[6], r[8], r[9]]]
            self.assertEqual(original.get('reader', ''), r[10], code)
            current = dict(page)
            if change := self.edits.get(code):
                self.assertEqual((change['id'], change['topic']), (page['id'], r[11]))
                self.assertEqual({k: page[k] for k in change['before']}, change['before'])
                current.update(change['after'])
                self.assertIn('无页脚', current['location'])
                self.assertEqual(page_numbers(current), ('', '8'))
                self.assertEqual(topic['editions'][change['index']]['location'], current['location'])
            actual, = [e for e in in_unit if all(e.get(k) == current[k] for k in ('chapter', 'location', 'reference'))
                       and e.get('diagnostic_questions') == chosen[5:7]]
            self.assertTrue(has_page(actual), code)
            for pos, qid in enumerate(chosen[5:9]):
                if qid:
                    q = self.bank[qid]
                    self.assertEqual(q['topic'], r[11], code)
                    self.assertFalse(q.get('preview'), qid)
                    self.assertEqual(bool(q.get('transfer')), bool(pos % 2), qid)

    def test_standards_and_age_boundaries(self):
        counts = Counter()
        for code, r in self.routes.items():
            page = self.pages[code][0]
            main, extra = self.picked[code][5:7], self.picked[code][7:9]
            section = page['section']
            self.assertEqual(self.outcomes[r[1], section][2], page['standardUrl'], code)
            common = self.direct[main[0]] & self.direct[main[1]]
            if code in SEPARATE:
                self.assertEqual((r[22], r[24], page['status']), ('另查题组', '备课参照', '备课参考'))
                self.assertFalse(common)
                self.assertTrue(all(extra))
                self.assertIn(r[23], {s for _, s in self.direct[extra[0]] & self.direct[extra[1]]})
                self.assertIn('理解' if code == 'J0178' else '辨认', self.tasks[code]['focus'])
            else:
                self.assertEqual(extra, ['', ''])
                self.assertEqual((r[22], r[23], page['status']), ('同条登记', section, '同条登记'))
                self.assertIn(section, {s for _, s in common}, code)
                if r[1] == '数学':
                    self.assertTrue(section.startswith(reference_level('数学', 9)))
                    self.assertEqual(r[24], '同学段')
                else:
                    try:
                        category, _ = english_use(9, section)
                    except ValueError:
                        category = '跨级查阅'
                    self.assertEqual(r[24], category, code)
            counts[r[24]] += 1
        self.assertEqual(counts, {'同学段': 126, '分年级技能': 26, '跨级查阅': 15, '语法参考': 12,
                                  '同级选练': 10, '备课参照': 2, '级别加号选学': 2, '词表参考': 1})

    def test_same_and_cross_subject_directions(self):
        self.assertEqual(len(self.related), 388)
        self.assertEqual({(r[0], r[1]) for r in self.related},
                         set(product(self.tasks, ('同科', '跨科'))))
        self.assertEqual(sum(bool(r[6]) for r in self.related), 53)
        for r in self.related:
            code, label, subject, level, peer, name, via, first, second, basic, transfer = r
            page, _, _ = self.pages[code]
            key = self.origins[code][11]
            core = self.origins[code][1]
            self.assertEqual(subject == core, label == '同科', code)
            self.assertEqual(page['same' if label == '同科' else 'cross'], [peer, name, int(level)], code)
            self.assertNotEqual(key, peer)
            target = self.topics[peer]
            self.assertEqual((target['subject'], target['title'], target['grade']), (subject, name, int(level)))
            self.assertTrue(1 <= int(level) <= 9)
            self.assertIn(first, self.edges[frozenset((key, via or peer))], code)
            if via:
                self.assertEqual(label, '跨科')
                self.assertEqual(self.topics[via]['subject'], core)
                self.assertTrue(1 <= self.topics[via]['grade'] <= 9)
                self.assertEqual(page['via'][0], via)
                self.assertIn(second, self.edges[frozenset((via, peer))], code)
            else:
                self.assertFalse(second)
                if label == '跨科':
                    self.assertIsNone(page['via'])
            for pos, qid in enumerate((basic, transfer)):
                q = self.bank[qid]
                self.assertEqual((q['topic'], bool(q.get('transfer'))), (peer, bool(pos)), code)
                self.assertFalse(q.get('textbook_only') or q.get('preview'), qid)

    def test_standalone_prompts_and_explanations(self):
        prompts, focuses = set(), set()
        for code, task in self.tasks.items():
            self.assertEqual(set(task), {'focus', 'basic', 'transfer'}, code)
            focus = task['focus']
            self.assertRegex(focus, r'[一-鿿]', code)
            self.assertNotIn(normalized(focus), focuses, code)
            focuses.add(normalized(focus))
            self.assertNotEqual(focus, self.origins[code][12], code)
            for name in ('basic', 'transfer'):
                fields = task[name]
                self.assertIsInstance(fields, list)
                self.assertEqual(len(fields), 3, code)
                self.assertTrue(all(isinstance(x, str) and x.strip() for x in fields), code)
                prompt, answer, explanation = fields
                self.assertEqual(len(set(map(normalized, fields))), 3, code)
                self.assertNotRegex(' '.join(fields), DEPENDENCY, code)
                self.assertNotRegex(' '.join(fields), r'待补|待定|答案略|[（(]略[）)]|TODO|\.(?:wav|mp3|png|svg|jpg)\b', code)
                self.assertRegex(explanation, r'[一-鿿]', code)
                self.assertRegex(prompt, r'[?？]|写|画|求|给出|说|辨|判断|推|改|解释|理由|比较|填|指出|估计|选|列|证明|算|补|核对|概括|表示|简述|找出|纠正|恢复|描述', code)
                if code in self.english:
                    self.assertRegex(prompt + ' ' + answer, r'[A-Za-z]{2,}', code)
                else:
                    self.assertRegex(prompt, r'[0-9=∠△图点长线角边积平相同正投影形数据]', code)
                key = normalized(prompt)
                self.assertNotIn(key, prompts, code)
                self.assertNotIn(key, self.prompts, code)
                prompts.add(key)
        self.assertEqual(len(prompts), 388)

    def test_two_switches_of_context_and_english_reading(self):
        # Two pairs of original labels share a topic, but each needs its own task and feedback.
        grouped = defaultdict(list)
        for k in self.english:
            grouped[self.origins[k][11]].append(k)
        self.assertEqual({k for k, v in grouped.items() if len(v) > 1},
                         {'english.present-perfect-unfinished', 'english.present-perfect-past-anchor'})
        for variants in grouped.values():
            if len(variants) > 1:
                left, right = variants
                for mode in ('basic', 'transfer'):
                    for x, y in zip(self.tasks[left][mode], self.tasks[right][mode], strict=True):
                        self.assertNotEqual(normalized(x), normalized(y))
        prompt, answer, note = self.english['J0148']['basic']
        self.assertIn('that we bought', prompt)
        self.assertIn('that fell', prompt)
        self.assertIn('第一处', answer)
        self.assertIn('宾语', note)
        self.assertIn('主语', note)
        prompt, answer, note = self.english['J0178']['basic']
        for term in ('carrying', 'worried'):
            self.assertIn(term, prompt)
            self.assertIn(term, note)
        self.assertIn('worried', answer)
        prompt, answer, note = self.english['J0146']['transfer']
        self.assertIn('没有回传', prompt)
        self.assertRegex(answer, r'A\b.*8°C.*B\b.*5°C')
        self.assertRegex(answer, r'\b(?:may|might|perhaps|possibly)\b')
        self.assertIn('推测', note)

    def check_numbers(self, code, mode, givens, expected, explanation):
        def compact(text):
            return normalized(text).replace('−', '-').replace('≤', '<=').replace('∶', ':')
        for part, checks in zip(self.math[code][mode], (givens, expected, explanation), strict=True):
            for value in checks:
                self.assertIn(compact(str(value)), compact(part), (code, mode, value))

    def test_chapters_25_to_27(self):
        only_one = 2 * (20 - 4) - (9 + 8)
        self.check_numbers('M1409', 'transfer', ['20张', '9张', '8张', '4张'],
                           ['1张', f'{only_one // 5}/4'], ['16张', '多算'])
        self.check_numbers('M1421', 'basic', ['3/10', '45°'], [f'{360 * 3 // 10 - 45}°'], ['108°'])
        self.check_numbers('M1120', 'transfer', ['−12/x', 'y＝3'], ['x≤−4', 'x＞0'], ['反向'])
        # Arrival includes 15:05 but excludes 15:20, with 10 minutes spent stationary.
        start = 13 * 60 + 40
        def speed(minute):
            return 90 * 60 // (15 * 60 + minute - start - 10)

        self.check_numbers('M1136', 'transfer', ['90千米', '13时40分', '停10分钟', '15时05分', '15时20分'],
                           [f'{speed(20)}＜v≤{speed(5)}'], ['75分钟', '少于90分钟'])
        self.check_numbers('M1304', 'basic', ['AH＝10', 'BH＝4', 'BC＝5'], [10 - 3, 10 + 3],
                           ['勾股', 'HC', '两侧'])
        self.check_numbers('M1310', 'transfer', [320, '1/4', '1/2'], [320 * 5 // 16, 320 * 11 // 16],
                           ['1/16', '5/16'])
        self.check_numbers('M1326', 'transfer', ['(−2，4)', '(7，−2)', 'B(3，1)'],
                           ['(1，2)', '(−3，4)'], ['−2', '位移'])

    def test_trigonometry_and_projections(self):
        self.check_numbers('M1340', 'basic', ['tan38°', '0.001'], ['DEG', round(tan(radians(38)), 3)],
                           ['度数', '第四位'])
        self.check_numbers('M1341', 'transfer', [0.85, '对边', '邻边'], [round(degrees(atan(.85)), 1)],
                           ['正切', '反运算'])
        self.check_numbers('M1351', 'basic', ['12.5%'], [round(degrees(atan(.125)), 1)], ['0.125', '正切'])
        self.check_numbers('M1365', 'transfer', ['6≤d<8', '30°≤α≤45°'], ['2√3≤h<8'], ['tan', '取不到'])
        self.check_numbers('M1369', 'basic', ['4 cm', '20 cm', '70 cm'], [f'{4 * 70 // 20} cm'], ['70/20'])
        self.check_numbers('M1399', 'transfer', ['6 cm', '4 cm', '180°'],
                           [f'{int(360 * 3 / hypot(3, 4))}°'], ['母线', '6π'])
        self.check_numbers('M1402', 'basic', ['6 cm', '5 cm', '1∶4'], [f'{(5 * 4 // 2)**2 * (6 * 4)}π'],
                           ['24 cm', '10 cm'])

    def test_block_counts_from_view_constraints(self):
        def totals(rows, columns):
            for a, b, c, d in product(range(1, 4), repeat=4):
                if (max(a, b), max(c, d)) == rows and (max(a, c), max(b, d)) == columns:
                    yield a + b + c + d

        biggest = max(totals((3, 2), (2, 3)))
        smallest = min(totals((3, 2), (3, 2)))
        self.check_numbers('M1392', 'basic', ['3、2', '2、3', '最多'], [f'{biggest}块', '(2,3)', '(2,2)'],
                           ['上限'])
        self.check_numbers('M1393', 'basic', ['3层', '2层', '最少'], [f'{smallest}块', '(3,1)', '(1,2)'],
                           ['同时'])
        heights = (1, 3, 2, 2, 0, 3)
        counts = [sum(h >= level for h in heights) for level in (1, 2, 3)]
        self.check_numbers('M1396', 'transfer', ['(1,3,2)', '(2,0,3)'],
                           ['、'.join(map(str, counts)), f'{sum(heights)}块', '缺1块'], ['底层', '第二层'])


if __name__ == '__main__':
    unittest.main()
