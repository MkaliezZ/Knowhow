"""R713 science teacher readings, evidence and grade boundaries."""
from collections import Counter
from copy import deepcopy
from pathlib import Path
import runpy
import unittest
from unittest.mock import patch

HERE = Path(__file__).resolve().parents[1] / 'handoff/R713'
VERIFY = runpy.run_path(str(HERE / 'verify.py'))


class ScienceReview(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.data = {name: VERIFY['read'](name) for name in
                    ('science-sources', 'science-original', 'changes', 'others', 'deferred')}
        cls.pages = cls.data['others']

    def verify(self, data):
        check = VERIFY['science_check']
        with patch.dict(check.__globals__, read=data.__getitem__):
            check(data['others'])

    def reject(self, file, select, **fields):
        with self.subTest(file=file, fields=tuple(fields)):
            data = deepcopy(self.data)
            record, = [x for x in data[file] if select(x)]
            record.update(fields)
            self.assertNotEqual(self.data, data)
            with self.assertRaises(ValueError):
                self.verify(data)

    def reject_page(self, p, **fields):
        self.reject('others', lambda row: row['topic'] == p['topic'], **fields)

    def test_complete_and_order_independent(self):
        self.verify(self.data)
        self.verify({k: rows[::-1] for k, rows in self.data.items()})
        self.assertEqual(Counter(x['grade'] for x in self.pages), {5: 2, 6: 1})
        self.assertEqual(len({x['sha256'] for x in self.data['science-sources']}), 12)
        self.assertEqual(sum(len(x['editions']) for x in self.data['science-original']), 9)
        self.assertEqual(sum(len(x['questions']) for x in self.data['science-original']), 18)

    def test_missing_and_duplicated_records(self):
        for file, rows in self.data.items():
            for bad in (rows[1:], rows[1:] + rows[1:2]):
                with self.subTest(file=file, length=len(bad)), self.assertRaises(ValueError):
                    self.verify({**self.data, file: bad})

    def test_guide_page_is_not_its_image_number(self):
        guide, = [p for p in self.pages if p['format'] == 'JPG']
        self.assertEqual((guide['printed'], guide['leaf']), (37, 38))
        self.reject_page(guide, printed=38)
        self.reject_page(guide, leaf=37)
        self.reject_page(guide, slide=37)
        self.reject_page(guide, cover=dict(guide['cover'], printed=1))
        self.reject_page(guide, supporting_pages=guide['supporting_pages'][1:])
        self.reject_page(guide, reader=guide['reference'])
        intro, = [p for p in guide['supporting_pages'] if p['leaf'] == 36]
        self.reject_page(guide, reference=intro['reference'], sha256=intro['sha256'])
        self.reject_page(guide, material_kind='学生教材')

    def test_two_teacher_readings_keep_original_pdf_fields(self):
        for p in self.pages:
            if p['format'] != 'PDF':
                continue
            key = p['topic']
            change, = [x for x in self.data['changes'] if x['topic'] == key]
            self.assertNotIn('unit', change['previous'])
            self.assertNotIn('reader', change['previous'])
            self.assertEqual(p['reference'], change['previous']['reference'])
            self.assertEqual(p['reader'], p['reference'].split('#')[0])
            self.reject_page(p, reader=p['reference'])
            self.reject_page(p, reference=p['reader'] + '#page=7')
            self.reject_page(p, grade_note='')
            self.reject('changes', lambda x: x['topic'] == key,
                        previous=dict(change['previous'], unit=p['unit'], reader=p['reader']))
        weather, = [p for p in self.pages if p['book'] == 'weather.pdf']
        self.reject_page(weather, supporting_pages=weather['supporting_pages'][::-1])

    def test_curriculum_revision_and_original_pdf_are_distinct(self):
        for p in self.pages:
            printed, = p['standard_pages']
            self.assertTrue(p['source_reference'].endswith(f'#page={printed + 7}'))
            self.reject_page(p, source_reference=p['source_reference'].split('#')[0] + f'#page={printed}')
            self.reject_page(p, standard_reference=p['source_reference'])
            self.reject_page(p, original_standard_sha256=p['standard_sha256'])
            self.reject_page(p, standard_pages=[printed + 7])
            self.reject_page(p, standard='moe-science-curriculum-2022')
            self.reject_page(p, prior_evidence={})
            self.reject_page(p, section=p['section'].replace('第三学段', '第二学段'))

    def test_original_pair_cannot_replace_new_pair(self):
        for p in self.pages:
            key = p['topic']
            old, = [x for x in self.data['science-original'] if x['topic'] == key]
            prior, = [e['diagnostic_questions'] for e in old['editions'] if e.get('diagnostic_questions')]
            self.reject_page(p, standard_questions=prior)
            self.reject_page(p, standard_action='retain')
            self.reject_page(p, questions=p['questions'][::-1])
            self.reject_page(p, grade=p['grade'] - 1)
            self.reject_page(p, topic_grade=p['grade'] - 1)
            self.reject_page(p, grade_range=[5, 6])
            self.reject_page(p, same=p['cross'], cross=p['same'])
            self.reject('science-original', lambda x: x['topic'] == key, questions=old['questions'][1:])

    def test_all_source_hashes_and_locations_are_bound(self):
        for source in self.data['science-sources']:
            select = lambda x: x['file'] == source['file']
            self.reject('science-sources', select, sha256='0' * 64)
            self.reject('science-sources', select, url=source['url'] + '?v=1')
        for p in self.pages:
            self.reject_page(p, sha256='0' * 64)
            self.reject_page(p, classroom_observation='')
            self.reject_page(p, observation='')

    def test_deferred_evidence_stays_deferred(self):
        pending = self.data['deferred']
        self.assertEqual(Counter(x['status'] for x in pending), {
            'standards_only': 31, 'insufficient_textbook_evidence': 27,
            'no_printed_number': 1, 'data_only': 1})
        for status in ('no_printed_number', 'data_only', 'insufficient_textbook_evidence'):
            entry = next(x for x in pending if x['status'] == status)
            pages = deepcopy(entry['checked'])
            pages[0]['printed'] = 800
            self.reject('deferred', lambda x: x == entry, checked=pages)
        self.reject('deferred', lambda x: x == pending[0], reason='')


if __name__ == '__main__':
    unittest.main()
