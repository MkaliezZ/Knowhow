"""R767 checks for the Law and Life reading, its two tasks and their limits."""
import hashlib
import json
import os
from pathlib import Path
import re
import unittest


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R767'
TOPIC = 'politics.check-lawyer-conflict-and-client-confidentiality'
STANDARD = 'moe-senior-politics-2025'
BOOK = 'https://jks-ai.bdfz.net/pdf/acc5bf16-92b5-47c7-b57b-b7f4eb5f2199'
BOOK_SHA = '3acde71b50ae11ce95a490f0dba10dbc33430ac5465d74be32f827e8216e3a8a'
STANDARD_SHA = '5c5f3aee70d449e1ea12d77a602a102583ba3c8cc6c994fb3294b42ab755b07a'
PAIR = [f'{TOPIC}.r767-p11-{kind}' for kind in ('basic', 'transfer')]


def load(path):
    return json.loads(path.read_bytes())


class Politics(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.page, = [x for x in load(HERE / 'pages.json') if x['id'] == 'V098']
        pack = load(ROOT / 'content/subjects/politics.json')
        cls.topic, = [t for t in pack['topics'] if t['id'] == TOPIC]
        cls.bank = {q['id']: q for q in pack['questions'] if q['topic'] == TOPIC}
        cls.clauses = load(ROOT / 'content/standards/politics.json')[STANDARD]

    def test_same_book_and_age(self):
        before = [x for x in load(HERE.parent / 'R766/remaining.json') if x['subject'] == '思想政治']
        after = [x for x in load(HERE / 'remaining.json') if x['subject'] == '思想政治']
        self.assertEqual(after, [x for x in before if x['id'] != 'V098'])
        self.assertEqual((len(after), len({(x['edition'], x['volume']) for x in after})), (26, 24))
        gap, = [x for x in before if x['id'] == 'V098']
        row = self.page
        self.assertEqual((row['name'], row['volume'], row['topic']), (gap['edition'], gap['volume'], TOPIC))
        self.assertEqual((row['subject'], row['volume']), ('思想政治', '选择性必修2 法律与生活'))
        self.assertEqual((row['grade'], row['end_grade'], row['topic_grade'], row['index']), (11, 11, 12, 5))
        self.assertEqual((self.topic['title'], self.topic['grade']), (row['title'], 12))
        editions = self.topic['editions']
        for old, leaf in zip(editions[:2], [94, 95]):
            self.assertEqual(old['reference'], f'{BOOK}#page={leaf}')
            self.assertFalse(old.get('diagnostic_questions'))
        entry = editions[5]
        for key in ('name', 'volume', 'grade', 'unit', 'chapter', 'location', 'reader', 'reference'):
            self.assertEqual(row[key], entry[key])
        self.assertEqual(row['reader'], editions[0]['reader'])
        self.assertEqual(row['unit'], '第一单元 民事权利与义务')
        self.assertEqual(entry['diagnostic_questions'], PAIR)
        self.assertEqual(row['questions'], PAIR)
        self.assertIs(row['new'], True)

    def test_page_evidence_and_standard(self):
        row = self.page
        self.assertEqual((row['format'], row['printed'], row['leaf']), ('PDF', 11, 16))
        self.assertEqual(row['reference'], f'{BOOK}#page=16')
        self.assertEqual([(e['printed'], e['pdf']) for e in row['sources']], [(11, 16), (90, 95)])
        self.assertIn('第一千零三十四条', row['sources'][0]['locator'])
        self.assertIn('许律师', row['sources'][1]['locator'])
        self.assertIn('2019年审核通过', row['cover'])
        self.assertEqual([e['pdf'] for e in row['cover_sources']], [1, 3, 4, 5])
        self.assertIn('人民教育出版社', row['cover_sources'][1]['locator'])
        for e in row['sources'] + row['cover_sources']:
            self.assertEqual((e['url'], e['sha256']), (f"{BOOK}#page={e['pdf']}", BOOK_SHA))
        for phrase in ('另设', '组合识别', '不说明同案双方代理限制'):
            self.assertIn(phrase, row['reason'])
        self.assertEqual((row['standard'], row['section']), (STANDARD, '选修2 法官与律师 · 内容要求 3.2'))
        clause, = [c for c in self.clauses if c['section'] == row['section']]
        self.assertIn(TOPIC, clause['topics'])
        ref, = row['standard_sources']
        self.assertEqual((ref['printed'], ref['pdf'], clause['printed_pages']), (34, 37, [34]))
        self.assertEqual(ref['url'], clause['reference'])
        self.assertTrue(ref['url'].endswith('#page=37'))
        self.assertEqual(ref['sha256'], STANDARD_SHA)
        self.assertIn('职业道德和执业纪律', ref['locator'])
        for qid in PAIR:
            self.assertEqual([c['section'] for c in self.clauses for q in c['questions'] if q == qid],
                             [row['section']])
        self.assertEqual(clause['questions'][:6], [
            f'{TOPIC}.{stem}-{role}' for stem in ('course-o2-3-2', 'r711-l20-f5', 'r767-p11')
            for role in ('basic', 'transfer')])

    def test_private_notes_and_combined_identifiers(self):
        for i, qid in enumerate(PAIR):
            q = self.bank[qid]
            self.assertEqual((q['type'], q['transfer'], q['textbook_only']), ('choice', bool(i), True))
            self.assertEqual(len(q['options']), 3)
            self.assertEqual(len(set(q['options'])), 3)
            self.assertIn(q['correct'], range(3))
        basic, transfer = (self.bank[qid] for qid in PAIR)
        self.assertIn('只同意公开自己的致谢信', basic['prompt'])
        self.assertIn('哪张会泄露', basic['prompt'])
        self.assertEqual(basic['options'][basic['correct']], '摘录办案笔记中委托人讲述的家庭私事并署其真名。')
        self.assertIn('办案笔记', basic['feedback'])
        for term in ('学校', '社团', '获奖年份'):
            self.assertIn(term, transfer['prompt'])
            self.assertIn(term, transfer['feedback'])
        self.assertIn('已删姓名', transfer['prompt'])
        self.assertIn('合起来就能认出本人', transfer['prompt'])
        self.assertEqual(transfer['options'][transfer['correct']],
                         '改用虚构人物和情节，不带入原案中的私事和身份线索。')
        self.assertIn('分页或取化名', transfer['feedback'])

    def test_reprinted_articles_remain_distinct(self):
        news, imf = load(HERE / 'comparisons.json')
        self.assertEqual((news['id'], imf['id']), ('V065', 'V079'))
        gaps = {x['id']: x for x in load(HERE / 'remaining.json')}
        alternate = {x['id']: x for x in load(HERE.parent / 'R756/alternates.json')}
        for item in (news, imf):
            code = item['id']
            self.assertIs(item['counts_as_original_page'], False)
            for k in ('topic', 'edition', 'volume', 'reference'):
                self.assertEqual(item[k], gaps[code][k])
            self.assertEqual(item['questions'], alternate[code]['questions'])
            sources = item['sources']
            self.assertEqual(sources[0]['url'], item['reference'])
            for source in sources[:-1]:
                self.assertIsNone(source['printed'])
                self.assertIsNone(source['pdf'])
            for k in ('url', 'sha256', 'printed', 'pdf'):
                self.assertEqual(sources[-1][k], alternate[code]['sources'][0][k])
        ccdi, xinhua, paper = news['sources']
        self.assertIsNone(ccdi['sha256'])
        self.assertIn('验证页', ccdi['locator'])
        self.assertEqual(xinhua['url'], 'https://www.xinhuanet.com/politics/2021-06/28/c_1127603399.htm')
        self.assertEqual(xinhua['sha256'], '41375b5c6d0dc0a180d29e6170331aed2a75cd28082748d8e14b85d32b1528cd')
        self.assertEqual((paper['printed'], paper['pdf']), (11, 1))
        self.assertEqual([(m['date'], m['html_line'], m['characters'], m['sha256']) for m in news['matches']], [
            ('1949年10月1日', 338, 383, 'f6c78b3794ee9e428e800077dca9cdb385e692cb919dbf6d2d8e441611cb641f'),
            ('1956年1月15日', 415, 94, '700cbf86d2e7a4737aa46bab907e177c8796d36d8a5992dd79e178e5b7a83108')])
        web, manifest, structured, collection = imf['sources']
        self.assertEqual(manifest['url'], web['url'] + '/bundle-manifest.json')
        self.assertEqual(manifest['sha256'], 'b9219a30954253c659a3f1b65a88789bc20b87c2f4edfed1701ec92240778708')
        self.assertEqual(structured['url'], web['url'] + '/index.json')
        self.assertEqual([web['sha256'], structured['sha256']],
                         [s['sha256'] for s in gaps['V079']['sources'][:2]])
        self.assertEqual((collection['printed'], collection['pdf']), (38, 1))

    @unittest.skipUnless(os.environ.get('R767_EVIDENCE'), 'Optional local copies of original files')
    def test_local_originals(self):
        folder = Path(os.environ['R767_EVIDENCE']) / 'pol'
        news, imf = load(HERE / 'comparisons.json')
        files = [('V098', BOOK_SHA), ('standard.pdf', STANDARD_SHA)]
        for names, sources in [(['xinhua.html', 'rmrbhwb11.pdf'], news['sources'][1:]),
                               (['V079', 'imf-manifest', 'imf-json', 'imf-pdf'], imf['sources'])]:
            files.extend((name, source['sha256']) for name, source in zip(names, sources, strict=True))
        for name, digest in files:
            with (folder / name).open('rb') as stream:
                self.assertEqual(hashlib.file_digest(stream, 'sha256').hexdigest(), digest)
        entries = load(folder / 'imf-manifest')['entries']
        self.assertEqual({e['sourceUrl'] for e in entries}, {imf['reference']})
        self.assertEqual({e['format'] for e in entries}, {'markdown', 'html', 'json'})
        lines = (folder / 'xinhua.html').read_text(encoding='utf-8').splitlines()
        for match in news['matches']:
            line = lines[match['html_line'] - 1]
            text = re.sub(r'\s+|<.*?>', '', line)
            self.assertEqual(len(text), match['characters'])
            self.assertEqual(hashlib.sha256(text.encode()).hexdigest(), match['sha256'])


if __name__ == '__main__':
    unittest.main()
