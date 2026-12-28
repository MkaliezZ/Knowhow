"""V030. Keep the two course guides and the two checklist editions distinct."""
from hashlib import sha256
from html import unescape
import json
import os
from pathlib import Path
import re
import unittest
from urllib.parse import urljoin


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R802'
DATA = json.loads((HERE / 'chemistry.json').read_bytes())
GUIDES = DATA['guides']
OLD, NEW = DATA['checklists']
EVIDENCE = os.getenv('R802_EVIDENCE')


def comparison(text, box):
    block = text.split(f'id="{box}"', 1)[1].split('</div>', 1)[0]
    parts = {}
    for heading, body in re.findall(r'<h3>(.*?)</h3>(.*?)</ul>', block, re.S):
        words = unescape(re.sub(r'<[^>]*>', '', heading + body)).split()
        value = ' '.join(words)
        parts[words[0]] = dict(items=body.count('<li>'), characters=len(value),
                               sha256=sha256(value.encode()).hexdigest())
    return parts


class Chemistry(unittest.TestCase):
    def test_web_lesson(self):
        for file in ('R792/remaining.json', 'R788/anchors.json'):
            row, = (v for v in json.loads((HERE.parent / file).read_bytes()) if v['id'] == 'V030')
            for key in row.keys() & DATA.keys():
                self.assertEqual(row[key], DATA[key], key)
        self.assertFalse(DATA['counts_as_original_page'])
        self.assertEqual((DATA['printed'], DATA['pdf']), (None, None))
        source = GUIDES['CHM395']
        self.assertEqual(DATA['reader'], source['url'] + '#' + source['box'])
        bank = json.loads((ROOT / 'content/subjects/chemistry.json').read_bytes())
        topic, = (t for t in bank['topics'] if t['id'] == DATA['topic'])
        edition = topic['editions'][DATA['index']]
        self.assertEqual(edition['volume'], source['course'])
        self.assertEqual(edition['reference'], DATA['reference'])
        self.assertEqual(edition['reader'], DATA['reader'])
        self.assertEqual(edition['diagnostic_questions'], DATA['questions'])
        lookup = {q['id']: q for q in bank['questions']}
        self.assertEqual([(lookup[i]['topic'], lookup[i]['transfer']) for i in DATA['questions']],
                         [(topic['id'], False), (topic['id'], True)])
        standards = json.loads((ROOT / 'content/standards/chemistry.json').read_bytes())
        section, = (s for s in standards[DATA['standard']] if s['section'] == DATA['section'])
        self.assertIn(DATA['topic'], section['topics'])
        self.assertLessEqual(set(DATA['questions']), set(section['questions']))

    def test_guides_and_attachments(self):
        earlier, = (r for r in json.loads((HERE.parent / 'R787/source-checks.json').read_bytes())
                    if r['ids'] == ['V030'])
        urls = {s['url']: s['sha256'] for s in earlier['sources']}
        for source in GUIDES.values():
            self.assertEqual(source['sha256'], urls[source['url']])
            self.assertEqual((source['printed'], source['pdf']), (None, None))
            link = source['attachment']
            self.assertEqual((link['status'], link['redirect']), (301, 'https://library.utoronto.ca/'))
        same, different = DATA['comparison']['same'], DATA['comparison']['different']
        self.assertEqual(set(same), {'How', 'Who', 'When', 'What'})
        self.assertEqual((same['Who']['items'], same['What']['items']), (3, 5))
        self.assertEqual(set(different), {'Where', 'Why'})
        self.assertEqual([different['Why'][k]['items'] for k in ('CHM395', 'CHM499')], [4, 5])
        self.assertEqual((OLD['year'], NEW['year']), (2018, 2024))
        for version in OLD, NEW:
            self.assertEqual((version['printed'], version['pdf']), ([1, 2], [1, 2]))
            self.assertEqual(len({v['url'] for v in version['copies']}), 2)
        self.assertNotEqual(*[s['sha256'] for s in OLD['copies']])
        self.assertEqual({(s['bytes'], s['sha256']) for s in NEW['copies']},
                         {(181441, '27e8fe4452a0725eea9f00fcc6dd42fffd22e3d233477770d97fefff81b2a96d')})
        for key, doc in [('CHM395', OLD['copies'][1]), ('CHM499', NEW['copies'][0])]:
            self.assertEqual(GUIDES[key]['attachment']['url'].split('/')[-1], doc['url'].split('/')[-1])

    if EVIDENCE:
        def read(self, source):
            raw = (Path(EVIDENCE) / source['file']).read_bytes()
            self.assertEqual(sha256(raw).hexdigest(), source['sha256'], source['file'])
            if 'bytes' in source:
                self.assertEqual(len(raw), source['bytes'])
            return raw

        def test_source_files(self):
            for course, guide in GUIDES.items():
                text = self.read(guide).decode()
                self.assertIn(guide['course'], text)
                self.assertIn(guide['updated'], text)
                self.assertIn(f'name="DC.Creator" content="{guide["creator"]}"', text)
                link = guide['attachment']
                self.assertIn(f'href="{link["url"]}"', text)
                headers = self.read(link).decode().splitlines()
                self.assertEqual(int(headers[0].split()[1]), link['status'])
                self.assertIn('location: ' + link['redirect'], headers)
                expected = DATA['comparison']['same'] | {
                    k: v[course] for k, v in DATA['comparison']['different'].items()}
                self.assertEqual(comparison(text, guide['box']), expected)
            self.assertIn(b'September 20, 2018', self.read(OLD['notice']))
            for doc in NEW['copies']:
                page = self.read(doc['via']).decode()
                urls = {urljoin(doc['via']['url'], s) for s in re.findall(r'href="([^"]+)"', page)}
                self.assertIn(doc['url'], urls)
            for version in (OLD, NEW):
                first, second = [self.read(d) for d in version['copies']]
                self.assertTrue(first.startswith(b'%PDF-') and second.startswith(b'%PDF-'))
                self.assertEqual(first == second, version['year'] == 2024)


if __name__ == '__main__':
    unittest.main()
