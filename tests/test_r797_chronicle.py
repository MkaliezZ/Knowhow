"""Verify the serial, wire and excerpts without assigning folios to web records."""
from hashlib import sha256
from html import unescape
import json
import os
from pathlib import Path
import re
import unittest

ROOT = Path(__file__).resolve().parents[1]
H = ROOT / 'handoff'
DOC = json.loads((H / 'R797/chronicle.json').read_bytes())
ISSUES = DOC['paper']['issues']
EX = DOC['excerpt']
WIRE = DOC['wire']
CACHE = os.environ.get('R797_EVIDENCE')


def clean(s):
    return ''.join(unescape(re.sub('<[^>]*>', '', s)).split())


def digest(s):
    return sha256(s.encode()).hexdigest()


class Chronicle(unittest.TestCase):
    def test_edition_and_practice(self):
        old = json.loads((H / 'R778/events.json').read_bytes())
        book = json.loads((H / 'R792/chronicle.json').read_bytes())
        politics = json.loads((ROOT / 'content/subjects/politics.json').read_bytes())
        topics = {t['id']: t for t in politics['topics']}
        bank = {q['id']: q for q in politics['questions']}
        self.assertEqual(DOC['author'], book['book']['editor'])
        self.assertEqual(DOC['title'], book['book']['title'])
        self.assertEqual(WIRE['sha256'], book['wire']['sha256'])
        self.assertEqual((EX['url'], EX['sha256']), (old[1]['reference'], old[1]['sha256']))
        for n, (r, o) in enumerate(zip(DOC['records'], old, strict=True)):
            t = topics[r['topic']]
            self.assertEqual((r['id'], r['reference'], r['topic']), (o['id'], o['reference'], o['topic']))
            self.assertIsNone(r['printed'])
            self.assertIsNone(r['pdf'])
            self.assertIs(r['counts_as_original_page'], False)
            self.assertEqual(t['grade'], r['grade'])
            self.assertEqual(len(r['questions']), 2 * n)
            self.assertEqual(r['overseas']['questions'], o['questions'])
            self.assertEqual(r['overseas']['printed'], (11, 4)[n])
            for source in (r, r['overseas']):
                entry = t['editions'][source['index']]
                self.assertEqual(source['reference'], entry['reference'])
                self.assertEqual(source['questions'], entry.get('diagnostic_questions', []))
                self.assertEqual([(bank[q]['topic'], bool(bank[q].get('transfer'))) for q in source['questions']],
                                 [(r['topic'], False), (r['topic'], True)] if source['questions'] else [])
            check = r['comparison']
            self.assertEqual((check['date'], check['printed'], check['pdf']),
                             (o['paper']['date'], o['paper']['printed'], 1))
            page, = [s for s in ISSUES[n]['folios'] if s['printed'] == check['printed']]
            self.assertEqual(page['sha256'], o['paper']['sha256'])
            entries = {e['wire_line']: e for e in check['entries']}
            self.assertEqual(list(entries), ([338, 415], [557, 559, 560])[n])
            for item in o['matches']:
                entry = entries[item['wire_line']]
                self.assertEqual((entry['wire_sha256'], entry['paper_sha256']),
                                 (item['sha256'], item['paper_sha256']))

    def test_serial_positions(self):
        self.assertEqual((DOC['paper']['edition'], WIRE['published']), ('国内版', '2021-06-28'))
        cursor, paper, wide, short = WIRE['body']['offset'], 0, 0, 0
        for i, (issue, nums) in enumerate(zip(ISSUES, [[1, 5, 6, 7], [6, 7, 8], [6, 7, 8, 9]], strict=True)):
            day = 28 + i
            self.assertEqual((issue['date'], issue['part']), (f'2021-06-{day}', i + 1))
            self.assertEqual([s['printed'] for s in issue['folios']], nums)
            html_pos = 262
            for s in issue['folios']:
                n = s['printed']
                self.assertEqual(s['pdf'], 1)
                self.assertEqual(s['url'], 'https://paper.people.com.cn/rmrb/images/'
                                 f'2021-06/{day}/{n:02}/rmrb202106{day}{n:02}.pdf#page=1')
                self.assertEqual((s['wire']['offset'], s['html_offset']), (cursor, html_pos))
                self.assertEqual(s['wire']['characters'] - s['body']['characters'], 2 if (day, n) == (29, 8) else 0)
                cursor += s['wire']['characters']
                html_pos += s['body']['characters']
                paper += s['body']['characters']
                wide += s['wide_hyphens']
                short += s['ascii_hyphens']
        self.assertEqual((cursor - WIRE['body']['offset'], paper, wide, short), (101505, 101503, 289, 4))
        self.assertEqual([(s['date'], s['printed']) for s in EX['parts']],
                         [('2021-06-29', n) for n in (6, 7, 8)] + [('2021-06-30', 6)])
        for key, total in [('web', 28312), ('wire', 28307), ('paper', 28305)]:
            self.assertEqual(sum(s[key]['characters'] for s in EX['parts']), total)

    def test_originals(self):
        if not CACHE:
            return
        import pypdfium2 as pdf

        def source(record):
            path = Path(CACHE) / record['file']
            data = path.read_bytes()
            self.assertEqual(sha256(data).hexdigest(), record['sha256'], path.name)
            return data

        def span(text, record):
            i = record['offset']
            block = text[i:i + record['characters']]
            self.assertEqual(digest(block), record['sha256'])
            return block

        raw = source(WIRE).decode()
        wire = clean(raw)
        full = span(wire, WIRE['body'])
        self.assertIn(WIRE['dateline'], wire[:WIRE['body']['offset']])
        self.assertIn(DOC['author'], wire[:WIRE['body']['offset']])
        pages, sequence = {}, []
        for issue in ISSUES:
            mirror = clean(source(issue['html']).decode())
            for s in issue['folios']:
                with pdf.PdfDocument(source(s)) as doc:
                    self.assertEqual(len(doc), 1)
                    p = doc[0]
                    text = ''.join(p.get_textpage().get_text_bounded().split())
                pages[issue['date'], s['printed']] = text
                if s is issue['folios'][0]:
                    self.assertIn(DOC['author'], text)
                if s is issue['folios'][-1]:
                    self.assertIn(WIRE['dateline'], text)
                part = span(text, s['body'])
                start = s['html_offset']
                self.assertEqual(part, mirror[start:start + len(part)])
                original = span(wire, s['wire'])
                self.assertEqual((original.count('－'), original.count('-')), (s['wide_hyphens'], s['ascii_hyphens']))
                sequence.append(part)
        serial = ''.join(sequence)
        self.assertEqual(digest(serial), DOC['paper']['sha256'])
        delta, = DOC['paper']['exceptions']
        i = delta['wire_offset'] - WIRE['body']['offset']
        self.assertEqual(full[i:i+2], '全国')
        self.assertEqual(delta['wire'], full[i:i+2])
        self.assertTrue(serial == (full[:i] + full[i+2:]).replace('－', '—').replace('-', '—'))
        ndrc = source(EX).decode()
        selected = span(clean(ndrc), EX['body'])
        self.assertEqual(selected, clean(ndrc.splitlines()[EX['line'] - 1]))
        base = span(wire, EX['wire'])
        stripped = selected
        for extra in reversed(EX['insertions']):
            i, value = extra['offset'], extra['text']
            self.assertEqual(stripped[i:i + len(value)], value)
            stripped = stripped[:i] + stripped[i + len(value):]
        self.assertTrue(stripped == base)
        for r in EX['parts']:
            span(selected, r['web'])
            span(base, r['wire'])
            span(pages[r['date'], r['printed']], r['paper'])
        for row in DOC['records']:
            check = row['comparison']
            newspaper = pages[check['date'], check['printed']]
            for item in check['entries']:
                wire_item = clean(raw.splitlines()[item['wire_line'] - 1])
                self.assertEqual(digest(wire_item), item['wire_sha256'])
                length, j = item['characters'], item['paper_offset']
                self.assertEqual(digest(newspaper[j:j+length]), item['paper_sha256'])
                self.assertEqual(wire_item.replace('－', '—'), newspaper[j:j+length])
                if row['id'] == 'V074':
                    k = item['ndrc_offset']
                    self.assertEqual(selected[k:k+length], wire_item)


if __name__ == '__main__':
    unittest.main()
