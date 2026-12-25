"""Verify R729 classroom cards and their live placements without archives or network access."""
from collections import Counter, defaultdict
import re
import unicodedata
import unittest
from urllib.parse import urldefrag, urlsplit

from grade_nine_routes import CONTENT, SOURCES, read
from grade_stage import english_use, reference_level
from page_reference import has_page, page_numbers


HERE = CONTENT.parent / 'handoff/R729'
SAMPLE = 'https://www.easethework.com/book/RJG9Xbook.html'
TRANSCRIPT = 'f689db61c6fc90d4389df1ad8378458b27e13958d6dd1fc2badc559dc9776e6f'
BATCHES = {
    'primary': (29, {'E3': 2, 'E5': 1, 'E6': 26, 'M6': 2}),
    'fltrp': (62, {'E7': 60, 'E8': 2}),
    'sample': (53, {'E9': 102}),
}


def normalized(text):
    return re.sub(r'[\W_]+', '', unicodedata.normalize('NFKC', text).casefold())


def suitable(subject, grade, section):
    if subject == '数学':
        return section.startswith(reference_level(subject, grade))
    if section == '附录 1 · 表 27 思维品质 · 7–9 年级':
        return 7 <= grade <= 9
    try:
        english_use(grade, section)
        return True
    except ValueError:
        return False


class ClassroomLessons(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.sources = read(HERE / 'sources.json')
        cls.lessons = {name: read(HERE / (name + '.json')) for name in BATCHES}
        cls.topics, cls.bank, cls.direct = {}, {}, defaultdict(set)
        cls.actions = {g: item for lessons in cls.lessons.values() for item in lessons for g in item['groups']}
        cls.prompts = {normalized(item[k][0]) for item in cls.actions.values() for k in ('basic', 'transfer')}
        keys = {r['topic'] for r in cls.sources.values()}
        cls.reused = set()
        files = [CONTENT / 'curriculum.json', *sorted((CONTENT / 'subjects').glob('english*.json')),
                 CONTENT / 'subjects/math.json']
        for path in files:
            data = read(path)
            cls.topics.update((t['id'], t) for t in data['topics'] if t['id'] in keys)
            for q in data['questions']:
                if normalized(q['prompt']) in cls.prompts:
                    cls.reused.add(q['id'])
                if q['topic'] in keys and not q.get('preview'):
                    cls.bank[q['id']] = q
        for subject, (name, code) in SOURCES.items():
            for row in read('standards/' + name + '.json')[code]:
                enrolled = keys.intersection(row['topics'])
                if not enrolled or not row['outcome'].strip():
                    continue
                for qid in row['questions']:
                    q = cls.bank.get(qid)
                    if q and q['topic'] in enrolled and cls.topics[q['topic']]['subject'] == subject:
                        cls.direct[qid].add(row['section'])

    def book(self, code):
        r = self.sources[code]
        return self.topics[r['topic']]['editions'][r['index']]

    def test_placement_codes_and_covered_grades(self):
        # IDs continue each subject/year separately, in catalog order. An early
        # placement must use the book's year even when its topic starts later.
        totals = read(HERE.parent / 'R727/pages-state.json')['totals']
        counts = {prefix + str(y): n for subject, prefix in [('英语', 'E'), ('数学', 'M')]
                  for y, n in enumerate(totals[subject], 1)}
        reverse = {(r['topic'], r['index']): g for g, r in self.sources.items()}
        self.assertEqual(len(reverse), 195)
        self.assertEqual(len(self.sources), 195)
        self.assertEqual(len(self.topics), 75)
        for key, topic in self.topics.items():
            self.assertIn(topic['grade'], range(1, 10))
            for i, book in enumerate(topic['editions']):
                code = reverse.pop((key, i), None)
                if code is None:
                    continue
                grade = self.sources[code]['grade']
                self.assertEqual(book.get('grade', topic['grade']), grade, code)
                prefix = ('E' if topic['subject'] == '英语' else 'M') + str(grade)
                counts[prefix] += 1
                self.assertEqual(code, f'{prefix}-{counts[prefix]:04d}')
                self.assertEqual(book.get('band', '小学' if grade <= 6 else '初中'), '小学' if grade <= 6 else '初中')
                self.assertTrue(book['chapter'] and book['location'] and book['unit'])
        self.assertFalse(reverse)

    def test_cards_are_distinct_complete_and_partition_the_index(self):
        groups, titles = [], set()
        for name, (count, by_grade) in BATCHES.items():
            lessons = self.lessons[name]
            self.assertEqual(len(lessons), count)
            self.assertEqual(Counter(g.split('-')[0] for item in lessons for g in item['groups']), by_grade)
            for item in lessons:
                with self.subTest(name=name, title=item['title']):
                    self.assertEqual(set(item), {'title', 'focus', 'basic', 'transfer', 'groups'})
                    self.assertTrue(item['title'].strip() and item['focus'].strip())
                    titles.add(item['title'])
                    codes = item['groups']
                    groups.extend(codes)
                    self.assertEqual(len({(self.sources[g]['topic'], self.sources[g]['grade']) for g in codes}), 1)
                    for mode in ('basic', 'transfer'):
                        prompt, answer, feedback = item[mode]
                        self.assertTrue(all(isinstance(x, str) and x.strip() for x in item[mode]))
                        self.assertGreaterEqual(len(prompt), 20)
                        self.assertGreaterEqual(len(feedback), 8)
                        self.assertNotEqual(normalized(answer), normalized(feedback))
                        self.assertNotRegex(prompt, r'见上题|上一题|同上|根据上文|参照课本|如图所示|听录音|播放音频|https?://')
                        self.assertNotRegex(' '.join(item[mode]), r'待补|待编|略答|答案略|TODO|(?:english|math)\.[a-z-]+\.')
        self.assertCountEqual(groups, list(self.sources))
        self.assertEqual(len(titles), 144)
        self.assertEqual(len(self.prompts), 288)
        self.assertFalse(self.reused)

    def test_original_pair_and_common_compulsory_entry(self):
        all_ids, review = set(), set()
        for code, r in self.sources.items():
            with self.subTest(code=code):
                topic = self.topics[r['topic']]
                basic, transfer = self.book(code)['diagnostic_questions']
                all_ids.update((basic, transfer))
                for qid, mode in [(basic, False), (transfer, True)]:
                    q = self.bank[qid]
                    self.assertEqual(q['topic'], r['topic'])
                    self.assertEqual(bool(q.get('transfer')), mode)
                    self.assertTrue(q['feedback'].strip())
                common = self.direct[basic] & self.direct[transfer]
                self.assertTrue(common)
                if not any(suitable(topic['subject'], r['grade'], s) for s in common):
                    # A review of a lower level is not a grade-specific target.
                    self.assertLess(topic['grade'], r['grade'])
                    self.assertTrue(any(suitable(topic['subject'], topic['grade'], s) for s in common))
                    review.add(code)
        self.assertEqual(review, {'E7-10437', *(f'E9-{i}' for i in range(11949, 11955))})
        self.assertEqual(len(all_ids), 324)

    def test_source_urls_and_checksums(self):
        digests = {}
        for code, r in self.sources.items():
            with self.subTest(code=code):
                self.assertTrue(r['scope'].strip())
                urls = [s['url'] for s in r['sources']]
                self.assertEqual(len(set(urls)), len(urls))
                if ref := self.book(code).get('reference'):
                    self.assertIn(ref, urls)
                for source in r['sources']:
                    url, digest = source['url'], source['sha256']
                    self.assertRegex(url, r'^https://[^/\s]+/\S+$')
                    self.assertRegex(digest, r'^[a-f0-9]{64}$')
                    self.assertEqual(digests.setdefault(urldefrag(url).url, digest), digest)
                    if 'pdf' in source:
                        self.assertEqual(urlsplit(url).fragment, 'page=' + str(source['pdf']))
                    if 'image' in source:
                        self.assertTrue(url.endswith(f"/image/{source['image']}.jpg"))
                    if 'printed' in source:
                        self.assertGreater(source['printed'], 0)
        self.assertEqual(len(digests), 111)
        self.assertEqual(len(set(digests.values())), 111)

    def test_primary_evidence_boundaries_and_math_answers(self):
        kinds = Counter()
        for lesson in self.lessons['primary']:
            for code in lesson['groups']:
                r, book = self.sources[code], self.book(code)
                kinds[r['kind']] += 1
                self.assertFalse(has_page(book), code)
                roles = {s['kind'] for s in r['sources']}
                if book['volume'] == '六年级下册':
                    self.assertTrue({'书影封面', '书影目录'} <= roles)
                    self.assertNotIn('学生教材原图', roles)
                    self.assertEqual('出版社试教文章' in roles, r['kind'] == '试教延伸')
                    samples = {s['printed'] for s in r['sources'] if s['kind'] == '书影样张'}
                    self.assertTrue(samples <= set(range(2, 8)))
                    if r['kind'] == '样张不含目标':
                        self.assertEqual(samples, set(range(2, 8)))
                else:
                    pages = {s['printed'] for s in r['sources'] if s['kind'] in ('学生教材原图', '学生教材PDF')}
                    expected = {'E3-3905': {30}, 'E3-3906': {54}, 'E5-4014': {56, 73}, 'E6-7092': {54, 20},
                                'M6-0777': {26, 40}, 'M6-0778': {26, 40}}
                    self.assertEqual(pages, expected[code])
        self.assertEqual(kinds, {'目录拓展': 12, '试教延伸': 11, '同册同题': 2, '本册跨单元': 2,
                                 '样张不含目标': 2, '拓展网页': 2})
        math = self.actions['M6-0777']
        self.assertIs(math, self.actions['M6-0778'])
        share = 84 // (2 + 3 + 7)
        self.assertIn(f'每份{share}株', math['basic'][1])
        self.assertIn(f'{3 * share}株', math['basic'][1])
        share = (96 - 12) // (4 + 3)
        self.assertIn(f'{3 * share + 6}枚', math['transfer'][1])
        self.assertIn(f'12＋{4 * share}＋{3 * share + 6}＝{96 + 6}', math['transfer'][1])

    def test_promoted_pages_and_verb_forms(self):
        changes = {(r['topic'], r['index']): r for r in read(HERE / 'changes.json')}
        self.assertEqual(len(changes), 62)
        forms = dict(zip('lay lead leave lie lose mean mistake pay ride ring rise'.split(),
                         'laid led left lay lost meant mistook paid rode rang rose'.split(), strict=True))
        for item in self.lessons['fltrp']:
            code, = item['groups']
            r, book = self.sources[code], self.book(code)
            change = changes.pop((r['topic'], r['index']))
            source, = r['sources']
            self.assertEqual((source['kind'], source['url'], source['printed'], source['sha256']),
                             ('点读版公开书影', book['reference'], change['printed'], change['sha256']))
            self.assertEqual(page_numbers(book)[0], str(source['printed']))
            self.assertTrue(has_page(book))
            self.assertFalse(has_page(dict(book, **change['before'])))
            self.assertEqual({field: book[field] for field in change['after']}, change['after'])
            if book['chapter'].startswith('字母表 · '):
                word = book['chapter'].split(' · ')[-1]
                self.assertIn(word.lower(), ' '.join(item['basic']).lower(), code)
            if 'diagnostic_questions' in change['after']:
                old = change['before']['diagnostic_questions']
                now = book['diagnostic_questions']
                self.assertEqual(len(set(old) & set(now)), 1)
                word = book['chapter'].split(' · ')[-1]
                self.assertEqual(item['basic'][1].lower().strip('。.'), forms.pop(word))
        self.assertFalse(changes or forms)
        self.assertEqual({g for g, r in self.sources.items() if r['kind'] == '同词拓展'},
                         {'E7-10393', 'E7-10407', 'E7-10415'})

    def test_transcript_and_book_images_are_separate(self):
        positions, images, renamed = {}, set(), 0
        for item in self.lessons['sample']:
            for code in item['groups']:
                r, book = self.sources[code], self.book(code)
                self.assertEqual((r['kind'], book['name']), ('公开样本', '人教版初中英语（九下公开样本）'))
                self.assertFalse(has_page(book))
                text, image, *extra = r['sources']
                self.assertEqual(text, dict(kind='公开转录', url=SAMPLE + '#' + r['fragment'], sha256=TRANSCRIPT))
                self.assertEqual(positions.setdefault(r['fragment'], r['line']), r['line'])
                self.assertGreater(r['line'], 0)
                self.assertEqual(image['kind'], '同题书影')
                self.assertEqual(image['changed'], image['chapter'] != book['chapter'])
                renamed += int(image['changed'])
                images.add(image['url'])
                match, = [e for e in self.topics[r['topic']]['editions']
                          if e['name'] == '人教版初中英语（新教材）' and e['volume'] == book['volume']
                          and e.get('reference') == image['url'] and e.get('chapter') == image['chapter']
                          and e.get('diagnostic_questions') == book['diagnostic_questions']]
                self.assertEqual(page_numbers(match)[0], str(image['printed']))
                if code == 'E9-11853':
                    neighbor, = extra
                    self.assertEqual((neighbor['kind'], neighbor['printed'], image['printed']), ('邻页补证', 82, 83))
                    self.assertEqual(neighbor['sha256'], '0d0791d68a8580f824b8340525b61c44919c9040976dbee238488d7304484ada')
                else:
                    self.assertFalse(extra)
        self.assertEqual((len(positions), len(set(positions.values())), len(images), renamed), (80, 80, 77, 19))


if __name__ == '__main__':
    unittest.main()
