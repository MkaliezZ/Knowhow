import json
from pathlib import Path
import unittest
from urllib.parse import parse_qs, urlsplit

ROOT = Path(__file__).resolve().parents[1]


def read(path):
    return json.loads((ROOT / path).read_bytes())


class EnglishPages(unittest.TestCase):
    def test_page_pairs(self):
        pages = read('content/textbooks/english-parallel-pages.json')
        baseline = {p['book']: p for p in read('handoff/R653/english-comparison.json')}
        self.assertEqual(len(pages), 36)
        self.assertEqual({p['book'] for p in pages}, set(baseline))
        self.assertEqual(sum(p['printed'] is None for p in pages), 9)
        self.assertEqual(sum(p['slide'] != p['comparison_slide'] for p in baseline.values()), 10)
        self.assertEqual(len({p['topic'] for p in pages if p['new']}), 6)
        self.assertEqual(len({q for p in pages for q in p['questions']}), 54)
        topics, questions, links = {}, {}, []
        for path in [ROOT / 'content/curriculum.json', *ROOT.glob('content/subjects/english*.json')]:
            data = read(path)
            topics.update((t['id'], t) for t in data['topics'])
            questions.update((q['id'], q) for q in data['questions'])
            links.extend(data['links'])
        standards = read('content/standards/english.json')
        for p in pages:
            with self.subTest(book=p['book']):
                old = baseline[p['book']]
                for field in ('grade', 'slide', 'reference', 'sha256'):
                    self.assertEqual(p[field], old[field])
                self.assertEqual(p['new'], old['main_grade'] != p['grade'])
                key, ids = p['topic'], p['questions']
                topic = topics[key]
                self.assertEqual(topic['grade'], p['grade'])
                if p['new']:
                    peers = {link['prerequisite'].split('.')[0] for link in links
                             if link['unlocks'] == key}
                    self.assertIn('english', peers)
                    self.assertTrue(peers & {'chinese', 'civics'})
                else:
                    self.assertEqual((key, ids), (old['topic'], old['questions']))
                self.assertEqual([(questions[q]['topic'], questions[q].get('transfer', False))
                                  for q in ids], [(key, False), (key, True)])
                self.assertTrue(any(row['section'] == p['section'] and key in row['topics']
                                    and set(ids) <= set(row['questions'])
                                    for row in standards[p['standard']]))
                edition, = [e for e in topic['editions'] if e['reference'] == p['reference']]
                self.assertEqual(parse_qs(urlsplit(edition['reader']).query)['contentId'], [p['book']])
                self.assertEqual(edition['diagnostic_questions'], ids)
                for field in ('grade', 'name', 'volume'):
                    self.assertEqual(edition[field], p[field])
                self.assertIn(f"国家平台第 {p['slide']} 图", edition['location'])
                self.assertTrue(edition['reference'].endswith(f"/image/{p['slide']}.jpg"))
                if p['printed']:
                    self.assertTrue(edition['location'].startswith(f"印刷第 {p['printed']} 页"))
                else:
                    self.assertNotIn('印刷第', edition['location'])
