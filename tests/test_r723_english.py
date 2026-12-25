"""Offline checks for the R723 English chapter selections, including the retained sources."""
from collections import Counter
from hashlib import sha256
import json
import re
import unittest
from urllib.parse import parse_qs, urlsplit

from export_grade_practice import curriculum_entries, shared_rows, standard_rows
from grade_nine_routes import CONTENT, read


BATCH = CONTENT.parent / 'handoff/R723'
SOURCES = '0ccaaf6cc1632ccb627a02a1775b37098bcee9ffe5fbcbf1c29247d89771f20b'
ANSWERS = 'c002bb174b0409daa32ec0cf4f1d4932ac2f7559ad341d40e0390a6800874b34'


def digest(data):
    return sha256(json.dumps(data, sort_keys=True, separators=(',', ':')).encode()).hexdigest()


def page(entry):
    bounds = re.search(r'第\s*(\d+)(?:\s*[—–]\s*(\d+))?\s*页', entry['location'])
    return int(bounds[1]), int(bounds[2] or bounds[1])


def chapter_ids(topic, selection):
    """Exact chapters with questions override unit and ordinary pools in diagnosis.rs."""
    grade = selection['grade']
    band = '小学' if grade <= 6 else '初中'
    ids = set()
    for entry in topic['editions']:
        if any(entry.get(k) != selection[k] for k in ('name', 'volume', 'chapter')):
            continue
        level = entry.get('grade', topic['grade'])
        low, high = entry.get('grade_range', (level, level))
        if low <= grade <= high and entry.get('band', band) == band:
            ids.update(entry.get('diagnostic_questions', []))
    return ids


class EnglishChapters(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = sorted(read(BATCH / 'english.json'), key=lambda r: r['index'])
        keys = {r['topic'] for r in cls.rows}
        ids = {i for r in cls.rows for i in r['current']['diagnostic_questions']}
        cls.topics, cls.bank = {}, {}
        for path in [CONTENT / 'curriculum.json', *sorted((CONTENT / 'subjects').glob('english*.json'))]:
            data = read(path)
            cls.topics.update((t['id'], t) for t in data['topics'] if t['id'] in keys)
            cls.bank.update((q['id'], q) for q in data['questions'] if q['id'] in ids)
        cls.evidence = standard_rows(cls.bank, {k: ['英语'] for k in keys})
        cls.sources = curriculum_entries()

    def test_catalog_and_source_identity(self):
        self.assertEqual((len(self.rows), len(self.topics)), (80, 68))
        self.assertEqual(Counter(r['current']['grade'] for r in self.rows), {6: 2, 7: 7, 8: 60, 9: 11})
        self.assertEqual(len({r['sha256'] for r in self.rows}), 76)
        self.assertEqual(digest([(r['index'], r['topic'], r['original'], r['sha256'])
                                 for r in self.rows]), SOURCES)
        for r in self.rows:
            with self.subTest(index=r['index']):
                old, entry, donor = r['original'], r['current'], r['donor']
                topic = self.topics[r['topic']]
                self.assertTrue(r['evidence'].strip() and r['follow_up'].strip())
                self.assertFalse(old.get('diagnostic_questions'))
                self.assertEqual(topic['subject'], '英语')
                self.assertLessEqual(topic['grade'], entry['grade'])
                self.assertIn(donor, topic['editions'])
                self.assertNotIn(old, topic['editions'])
                self.assertEqual(topic['editions'].count(entry), 1)
                changes = {'diagnostic_questions': donor['diagnostic_questions']}
                if r['index'] in {20891, 21065, 21462, 29951, 31370, 42856}:
                    self.assertNotEqual(entry['location'], old['location'])
                    self.assertEqual(page(entry), page(old))
                    changes['location'] = entry['location']
                if r['index'] == 32599:
                    changes['chapter'] = 'Irregular Verbs · 第130页'
                self.assertEqual(entry, dict(old, **changes))
                self.assertEqual(donor['grade'], entry['grade'])
                if r['index'] == 27262:
                    self.assertEqual((donor['name'], donor['volume']), ('Knowhow 义教英语课标补充', '七至九年级'))
                    self.assertIn('译林版初中英语（新教材）八年级下册印刷第56页', donor['location'])
                else:
                    self.assertEqual((entry['name'], entry['volume']), (donor['name'], donor['volume']))
                # The two-page school letter points to the writing page on the right.
                target = page(entry)[1] if r['index'] == 10111 else page(entry)[0]
                self.assertEqual(page(donor)[0], target)
                source = entry['reference']
                if r['index'] == 42856:
                    self.assertEqual(source, 'https://ncert.nic.in/textbook/pdf/fepr101.pdf#page=14')
                    self.assertEqual(source, donor['reference'])
                    self.assertEqual(target, 14)
                else:
                    self.assertRegex(source, r'^https://r[123]-ndr\.ykt\.cbern\.com\.cn/.+/transcode/image/\d+\.jpg$')
                    # Preserve the asset, revision and image number. Only the CDN host may differ.
                    self.assertEqual(source.partition('.ykt.')[2], donor['reference'].partition('.ykt.')[2])
                    self.assertEqual(parse_qs(urlsplit(entry['reader']).query)['contentId'],
                                     parse_qs(urlsplit(donor['reader']).query)['contentId'])
                    offset = {'译林': 1, '冀教': 7, '人教': 9}[entry['name'][:2]]
                    self.assertEqual(int(source.rsplit('/', 1)[1][:-4]), target + offset)

    def test_exact_chapter_pools_and_answers(self):
        self.assertEqual(len(self.bank), 140)
        self.assertEqual(Counter(q['type'] for q in self.bank.values()), {'choice': 137, 'text': 3})
        answers, exclusive, audio = [], {}, set()
        for r in self.rows:
            with self.subTest(index=r['index']):
                placement = r['current']
                ids = placement['diagnostic_questions']
                self.assertEqual(len(ids), 2)
                self.assertEqual(chapter_ids(self.topics[r['topic']], placement), set(ids))
                for transfer, qid in enumerate(ids):
                    q = self.bank[qid]
                    self.assertFalse(q.get('preview'))
                    self.assertEqual((q['topic'], bool(q.get('transfer'))), (r['topic'], bool(transfer)))
                    if q.get('textbook_only'):
                        exclusive.setdefault(r['index'], set()).add(transfer)
                    if q.get('audio'):
                        self.assertEqual((CONTENT / 'audio' / q['audio']).read_bytes()[:4], b'RIFF')
                        audio.add(r['index'])
        self.assertEqual(exclusive, {43520: {0, 1}, 27262: {0}, 42856: {0}})
        self.assertEqual(audio, {553, 39781, 21919, 32870})
        self.assertEqual(sum(bool(q.get('audio')) for q in self.bank.values()), 8)
        for qid, q in sorted(self.bank.items()):
            self.assertTrue(q['prompt'].strip())
            if q['type'] == 'choice':
                self.assertTrue(0 <= q['correct'] < len(q['options']))
                answers.append((qid, q['options'][q['correct']]))
            else:
                self.assertTrue(all(s.strip() for s in q['accepted']))
                answers.append((qid, q['accepted']))
        self.assertEqual(digest(answers), ANSWERS)

    def test_registered_evidence(self):
        # The topic and both selected IDs must occur together in one outcome.
        align = read(BATCH / 'align.json')
        by_index = {row['index']: row for row in align}
        self.assertEqual(len(by_index), 28)
        self.assertEqual(len(align), len(by_index))
        self.assertLessEqual(by_index.keys(), {r['index'] for r in self.rows})
        self.assertEqual(len({a['section'] for a in align}), 20)
        self.assertEqual(len({(a['section'], i) for a in align for i in a['missing']}), 35)
        for r in self.rows:
            with self.subTest(index=r['index']):
                ids = r['current']['diagnostic_questions']
                shared = {name for _, name in shared_rows(self.evidence, *ids)}
                self.assertTrue(shared, ids)
                if r['index'] in by_index:
                    item = by_index[r['index']]
                    self.assertEqual((item['topic'], item['diagnostic_questions']), (r['topic'], ids))
                    self.assertIn(item['section'], shared)
                    self.assertTrue(item['missing'] and set(item['missing']) <= set(ids))
                for title in shared:
                    outcome, printed, direct = self.sources['英语', title]
                    self.assertTrue(outcome.strip())
                    self.assertTrue(direct.endswith(f'#page={printed + 3}'))


if __name__ == '__main__':
    unittest.main()
