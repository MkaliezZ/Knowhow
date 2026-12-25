"""Cross-check every R729 placement against the R726 index and the local curriculum."""
from collections import Counter, defaultdict
import csv
from hashlib import sha256
import io
import json
import unittest
from urllib.parse import unquote, urlsplit
from zipfile import ZipFile

from export_grade_practice import standard_rows
from grade_nine_routes import CONTENT, read
from page_reference import has_page, page_numbers


HERE = CONTENT.parent / 'handoff/R729'
INDEX = HERE.parent / 'R726/Knowhow-R726-index.zip'
# Pin the reviewed URL, digest, location and purpose of each source, including PDF fragments.
EVIDENCE = '895d4fecc350c9863bcedda04c35578f0d6ed00db4e9d6b17ba80edd29417676'
PAST = {'lay': 'laid', 'lead': 'led', 'leave': 'left', 'lie': 'lay', 'lose': 'lost',
        'mean': 'meant', 'mistake': 'mistook', 'pay': 'paid', 'ride': 'rode',
        'ring': 'rang', 'rise': 'rose'}
SECTION = '附录 4 第 138 页 · 一（二）1 动词的基本形式'
VERBS = 'english.irregular-verb-forms-in-three-positions'
PEP = '人教版 PEP（三年级起点·新教材）'
FLTRP = '外研版初中英语（新教材）'
JUNIOR = '人教版初中英语（新教材）'


def unpaged():
    with ZipFile(INDEX) as archive:
        for name in ('math', 'english-1-6', 'english-7-9'):
            with io.TextIOWrapper(archive.open(name + '.csv'), encoding='utf-8-sig', newline='') as stream:
                rows = csv.reader(stream)
                next(rows)
                for r in rows:
                    if r[14] == '原题组' and int(r[12]) <= 9 and not has_page(dict(location=r[7], reference=r[8])):
                        yield r


class ReviewedSources(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = read(HERE / 'sources.json')
        cls.changes = read(HERE / 'changes.json')
        cls.edits = {(r['topic'], r['index']): r for r in cls.changes}
        cls.old = list(unpaged())
        cls.inventory = read('textbooks/english-junior-fltrp-grade7-lower-vocabulary.json')
        cls.topics, cls.bank, cls.bound = {}, {}, defaultdict(list)
        selected = {v['topic'] for v in cls.rows.values()}
        for path in [CONTENT / 'curriculum.json', *sorted((CONTENT / 'subjects').glob('*.json'))]:
            data = read(path)
            for t in data['topics']:
                if t['id'] in selected:
                    cls.topics[t['id']] = t
                for i, p in enumerate(t.get('editions', [])):
                    for qid in p.get('diagnostic_questions', []):
                        if '.r729-g7-past-' in qid:
                            cls.bound[qid].append((t['id'], i))
            for q in data['questions']:
                if q['topic'] in selected or '.r729-g7-past-' in q['id']:
                    cls.bank[q['id']] = q
            del data
        cls.direct = standard_rows(cls.bank, {k: [v['subject']] for k, v in cls.topics.items()})

    def book(self, r):
        return self.topics[r['topic']]['editions'][r['index']]

    def test_all_prior_selections_and_current_sections(self):
        self.assertEqual(sha256(INDEX.read_bytes()).hexdigest(), read(INDEX.parent / 'state.json')['archives'][INDEX.name])
        self.assertEqual(len(self.old), 195)
        old = {(r[10], int(r[1]), *r[2:6], r[7], r[8], r[18], r[19]): r for r in self.old}
        self.assertEqual(len(old), 195)
        self.assertEqual(len(self.rows), 195)
        self.assertEqual(len({(v['topic'], v['index']) for v in self.rows.values()}), 195)
        totals = read(HERE.parent / 'R727/pages-state.json')['totals']
        counts = Counter()
        mode, use, pairs = Counter(), Counter(), set()
        for code, item in self.rows.items():
            key, index, grade = item['topic'], item['index'], item['grade']
            topic, p = self.topics[key], self.book(item)
            subject, main = topic['subject'], topic['grade']
            counts[subject, grade] += 1
            start = totals[subject][grade - 1]
            prefix = {'数学': 'M', '英语': 'E'}[subject]
            self.assertEqual(code, f'{prefix}{grade}-{start + counts[subject, grade]:04d}')
            self.assertEqual(p['grade'], grade, code)
            self.assertTrue(1 <= main <= 9 and 1 <= grade <= 9 and index >= 0)
            use['提前' if grade < main else '复习' if grade > main else '本级'] += 1
            edit = self.edits.get((key, index))
            self.assertEqual(has_page(p), edit is not None, code)
            mode['page' if has_page(p) else 'section'] += 1
            prev = dict(p, **edit['before']) if edit else p
            self.assertFalse(has_page(prev), code)
            a, b = prev['diagnostic_questions']
            sig = (key, grade, prev['name'], prev['volume'], prev['unit'], prev['chapter'],
                   prev['location'], prev.get('reference', ''), a, b)
            record = old.pop(sig)
            self.assertEqual((record[0], record[9], record[11], int(record[12]), record[20]),
                             (subject, prev.get('reader', ''), topic['title'], main, '同条登记'), code)
            self.assertTrue(record[21] and item['scope'].strip(), code)
            ids = p['diagnostic_questions']
            pairs.add(tuple(ids))
            self.assertEqual([self.bank[q]['transfer'] for q in ids], [False, True], code)
            for qid in set(ids + [a, b]):
                question = self.bank[qid]
                self.assertEqual(question['topic'], key, code)
                self.assertFalse(question.get('preview'), qid)
                self.assertTrue(all(question[f].strip() for f in ('prompt', 'hint', 'feedback')), qid)
                self.assertIn(record[21], {s for _, s in self.direct[qid]}, qid)
        self.assertFalse(old)
        self.assertEqual(len(self.topics), 75)
        self.assertEqual(len(pairs), 162)
        self.assertEqual(mode, {'page': 62, 'section': 133})
        self.assertEqual(use, {'提前': 29, '复习': 19, '本级': 147})

    def test_evidence_preserves_original_files_and_bindings(self):
        entries, sources = [], set()
        for code, v in self.rows.items():
            entries.append((code, v['topic'], v['index'], v['grade'], v['kind'],
                            v.get('fragment'), v.get('line'), v['sources']))
            for ref in v['sources']:
                self.assertTrue(ref['url'].startswith('https://'), code)
                self.assertRegex(ref['sha256'], r'^[a-f0-9]{64}$')
                sources.add((ref['url'].split('#')[0], ref['sha256']))
        self.assertEqual(len(sources), 111)
        self.assertEqual(len({url for url, _ in sources}), 111)
        self.assertEqual(sha256(json.dumps(sorted(entries), sort_keys=True).encode()).hexdigest(), EVIDENCE)

    def test_page_changes_and_appendices(self):
        self.assertEqual(len(self.edits), 62)
        self.assertEqual(len(self.changes), 62)
        pages, fields, extended = Counter(), Counter(), set()
        for item in self.rows.values():
            key = item['topic'], item['index']
            if key not in self.edits:
                continue
            edit, p = self.edits[key], self.book(item)
            before, after = edit['before'], edit['after']
            self.assertEqual(before.keys(), after.keys())
            self.assertTrue(all(before[k] != value == p[k] for k, value in after.items()))
            fields[tuple(sorted(after))] += 1
            page = edit['printed']
            pages[page] += 1
            self.assertEqual(item['sources'], [dict(kind='点读版公开书影', url=p['reference'],
                                                    printed=page, sha256=edit['sha256'])])
            self.assertEqual(edit['grade'], item['grade'])
            self.assertEqual(page_numbers(p), (str(page), ''))
            name, number = (JUNIOR, '45690') if page in (55, 70, 83) else (
                (FLTRP, '45833') if page == 75 else (FLTRP, '45689'))
            self.assertEqual((p['name'], p['volume']), (name, '八年级下册' if page == 75 else '七年级下册'))
            parts = urlsplit(p['reference'])
            self.assertEqual(parts.netloc, 'www.ai2book.com')
            self.assertRegex(unquote(parts.path), rf'_{number}/pages/page_{page:03d}_pid_\d+/page.jpg$')
            if name == FLTRP:
                pid = parts.path.split('_pid_')[1].split('/')[0]
                self.assertEqual(before['reference'], f'https://www.ai2book.com/diandu/book/{number}?p={pid}')
            if page == 83:
                self.assertIn('83–85', before['location'])
                self.assertIn('/eɪ/', after['location'])
                self.assertIn('a 和 ay', after['location'])
                self.assertNotIn('ai', after['location'])
            if page in (148, 154):
                self.assertEqual(self.inventory['pages'][str(page)], p['reference'])
                term = p['chapter'].split(' · ')[1]
                if page == 148:
                    self.assertEqual(self.inventory['words'][term]['alphabetical_page'], page)
                elif p['chapter'].startswith('动词 · '):
                    self.assertEqual(self.inventory['verbs'][term]['page'], page)
            if item['kind'] == '同词拓展':
                self.assertEqual(page, 148)
                extended.add(term)
            else:
                self.assertEqual(item['kind'], '原页练习')
        self.assertEqual(pages, {49: 1, 55: 1, 70: 1, 75: 2, 83: 1, 121: 2, 148: 29, 154: 25})
        self.assertEqual(fields, {('reference',): 50, ('location', 'reference'): 1,
                                  ('diagnostic_questions', 'reference'): 11})
        self.assertEqual(extended, {'touch', 'twin', 'taste'})

    def test_grade_seven_past_tense_and_retained_shared_questions(self):
        vocab = read('standards/english-vocabulary.json')
        early = read('practice/early-question-sections.json')
        verbs, fresh = self.topics[VERBS], set()
        self.assertEqual(verbs['grade'], 8)
        for change in self.changes:
            if 'diagnostic_questions' not in change['after']:
                continue
            p = self.book(change)
            self.assertEqual((change['topic'], p['name'], p['grade'], change['printed']), (VERBS, FLTRP, 7, 154))
            term = p['chapter'].removeprefix('动词 · ')
            self.assertIn(term, PAST)
            before = change['before']['diagnostic_questions']
            after = p['diagnostic_questions']
            pos, = [i for i in (0, 1) if before[i] != after[i]]
            old, new = before[pos], after[pos]
            self.assertEqual(old, f'{VERBS}.z-appendix3-{term}')
            self.assertEqual(new, f"{VERBS}.r729-g7-past-{term}-{'transfer' if pos else 'basic'}")
            self.assertEqual(self.bound[new], [(VERBS, change['index'])])
            fresh.add(new)
            q = self.bank[new]
            self.assertEqual(q['type'], 'text')
            self.assertIs(q['transfer'], bool(pos))
            self.assertTrue(q['textbook_only'])
            self.assertFalse(q['case_sensitive'])
            self.assertEqual(q['accepted'], [PAST[term]])
            self.assertEqual(q['accepted'], self.inventory['verbs'][term]['past'])
            self.assertEqual(q['prompt'].count('___'), 1)
            self.assertIn(term, q['prompt'])
            self.assertIn('过去式', q['prompt'])
            self.assertNotIn('过去分词', q['prompt'])
            self.assertIn(PAST[term], q['feedback'])
            expected = {SECTION}
            if not pos:
                expected.add({'lead': '附录 3 三级词汇表新增词目 · 印刷第 112 页',
                              'lose': '附录 3 三级词汇表新增词目 · 印刷第 113 页'}.get(term, '三级 表10 词汇知识 2'))
            self.assertEqual({s for s, ids in early.items() if new in ids}, expected)
            self.assertLessEqual(expected, {s for _, s in self.direct[new]})
            # Four retained transfer items assess vocabulary, not the appendix on verb forms.
            common = self.direct[after[0]] & self.direct[after[1]]
            self.assertLessEqual(expected if pos else expected - {SECTION}, {s for _, s in common})
            self.assertIn({'question': new, 'assesses_term': True}, vocab[term])
            shared = self.bank[old]
            self.assertEqual((shared['type'], shared['transfer']), ('choice', bool(pos)))
            self.assertIn(PAST[term], shared['options'][shared['correct']])
            self.assertTrue(any(e.get('grade') == 8 and e['name'] == JUNIOR and e['volume'] == '八年级上册'
                                and old in e.get('diagnostic_questions', []) for e in verbs['editions']))
        self.assertEqual(len(fresh), len(PAST))
        self.assertEqual(fresh, {k for k in self.bank if '.r729-g7-past-' in k})
        self.assertEqual(sum(self.bank[k]['transfer'] for k in fresh), 7)

    def test_public_transcripts_and_identical_question_pairs(self):
        changed, fragments = Counter(), {}
        for code, v in self.rows.items():
            if v['kind'] != '公开样本':
                continue
            book = self.book(v)
            text, image, *extra = v['sources']
            if code == 'E9-11853':
                # The definite article discussion starts on 82. Keep the registered image on 83.
                self.assertEqual(v['topic'], 'english.definite-article-shared-reference-in-context')
                self.assertEqual(image['printed'], 83)
                self.assertEqual([(src['kind'], src['printed']) for src in extra], [('邻页补证', 82)])
                self.assertIn('第82页', v['scope'])
            else:
                self.assertFalse(extra, code)
            self.assertEqual((v['grade'], book['name'], book['volume']), (9, '人教版初中英语（九下公开样本）', '九年级下册'))
            self.assertEqual((text['kind'], image['kind']), ('公开转录', '同题书影'))
            self.assertNotIn('printed', text)
            self.assertFalse(has_page(book))
            self.assertEqual(book['reader'], 'https://www.easethework.com/book/RJG9Xbook.html')
            self.assertEqual(text['url'], book['reader'] + '#' + v['fragment'])
            self.assertEqual(book['reference'], text['url'])
            self.assertTrue(isinstance(v['line'], int) and v['line'] > 0, code)
            self.assertEqual(fragments.setdefault(v['fragment'], v['line']), v['line'], code)
            self.assertRegex(image['url'], r'^https://q\d\.itc\.cn/.+\.jpeg$')
            match, = [p for p in self.topics[v['topic']]['editions']
                      if p.get('reference') == image['url'] and p.get('chapter') == image['chapter']
                      and p.get('diagnostic_questions') == book['diagnostic_questions']]
            self.assertTrue(has_page(match), code)
            self.assertEqual((match['name'], match['grade'], match['volume'], match['unit']),
                             (JUNIOR, 9, book['volume'], book['unit']))
            self.assertEqual(page_numbers(match)[0], str(image['printed']), code)
            self.assertIs(image['changed'], image['chapter'] != book['chapter'])
            changed[image['changed']] += 1
        self.assertEqual(changed, {True: 19, False: 83})

    def test_pep_primary_audio_aliases_and_cross_unit_practice(self):
        # The first page introduces the activity. It is not always the page that owns the pair.
        for code, idx, unit, target, pages in (
                ('E3-3905', 8, 'Unit 3 Learning better', 'Unit 3 Tools and senses for learning', [(30, 35)]),
                ('E3-3906', 10, 'Unit 5 Old toys', 'Unit 5 Old things', [(54, 59)]),
                ('E5-4014', 11, 'Unit 5 Travelling around', 'Unit 6 Making a travel plan', [(56, 62), (73, 79)]),
                ('E6-7092', 10, 'Unit 5 Exploring space', 'Unit 2 Getting together', [(54, 59), (20, 25)])):
            v = self.rows[code]
            book, refs = self.book(v), v['sources']
            peer = self.topics[v['topic']]['editions'][idx]
            self.assertEqual(v['kind'], '同册同题' if len(pages) == 1 else '本册跨单元')
            self.assertEqual((book['unit'], peer['unit']), (unit, target))
            self.assertEqual((book['name'], peer['name']), (PEP, PEP))
            for field in ('grade', 'volume', 'diagnostic_questions'):
                self.assertEqual(book[field], peer[field])
            self.assertFalse(has_page(book))
            self.assertTrue(has_page(peer))
            self.assertEqual(refs[-1]['kind'], '出版社配套听力目录')
            self.assertEqual(refs[-1]['url'], book['reference'])
            self.assertEqual(refs[-2]['kind'], '学生教材目录')
            self.assertEqual(len(refs), len(pages) + 2)
            for source, (printed, leaf) in zip(refs[:-2], pages):
                self.assertEqual(source['printed'], printed)
                if v['grade'] == 5:
                    self.assertEqual(source['pdf'], leaf)
                    self.assertTrue(source['url'].endswith(f'#page={leaf}'))
                else:
                    self.assertEqual(source['image'], leaf)
                    self.assertTrue(source['url'].endswith(f'/image/{leaf}.jpg'))
            self.assertEqual(peer['reference'], refs[-3]['url'])
            self.assertEqual(page_numbers(peer)[0], str(pages[-1][0]))
            if v['grade'] == 3:
                for qid in book['diagnostic_questions']:
                    audio = self.bank[qid]['audio']
                    self.assertTrue(audio.startswith('english-pep3-lower-'))
                    self.assertTrue((CONTENT / 'audio' / audio).is_file())

    def test_pep_six_lower_scope_and_ratio_web_only(self):
        kinds, printed, pairs, audio = Counter(), set(), defaultdict(set), set()
        for code, v in self.rows.items():
            if v['grade'] != 6 or code == 'E6-7092':
                continue
            book, refs = self.book(v), v['sources']
            self.assertFalse(has_page(book))
            self.assertNotIn('printed', refs[0])
            kinds[v['kind']] += 1
            pairs[v['topic']].add(tuple(book['diagnostic_questions']))
            if v['kind'] == '拓展网页':
                self.assertEqual((book['name'], book['volume']), ('Math Is Fun（拓展读物）', 'Ratios'))
                self.assertEqual(book['reference'], 'https://www.mathsisfun.com/numbers/ratio-share.html')
                self.assertEqual(refs[0]['url'], book['reference'])
                self.assertIn('The 3-Step Method', refs[0]['scope'])
                self.assertEqual(book['diagnostic_questions'], ['math.ratio-allocation.q3', 'math.ratio-allocation.q4'])
                # The two printed comparisons are distinct editions with their own exercises.
                for src, idx in zip(refs[1:], (10, 2), strict=True):
                    peer = self.topics[v['topic']]['editions'][idx]
                    self.assertEqual(peer['reference'], src['url'])
                    self.assertEqual(str(src['printed']), page_numbers(peer)[0])
                    self.assertNotEqual(peer['diagnostic_questions'], book['diagnostic_questions'])
                continue
            self.assertEqual((book['name'], book['volume']), (PEP, '六年级下册'))
            self.assertTrue({'书影目录', '书影封面'} <= {p['kind'] for p in refs})
            if v['kind'] == '试教延伸':
                self.assertEqual(refs[0]['kind'], '出版社试教文章')
                self.assertEqual(refs[0]['url'], book['reference'])
                self.assertIn('六年级上册', refs[0]['scope'])
            else:
                self.assertEqual(refs[0]['kind'], '书影目录')
            for src in refs:
                if 'printed' in src:
                    self.assertEqual(src['kind'], '书影样张')
                    printed.add(src['printed'])
            for qid in book['diagnostic_questions']:
                file = self.bank[qid].get('audio')
                if file:
                    self.assertEqual(v['kind'], '试教延伸')
                    self.assertTrue((CONTENT / 'audio' / file).is_file())
                    audio.add(file)
        self.assertEqual(kinds, {'目录拓展': 12, '样张不含目标': 2, '试教延伸': 11, '拓展网页': 2})
        self.assertEqual(printed, set(range(2, 8)))
        self.assertEqual(len(audio), 4)
        self.assertEqual(len(pairs['english.timeline-past']), 1)
        self.assertEqual(sum(map(len, pairs.values())), 25)


if __name__ == '__main__':
    unittest.main()
