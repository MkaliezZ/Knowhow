"""Compare the actual paragraphs separately from their hosts and browser printouts."""
import csv
from hashlib import sha256
from html import unescape
import json
import os
from pathlib import Path
import re
import unittest
from urllib.parse import urljoin

HERE = Path(__file__).resolve().parents[1] / 'handoff/R798'
DATA = json.loads((HERE / 'press.json').read_bytes())
WATER, ENV, MUSEUM = (DATA[k] for k in ('water', 'environment', 'museum'))
EVIDENCE = os.environ.get('R798_EVIDENCE')


def snippet(source, start, end):
    text = (Path(EVIDENCE) / source['file']).read_text(encoding='utf-8')
    text = ''.join(unescape(re.sub(r'<[^>]+>', '', text)).split())
    i = text.index(start)
    return text[i:text.index(end, i) + len(end)]


class PressComparisons(unittest.TestCase):
    def test_distinguish_original_web_entries_from_reprints(self):
        old = {x['id']: x for x in json.loads((HERE.parent / 'R792/remaining.json').read_bytes())}
        with (HERE.parent / 'R797/review.csv').open(encoding='utf-8-sig', newline='') as f:
            exercises = {r['登记号']: r['知识点编号'] for r in csv.DictReader(f)}
        sources = [WATER['source'], *ENV['registered'], MUSEUM['sources'][0]]
        for key, s in zip(('V044', 'V048', 'V049', 'V146'), sources, strict=True):
            self.assertEqual(exercises[key], old[key]['topic'])
            self.assertEqual(old[key]['reference'].split('#')[0], s['url'])
            self.assertEqual((s['printed'], s['pdf']), (None, None))
        self.assertEqual((WATER['source']['chars'], WATER['original']['chars']), (757, 757))
        self.assertEqual(WATER['source']['body_sha256'], WATER['original']['body_sha256'])
        self.assertNotEqual(WATER['original']['body_sha256'], WATER['comparison']['body_sha256'])
        self.assertEqual([s['announced'] for s in MUSEUM['sources']], [False, True, True])
        self.assertEqual(MUSEUM['characters'], 328)
        for r in [WATER, MUSEUM, *ENV['registered'], *ENV['comparisons']]:
            self.assertIs(r['counts_as_original_page'], False)
        self.assertEqual([(s['printed'], s['pdf']) for s in ENV['comparisons'] if s['pdf']], [(8, 1)])

    @unittest.skipUnless(EVIDENCE, 'set R798_EVIDENCE to the original downloads')
    def test_source_files_and_repeated_sections(self):
        articles = [WATER[k] for k in ('source', 'original', 'comparison')]
        sources = articles + MUSEUM['sources'] + ENV['registered'] + ENV['comparisons']
        self.assertEqual(len({s['url'] for s in sources}), 13)
        for s in sources:
            raw = (Path(EVIDENCE) / s['file']).read_bytes()
            self.assertEqual(sha256(raw).hexdigest(), s['sha256'], s['file'])
            if s.get('relevant'):
                links = {urljoin(s['url'], ref) for ref in re.findall(r'href="([^"]+)"', raw.decode())}
                self.assertLessEqual(set(s['relevant']), links)
        bodies = []
        for s in articles:
            text = snippet(s, s['from_text'], s['end'])
            self.assertEqual((len(text), sha256(text.encode()).hexdigest()), (s['chars'], s['body_sha256']))
            bodies.append(text)
        self.assertEqual(bodies[0], bodies[1])
        self.assertIn('453.8亿立方米', bodies[0])
        self.assertNotIn('453.8亿立方米', bodies[2])
        tail = bodies[2][-361:]
        self.assertTrue(bodies[0].endswith(tail))
        self.assertEqual(sha256(tail.encode()).hexdigest(), WATER['shared_tail']['sha256'])
        for s in MUSEUM['sources']:
            text = snippet(s, '本次还原', '以纪念没有查找到的受害者。')
            self.assertEqual((len(text), sha256(text.encode()).hexdigest()), (328, MUSEUM['paragraph_sha256']))


if __name__ == '__main__':
    unittest.main()
