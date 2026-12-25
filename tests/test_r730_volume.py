"""Check the old PEP Grade 9 lower mathematics volume independently of the R730 renderer."""
from collections import Counter, defaultdict
from hashlib import sha256
import json
import unittest
from urllib.parse import urlsplit
from zipfile import ZipFile

from export_grade_practice import curriculum_entries, standard_rows
from grade_nine_routes import CONTENT, read
from page_reference import has_page, page_numbers


HERE = CONTENT.parent / 'handoff/R730'
ASSET = 'ab188631-292c-455e-8082-e09a0ab4001c'
OPENERS = {1: 'M9-0327', 23: 'M9-0612', 60: 'M9-0990', 86: 'M9-0994'}
# Canonical manifest of the locally checked JPEGs, including exact URLs and printed-page status.
VOLUME = 'a994ca3e8b6154ed5cd94b1685b90142b71521158c4864f8b1dc9a6be11ef1c5'


def snapshot():
    path = HERE.parent / 'R729/Knowhow-R729-handoff.zip'
    if sha256(path.read_bytes()).hexdigest() != read(path.parent / 'state.json')['sha256']:
        raise AssertionError('Unexpected R729 handoff')
    with ZipFile(path) as archive:
        html = archive.read('math-9.html')
    data = html.split(b'<script id="data" type="application/json">')[1].split(b'</script>')[0]
    return [p for p in json.loads(data)['rows'] if ASSET in p['reference']]


class LowerMathematics(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = snapshot()
        cls.volume = read(HERE / 'volume.json')
        cls.sources = read(HERE / 'sources.json')
        cls.train = read(HERE / 'changes.json')['M1136']
        cls.topics, cls.books, cls.bank = {}, {}, {}
        cls.ordinary, cls.edges = defaultdict(set), defaultdict(set)
        needed = {p['topic'] for p in cls.rows}
        for p in cls.rows:
            needed.update(p[k][0] for k in ('same', 'via', 'cross') if p[k])
        for path in [CONTENT / 'curriculum.json', *(CONTENT / 'subjects').glob('*.json')]:
            data = read(path)
            for t in data['topics']:
                key = t['id']
                if key in needed:
                    cls.topics[key] = (t['subject'], t['title'], t['grade'])
                for i, book in enumerate(t.get('editions', [])):
                    ids = book.get('diagnostic_questions')
                    if ids and ASSET in book.get('reference', ''):
                        sig = key, tuple(ids)
                        if sig in cls.books:
                            raise AssertionError(('Duplicate placement', sig))
                        cls.books[sig] = (i, book)
            for q in data['questions']:
                if q['topic'] in needed and not q.get('preview'):
                    cls.bank[q['id']] = q
                    if not q.get('textbook_only'):
                        cls.ordinary[q['topic']].add(bool(q.get('transfer')))
            for link in data['links']:
                a, b = link['prerequisite'], link['unlocks']
                if a in needed and b in needed and link['reason'].strip():
                    cls.edges[a].add(b)
                    cls.edges[b].add(a)
            del data
        cls.direct = standard_rows(cls.bank, cls.topics)
        cls.entries = curriculum_entries()

    def test_112_distinct_images_with_four_unnumbered_openers(self):
        self.assertEqual(self.volume.keys(), {str(n) for n in range(1, 113)})
        self.assertEqual(len({p['sha256'] for p in self.volume.values()}), 112)
        for key, item in self.volume.items():
            n = int(key)
            self.assertEqual(item['image'], n + 7)
            self.assertEqual(item['printed'], None if n in OPENERS else n)
            self.assertRegex(item['sha256'], '^[0-9a-f]{64}$')
            url = urlsplit(item['url'])
            self.assertEqual(url.scheme, 'https')
            self.assertRegex(url.netloc, r'^r[123]-ndr\.ykt\.cbern\.com\.cn$')
            self.assertEqual(url.path, f'/edu_product/esp/assets/{ASSET}.t/zh-CN/1772437544560/transcode/image/{n + 7}.jpg')
        # Several platform hosts serve the same asset. Check bytes by image number, not host.
        cited = [s for u, s in self.sources.items() if ASSET in u and s['kind'] == '国家平台书影']
        self.assertEqual(len(cited), 77)
        for s in cited:
            page = self.volume[str(s['image'] - 7)]
            self.assertEqual((s['sha256'], s.get('printed')), (page['sha256'], page['printed']))
        self.assertEqual(sha256(json.dumps(self.volume, sort_keys=True).encode()).hexdigest(), VOLUME)

    def test_every_archived_selection_matches_the_live_book(self):
        self.assertEqual(len(self.rows), 177)
        self.assertEqual(len({p['id'] for p in self.rows}), 177)
        self.assertEqual({p['printed'] for p in self.rows}, self.volume.keys())
        self.assertEqual(Counter(Counter(p['topic'] for p in self.rows).values()), {1: 153, 2: 12})
        unused = self.books.copy()
        openers = {}
        for p in self.rows:
            key, code = p['topic'], p['id']
            with self.subTest(selection=code):
                self.assertEqual(self.topics[key], ('数学', p['title'], 9))
                self.assertEqual((p['main'], p['band'], p['mode']), (9, '初中', 'page'))
                self.assertEqual((p['edition'], p['volume']), ('人教版（旧版）', '九年级下册'))
                image = self.volume[p['printed']]
                self.assertEqual((p['reference'], int(p['image'])), (image['url'], image['image']))
                index, live = unused.pop((key, tuple(p['basic'] + p['transfer'])))
                self.assertEqual((live['name'], live['grade']), (p['edition'], 9))
                self.assertTrue(has_page(live))
                expected = {k: p[k] for k in ('unit', 'volume', 'chapter', 'location', 'reference')}
                if code == OPENERS[1]:
                    edit = self.train
                    self.assertEqual((code, key, index), (edit['id'], edit['topic'], edit['index']))
                    self.assertEqual(edit['before'], {k: p[k] for k in ('chapter', 'location')})
                    self.assertEqual(set(edit['after']), set(edit['before']))
                    expected.update(edit['after'])
                    self.assertIn('章首列车图', live['chapter'])
                    self.assertIn('无页脚', live['location'])
                    self.assertEqual(edit['evidence'][1]['sha256'], image['sha256'])
                self.assertEqual({k: live[k] for k in expected}, expected)
                # R729 calls the ordinal "printed". Three chapter headings still use 教材第…页.
                # Only volume.json records whether the original actually has a printed footer.
                ordinal = int(p['printed'])
                if ordinal in OPENERS:
                    self.assertNotIn(ordinal, openers)
                    openers[ordinal] = code
                    self.assertNotIn('印刷第', live['location'])
                    self.assertIsNone(image['printed'])
                self.assertEqual(page_numbers(live), ('' if ordinal == 1 else p['printed'], p['image']))
        self.assertEqual(openers, OPENERS)
        self.assertFalse(unused)

    def test_bank_and_exact_standard_registration(self):
        ids, sections = set(), set()
        for p in self.rows:
            code, section = p['id'], p['section']
            self.assertEqual(p['status'], '同条登记', code)
            self.assertTrue(section.startswith('第四学段'), code)
            sections.add(section)
            _, printed, link = self.entries['数学', section]
            self.assertEqual(p['standardUrl'], link, code)
            base, page = link.split('#page=')
            self.assertEqual(int(page), printed + 3)
            self.assertEqual(self.sources[base]['pages'][page], printed)
            for field in ('basic', 'transfer'):
                self.assertEqual(len(p[field]), 1, code)
                qid = p[field][0]
                self.assertNotIn(qid, ids)
                ids.add(qid)
                q = self.bank[qid]
                self.assertEqual((q['topic'], q['transfer']), (p['topic'], field == 'transfer'), code)
                self.assertTrue(all(q[k].strip() for k in ('prompt', 'hint', 'feedback')), qid)
                self.assertIn(section, {s for _, s in self.direct[qid]}, qid)
        self.assertEqual((len(ids), len(sections)), (354, 23))

    def test_same_subject_and_cross_subject_routes(self):
        self.assertEqual(sum(bool(p['via']) for p in self.rows), 65)
        for p in self.rows:
            for route in ([p['same']], [p['via'], p['cross']] if p['via'] else [p['cross']]):
                current = p['topic']
                for key, name, year in route:
                    subject, title, grade = self.topics[key]
                    self.assertNotEqual(key, p['topic'])
                    self.assertIn(key, self.edges[current], p['id'])
                    self.assertEqual((name, year), (title, grade))
                    self.assertTrue(1 <= grade <= 9)
                    self.assertEqual(subject != '数学', key == p['cross'][0])
                    self.assertEqual(self.ordinary[key], {False, True})
                    current = key

    def test_topic_tasks_from_unit_aliases_and_additional_selectors(self):
        units, first = {}, {}
        for p in self.rows:
            topic = p['topic']
            first.setdefault(topic, p['id'])
            for code, kind, unit, _, _, _ in p.get('alternatives', []):
                if kind == '同单元参照':
                    self.assertEqual(unit, p['unit'])
                    self.assertNotIn(topic, units)
                    units[topic] = code
        self.assertEqual(len(units), 124)
        self.assertEqual(len(set(units.values())), 124)
        self.assertEqual(units[self.train['topic']], 'M1136')
        # For a topic with several selectors and no R726 unit alias use its first R729 selector.
        remaining = {topic: code for topic, code in first.items() if topic not in units}
        self.assertEqual((len(first), len(remaining)), (165, 41))
        math, extra = read(HERE / 'math.json'), read(HERE / 'extra.json')
        self.assertEqual(extra.keys(), set(remaining.values()))
        tasks = {topic: math[code] for topic, code in units.items()}
        tasks.update({topic: extra[code] for topic, code in remaining.items()})
        self.assertEqual(tasks.keys(), first.keys())
        prompts = {self.bank[q]['prompt'].strip() for p in self.rows for q in p['basic'] + p['transfer']}
        for topic, task in tasks.items():
            self.assertTrue(task['focus'].strip(), topic)
            for field in ('basic', 'transfer'):
                prompt, answer, feedback = task[field]
                self.assertTrue(all(s.strip() for s in (prompt, answer, feedback)), topic)
                self.assertNotIn(prompt.strip(), prompts, topic)
                prompts.add(prompt.strip())


if __name__ == '__main__':
    unittest.main()
