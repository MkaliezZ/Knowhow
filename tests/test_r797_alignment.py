"""R797: verify the exact question links for 75 original and 76 companion pairs."""
from collections import Counter
import csv
import json
from pathlib import Path
from runpy import run_path
import unittest

ROOT = Path(__file__).resolve().parents[1]
align = run_path(str(ROOT / 'handoff/R797/alignment.py'))['align']
STEMS = {'信息科技': 'information-technology-senior', '化学': 'chemistry', '历史': 'history',
         '地理': 'geography', '思想政治': 'politics', '生物': 'biology', '科学': 'science'}
# Zero-based indices for this release. Later editions may be appended to the same topics.
OTHER = {
    16: 3, 20: 4, 21: 3, 22: 6, 23: 3, 24: 5, 25: 3, 26: 6, 27: 5, 28: 4, 29: 3,
    30: 7, 31: 7, 32: 7, 33: 11, 34: 14,
    35: 4, 36: 5, 37: 5, 38: 8, 39: 6, 40: 11, 41: 8, 42: 5, 43: 8, 44: 3, 45: 4,
    46: 4, 47: 3, 48: 7, 49: 6, 50: 4, 51: 7, 52: 5, 53: 2, 54: 4, 56: 9, 57: 5,
    58: 5, 59: 3, 60: 4, 61: 6,
    62: 2, 63: 2, 65: 3, 66: 4, 67: 3, 70: 2, 71: 2, 72: 2, 74: 3, 75: 2, 76: 2,
    81: 3, 86: 1, 87: 3, 88: 4, 89: 3, 100: 2, 101: 2, 103: 2, 106: 2,
    124: 4, 125: 3, 129: 4, 130: 5, 131: 5, 134: 5, 135: 4, 140: 1, 141: 5, 142: 5,
    143: 5, 145: 5, 146: 3, 206: 5,
}


def read(path):
    return json.loads((ROOT / path).read_text(encoding='utf-8'))


class TestAlignment(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.gaps = {x['id']: x for x in read('handoff/R792/remaining.json')
                    if x['subject'] not in ('英语', '数学')}
        cls.anchors = {x['id']: x for x in read('handoff/R788/anchors.json')}
        with (ROOT / 'handoff/R788/standards.csv').open(encoding='utf-8-sig', newline='') as f:
            cls.chem = {x['题组']: x for x in csv.DictReader(f) if x['课标编号'] == 'moe-senior-chemistry-2025'}

    def expected(self, key, rules, topic, ids):
        exact, broader = [], []
        for source, entries in rules.items():
            for c in entries:
                if topic not in c['topics']:
                    continue
                linked = set(ids).intersection(c['questions'])
                kind = ('题组' if len(linked) == 2 else '基础题' if ids[0] in linked
                        else '迁移题' if linked else '知识点')
                if key in self.chem and c['section'] == self.chem[key]['课标条款']:
                    self.assertEqual(source, self.chem[key]['课标编号'])
                    url = self.chem[key]['课标原件']
                    page = {'V030': 61, 'V031': 53, 'V032': 53, 'V033': 59}[key]
                else:
                    url, page = c.get('reference', ''), c.get('printed_pages', [None])[0]
                (exact if linked else broader).append(dict(standard=source, section=c['section'],
                                                           reference=url, printed=page, kind=kind))
        return exact or broader

    def test_all_registered_and_companion_pairs(self):
        self.assertEqual(self.gaps.keys(), {f'V{i:03}' for i in OTHER})
        counts = Counter()
        shared, topic_only = 0, []
        for subject, stem in STEMS.items():
            rules = read(f'content/standards/{stem}.json')
            topics = {x['id']: x['editions'] for x in read(f'content/subjects/{stem}.json')['topics']}
            for key, gap in self.gaps.items():
                if gap['subject'] != subject:
                    continue
                topic = gap['topic']
                editions = topics[topic]
                number = int(key[1:])
                original = [e for e in editions if (e['name'], e['volume']) == (gap['edition'], gap['volume'])]
                cases = {'另册': editions[OTHER[number]]}
                self.assertNotIn(cases['另册'], original)
                if key == 'V065':
                    self.assertFalse(any(e.get('diagnostic_questions') for e in original))
                elif 20 <= number <= 29 or key == 'V206':
                    cases['原登记'] = original[0]
                else:
                    cases['原登记'] = editions[self.anchors[key]['index']]
                    self.assertIn(cases['原登记'], original)
                for label, edition in cases.items():
                    with self.subTest(key=key, label=label):
                        ids = edition['diagnostic_questions']
                        self.assertEqual(len(set(ids)), 2)
                        got = align(subject, topic, ids)
                        self.assertEqual(got, self.expected(key, rules, topic, ids))
                        self.assertTrue(got)
                        self.assertTrue(all(r['reference'].startswith('https://') and
                                            type(r['printed']) is int and r['printed'] > 0 for r in got))
                        counts.update(r['kind'] for r in got)
                        if any(r['kind'] == '题组' for r in got):
                            shared += 1
                        elif all(r['kind'] == '知识点' for r in got):
                            topic_only.append((key, label))
        self.assertEqual(shared, 149)
        self.assertEqual(sorted(topic_only), [('V034', '另册'), ('V066', '另册')])
        self.assertEqual(counts, {'题组': 155, '迁移题': 1, '知识点': 6})

    def test_question_order_and_missing_inputs(self):
        row = self.anchors['V034']
        topic, ids = row['topic'], row['questions']
        self.assertEqual([x['kind'] for x in align('历史', topic, ids[::-1]) if x['section'] == '史学入门 1.7'],
                         ['基础题'])
        for pair in ([], ids[:1], [ids[0]] * 2, [ids[0], 'unknown'], self.anchors['V041']['questions']):
            self.assertEqual(align('历史', topic, pair), [])
        self.assertEqual(align('地理', topic, ids), [])
        self.assertEqual(align('历史', 'unknown', ids), [])
        self.assertEqual(align('未知', topic, ids), [])


if __name__ == '__main__':
    unittest.main()
