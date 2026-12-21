"""R713 source inventory, printed pages, edition boundaries and curriculum evidence."""
from collections import Counter
import hashlib
import json
from pathlib import Path
import runpy
import unittest
from unittest.mock import patch

HERE = Path(__file__).resolve().parents[1] / 'handoff/R713'
VERIFY = runpy.run_path(str(HERE / 'verify.py'))


class SourceReview(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.data = {key: VERIFY['read'](key) for key in (
            'new', 'review', 'audit', 'others', 'related', 'corrections',
            'math-sources', 'english-sources', 'science-sources', 'science-original', 'changes', 'deferred',
            'standard-evidence', 'placement-check', 'english-original')}
        cls.by_activity = {p['activity']: p for p in cls.data['new'] + cls.data['review']}

    @staticmethod
    def verify(data):
        # Supply both direct arguments and side files from the same in-memory copy.
        with patch.dict(VERIFY['source_check'].__globals__, read=data.__getitem__):
            VERIFY['textbook_check'](data['new'], data['review'])
            VERIFY['source_check'](None, data['new'], data['review'], data['others'])

    def reject(self, name, record, /, **changes):
        with self.subTest(file=name, key=record.get('activity') or record.get('topic'),
                          fields=list(changes)):
            self.assertTrue(all(record[k] != v for k, v in changes.items()))
            rows = [dict(row, **changes) if row is record else row for row in self.data[name]]
            self.assertNotEqual(rows, self.data[name])
            with self.assertRaises(ValueError):
                self.verify({**self.data, name: rows})

    def test_source_map_and_distinct_pages(self):
        self.verify(self.data)
        signatures = {}
        for name, count in [('math', 179), ('english', 154), ('science', 12)]:
            manifest = self.data[name + '-sources']
            self.assertEqual(len(manifest), count)
            for source in manifest:
                self.assertNotIn(source['url'], signatures)
                signatures[source['url']] = source['sha256']
        for row in self.data['new'] + self.data['audit']:
            self.assertEqual(signatures[row['reference']], row['sha256'])
        shared = Counter(p['reference'] for p in self.data['review'])
        self.assertEqual(Counter(shared.values()), {1: 62, 2: 1})
        for row in self.data['review'] + self.data['related']:
            self.assertEqual(signatures.setdefault(row['reference'], row['sha256']), row['sha256'])
        self.assertEqual(len(signatures), 420)
        self.assertEqual(len(set(signatures.values())), 419)
        digest = hashlib.sha256(json.dumps(signatures, sort_keys=True).encode()).hexdigest()
        self.assertEqual(digest, '131737668a9fdfa55b19d7ed25f83a0527084e96f073716b2069ba44e2460fd5')
        self.verify({k: rows[::-1] for k, rows in self.data.items()})

    def test_book_pages_and_clause_counts(self):
        for subject, sizes, counts, total in [('数学', [43, 13, 32], [27, 12, 23], 39),
                                               ('英语', [41, 1, 32], [25, 1, 24], 40)]:
            rows = [[p for p in self.data[key] if p['subject'] == subject]
                    for key in ('new', 'audit', 'review')]
            self.assertEqual(list(map(len, rows)), sizes)
            self.assertEqual([len({p['section'] for p in group}) for group in rows], counts)
            self.assertEqual(len({p['section'] for group in rows for p in group}), total)
            primary = rows[0] + rows[1]
            self.assertEqual(len({p['printed'] for p in primary}), sum(sizes[:2]))
            for row in primary:
                self.assertEqual(row['leaf'], row['printed'] + (9 if subject == '数学' else 7))
                self.assertEqual((row['volume'], row['grade']), ('九年级上册', 9))
            for row in rows[1]:
                pair, = row['pair_evidence']
                self.assertEqual(pair['questions'], row['questions'])
                self.assertTrue(pair['reference'].endswith('#page=' + str(pair['printed_pages'][0] + 3)))
        self.assertEqual(len({q for k in ('new', 'audit', 'review')
                              for p in self.data[k] for q in p['questions']}), 324)

    def test_reject_mismatched_images_and_directory_entries(self):
        eng = {p['filename']: p for p in self.data['english-sources']}
        math = {p['filename']: p for p in self.data['math-sources']}
        for leaf in (1, 2, 3, 5, 6, 7, 9, 10, 120, 153):
            self.reject('english-sources', eng[f'e{leaf}.jpg'], purpose='正文')
        self.reject('english-sources', eng['e2.jpg'], url=eng['e1.jpg']['url'])
        self.reject('math-sources', math['m12.jpg'], activity='MA9-F02')
        self.reject('math-sources', math['m9.jpg'], purpose='正文')
        self.reject('math-sources', math['m.pdf'], leaf=math['m.pdf']['printed'])
        self.reject('math-sources', math['m1.jpg'], sha256='0' * 64)
        tasks = self.by_activity
        self.reject('new', tasks['MA9-F01'], leaf=8)
        self.reject('new', tasks['MA9-F31'], unit='第二十章 解直角三角形')
        self.reject('new', tasks['EN9-F12'], volume='九年级下册')
        self.reject('new', tasks['EN9-F12'], unit='Unit One')
        self.reject('new', tasks['EN9-F12'], topic_grade=8)
        self.reject('new', tasks['EN9-F25'], chapter=tasks['EN9-F28']['chapter'])
        self.reject('new', tasks['EN9-F01'], standard_pages=[13])
        self.reject('standard-evidence', self.data['standard-evidence'][0], excerpt='')
        self.assertEqual(tasks['MA9-F35']['standard_pages'], [66, 67])
        self.reject('new', tasks['MA9-F35'], standard_pages=[66])
        self.assertEqual(tasks['EN9-F25']['standard_pages'], [31])
        self.reject('new', tasks['EN9-F25'], standard_pages=[30])

    def test_reject_substitution_in_old_pair_evidence(self):
        audit = {p['topic']: p for p in self.data['audit']}
        for key, page, leaf in [('math.map-pair-order', 2, 11), ('english.news-channel-reason', 3, 10)]:
            row = audit[key]
            self.assertEqual((row['printed'], row['leaf']), (page, leaf))
            self.assertEqual(row['questions'], [key + '.r680.basic', key + '.r680.transfer'])
            pair, = row['pair_evidence']
            self.reject('audit', row, pair_evidence=[dict(pair, printed_pages=[1])])
            default = [key + '.q1', key + '.q2']
            self.reject('audit', row, questions=default, pair_evidence=[dict(pair, questions=default)])
            self.reject('audit', row, previous_sha256='1' * 64)
        self.reject('english-original', self.data['english-original'][0], diagnostic_questions=[])
        self.reject('english-original', self.data['english-original'][0], reader='another book')
        self.reject('placement-check', self.data['placement-check'][0], printed=99)
        self.reject('placement-check', self.data['placement-check'][0], checks=['', ''])

    def test_unnumbered_opener_and_its_three_supporting_images(self):
        p = self.by_activity['MA9-G25']
        self.assertEqual((p['printed'], p['page_sequence'], p['leaf']), ('', 1, 8))
        self.reject('review', p, printed=1)
        self.reject('review', p, page_sequence=2)
        self.reject('review', p, location='印刷第 1 页')
        self.reject('review', p, observation='章首')
        side = {row['leaf']: row for row in self.data['related'] if row['activity'] == 'MA9-G25'}
        self.assertEqual({k: v['printed'] for k, v in side.items()}, {6: None, 9: 2, 24: 17})
        self.reject('related', side[6], printed=0)
        self.reject('related', side[9], activity='MA9-G24')
        self.reject('related', side[24], leaf=17)

    def test_shared_pages_and_cdn_alias(self):
        tasks = self.by_activity
        refs = self.data['related']
        self.assertEqual(len(refs), 13)
        self.assertEqual(len({p['activity'] for p in refs}), 8)
        self.assertEqual(tasks['MA9-G21']['reference'], tasks['MA9-G28']['reference'])
        self.assertNotEqual(tasks['MA9-G21']['questions'], tasks['MA9-G28']['questions'])
        side = {p['activity']: p for p in refs}
        self.assertEqual(side['EN9-G03']['reference'], tasks['EN9-G05']['reference'])
        other = side['MA9-G18']
        self.assertNotEqual(other['reference'], tasks['MA9-G30']['reference'])
        self.assertEqual(other['sha256'], tasks['MA9-G30']['sha256'])
        self.reject('related', other, reference=tasks['MA9-G30']['reference'])
        for p in refs:
            self.reject('related', p, sha256='0' * 64)
        with self.assertRaises(ValueError):
            self.verify({**self.data, 'related': refs[1:] + refs[1:2]})

    def test_grade_nine_review_keeps_routed_pairs(self):
        tasks = self.by_activity
        rows = self.data['review']
        self.assertEqual(Counter((p['subject'], p['volume']) for p in rows), {
            ('英语', '九年级上册'): 25, ('英语', '九年级全一册'): 7,
            ('数学', '九年级上册'): 20, ('数学', '九年级下册'): 12})
        self.assertEqual({(p['grade'], p['topic_grade'], p['band']) for p in rows}, {(9, 9, '初中')})
        self.assertEqual(self.data['corrections'], [])
        self.reject('review', tasks['EN9-G07'], standard_pages=[30])
        self.reject('review', tasks['EN9-G26'], section='三级 表12 语篇知识 1')
        self.reject('review', tasks['EN9-G09'], grade=8)
        self.reject('review', tasks['MA9-G21'], band='小学')
        self.reject('review', tasks['MA9-G21'], cross=tasks['EN9-G28']['topic'])
        for code in ('EN9-G09', 'MA9-G21', 'MA9-G28'):
            row = tasks[code]
            questions = row['questions'][::-1]
            self.reject('review', row, questions=questions, route_questions=questions)
        # The subject neighbour may be re-ranked without moving a textbook or changing its questions.
        updated = [dict(p, same='english.new-neighbour') if p['activity'] == 'EN9-G09' else p for p in rows]
        self.verify({**self.data, 'review': updated})


if __name__ == '__main__':
    unittest.main()
