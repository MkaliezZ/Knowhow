"""Check R716 textbook links offline, optionally with the two saved platform snapshots."""
import argparse
from collections import Counter, defaultdict
import csv
import hashlib
import json
from pathlib import Path
import re
import unittest

from verify_smartedu_catalog import INVENTORY, match

ROOT = Path(__file__).resolve().parents[1]
DATA = json.loads((ROOT / 'handoff/R716/catalog.json').read_bytes())
REMOVED = '33f98190-ed21-f303-9657-d29d792f27a9'
PEP6 = '1417c7bc-52d9-4c4d-92fd-796a92a6d275'


def books():
    with INVENTORY.open(encoding='utf-8-sig', newline='') as stream:
        return [r for r in csv.reader(stream) if r[1] in ('英语', '数学') and r[2] != '高中']


def read_verified(folder, entry):
    path = folder / entry['file']
    data = path.read_bytes()
    if hashlib.sha256(data).hexdigest() != entry['sha256']:
        raise ValueError(f'Wrong SHA-256 for {path}')
    return data


def check_images(folder):
    for image in DATA['grade7']['files'] + DATA['evidence']:
        data = read_verified(folder / 'images', image)
        if not (len(data) == image['bytes'] and data.startswith(b'\xff\xd8') and data.endswith(b'\xff\xd9')):
            raise ValueError(image['file'])
    for entry in DATA['grade6']:
        read_verified(folder, entry)


def load_catalog(folder, key):
    saved = DATA['version'][key]
    version = 'data_version.json' if (folder / 'data_version.json').exists() else 'version'
    meta = json.loads(read_verified(folder, dict(file=version, sha256=saved['sha256'])))
    if (meta['module_version'] != saved['module_version']
            or meta['urls'].split(',') != [p['url'] for p in saved['parts']]):
        raise ValueError(key)
    records = {}
    for entry in saved['parts']:
        batch = json.loads(read_verified(folder, dict(file=entry['url'].split('/')[-1], sha256=entry['sha256'])))
        if len(batch) != entry['count']:
            raise ValueError(entry['url'])
        records.update((r['id'], r) for r in batch)
    counts = DATA['counts'][key]
    if len(records) != counts['all']:
        raise ValueError('Duplicated or missing resource')
    by_title = {u for u, r in records.items() if all(w in r['title'] for w in ('六年级', '英语', '下'))}
    by_tag = {u for u, r in records.items() if {'小学', '英语', '六年级', '下册'} <= {
        t.get('tag_name') or t.get('name') for t in r['tag_list']}}
    publishers = {u for u in by_tag if any(p['name'] == '人民教育出版社' for p in records[u]['provider_list'])}
    if (len(by_title) != counts['English6B'] or len(by_tag) != counts['English6BPrimary']
            or not by_tag <= by_title or publishers != {PEP6}):
        raise ValueError('Grade 6 PEP identification')
    return records


def verify_catalogs(previous, current):
    old = load_catalog(previous, 'prev')
    new = load_catalog(current, 'now')
    if new.keys() - old.keys():
        raise ValueError('Additional titles need separate review')
    inventory = books()
    match(inventory, old.values())
    retained = [r for r in inventory if r[0] in new]
    match(retained, new.values())
    if {r[0] for r in inventory} - new.keys() != {REMOVED}:
        raise ValueError('Unexpected change in grade 1–9 math and English')
    changes = {entry['id']: entry['changes'] for entry in DATA['updates']}
    pages = mirrors = changed_books = 0
    for uid, *_ in retained:
        before = old[uid]
        after = new[uid]
        a = before['custom_properties']['preview']
        b = after['custom_properties']['preview']
        pages += len(a)
        mirrors += sum(url != b[k] for k, url in a.items())
        changed_books += a != b
        # Reconstruct only the documented metadata changes, retaining all non-host URL components.
        for change in changes.get(uid, []):
            cursor = before
            *parents, field = change['field'].split('.')
            for part in parents:
                cursor = cursor[part]
            if cursor[field] != change['old']:
                raise ValueError(change)
            cursor[field] = change['new']
        def normalized(obj):
            return re.sub(r'https://r[123]-ndr\.ykt\.cbern\.com\.cn/', 'https://ndr.ykt.cbern.com.cn/',
                          json.dumps(obj, sort_keys=True))
        if normalized(before) != normalized(after):
            raise ValueError(f'Unexpected change for {uid}')
    if (pages, mirrors, changed_books) != (DATA['previews'], DATA['changed_subdomains'], DATA['changed_books']):
        raise ValueError('Preview counts')
    for ref in DATA['evidence']:
        uid = ref['url'].split('/assets/')[1].split('.')[0]
        snapshot = old if ref['file'].startswith('old') else new
        slide = 'Slide' + Path(ref['url']).stem
        if snapshot[uid]['custom_properties']['preview'][slide] != ref['url']:
            raise ValueError(ref['url'])


class CatalogReview(unittest.TestCase):
    def test_base_and_delta(self):
        prior = json.loads((ROOT / 'handoff/R710/pep-sources.json').read_bytes())['catalog']
        old = DATA['version']['prev']
        self.assertEqual(prior['version'], old['module_version'])
        self.assertEqual(prior['metadata']['sha256'], old['sha256'])
        self.assertEqual([(p['reference'], p['records'], p['sha256']) for p in prior['parts']],
                         [(p['url'], p['count'], p['sha256']) for p in old['parts']])
        self.assertEqual(DATA['version']['now']['module_version'], 1779292744)
        self.assertEqual(DATA['missing_ids'], [REMOVED])
        inventory = {r[0]: r[1:] for r in books()}
        self.assertEqual(inventory[REMOVED][:5], ['英语', '初中', '人教版', '七年级', '上册'])
        for key, missing in [('prev', set()), ('now', {REMOVED})]:
            counts = DATA['counts'][key]
            self.assertEqual(sum(p['count'] for p in DATA['version'][key]['parts']), counts['all'])
            self.assertEqual(Counter(inventory[u][0] for u in inventory.keys() - missing),
                             Counter(数学=counts['Math'], 英语=counts['English']))
        self.assertEqual((DATA['previews'], DATA['changed_subdomains'], DATA['changed_books']),
                         (27031, 18097, 552))

    def test_original_links_and_pairs(self):
        urls, question_ids, topics, topic_grades = set(), set(), set(), Counter()
        pairs = 0
        # One formerly empty Grade 7 word-list entry now has its own R721 pair.
        page, = [p for p in json.loads((ROOT / 'handoff/R721/english.json').read_bytes())
                 if REMOVED in p['reference']]
        self.assertEqual((page['printed'], page['grade'], page['topic_grade']), ('109', 7, 4))
        # R723 restored two headings on the original pages. Their questions
        # were already present under other headings in the R716 inventory.
        restored = {r['topic']: r for r in json.loads((ROOT / 'handoff/R723/english.json').read_bytes())
                    if REMOVED in r['original']['reference']}
        self.assertEqual({r['index'] for r in restored.values()}, {10111, 39781})
        # R740 adds one new topic on the already photographed club email page.
        club, = [r for r in json.loads((ROOT/'handoff/R740/topics.json').read_bytes())
                 if r['topic']['subject'] == '英语' and r['topic']['grade'] == 7]
        image, = club['originals']
        self.assertEqual((image['printed'], image['leaf']), (57, 66))
        self.assertIn((image['reference'], image['sha256']),
                      {(f['url'], f['sha256']) for f in DATA['grade7']['files']})
        club_ids = []
        reused = set()
        added = []
        for subject in ('english-primary', 'english-junior-grade7'):
            doc = json.loads((ROOT / 'content/subjects' / (subject + '.json')).read_bytes())
            for topic in doc['topics']:
                for row in topic.get('editions', []):
                    if REMOVED not in row.get('reference', ''):
                        continue
                    self.assertEqual(row.get('grade', topic['grade']), 7)
                    if topic['id'] == club['topic']['id']:
                        self.assertEqual(topic, club['topic'])
                        self.assertEqual(row['reference'], image['reference'])
                        club_ids.extend(row['diagnostic_questions'])
                        continue
                    topic_grades[str(topic['grade'])] += 1
                    urls.add(row['reference'])
                    ids = row.get('diagnostic_questions', [])
                    if ids:
                        self.assertEqual(len(ids), 2)
                        record = restored.get(topic['id'])
                        if record and row == record['current']:
                            self.assertNotIn('diagnostic_questions', record['original'])
                            self.assertEqual(ids, record['donor']['diagnostic_questions'])
                            reused.update(ids)
                            del restored[topic['id']]
                            continue
                        if (topic['id'], row['reference'], row.get('chapter')) == (
                                page['topic'], page['reference'], page['chapter']):
                            self.assertEqual(ids, page['diagnostic_questions'])
                            added.extend(ids)
                            continue
                        pairs += 1
                        question_ids.update(ids)
                        topics.add(topic['id'])
        self.assertEqual(club_ids, [q['id'] for q in club['questions']])
        self.assertEqual(len(set(club_ids)), 2)
        self.assertTrue(question_ids.isdisjoint(club_ids))
        self.assertFalse(restored)
        self.assertEqual(len(reused), 4)
        self.assertTrue(reused <= question_ids)
        self.assertEqual(len(set(added)), 2)
        self.assertEqual(added, page['diagnostic_questions'])
        self.assertTrue(question_ids.isdisjoint(added))
        self.assertIn(page['topic'], topics)
        stats = DATA['grade7']
        self.assertEqual((sum(topic_grades.values()), pairs, len(topics), len(question_ids)),
                         (stats['placements'], stats['with_pair'], stats['topics'], stats['distinct_questions']))
        self.assertEqual(topic_grades, stats['topic_grades'])
        self.assertEqual(urls, {f['url'] for f in stats['files']})
        self.assertEqual(len(urls), len(stats['files']))
        self.assertEqual(len(urls), stats['urls'])
        hashes = defaultdict(set)
        for f in stats['files']:
            self.assertTrue(f['url'].endswith(f"/image/{f['image']}.jpg"))
            hashes[f['image']].add(f['sha256'])
        self.assertEqual(set(hashes), set(range(10, 137)))
        self.assertTrue(all(len(s) == 1 for s in hashes.values()))
        self.assertEqual(len(set.union(*hashes.values())), stats['distinct_images'])

    def test_sample_identity(self):
        files = DATA['grade7']['files'] + DATA['evidence']
        for f in files:
            self.assertRegex(f['sha256'], '^[a-f0-9]{64}$')
            self.assertEqual(f['status'], '200')
            self.assertGreater(f['bytes'], 0)
        refs = {f['file']: f for f in DATA['evidence']}
        for sample in ('3_007.jpg', '4_008.jpg', '5_001.jpg'):
            old, new = (refs[prefix + sample] for prefix in ('old', 'now'))
            self.assertEqual(old['sha256'], new['sha256'])
            self.assertEqual(old['url'].split('.cn/')[1], new['url'].split('.cn/')[1])
        self.assertIn(PEP6, refs['now5_001.jpg']['url'])
        self.assertEqual(len({refs[k + '_033.jpg']['sha256'] for k in ('old0', 'now1', 'now2')}), 3)
        self.assertEqual([r['sha256'] for r in DATA['grade7']['files'] if r['image'] == 33],
                         [refs['old0_033.jpg']['sha256']] * 2)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--catalogs', type=Path, nargs=2, metavar=('PREVIOUS', 'CURRENT'))
    parser.add_argument('--sources', type=Path)
    args = parser.parse_args()
    if args.catalogs:
        verify_catalogs(*args.catalogs)
    if args.sources:
        check_images(args.sources)
    unittest.main(argv=[__file__])
