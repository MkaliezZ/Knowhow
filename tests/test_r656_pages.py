import json
from pathlib import Path
import unittest
from urllib.parse import parse_qs, urlsplit

ROOT = Path(__file__).resolve().parents[1]


def read(path):
    return json.loads((ROOT / path).read_bytes())


class GradeTwoAndEnglish(unittest.TestCase):
    def test_page_activities(self):
        pages = read('handoff/R656/pages.json')
        candidates = {r['book']: r for r in read('handoff/R655/grade2-candidates.json')}
        english = read('content/textbooks/english-parallel-pages-r656.json')
        self.assertEqual([r for r in pages if r['standard'] == 'en-comp-2025'], english)
        self.assertEqual(len(english), 3)
        self.assertEqual(len(pages), 15)
        self.assertEqual(len({p['book'] for p in pages}), 15)
        self.assertEqual({r['book'] for r in pages if r['standard'] == 'moe-math-2025'},
                         set(candidates))
        self.assertEqual(len({q for p in pages for q in p['questions']}), 30)
        topics, questions, links, standards = {}, {}, [], {}
        for subject in ('english', 'math'):
            standards.update(read(f'content/standards/{subject}.json'))
        for file in ('math', 'english-primary', 'english-junior-grade7'):
            pack = read(f'content/subjects/{file}.json')
            topics.update((t['id'], t) for t in pack['topics'])
            questions.update((q['id'], q) for q in pack['questions'])
            links.extend(pack['links'])
        for p in pages:
            with self.subTest(book=p['book']):
                k = p['topic']
                topic = topics[k]
                self.assertEqual(topic['grade'], p['grade'])
                e, = [e for e in topic['editions'] if e['reference'] == p['reference']]
                for field in ('grade', 'name', 'volume'):
                    self.assertEqual(e[field], p[field])
                self.assertEqual(parse_qs(urlsplit(e['reader']).query)['contentId'], [p['book']])
                self.assertTrue(e['location'].startswith(
                    f"印刷第 {p['printed']} 页（国家平台第 {p['slide']} 图，本册原图）"))
                ids = p['questions']
                self.assertEqual(e['diagnostic_questions'], ids)
                self.assertEqual([(questions[q]['topic'], questions[q].get('transfer', False))
                                  for q in ids], [(k, False), (k, True)])
                self.assertTrue(any(r['section'] == p['section'] and k in r['topics']
                                    and set(ids) <= set(r['questions'])
                                    for r in standards[p['standard']]))
                if p['book'] in candidates:
                    original = candidates[p['book']]
                    for field in ('cover', 'cover_sha256', 'reference', 'sha256',
                                  'printed', 'slide', 'grade', 'volume'):
                        self.assertEqual(p[field], original[field])
                    self.assertTrue(e['name'].startswith(original['edition']))
                    self.assertEqual('五四学制' in e['name'], '五•四学制' in original['stage'])
                    replacements = {
                        '冀教版': 'math.pep2b-duration-unit',
                        '北京版': 'math.pep2b-trial-product',
                        '西南大学版': 'math.cross-one-hundred-by-counting-tens',
                        '青岛版': 'math.pep2b-whole-groups',
                    }
                    expected = original['candidate_topic']
                    if p['volume'] == '二年级下册' and original['stage'] == '小学':
                        expected = replacements.get(original['edition'], expected)
                    self.assertEqual(k, expected)
                else:
                    source, = [a for a in topic['editions']
                               if a['reference'] == p['comparison_reference']
                               and a.get('diagnostic_questions') == ids]
                    self.assertIn(p['comparison'], source['reader'])
                    self.assertNotEqual(p['comparison'], p['book'])
                    self.assertEqual(source['grade'], p['grade'])
                    self.assertEqual(source['volume'], p['volume'])
        new, = [p for p in pages if p['new']]
        self.assertEqual({r['prerequisite'].split('.')[0] for r in links
                          if r['unlocks'] == new['topic']}, {'chinese', 'math'})

    def test_abacus_progression(self):
        pack = read('content/subjects/math.json')
        start = 'math.sh54-2b-read-one-abacus-rod'
        end = 'math.abacus-beads-active-rod-value'
        self.assertTrue(any(edge['prerequisite'] == start and edge['unlocks'] == end
                            for edge in pack['links']))
        for key in (start, end):
            topic, = [t for t in pack['topics'] if t['id'] == key]
            self.assertTrue(any('五四学制' in e['name'] and e['volume'] == '二年级下册'
                                and len(e.get('diagnostic_questions', [])) == 2
                                for e in topic['editions']))
