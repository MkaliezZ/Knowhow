"""R791 source comparisons. R791_EVIDENCE is optional. No network access."""
import csv
import gzip
import hashlib
from html import unescape
import json
import os
from pathlib import Path
import re
import unittest
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
HANDOFF = ROOT / 'handoff'
HERE = HANDOFF / 'R791'
EVIDENCE = os.environ.get('R791_EVIDENCE')
IDS = ('V037', 'V041', 'V042', 'V046', 'V047', 'V048', 'V049', 'V052', 'V074', 'V076')
ANSWERS = {
    'V037': ('从天璇指向天枢', '北纬48°'),
    'V041': ('时段和对应灾种', '可比的多年资料', '西北太平洋和南海生成数'),
    'V042': ('相应的全国起数', '损失图标核定损失'),
    'V046': ('已述过程和当时预报', '核对该时段风场'),
    'V047': ('其他排放记录和扩散条件', '源记录和风况'),
    'V048': ('参与相应监测的湖库数量', '(15＋60)÷(20＋100)'),
    'V049': ('37.3微克/立方米、重污染天数1.0%', '重污染天数占比没有同比变化'),
    'V052': ('近红外响应', '仍需其他资料核验'),
    'V074': ('12 月 18 日至 22 日', '按事件日期和内容'),
    'V076': ('利润总额同比下降', '利润总额除以营业收入'),
}


def indexed(path):
    raw = json.loads(path.read_bytes())
    result = {r['id']: r for r in raw}
    if len(raw) != len(result):
        raise ValueError(f'duplicate id in {path.name}')
    return result


def digest(text):
    return hashlib.sha256(text.encode('utf-8')).hexdigest()


def local(src):
    return Path(EVIDENCE) / src['file']


def markup(src):
    data = local(src).read_bytes()
    if data.startswith(b'\x1f\x8b'):
        data = gzip.decompress(data)
    return data.decode('utf-8')


def clean(html):
    return ''.join(unescape(re.sub('<[^>]+>', '', html)).split())


def tables(html):
    """Preserve ordering, signs, decimal places and the explicitly undefined cell."""
    result = []
    for block in re.findall('<table[^>]*>(.*?)</table>', html, re.I | re.S)[:3]:
        rows = []
        for row in re.findall('<tr[^>]*>(.*?)</tr>', block, re.I | re.S):
            cells = [clean(c) for c in re.findall('<t[dh][^>]*>(.*?)</t[dh]>', row, re.I | re.S)]
            if len(cells) > 1 and (rows or cells[0] in ('总计', 'Total')):
                rows.append(['NA' if v in ('（注1）', '(Note1)') else v for v in cells[1:]])
        result.append(rows)
    return result


class Passages(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = indexed(HERE / 'passages.json')

    def test_unpaged_registrations_and_existing_questions(self):
        self.assertEqual(tuple(self.rows), IDS)
        old = indexed(HANDOFF / 'R789/remaining.json')
        anchors = indexed(HANDOFF / 'R788/anchors.json')
        linked = set()
        for subject, stem in [('地理', 'geography'), ('思想政治', 'politics')]:
            bank = json.loads((ROOT / f'content/subjects/{stem}.json').read_bytes())
            topics = {t['id']: t for t in bank['topics']}
            questions = {q['id']: q for q in bank['questions']}
            for code, row in self.rows.items():
                if row['subject'] != subject:
                    continue
                with self.subTest(code=code):
                    self.assertEqual((row['subject'], row['topic'], row['reference']),
                                     tuple(old[code][k] for k in ('subject', 'topic', 'reference')))
                    self.assertEqual((row['printed'], row['pdf']), (None, None))
                    self.assertIs(row['counts_as_original_page'], False)
                    self.assertTrue(row['scope'] and row['reason'] and row['relation'])
                    a = anchors[code]
                    for k in ('index', 'questions', 'grade', 'topic'):
                        self.assertEqual(row[k], a[k])
                    t = topics[row['topic']]
                    edition = t['editions'][row['index']]
                    self.assertEqual(row['edition_reference'], a['reference'])
                    self.assertEqual(edition['reference'], row['edition_reference'])
                    self.assertEqual(edition['diagnostic_questions'], row['questions'])
                    self.assertEqual(t['grade'], row['grade'])
                    self.assertEqual(edition['grade'], row['grade'])
                    ids = row['questions'] + row['related']
                    for j, (qid, expected) in enumerate(zip(ids, ANSWERS[code], strict=True)):
                        self.assertNotIn(qid, linked)
                        linked.add(qid)
                        q = questions[qid]
                        self.assertEqual(q['topic'], t['id'])
                        self.assertIs(q['transfer'], j == 1)
                        self.assertIn(expected, q['options'][q['correct']])
                        if j == 2:
                            self.assertTrue(any(e['reference'] == row['reference']
                                                and qid in e.get('diagnostic_questions', [])
                                                for e in t['editions']))
        self.assertEqual(len(linked), 21)

    def test_sources_pages_and_public_csv(self):
        with (HERE / 'passages.csv').open(encoding='utf-8-sig', newline='') as f:
            export = list(csv.reader(f))
        self.assertEqual(len(export), len(IDS) + 1)
        unique, pages = {}, []
        for rec, csv_row in zip(self.rows.values(), export[1:], strict=True):
            sources = rec['sources']
            self.assertEqual(sources[0]['url'], rec['reference'].split('#')[0])
            for source in sources:
                u = urlsplit(source['url'])
                self.assertEqual(u.scheme, 'https')
                self.assertFalse(u.username or u.password or u.query)
                self.assertTrue(source['locator'] and source['role'])
                self.assertRegex(source['file'], r'^(chinageo|webgeo|nonstem)/[\w-]+\.(html|xlsx|pdf|jpg|js)$')
                self.assertRegex(source['sha256'], r'^[a-f0-9]{64}$')
                identity = source['url'].split('#')[0], source['sha256']
                self.assertEqual(unique.setdefault(source['file'], identity), identity)
                if source['pdf'] is not None:
                    pages.append((rec['id'], source['printed'], source['pdf']))
                    self.assertTrue(u.path.endswith('.pdf'))
                    self.assertEqual(u.fragment, f"page={source['pdf']}")
                elif source['printed'] is not None:
                    self.assertIn(rec['id'], ('V048', 'V049'))
                    self.assertEqual(source['printed'], 8)
                    self.assertIn(source['role'], ('报纸另稿', '整版影像'))
                    self.assertEqual(u.hostname, 'paper.people.com.cn')
                    self.assertIn('/202602/03/', u.path)
                else:
                    self.assertIsNone(source['printed'])
            last = sources[-1]
            refs = [s for s in sources if s['sha256'] == last['sha256']]
            self.assertEqual(csv_row, [
                rec['id'], rec['subject'], str(rec['grade']), rec['topic'], rec['title'],
                rec['relation'], rec['reason'], rec['scope'], rec['reference'], *rec['questions'],
                '、'.join(rec['related']), ' '.join(t['locator'] for t in refs),
                str(last['printed'] or ''), '、'.join(str(s['pdf']) for s in refs if s['pdf']),
                '、'.join(str(t['figure']) for t in last.get('figures', [])),
                refs[0]['url'], last['sha256'],
            ])
        self.assertEqual(len(unique), 26)
        self.assertEqual(pages, [('V041', 3, 8), ('V052', None, 16), ('V052', None, 17),
                                 ('V074', 6, 1), ('V076', 3, 1)])
        images = self.rows['V037']['sources'][0]['figures']
        self.assertEqual([r['figure'] for r in images], [2, 3, 4, 5])
        for img in images:
            self.assertEqual(img['file'], f"chinageo/V037fig{img['figure']}.png")
            self.assertRegex(img['sha256'], r'^[a-f0-9]{64}$')
        self.assertEqual(self.rows['V041']['sources'][:2], self.rows['V042']['sources'])
        self.assertEqual(self.rows['V046']['sources'], self.rows['V047']['sources'])
        self.assertIn('27 个', self.rows['V041']['reason'])
        self.assertIn('10 个', self.rows['V041']['reason'])
        self.assertIn('不能照搬到 Landsat 8', self.rows['V052']['scope'])

    def test_water_and_air_share_one_newspaper_page(self):
        water, air = self.rows['V048'], self.rows['V049']
        for row in (water, air):
            article, image = row['sources'][-2:]
            self.assertEqual([s['role'] for s in (article, image)], ['报纸另稿', '整版影像'])
            for src in (article, image):
                self.assertEqual((src['printed'], src['pdf']), (8, None))
                self.assertIn('2025年中国天更蓝水更清', src['locator'])
            self.assertEqual(image['sha256'], '5dff8d661114794232002df4b2eff8cbc9d7db007a96079b2d7a9f64b9f580f1')
        self.assertEqual(water['sources'][-2], air['sources'][-2])
        self.assertEqual(water['sources'][-1]['url'], air['sources'][-1]['url'])
        self.assertIn('208 和 202', water['reason'])
        self.assertIn('209 和 204', water['reason'])
        self.assertIn('0.9%', air['reason'])
        self.assertIn('1.0%', air['scope'])

    def test_event_excerpt_and_data_denominators(self):
        domestic = indexed(HANDOFF / 'R778/events.json')['V074']
        events = self.rows['V074']
        self.assertEqual(events['sources'][3]['sha256'], domestic['paper']['sha256'])
        self.assertEqual(events['sources'][2]['sha256'], domestic['paper']['html_sha256'])
        self.assertEqual(events['sources'][1]['sha256'], domestic['wire']['sha256'])
        matches = events['comparison']['matches']
        self.assertEqual([(m['key'], m['characters'], [d['offset'] for d in m['differences']])
                          for m in matches], [('1978', 1239, [10, 65, 140, 209, 536, 576, 902]),
                                               ('1978-11-25', 59, []), ('1978-12-18', 273, [6]),
                                               ('1978-12-23', 70, [])])
        for m in matches:
            self.assertEqual(m['web_sha256'] == m['paper_sha256'], not m['differences'])
            for diff in m['differences']:
                self.assertEqual((diff['web'], diff['printed']), ('－', '—'))
        stats = json.loads((HANDOFF / 'R774/statistics.json').read_bytes())['V076']
        r = self.rows['V076']
        self.assertEqual(r['sources'][1]['sha256'], stats['book']['sha256'])
        self.assertEqual(r['sources'][1]['url'], r['edition_reference'])
        t = r['comparison']['tables']
        self.assertEqual([s['numbers'] for s in t], [48, 64, 251])
        total = list(map(float, t[0]['total']))
        self.assertEqual(total, stats['checks'][0]['values'])
        self.assertEqual(round(total[4] / total[0] * 100, 2), float(t[1]['total'][0]))
        self.assertEqual(round(total[0] / 10000, 2), 137.77)

    @unittest.skipUnless(EVIDENCE, 'set R791_EVIDENCE to replay local source digests')
    def test_local_files_and_article_comparisons(self):
        files = {}
        for rec in self.rows.values():
            for source in rec['sources']:
                for entry in [source, *source.get('figures', [])]:
                    path = local(entry)
                    if path not in files:
                        with path.open('rb') as f:
                            files[path] = hashlib.file_digest(f, 'sha256').hexdigest()
                    self.assertEqual(files[path], entry['sha256'], path)
        self.assertEqual(len(files), 30)
        for code, count in [('V041', 3032), ('V042', 3032), ('V046', 4779), ('V047', 4779),
                            ('V048', 1289), ('V049', 766)]:
            meta = self.rows[code]['comparison']
            self.assertEqual(count, meta['chars'])
            for source in self.rows[code]['sources'][:2]:
                text = clean(re.sub(r'<(style|script).*?</\1>', '', markup(source), flags=re.S))
                start = text.index(meta['start'])
                text = text[start:text.index(meta['end'], start) + len(meta['end'])]
                self.assertEqual((len(text), digest(text)), (count, meta['body_sha256']))
        water, air = (self.rows[k]['sources'] for k in ('V048', 'V049'))
        self.assertIn('javascript:dowload()', markup(water[1]))
        self.assertIn('content_common.js', markup(water[1]))
        self.assertIn('download_fix.js', markup(water[2]))
        for code in ('getComputedStyle(dom)', 'html2canvas(target', 'new jsPDF('):
            self.assertIn(code, markup(water[3]))
        self.assertIn(air[-1]['url'].rsplit('/', 1)[1], markup(air[-2]))
        self.assertEqual(local(air[-1]).read_bytes()[:3], b'\xff\xd8\xff')
        news = clean(markup(air[-2]))
        for token in ('全国339个', '28.0微克/立方米', '37.3微克/立方米', '平均重度及以上污染天数比例为0.9%，同比持平',
                      '3641个国家地表水考核断面', '断面比例为91.4%', '209个重点湖（库）', '湖库个数占比78.5%'):
            self.assertIn(token, news)
        for token in ('208个重点湖（库）', '202个监测营养状态', '204个监测营养状态'):
            self.assertIn(token, clean(markup(water[0])))
            self.assertNotIn(token, news)
        regional = '平均重度及以上污染天数比例为1.0%，同比下降0.7个百分点'
        self.assertIn(regional, clean(markup(air[0])))
        self.assertNotIn(regional, news)
        sky = markup(self.rows['V037']['sources'][0])
        self.assertIn('从天璇指向天枢', clean(sky))
        self.assertGreaterEqual(sky.count('src="/virtual_attach_file.vsb'), 5)
        nasa = self.rows['V052']['sources']
        for src, directory in zip(nasa[:2], ['sites/landsat/files', 'wp-content/uploads']):
            self.assertIn(f'landsat.gsfc.nasa.gov/{directory}/2013/05/Make-Your-Own-Landsat-Image-Tutorial.pdf',
                          markup(src))
        self.assertIn(nasa[2]['url'].split('id_/')[1].split('#')[0], markup(nasa[0]))
        self.assertEqual(nasa[2]['sha256'], nasa[3]['sha256'])
        events = self.rows['V074']
        for role, src in zip(('web', 'wire', 'html'), events['sources'][:3], strict=True):
            self.compare_1978(clean(markup(src)), role)
        stats = self.rows['V076']
        for idx in (0, 2, 3):
            grid = tables(markup(stats['sources'][idx]))
            for table, ref in zip(grid, stats['comparison']['tables'], strict=True):
                self.assertEqual(len(table), ref['rows'])
                self.assertTrue(all(len(r) == ref['columns'] for r in table))
                self.assertEqual(sum(x != 'NA' for r in table for x in r), ref['numbers'])
                self.assertEqual(table[0], ref['total'])
                self.assertEqual(digest('\n'.join('\t'.join(r) for r in table)), ref['sha256'])

    def compare_1978(self, text, role):
        for item in self.rows['V074']['comparison']['matches']:
            offset = item['offset'][role]
            excerpt = text[offset:offset + item['characters']]
            self.assertEqual(len(excerpt), item['characters'])
            if role in ('web', 'wire'):
                self.assertEqual(digest(excerpt), item['web_sha256'])
                excerpt = excerpt.replace('－', '—')
            self.assertEqual(digest(excerpt), item['paper_sha256'])
            self.assertEqual([i for i, c in enumerate(excerpt) if c == '—'],
                             [d['offset'] for d in item['differences']])

    @unittest.skipUnless(EVIDENCE, 'set R791_EVIDENCE to replay local PDF passages')
    def test_pdf_text_where_available(self):
        try:
            import pypdfium2 as pdf
        except ImportError:
            self.skipTest('install pypdfium2 for PDF text comparison')
        def page(code, index):
            src = self.rows[code]['sources'][index]
            with pdf.PdfDocument(local(src)) as doc:
                return ''.join(doc[src['pdf'] - 1].get_textpage().get_text_bounded().split())
        self.compare_1978(page('V074', -1), 'paper')
        self.assertIn('band4isdisplayedinred', page('V052', -2))
        self.assertIn('band4isdisplayedingreen', page('V052', -1))
        news = page('V076', -1)
        for value in ('137.77万亿元', '增长2.1%', '74310.5亿元', '下降3.3%'):
            self.assertIn(value, news)
        self.assertNotIn('5.39%', news)


if __name__ == '__main__':
    unittest.main()
