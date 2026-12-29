"""Cross-check book pages, study tasks and citations against independent files."""
from collections import Counter
import csv
import json
from pathlib import Path
import re
import unittest
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R808'


def read(path):
    return json.loads(path.read_bytes())


def table(name):
    with (HERE / (name+'.csv')).open(encoding='utf-8-sig',newline='') as src:
        return list(csv.DictReader(src))


class Reader(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.spans = read(ROOT/'content/textbooks/book-spans.json')
        with ZipFile(HERE/'Knowhow-R808-student.zip') as z:
            raw = z.read('data.js').decode().strip()
            data = json.loads(raw.removeprefix('const catalog=').removesuffix(';'))
        cls.items = {r['id']: r for r in data['items']}
        cls.tasks = data['tasks']

    def test_science_folios(self):
        proof = read(HERE/'proof.json')
        books = {r['url']: r for r in proof.values()}
        self.assertEqual(len(books),78)
        pages = {(url,int(n)):p for url,b in books.items() for n,(p,digest) in b['pages'].items()}
        self.assertEqual(len(pages),1541)
        seen = set()
        for r in self.items.values():
            if r['subject'] != '科学':
                continue
            if r['unprinted']:
                self.assertTrue(r['location'].startswith('书中页序第162-170页，另读印刷第173–174页'))
                self.assertNotIn('印刷第162',r['location'])
                numbers = [*range(162,171),173,174]
            else:
                location = re.search(r'印刷第\s*([\d\s、–\-]+)页', r['location'])[1]
                numbers = list(map(int,re.findall(r'\d+',location)))
                if re.search('[-–]',location):
                    numbers = list(range(numbers[0],numbers[-1]+1))
            self.assertEqual([p for p,n in r['pages']],numbers)
            self.assertIn(r['reference'],[r['base']+'#page='+str(n) for _,n in r['pages']])
            for p,n in r['pages']:
                key = r['base'],n
                self.assertEqual(pages[key],p)
                seen.add(key)
        self.assertEqual(seen,pages.keys())
        self.assertEqual(self.items['D1187']['pages'],[[7,12],[9,14]])
        self.assertEqual(self.items['D1630']['pages'],[[107,114],[108,115]])
        self.assertEqual(self.items['D1734']['pages'],[[12,19],[13,20]])
        self.assertTrue(self.items['D1734']['reference'].endswith('#page=20'))
        self.assertEqual(self.items['D1735']['pages'],[[18,25],[26,33]])
        self.assertEqual(self.items['D1737']['pages'],[[42,49],[44,51]])
        self.assertTrue(self.items['D1737']['reference'].endswith('#page=51'))
        self.assertEqual(self.items['D1742']['pages'][-2:],[[173,180],[174,181]])
        self.assertEqual([(r['id'],r['unprinted']) for r in self.items.values() if r['unprinted']],
                         [('D1742',[169])])
        self.assertIn('未印页码',self.items['D1742']['note'])

    def test_thermometer_feedback_matches_the_selected_instrument(self):
        qid = 'science.scale-resolution-can-observe-change.r708-p62-transfer'
        self.assertIn(qid, self.items['D1233']['questions'])
        with ZipFile(HERE/'Knowhow-R808-handoff.zip') as z:
            script = z.read('keys.js').decode().strip()
        key = json.loads(script.removeprefix('const answers=').removesuffix(';'))[qid]
        selected = self.tasks[qid]['options'][key['correct']]
        self.assertEqual(selected, '20至40℃，每格0.5℃')
        for value in selected.split('，'):
            self.assertIn(value, key['feedback'])
        self.assertNotIn('第一张', key['feedback'])
        self.assertNotIn('feedback', self.tasks[qid])

    def test_document_identity_and_task_scope(self):
        books = {r['文件地址']:r for r in table('books')}
        records = table('pages')
        self.assertEqual((len(books),len(records),len(self.items)),(99,1966,1966))
        leaves, ids, linked = set(), set(), set()
        counts = Counter()
        for raw in records:
            r = self.items[raw['编号']]
            key = r['topic'],str(r['index'])
            span = self.spans[key[0]][key[1]]
            self.assertNotIn(key,ids)
            ids.add(key)
            self.assertEqual((r['subject'],r['base'],r['pages'],r['questions']),
                             (span['subject'],span['base'],span['pages'],
                              span['previous'].get('diagnostic_questions',[])))
            self.assertEqual(raw['原登记链接'],span['previous']['reference'])
            self.assertEqual(raw['题号'].split(),r['questions'])
            self.assertEqual(raw['原件逐页链接'].split(),
                             [r['base']+'#page='+str(n) for _,n in r['pages']])
            linked.update(r['questions'])
            counts[r['subject'],bool(r['questions'])] += 1
            for _,n in r['pages']:
                b = books[r['base']]
                self.assertEqual(b['学科'],r['subject'])
                self.assertLessEqual(n,int(b['文件总页数']))
                leaves.add((b['文件SHA-256'],n))
        self.assertEqual(ids,{(t,j) for t,entries in self.spans.items() for j in entries})
        self.assertEqual((len({digest for digest,n in leaves}),len(leaves)),(97,1580))
        self.assertEqual(counts,{('科学',True):1258,('科学',False):598,('化学',True):57,
                                 ('化学',False):14,('生物',True):6,('生物',False):6,
                                 ('信息科技',True):20,('信息科技',False):7})
        self.assertEqual(linked,self.tasks.keys())

    def test_direct_standards_only(self):
        expected = set()
        for stem in ('science','chemistry','biology','information-technology','information-technology-senior'):
            for code,rows in read(ROOT/'content/standards'/(stem+'.json')).items():
                for row in rows:
                    for q in row.get('questions',[]):
                        if q in self.tasks:
                            expected.add((q,code,row['section']))
        self.assertEqual((len(expected),len({q for q,c,s in expected}),len({(c,s) for q,c,s in expected})),
                         (1362,908,310))
        self.assertEqual(expected,{(q,c,s) for q,t in self.tasks.items() for c,s in t['rules']})
        missing = self.tasks.keys() - {q for q,c,s in expected}
        rows = [(r['题号'],r['课标编号'],r['条款']) for r in table('standards')]
        self.assertCountEqual(rows,expected | {(q,'','') for q in missing})


if __name__ == '__main__':
    unittest.main()
