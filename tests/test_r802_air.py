"""Check the forecast and later observations independently. No network access."""
import csv
import hashlib
import html
import json
import os
from pathlib import Path
import re
import unittest

ROOT = Path(__file__).resolve().parents[1]
DOC = ROOT / 'handoff/R802'
DATA = json.loads((DOC / 'air.json').read_text(encoding='utf-8'))
WEB, PAPER = DATA['registered'], DATA['paper']
DOI = '10.12153/j.issn.1674-991X.20200087'
EVIDENCE = os.environ.get('R802_EVIDENCE')


class AirReading(unittest.TestCase):
    def test_original_web_questions(self):
        with (ROOT / 'handoff/R800/recheck.csv').open(encoding='utf-8-sig', newline='') as file:
            web = {r['登记号']: r for r in csv.DictReader(file)}
        bank = json.loads((ROOT / 'content/subjects/geography.json').read_text(encoding='utf-8'))
        topics = {t['id']: t for t in bank['topics']}
        questions = {q['id']: q for q in bank['questions']}
        self.assertEqual([r['id'] for r in DATA['entries']], ['V046', 'V047'])
        self.assertEqual(WEB['date'], '2020-02-11')
        self.assertIsNone(WEB['printed'])
        self.assertIsNone(WEB['pdf'])
        for row, tag, index, keys in zip(DATA['entries'], ['问题四', '问题二'], [3, 2], [[1, 0], [2, 1]]):
            saved = web[row['id']]
            self.assertEqual(saved['知识点编号'], row['topic'])
            self.assertEqual(saved['原登记状态'], '网页未见分页')
            self.assertEqual(saved['原登记地址'], WEB['url'])
            self.assertEqual(saved['实读SHA-256'], WEB['sha256'])
            self.assertTrue(row['locator'].startswith(tag))
            self.assertEqual(row['index'], index)
            editions = topics[row['topic']]['editions']
            self.assertEqual(editions[0]['reference'], WEB['url'])
            self.assertFalse(editions[0].get('diagnostic_questions'))
            edition = editions[index]
            self.assertEqual(edition['reference'], WEB['url'])
            self.assertTrue(edition['chapter'].startswith(tag))
            self.assertEqual(edition['diagnostic_questions'], row['questions'])
            pair = [questions[q] for q in row['questions']]
            self.assertEqual([q['correct'] for q in pair], keys)
            self.assertEqual([q['transfer'] for q in pair], [False, True])
            self.assertTrue(all(q['topic'] == row['topic'] for q in pair))

    def test_distinct_measures(self):
        guide = (DOC / 'air.md').read_text(encoding='utf-8')
        self.assertIs(PAPER['counts_as_original_page'], False)
        self.assertEqual(PAPER['doi'], DOI)
        self.assertEqual(PAPER['date'], '2020-07-20')
        self.assertEqual((PAPER['first'], PAPER['last'], PAPER['pages']), (517, 530, 14))
        self.assertEqual(PAPER['document']['url'], 'https://www.hjgcjsxb.org.cn/cn/article/pdf/preview/' + DOI + '.pdf')
        self.assertEqual(PAPER['document']['sha256'], '6a5472ec5f481cce931cc4483e48745ea237a3224db36ed553d30d457378cf2e')
        self.assertEqual([(p['printed'], p['pdf']) for p in PAPER['locations']],
                         [(519, 3), (520, 4), (521, 5), (528, 12)])
        for p in PAPER['locations']:
            self.assertIn(PAPER['document']['url'] + '#page=' + str(p['pdf']) + ')', guide)
        t = DATA['traffic']
        self.assertEqual((t['baseline'], t['truck_flow_decline_pct'], t['passenger_vehicle_flow_decline_pct'],
                          t['transport_emissions_min_decline_pct_estimate']), ('平时', 77, 39, 40))
        self.assertEqual(t['no2'], dict(region='2+26城市', period='春节到正月十五', baseline='同比',
                                       approx_concentration_decline_pct=30))
        c = DATA['comparison']
        self.assertEqual(c['dates'], ['2020-02-11', '2020-02-12', '2020-02-13'])
        self.assertEqual(c['pm25'], dict(printed=520, row='北京', unit='μg/m³', daily=[182, 207, 197]))
        self.assertEqual(c['aqi'], dict(printed=528, city='北京', unit=None, values=[180, 263, 270]))
        for values, day, change in [(c['pm25']['daily'], 12, -10), (c['aqi']['values'], 13, 7)]:
            self.assertEqual(c['dates'][values.index(max(values))], f'2020-02-{day}')
            self.assertEqual(values[2] - values[1], change)
            self.assertIn(' | '.join(map(str, values)), guide)

    @unittest.skipUnless(EVIDENCE, 'set R802_EVIDENCE for the original web pages and PDF')
    def test_evidence(self):
        def checked(source):
            data = (Path(EVIDENCE) / source['file']).read_bytes()
            self.assertEqual(len(data), source['bytes'])
            self.assertEqual(hashlib.sha256(data).hexdigest(), source['sha256'])
            return data
        body = html.unescape(re.sub('<[^>]+>', '', checked(WEB).decode('utf-8')))
        self.assertIn(WEB['title'], body)
        self.assertIn(WEB['date'], body)
        body = re.sub(r'\s+', '', body)
        for phrase in ['徐洪磊', '较平时分别下降了77%和39%', '至少下降4成', 'NO2浓度同比下降30%左右']:
            self.assertIn(phrase, body.split('问题二：')[1].split('问题三：')[0])
        for phrase in ['桂海林', '2月11-13日', '13日白天', '预计京津冀中部地区']:
            self.assertIn(phrase, body.split('问题四：')[1].split('问题五：')[0])
        meta = checked(PAPER['metadata']).decode('utf-8')
        for field, key in [('title','title'), ('journal_title','journal'), ('date','date'), ('doi','doi'),
                           ('volume','volume'), ('issue','issue'), ('firstpage','first'), ('lastpage','last')]:
            self.assertIn(f'name="citation_{field}" content="{PAPER[key]}"', meta)
        self.assertIn(f'name="citation_pdf_url" content="{PAPER["document"]["url"]}"', meta)
        pdf = checked(PAPER['document'])
        self.assertTrue(pdf.startswith(b'%PDF-') and pdf.rstrip().endswith(b'%%EOF'))
        self.assertEqual(len(re.findall(rb'/Type\s*/Page\b', pdf)), PAPER['pages'])


if __name__ == '__main__':
    unittest.main()
