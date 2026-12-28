"""Replay V016 against the public snapshot and two pinned student source revisions."""
import csv
import hashlib
import json
import os
from pathlib import Path
import unittest


HANDOFF = Path(__file__).resolve().parents[1] / 'handoff'
CACHE = os.environ.get('R803_EVIDENCE')


def read(name):
    return json.loads((HANDOFF / name).read_bytes())


M = read('R803/mobile.json')


class MobileReading(unittest.TestCase):
    def test_versions_and_locators(self):
        archive, old, new = M['sources']
        self.assertEqual((M['id'], M['section']), ('V016', '1.4.2'))
        self.assertIsNone(M['printed'])
        self.assertIsNone(M['pdf'])
        self.assertIs(M['counts_as_original_page'], False)
        anchor, = (x for x in read('R788/anchors.json') if x['id'] == 'V016')
        for field in ('topic', 'reference'):
            self.assertEqual(M[field], anchor[field])
        with (HANDOFF / 'R802/sources.csv').open(encoding='utf-8-sig', newline='') as stream:
            row, = (r for r in csv.DictReader(stream) if r['登记号'] == 'V016')
        self.assertEqual(row['原件阅读入口'], anchor['reader'])
        self.assertEqual(archive['url'], row['原件阅读入口'].split('#')[0])
        self.assertEqual(archive['sha256'], anchor['sha256'])
        self.assertEqual(archive['capture'], '2025-08-07T23:23:12Z')
        self.assertEqual((archive['runestone_version'], archive['build_info']), ('7.9.4', 'unknown'))
        earlier, = (x for x in read('R787/source-checks.json') if x['ids'] == ['V016'])
        for version, date in [(old, '2023-09-02'), (new, '2026-08-13')]:
            source, = (s for s in earlier['sources'] if s['role'] == 'student' and s['date'] == date)
            for field in ('url', 'commit', 'date', 'sha256'):
                self.assertEqual(version[field], source[field])
        self.assertEqual([s['file'] for s in M['sources']], ['review/archive.html', 'review/3.rst', 'review/0.rst'])
        self.assertEqual([(x['archive'], x['earlier'], x.get('later'), x['bytes']) for x in M['matches']],
                         [([445, 519], [33, 107], None, 7593), ([505, 519], [93, 107], [92, 106], 1662)])
        self.assertEqual([(x['earlier'], x['later']) for x in M['changes']], [(43, None), (55, 54), (83, 82)])

    @unittest.skipUnless(CACHE, 'set R803_EVIDENCE to verify the archived HTML and RST sources')
    def test_line_comparison(self):
        sources = {}
        for key, source in zip(('archive', 'earlier', 'later'), M['sources'], strict=True):
            raw = (Path(CACHE) / source['file']).read_bytes()
            self.assertEqual(hashlib.sha256(raw).hexdigest(), source['sha256'])
            sources[key] = [''] + [s.strip() for s in raw.decode('utf-8').splitlines()]
        html = sources['archive']
        self.assertIn('build_info = "unknown"', html[151])
        self.assertIn("runestone_version = '7.9.4'", html[154])
        self.assertIn('1.4.2.', html[444])
        for match in M['matches']:
            for key, lines in sources.items():
                if key in match:
                    a, b = match[key]
                    segment = '\n'.join(lines[a:b+1]).encode()
                    self.assertEqual(len(segment), match['bytes'])
                    self.assertEqual(hashlib.sha256(segment).hexdigest(), match['sha256'])
        old, new = sources['earlier'], sources['later']
        self.assertIn('genymotion.html', old[43])
        self.assertEqual(old[55].replace('ai2.', 'ai2a.'), new[54])
        self.assertIn('appinv.us/companion', old[83])
        self.assertNotIn('appinv.us/companion', new[82])
        self.assertEqual([n for n in range(1, len(old)) if n == 43 or old[n] != new[n-(n > 43)]],
                         [43, 55, 83])


if __name__ == '__main__':
    unittest.main()
