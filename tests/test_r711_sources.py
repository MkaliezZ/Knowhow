"""R711 source inventory, printed pages, edition boundaries and curriculum evidence."""
from collections import Counter
import hashlib
import json
from pathlib import Path
import runpy
import unittest
from unittest.mock import patch

HERE = Path(__file__).resolve().parents[1] / 'handoff/R711'
VERIFY = runpy.run_path(str(HERE / 'verify.py'))


class SourceReview(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.data = {key: VERIFY['read'](key) for key in (
            'new', 'review', 'audit', 'others', 'related', 'corrections',
            'math-sources', 'english-sources', 'politics-sources',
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
        for name, count in [('math', 116), ('english', 61), ('politics', 22)]:
            manifest = self.data[name + '-sources']
            self.assertEqual(len(manifest), count)
            for source in manifest:
                self.assertNotIn(source['url'], signatures)
                signatures[source['url']] = source['sha256']
        for row in self.data['new'] + self.data['audit']:
            self.assertEqual(signatures[row['reference']], row['sha256'])
        shared = Counter(p['reference'] for p in self.data['review'])
        self.assertEqual(Counter(shared.values()), {1: 30, 2: 1})
        for row in self.data['review'] + self.data['related']:
            self.assertEqual(signatures.setdefault(row['reference'], row['sha256']), row['sha256'])
        self.assertEqual(len(signatures), 231)
        self.assertEqual(len(set(signatures.values())), 231)
        digest = hashlib.sha256(json.dumps(signatures, sort_keys=True).encode()).hexdigest()
        self.assertEqual(digest, '454aff802fd3e00df24a787f6937377f22a8a1ff3aa54426d5a78f2fb56cd76a')

    def test_book_pages_and_clause_counts(self):
        for subject, n, counts, total in [('数学', 39, [11, 8, 12], 18),
                                           ('英语', 32, [29, 12, 14], 41)]:
            rows = [[p for p in self.data[key] if p['subject'] == subject]
                    for key in ('new', 'audit', 'review')]
            self.assertEqual(list(map(len, rows)), [n, 21, 16])
            self.assertEqual([len({p['section'] for p in group}) for group in rows], counts)
            self.assertEqual(len({p['section'] for group in rows for p in group}), total)
            original = rows[0] + rows[1]
            self.assertEqual(len({p['printed'] for p in original}), n + 21)
            for row in original:
                self.assertEqual(row['leaf'], row['printed'] + 6)
                self.assertEqual((row['volume'], row['grade']), ('五年级下册', 5))
            for row in rows[1]:
                pair, = row['pair_evidence']
                self.assertEqual(pair['questions'], row['questions'])
                self.assertTrue(pair['reference'].endswith('#page=' + str(pair['printed_pages'][0] + 3)))

    def test_reject_mismatched_images_and_directory_entries(self):
        eng = {p['filename']: p for p in self.data['english-sources']}
        math = {p['filename']: p for p in self.data['math-sources']}
        self.reject('english-sources', eng['e1.jpg'], purpose='2014 年审定')
        self.reject('english-sources', eng['e109.jpg'], purpose='旧版后记')
        self.reject('english-sources', eng['e2.jpg'], url=eng['e1.jpg']['url'])
        self.reject('math-sources', math['m8.jpg'], activity='MA5-F02')
        self.reject('math-sources', math['m4.jpg'], purpose='正文')
        self.reject('math-sources', math['m.pdf'], leaf=math['m.pdf']['printed'])
        self.reject('math-sources', math['m1.jpg'], sha256='0' * 64)
        tasks = self.by_activity
        self.reject('new', tasks['MA5-F01'], leaf=7)
        self.reject('new', tasks['MA5-F01'], unit='总复习')
        self.reject('new', tasks['EN5-F12'], volume='三年级下册')
        self.reject('new', tasks['EN5-F12'], unit='Unit One')
        self.reject('new', tasks['EN5-F12'], chapter=tasks['EN5-F12']['chapter'].replace('nd, nk, nt', 'oo'))
        self.reject('new', tasks['EN5-F32'], chapter='Reading for Pleasure · Lesson 28')
        self.reject('new', tasks['EN5-F01'], standard_pages=[13])
        self.reject('standard-evidence', self.data['standard-evidence'][0], excerpt='')

    def test_reject_substitution_in_old_pair_evidence(self):
        audit = {p['topic']: p for p in self.data['audit']}
        for key, suffixes in [('math.cuboid-edge-lengths-by-parallel-groups', ['.q1', '.q3']),
                              ('english.ask-about-a-found-item', ['.r665.basic', '.r665.transfer'])]:
            row = audit[key]
            self.assertEqual(row['questions'], [key + s for s in suffixes])
            pair, = row['pair_evidence']
            self.reject('audit', row, pair_evidence=[dict(pair, printed_pages=[1])])
            default = [key + '.q1', key + '.q2']
            self.reject('audit', row, questions=default, pair_evidence=[dict(pair, questions=default)])
        self.reject('english-original', self.data['english-original'][0], diagnostic_questions=[])
        self.reject('english-original', self.data['english-original'][0], reader='another book')
        self.reject('placement-check', self.data['placement-check'][0], printed=99)

    def test_review_spread_shared_page_and_six_repairs(self):
        tasks = self.by_activity
        extra, = self.data['related']
        start = tasks['EN5-G01']
        self.assertEqual((start['printed'], start['leaf'], extra['printed'], extra['leaf']), (36, 39, 37, 40))
        self.reject('review', start, location='印刷第 36 页')
        self.reject('related', extra, leaf=39)
        self.reject('related', extra, sha256='9' * 64)
        left, right = tasks['EN5-G09'], tasks['EN5-G10']
        self.assertEqual((left['printed'], right['printed']), (51, 51))
        self.assertEqual(left['reference'], right['reference'])
        self.assertNotEqual(left['section'], right['section'])
        self.reject('review', right, grade=6)
        self.reject('review', left, sha256='9' * 64)
        self.reject('review', right, questions=left['questions'], route_questions=left['questions'])
        self.reject('review', tasks['MA5-G06'], name='人教版（2011课标）')
        self.reject('review', tasks['MA5-G16'], name='人教版（旧版）')
        old_pair = tasks['MA5-G11']
        self.assertEqual(old_pair['questions'][1], old_pair['topic'] + '.q3')
        self.assertEqual({p['topic'] for p in self.data['corrections']},
                         {tasks[f'EN5-G{i:02d}']['topic'] for i in (2, 3, 4, 14, 15, 16)})
        fix = self.data['corrections'][0]
        self.reject('corrections', fix, previous=fix['current'])

    def test_politics_pdf_offsets_and_curriculum_support(self):
        pages = self.data['others']
        self.assertEqual(len(pages), 45)
        self.assertEqual(len({p['topic'] for p in pages}), 30)
        self.assertEqual(len({p['section'] for p in pages}), 30)
        self.assertEqual(len({p['reference'] for p in pages}), 37)
        self.assertEqual(Counter(p['grade'] for p in pages), {10: 5, 11: 20, 12: 20})
        self.assertEqual(sum(p['grade'] < p['topic_grade'] for p in pages), 7)
        self.assertEqual(Counter(tuple(p['bridge_standard_pages']) for p in pages if 'bridge_outcome' in p),
                         {(15,): 2, (16,): 2, (20,): 1, (29,): 3})
        extra = [q for p in pages for q in p.get('supporting_pages', [])]
        self.assertEqual(sum(bool(p.get('supporting_pages')) for p in pages), 9)
        self.assertEqual(len(extra), 11)
        self.assertEqual(len({p['reference'] for p in pages + extra}), 48)
        for row in pages:
            self.assertEqual(row['standard_pdf_pages'], [row['standard_pages'][0] + 3])
            self.assertEqual(row['standard_questions'], row['questions'])
            for other in row.get('supporting_pages', []):
                self.assertEqual(other['sha256'], row['sha256'])
                self.assertEqual(other['printed'] - other['leaf'], row['printed'] - row['leaf'])

    def test_reject_wrong_law_version_guide_pagination_and_bridge(self):
        docs = {p['file']: p for p in self.data['politics-sources']}
        self.reject('politics-sources', docs['l20.pdf'], description='中华人民共和国律师法，旧文本')
        self.reject('politics-sources', docs['n0.pdf'], sha256='0' * 64)
        pages = self.data['others']
        guide, = [p for p in pages if p['book'] == 'real.pdf']
        self.assertIsNone(guide['printed'])
        self.reject('others', guide, printed=1)
        law, = [p for p in pages if p['book'] == 'l15.pdf']
        self.assertEqual((law['leaf'], law['printed']), (9, 590))
        self.reject('others', law, reader=law['reference'])
        self.reject('others', law, reference=law['reference'].replace('&fileId=', ''))
        self.reject('others', law, supporting_pages=law['supporting_pages'][:1])
        self.reject('others', law, standard_pages=[33], standard_pdf_pages=[36])
        self.reject('others', law, standard_questions=guide['questions'])
        self.reject('others', law, questions=guide['questions'], standard_questions=guide['questions'])
        for book, printed in [('l24.pdf', 1153), ('l25.pdf', 791)]:
            clause, = [p for p in pages if p['book'] == book and p.get('supporting_pages')]
            following, = clause['supporting_pages']
            self.assertEqual(following['printed'], printed)
            self.reject('others', clause, supporting_pages=[])
        letter, = [p for p in pages if p['book'] == 'sheng.pdf']
        self.assertEqual((letter['leaf'], letter['printed']), (169, 144))
        front, = letter['supporting_pages']
        self.reject('others', letter, supporting_pages=[dict(front, printed=144)])
        trial, = [p for p in pages if p['printed'] == 98]
        self.reject('others', trial, grade=12)
        self.reject('others', trial, bridge_standard_pages=trial['standard_pages'])
        self.reject('others', trial, bridge_outcome='选择性必修2 第4.4项')
        self.reject('others', trial, standard_file='n4.pdf')


if __name__ == '__main__':
    unittest.main()
