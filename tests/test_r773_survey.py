"""V055 compares two study-area files, not two survey dates.

R773_EVIDENCE=target/R773 replays the original SHP/SHX/DBF and author
metadata in main/. The four SppPoly files are extracted from the LPKX.
"""
from collections import Counter
import hashlib
import json
import os
from pathlib import Path
import shutil
import struct
import subprocess
import unittest


ROOT = Path(__file__).resolve().parents[1]
LOCAL = os.environ.get('R773_EVIDENCE')
DATA = json.loads((ROOT / 'handoff/R773/survey.json').read_bytes())
NEW, OLD = DATA['layers']
CASE = DATA['comparison']
EXAMPLES = CASE['examples']


def on_segment(p, a, b):
    x, y = p
    x0, y0 = a
    x1, y1 = b
    return (min(x0, x1) <= x <= max(x0, x1) and min(y0, y1) <= y <= max(y0, y1)
            and (x - x0) * (y1 - y0) == (x1 - x0) * (y - y0))


class Survey(unittest.TestCase):
    def test_original_boundary_and_data_release(self):
        gap, = (r for r in json.loads((ROOT / 'handoff/R771/remaining.json').read_bytes()) if r['id'] == 'V055')
        prior = json.loads((ROOT / 'handoff/R765/geography.json').read_bytes())
        article = DATA['article']
        self.assertEqual((DATA['id'], DATA['topic'], DATA['status'], article['url'], article['title']),
                         (gap['id'], gap['topic'], gap['status'], gap['reference'], gap['volume']))
        self.assertEqual((article['doi'], article['publisher']),
                         (prior['doi'], 'https://onlinelibrary.wiley.com/doi/10.1111/gcb.17408'))
        self.assertEqual((DATA['printed'], DATA['pdf'], DATA['counts_as_original_page']), (None, None, False))
        self.assertEqual(DATA['questions'], [f"{gap['topic']}.r773-v055-{s}" for s in ('basic', 'transfer')])
        self.assertEqual(DATA['grade'], prior['grade'])
        self.assertEqual(DATA['author'], {'name': 'Evan Parker', 'orcid': '0000-0002-6282-0771'})
        self.assertIn('刊本原页仍待核', DATA['limit'])
        still_open = json.loads((ROOT / 'handoff/R773/remaining.json').read_bytes())
        self.assertEqual([r for r in still_open if r['id'] == DATA['id']], [gap])
        for row, fid, year, files in [(NEW, 26122111, 2024, [47292736, 47292733, 47292739, 47292742]),
                                      (OLD, 22044812, 2023, [39129131])]:
            self.assertEqual(row['doi'], f'10.6084/m9.figshare.{fid}.v1')
            self.assertEqual(row['url'], f'https://api.figshare.com/v2/articles/{fid}')
            self.assertEqual(row['reader'], f"https://figshare.com/articles/dataset/{row['title'].replace(' ', '_')}/{fid}")
            self.assertEqual(row['year'], year)
            self.assertEqual([r['url'] for r in row['files']], [f'https://ndownloader.figshare.com/files/{n}' for n in files])
        self.assertEqual((NEW['sha256'], NEW['records']), (prior['geography']['metadata_sha256'], prior['join']['rows']))
        dbf, = (f for f in NEW['files'] if f['file'].endswith('.dbf'))
        self.assertEqual(dbf['sha256'], prior['geography']['sha256'])
        for item in (article, NEW, OLD, *NEW['files'], *OLD['files'], *OLD['members'], *EXAMPLES):
            self.assertRegex(item['sha256'], r'^[a-f0-9]{64}$')

    def test_record_counts_and_simulated_case(self):
        row, = (r for r in json.loads((ROOT / 'handoff/R773/data.json').read_bytes()) if r['id'] == DATA['id'])
        self.assertEqual((row['reference'], row['reader'], row['printed'], row['leaf']),
                         (NEW['reader'], DATA['article']['url'], None, None))
        self.assertEqual([(f['url'], f['sha256']) for f in row['sources']],
                         [(NEW['reader'], NEW['sha256'])] + [(f['url'], f['sha256']) for f in NEW['files']])
        self.assertTrue(all(f['printed'] is None and f['pdf'] is None for f in row['sources']))
        bank = json.loads((ROOT / 'content/subjects/geography.json').read_bytes())
        topic, = (t for t in bank['topics'] if t['id'] == DATA['topic'])
        source = topic['editions'][row['index']]
        self.assertEqual((topic['grade'], source['grade'], source['reference']), (12, 12, NEW['reader']))
        self.assertEqual(source['diagnostic_questions'], DATA['questions'])
        self.assertEqual(row['questions'], DATA['questions'])
        questions = {q['id']: q for q in bank['questions'] if q['id'] in DATA['questions']}
        basic, transfer = [questions[qid] for qid in DATA['questions']]
        for i, q in enumerate((basic, transfer)):
            self.assertEqual((q['topic'], q['transfer'], q['textbook_only']), (DATA['topic'], bool(i), True))
        for n in (NEW['records'], NEW['null_shapes'], EXAMPLES[0]['record'], EXAMPLES[0]['records']):
            self.assertIn(str(n), basic['prompt'].replace(',', ''))
        self.assertIn('共用同一调查边界', basic['options'][basic['correct']])
        self.assertIn('模拟调查', transfer['prompt'])
        self.assertIn('共同覆盖', transfer['options'][transfer['correct']])

    def test_different_counts_and_equal_boxes(self):
        self.assertEqual([(r['records'], r['null_shapes'], r['distinct_polygons'], r['distinct_boxes'])
                          for r in DATA['layers']], [(1919, 8, 403, 236), (11616, 0, 1190, 724)])
        self.assertEqual(CASE['year'], NEW['year'])
        self.assertEqual([round(n, 6) for n in CASE['bbox']], [16.45966, -34.841504, 32.893494, -22.132063])
        self.assertEqual([(x['record'], x['records'], x['points']) for x in EXAMPLES],
                         [(1048, 391, 445), (1814, 99, 424)])
        self.assertEqual(sum(x['records'] for x in EXAMPLES), CASE['records'])
        self.assertEqual((CASE['records'], CASE['shared_vertices']), (490, 415))
        for x in EXAMPLES:
            self.assertEqual(x['points'], x['unique_points'] + 1)
            self.assertEqual(x['bytes'], 44 + 4 * x['parts'] + 16 * x['points'])
            self.assertEqual(x['unique_points'] - CASE['shared_vertices'], x['exclusive_vertices'])
        self.assertNotEqual(EXAMPLES[0]['vertices_sha256'], EXAMPLES[1]['vertices_sha256'])


@unittest.skipUnless(LOCAL, 'R773_EVIDENCE=target/R773')
class Originals(unittest.TestCase):
    folder = Path(LOCAL or '.') / 'main'

    def verify(self, path, info):
        with path.open('rb') as source:
            self.assertEqual(hashlib.file_digest(source, 'sha256').hexdigest(), info['sha256'], path.name)
        if 'bytes' in info:
            self.assertEqual(path.stat().st_size, info['bytes'])

    def test_usgs_and_author_files(self):
        webpage = self.folder / 'V055'
        self.verify(webpage, DATA['article'])
        html = webpage.read_text(encoding='utf-8')
        for marker in [DATA['article']['title'], DATA['article']['doi'], DATA['author']['name'], '8%']:
            self.assertIn(marker, html)
        for layer in (NEW, OLD):
            meta = self.folder / (layer['url'].split('/')[-1] + '.json')
            self.verify(meta, layer)
            obj = json.loads(meta.read_bytes())
            self.assertEqual([obj[k] for k in ('title', 'doi', 'url', 'figshare_url', 'published_date')],
                             [layer[k] for k in ('title', 'doi', 'url', 'reader', 'published')])
            self.assertEqual([(r['full_name'], r['orcid_id']) for r in obj['authors']],
                             [(DATA['author']['name'], DATA['author']['orcid'])])
            for f, ref in zip(layer['files'], obj['files'], strict=True):
                self.assertEqual((f['file'], f['url'], f['bytes']), (ref['name'], ref['download_url'], ref['size']))
                self.verify(self.folder / f['file'], f)
        for member in OLD['members']:
            self.verify(self.folder / Path(member['path']).name, member)

    @unittest.skipUnless(shutil.which('bsdtar'), 'Optional LPKX replay uses bsdtar')
    def test_layer_package_members(self):
        # Stream the selected members in archive order without writing a second 238 MiB file.
        archive = self.folder / OLD['files'][0]['file']
        names = subprocess.check_output(['bsdtar', '-tf', archive], text=True).splitlines()
        members = {m['path']: m for m in OLD['members']}
        paths = [n for n in names if n in members]
        self.assertCountEqual(paths, list(members))
        with subprocess.Popen(['bsdtar', '-xOf', archive, *paths], stdout=subprocess.PIPE) as proc:
            for path in paths:
                digest = hashlib.sha256()
                left = members[path]['bytes']
                while left:
                    chunk = proc.stdout.read(min(1 << 20, left))
                    self.assertTrue(chunk, path)
                    digest.update(chunk)
                    left -= len(chunk)
                self.assertEqual(digest.hexdigest(), members[path]['sha256'], path)
            self.assertEqual(proc.stdout.read(1), b'')
            self.assertEqual(proc.wait(), 0)

    def scan(self, stem, layer):
        prefix = self.folder / stem
        self.assertIn('GCS_WGS_1984', prefix.with_suffix('.prj').read_text())
        dbf = prefix.with_suffix('.dbf').read_bytes()
        count, start, step = struct.unpack_from('<IHH', dbf, 4)
        self.assertEqual(count, layer['records'])
        self.assertEqual(dbf[start:start + count * step:step], b' ' * count)
        polygons, boxes, sample = Counter(), Counter(), {}
        examples = {row['record'] for row in EXAMPLES} if layer is NEW else set()
        nulls = 0
        with prefix.with_suffix('.shp').open('rb') as shp, prefix.with_suffix('.shx').open('rb') as shx:
            for src in (shp, shx):
                magic, size, version, shape = struct.unpack('>I20xI', src.read(28)) + struct.unpack('<II', src.read(8))
                self.assertEqual((magic, size * 2, version, shape), (9994, os.fstat(src.fileno()).st_size, 1000, 5))
                src.seek(100)
            for i in range(1, count + 1):
                offset, words = struct.unpack('>II', shx.read(8))
                self.assertEqual(shp.tell(), offset * 2)
                self.assertEqual(struct.unpack('>II', shp.read(8)), (i, words))
                body = shp.read(2 * words)
                self.assertEqual(len(body), words * 2)
                if body == bytes(4):
                    nulls += 1
                    continue
                shape, parts, points = struct.unpack_from('<I32xII', body)
                self.assertEqual((shape, len(body)), (5, 44 + 4 * parts + 16 * points))
                polygons[hashlib.sha256(body).hexdigest()] += 1
                boxes[body[4:36]] += 1
                if i in examples:
                    sample[i] = body
            self.assertEqual((shp.read(1), shx.read(1)), (b'', b''))
        self.assertEqual((nulls, len(polygons), len(boxes)),
                         (layer['null_shapes'], layer['distinct_polygons'], layer['distinct_boxes']))
        return sample, polygons, boxes

    def test_binary_polygons_and_boundaries(self):
        self.scan('SppPoly', OLD)
        sample, polygons, boxes = self.scan('SpeciesGeography', NEW)
        rings = []
        for row in EXAMPLES:
            body = sample[row['record']]
            self.assertEqual(hashlib.sha256(body).hexdigest(), row['sha256'])
            self.assertEqual(polygons[row['sha256']], row['records'])
            self.assertEqual(boxes[body[4:36]], CASE['records'])
            self.assertEqual(struct.unpack_from('<III', body, 36), (1, row['points'], 0))
            pts = list(struct.iter_unpack('<dd', body[48:]))
            self.assertEqual(pts[0], pts[-1])
            self.assertEqual(len(set(pts)), row['unique_points'])
            ordered = b''.join(struct.pack('<dd', *p) for p in sorted(set(pts)))
            self.assertEqual(hashlib.sha256(ordered).hexdigest(), row['vertices_sha256'])
            x, y = zip(*pts)
            self.assertEqual([min(x), min(y), max(x), max(y)], CASE['bbox'])
            self.assertEqual(struct.pack('<4d', *CASE['bbox']), body[4:36])
            rings.append(pts)
        # Every finite binary float has a power-of-two denominator. This common
        # scale converts coordinates exactly for integer point-on-segment tests.
        scale = max(c.as_integer_ratio()[1] for r in rings for p in r for c in p)
        a, b = [[(int(x * scale), int(y * scale)) for x, y in r] for r in rings]
        self.assertEqual(len(set(a) & set(b)), CASE['shared_vertices'])
        for ring, other, row in [(a, b, EXAMPLES[0]), (b, a, EXAMPLES[1])]:
            unique = set(ring) - set(other)
            self.assertEqual(len(unique), row['exclusive_vertices'])
            for point in unique:
                self.assertFalse(any(on_segment(point, p, q) for p, q in zip(other, other[1:])))


if __name__ == '__main__':
    unittest.main()
