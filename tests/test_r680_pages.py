import csv
import io
import json
from pathlib import Path
import unittest
from urllib.parse import parse_qs, urlsplit
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]


def read(path):
    return json.loads((ROOT / path).read_bytes())


class GradeNineMathEnglish(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.pages = read('handoff/R680/pages.json')
        cls.review = read('handoff/R679/review.json')
        subjects = ('math', 'english')
        packs = [read('content/subjects/math.json'), read('content/subjects/english-junior-grade9.json')]
        cls.topics = {a['id']: a for pack in packs for a in pack['topics']}
        cls.questions = {q['id']: q for pack in packs for q in pack['questions']}
        cls.links = [link for pack in packs for link in pack['links']]
        cls.standards = {k: v for name in subjects
                         for k, v in read(f'content/standards/{name}.json').items()}

    def test_previous_catalog(self):
        with ZipFile(ROOT / 'handoff/R678/Knowhow-R678-handoff.zip') as z:
            with z.open('review/smartedu.csv') as f:
                rows = list(csv.reader(io.TextIOWrapper(f, encoding='utf-8-sig')))
        pending = {r[0]: r for r in rows if r[1] in ('数学', '英语') and r[4] == '九年级' and r[7] == '0'}
        self.assertEqual({p['book'] for p in self.pages}, pending.keys())
        self.assertEqual(len(self.pages), 25)
        before = {p['book']: p for p in self.review if p['subject'] in ('英语', '数学')}
        self.assertEqual(before.keys(), pending.keys())
        for p in self.pages:
            row = pending[p['book']]
            for k, v in before[p['book']].items():
                self.assertEqual(p[k], '九年级' + v if k == 'volume' else v)
            self.assertEqual([p['subject'], p['stage'], p['edition']], row[1:4])

    def test_edition_question_and_standard(self):
        self.assertEqual(sum('五四' in p['name'] for p in self.pages), 3)
        for p in self.pages:
            with self.subTest(book=p['book']):
                topic = self.topics[p['topic']]
                self.assertEqual(topic['grade'], p['grade'])
                self.assertEqual(p['grade'], 9)
                entry, = [v for v in topic['editions'] if v['reference'] == p['reference']]
                band = '初中'
                self.assertEqual((topic['band'], entry['band']), (band, band))
                for k in ('grade', 'volume', 'name'):
                    self.assertEqual(entry[k], p[k])
                self.assertEqual('五四' in entry['name'], '五•四' in p['stage'])
                self.assertEqual(parse_qs(urlsplit(entry['reader']).query)['contentId'], [p['book']])
                self.assertTrue(entry['location'].startswith(
                    f"印刷第 {p['printed']} 页（国家平台第 {p['slide']} 图，本册原图）"))
                self.assertEqual(entry['diagnostic_questions'], p['questions'])
                pair = [self.questions[k] for k in p['questions']]
                self.assertEqual([(q['topic'], q.get('transfer', False)) for q in pair],
                                 [(topic['id'], False), (topic['id'], True)])
                self.assertTrue(any(r['section'] == p['section'] and p['topic'] in r['topics']
                                    and set(p['questions']) <= set(r['questions']) for r in self.standards[p['standard']]))

    def test_new_questions_and_links(self):
        self.assertEqual(len({k for p in self.pages for k in p['questions']}), 50)
        new = {k for p in self.pages if p['new'] for k in p['questions']}
        self.assertEqual(len(new), 50)
        self.assertEqual(new, {k for k in self.questions if '.r680.' in k})
        for topic in {self.questions[k]['topic'] for k in new}:
            sources = {l['prerequisite'].split('.')[0] for l in self.links if l['unlocks'] == topic}
            self.assertTrue({topic.split('.')[0], 'chinese'} <= sources)

    def test_options_are_distinct(self):
        import unicodedata
        for p in self.pages:
            for key in p['questions']:
                q = self.questions[key]
                self.assertFalse(q.get('textbook_only'))
                if q['type'] == 'choice':
                    options = [''.join(unicodedata.normalize('NFKC', x).lower().split()).replace('−', '-')
                               for x in q['options']]
                    self.assertNotIn('', options)
                    self.assertEqual(len(options), len(set(options)), key)
                    self.assertIn(q['correct'], range(len(options)))

    def test_five_four_neighbors_have_usable_exercises(self):
        chinese = read('content/subjects/chinese.json')
        topics = {**self.topics, **{t['id']: t for t in chinese['topics']}}
        for p in self.pages:
            if not p['new'] or '五•四' not in p['stage']:
                continue
            with self.subTest(book=p['book']):
                neighbors = [topics[l['prerequisite']] for l in self.links
                             if l['unlocks'] == p['topic'] and l['prerequisite'] in topics]
                available = {t['subject'] for t in neighbors for e in t['editions']
                             if '五四' in e['name'] and e.get('grade', t['grade']) <= p['grade']
                             and len(e.get('diagnostic_questions', [])) == 2}
                expected = {topics[p['topic']]['subject'], '语文'}
                if p['topic'] == 'math.radius-boundary-test':
                    # MA9-L10 adds an English measurement task with its own five-four pair.
                    expected.add('英语')
                self.assertEqual(available, expected)

    def test_illustrations_and_page_identity(self):
        groups = {}
        illustrated = set()
        for p in self.pages:
            group = groups.setdefault(p['observation'], (p['topic'], p['questions']))
            self.assertEqual(group, (p['topic'], p['questions']))
            for key in p['questions']:
                fig = self.questions[key].get('figure')
                if not fig:
                    continue
                illustrated.add(key)
                self.assertTrue(fig['caption'] and fig['marks'])
                for mark in fig['marks']:
                    for field in ('from', 'to', 'at'):
                        if field in mark:
                            x, y = mark[field]
                            self.assertTrue(0 <= x < fig['width'] and 0 <= y < fig['height'])
        self.assertEqual(len(illustrated), 2)
        self.assertEqual(len(groups), 25)
        self.assertEqual(len({p['reference'] for p in self.pages}), 25)
        self.assertEqual(len({p['sha256'] for p in self.pages}), 25)

    def test_grade_limited_review(self):
        from collections import defaultdict
        from grade_nine_routes import review_paths
        same, cross = defaultdict(set), defaultdict(set)
        same['b'].update(['a', 'c'])
        cross['b'].add('other')
        cross['a'].add('later')
        routes = review_paths({'a', 'b', 'other'}, same, cross)
        self.assertEqual(routes, {'a': ('a', 'b', 'other'), 'b': ('b', 'other')})

    def test_through_grade_nine(self):
        from collections import Counter
        from grade_nine_routes import collect
        rows = list(collect())
        self.assertEqual(len({r[2] for r in rows}), len(rows))
        for name, counts in [('数学', [161, 268, 288, 456, 278, 253, 593, 889, 527]),
                             ('英语', [17, 65, 250, 320, 603, 630, 941, 1219, 707])]:
            actual = Counter(r[1] for r in rows if r[0] == name)
            for grade, minimum in enumerate(counts, 1):
                self.assertGreaterEqual(actual[grade], minimum)
        for row in rows:
            self.assertTrue(all(row))
            self.assertNotEqual(row[0], row[10])
            self.assertNotEqual(row[6], row[7])
            self.assertNotEqual(row[11], row[12])
            self.assertEqual(row[5].startswith('预备级 表21 '), row[0] == '英语' and row[1] <= 2)
