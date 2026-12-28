"""Check the R799 chemistry appendix independently of the physics runtime index."""
import csv
import hashlib
import json
import os
from pathlib import Path
import unittest


ROOT = Path(__file__).resolve().parents[1]
PLATES = ROOT / 'handoff/R799/plates.csv'
EXPECTED = (
    # Book, index, topic grade, textbook grade, digital leaf
    ('5cd19072', 3, 9, 10, 138),
    ('5cd19072', 0, 10, 10, 138),
    ('07f7d663', 5, 10, 10, 138),
    ('3502fe81', 5, 10, 11, 138),
    ('b82cefe7', 2, 11, 11, 114),
    ('c561d8ee', 1, 9, 12, 162),
)


def load(name):
    return json.loads((ROOT / 'content' / name).read_bytes())


def digest(path):
    with path.open('rb') as stream:
        return hashlib.file_digest(stream, 'sha256').hexdigest()


class ChemistryPlates(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with PLATES.open(encoding='utf-8-sig', newline='') as stream:
            cls.rows = list(csv.DictReader(stream))

    def test_all_registrations_and_questions(self):
        self.assertEqual([r['编号'] for r in self.rows], [f'C{i:02}' for i in range(1, 7)])
        refs = {r['原登记'] for r in self.rows}
        self.assertEqual(len(refs), 5)
        topics, bank = {}, {}
        for name in ('subjects/chemistry.json', 'curriculum.json'):
            source = load(name)
            for t in source['topics']:
                if t['subject'] == '化学':
                    self.assertNotIn(t['id'], topics)
                    topics[t['id']] = t
            for q in source['questions']:
                if q['id'] in bank and q['topic'] in topics:
                    self.fail('题号重复 ' + q['id'])
                bank[q['id']] = q
        registrations = {(t['id'], i) for t in topics.values()
                         for i, e in enumerate(t.get('editions', []))
                         if e.get('reference') in refs}
        self.assertEqual(registrations, {(r['知识点编号'], int(r['登记索引'])) for r in self.rows})
        standards = load('standards/chemistry.json')
        seen, missing = set(), []
        for r, expected in zip(self.rows, EXPECTED, strict=True):
            with self.subTest(code=r['编号']):
                t = topics[r['知识点编号']]
                i = int(r['登记索引'])
                e = t['editions'][i]
                uid, n = r['教材编号'], int(r['PDF页'])
                self.assertEqual((uid[:8], i, t['grade'], e['grade'], n), expected)
                self.assertEqual((r['主年级'], r['用书年级']), (str(t['grade']), str(e['grade'])))
                self.assertEqual((r['知识点'], r['版本'], r['册次'], r['章节'], r['原登记'], r['平台入口']),
                                 (t['title'], e['name'], e['volume'], e['chapter'], e['reference'], e['reader']))
                self.assertIn('卷末独立图版', e['location'])
                self.assertIn('元素周期表', e['chapter'])
                self.assertEqual(r['印刷页'], '')
                self.assertIn('无印刷页码', r['定位说明'])
                self.assertEqual(r['平台图号'], str(n))
                self.assertEqual(int(r['文件页数']), n + 1)
                self.assertEqual(r['原登记'], f'https://jks-ai.bdfz.net/pdf/{uid}#page={n}')
                self.assertIn(f'contentId={uid}&', r['平台入口'])
                self.assertEqual(r['元数据'], f'https://s-file-2.ykt.cbern.com.cn/zxx/ndrv2/resources/'
                                             f'tch_material/details/{uid}.json')
                self.assertTrue(r['平台书影'].endswith(f'/transcode/image/{n}.jpg'))
                self.assertIn('/' + uid + '.t/zh-CN/', r['平台书影'])
                self.assertEqual(e['diagnostic_questions'], [r['基础题'], r['迁移题']])
                for kind in ('基础', '迁移'):
                    qid = r[kind + '题']
                    q = bank[qid]
                    self.assertNotIn(qid, seen)
                    seen.add(qid)
                    self.assertEqual(q['topic'], t['id'])
                    self.assertIs(q['transfer'], kind == '迁移')
                    self.assertEqual(q['type'], 'number' if r['编号'] == 'C06' else 'choice')
                    linked = []
                    for key, entries in standards.items():
                        for item in entries:
                            if qid in item.get('questions', []):
                                self.assertIn(t['id'], item['topics'])
                                linked.append(key + ' · ' + item['section'])
                    if not linked:
                        missing.append((r['编号'], kind))
                    self.assertEqual(r[kind + '课标'], '｜'.join(linked) or '未登记题号')
        self.assertEqual(len(seen), 12)
        self.assertEqual(missing, [('C01', '迁移'), ('C06', '迁移')])

    def test_five_books_and_two_distinct_images(self):
        books = {r['教材编号']: r for r in self.rows}
        guide = PLATES.with_suffix('.md').read_text(encoding='utf-8')
        self.assertEqual(len(books), 5)
        for r in self.rows:
            self.assertIn(f"[{r['PDF页']} / {r['文件页数']}]({r['原登记']})", guide)
            self.assertIn(f"[第 {r['平台图号']} 图]({r['平台书影']})", guide)
            for key in ('元数据', '平台书影', '元数据SHA-256', '书影SHA-256', '整册SHA-256'):
                self.assertEqual(r[key], books[r['教材编号']][key])
            for key in ('元数据SHA-256', '书影SHA-256', '整册SHA-256'):
                self.assertRegex(r[key], '^[0-9a-f]{64}$')
            self.assertEqual(r['书影SHA-256'],
                             '7133ce07d2a9a716818aa1444d8b453edc11af54821492147dd120570fd5c275'
                             if r['编号'] == 'C05' else
                             'e86f4e54c959dd1652b9c5b660ca4dd83af22cb7e11f219145e5e3a0df55daa2')
        self.assertEqual(len({r['整册SHA-256'] for r in self.rows}), 5)
        if not os.getenv('R799_EVIDENCE'):
            return
        folder = Path(os.environ['R799_EVIDENCE']) / 'plates'
        for uid, r in books.items():
            with self.subTest(uid=uid):
                n = r['平台图号']
                metadata = folder / f'{uid}.json'
                self.assertEqual(digest(metadata), r['元数据SHA-256'])
                data = json.loads(metadata.read_bytes())
                self.assertEqual((data['id'], data['title']), (uid, r['平台题名']))
                items = {x['ti_file_flag']: x for x in data['ti_items']}
                image = items['image']
                size = next(f['value'] for f in image['custom_properties']['requirements']
                            if f['name'] == 'pagesize')
                self.assertEqual(str(size), r['文件页数'])
                suffix = image['ti_storage'].split('/edu_product/')[-1]
                self.assertEqual(r['平台书影'], f'https://r1-ndr.ykt.cbern.com.cn/edu_product/{suffix}/{n}.jpg')
                self.assertEqual(digest(folder / f'{uid}-{n}.jpg'), r['书影SHA-256'])
                pdf = folder / f'{uid}.pdf'
                self.assertEqual(pdf.stat().st_size, items['source']['ti_size'])
                self.assertEqual(digest(pdf), r['整册SHA-256'])
                # These five platform file identifiers use 8 MiB multipart uploads.
                chunks = []
                with pdf.open('rb') as stream:
                    while block := stream.read(8 * 1024**2):
                        chunks.append(hashlib.md5(block).digest())
                token = hashlib.md5(b''.join(chunks)).hexdigest() + '-' + str(len(chunks))
                self.assertEqual(token, items['source']['ti_md5'])


if __name__ == '__main__':
    unittest.main()
