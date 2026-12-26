"""Match R741 math registrations to the live questions and the R740 web placements."""
from collections import Counter
from hashlib import sha256
import json
import unittest

from grade_nine_routes import CONTENT, read
from page_reference import has_page


HERE = CONTENT.parent / 'handoff/R741'
PRIMARY = 'moe-math-2025'
SENIOR = 'moe-senior-math-2025'
PDFS = {
    PRIMARY: ('https://tiesto-math.com/standard-2025.pdf',
              '01f4a577f991c4a5c63eaeeed22008c0e99172d0d8771b3636efcacea7e4d601'),
    SENIOR: ('https://qn1-next.xuetangonline.com/17853001792031.pdf',
             'f520c1645c88819af0b190192e4b2fc49bbba7da156a82f04adec56c6131c3e1'),
}
CHANGED = {'V112', 'V113', 'V114', 'V117', 'V118', 'V119', 'V120', 'V121', 'V122'}
# R740 (3170a7d3). Scope both snapshots to the 32 distinct web questions so
# unrelated additions to the math curriculum do not change the archived baseline.
OLD_QUESTIONS = '946c0f9644241f30e538d3abad5c65ba9933abf340aff49cb26d8519fca9dace'
OLD_REGISTRATIONS = '0d7bab2e45b2d6388fcf9ebc9f17f4ed8ac07dfafc0d83bc0c861ffa8f5f8ee0'


def fingerprint(value):
    return sha256(json.dumps(value, ensure_ascii=False, sort_keys=True).encode()).hexdigest()


class MathWebRegistrations(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.records = read(HERE / 'math.json')
        cls.additions = read(HERE / 'registrations.json')
        cls.remaining = {r['id']: r for r in read(HERE.parent / 'R740/remaining.json') if r['subject'] == '数学'}
        cls.web = {r['url']: r['section'] for r in read('practice/math-web-sections.json')}
        cls.standards = read('standards/math.json')
        cls.ids = {q for r in cls.records for e in r['entries'] for q in e['questions']}
        wanted = {r['topic'] for r in cls.records}
        cls.topics, cls.bank = {}, {}
        for path in ('curriculum.json', 'subjects/math.json'):
            data = read(path)
            for name, keys, target in [('topics', wanted, cls.topics), ('questions', cls.ids, cls.bank)]:
                for item in data[name]:
                    key = item['id']
                    if key in keys:
                        if key in target:
                            raise AssertionError(f'Duplicate {name} ID {key}')
                        target[key] = item
            del data

    def test_fifteen_volumes_and_seventeen_web_sections(self):
        self.assertEqual([r['id'] for r in self.records], [f'V{i}' for i in range(109, 124)])
        self.assertEqual(self.remaining.keys(), {r['id'] for r in self.records})
        self.assertEqual(len(self.topics), 15)
        self.assertEqual(len(self.ids), 32)
        self.assertEqual(self.bank.keys(), self.ids)
        self.assertEqual(fingerprint(self.bank), OLD_QUESTIONS)
        pairs = Counter()
        for row in self.records:
            code, key = row['id'], row['topic']
            previous, topic = self.remaining[code], self.topics[key]
            for field in ('topic', 'edition', 'volume', 'subject', 'status'):
                self.assertEqual(row[field], previous[field], (code, field))
            self.assertEqual(row['title'], topic['title'])
            self.assertEqual(row['subject'], topic['subject'])
            self.assertEqual(row['grade'], topic['grade'])
            self.assertEqual(row['grade'], 6 if code == 'V109' else 12)
            self.assertIsNone(row['printed'])
            books = {i: b for i, b in enumerate(topic['editions'])
                     if (b['name'], b['volume']) == (row['edition'], row['volume']) and b.get('diagnostic_questions')}
            self.assertEqual(len(books), 2 if code in ('V109', 'V113') else 1, code)
            self.assertEqual([e['index'] for e in row['entries']], list(books))
            for entry in row['entries']:
                book = books[entry['index']]
                self.assertFalse(has_page(book), code)
                self.assertEqual(book['grade'], row['grade'])
                for field in ('chapter', 'reference', 'location'):
                    self.assertEqual(entry[field], book[field], (code, field))
                self.assertEqual(entry['web_section'], self.web[book['reference']])
                pair = entry['questions']
                self.assertEqual(pair, book['diagnostic_questions'])
                pairs[tuple(pair)] += 1
                self.assertEqual(set(pair), entry['match'].keys())
                self.assertTrue(entry['usage'].strip())
                self.assertEqual([bool(self.bank[q].get('transfer')) for q in pair], [False, True])
                for qid in pair:
                    self.assertEqual(self.bank[qid]['topic'], key)
                    self.assertFalse(self.bank[qid].get('preview'))
                    self.assertTrue(self.bank[qid]['prompt'].strip() and entry['match'][qid].strip())
                source, section = entry['standard'], entry['section']
                self.assertEqual(source, PRIMARY if code == 'V109' else SENIOR)
                clause, = [r for r in self.standards[source] if r['section'] == section]
                self.assertIn(key, clause['topics'])
                self.assertEqual(entry['outcome'], clause['outcome'])
                url, digest = PDFS[source]
                printed, = entry['standard_pages']
                self.assertIn(f'印刷第{printed}页', section)
                self.assertEqual(entry['standard_pdf_pages'], [printed + 3])
                self.assertEqual(entry['standard_reference'], f'{url}#page={printed+3}')
                self.assertEqual(entry['standard_sha256'], digest)
        self.assertEqual(pairs.total(), 17)
        self.assertEqual(len(pairs), 16)
        self.assertEqual(pairs['math.ratio-allocation.q3', 'math.ratio-allocation.q4'], 2)

    def test_only_the_ten_supported_pairs_changed(self):
        self.assertEqual(len(self.additions), 10)
        self.assertEqual(Counter(a['id'] for a in self.additions), Counter(CHANGED) + Counter(V113=1))
        self.assertEqual(len({a['section'] for a in self.additions}), 8)
        self.assertEqual(len({tuple(a['pair']) for a in self.additions}), 10)
        additions = {(a['id'], a['index']): a for a in self.additions}
        self.assertEqual(len(additions), 10)
        current = Counter((source, clause['section'], qid)
                          for source, clauses in self.standards.items() for clause in clauses
                          for qid in clause.get('questions', ()) if qid in self.ids)
        new = [(a['standard'], a['section'], q) for a in self.additions for q in a['questions']]
        self.assertEqual(len(new), 19)
        added_ids = {q for _, _, q in new}
        self.assertEqual(len(added_ids), 19)
        # Check membership and multiplicity before subtracting so a missing or
        # doubly registered ID cannot disappear in Counter subtraction.
        self.assertEqual(Counter({k: v for k, v in current.items() if k[2] in added_ids}), Counter(new))
        prior = current - Counter(new)
        self.assertEqual(prior.total(), 20)
        self.assertEqual(fingerprint(sorted(prior.elements())), OLD_REGISTRATIONS)
        for row in self.records:
            code = row['id']
            for entry in row['entries']:
                source, section, pair = entry['standard'], entry['section'], entry['questions']
                before = [q for q in pair if prior[source, section, q]]
                after = [q for q in pair if current[source, section, q]]
                self.assertEqual(entry['registered'], before, code)
                self.assertEqual(entry['proposed'], [q for q in after if q not in before], code)
                if code == 'V111':
                    self.assertEqual(entry['decision'], '暂缓登记')
                    self.assertEqual((before, after), ([], []))
                    self.assertIn('定积分', entry['usage'])
                    self.assertTrue(all('积分' in text for text in entry['match'].values()))
                    continue
                self.assertEqual(after, pair, code)
                if code not in CHANGED:
                    self.assertEqual(entry['decision'], '已有共同登记')
                    self.assertEqual(before, pair)
                    continue
                self.assertEqual(entry['decision'], '建议补登')
                self.assertEqual(before, pair[:1] if code == 'V112' else [])
                change = additions.pop((code, entry['index']))
                for field in ('id', 'topic', 'grade'):
                    self.assertEqual(change[field], row[field])
                for field in ('standard', 'section', 'standard_pages', 'standard_pdf_pages', 'standard_reference',
                              'standard_sha256', 'reference', 'chapter', 'location', 'usage'):
                    self.assertEqual(change[field], entry[field], (code, field))
                self.assertEqual(change['pair'], pair)
                self.assertEqual(change['questions'], entry['proposed'])
                self.assertEqual(change['reason'], entry['match'])
        self.assertFalse(additions)


if __name__ == '__main__':
    unittest.main()
