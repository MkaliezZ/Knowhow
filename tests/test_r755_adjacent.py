"""Check the six additional science page reviews without awarding page coverage."""
import json
from pathlib import Path
import unittest


HANDOFF = Path(__file__).resolve().parents[1] / 'handoff'
ROWS = json.loads((HANDOFF / 'R755/adjacent.json').read_bytes())
EXCLUDED = {r['id']: r for r in json.loads((HANDOFF / 'R754/primary.json').read_bytes())['excluded']}
PENDING = {r['id']: r for r in json.loads((HANDOFF / 'R754/remaining.json').read_bytes())}

# Printed pages, PDF leaves and the evidence still needed for each topic.
EXPECTED = {
    'V180': ([3, 4, 5, 6, 7, 8], [5, 6, 7, 8, 9, 10], '固定植株'),
    'V181': ([18, 19, 20, 21], [21, 22, 23, 24], '筛孔'),
    'V183': ([55, 56, 57, 60, 62], [58, 59, 60, 63, 65], '背面'),
    'V186': ([19, 20, 21, 35], [22, 23, 24, 38], '实心'),
    'V187': ([19, 20, 21, 35], [22, 23, 24, 38], '敞槽'),
    'V188': ([15, 16, 23], [17, 18, 25], '反射'),
}
EDITION = {
    '一年级下册': (2, '2017年10月第1版'),
    '三年级上册': (1, '2019年审核通过'),
    '二年级上册': (1, '审定2018'),
    '二年级下册': (2, '2018年8月第1版'),
}


class AdjacentPages(unittest.TestCase):
    def test_same_topics_and_editions_still_pending(self):
        self.assertCountEqual([r['id'] for r in ROWS], list(EXPECTED))
        for row in ROWS:
            code = row['id']
            with self.subTest(code=code):
                old, pending = EXCLUDED[code], PENDING[code]
                for field in ('topic', 'title', 'topic_grade', 'grade', 'name', 'volume', 'book', 'format'):
                    self.assertEqual(row[field], old[field], field)
                self.assertEqual((row['topic'], row['name'], row['volume']),
                                 (pending['topic'], pending['edition'], pending['volume']))
                self.assertEqual(pending['kind'], 'partial')
                self.assertIs(old['counts_as_textbook_page'], False)
                self.assertIs(row['counts_as_original'], False)
                self.assertIn(EXPECTED[code][2], row['reason'])
                leaf, note = EDITION[row['volume']]
                self.assertIn(note, row['edition_note'])
                base = pending['sources'][0]['url'].split('#')[0]
                self.assertEqual(row['edition_url'], f'{base}#page={leaf}')

    def test_additional_pages_point_into_the_same_pdf(self):
        unique = set()
        for row in ROWS:
            code = row['id']
            with self.subTest(code=code):
                prior = EXCLUDED[code]['sources'] + PENDING[code]['sources']
                base, digest = prior[0]['url'].split('#')[0], prior[0]['sha256']
                self.assertRegex(digest, r'^[0-9a-f]{64}$')
                printed, leaves, _ = EXPECTED[code]
                self.assertTrue(set(printed).isdisjoint(s['printed'] for s in prior))
                self.assertEqual([(s['printed'], s['pdf']) for s in row['sources']],
                                 list(zip(printed, leaves, strict=True)))
                for source in prior + row['sources']:
                    self.assertEqual(source['sha256'], digest)
                    self.assertEqual(source['url'], f"{base}#page={source['pdf']}")
                    self.assertEqual(source['pdf'] - source['printed'], leaves[0] - printed[0])
                    self.assertTrue(source['locator'].strip())
                unique.update(s['url'] for s in row['sources'])
        # V186 and V187 review the same four pages for different questions.
        self.assertEqual(len(unique), 22)


if __name__ == '__main__':
    unittest.main()
