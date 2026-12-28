"""Science page crosswalks for the shared curriculum, separate from R791's scans."""
from collections import Counter
import csv
import json
import os
from pathlib import Path
from runpy import run_path
import unittest
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[1]
R795 = ROOT / 'handoff/R795'
PAGES = run_path(str(R795 / 'primary.py'))
EVIDENCE = os.getenv('R795_EVIDENCE')


class PrimaryPages(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = PAGES['records']()
        cls.index = PAGES['pages']()

    def test_original_editions_and_question_pairs(self):
        shared, science = (json.loads((ROOT / 'content' / name).read_bytes())
                           for name in ('curriculum.json', 'subjects/science.json'))
        bank = {q['id']: q for data in (shared, science) for q in data['questions']
                if not q.get('preview')}
        expected = [(t['id'], i, e) for t in shared['topics'] if t['subject'] == '科学'
                    for i, e in enumerate(t['editions'])]
        self.assertEqual([(k, str(i)) for k, i, _ in expected],
                         [(r['知识点'], r['登记序号']) for r in self.rows])
        pairs = []
        for (key, i, entry), row in zip(expected, self.rows):
            self.assertEqual(row['原登记'], entry['reference'])
            self.assertEqual(row['主年级'], '4')
            if not entry.get('diagnostic_questions'):
                self.assertEqual(key, 'science.control-variables')
                self.assertIn(i, (0, 1))
                self.assertEqual(row['基础题'] + row['迁移题'], '')
                continue
            pair = row['基础题'], row['迁移题']
            self.assertEqual(list(pair), entry['diagnostic_questions'])
            self.assertEqual([bank[q]['topic'] for q in pair], [key, key])
            self.assertEqual([bool(bank[q].get('transfer')) for q in pair], [False, True])
            self.assertIn(entry['reference'], self.index)
            pairs.append(pair)
        self.assertEqual((len(expected), len(pairs), len(set(pairs))), (13, 11, 6))
        self.assertEqual(Counter(q['type'] for pair in set(pairs) for q in map(bank.get, pair)),
                         {'choice': 11, 'number': 1})

    def test_folios_and_platform_references(self):
        self.assertEqual(len(self.index), 8)
        core = json.loads((ROOT / 'content/textbooks/core-pages.json').read_bytes())
        self.assertEqual(core['science'], self.index)
        self.assertEqual(len({p['url'] for p in self.index.values()}), 7)
        self.assertEqual([(int(r['印刷页']), int(r['PDF页'])) for r in self.rows[1:]],
                         [(87, 92), (174, 181), (174, 181), (17, 19), (17, 19), (87, 92),
                          (87, 92), (53, 56), (54, 57), (38, 41), (3, 6), (3, 6)])
        self.assertNotIn(self.rows[0]['原登记'], self.index)
        self.assertIn('传课目录', self.rows[0]['说明'])
        self.assertEqual(self.rows[1]['原登记'], self.rows[6]['原登记'])
        self.assertEqual({ref.split('&page=')[-1] for ref in self.index if '&page=' in ref}, {'6', '56'})
        for ref, page in self.index.items():
            self.assertTrue(page['url'].endswith(f"#page={page['pdf']}"))
            if '&page=' in ref:
                self.assertIn('00af1648-7893-427d-a8e2-ec26cd73da47', ref)
                self.assertTrue(page['scan'].endswith(f"/image/{page['pdf']}.jpg"))
        old_index = json.loads((ROOT / 'content/textbooks/science-pages.json').read_bytes())
        self.assertFalse(old_index.keys() & self.index.keys())
        self.assertTrue(all(p['url'] in (R795 / 'primary.md').read_text(encoding='utf-8')
                            for p in self.index.values()))

    def test_same_complete_books_and_reject_wrong_page(self):
        with (R795.parent / 'R791/books.csv').open(encoding='utf-8-sig') as stream:
            books = {r['整册原件']: r['整册SHA-256'] for r in csv.DictReader(stream)}
        digests = {r['整册文件']: r['整册SHA-256'] for r in self.rows[1:]}
        self.assertEqual(set(digests), {'3l.pdf', '4l.pdf', '4u.pdf', '6u.pdf', '7l.pdf'})
        self.assertEqual(digests['3l.pdf'], 'b913524159e35a3053692272aa8160bbbb20aba2e3badf490fcdb38f129106c4')
        self.assertEqual(digests['4u.pdf'], '2dceadd42bfaa05cc753c4d30cdee8fda03351fa41e830f920632aa723163774')
        for row in self.rows[1:]:
            url = row['整册对应页'].split('#')[0]
            if row['整册文件'] in ('4l.pdf', '6u.pdf', '7l.pdf'):
                self.assertEqual(books[url], row['整册SHA-256'])
        for field, value in [('印刷页', '56'), ('PDF页', '57'), ('基础题', 'stale')]:
            bad = list(self.rows)
            bad[8] = dict(bad[8], **{field: value})
            with patch.dict(PAGES['pages'].__globals__, records=lambda: bad):
                with self.assertRaises(ValueError):
                    PAGES['pages']()

    @unittest.skipUnless(EVIDENCE, 'set R795_EVIDENCE for five books and four platform images')
    def test_files(self):
        self.assertEqual(PAGES['verify'](EVIDENCE), 9)


if __name__ == '__main__':
    unittest.main()
