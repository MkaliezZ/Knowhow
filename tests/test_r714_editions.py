"""Keep Grade 6 classroom work separate from scored questions and absent editions."""
import copy
import hashlib
import io
import json
import runpy
import unittest
from zipfile import ZipFile

from export_grade_practice import (CONTENT, curriculum_entries, edition_practice, read,
                                   write_edition_practice)

HERE = CONTENT.parent / 'handoff/R714'
VERIFY = runpy.run_path(str(HERE / 'verify.py'))
BOOK = HERE / 'Knowhow-R714-grades-1-9.zip'
BUNDLE = HERE / 'Knowhow-R714-handoff.zip'


class EditionPractice(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.cards = read('practice/grade-six-edition-practice.json')
        cls.originals = read('practice/english-six-lower-activities.json')
        cls.entries = curriculum_entries()
        levels, titles, links = {}, {}, {}
        wanted = {c[k] for c in cls.cards for k in ('topic', 'same', 'cross')}
        for path in [CONTENT / 'curriculum.json', *sorted((CONTENT / 'subjects').glob('*.json'))]:
            data = read(path)
            for t in data['topics']:
                if t['id'] in wanted:
                    levels[t['id']] = (t['subject'], t['grade'])
                    titles[t['id']] = t['title']
            for link in data['links']:
                a, b = link['prerequisite'], link['unlocks']
                if a in wanted and b in wanted and link['reason'].strip():
                    links.setdefault(frozenset((a, b)), link['reason'])
        cls.data = None, titles, links, None, levels

    def rows(self, cards):
        return list(edition_practice(cards, self.originals, self.data, self.entries))

    def test_book_and_supplement_preserve_every_prior_sheet(self):
        state = read(HERE / 'state.json')
        self.assertEqual(VERIFY['digest'](BOOK), state['sha256'][BOOK.name])
        VERIFY['verify'](BUNDLE, BOOK, HERE.parent / 'R713/Knowhow-R713-grades-1-9.zip')

    def test_live_export_matches_published_work(self):
        self.assertEqual(self.cards, read(HERE / 'cards.json'))
        # R718 and R720 appended the new exercises' goals to the project summaries.
        # Reconstruct the earlier text without changing the live export or the archive.
        entries = copy.deepcopy(self.entries)
        goals = {t['id']: t['goal'] for t in read('subjects/english-primary.json')['topics']}
        sections = {card['section'] for card in self.cards}
        additions = read(HERE.parent / 'R718/english.json') + read(HERE.parent / 'R720/six.json')
        for page in reversed(additions):
            if page['section'] in sections:
                entry = entries['英语', page['section']]
                goal = goals[page['topic']]
                self.assertTrue(entry[0].endswith(goal))
                entry[0] = entry[0].removesuffix(goal)
        output = io.BytesIO()
        with ZipFile(output, 'w') as z:
            write_edition_practice(z, self.data, entries)
        with ZipFile(output) as z, ZipFile(BUNDLE) as released:
            self.assertEqual(set(z.namelist()), VERIFY['SHEETS'])
            for name in z.namelist():
                self.assertEqual(z.read(name), released.read(name))

    def test_source_identity_and_printed_page(self):
        pages = [c['page'] for c in self.cards]
        self.assertEqual([p['printed'] for p in pages],
                         [16, 22, 30, 11, 83, 48, 38, 95, 76, 35, 16, 71, 46, 34, 20, 56, 42, 23, 80, 55, 40])
        self.assertEqual([int(p['reference'].split('/')[-1][:-4]) for p in pages],
                         [25, 28, 36, 18, 89, 54, 44, 96, 81, 41, 22, 76, 52, 39, 25, 63, 48, 32, 86, 56, 45])
        self.assertEqual(len({p['sha256'] for p in pages}), 21)
        for page in pages:
            self.assertIn(page['reader'].split('contentId=')[1][:36], page['reference'])
        snapshot = json.dumps(pages, sort_keys=True).encode()
        self.assertEqual(hashlib.sha256(snapshot).hexdigest(),
                         '57ecaa91b521f94a0f2d70ed797dc24f0c97529ac30d5df100a7a1371a202969')

    def test_every_unresolved_english_topic_has_a_distinct_task(self):
        gaps = read(HERE.parent / 'R712/pep-review.json')
        self.assertEqual([(c['id'].replace('6X', '6B'), c['topic']) for c in self.cards[:-1]],
                         [(r['id'], r['topic']) for r in gaps])
        self.assertEqual(self.cards[-1]['topic'], 'math.ratio-allocation')
        self.assertEqual(self.rows(self.cards), self.rows(self.cards[::-1]))

    def test_grade_and_scope_exceptions(self):
        for _, task, key in self.rows(self.cards):
            code = task[0]
            self.assertEqual(key[6:8], [{'EN6X-15': 7, 'EN6X-18': 5}.get(code, 6), 6])
            self.assertEqual((task[2], task[4]), ('', ''))
            self.assertLessEqual(max(key[21], key[26]), 6)
            self.assertEqual(bool(key[14]), code == 'EN6X-18')
            self.assertEqual(bool(key[15]), code == 'MA6X-01')
        self.assertIn('met / planted / went', self.cards[14]['transfer'])
        self.assertIn('五年级', self.cards[17]['observation'])

    def test_reject_relabelled_sources_or_grade(self):
        for index, field, value in [(14, 'topic_grade', 6), (17, 'topic_grade', 6), (4, 'grade', 7),
                                    (1, 'section', '三级 表10 词汇知识 1'), (18, 'review_reference', 'wrong')]:
            changed = copy.deepcopy(self.cards)
            changed[index][field] = value
            with self.subTest(index=index, field=field), self.assertRaises(ValueError):
                self.rows(changed)
        for update in [{'edition': '人教版 PEP（三年级起点·新教材）', 'volume': '六年级下册'},
                       {'volume': '七年级上册'}, {'printed': 0}, {'sha256': ''}, {'reference': ''}]:
            changed = copy.deepcopy(self.cards)
            changed[0]['page'].update(update)
            with self.subTest(update=update), self.assertRaises(ValueError):
                self.rows(changed)

    def test_reject_wrong_peers_and_incomplete_work(self):
        for field, value in [('cross', self.cards[0]['same']), ('same', self.cards[0]['cross']),
                             ('same', self.cards[14]['topic']), ('cross', self.cards[6]['cross']),
                             ('basic', self.cards[2]['transfer']), ('transfer_model', ''), ('rubric', '')]:
            changed = copy.deepcopy(self.cards)
            changed[0][field] = value
            with self.subTest(field=field), self.assertRaises(ValueError):
                self.rows(changed)
        for cards in (self.cards[:-1], self.cards + self.cards[:1], self.cards[:-1] + self.cards[:1]):
            with self.assertRaises(ValueError):
                self.rows(cards)


if __name__ == '__main__':
    unittest.main()
