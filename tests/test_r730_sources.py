"""Reconcile the R730 source register with frozen placements and the live Grade 9 graph."""
from collections import Counter, defaultdict
import csv
from hashlib import sha256
import io
import json
import re
import unittest
from urllib.parse import urlsplit
from zipfile import ZipFile

from export_grade_practice import curriculum_entries, standard_rows
from grade_nine_routes import CONTENT, read
from page_reference import has_page, page_numbers


HERE = CONTENT.parent / 'handoff/R730'
# Reviewed URL -> file hash, kind, image, ordinal or PDF-to-print map. No network or cache needed.
REGISTER = 'c737121a421bf8eaf35a1ae9d9e7123fd9b06f75c432849bd84792bd2b8bf653'
SUPPLEMENTS = {'J0148', 'J0178'}
EXTENSIONS = {'J0174': 127, 'J0178': 69}


def rows(z, name):
    with io.TextIOWrapper(z.open('teacher/' + name + '.csv'), encoding='utf-8-sig', newline='') as f:
        table = csv.reader(f)
        next(table)
        yield from table


def handoff(revision):
    directory = HERE.parent / revision
    path = directory / f'Knowhow-{revision}-handoff.zip'
    state = read(directory / 'state.json')
    expected = state['archives'][path.name] if revision == 'R726' else state['sha256']
    if sha256(path.read_bytes()).hexdigest() != expected:
        raise AssertionError(path)
    return ZipFile(path)


class UnitSources(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.files = read(HERE / 'sources.json')
        cls.edits = read(HERE / 'changes.json')
        with handoff('R726') as z:
            cls.all_units = {r[0]: r for r in rows(z, '选练对照') if r[14] == '同单元参照' and int(r[13]) <= 9}
            cls.original = {k: r for k, r in cls.all_units.items() if r[2] == '9'}
            cls.picks = {r[0]: r for r in rows(z, '题目出处') if r[0] in cls.original}
        cls.pages = {}
        with handoff('R729') as z:
            for name in ('english-9.html', 'math-9.html'):
                data = z.read(name).split(b'<script id="data" type="application/json">')[1].split(b'</script>')[0]
                for page in json.loads(data)['rows']:
                    for code, mode, *where in page.get('alternatives', []):
                        if code in cls.original:
                            if code in cls.pages:
                                raise AssertionError(('Duplicate page', code))
                            cls.pages[code] = (page, mode, where)
        needed = {r[11] for r in cls.original.values()}
        cls.topics, cls.bank = {}, {}
        for path in [CONTENT / 'curriculum.json', *(CONTENT / 'subjects').glob('*.json')]:
            data = read(path)
            cls.topics.update((t['id'], t) for t in data['topics'] if t['id'] in needed)
            cls.bank.update((q['id'], q) for q in data['questions'] if q['topic'] in needed)
            del data
        registered = standard_rows(cls.bank, {k: [t['subject']] for k, t in cls.topics.items()})
        cls.direct = {q: {s for _, s in registered[q]} for q in cls.bank}
        cls.outcomes = curriculum_entries()

    def test_reviewed_files_and_page_numbering(self):
        self.assertEqual(Counter(s['kind'] for s in self.files.values()),
                         {'国家平台书影': 111, '九下公开书影': 25, '人教数学九上 PDF': 1, '九下公开转录': 1,
                          '人教社配套目录': 1, '数学九下目录': 1, '课标下载页': 1, '数学课标': 1, '英语课标': 1})
        paths = defaultdict(set)
        for url, s in self.files.items():
            parts = urlsplit(url)
            self.assertEqual((parts.scheme, parts.fragment), ('https', ''))
            self.assertRegex(s['sha256'], '^[0-9a-f]{64}$')
            paths[s['sha256']].add(parts.path)
            if 'image' in s:
                self.assertRegex(parts.netloc, r'^r[1-3]-ndr\.ykt\.cbern\.com\.cn$')
                self.assertTrue(parts.path.endswith(f"/transcode/image/{s['image']}.jpg"))
                if 'printed' in s:
                    # Offsets apply only to these two verified assets.
                    shift = {'ab188631': 7, '7055a895': 9}[parts.path.split('/assets/')[1][:8]]
                    self.assertEqual(s['image'], s['printed'] + shift, url)
            if s['kind'] == '人教数学九上 PDF':
                self.assertEqual(s['pages'], {'139': 132, '141': 134, '147': 140})
            if s['kind'] == '人教社配套目录':
                self.assertEqual(s['url'], url.removesuffix('index.html'))
            if s['kind'] in {'九下公开转录', '人教社配套目录', '课标下载页', '数学九下目录'}:
                self.assertFalse({'printed', 'ordinal', 'pages'} & s.keys())
        self.assertEqual(len(paths), 138)  # Five platform mirrors share their asset path and image.
        self.assertTrue(all(len(v) == 1 for v in paths.values()))
        self.assertEqual(sha256(json.dumps(self.files, sort_keys=True).encode()).hexdigest(), REGISTER)

    def test_original_unit_and_actual_question_binding(self):
        self.assertEqual(Counter(r[1] for r in self.original.values()), {'数学': 126, '英语': 68})
        self.assertEqual(set(self.original), self.picks.keys())
        self.assertEqual(set(self.original), self.pages.keys())
        self.assertEqual(len(self.topics), 192)
        self.assertEqual(len({v[0]['id'] for v in self.pages.values()}), 194)
        for subject, stem in [('英语', 'english'), ('数学', 'math')]:
            self.assertEqual(read(HERE / (stem + '.json')).keys(), {k for k, r in self.original.items() if r[1] == subject})
        for code, r in self.original.items():
            with self.subTest(group=code):
                s = self.picks[code]
                p, mode, where = self.pages[code]
                t = self.topics[r[11]]
                self.assertEqual((t['subject'], t['title'], t['grade']), (r[1], r[12], int(r[13])))
                self.assertEqual((mode, where), (r[14], r[5:7] + r[8:10]))
                self.assertEqual((p['mode'], p['topic'], p['unit']), ('page', t['id'], r[5]))
                self.assertEqual([p[k] for k in ('edition', 'volume', 'unit', 'chapter', 'location', 'reference')],
                                 r[3:5] + s[1:5])
                self.assertEqual([s[1], s[2], s[4]], [r[15], r[16], r[18]])
                self.assertEqual(s[1], r[5])
                self.assertNotEqual(r[9], s[4])
                self.assertEqual([p['basic'], p['transfer']], [ids.split('、') for ids in s[5:7]])
                ids = p['basic'] + p['transfer']
                self.assertEqual([(self.bank[q]['topic'], self.bank[q]['transfer']) for q in ids],
                                 [(r[11], False), (r[11], True)])
                before = [b for b in t['editions'] if [b.get(f, '') for f in
                          ('name', 'volume', 'unit', 'chapter', 'location', 'reference', 'reader')] == r[3:7] + r[8:11]]
                self.assertEqual(len(before), 1)
                self.assertEqual(before[0]['grade'], 9)
                self.assertFalse(before[0].get('diagnostic_questions'))
                after = dict(p, **self.edits.get(code, {}).get('after', {}))
                booked = [b for b in t['editions'] if b.get('grade') == 9 and b.get('diagnostic_questions') == ids
                          and b['name'] == p['edition'] and all(b.get(k) == after[k] for k in
                          ('volume', 'unit', 'chapter', 'location', 'reference'))]
                self.assertEqual(len(booked), 1)
                self.assertTrue(has_page(booked[0]))

    def test_source_roles_and_selected_pages(self):
        roles = Counter()
        used = set()
        self.assertEqual(len({r[9] for r in self.original.values()}), 19)
        self.assertEqual(len({s[4] for s in self.picks.values()}), 128)
        for code, r in self.original.items():
            with self.subTest(group=code):
                old, _, anchor = r[9].partition('#')
                url, _, fragment = self.picks[code][4].partition('#')
                used.update((old, url))
                origin, page = self.files[old], self.files[url]
                roles[origin['kind'], page['kind']] += 1
                p = self.pages[code][0]
                if code in EXTENSIONS:
                    self.assertEqual((origin['kind'], r[3], r[17]), ('课标下载页', 'Knowhow 义教英语课标补充', ''))
                    self.assertEqual(p['printed'], str(EXTENSIONS[code]))
                    self.assertIn('九年级上册印刷第' + p['printed'] + '页', p['location'])
                else:
                    self.assertEqual(p['printed'], r[17])
                if r[1] == '数学' and r[4] == '九年级上册':
                    self.assertEqual(old, url)
                    self.assertEqual(anchor, 'page=139')
                    self.assertEqual(r[7], '132')
                    self.assertEqual(fragment, 'page=' + str(int(r[17]) + 7))
                    self.assertEqual(page['pages'][fragment[5:]], int(r[17]))
                    continue
                self.assertFalse(fragment)
                if r[1] == '数学':
                    self.assertEqual(origin['printed'], int(re.match(r'第(\d+)页起', r[8])[1]))
                elif r[4] == '九年级下册':
                    self.assertEqual((origin['kind'], page['kind']), ('九下公开转录', '九下公开书影'))
                    self.assertEqual(anchor, 'u' + r[5].split()[1] if r[5].startswith('Unit ') else '')
                    self.assertTrue(urlsplit(url).netloc.endswith('.itc.cn'))
                    self.assertNotIn('image', page)
                elif code not in EXTENSIONS:
                    self.assertEqual((r[4], origin['kind']), ('九年级上册', '人教社配套目录'))
                if code != 'M1136':
                    self.assertEqual(page['printed'], int(p['printed']))
                    self.assertRegex(p['location'], rf"印刷第\s*{page['printed']}\s*页")
        self.assertEqual(roles, {('国家平台书影', '国家平台书影'): 124, ('人教数学九上 PDF', '人教数学九上 PDF'): 2,
                                 ('人教社配套目录', '国家平台书影'): 35, ('九下公开转录', '九下公开书影'): 31,
                                 ('课标下载页', '国家平台书影'): 2})
        self.assertEqual(set(self.files) - used, {u for u, x in self.files.items()
                                                   if x['kind'] in ('数学课标', '英语课标', '数学九下目录')})

    def test_standard_printed_pages_and_separate_supplements(self):
        self.assertEqual(len(self.all_units), 741)
        pages = defaultdict(dict)
        for code, r in self.all_units.items():
            subject, section = r[1], r[23]
            entries = {section}
            if code in self.original:
                p = self.pages[code][0]
                entries.add(p['section'])
                extra = self.picks[code][7:9]
                supplement = code in SUPPLEMENTS
                self.assertEqual(r[22], '另查题组' if supplement else '同条登记', code)
                self.assertEqual(p['status'], '备课参考' if supplement else '同条登记', code)
                self.assertEqual(list(map(bool, extra)), [supplement] * 2, code)
                ids = p['basic'] + p['transfer']
                self.assertEqual(all(p['section'] in self.direct[q] for q in ids), not supplement, code)
                if supplement:
                    self.assertEqual([self.bank[q]['transfer'] for q in extra], [False, True])
                    # J0178 deliberately shares the transfer item. Its two basic items differ.
                    self.assertEqual(set(extra) & set(ids), {ids[1]} if code == 'J0178' else set())
                    for q in extra:
                        self.assertEqual(self.bank[q]['topic'], r[11])
                        self.assertIn(section, self.direct[q])
                self.assertEqual(p['standardUrl'], self.outcomes[subject, p['section']][2], code)
                self.assertEqual(p['section'] == section, code != 'J0178', code)
            for entry in entries:
                summary, printed, link = self.outcomes[subject, entry]
                self.assertTrue(summary.strip())
                base, page = link.split('#page=')
                self.assertEqual(int(page), printed + 3)
                self.assertEqual(self.files[base]['kind'], subject + '课标')
                pages[base][page] = printed
        self.assertEqual(len(pages), 2)
        for url, mapping in pages.items():
            self.assertEqual(self.files[url]['pages'], mapping)
        self.assertIn('限定性关系从句', self.pages['J0148'][0]['section'])
        self.assertIn('仅理解', self.pages['J0178'][0]['section'])

    def test_train_opener_is_not_a_printed_page_one(self):
        self.assertEqual(set(self.edits), {'M1136'})
        edit = self.edits['M1136']
        p = self.pages['M1136'][0]
        self.assertEqual((edit['id'], edit['index'], edit['topic']), ('M9-0327', 3, p['topic']))
        self.assertEqual((p['id'], p['printed']), (edit['id'], '1'))
        live = self.topics[edit['topic']]['editions'][edit['index']]
        self.assertEqual(edit['before'], {k: p[k] for k in ('chapter', 'location')})
        self.assertEqual(edit['after'], {k: live[k] for k in edit['before']})
        self.assertEqual(live['chapter'], p['chapter'].replace('第1页', '章首列车图'))
        self.assertIn('章首页序 1（无页脚，国家平台第 8 图）', live['location'])
        self.assertNotIn('印刷第', live['location'])
        self.assertEqual(page_numbers(live), ('', '8'))
        proof = edit['evidence']
        self.assertEqual(live['reference'], proof[1]['url'])
        self.assertEqual(len(proof), 3)
        for record, number, label in zip(proof, (5, 8, 9), ('目录', '没有印刷页脚', '印刷第 2 页')):
            ref = self.files[record['url']]
            self.assertEqual((ref['image'], ref['sha256']), (number, record['sha256']))
            self.assertIn(label, record['note'])
        toc, opening, next_page = (self.files[item['url']] for item in proof)
        self.assertEqual(toc['kind'], '数学九下目录')
        self.assertNotIn('printed', opening)
        self.assertEqual(opening['ordinal'], 1)
        self.assertEqual(next_page['printed'], 2)


if __name__ == '__main__':
    unittest.main()
