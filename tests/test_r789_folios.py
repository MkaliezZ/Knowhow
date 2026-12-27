"""Check printed folios, file leaves, and replayable matches to the old geography scans."""
import csv
from hashlib import sha256
import json
import os
from pathlib import Path
import unittest


HERE = Path(__file__).resolve().parents[1] / 'handoff/R789'
EVIDENCE = os.environ.get('R789_EVIDENCE')
REVIEWED = '42d4c586755c1e31106ce074fa97f0fbb9576759998f8b67bc3b579385e06d3e'
MISSING = {(3, 66), (3, 76), (5, 63)}


def read(name):
    return json.loads((HERE / name).read_bytes())


def table(name):
    with (HERE / name).open(encoding='utf-8-sig', newline='') as f:
        return list(csv.reader(f))[1:]


class OriginalFolios(unittest.TestCase):
    def test_all_old_images_and_distinct_pdf_leaves(self):
        books = read('originals.json')
        self.assertEqual(sha256((HERE / 'originals.json').read_bytes()).hexdigest(), REVIEWED)
        self.assertEqual([b['leaves'] for b in books], [94, 87, 84, 90, 86, 96, 98])
        source = {(int(row[0]), int(row[1])): row for row in table('../R780/images.csv')}
        result = {(int(row[0]), int(row[3])): row for row in table('folios.csv')}
        self.assertEqual(len(result), 258)
        self.assertEqual(source.keys(), result.keys())
        pairs = set()
        for number, book in enumerate(books, 1):
            self.assertEqual(book['book'], number)
            for r in book['folios']:
                key = number, r['image']
                old, new = source.pop(key), result[key]
                self.assertEqual([r['role'], r['url'], r['sha256']], [old[2], old[6], old[7]])
                self.assertEqual(new[1:3], [book['title'], r['role']])
                self.assertEqual(new[4:7], [str(r[k] or '') for k in ('printed', 'pdf', 'contents_page')])
                self.assertEqual(new[8:10], [r['url'], book['catalog']])
                if old[3]:
                    self.assertEqual(r['printed'], int(old[3]))
                if key in MISSING:
                    self.assertIsNone(r['pdf'])
                    self.assertEqual(new[10], '')
                    self.assertEqual(r['printed'], 63 if number == 5 else None)
                    continue
                self.assertTrue(1 <= r['pdf'] <= book['leaves'])
                self.assertGreater(r['printed'], 0)
                self.assertIsNone(r['contents_page'])
                self.assertEqual(new[10], book['url'] + '#page=' + str(r['pdf']))
                self.assertNotIn((number, r['pdf']), pairs)
                pairs.add((number, r['pdf']))
        self.assertFalse(source)
        self.assertEqual(len(pairs), 255)

    def test_changes_and_missing_leaves(self):
        lookup = {(int(r[0]), int(r[3])): r for r in table('folios.csv')}
        # The same book changes offsets when a page is missing.
        for key, leaf in {(1, 59): 59, (2, 2): 3, (3, 62): 66, (3, 68): 70, (3, 78): 79,
                          (4, 57): 61, (5, 60): 63, (5, 73): 73, (5, 77): 77, (5, 83): 82,
                          (6, 79): 81, (6, 85): 85, (6, 91): 90, (6, 96): 94, (7, 31): 35}.items():
            self.assertEqual(int(lookup[key][5]), leaf)
        seen = set()
        for c in read('changes.json'):
            pair = c['book'], c['image']
            seen.add(pair)
            r = lookup[pair]
            self.assertEqual((c['printed'], c['pdf']), (int(r[4]), int(r[5])))
            old, new = c['previous'], c['current']
            self.assertEqual((old['reference'], new['reference']), (r[8], r[10]))
            self.assertEqual(old['reader'], new['reader'])
            self.assertTrue(new['location'].startswith(f'印刷第{r[4]}页（PDF第{r[5]}页）'))
        self.assertEqual(seen, {k for k, r in lookup.items() if r[2] == '入口'} - MISSING)
        self.assertEqual(len(seen), 203)
        for r in read('tour.json')['entries']:
            self.assertIsNone(r['printed'])
            self.assertIsNone(r['pdf'])
            self.assertEqual(int(lookup[3, r['image']][6]), r['contents_page'])
        previous = read('../R785/remaining.json')
        self.assertEqual(read('remaining.json'), [r for r in previous if r['id'] != 'V205'])
        self.assertEqual(table('remaining.csv'), [r for r in table('../R785/remaining.csv') if r[0] != 'V205'])
        self.assertEqual([code for b in read('it.json')['books'] for code in b['ids']],
                         [f'V{n:03}' for n in range(20, 30)])
        self.assertIs(read('it.json')['counts_as_original_page'], False)

    @unittest.skipUnless(EVIDENCE, 'Set R789_EVIDENCE to the original files')
    def test_replay_all_crops(self):
        import numpy as np
        import pypdfium2 as pdf
        from PIL import Image

        def check_file(name, expected):
            path = Path(EVIDENCE) / name
            self.assertEqual(sha256(path.read_bytes()).hexdigest(), expected, name)
            return path

        for name in ('tour.json', 'it.json'):
            for r in read(name)['sources']:
                check_file(r['file'], r['sha256'])
        for b in read('originals.json'):
            ref = check_file(b['catalog_file'], b['catalog_sha256'])
            self.assertIn(b['url'].split('wbfileid=')[-1], ref.read_text(encoding='utf-8'))
            doc = pdf.PdfDocument(check_file(b['file'], b['sha256']))
            self.assertEqual(len(doc), b['leaves'])
            for r in b['folios']:
                image = check_file(r['file'], r['sha256'])
                if not r['pdf']:
                    continue
                page = doc[r['pdf'] - 1]
                obj, = list(page.get_objects())
                full = obj.get_bitmap().to_pil().convert('RGB')
                self.assertEqual(list(full.size), r['source_size'])
                x, y = r['origin']
                with Image.open(image) as crop:
                    a = np.asarray(crop.convert('L'), dtype=np.float32)
                    width, height = crop.size
                self.assertLessEqual(x + width, full.width)
                self.assertLessEqual(y + height, full.height)
                bcopy = full.crop((x, y, x + width, y + height))
                other = np.asarray(bcopy.convert('L'), dtype=np.float32)
                score = ((a - a.mean()) * (other - other.mean())).mean() / (a.std() * other.std())
                self.assertAlmostEqual(float(score), r['correlation'], delta=0.002, msg=r['file'])
                # The chapter opener has different colours in the two scans.
                floor = 0.65 if (b['book'], r['image']) == (2, 2) else 0.96
                self.assertGreater(float(score), floor, r['file'])
                page.close()
            doc.close()


if __name__ == '__main__':
    unittest.main()
