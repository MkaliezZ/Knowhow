"""R768 bibliographic evidence. Bulletin footers apply only to the notices."""
from hashlib import sha256
import json
import os
from pathlib import Path
import unittest

from page_reference import has_page


ROOT = Path(__file__).resolve().parents[1]
LOCAL = os.environ.get('R768_EVIDENCE')


def read(path):
    return json.loads((ROOT / path).read_bytes())


class BiologyCitations(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = read('handoff/R768/biology.json')

    def test_original_entries_still_unpaged(self):
        self.assertEqual([r['id'] for r in self.rows], ['V141', 'V142'])
        old, new = ({r['id']: r for r in read(f'handoff/R{rev}/remaining.json')}
                    for rev in (767, 768))
        topics = {t['id']: t for t in read('content/subjects/biology.json')['topics']}
        for row in self.rows:
            gap = new[row['id']]
            self.assertEqual(gap, old[row['id']])
            self.assertEqual((gap['subject'], gap['kind']), ('生物', 'web'))
            for key in ('topic', 'edition', 'volume', 'reference'):
                self.assertEqual(row[key], gap[key])
            books = [e for e in topics[row['topic']]['editions']
                     if (e['name'], e['volume']) == (row['edition'], row['volume'])]
            self.assertIn(row['reference'], [b.get('reference') for b in books])
            self.assertFalse(any(map(has_page, books)))
            self.assertIs(row['counts_as_original_page'], False)
            original = row['sources'][0]
            self.assertEqual((original['role'], original['url']), ('原网页', gap['reference']))
            self.assertRegex(original['sha256'], '^[a-f0-9]{64}$')
            for entry in (row, original):
                self.assertEqual((entry['printed'], entry['pdf']), (None, None))

    def test_mesh_printing_and_tree_distribution_are_distinct(self):
        mesh, paper, tree = self.rows[0]['sources']
        self.assertEqual((mesh['uid'], mesh['version']), ('D000911', 'MeSH Descriptor Data 2027'))
        self.assertEqual(mesh['url'], 'https://meshb.nlm.nih.gov/record/ui?ui=' + mesh['uid'])
        for src, code, issue, item, date, page, total, digest in (
            (paper, 'ja07', 357, 'e4', '2007-08-30', 12, 12,
             'fe8ca285a205274d671ae9fcd0323901d3d0c91a0d25fb2e1f5e92d925bd77ac'),
            (tree, 'mj15', 404, 'b14', '2015-06-12', 6, 53,
             'efa17e5b16ab521c5ab2e2c41721050b1081273d47b4ba195da3abb12ac98153'),
        ):
            self.assertEqual(src['url'], f'https://www.nlm.nih.gov/pubs/techbull/{code}/{code}_issue.pdf#page={page}')
            self.assertEqual((src['issue'], src['article'], src['date']), (issue, item, date))
            self.assertEqual((src['printed'], src['pdf'], src['footer']), (page, page, f'Page {page} of {total}'))
            self.assertEqual(src['sha256'], digest)
        self.assertIn('discontinue the printing', paper['quote'])
        self.assertIn('Tree Structures', tree['quote'])
        self.assertIn('2016', tree['quote'])
        self.assertIn('PDF', tree['quote'])

    def test_patient_web_edition(self):
        original, record = self.rows[1]['sources']
        self.assertTrue(original['url'].endswith('patient-screening-overview-pdq#_53'))
        self.assertIn('_54', original['locator'])
        self.assertEqual(original['sha256'], 'f9ce0521b3ebc4638695b7eaf51dc100d0cccf12d45f61461e286adcb03c67df')
        self.assertEqual(record['url'], 'https://www.ncbi.nlm.nih.gov/sites/books/NBK66011/?report=reader')
        self.assertEqual((record['version'], record['pmid']), ('NBK66011.10', '26389447'))
        self.assertEqual(original['date'], record['date'])
        self.assertEqual(record['date'], '2023-10-20')
        self.assertTrue(record['series'].endswith('[Internet]'))
        self.assertEqual((record['printed'], record['pdf'], record['sha256']), (None, None, None))

    @unittest.skipUnless(LOCAL, 'Optional R768_EVIDENCE/bio snapshots')
    def test_local_files(self):
        sources = [src for row in self.rows for src in row['sources'] if src['sha256']]
        for name, src in zip(('mesh.html', 'ja07.pdf', 'mj15.pdf', 'nci.html'), sources, strict=True):
            raw = (Path(LOCAL) / 'bio' / name).read_bytes()
            self.assertEqual(sha256(raw).hexdigest(), src['sha256'], name)
            if name.endswith('.pdf'):
                self.assertTrue(raw.startswith(b'%PDF-'))
            elif name == 'mesh.html':
                text = ' '.join(raw.decode().split())
                self.assertIn(f"<h1>{src['title']} <small>{src['version']}</small></h1>", text)
                self.assertIn(f"<dt>Unique ID</dt><dd>{src['uid']}</dd>", text)
            else:
                self.assertRegex(raw, rb'<section id="_53">\s*<h4 id="_54"')
                self.assertIn(f"""<time datetime="{src['date']}T12:00:00Z">""".encode(), raw)


if __name__ == '__main__':
    unittest.main()
