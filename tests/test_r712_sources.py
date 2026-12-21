"""R712 source inventory, printed pages, edition boundaries and curriculum evidence."""
from collections import Counter
import hashlib
import json
from pathlib import Path
import runpy
import unittest
from unittest.mock import patch

HERE = Path(__file__).resolve().parents[1] / 'handoff/R712'
VERIFY = runpy.run_path(str(HERE / 'verify.py'))


class SourceReview(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.data = {key: VERIFY['read'](key) for key in (
            'new', 'review', 'audit', 'others', 'related', 'corrections',
            'math-sources', 'english-sources', 'it-sources', 'math-shared',
            'standard-evidence', 'placement-check', 'english-original')}
        cls.by_activity = {p['activity']: p for p in cls.data['new'] + cls.data['review']}

    @staticmethod
    def verify(data):
        # Supply both direct arguments and side files from the same in-memory copy.
        with patch.dict(VERIFY['source_check'].__globals__, read=data.__getitem__):
            VERIFY['textbook_check'](data['new'], data['review'])
            VERIFY['check_shared'](None)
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
        for name, count in [('math', 107), ('english', 68), ('it', 21)]:
            manifest = self.data[name + '-sources']
            self.assertEqual(len(manifest), count)
            for source in manifest:
                self.assertNotIn(source['url'], signatures)
                signatures[source['url']] = source['sha256']
        for row in self.data['new'] + self.data['audit']:
            self.assertEqual(signatures[row['reference']], row['sha256'])
        shared = Counter(p['reference'] for p in self.data['review'])
        self.assertEqual(Counter(shared.values()), {1: 32})
        for row in self.data['review'] + self.data['related']:
            self.assertEqual(signatures.setdefault(row['reference'], row['sha256']), row['sha256'])
        self.assertEqual(len(signatures), 232)
        self.assertEqual(len(set(signatures.values())), 232)
        digest = hashlib.sha256(json.dumps(signatures, sort_keys=True).encode()).hexdigest()
        self.assertEqual(digest, 'a078c3e648cbcd07718e7eb732f12438fe7020287e346ab9c42384dcf5036e71')

    def test_book_pages_and_clause_counts(self):
        for subject, n, counts, total in [('数学', 40, [17, 11, 13], 25),
                                           ('英语', 41, [36, 14, 14], 43)]:
            rows = [[p for p in self.data[key] if p['subject'] == subject]
                    for key in ('new', 'audit', 'review')]
            self.assertEqual(list(map(len, rows)), [n, 21, 16])
            self.assertEqual([len({p['section'] for p in group}) for group in rows], counts)
            self.assertEqual(len({p['section'] for group in rows for p in group}), total)
            original = rows[0] + rows[1]
            self.assertEqual(len({p['printed'] for p in original}), n + 21)
            for row in original:
                self.assertEqual(row['leaf'], row['printed'] + (5 if subject == '数学' else 4))
                self.assertEqual((row['volume'], row['grade']), ('六年级下册', 6))
            for row in rows[1]:
                pair, = row['pair_evidence']
                self.assertEqual(pair['questions'], row['questions'])
                self.assertTrue(pair['reference'].endswith('#page=' + str(pair['printed_pages'][0] + 3)))

    def test_reject_mismatched_images_and_directory_entries(self):
        eng = {p['filename']: p for p in self.data['english-sources']}
        math = {p['filename']: p for p in self.data['math-sources']}
        self.reject('english-sources', eng['e1.jpg'], purpose='2014 年审定')
        self.reject('english-sources', eng['e3.jpg'], purpose='小学六年级上学期')
        self.reject('english-sources', eng['e2.jpg'], url=eng['e1.jpg']['url'])
        self.reject('math-sources', math['m7.jpg'], activity='MA6-F02')
        self.reject('math-sources', math['m5.jpg'], purpose='正文')
        self.reject('math-sources', math['m.pdf'], leaf=math['m.pdf']['printed'])
        self.reject('math-sources', math['m1.jpg'], sha256='0' * 64)
        tasks = self.by_activity
        self.reject('new', tasks['MA6-F01'], leaf=8)
        self.reject('new', tasks['MA6-F01'], unit='总复习')
        self.reject('new', tasks['EN6-F12'], volume='三年级下册')
        self.reject('new', tasks['EN6-F12'], unit='Unit One')
        self.reject('new', tasks['EN6-F12'], topic_grade=5)
        self.reject('new', tasks['EN6-F25'], chapter=tasks['EN6-F28']['chapter'])
        self.reject('new', tasks['EN6-F32'], chapter=tasks['EN6-F33']['chapter'])
        self.reject('new', tasks['EN6-F41'], unit='Word List (2)')
        self.reject('new', tasks['EN6-F01'], standard_pages=[13])
        self.reject('standard-evidence', self.data['standard-evidence'][0], excerpt='')

    def test_reject_substitution_in_old_pair_evidence(self):
        audit = {p['topic']: p for p in self.data['audit']}
        for key, suffixes in [
                ('math.bnu-six-lower-exposed-disc',
                 ['.bnu-six-lower-page-guide-p6-basic', '.bnu-six-lower-page-guide-p6-transfer']),
                ('english.match-a-lost-pet-to-a-description', ['.r668.basic', '.r668.transfer'])]:
            row = audit[key]
            self.assertEqual(row['questions'], [key + s for s in suffixes])
            pair, = row['pair_evidence']
            self.reject('audit', row, pair_evidence=[dict(pair, printed_pages=[1])])
            default = [key + '.q1', key + '.q2']
            self.reject('audit', row, questions=default, pair_evidence=[dict(pair, questions=default)])
        self.reject('english-original', self.data['english-original'][0], diagnostic_questions=[])
        self.reject('english-original', self.data['english-original'][0], reader='another book')
        self.reject('placement-check', self.data['placement-check'][0], printed=99)

    def test_math_cross_edition_shared_pair(self):
        bnu, = self.data['math-shared']
        beijing, = [p for p in self.data['audit'] if p['topic'] == bnu['topic']]
        self.assertEqual((beijing['printed'], beijing['leaf']), (5, 10))
        self.assertEqual((bnu['printed'], bnu['leaf']), (6, 10))
        self.assertNotEqual(bnu['reference'], beijing['reference'])
        self.assertFalse(any(bnu['sha256'] == p['sha256'] for p in self.data['math-sources']))
        self.assertEqual(bnu['edition']['diagnostic_questions'], beijing['questions'])
        self.reject('math-shared', bnu, printed=5)
        self.reject('math-shared', bnu, reference=beijing['reference'])
        self.reject('math-shared', bnu, edition=dict(bnu['edition'], diagnostic_questions=[]))

    def test_review_three_spreads_and_four_related_images(self):
        tasks = self.by_activity
        extra = {p['printed']: p for p in self.data['related']}
        self.assertEqual(set(extra), {79, 38, 39, 27})
        for code, first, last, offset in [('EN6-G01', 78, 79, 3), ('EN6-G08', 37, 39, 1),
                                         ('EN6-G14', 26, 27, 3)]:
            row = tasks[code]
            self.assertEqual((row['printed'], row['leaf']), (first, first + offset))
            self.reject('review', row, location=f'印刷第 {first} 页')
            self.reject('review', row, observation=f'第 {first} 页和第 {first} 页。')
            for page in range(first + 1, last + 1):
                item = extra[page]
                self.assertEqual(item['leaf'], page + offset)
                self.assertEqual(item['reference'], row['reference'].rsplit('/', 1)[0] + f'/{page + offset}.jpg')
                self.reject('related', item, leaf=row['leaf'])
                self.reject('related', item, sha256='9' * 64)

    def test_grade_six_curriculum_and_junior_high_editions(self):
        tasks = self.by_activity
        junior = {'EN6-G02', 'EN6-G05', 'EN6-G09', 'EN6-G12', 'EN6-G13', 'MA6-G13'}
        self.assertEqual({code for code, row in tasks.items() if row['band'] == '初中'}, junior)
        for code in junior:
            row = tasks[code]
            self.assertEqual((row['grade'], row['topic_grade']), (6, 6))
            self.assertIn('五四学制', row['name'])
            self.reject('review', row, band='小学')
        self.assertEqual(tasks['EN6-G15']['standard_pages'], [86])
        self.assertEqual(tasks['MA6-G13']['standard_pages'], [54])
        self.reject('review', tasks['EN6-G15'], standard_pages=[19])
        self.reject('review', tasks['MA6-G13'], standard_pages=[24])
        self.reject('review', tasks['MA6-G06'], location='印刷第2页（国家平台文件第6页）。')
        self.reject('review', tasks['EN6-G16'], location='印刷第55页（国家平台图59）。')
        for i in (3, 5, 11):
            row = tasks[f'MA6-G{i:02d}']
            self.assertEqual(row['questions'][1], row['topic'] + '.q3')
            default = [row['topic'] + s for s in ('.q1', '.q2')]
            self.reject('review', row, questions=default, route_questions=default)

    def test_seven_repairs_and_mirrored_math_page(self):
        tasks = self.by_activity
        fixed = {p['topic']: p for p in self.data['corrections']}
        self.assertEqual(set(fixed), {tasks[f'EN6-G{i:02d}']['topic'] for i in (3, 4, 5, 11, 12, 13)}
                         | {tasks['MA6-G15']['topic']})
        for fix in fixed.values():
            self.reject('corrections', fix, previous=fix['current'])
        primary = fixed[tasks['MA6-G15']['topic']]
        self.assertEqual(primary['current']['name'], '人教版（2011课标）')
        self.assertEqual(primary['mirror']['current'], dict(primary['current'], name='人教版（旧版）'))
        self.reject('corrections', primary, mirror={})
        self.reject('corrections', primary, mirror=dict(primary['mirror'], current=primary['current']))
        self.reject('review', tasks['MA6-G15'], name='人教版（旧版）')
        self.reject('review', tasks['MA6-G01'], name='人教版（2011课标）')

    def test_it_material_offsets_and_grades(self):
        pages = self.data['others']
        self.assertEqual(len(pages), 34)
        self.assertEqual(len({p['topic'] for p in pages}), 32)
        self.assertEqual(len({p['section'] for p in pages}), 29)
        self.assertEqual(len({p['reference'] for p in pages}), 33)
        self.assertEqual(Counter(p['grade'] for p in pages), {10: 11, 11: 22, 12: 1})
        self.assertEqual(Counter(p['grade'] - p['topic_grade'] for p in pages), {0: 28, 1: 2, -1: 2, -2: 2})
        self.assertEqual(Counter(tuple(p['bridge_standard_pages']) for p in pages if 'bridge_outcome' in p),
                         {(12,): 1, (15,): 4, (33,): 1})
        self.assertEqual(sum(len(p.get('supporting_pages', [])) for p in pages), 12)
        for row in pages:
            self.assertEqual(row['standard_pdf_pages'], [n + 3 for n in row['standard_pages']])
            self.assertEqual(row['standard_questions'], row['questions'])
            for other in row.get('supporting_pages', []):
                self.assertEqual(other['sha256'], row['sha256'])
                self.assertEqual(other['printed'] - other['leaf'], row['printed'] - row['leaf'])

    def test_reject_it_wrong_readers_supporting_pages_and_standards(self):
        docs = {p['file']: p for p in self.data['it-sources']}
        self.reject('it-sources', docs['b19.pdf'], description='全本教材')
        self.reject('it-sources', docs['m.pdf'], sha256='0' * 64)
        pages = self.data['others']
        excerpt, = [p for p in pages if p['book'] == 'b19.pdf']
        self.assertEqual((excerpt['printed'], excerpt['leaf']), (54, 54))
        self.reject('others', excerpt, reader=excerpt['reference'])
        self.reject('others', excerpt, printed=47)
        lecture, = [p for p in pages if p['book'] == 'b9.pdf']
        self.assertEqual((lecture['printed'], lecture['leaf']), (147, 158))
        self.reject('others', lecture, grade=12)
        self.reject('others', lecture, bridge_standard_pages=[15])
        self.reject('others', lecture, bridge_outcome='不适用')
        self.reject('others', lecture, standard_file='b9.pdf')
        joint, = [p for p in pages if len(p.get('supporting_pages', [])) == 2]
        self.assertEqual([p['printed'] for p in joint['supporting_pages']], [20, 21])
        self.reject('others', joint, supporting_pages=joint['supporting_pages'][:1])
        self.reject('others', joint, supporting_pages=joint['supporting_pages'][::-1])
        self.reject('others', joint, standard_pdf_pages=joint['standard_pages'])


if __name__ == '__main__':
    unittest.main()
