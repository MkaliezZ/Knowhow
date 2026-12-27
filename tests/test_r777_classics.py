"""Check exact reading positions in the eight Wikisource entries.

R777_EVIDENCE=target/R777 also replays the local HTML without a network call.
"""
from hashlib import sha256
from html import unescape
import json
import os
from pathlib import Path
import re
import unittest
from urllib.parse import unquote, urlsplit

from r761_placements import before_r788


ROOT = Path(__file__).resolve().parents[1]
LOCAL = os.environ.get('R777_EVIDENCE')
# Canonical page, in-page ID (if any), article revision, identifying wording.
EXPECTED = {
    'V062': ('論語/爲政第二', '二之三', 12969979, ('道之以政', '道之以德')),
    'V063': ('道德經_(王弼本)', '十一章', 14096719, ('三十輻共一轂', '有器之用', '有室之用')),
    'V070': ('史記_(維基文庫點校本)/卷047', '孔丘', 14097071, ('孔子生魯', '字仲尼')),
    'V071': ('史記_(維基文庫點校本)/卷063', '韓非', 13509255, ('韓非者', '喜刑名法術之學')),
    'V072': ('史記_(維基文庫點校本)/卷063', '老子', 13509255, ('老子者', '周守藏室之史也')),
    'V086': ('四書章句集註_(維基文庫點校本)/大學章句', '', 14099991,
             ('右傳之五章', '所謂致知在格物者', '在即物而窮其理也')),
    'V089': ('傳習錄/卷上', '5', 2603592, ('知行合一', '知而不行')),
    'V106': ('韓非子/有度', '', 2327676, ('法不阿貴', '繩不撓曲')),
}


def read(path):
    return json.loads((ROOT / path).read_bytes())


ROWS = read('handoff/R777/classics.json')


class Classics(unittest.TestCase):
    def test_current_links_and_previous_registration(self):
        gaps = {r['id']: r for r in read('handoff/R775/remaining.json')
                if urlsplit(r['reference']).hostname == 'zh.wikisource.org'}
        self.assertEqual(set(gaps), set(EXPECTED))
        self.assertEqual([r['id'] for r in ROWS], list(EXPECTED))
        topics = {t['id']: t for t in read('content/subjects/politics.json')['topics']}
        evidence = {}
        for row in ROWS:
            code = row['id']
            with self.subTest(code=code):
                old = gaps[code]
                self.assertEqual((row['topic'], row['previous']), (old['topic'], old['reference']))
                self.assertEqual(row['previous_status'], 404 if code == 'V086' else 200)
                topic = topics[row['topic']]
                edition, = [e for e in before_r788(topic)
                            if (e['name'], e['volume']) == (old['edition'], old['volume'])]
                self.assertEqual(topic['subject'], '思想政治')
                self.assertFalse(edition.get('diagnostic_questions'))
                self.assertEqual((row['printed'], row['pdf']), (None, None))
                self.assertEqual(edition[row['field']], row['url'])
                page, anchor, revision, terms = EXPECTED[code]
                url = urlsplit(row['url'])
                self.assertEqual((url.scheme, url.netloc, unquote(url.path), url.query, unquote(url.fragment)),
                                 ('https', 'zh.wikisource.org', '/wiki/' + page, '', anchor))
                self.assertEqual(row['field'], 'reader' if anchor else 'reference')
                self.assertEqual(row['revision'], revision)
                if code == 'V086':
                    self.assertEqual(unquote(urlsplit(row['previous']).path), '/wiki/四書章句集註/大學章句')
                    self.assertIn('所謂致知在格物者', row['locator'])
                else:
                    self.assertEqual(edition['reference'], row['previous'])
                self.assertEqual(row['previous'] == row['url'], code == 'V106')
                if not anchor:
                    self.assertNotIn('reader', edition)
                self.assertRegex(row['file'], r'^V\d{3}(?:direct|c)\.html$')
                self.assertRegex(row['sha256'], r'^[0-9a-f]{64}$')
                info = (row['sha256'], row['file'])
                self.assertEqual(evidence.setdefault(page, info), info)
        self.assertEqual(len(set(evidence.values())), 7)

    @unittest.skipUnless(LOCAL, 'Set R777_EVIDENCE to the R777 evidence folder')
    def test_canonical_revisions_and_passages(self):
        folder = Path(LOCAL) / 'earth'
        for row in ROWS:
            with self.subTest(code=row['id']):
                page, anchor, revision, terms = EXPECTED[row['id']]
                raw = (folder / row['file']).read_bytes()
                self.assertEqual(sha256(raw).hexdigest(), row['sha256'])
                html = raw.decode('utf-8')
                canonical, = re.findall(r'<link[^>]*rel="canonical"[^>]*href="([^"]+)"', html)
                self.assertEqual(unquote(canonical), 'https://zh.wikisource.org/wiki/' + page)
                self.assertIn(f'"wgRevisionId":{revision},', html)
                self.assertNotIn('class="noarticletext', html)
                body = html.split('id="mw-content-text"', 1)[1]
                if anchor:
                    marker = 'id="' + anchor + '"'
                    self.assertEqual(body.count(marker), 1)
                    body = body.split(marker, 1)[1]
                    body = re.split(r'<h[23]\b|<div id="二之四"', body, maxsplit=1)[0]
                text = ''.join(unescape(re.sub(r'<[^>]+>', '', body)).split())
                start = 0
                for phrase in terms:
                    self.assertIn(phrase, text[start:], row['locator'])
                    start = text.index(phrase, start) + len(phrase)

    @unittest.skipUnless(LOCAL, 'Set R777_EVIDENCE to the R777 evidence folder')
    def test_previous_responses(self):
        folder = Path(LOCAL) / 'earth'
        status = json.loads((folder / 'replay.json').read_bytes())
        for row in ROWS:
            lookup = 'V071' if row['id'] == 'V072' else row['id']
            fetched = status[lookup]
            self.assertEqual(fetched['url'], row['previous'])
            self.assertEqual(int(fetched['response'].split()[0]), row['previous_status'])
            data = (folder / (lookup + '.html')).read_bytes()
            self.assertEqual(sha256(data).hexdigest(), fetched['sha256'])
            if lookup == 'V086':
                self.assertIn(b'noarticletext', data)
                self.assertIn(b'"wgRevisionId":0,', data)
            else:
                self.assertIn(f'"wgRevisionId":{row["revision"]},'.encode(), data)


if __name__ == '__main__':
    unittest.main()
