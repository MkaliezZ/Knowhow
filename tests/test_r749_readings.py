"""Offline checks for the four R749 teacher readings and their unresolved originals."""
import csv
from decimal import Decimal
import hashlib
import json
from pathlib import Path
import unittest

from r761_placements import before_r767

from page_reference import has_page


ROOT = Path(__file__).resolve().parents[1]
# Grade, reading type, (printed folio, PDF leaf), and printed standard pages.
EXPECTED = {
    'V033': (12, 'alternate', [(4, 10), (7, 13), (3, 9), (6, 12), (None, None)], [[59, 60]]),
    'V135': (8, 'alternate', [(1, 1), (2, 2), (None, None)], [[13]]),
    'V146': (11, 'web', [(None, None), (None, None)], [[7], [30]]),
    'V206': (6, 'alternate', [(126, 126), (66, 43), ('v–vi', 5), (None, None), (None, None)], [[12]]),
}
# Ordered URL and SHA-256 identities, including the original, supporting
# records and curriculum references. This check does not fetch live websites.
PROOFS = {
    'V033': '698132fe06c086d739b9adb0966dbc571d06bd6d0b1e353f7a36e439eead15eb',
    'V135': '078dc286271303db259eaba385dccbeff0b3332a2260c75e68d8e394bc066e88',
    'V146': '09d1afb3d76444bcf9e7ef304c0720b385dfce66bf89d8d0e204804661ab1ad1',
    'V206': '20a25e74ebcbcaeba2bacb5d7d11d47c830f83635face07972055dd6ac6b7975',
}


def read(path):
    return json.loads((ROOT / path).read_bytes())


def identity(source):
    return source.get('url') or source['reference'], source.get('sha256')


def pages(sources):
    return [(s['printed'], s['pdf']) for s in sources]


class TeacherReadings(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = {}
        for file in ('biology', 'chemistry', 'tides'):
            for r in read(f'handoff/R749/{file}.json'):
                if r['id'] in cls.rows:
                    raise ValueError(f"Duplicate reading {r['id']}")
                cls.rows[r['id']] = r

    def test_original_books_and_curriculum(self):
        self.assertEqual(self.rows.keys(), EXPECTED.keys())
        prior = [r for r in read('handoff/R748/remaining.json') if r['id'] in EXPECTED]
        current = [r for r in read('handoff/R749/remaining.json') if r['id'] in EXPECTED]
        self.assertEqual(current, prior)
        self.assertCountEqual([r['id'] for r in current], list(EXPECTED))
        indexed = set()
        for stem in ('biology', 'chemistry', 'science'):
            pack = read(f'content/subjects/{stem}.json')
            topics = {t['id']: t for t in pack['topics']}
            bank = {q['id']: q for q in pack['questions']}
            standards = read(f'content/standards/{stem}.json')
            for gap in current:
                if gap['topic'] not in topics:
                    continue
                key = gap['id']
                indexed.add(key)
                with self.subTest(code=key):
                    row, topic = self.rows[key], topics[gap['topic']]
                    original = row['original']
                    grade, kind, folios, standard_pages = EXPECTED[key]
                    self.assertEqual((row['topic'], row['topic_grade'], row['kind']), (topic['id'], grade, kind))
                    self.assertEqual((topic['grade'], topic['subject']), (grade, gap['subject']))
                    self.assertEqual(row['subject'], gap['subject'])
                    self.assertIs(row['counts_as_target_page'], False)
                    self.assertIsNone(original['printed'])
                    for field in ('edition', 'volume', 'reference'):
                        self.assertEqual(original[field], gap[field])
                    # The EIA article was fetched again. Preserve both snapshots.
                    if key == 'V033':
                        self.assertEqual(gap['sources'][0]['sha256'],
                                         '0d1a9a23c60ba2985118869e760347d67a699c2be01fa8b4fd971d7f51d28f6a')
                    else:
                        self.assertEqual(identity(original), identity(gap['sources'][0]))
                    records = [b for b in before_r767(key, topic) if b['name'] == gap['edition']
                               and b['volume'] == gap['volume']]
                    self.assertFalse(any(has_page(b) and b.get('diagnostic_questions') for b in records))
                    ids = original['questions']
                    self.assertEqual(sum(b['reference'] == gap['reference'] and b.get('diagnostic_questions', []) == ids
                                         for b in records), 1)
                    self.assertEqual([bank[q]['topic'] for q in ids], [row['topic']] * len(ids))
                    self.assertEqual([bool(bank[q].get('transfer')) for q in ids],
                                     [] if key == 'V206' else [False, True])
                    self.assertEqual(pages(row['sources']), folios)
                    refs = row['standards']
                    self.assertEqual([s['printed'] for s in refs], standard_pages)
                    for ref in refs:
                        clause, = [c for c in standards[ref['standard']] if c['section'] == ref['section']]
                        self.assertIn(row['topic'], clause['topics'])
                        self.assertTrue(set(ids) <= set(clause['questions']))
                        if key != 'V033':
                            self.assertEqual(ref['reference'], clause['reference'])
                        if 'printed_pages' in clause:
                            self.assertEqual(ref['printed'], clause['printed_pages'])
                    proof = [original] + row['sources']
                    for field in ('original_figures', 'standard_sources', 'monthly_sources'):
                        proof.extend(row.get(field, []))
                    for source in proof[1:]:
                        self.assertTrue(source['locator'].strip())
                        if source['pdf'] is not None:
                            self.assertTrue(source['url'].endswith(f"#page={source['pdf']}"))
                    digest = hashlib.sha256(json.dumps(list(map(identity, proof + refs))).encode()).hexdigest()
                    self.assertEqual(digest, PROOFS[key])
                    self.assertEqual(len(row['items']), 2)
                    for task in row['items']:
                        self.assertEqual(set(task), {'prompt', 'answer'})
                        self.assertTrue(task['prompt'].strip() and task['answer'].strip())
                        self.assertFalse(any(q['prompt'] == task['prompt'] for q in bank.values()))
        self.assertEqual(indexed, EXPECTED.keys())

    def test_observation_prediction_and_hourly_sampling(self):
        row = self.rows['V206']
        obs, pred, hourly = row['monthly_observations'], row['prediction'], row['hourly']
        self.assertEqual([identity(x) for x in (obs, pred, hourly, hourly['station'])],
                         [identity(row['sources'][i]) for i in (0, 1, 3, 4)])
        self.assertEqual(pages([obs, pred, hourly]), [(126, 126), (66, 43), (None, None)])
        self.assertEqual(pred['notes_url'], row['sources'][2]['url'])
        self.assertIn('UTC+8', row['time'])
        for source in (obs, pred):
            self.assertIn('海图基准面', source['datum'])
        self.assertEqual(obs['highest_high'], {'time': '2023-06-06 08:48', 'm': 2.60})
        self.assertEqual(obs['lowest_low'], {'time': '2023-06-07 18:35', 'm': 0.22})
        self.assertEqual(pred['high'], {'time': '2023-06-06 10:08', 'm': 2.5})
        self.assertEqual(pred['low'], {'time': '2023-06-07 18:31', 'm': 0.3})
        station = hourly['station']
        self.assertEqual((station['uhslc_id'], station['record_id'], station['version'], station['reference_datum']),
                         (329, 3292, 'B', 'station zero'))
        self.assertIn('不跨表相减', row['boundary'])
        self.assertEqual((hourly['slots'], hourly['valid'], obs['n_hourly'], hourly['unit']), (720, 719, 719, '毫米'))
        self.assertEqual(hourly['missing_hkt'], ['2023-06-26 16:00'])
        self.assertEqual((hourly['highest_mm'], hourly['highest_hkt']), (2580, ['2023-06-05 08:00', '2023-06-06 08:00']))
        self.assertEqual((hourly['lowest_mm'], hourly['lowest_hkt']), (230, ['2023-06-06 17:00']))
        prior = hourly['prior']
        self.assertEqual(prior['path'], 'handoff/R745/tides/quarry-bay.csv')
        data = (ROOT / prior['path']).read_bytes()
        self.assertEqual(hashlib.sha256(data).hexdigest(), prior['sha256'])
        samples = list(csv.reader(data.decode().splitlines()))[2:]
        self.assertEqual(len(samples), 73)
        self.assertEqual({tuple(s[2:]) for s in samples}, {('Quarry Bay', '3292')})
        a, b = row['items']
        self.assertRegex(a['answer'], r'6 月 6 日 8 时 48 分.*6 月 7 日 18 时 35 分')
        self.assertRegex(b['answer'], '不支持.*预报.*每天的实测')

    def test_operating_power_and_energy(self):
        row = self.rows['V033']
        self.assertEqual(pages(row['standard_sources']), [(59, 62), (60, 63)])
        self.assertEqual(row['standards'][0]['reference'], row['standard_sources'][0]['url'])
        self.assertEqual(pages(row['original_figures'] + row['monthly_sources']), [(None, None)] * 4)
        oct_record, dec_record = row['monthly_sources']
        self.assertEqual((oct_record['operating_count'], dec_record['operating_count']), (86, 89))
        self.assertEqual(oct_record['planned_rows'], [24, 63, 123, 124])
        self.assertEqual(dec_record['new_operating_rows_nov_dec'], [15996, 20716, 21117])
        self.assertEqual(oct_record['projected_nov_dec_2017_MW'], 22.3)
        before, after = [Decimal(str(r['operating_MW'])) for r in row['monthly_sources']]
        self.assertEqual((before, after), (Decimal('695.4'), Decimal('707.8')))
        self.assertEqual(after - before, Decimal('12.4'))
        self.assertIn('708 MW、总能量867 MWh', row['sources'][0]['locator'])
        self.assertIn('初步估计', row['sources'][0]['locator'])
        a, b = row['items']
        self.assertRegex(a['answer'], r'707\.8兆瓦取整.*12\.4兆瓦.*不能.*计划.*22\.3兆瓦')
        self.assertIn('连续2小时提供600兆瓦', b['prompt'])
        self.assertIn(f'600兆瓦未超过{round(after)}兆瓦', b['answer'])
        self.assertIn(f'{600 * 2}兆瓦时，比867兆瓦时多{600 * 2 - 867}兆瓦时', b['answer'])
        self.assertIn('能量也不足', b['answer'])
        self.assertIn('不能当作单台设备的保证时长', row['boundary'])

    def test_registry_dates_and_identification(self):
        row = self.rows['V135']
        announcement, names, site = row['sources']
        self.assertEqual(announcement['sha256'], names['sha256'])
        self.assertIn('2024 年 1 月 29 日', announcement['locator'])
        self.assertIn('2024-01-26', site['locator'])
        self.assertIn('豆雁、短嘴豆雁、灰雁', names['locator'])
        a, b = row['items']
        self.assertRegex(a['answer'], '第 10 项.*仍需另核')
        self.assertRegex(b['answer'], '网页发布时间 1 月 26 日.*公告落款 1 月 29 日')

    def test_memorial_counts_are_not_victim_totals(self):
        row = self.rows['V146']
        first, second = row['sources']
        self.assertEqual(identity(second), identity(row['original']))
        self.assertRegex(first['locator'], '12 月 13 日.*3000 个长方形石碑')
        self.assertRegex(second['locator'], '12 月 16 日.*2805 人.*195 个无名石碑')
        a, b = row['items']
        self.assertRegex(a['answer'], f'不能.*{2805 + 195} 是石碑数.*195 个无名碑')
        self.assertIn('名单只记一次', b['answer'])
        self.assertIn('不能从纪念物总数推断', row['boundary'])


if __name__ == '__main__':
    unittest.main()
