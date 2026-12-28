"""Keep R775 intact except for the V086 web and V162 curriculum corrections."""
import csv
from hashlib import sha256
import io
import unittest
from urllib.parse import quote

from check_r745_sessions import ROOT, read, remaining_r777
from r761_placements import before_r792


HERE = ROOT / 'handoff/R777'
PRIOR = HERE.parent / 'R775'
OLD = 'https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220420582355009892.pdf#page=59'
CURRENT = 'https://img.bim99.cn/ssd/ssd4/103/2026-03-24/103_17743119388357.webp'
WIKI = 'https://zh.wikisource.org/wiki/'
PREVIOUS_TEXT = WIKI + quote('四書章句集註/大學章句')
CURRENT_TEXT = WIKI + quote('四書章句集註_(維基文庫點校本)/大學章句')


class Remaining(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = remaining_r777(read(PRIOR / 'remaining.json'))
        cls.corrected, = [r for r in cls.rows if r['id'] == 'V162']

    def test_only_two_links_and_one_historical_note_changed(self):
        for suffix, fingerprint in (
                ('json', '08bc1aac6ff942df455f7e4eec23793bd1f13e2cb1dfb79e26f503deff8f8065'),
                ('csv', 'e62196e1779cfc9c525aa73c81a1d4c37d6ffc38b2c852f2c2d82637f1a5ed2f')):
            name = 'remaining.' + suffix
            original = (PRIOR / name).read_bytes()
            self.assertEqual(sha256(original).hexdigest(), fingerprint)
            prefix = b'"reference": "' if suffix == 'json' else b''
            expected = original
            for old, new in ((OLD, CURRENT), (PREVIOUS_TEXT, CURRENT_TEXT)):
                self.assertEqual(original.count(prefix + old.encode()), 1)
                expected = expected.replace(prefix + old.encode(), prefix + new.encode())
            expected = expected.replace(
                '原登记网址返回 404。通过现行点校本入口找到补传，仍没有绑定特定印本。'.encode(),
                '旧登记网址返回 404。现用维基文库点校本《大学章句》传第五章后的补传，未绑定特定印本。'.encode())
            self.assertEqual((HERE / name).read_bytes(), expected)

    def test_order_and_counts(self):
        self.assertEqual(len(self.rows), 146)
        self.assertEqual(len({r['id'] for r in self.rows}), 146)
        self.assertEqual(len({r['topic'] for r in self.rows}), 139)
        self.assertEqual(len({(r['subject'], r['edition'], r['volume']) for r in self.rows}), 81)
        self.assertEqual([r['id'] for r in self.rows if r['kind'] == 'standard'],
                         [f'V{i}' for i in range(147, 178)])
        fields = ('id', 'subject', 'edition', 'volume', 'topic', 'status', 'reason', 'reference')
        table = list(csv.reader(io.StringIO((HERE / 'remaining.csv').read_text(encoding='utf-8-sig'))))
        self.assertEqual(table[0], '登记号 学科 版本 册次 知识点编号 原登记状态 待核理由 原登记链接'.split())
        self.assertEqual(table[1:], [[r[k] for k in fields] for r in self.rows])

    def test_v086_preserves_old_sources_and_identifies_the_unpaginated_text(self):
        row, = [r for r in self.rows if r['id'] == 'V086']
        proof, = [r for r in read(HERE / 'classics.json') if r['id'] == 'V086']
        self.assertEqual((row['subject'], row['kind'], row['status'], row['reference']),
                         ('思想政治', 'web', '网页未见分页', CURRENT_TEXT))
        self.assertEqual((proof['previous'], proof['previous_status'], proof['url']),
                         (PREVIOUS_TEXT, 404, CURRENT_TEXT))
        self.assertEqual([(s['printed'], s['pdf']) for s in [*row['sources'], proof]], [(None, None)] * 3)
        topic, = [t for t in read(ROOT / 'content/subjects/politics.json')['topics'] if t['id'] == row['topic']]
        entry, = [e for e in topic['editions'] if (e['name'], e['volume']) == (row['edition'], row['volume'])]
        self.assertEqual((topic['grade'], entry['grade'], entry['reference']), (12, 12, CURRENT_TEXT))
        self.assertIn('传第五章后朱熹格物补传', entry['chapter'])

    def test_v162_is_a_curriculum_reference(self):
        row = self.corrected
        self.assertEqual((row['subject'], row['kind'], row['status'], row['reference']),
                         ('科学', 'standard', '仅课标对照', CURRENT))
        self.assertEqual([(s['printed'], s['pdf']) for s in row['sources']],
                         [(52, 59), (49, 56), (60, 67), (65, 72)])
        self.assertEqual(row['sources'][0]['url'], OLD)
        repair, = [r for r in read(HERE.parent / 'R747/corrections.json') if r['id'] == 'V162']
        topics = read(ROOT / 'content/subjects/science.json')['topics']
        topic, = [t for t in topics if t['id'] == row['topic']]
        entry, = [e for e in before_r792(topic) if (e['name'], e['volume']) == (row['edition'], row['volume'])]
        self.assertEqual(entry, dict(repair['after'], name=repair['name'], volume=repair['volume'], grade=4))
        self.assertEqual((topic['grade'], entry['reference']), (4, CURRENT))
        self.assertIn('印刷第49页 · 5.6 ⑧', entry['location'])
        self.assertFalse(entry.get('diagnostic_questions'))
        view, = [r for r in read(PRIOR / 'science.json') if r['id'] == 'V162']
        proof, = [r for r in read(HERE.parent / 'R759/standard-summary.json')['pages'] if r['printed'] == 49]
        self.assertEqual((view['reference'], view['printed'], view['sha256']), (CURRENT, 49, proof['sha256']))
        self.assertEqual(proof['url'], CURRENT)
        rules = read(ROOT / 'content/standards/science.json')['moe-science-2025']
        rule, = [r for r in rules if r['section'] == view['section']]
        self.assertEqual((rule['reference'], rule['printed_pages']), (CURRENT, [49]))
        self.assertIn(row['topic'], rule['topics'])
        self.assertTrue(set(view['questions']) <= set(rule['questions']))


if __name__ == '__main__':
    unittest.main()
