"""Offline checks for same-volume PE comparisons that leave the original pairs pending."""
import hashlib
import json
from pathlib import Path
import unittest

from r761_placements import before_r763


ROOT = Path(__file__).resolve().parents[1]
HANDOFF = ROOT / 'handoff'
ROWS = json.loads((HANDOFF / 'R756/sports.json').read_bytes())
PENDING = {r['id']: r for r in json.loads((HANDOFF / 'R754/remaining.json').read_bytes())}
# Printed pages, platform image offset, and missing evidence for the two original questions.
EXPECTED = {
    'V007': ([34, 35], 5, ('气体交换', '子宫')),
    'V008': ([38, 39, 40, 44, 45, 48], 5, ('退场边界', '连续回放')),
    'V009': ([80, 81, 82, 83, 84, 85, 140, 141, 142, 143, 144], 7, ('冷藏记录', '多人不适')),
}
# SHA-256 of the ordered, concatenated source-image digests, with no separators.
DIGESTS = {
    'V007': '68e148453403cd00f9786718802e034bc2d737754daab127ff3ad8229a70ae01',
    'V008': '2bdf154993c35092d657e1ccb8034750007c42dd4cbef952d55231bc848fed67',
    'V009': '2d5de6efe06b116dc3707003c1fba2fe7f91ad0abd33b6908d2823de39b0b780',
}


class SportsReview(unittest.TestCase):
    def test_original_topics_volumes_and_pairs_still_pending(self):
        self.assertCountEqual([r['id'] for r in ROWS], list(EXPECTED))
        catalogs = [json.loads((ROOT / 'content/subjects' / fn).read_bytes())
                    for fn in ('physical-education.json', 'physical-education-senior.json')]
        topics = {t['id']: t for c in catalogs for t in c['topics']}
        questions = {q['id']: q for c in catalogs for q in c['questions']}
        for row in ROWS:
            code = row['id']
            with self.subTest(code=code):
                old = PENDING[code]
                self.assertEqual((old['kind'], old['status']), ('partial', '正文依据不足'))
                self.assertIs(row['counts_as_original'], False)
                self.assertEqual((row['topic'], row['name'], row['volume'], row['reference']),
                                 (old['topic'], old['edition'], old['volume'], old['reference']))
                topic = topics[row['topic']]
                self.assertEqual((row['title'], row['topic_grade']), (topic['title'], topic['grade']))
                edition, = [e for e in before_r763(code, topic)
                            if (e['name'], e['volume']) == (row['name'], row['volume'])]
                self.assertEqual(edition['reference'], row['reference'])
                self.assertEqual(edition.get('grade'), row['grade'])
                self.assertFalse(edition.get('diagnostic_questions'))
                self.assertEqual(row['questions'], [row['topic'] + q for q in ('.q1', '.q2')])
                for qid, transfer in zip(row['questions'], (False, True), strict=True):
                    self.assertEqual(questions[qid]['topic'], row['topic'])
                    self.assertIs(questions[qid]['transfer'], transfer)
                for term in EXPECTED[code][2]:
                    self.assertIn(term, row['reason'])

    def test_same_platform_book_image_numbers_and_hashes(self):
        known = {}
        for rev in ('R703', 'R704'):
            name = rev + '/pe-sources.json'
            for s in json.loads((HANDOFF / name).read_bytes()):
                known[s['url']] = (name, s['sha256'])
        seen = set()
        for row in ROWS:
            code = row['id']
            with self.subTest(code=code):
                printed, offset, _ = EXPECTED[code]
                prior = PENDING[code]['sources']
                base = prior[0]['url'].rsplit('/', 1)[0]
                self.assertEqual([s['printed'] for s in row['sources']], printed)
                self.assertTrue(set(printed).isdisjoint(s['printed'] for s in prior))
                for s in row['sources']:
                    self.assertEqual(s['image'], s['printed'] + offset)
                    self.assertEqual(s['url'], f"{base}/{s['image']}.jpg")
                    self.assertNotIn(s['url'], seen)
                    seen.add(s['url'])
                    self.assertTrue(s['locator'].strip())
                    self.assertRegex(s['sha256'], r'^[a-f0-9]{64}$')
                    if s['url'] in known:
                        self.assertEqual((s['reuse'], s['sha256']), known[s['url']])
                    else:
                        self.assertNotIn('reuse', s)
                digests = ''.join(s['sha256'] for s in row['sources']).encode('ascii')
                self.assertEqual(hashlib.sha256(digests).hexdigest(), DIGESTS[code])
        self.assertEqual(len(seen.intersection(known)), 3)


if __name__ == '__main__':
    unittest.main()
