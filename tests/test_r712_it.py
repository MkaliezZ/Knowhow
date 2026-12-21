"""R712 information technology edition, teaching grade and source-page regression checks."""
from collections import Counter
import copy
from pathlib import Path
import runpy
import unittest
from unittest.mock import patch

HERE = Path(__file__).resolve().parents[1] / 'handoff/R712'
VERIFY = runpy.run_path(str(HERE / 'verify.py'))


class InformationTechnologyReview(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.pages = VERIFY['read']('others')
        cls.sources = VERIFY['read']('it-sources')

    def verify(self, pages, sources=None):
        data = {'it-sources': self.sources if sources is None else sources}
        with patch.dict(VERIFY['it_sources'].__globals__, read=data.__getitem__):
            VERIFY['it_sources'](pages)

    def reject(self, page, **changes):
        with self.subTest(key=page['topic'], fields=list(changes)):
            revised = [dict(p, **changes) if p is page else p for p in self.pages]
            self.assertNotEqual(revised, self.pages)
            with self.assertRaises(ValueError):
                self.verify(revised)

    def test_all_sources_and_placements(self):
        self.verify(self.pages)
        self.verify(self.pages[::-1], self.sources[::-1])
        self.assertEqual(len({s['url'] for s in self.sources}), 21)
        self.assertEqual(len({s['sha256'] for s in self.sources}), 21)
        self.assertEqual(len({(p['name'], p['volume']) for p in self.pages}), 20)
        self.assertEqual(len({p['topic'] for p in self.pages}), 32)
        self.assertEqual(len({p['section'] for p in self.pages}), 29)
        self.assertEqual(len({p['reference'] for p in self.pages}), 33)
        supporting = [s for p in self.pages for s in p.get('supporting_pages', [])]
        self.assertEqual(len(supporting), 12)
        self.assertEqual(len({p['reference'] for p in self.pages + supporting}), 44)
        self.assertEqual(Counter(p['grade'] for p in self.pages), {10: 11, 11: 22, 12: 1})
        self.assertEqual(Counter(p['topic_grade'] for p in self.pages), {10: 10, 11: 20, 12: 4})

    def test_manifest_rejects_replacement(self):
        for file, field, value in (
                ('m.pdf', 'sha256', '0' * 64),
                ('b10.pdf', 'description', '上海科技教育出版社 · 旧印次'),
                ('b20.pdf', 'url', 'https://example.org/another-edition.pdf')):
            with self.subTest(file=file, field=field):
                alternate = copy.deepcopy(self.sources)
                doc, = [d for d in alternate if d['file'] == file]
                doc[field] = value
                with self.assertRaises(ValueError):
                    self.verify(self.pages, alternate)
        with self.assertRaises(ValueError):
            self.verify(self.pages, self.sources[:-1])

    def test_same_topic_in_different_books(self):
        for suffix in ('turn-an-ai-use-agreement-into-auditable-deployment-limits',
                       'rebuild-a-3d-feature-from-constructive-operations'):
            a, b = [p for p in self.pages if p['topic'] == 'it.senior-' + suffix]
            self.assertNotEqual(a['name'], b['name'])
            self.assertNotEqual(a['reference'], b['reference'])
            self.reject(a, reference=b['reference'], sha256=b['sha256'], reader=b['reader'])
            self.reject(a, name=b['name'], volume=b['volume'])
        with self.assertRaises(ValueError):
            self.verify(self.pages[:-1] + self.pages[:1])

    def test_printed_and_document_pages_are_distinct(self):
        p, = [p for p in self.pages if p['topic'].endswith('select-a-transmission-medium-under-path-constraints')]
        self.assertEqual((p['printed'], p['leaf']), (22, 31))
        self.reject(p, printed=31)
        self.reject(p, reference=p['reference'].split('#')[0] + '#page=22')
        self.reject(p, reader=p['reference'])
        self.reject(p, location='印刷第22页起（目录）')
        self.reject(p, material_kind='出版社目录')
        self.reject(p, classroom_observation='')
        first, second = p['supporting_pages']
        self.assertEqual([first['printed'], second['printed']], [20, 21])
        self.reject(p, supporting_pages=[first])
        self.reject(p, supporting_pages=[first, dict(second, sha256='0' * 64)])
        self.reject(p, supporting_note='')

    def test_grade_and_curriculum_boundaries(self):
        bridges = [p for p in self.pages if p['topic_grade'] != p['grade']]
        self.assertEqual(Counter((p['topic_grade'], p['grade']) for p in bridges),
                         {(11, 10): 1, (12, 10): 2, (12, 11): 1, (10, 11): 2})
        for p in bridges:
            self.reject(p, grade=p['topic_grade'])
            self.reject(p, topic_grade=p['grade'])
            self.reject(p, bridge_standard_pages=[1])
            self.reject(p, bridge_outcome='未提供衔接依据')
        for pages in ([20, 21], [25, 26]):
            p, = [p for p in self.pages if p['standard_pages'] == pages]
            self.reject(p, standard_pages=pages[:1])
            self.reject(p, standard_pdf_pages=pages)
            self.reject(p, standard_reference=p['reference'])
            self.reject(p, standard_sha256=p['sha256'])
            self.reject(p, section='未核课程条款')


if __name__ == '__main__':
    unittest.main()
