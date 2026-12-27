"""Match every open placement and answer to the previous ledger and live IT bank."""
from collections import Counter
import csv
import io
import json
from pathlib import Path
import unittest
from zipfile import ZipFile


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R782'
REVIEWED = {'V016', *(f'V0{i}' for i in range(20, 30)), 'V031', 'V032', 'V052', 'V055', 'V205'}


def rows(raw):
    return list(csv.DictReader(io.StringIO(raw.decode('utf-8-sig'))))


class Ledger(unittest.TestCase):
    def test_record_identity(self):
        old, new = [json.loads((HERE.parent / release / 'remaining.json').read_bytes())
                    for release in ('R781', 'R782')]
        table = rows((HERE / 'remaining.csv').read_bytes())
        self.assertEqual(len(new), 144)
        self.assertEqual(len({g['topic'] for g in new}), 137)
        self.assertEqual(len({(g['subject'], g['edition'], g['volume']) for g in new}), 79)
        self.assertEqual({g['id'] for g, h in zip(new, old, strict=True) if g != h}, REVIEWED)
        self.assertEqual(Counter(g['kind'] for g in new if g['subject'] in
                                 {'信息科技', '化学', '生物', '科学', '地理'}),
                         dict(web=44, index=11, standard=31, data=1, pending=1))
        for g, was, entry in zip(new, old, table, strict=True):
            self.assertEqual([g[k] for k in ('id', 'subject', 'edition', 'volume', 'topic',
                                             'status', 'reason', 'reference')], list(entry.values()))
            if g['id'] not in REVIEWED:
                self.assertEqual(g, was)
                continue
            self.assertEqual(dict(g, reason=was['reason'], sources=g['sources'][:-1]), was)
            self.assertNotEqual(g['reason'], was['reason'])
            src = g['sources'][-1]
            self.assertIsNone(src['printed'])
            self.assertIsNone(src['pdf'])
            self.assertRegex(src['sha256'], r'^[0-9a-f]{64}$')

    def test_pairs_and_clauses(self):
        data = json.loads((ROOT / 'content/subjects/information-technology-senior.json').read_bytes())
        topics = {t['id']: t for t in data['topics']}
        bank = {q['id']: q for q in data['questions']}
        rules = json.loads((ROOT / 'content/standards/information-technology-senior.json').read_bytes())
        table = rows((HERE / 'review.csv').read_bytes())
        with ZipFile(HERE / 'Knowhow-R782-handoff.zip') as z:
            answers = rows(z.read('teacher/answers.csv'))
            for name in ('review.csv', 'remaining.csv', 'remaining.json'):
                self.assertEqual(z.read(name), (HERE / name).read_bytes())
        self.assertEqual([g['题组'] for g in table], ['V016', 'V016-web', 'V016-book', 'V012', 'V013', 'V014', 'V015'])
        self.assertEqual([(g['印刷页'], g['PDF页']) for g in table],
                         [('', '1'), ('', ''), ('8', '8'), ('7', '7'), ('', '7'), ('', '9'), ('6', '6')])
        self.assertEqual(len(answers), 14)
        self.assertEqual(len({a['题号'] for a in answers}), 14)
        for i, g in enumerate(table):
            pair = [g['基础题号'], g['迁移题号']]
            t = topics[g['知识点编号']]
            self.assertEqual(t['grade'], 12)
            ed, = [e for e in t['editions'] if e['reference'] == g['原件'] and e.get('diagnostic_questions') == pair]
            self.assertEqual(g['出版物或机构'], ed['name'] + ' · ' + ed['volume'])
            clause, = [c for c in rules[t['source']] if c['section'] == g['课标条款']]
            self.assertEqual(clause['reference'], g['课标原件'])
            self.assertTrue(set(pair) <= set(clause['questions']))
            for j, key in enumerate(pair):
                q = bank[key]
                answer = answers[2*i+j]
                self.assertEqual(q['topic'], t['id'])
                self.assertEqual(answer['题号'], key)
                self.assertEqual(answer['题组'], g['题组'])
                self.assertEqual(answer['答案'], 'ABCD'[q['correct']])
                self.assertEqual(answer['解析'], q['feedback'])


if __name__ == '__main__':
    unittest.main()
