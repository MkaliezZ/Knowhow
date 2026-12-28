"""Reconcile FSC's example data with the formula labels, without assigning a folio."""
from hashlib import sha256
from html import unescape
import json
import os
from pathlib import Path
import re
import unittest

ROOT = Path(__file__).resolve().parents[1]
EVIDENCE = os.environ.get('R796_EVIDENCE')
BASE = 'https://www.field-studies-council.org/resources/16-18-biology/'
ARCHIVES = [
    ('old', '20251030133238', 'succession/sand-dunes/method', 125120, 'rec'),
    ('quad-archive', '20250908003357', 'fieldwork-techniques/vegetation-sampling/using-quadrats', 125159, 'h-example'),
    ('salt-archive', '20251231183122', 'succession/saltmarsh/method', 125137, 'rec'),
]


def read(path):
    return json.loads((ROOT / path).read_bytes())


FIELD = read('handoff/R796/field.json')


class Field(unittest.TestCase):
    def test_original_pair_remains_a_web_lesson(self):
        item = next(r for r in read('handoff/R788/anchors.json') if r['id'] == 'V058')
        pending = next(r for r in read('handoff/R792/remaining.json') if r['id'] == 'V058')
        for key in ('topic', 'reference', 'subject'):
            self.assertEqual(FIELD[key], pending[key])
        for key in ('id', 'topic', 'reference', 'reader', 'questions', 'grade'):
            self.assertEqual(FIELD[key], item[key])
        self.assertEqual(FIELD['grade'], 12)
        self.assertFalse(FIELD['counts_as_original_page'])
        self.assertEqual(FIELD['primary'], item['url'] + '#rec')
        library = read('content/subjects/geography.json')
        topic = next(t for t in library['topics'] if t['id'] == item['topic'])
        edition = topic['editions'][item['index']]
        self.assertIn('Procedure', edition['chapter'])
        self.assertEqual(edition['reference'], FIELD['reference'])
        self.assertEqual(edition['reader'], FIELD['reader'])
        self.assertEqual(edition['diagnostic_questions'], FIELD['questions'])
        bank = {q['id']: q for q in library['questions']}
        for qid, kind, choice in zip(FIELD['questions'], ['basic', 'transfer'], [1, 2], strict=True):
            self.assertEqual(qid, item['topic'] + '.r230-dunes-' + kind)
            self.assertEqual(bank[qid]['correct'], choice)
        self.assertEqual(FIELD['section'], '高中选修9 · 地理野外实习 · 9.4')
        clauses = read('content/standards/geography.json')['moe-senior-geography-2025']
        section = next(c for c in clauses if c['section'] == FIELD['section'])
        self.assertTrue(set(FIELD['questions']) <= set(section['questions']))

    def test_frequencies_from_prose_and_not_equation_labels(self):
        self.assertEqual([(r['area'], r['present'], r['total']) for r in FIELD['counts']],
                         [('grazed', 18, 30), ('ungrazed', 6, 30)])
        for row in FIELD['counts']:
            self.assertEqual(100 * row['present'], row['total'] * row['percent'])
        a, b = FIELD['counts']
        self.assertEqual(a['percent'] - b['percent'], 40)
        guide = (ROOT / 'handoff/R796/field.md').read_text(encoding='utf-8')
        for phrase in ('18 ÷ 30 = 60%', '6 ÷ 30 = 20%', '40 个百分点', '盖度', '同一时刻', '印刷页'):
            self.assertIn(phrase, guide)
        for row in [FIELD, *FIELD['sources']]:
            self.assertIsNone(row['printed'])
            self.assertIsNone(row['pdf'])
        sand, companion, salt = FIELD['sources']
        self.assertEqual(FIELD['primary'], sand['archive'])
        self.assertEqual(sand['excerpt_sha256'], companion['excerpt_sha256'])
        self.assertNotEqual(sand['excerpt_sha256'], salt['excerpt_sha256'])
        for row, (file, when, slug, post, anchor) in zip(FIELD['sources'], ARCHIVES, strict=True):
            self.assertEqual(row['file'], f'field/{file}.html')
            self.assertEqual(row['url'], BASE + slug + '/')
            self.assertEqual(row['post'], post)
            self.assertEqual(row['archive'], f"https://web.archive.org/web/{when}/{row['url']}#{anchor}")
            self.assertIn(row['archive'], guide)
            for key in ('sha256', 'excerpt_sha256'):
                self.assertRegex(row[key], '^[0-9a-f]{64}$')
            is_salt = row is salt
            self.assertEqual(row['uses_frac'], is_salt)
            self.assertEqual(row['formula_labels'], ['ungrazed', 'grazed' if is_salt else 'ungrazed'])
            self.assertEqual(row['formula_numbers'], [[18, 30 if is_salt else 20, 60], [6, 30, 20]])

    @unittest.skipUnless(EVIDENCE, 'Set R796_EVIDENCE to a directory containing field/*.html')
    def test_replay_snapshots(self):
        samples = []
        for row in FIELD['sources']:
            with self.subTest(post=row['post']):
                body = (Path(EVIDENCE) / row['file']).read_bytes()
                self.assertEqual(sha256(body).hexdigest(), row['sha256'])
                text = body.decode()
                self.assertIn('<title>' + row['title'] + ' ', text)
                article = text.split(f'id="post-{row["post"]}"', 1)[1]
                before, section = article.split('id="' + row['archive'].split('#')[1] + '"', 1)
                if row['archive'] == FIELD['primary']:
                    self.assertIn('>Procedure</h2>', before)
                    self.assertIn('same time and locations', before)
                start = section.index('A random sample')
                example = section[start:section.index('<p>', start)].strip()
                self.assertEqual(sha256(example.encode()).hexdigest(), row['excerpt_sha256'])
                prose, equations = example.split('</p>', 1)
                samples.append(prose)
                self.assertIn('30 frame quadrats', prose)
                observed = re.findall(r'the (grazed|ungrazed) area,[^;]+?in (\d+) of the (\d+) quadrats', unescape(prose))
                self.assertEqual(observed, [(r['area'], str(r['present']), str(r['total'])) for r in FIELD['counts']])
                lines = [s for s in equations.splitlines() if s.strip()]
                for line, label, nums in zip(lines, row['formula_labels'], row['formula_numbers'], strict=True):
                    self.assertEqual(re.findall(r'\b(?:un)?grazed\b', line), [label])
                    self.assertEqual(list(map(int, re.findall(r'\d+', line))), [*nums[:2], 100, nums[2]])
                    self.assertEqual('\\frac' in line, row['uses_frac'])
        self.assertEqual(len(set(samples)), 1)


if __name__ == '__main__':
    unittest.main()
