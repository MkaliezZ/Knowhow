"""Check R805 against the original scan registers and curriculum, without a server."""
import csv
import json
import os
from collections import Counter, defaultdict
from pathlib import Path
from runpy import run_path
import unittest
from urllib.parse import quote

ROOT = Path(__file__).resolve().parents[1]
CONTENT = ROOT / 'content'
HERE = ROOT / 'handoff/R805'
LINKS = Path(os.environ.get('R805_LINKS', CONTENT / 'textbooks/volume-links.json'))
GUIDES = Path(os.environ.get('R805_GUIDES', HERE / 'guide-links.json'))
BATCHES = {
    'physics': ('物理', 'R794/'), 'physics-senior': ('物理', 'R799/'),
    'geography': ('地理', 'R796/'), 'geography-senior': ('地理', 'R800/geo-'),
    'biology': ('生物', 'R798/'), 'chemistry': ('化学', 'R795/'),
    'chemistry-senior': ('化学', 'R800/'), 'it': ('信息科技', 'R793/'),
}
STEMS = ('physics', 'geography', 'biology', 'chemistry',
         'information-technology', 'information-technology-senior')


def load(path):
    return json.loads(path.read_bytes())


def table(name, key):
    with (HERE.parent / name).open(encoding='utf-8-sig', newline='') as f:
        return {r[key]: r for r in csv.DictReader(f)}


class VolumeLinks(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.links = load(LINKS)
        cls.refs = {ref for values in cls.links.values() for ref, _, _ in values}
        mod = run_path(str(HERE / 'lessons.py'))
        cls.rows = mod['lessons'](cls.refs)
        cls.bank = mod['bank']()
        cls.rules = mod['alignment']()

    def test_books_and_folios(self):
        expected = {}
        source = {}
        for stem, (subject, prefix) in BATCHES.items():
            it = stem == 'it'
            books = table(prefix + 'books.csv', '教材编号')
            pages = table(prefix + 'folios.csv', '平台原图' if it else '原登记')
            index = load(CONTENT / f'textbooks/{stem}-pages.json')
            for ref, page in index.items():
                if page['pdf'] is not None:
                    continue
                f = pages[ref]
                uid = f['教材编号']
                book = books[uid]
                grade = int(book['年级'])
                if it and grade > 2:
                    continue
                self.assertIsNone(page['url'])
                # Six legacy URLs carry only a shared assets_document path and distinct timestamps.
                self.assertIn(ref.split('/')[-6], (uid + '.t', 'assets_document.t'))
                self.assertRegex(f['原图SHA-256'], r'^[0-9a-f]{64}$')
                if it:
                    url = ('https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/'
                           + uid + '.pkg/' + quote(book['平台题名'] + ' 200dpi.pdf'))
                    printed, leaf = int(f['印刷页']), int(f['平台图号'])
                    self.assertFalse(f['PDF页'])
                    self.assertLessEqual(leaf, int(book['原件页数']))
                else:
                    url = 'https://jks-ai.bdfz.net/pdf/' + uid
                    printed, leaf = int(f['书中页']), int(f['文件页或图号'])
                    self.assertFalse(book['整册地址'] or f['整册对应页'])
                    self.assertLessEqual(leaf, int(book['文件页数']))
                self.assertEqual(page['printed'], printed)
                self.assertTrue(ref.endswith(f'/image/{leaf}.jpg'))
                self.assertNotIn(ref, expected)
                expected[ref] = (url, printed, leaf)
                source[ref] = subject, grade, int(f['引用数']), int(f['有题入口数'])
        self.assertEqual(len(self.links), 195)
        self.assertEqual(sum('/assets_document.t/' in r for r in self.refs), 6)
        self.assertEqual({k: v for k, v in self.links.items() if k.endswith('.pdf')}, load(GUIDES))
        self.assertEqual(len(expected), 1108)
        self.assertEqual(set(expected), self.refs)
        self.assertEqual(self.rows.keys(), self.refs)
        seen = set()
        for url, values in self.links.items():
            self.assertTrue(values)
            self.assertNotIn('#', url)
            for ref, printed, leaf in values:
                self.assertNotIn(ref, seen)
                seen.add(ref)
                self.assertIs(type(printed), int)
                self.assertIs(type(leaf), int)
                self.assertEqual((url, printed, leaf), expected[ref], ref)
                rows = self.rows[ref]
                subject, grade, count, active = source[ref]
                self.assertEqual({(r['subject'], r['grade']) for r in rows}, {(subject, grade)})
                self.assertEqual((len(rows), sum(bool(r['questions']) for r in rows)), (count, active), ref)

    def test_exact_editions_and_question_ownership(self):
        # Compare independent topic/index identities, not just the first occurrence of each URL.
        topics, questions = {}, {}
        for path in ['curriculum'] + ['subjects/' + s for s in STEMS]:
            data = load(CONTENT / (path + '.json'))
            topics.update((t['id'], t) for t in data['topics'] if t['subject'] in {v[0] for v in BATCHES.values()})
            questions.update((q['id'], q) for q in data['questions'] if not q.get('preview'))
        self.assertEqual(self.bank.keys(), {k for k, q in questions.items() if q['topic'] in topics})
        all_rows = [r for entries in self.rows.values() for r in entries]
        self.assertEqual(len({(r['topic'], r['index']) for r in all_rows}), len(all_rows))
        self.assertEqual(len({r['topic'] for r in all_rows}), 984)
        self.assertEqual(Counter(len(r['questions']) for r in all_rows), {0: 24, 2: 1118, 4: 4})
        self.assertEqual(sum(r['grade'] != r['topic_grade'] for r in all_rows), 269)
        for ref, rows in self.rows.items():
            for r in rows:
                t = topics[r['topic']]
                e = t['editions'][r['index']]
                self.assertEqual(e['reference'], ref)
                self.assertEqual((r['grade'], r['topic_grade']), (e.get('grade', t['grade']), t['grade']))
                for key in ('title', 'subject'):
                    self.assertEqual(r[key], t[key])
                for key in ('name', 'volume', 'unit', 'chapter', 'location'):
                    self.assertEqual(r[key], e[key])
                ids = r['questions']
                self.assertEqual(ids, e.get('diagnostic_questions', []))
                self.assertEqual(len(set(ids)), len(ids))
                for i, qid in enumerate(ids):
                    q = self.bank[qid]
                    self.assertEqual(q, questions[qid])
                    self.assertEqual((q['topic'], bool(q.get('transfer'))), (r['topic'], i % 2 == 1))

    def test_aliases_and_cross_subject_references(self):
        it = load(CONTENT / 'textbooks/it-pages.json')
        contents = load(CONTENT / 'textbooks/it-contents.json')
        self.assertFalse(self.refs.intersection(e['reference'] for rows in contents.values() for e in rows.values()))
        shared = {ref for ref in self.refs if ref in it and it[ref]['pdf'] is not None}
        self.assertEqual({(r.split('/')[-6][:8], it[r]['pdf']) for r in shared},
                         {('73d77674', 54), ('a7c6605b', 11)})
        self.assertEqual(len(shared), 2)
        for ref in shared:
            for row in self.rows[ref]:
                self.assertEqual(row['subject'], '物理')
                self.assertFalse(row['questions'])
        alias = next(rows for r, rows in self.rows.items() if '73d77674-' in r and len(rows) == 6)
        self.assertEqual(sorted(r['index'] for r in alias), [4, 5, 6, 9, 10, 11])
        self.assertEqual(len({tuple(r['questions']) for r in alias}), 2)

    def test_direct_standards_and_unique_pairs(self):
        pairs = []
        for rows in self.rows.values():
            for r in rows:
                q = r['questions']
                pairs.extend(zip(q[::2], q[1::2]))
        ids = {qid for pair in pairs for qid in pair}
        self.assertEqual((len(pairs), len(set(pairs)), len(ids)), (1126, 1102, 2204))
        direct = defaultdict(set)
        for stem in STEMS:
            for standard, entries in load(CONTENT / f'standards/{stem}.json').items():
                for entry in entries:
                    for q in entry.get('questions', []):
                        if q in ids:
                            direct[q].add((standard, entry['section']))
        self.assertEqual((len(direct), sum(map(len, direct.values()))), (1241, 1325))
        for q in ids:
            self.assertCountEqual(self.rules.get(q, []), direct.get(q, ()), q)
        self.assertEqual(Counter(sum(q in direct for q in pair) for pair in set(pairs)),
                         {0: 481, 1: 1, 2: 620})


if __name__ == '__main__':
    unittest.main()
