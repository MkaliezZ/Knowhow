"""Keep the 21 R749 priority checks separate from verified textbook pages."""
import hashlib
import json
from pathlib import Path
import re
import unittest


HANDOFF = Path(__file__).resolve().parents[1] / 'handoff'
IDS = ['V109'] + [f'V{i}' for i in range(224, 244)]


def read(name):
    return json.loads((HANDOFF / name).read_bytes())


def identity(source):
    return source['url'], source['sha256']


class PriorityEvidence(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.record = read('R749/priority.json')
        cls.sources = cls.record['sources']
        cls.samples = read('R745/samples.json')
        cls.original = [r for r in read('R748/remaining.json') if r['id'] in IDS]

    def test_still_pending(self):
        self.assertEqual([r['id'] for r in self.original], IDS)
        pending = [r for r in read('R749/remaining.json') if r['id'] in IDS]
        self.assertEqual(pending, self.original)

    def test_original_pairs_and_source_keys(self):
        items = self.record['items']
        self.assertEqual([r['id'] for r in items], IDS)
        math, = [r for r in read('R689/math-web.json') if r['topic'] == 'math.ratio-allocation']
        english = {r['id']: r for r in read('R741/english.json')}
        activities = {r['id']: r for r in read('R710/pep-review.json')}
        self.assertEqual(set(english), set(IDS[1:]))
        for old, row in zip(self.original, items):
            with self.subTest(code=old['id']):
                for field in ('topic', 'subject', 'edition', 'volume'):
                    self.assertEqual(row[field], old[field])
                self.assertIsNone(row['printed'])
                self.assertGreater(len(row['reason'].strip()), 15)
                proof, = old['sources']
                self.assertEqual(proof['url'], old['reference'])
                if row['id'] == 'V109':
                    self.assertEqual(old['kind'], 'web')
                    self.assertEqual(identity(self.sources['M1']), identity(proof))
                    self.assertEqual((math['reference'], math['sha256']), identity(proof))
                    self.assertEqual((row['topic'], row['topic_grade']), (math['topic'], math['grade']))
                    self.assertEqual(row['questions'], math['questions'])
                    self.assertEqual(row['sources'], ['M1', 'M2', 'M3', 'M4'])
                    continue
                self.assertEqual(old['kind'], 'sample')
                self.assertEqual(identity(self.sources['S0']), identity(proof))
                alt = english[row['id']]
                self.assertEqual(row['topic_grade'], alt['topic_grade'])
                self.assertEqual(row['questions'], alt['pair'])
                self.assertTrue(set(row['questions']).isdisjoint(alt['questions']))
                self.assertIs(alt['counts_as_target_page'], False)
                code = old['reason'].split()[0]
                self.assertEqual(row['activity'], code)
                self.assertEqual(activities[code]['topic'], row['topic'])
                self.assertIn(row['questions'], activities[code]['existing_pairs'])
                # Match the original comparison pages plus the additional action map.
                header = old['reason'].split('。', 1)[0]
                sources = ['S3'] + ['B' + p for p in re.findall(r'[2-7]', header.split('样本')[1])]
                if row['id'] == 'V235':
                    sources.append('B7')
                if row['id'] in ('V230', 'V231', 'V236'):
                    sources.append('P5')
                if row['id'] in ('V225', 'V237'):
                    sources.append('O5')
                self.assertEqual(row['sources'], sources)
        self.assertEqual(len({q for r in items for q in r['questions']}), 42)

    def test_source_identities(self):
        previous = self.samples['sources']
        reused = dict(zip(('C0', 'C1', 'C2', 'C3', 'C4', 'O1', 'P1', 'P3', 'S0'), previous[:9]))
        reused.update(zip(('S1', 'S2', 'S3'), previous[12:15]))
        reused.update((f'B{i}', previous[14 + i]) for i in range(2, 8))
        for key, source in reused.items():
            self.assertEqual(identity(self.sources[key]), identity(source), key)
        new = {key: identity(self.sources[key])
               for key in ('M2', 'M3', 'M4', 'O3', 'O5', 'U3', 'P2', 'P4', 'P5')}
        # Bind each new source key to both the observed URL and response hash.
        self.assertEqual(hashlib.sha256(json.dumps(new, sort_keys=True).encode()).hexdigest(),
                         'a155cdd331d37baef70c28859b5bd993566bb54d82837d4153331cb0b28efe59')
        self.assertEqual(set(self.sources), set(reused) | set(new) | {'M1'})
        for key, source in self.sources.items():
            self.assertEqual(set(source), {'url', 'sha256', 'locator', 'printed'})
            self.assertTrue(source['url'].startswith('https://'))
            self.assertRegex(source['sha256'], r'^[0-9a-f]{64}$')
            self.assertTrue(source['locator'].strip())
            self.assertEqual(source['printed'], int(key[1:]) if key.startswith('B') else None)

    def test_platform_editions_and_sample_boundary(self):
        catalog = self.record['catalog']
        self.assertEqual(catalog['module_version'], self.samples['module_version'])
        self.assertEqual(catalog['total'], 3563)
        self.assertEqual(catalog['primary_english_grade6_lower'], self.samples['matches'])
        self.assertEqual(catalog['pep_lower_id'], self.samples['pep_id'])
        books = catalog['pep_comparison']
        self.assertEqual([(r['part'], r['ordinal'], r['volume']) for r in books],
                         [(100, 173, '上册'), (100, 174, '下册'), (103, 446, '上册')])
        upper, lower, other = books
        self.assertEqual(lower['id'], catalog['pep_lower_id'])
        self.assertEqual(other['id'], '1bdff68f-4558-272a-ef0c-bd2b9558f6a5')
        self.assertEqual(upper['edition'], lower['edition'])
        self.assertNotEqual(other['edition'], lower['edition'])
        self.assertIn('三年级起点', lower['title'])
        for key in ('O1', 'O3', 'O5', 'U3'):
            book = upper if key == 'U3' else lower
            self.assertIn('/' + book['id'] + '.t/', self.sources[key]['url'])
            self.assertTrue(self.sources[key]['url'].endswith('/image/' + key[1:] + '.jpg'))
        self.assertIn('2013', self.sources['O1']['locator'])
        self.assertIn('2024', self.sources['S1']['locator'])
        self.assertRegex(self.sources['O5']['locator'], r'Then and now.*Unit 4.*32')
        self.assertRegex(self.sources['S3']['locator'], r'Then and now.*Unit 3.*26')


if __name__ == '__main__':
    unittest.main()
