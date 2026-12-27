"""Keep the primary and alternate records distinct in the published offline workbook."""
from collections import Counter
import csv
from html import escape
from io import StringIO
import json
from pathlib import Path
import re
import unittest
from zipfile import ZipFile


ROOT = Path(__file__).resolve().parents[1]
H = ROOT / 'handoff/R765'
SUBJECTS = {'科学': 'science', '地理': 'geography', '化学': 'chemistry',
            '生物': 'biology', '信息科技': 'information-technology-senior'}


def read(path):
    return json.loads(path.read_bytes())


def table(data):
    return list(csv.DictReader(StringIO(data.decode('utf-8-sig'))))


class Workbook(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(H / 'Knowhow-R765-handoff.zip') as archive:
            cls.files = {k: archive.read(k) for k in archive.namelist()}
        cls.rows = table(cls.files['sources.csv'])

    def test_ledger(self):
        pending = read(H.parent / 'R764/remaining.json')
        originals = [p for p in pending if p['subject'] in SUBJECTS]
        self.assertEqual(Counter(r['学科'] for r in self.rows),
                         {'科学': 33, '地理': 27, '信息科技': 15, '生物': 13, '化学': 4})
        self.assertEqual([r['登记号'] for r in self.rows if not r['另册链接']], ['V134', 'V143'])
        self.assertEqual(len({r['基础题号'] for r in self.rows if r['另册链接']}), 87)
        for row, ref in zip(self.rows, originals, strict=True):
            self.assertEqual([row[k] for k in ['登记号', '学科', '知识点编号', '登记版本', '登记册次', '原登记状态', '原登记链接']],
                             [ref[k] for k in ['id', 'subject', 'topic', 'edition', 'volume', 'status', 'reference']])
            if not row['另册链接']:
                self.assertFalse(any(list(row.values())[7:]))
        for subject, stem in SUBJECTS.items():
            pack = read(ROOT / 'content/subjects' / (stem + '.json'))
            topics = {t['id']: t for t in pack['topics']}
            questions = {q['id']: q for q in pack['questions']}
            for row in self.rows:
                if subject != row['学科'] or not row['另册链接']:
                    continue
                key = row['知识点编号']
                pair = [row['基础题号'], row['迁移题号']]
                self.assertNotEqual(row['另册链接'], row['原登记链接'])
                self.assertTrue(any(d['name'] == row['另册版本'] and d['volume'] == row['另册册次']
                                    and d.get('reference') == row['另册链接']
                                    and set(pair) <= set(d.get('diagnostic_questions', []))
                                    for d in topics[key]['editions']), row['登记号'])
                for i, name in enumerate(pair):
                    q = questions[name]
                    self.assertEqual((q['topic'], q.get('transfer', False)), (key, bool(i)))

    def test_offline_copy(self):
        for name in ['tree.html', 'review.csv', 'sources.csv']:
            self.assertEqual(self.files[name], (H / name).read_bytes())
        for name in ['tide.json', 'geography.json', 'alternates.json']:
            self.assertEqual(self.files['teacher/' + name], (H / name).read_bytes())
        cards = self.files['sources.html'].decode()
        self.assertEqual(cards.count('<article '), 92)
        self.assertEqual(cards.count('<details>'), 90)
        for row in self.rows:
            start = cards.index('<article id="' + row['登记号'] + '"')
            card = cards[start:cards.index('</article>', start)]
            for k in ['原登记链接', '另册链接', '基础题号', '迁移题号']:
                if row[k]:
                    self.assertIn(escape(row[k]), card)
        for path, data in self.files.items():
            if path.endswith('.html'):
                for href in re.findall(r'href="(.*?)"', data.decode()):
                    if not href.startswith(('https://', 'http://', '#')):
                        self.assertIn(href.split('#')[0], self.files)
        teacher = self.files['index.html'].decode()
        pupil = self.files['student/index.html'].decode()
        self.assertEqual(pupil.count('<fieldset>'), 2)
        self.assertNotRegex(pupil, r'答案[ ：][A-H]|teacher/|data-(answer|correct)|href="https?://')
        answers = table(self.files['teacher/answers.csv'])
        self.assertEqual(len(answers), 2)
        self.assertEqual([a['题号'] for a in answers], read(H / 'alternates.json')[0]['questions'])
        for answer in answers:
            self.assertIn(escape(answer['题干']), pupil)
            self.assertNotIn(escape(answer['讲解']), pupil)
            self.assertIn(escape(answer['讲解']), teacher)


if __name__ == '__main__':
    unittest.main()
