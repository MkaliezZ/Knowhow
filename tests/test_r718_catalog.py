"""R718 printed-page checks. Optionally compare the saved public files offline."""
import argparse
from collections import Counter
import hashlib
import json
from pathlib import Path
import re
import unittest

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R718'


def read(path):
    return json.loads((ROOT / path).read_bytes())


DATA = read(HERE / 'catalog.json')
UPPER, LOWER = DATA['books']
R712 = read('handoff/R712/pep-sources.json')['local_rechecks']


def saved_sources(folder):
    """Verify a local capture without requesting any resource from the network."""
    def verify(node):
        if isinstance(node, list):
            for item in node:
                verify(item)
        if isinstance(node, dict):
            if 'sha256' in node:
                path = folder / node['file']
                if hashlib.sha256(path.read_bytes()).hexdigest() != node['sha256']:
                    raise ValueError(path)
            for value in node.values():
                verify(value)

    verify(DATA)
    verify(R712)
    rows = {r['id']: r for part in DATA['catalog']['sources'][1:] for r in read(folder / part['file'])}
    for book in DATA['books']:
        previews = rows[book['id']]['custom_properties']['preview']
        other = {name: url for name, url in previews.items() if book['cover_batch'] not in url}
        expected = {f"Slide{x['slide']}": x['preview']['url'] for x in book['other_batch_slides']}
        if len(previews) != book['preview_slides'] or previews['Slide1'] != book['cover']['url'] or other != expected:
            raise ValueError(book['id'])


class CatalogReview(unittest.TestCase):
    def test_snapshot_and_grade_six_samples(self):
        old = read('handoff/R716/catalog.json')
        catalog = DATA['catalog']
        previous = old['version']['now']
        self.assertEqual(catalog['version'], previous['module_version'])
        self.assertEqual([s['sha256'] for s in catalog['sources']],
                         [previous['sha256'], *(part['sha256'] for part in previous['parts'])])
        self.assertEqual((catalog['records'], catalog['grade6_lower_primary_english']), (3563, 17))
        self.assertEqual(catalog['pep_grade6_lower'], [LOWER['id']])
        self.assertIn(LOWER['cover']['sha256'], {s['sha256'] for s in old['evidence']})
        sample = DATA['target_sample']
        self.assertEqual((UPPER['approval_year'], LOWER['approval_year'], sample['approval_year']),
                         (2024, 2013, 2024))
        self.assertEqual(sample['same_as_R712'], {s['file']: s['sha256'] for s in R712})
        self.assertEqual(sample['printed_pages'], [s['printed'] for s in R712 if s['printed']])
        self.assertEqual([s['printed'] for s in LOWER['control']], [None, 7, 26])
        self.assertEqual(DATA['remaining'], {'PEP_2024_grade_6_lower': 20, 'ratio_sharing_web': 1})

    def test_mixed_previews_cannot_replace_page_references(self):
        guide = (ROOT / 'content/textbooks/english-primary-pep-grade6-upper.md').read_text(encoding='utf-8')
        bank = read('content/subjects/english-primary.json')
        for book, volume, pages in [
                (UPPER, '六年级上册', {5: None, 8: 3, 10: 5, 25: 20, 26: 21, 33: 28, 34: 29}),
                (LOWER, '六年级下册', {45: 40})]:
            entries = [e for t in bank['topics'] for e in t['editions'] if book['id'] in e.get('reference', '')]
            batches = Counter()
            for e in entries:
                self.assertEqual((e['volume'], e['grade']), (volume, 6))
                self.assertIn('2013年审定教材' if book is LOWER else '新教材', e['name'])
                url = e['reference']
                batches[url.split('/zh-CN/')[1].split('/')[0] if '/zh-CN/' in url else url.split('/')[2]] += 1
            expected = Counter(book['subject_refs_by_batch'])
            if book is UPPER:
                # R726 adds the invitation dialogue on printed page 16.
                item, = [r for r in read('handoff/R726/english.json') if r['grade'] == 6]
                self.assertTrue(item['reference'].endswith(
                    f"/{book['id']}.t/zh-CN/{book['cover_batch']}/transcode/image/21.jpg"))
                self.assertIn(item['current'], entries)
                expected[book['cover_batch']] += 1
                # R740 pairs the reading passages with activities on the facing pages.
                lessons = [r for r in read('handoff/R740/topics.json')
                           if r['topic']['subject'] == '英语' and r['topic']['grade'] == 6]
                self.assertEqual([[p['printed'] for p in r['originals']] for r in lessons],
                                 [[8, 9], [20, 21], [44, 45]])
                for lesson in lessons:
                    edition, = lesson['topic']['editions']
                    self.assertEqual(entries.count(edition), 1)
                    for page in lesson['originals']:
                        self.assertTrue(page['reference'].endswith(
                            f"/{book['id']}.t/zh-CN/{book['cover_batch']}/transcode/image/{page['printed']+5}.jpg"))
                    expected[book['cover_batch']] += 1
            self.assertEqual(batches, expected)
            self.assertNotIn(book['other_batch'], batches)
            rows = book['other_batch_slides']
            self.assertEqual({x['slide']: x['printed'] for x in rows}, pages)
            for row in rows:
                with self.subTest(volume=volume, slide=row['slide']):
                    preview, current = row['preview'], row['repository']
                    for item, batch in [(preview, 'other_batch'), (current, 'cover_batch')]:
                        tail = f"/{book['id']}.t/zh-CN/{book[batch]}/transcode/image/{row['slide']}.jpg"
                        self.assertTrue(item['url'].endswith(tail))
                    self.assertEqual(current['status'], 200)
                    self.assertIn(current['url'], guide if book is UPPER else {e['reference'] for e in entries})
                    self.assertEqual(preview['status'], 200 if book is UPPER else 403)
                    if book is UPPER:
                        self.assertNotEqual(preview['sha256'], current['sha256'])
                    else:
                        self.assertNotIn('sha256', preview)
                        entry, = [e for e in entries if e['reference'] == current['url']]
                        self.assertIn('印刷第40页', entry['location'].replace(' ', ''))

    def test_ratio_sharing_stays_unpaginated(self):
        ratio = DATA['ratio_sharing']
        row, = [r for r in read('handoff/R689/math-web.json') if r['reference'] == ratio['canonical']]
        self.assertEqual(ratio['source']['sha256'], row['sha256'])
        self.assertEqual(ratio['source']['url'], row['reference'])
        topic, = [t for t in read('content/subjects/math.json')['topics'] if t['id'] == row['topic']]
        entries = [e for e in topic['editions'] if e.get('reference') == row['reference']
                   and e.get('diagnostic_questions')]
        self.assertCountEqual([e['chapter'] for e in entries], ['比例分配', row['chapter']])
        for e in entries:
            self.assertEqual(e['diagnostic_questions'], row['questions'])
            self.assertIn('无印刷页号', e['location'])
            for heading in ratio['anchors']:
                self.assertIn(heading, e['location'])

    def test_review_links_trace_to_saved_sources(self):
        notes = (HERE / 'catalog.md').read_text(encoding='utf-8')
        recorded = json.dumps([DATA, R712])
        repository = 'https://github.com/MkaliezZ/Knowhow/blob/main/'
        for url in re.findall(r'\]\((https://[^)]+)\)', notes):
            if url.startswith(repository):
                path = (ROOT / url.removeprefix(repository)).resolve()
                self.assertTrue(path.is_relative_to(ROOT) and path.is_file(), url)
            else:
                self.assertIn(url, recorded, url)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--sources', type=Path)
    args, rest = parser.parse_known_args()
    if args.sources:
        saved_sources(args.sources.resolve())
    unittest.main(argv=[__file__, *rest])
