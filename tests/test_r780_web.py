"""Three geography web readings. Set R780_EVIDENCE to the directory containing wmo/."""
from hashlib import sha256
from html import unescape
import json
import os
from pathlib import Path
import re
import unittest
from urllib.parse import urljoin

ROOT = Path(__file__).resolve().parents[1]
LOCAL = os.environ.get('R780_EVIDENCE')
WAYBACK = 'https://web.archive.org/web/'
CLOUD = 'https://cloudatlas.wmo.int/en/explanatory-remarks-and-special-clouds-cumulus.html'
GPS = 'https://www.gps.gov/other-global-navigation-satellite-systems-gnss'
FAO = 'https://www.fao.org/locusts/faqs/en/#c729281'
GPS_OLD = 'https://archive.gps.gov/systems/gnss/'
RULES = 'https://cloudatlas.wmo.int/docs/Excerpt_from_%20wmo_49_ix-xii.pdf'
PRIMARY = {'V036': ('20241227123827', CLOUD), 'V050': ('20250930205545', GPS),
           'V057': ('20250913142957', FAO)}


def read(path):
    return json.loads((ROOT / path).read_bytes())


def archive(stamp, url):
    return f'{WAYBACK}{stamp}id_/{url}'


def digest(text):
    return sha256(text.encode()).hexdigest()


def plain(text):
    return ' '.join(unescape(re.sub(r'<[^>]+>', ' ', text)).split())


class WebReadings(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.data = read('handoff/R780/web.json')
        cls.rows = {x['id']: x for x in cls.data}
        cls.history = {x['id']: x for x in read('handoff/R760/world.json')['checks']}

    def test_originals_and_pairs(self):
        self.assertEqual([x['id'] for x in self.data], list(PRIMARY))
        gaps = {x['id']: x for x in read('handoff/R779/remaining.json')}
        bank = read('content/subjects/geography.json')
        topics = {t['id']: t for t in bank['topics']}
        questions = {q['id']: q for q in bank['questions']}
        standards = read('content/standards/geography.json')['moe-senior-geography-2025']
        for code, r in self.rows.items():
            with self.subTest(code=code):
                old, prior = gaps[code], self.history[code]
                for key in ('reference', 'edition', 'volume', 'topic', 'subject', 'kind', 'status'):
                    self.assertEqual(r[key], old[key])
                self.assertEqual((r['subject'], r['kind'], r['status']), ('地理', 'web', '网页未见分页'))
                self.assertIsNone(r['printed'])
                self.assertIsNone(r['pdf'])
                self.assertIs(r['counts_as_original_page'], False)
                for key in ('title', 'tip', 'scope', 'reason', 'comparison'):
                    self.assertRegex(r[key], '[一-龥]')
                self.assertIn('印刷页码', r['reason'])
                self.assertEqual(r['primary'], archive(*PRIMARY[code]))
                primary, = [s for s in r['snapshots'] if s['url'] == r['primary']]
                evidence, = old['sources']
                self.assertEqual(r['locator'], evidence['locator'])
                self.assertIn((evidence['url'].split('#')[0], evidence['sha256']),
                              [(s['url'].split('#')[0], s['sha256']) for s in r['snapshots']])
                part = prior['original']['excerpt']
                self.assertEqual((primary['excerpt_sha256'], primary['characters']),
                                 (part['sha256'], part['characters']))
                topic = topics[r['topic']]
                book, = [e for e in topic['editions'] if e.get('diagnostic_questions')
                         and e['reference'] == r['reference']]
                self.assertEqual((book['name'], book['volume']), (r['edition'], r['volume']))
                self.assertEqual((topic['grade'], book['grade'], r['grade']), (12, 12, 12))
                self.assertEqual(r['questions'], prior['original']['questions'])
                self.assertEqual(r['questions'], book['diagnostic_questions'])
                self.assertEqual([questions[q]['topic'] for q in r['questions']], [r['topic']] * 2)
                self.assertEqual((r['standard'], r['section']), ('moe-senior-geography-2025', prior['section']))
                clause, = [c for c in standards if c['section'] == r['section']]
                self.assertLessEqual(set(r['questions']), set(clause['questions']))

    def test_cloud_history_and_separate_rules(self):
        r = self.rows['V036']
        old, revised, fixed, current = r['snapshots']
        early = CLOUD.replace('/en/', '/')
        self.assertEqual(r['early_url']['url'], early)
        self.assertEqual([x['url'] for x in r['snapshots']], [
            archive('20170510015921', early), archive('20210126003210', CLOUD), r['primary'], CLOUD])
        self.assertEqual([x['characters'] for x in r['snapshots']], [2746, 2749, 2749, 2749])
        self.assertNotEqual(old['excerpt_sha256'], current['excerpt_sha256'])
        self.assertEqual(revised['excerpt_sha256'], current['excerpt_sha256'])
        self.assertNotEqual(revised['sha256'], current['sha256'])
        self.assertEqual(fixed['sha256'], current['sha256'])
        attachment = r['attachment']
        self.assertEqual((attachment['url'], attachment['printed'], attachment['pdf']), (RULES, 'x', 2))
        self.assertEqual(attachment['archived']['url'], archive('20170509080450', RULES))
        self.assertEqual(attachment['sha256'], attachment['archived']['sha256'])
        self.assertEqual(attachment['sha256'], 'fd2df143fef192ded3995a5cbad1926d1be180c0b1f577b2190ca85e0647bbed')
        self.assertIn('未含 2.3.9.8', attachment['locator'])

    def test_gps_history(self):
        r = self.rows['V050']
        self.assertEqual([x['url'] for x in r['snapshots']], [
            GPS, r['primary'], archive('20251212040254', GPS), GPS_OLD,
            archive('20180211023305', GPS_OLD.replace('archive.', 'www.'))])
        self.assertEqual([x['different_paragraphs'] for x in r['snapshots']], [[], [], [], [6, 9], [5, 6, 8, 9]])
        self.assertEqual([x['characters'] for x in r['snapshots']], [1924, 1924, 1924, 2019, 2029])
        for key in ('html_fragment_sha256', 'excerpt_sha256'):
            self.assertEqual(len({x[key] for x in r['snapshots'][:3]}), 1)
        self.assertEqual(len({x['sha256'] for x in r['snapshots']}), 5)
        self.assertEqual(r['snapshots'][3]['sha256'], self.history['V050']['comparisons'][0]['sha256'])
        self.assertEqual([x['url'] for x in r['logos']], [GPS_OLD + f'logo-{s}.png' for s in ('BDS', 'galileo')])

    def test_fao_anchor_changed(self):
        r = self.rows['V057']
        early, middle, fixed = r['snapshots']
        self.assertEqual([x['url'] for x in r['snapshots']], [
            archive('20200223165905', 'http://www.fao.org:80/locusts/faqs/en/#c729283'),
            archive('20210217143419', FAO.replace('https:', 'http:')), r['primary']])
        self.assertEqual([x['anchor'] for x in r['snapshots']], ['c729283', 'c729281', 'c729281'])
        self.assertEqual([x['characters'] for x in r['snapshots']], [606, 584, 584])
        self.assertNotEqual(early['excerpt_sha256'], fixed['excerpt_sha256'])
        self.assertEqual(middle['excerpt_sha256'], fixed['excerpt_sha256'])
        self.assertNotEqual(middle['sha256'], fixed['sha256'])
        self.assertIn('受影响的国家', r['reason'])

    def local(self, item):
        file = item['file']
        self.assertEqual(Path(file).name, file)
        data = (Path(LOCAL) / 'wmo' / file).read_bytes()
        self.assertEqual((len(data), sha256(data).hexdigest()), (item['bytes'], item['sha256']), file)
        return data

    @unittest.skipUnless(LOCAL, 'Set R780_EVIDENCE to replay local archived web readings.')
    def test_local_web_texts(self):
        for code, row in self.rows.items():
            prior = self.history[code]
            for i, record in enumerate(row['snapshots']):
                with self.subTest(code=code, file=record['file']):
                    text = self.local(record).decode().replace('\r\n', '\n').replace('\r', '\n')
                    part = (prior['comparisons'][0] if code == 'V050' and i >= 3 else prior['original'])['excerpt']
                    start = part['start']
                    if code == 'V057' and i == 0:
                        start = start.replace('do?', 'do then?')
                    a = text.index(start)
                    b = text.index(part['end'], a)
                    self.assertEqual([text.count('\n', 0, a) + 1, text.count('\n', 0, b - 1) + 1], record['lines'])
                    html = text[a:b]
                    excerpt = plain(html)
                    if code == 'V050':
                        self.assertEqual(digest(html), record['html_fragment_sha256'])
                        paragraphs = [plain(p) for p in re.findall(r'<p(?:\s[^>]*)?>(.*?)</p>', html, re.S)][:9]
                        self.assertEqual(len(paragraphs), 9)
                        if i == 0:
                            current = paragraphs
                        changed = [j for j, pair in enumerate(zip(current, paragraphs), 1) if pair[0] != pair[1]]
                        self.assertEqual(changed, record['different_paragraphs'])
                        if i < 3:
                            self.assertIn('id="block-gps-content"', text)
                            self.assertNotRegex(html, r'(?i)<img\b|\.pdf')
                        else:
                            for logo in row['logos']:
                                self.assertIn(f'src="{logo["file"]}"', html)
                            if i == 4:
                                self.assertIn('December 18, 2017', text)
                                self.assertIn('regional GNSS', paragraphs[4])
                        excerpt = ' '.join(paragraphs)
                    elif code == 'V057':
                        self.assertIn(f'id="{record["anchor"]}"', text[a-200:a])
                        if not i:
                            self.assertIn('What countries', text.split('id="c729281"', 1)[1][:150])
                        link, = re.finditer(r'href="[^"]+\.pdf"', text, re.I)
                        self.assertGreater(link.start(), b)
                        self.assertEqual(text.count('\n', 0, link.start()) + 1, record['pdf_link_line'])
                        self.assertIn('<h1>', text[b:link.start()])
                    else:
                        self.assertIn('Section 2.3.9.8', text)
                        self.assertIn('stable layer', excerpt)
                        self.assertIn('sea breeze', excerpt)
                        self.assertIn('As Cumulus forming' if not i else 'Has Cumulus forming', excerpt)
                        if not i:
                            url = re.search(r'href="([^"]+\.pdf)"', text.splitlines()[336])[1]
                            self.assertEqual(urljoin(row['early_url']['url'], url.replace(' ', '%20')), RULES)
                    self.assertEqual((len(excerpt), digest(excerpt)), (record['characters'], record['excerpt_sha256']))

    @unittest.skipUnless(LOCAL, 'Set R780_EVIDENCE to verify the technical rules and system emblems.')
    def test_local_attachments(self):
        cloud = self.rows['V036']
        self.assertIn('url=' + CLOUD, self.local(cloud['early_url']).decode().splitlines()[4])
        rules = self.local(cloud['attachment'])
        self.assertTrue(rules.startswith(b'%PDF-'))
        self.assertEqual(rules, self.local(cloud['attachment']['archived']))
        for image in self.rows['V050']['logos']:
            self.assertTrue(self.local(image).startswith(b'\x89PNG\r\n\x1a\n'))


if __name__ == '__main__':
    unittest.main()
