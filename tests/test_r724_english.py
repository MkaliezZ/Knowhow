"""Offline regression for the R723 English selections reviewed in R724."""
from collections import Counter, defaultdict
import csv
import io
import re
import unittest
from zipfile import ZipFile

from archive_placements import before_r744_listening
from export_core_practice import question_rows, safe
from export_grade_practice import curriculum_entries
from grade_nine_routes import CONTENT, read


BATCH = CONTENT.parent / 'handoff/R724'
BASELINE = BATCH.parent / 'R723/Knowhow-R723-handoff.zip'


def sheet(archive, name):
    with io.TextIOWrapper(archive.open(name), encoding='utf-8-sig', newline='') as f:
        return list(csv.DictReader(f))


def image(url):
    """Only the mirror host can differ. Retain the asset, revision and image number."""
    return re.sub(r'^https://r[123]-ndr\.ykt\.cbern\.com\.cn/',
                  'https://r1-ndr.ykt.cbern.com.cn/', url)


class EnglishAlignment(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.records = read(BATCH / 'english.json')
        cls.pages = read(BATCH / 'english-pages.json')
        with ZipFile(BASELINE) as old:
            cls.sources = {p['组号']: p for p in sheet(old, 'teacher/分册选练.csv')
                           if p['学科'] == '英语' and p['课标对应'] in {'按知识点查阅', '无义教条目'}}
            cls.answers = {p['练习号']: p for p in sheet(old, 'teacher/答案.csv')}
            cls.tasks = {p['练习号']: p for p in sheet(old, 'student/题目.csv')}
        cls.dispatch = {g: r for r in cls.records for g in r['groups']}
        entries = cls.records + [p['related'] for p in cls.pages if 'related' in p]
        topics = {r['topic'] for r in entries}
        ids = {k for r in entries for k in r['questions']}
        cls.topics, cls.bank = {}, {}
        for path in [CONTENT / 'curriculum.json', *sorted((CONTENT / 'subjects').glob('english*.json'))]:
            data = read(path)
            cls.topics.update((t['id'], t) for t in data['topics'] if t['id'] in topics)
            cls.bank.update((q['id'], q) for q in data['questions'] if q['id'] in ids)
        cls.placements = defaultdict(set)
        changes = {(r['topic'], r['index']): r for r in read(BATCH.parent/'R729/changes.json')}
        for topic, data in cls.topics.items():
            for index, e in enumerate(data['editions']):
                # Reconstruct the archived reader and questions only after verifying the live edit.
                if revised := changes.get((topic, index)):
                    if any(e[k] != v for k, v in revised['after'].items()):
                        raise AssertionError((topic, index))
                    e = dict(e, **revised['before'])
                if e.get('diagnostic_questions'):
                    key = (topic, e.get('grade', data['grade']), e['volume'], e['name'],
                           e.get('chapter'), e['location'], e.get('reference'))
                    cls.placements[key].add(frozenset(e['diagnostic_questions']))
        cls.standards = {s['section']: s for s in read('standards/english.json')['en-comp-2025']}
        cls.inventory = {s['section']: s for s in read('standards/english-inventory.json')['en-comp-2025']['items']}
        cls.references = curriculum_entries()

    def test_all_original_selections(self):
        # Group numbers, including the 33-, 49- and 53-question lists, belong to R723.
        self.assertEqual(len(self.sources), 1568)
        self.assertEqual(Counter(g for r in self.records for g in r['groups']),
                         Counter(self.sources.keys()))
        self.assertEqual(len(self.records), len({tuple(r['questions']) for r in self.records}))
        self.assertEqual(Counter(len(r['questions']) for r in self.records),
                         {2: 929, 4: 2, 6: 1, 33: 1, 49: 1, 53: 1})
        for group, p in self.sources.items():
            with self.subTest(group=group):
                r = self.dispatch[group]
                t = self.topics[r['topic']]
                grade = int(p['选练年级'])
                self.assertEqual((t['subject'], t['id'], t['title'], t['grade']),
                                 ('英语', p['知识点编号'], p['知识点'], int(p['主年级'])))
                self.assertTrue(1 <= grade <= 9 and grade < t['grade'])
                self.assertEqual(p['类别'], '提前选练')
                self.assertEqual(bool(r['section']), t['grade'] <= 9)
                self.assertEqual(bool(r['section']), p['课标对应'] == '按知识点查阅')
                expected = []
                for mode, field in enumerate(('基础练习号', '迁移练习号')):
                    for code in p[field].split('、'):
                        key = self.answers[code]['题号']
                        q = self.bank[key]
                        self.assertFalse(q.get('preview'))
                        self.assertEqual((q['topic'], bool(q.get('transfer'))), (t['id'], bool(mode)))
                        expected.append(key)
                self.assertEqual(r['questions'], expected)
                self.assertEqual(len(expected), len(set(expected)))
                self.assert_placement(t, grade, p['册次'], p['版本'], p['栏目'],
                                      p['教材位置'], p['教材原页'], expected)

    def assert_placement(self, topic, grade, volume, name, chapter, location, reference, ids):
        key = (topic['id'], grade, volume, name, chapter, location, reference)
        self.assertIn(frozenset(ids), self.placements[key], key)

    def assert_registered(self, row):
        section, topic = row['section'], row['topic']
        standard = self.standards[section]
        self.assertIn(topic, standard['topics'])
        self.assertLessEqual(set(row['questions']), set(standard['questions']))
        outcome, printed, pdf = self.references['英语', section]
        self.assertTrue(outcome.strip())
        self.assertTrue(pdf.endswith(f'#page={printed + 3}'))

    def test_common_outcomes_and_senior_boundary(self):
        mapped = [r for r in self.records if r['section']]
        self.assertEqual((len(mapped), len({r['topic'] for r in mapped})), (922, 161))
        self.assertEqual(len({r['section'] for r in mapped}), 105)
        self.assertEqual(sum(len(r['groups']) for r in mapped), 1542)
        for r in self.records:
            with self.subTest(groups=r['groups']):
                self.assertTrue(r['groups'] and r['reason'].strip() and r['tip'].strip())
                if r['section']:
                    self.assert_registered(r)
                else:
                    self.assertEqual(r['section'], '')
                    self.assertGreater(self.topics[r['topic']]['grade'], 9)
                    self.assertFalse(any(r['topic'] in s['topics'] or
                                         set(r['questions']).intersection(s['questions'])
                                         for s in self.standards.values()))

    def test_grade_range_or_exact_textbook_placement(self):
        for row in self.records:
            item = self.inventory.get(row['section'])
            if not item:  # Lexicon entries have a separate index.
                continue
            self.assertFalse(item.get('comprehension_only'), row['groups'])
            first, last = item['grade_range']
            topic = self.topics[row['topic']]
            if first <= topic['grade'] <= last:
                continue
            self.assertEqual(topic['source'], 'en-comp-2025')
            for qid in row['questions']:
                self.assertTrue(self.bank[qid].get('textbook_only'), qid)
                self.assertTrue(any(e.get('reference') and not e.get('grade_range')
                                    and first <= e.get('grade', 0) <= last
                                    and qid in e.get('diagnostic_questions', [])
                                    for e in topic['editions']), qid)

    def test_same_image_reading_options(self):
        senior = {g for g, r in self.dispatch.items() if not r['section']}
        self.assertEqual(Counter(v['group'] for v in self.pages), Counter(senior))
        self.assertEqual(Counter(v['status'] for v in self.pages),
                         {'同图同版': 14, '同图异名': 2, '未列同图配题': 6, '仅有样本栏目': 4})
        self.assertEqual({v['group'] for v in self.pages if v['status'] == '同图异名'},
                         {'E7351', 'E7354'})
        for page in self.pages:
            group = page['group']
            with self.subTest(group=group):
                p, original = self.sources[group], self.dispatch[group]
                self.assertTrue(page['reason'].strip())
                self.assertEqual((page['topic'], page['questions'], page['topic_grade'], page['grade']),
                                 (original['topic'], original['questions'], int(p['主年级']), int(p['选练年级'])))
                self.assertEqual((page['edition'], page['volume'], page['chapter'], page['location'],
                                  page['reference']),
                                 (p['版本'], p['册次'], p['栏目'], p['教材位置'], p['教材原页']))
                if page['status'] in {'仅有样本栏目', '未列同图配题'}:
                    self.assertNotIn('related', page)
                    self.assertEqual(page['status'] == '仅有样本栏目', 'easethework.com/' in p['教材原页'])
                    continue
                related = page['related']
                t = self.topics[related['topic']]
                self.assertEqual((t['subject'], t['title'], t['grade']),
                                 ('英语', related['title'], related['topic_grade']))
                self.assertLessEqual(t['grade'], page['grade'])
                self.assertEqual(image(page['reference']), image(related['reference']))
                self.assertEqual(page['edition'] == related['edition'], page['status'] == '同图同版')
                ids = related['questions']
                self.assertEqual(len(ids), 2)
                self.assertTrue(set(ids).isdisjoint(page['questions']))
                for mode, key in enumerate(ids):
                    q = self.bank[key]
                    self.assertFalse(q.get('preview'))
                    self.assertEqual((q['topic'], bool(q.get('transfer'))), (t['id'], bool(mode)))
                self.assert_placement(t, page['grade'], page['volume'], related['edition'],
                                      related['chapter'], related['location'], related['reference'], ids)
                self.assert_registered(related)

    def test_interview_correction_and_retained_keys(self):
        group = self.dispatch['E0217']
        self.assertEqual(group['section'], '三级 七年级 表17 表达性技能 8')
        self.assertEqual(self.sources['E0217']['印刷页'], '58')
        history = read('question-history.json')
        amended = group['questions']
        basic, transfer = [self.bank[k] for k in amended]
        self.assertIn('女生 Lin', basic['prompt'])
        self.assertIn('男生', transfer['prompt'])
        self.assertIn('已经结束', transfer['prompt'])
        self.assertIn('once a month', transfer['prompt'])
        self.assertIn('频率', transfer['hint'])
        codes = {code for row in self.sources.values() for col in ('基础练习号', '迁移练习号')
                 for code in row[col].split('、')}
        self.assertEqual(len(codes), 1927)
        with ZipFile(BASELINE) as old:
            for code in sorted(codes):
                with self.subTest(code=code):
                    original, key = self.tasks[code], self.answers[code]
                    q = before_r744_listening(self.bank[key['题号']])
                    if q['id'] in amended:
                        before, = [v for v in history[q['id']] if v['prompt'] == original['题干']]
                        self.assertNotEqual(before['prompt'], q['prompt'])
                        self.assertNotEqual(before['hint'], q['hint'])
                        self.assertEqual(dict(before, prompt=q['prompt'], hint=q['hint']), q)
                        q = before
                    topic = self.topics[q['topic']]
                    prompt, answer = question_rows(q, topic['grade'], topic['title'],
                                                   original['配图'], original['录音'])
                    self.assertEqual([str(safe(x)) for x in prompt], list(original.values())[1:])
                    self.assertEqual([str(safe(x)) for x in answer], list(key.values())[1:])
                    self.assertEqual(bool(original['录音']), bool(q.get('audio')))
                    if original['录音']:
                        audio = (CONTENT / 'audio' / q['audio']).read_bytes()
                        self.assertTrue(audio == old.read('student/' + original['录音']), q['audio'])


if __name__ == '__main__':
    unittest.main()
