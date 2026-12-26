"""Audit the R728 teacher page against the R727 selection and the checked-in graph."""
from collections import Counter, defaultdict
from hashlib import sha256
import json
import re
import unittest
from zipfile import ZipFile

from archive_placements import original_openings
from export_grade_practice import curriculum_entries, standard_rows
from grade_nine_routes import CONTENT, read
from grade_stage import edition_note, english_use, reference_level


HERE = CONTENT.parent / 'handoff/R728'
PACK = HERE / 'Knowhow-R728-handoff.zip'
PREVIOUS = HERE.parent / 'R727/Knowhow-R727-pages.zip'
# Sorted pairs of source URL (without PDF fragment) and checked file SHA-256.
SOURCES = 'fe8924adc09f88404dc74bfdd6606fd0b4c1aee3cbf73b2626e68b0c5d14a47c'
ANCHORS = {
    'M5-0535': 'math.bar-or-line-purpose',
    'M6-0569': 'math.direct-proportion-invariant-quotient',
    'E8-6804': 'english.conversation-attitude-change-compare-before-and-after-evidence',
    'E9-8733': 'english.read-a-fixed-phrase-as-one-vocabulary-entry',
}
EXTRA = {
    'M5-0535': [(83, 87), (84, 88), (85, 89)], 'M6-0569': [(41, 45)],
    'E9-10175': [(169, 170)], 'E9-9138': [(134, 140)],
    'E9-9127': [(183, 194)], 'E9-9086': [(106, 115)],
}


def payload(archive, name):
    _, rest = archive.read(name).split(b'<script id="data" type="application/json">')
    raw, _ = rest.split(b'</script>', 1)
    return json.loads(raw)


def teacher_rows():
    with ZipFile(PACK) as archive:
        return payload(archive, 'teacher/备课.html')['rows']


def previous_pages():
    with ZipFile(PREVIOUS) as archive:
        for book in ('math', 'english'):
            for grade in range(1, 10):
                data = payload(archive, f'{book}-{grade}.html')
                for r in data['rows']:
                    if r['status'] == '分开查阅':
                        yield dict(r, subject=data['subject'], grade=data['grade'])


class TeacherPage(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = teacher_rows()
        cls.pages = {r['id']: r for r in previous_pages()}
        cls.changes = read(HERE / 'changes.json')
        cls.materials = {name: read(HERE / f'{name}.json') for name in ('prep', 'primary', 'junior')}
        cls.notes = {key: v for part in cls.materials.values() for key, v in part.items()}
        cls.originals = {r['topic']: r for r in read(HERE.parent / 'R691/english.json')}
        cls.activities = {r['topic']: r for r in read('practice/english-preparatory-topics.json')}
        cls.curriculum = curriculum_entries()
        cls.topics, cls.bank, cls.edges = {}, {}, defaultdict(set)
        keys = {p['topic'] for p in cls.pages.values()} | set(ANCHORS.values())
        keys.update(row[field][0] for row in cls.rows for field in ('same', 'cross'))
        for path in [CONTENT / 'curriculum.json', *sorted((CONTENT / 'subjects').glob('*.json'))]:
            graph = read(path)
            cls.topics.update((t['id'], t) for t in graph['topics'] if t['id'] in keys)
            cls.bank.update((q['id'], q) for q in graph['questions'] if q['topic'] in keys and not q.get('preview'))
            for edge in graph['links']:
                a, b = edge['prerequisite'], edge['unlocks']
                if a in keys and b in keys and edge['reason'].strip():
                    cls.edges[a, b].add(edge['reason'])
                    cls.edges[b, a].add(edge['reason'])
        cls.direct = standard_rows(cls.bank, {k: [t['subject']] for k, t in cls.topics.items()})

    def test_all_separate_lookups_once(self):
        expected = sorted(self.pages, key=lambda k: (self.pages[k]['grade'], k))
        self.assertEqual([r['id'] for r in self.rows], expected)
        self.assertEqual(len(expected), 140)
        self.assertEqual(self.notes.keys(), self.pages.keys())
        self.assertEqual({k: len(v) for k, v in self.materials.items()}, {'prep': 82, 'primary': 26, 'junior': 32})
        self.assertEqual(Counter(r['kind'] for r in self.rows), {'课堂观察': 82, '预备级复习': 24, '另查题组': 34})
        self.assertEqual(Counter(r['subject'] for r in self.rows), {'数学': 2, '英语': 138})
        self.assertEqual(len({r['topic'] for r in self.rows}), 88)
        self.assertEqual(self.pages.keys() & self.changes.keys(), {'E9-10174', 'E9-9104', 'E9-9105', 'E9-9138'})

    def test_pages_against_both_editions_and_evidence(self):
        sources = set()
        for row in self.rows:
            code, key, grade = row['id'], row['topic'], row['grade']
            old = self.pages[code].copy()
            topic = self.topics[key]
            self.assertEqual((topic['subject'], topic['grade'], topic['title']),
                             (row['subject'], row['main'], row['title']), code)
            self.assertTrue(1 <= row['main'] <= grade <= 9, code)
            self.assertEqual(old['section'], '', code)
            if code in self.changes:
                edit = self.changes[code]
                self.assertEqual((key, old['reference']), (edit['topic'], edit['reference']), code)
                self.assertEqual({f: old[f] for f in edit['before']}, edit['before'], code)
                old.update(edit['after'])
                self.assertEqual(row['sha256'], edit['evidence'][0]['sha256'], code)
            for f in ('subject', 'grade', 'main', 'topic', 'edition', 'volume', 'unit', 'chapter', 'location', 'reference'):
                self.assertEqual(row[f], old[f], (code, f))
            printed = re.search(r'第\s*([\d–—、]+)\s*页', row['location'])[1].replace('—', '–')
            self.assertEqual(row['printed'], printed, code)
            if old['printed']:
                self.assertEqual(old['printed'], printed, code)
            # R737 distinguishes four unnumbered unit openers from printed page numbers.
            editions = original_openings(key, topic['editions'])
            pages = [p for p in editions if p['name'] == row['edition']
                     and p.get('grade', topic['grade']) == grade
                     and all(p.get(k) == row[k] for k in ('volume', 'unit', 'chapter', 'location', 'reference'))]
            self.assertEqual(len(pages), 1, code)
            self.assertCountEqual(pages[0]['diagnostic_questions'], old['basic'] + old['transfer'], code)
            material = 'prep' if grade <= 2 else 'primary' if grade <= 6 else 'junior'
            note = self.materials[material][code]
            digest = note['sha256']
            if grade <= 2:
                origin = self.originals[key]
                self.assertEqual((row['edition'], row['volume'], row['reference'], row['location']),
                                 (origin['book'], origin['volume'], origin['reference'], origin['location']), code)
                self.assertEqual(int(printed), origin['page_number'], code)
                self.assertTrue(row['reference'].endswith(f"#page={origin['leaf']}"), code)
                for mode in ('basic', 'transfer'):
                    self.assertEqual(old[mode], [origin[mode]], code)
                self.assertEqual(digest, origin['sha256'], code)
            self.assertRegex(digest, r'^[0-9a-f]{64}$', code)
            self.assertEqual(row['sha256'], digest, code)
            ref = row['reference'].split('#')[0]
            sources.add((ref, digest))
            self.assertEqual(len(row['extra']), len(EXTRA.get(code, ())), code)
            for pair, (page, leaf) in zip(row['extra'], EXTRA.get(code, ())):
                link = f'{ref}#page={leaf}' if key.startswith('math.') else ref.rsplit('/', 1)[0] + f'/{leaf}.jpg'
                self.assertEqual(pair, [f'同册第 {page} 页', link], code)
        self.assertEqual(len(sources), 56)
        self.assertEqual(sha256(json.dumps(sorted(sources), separators=(',', ':')).encode()).hexdigest(), SOURCES)

    def test_lesson_outcomes_at_selected_grade(self):
        for r in self.rows:
            code, key, subject, grade = r['id'], r['topic'], r['subject'], r['grade']
            section = self.notes[code]['section']
            self.assertEqual(r['section'], section, code)
            self.assertEqual([r['outcome'], r['standardPage'], r['standardUrl']],
                             self.curriculum[subject, section], code)
            self.assertEqual(r['school'], edition_note(subject, grade, r['edition']), code)
            if subject == '英语':
                self.assertEqual((r['usage'], r['hint']), english_use(grade, section), code)
            else:
                self.assertTrue(section.startswith(reference_level(subject, grade) + ' · '), code)
                self.assertEqual(r['usage'], '同学段')
                self.assertTrue(r['hint'].strip())
            if grade <= 2:
                self.assertEqual(section, self.originals[key]['section'], code)
                self.assertEqual(section, self.activities[key]['section'], code)
                self.assertEqual(r['kind'], '课堂观察')
            else:
                self.assertEqual(r['kind'], '预备级复习' if key in self.activities else '另查题组', code)

    def test_direct_review_links_and_ordinary_pairs(self):
        for r in self.rows:
            code = r['id']
            anchor = ANCHORS.get(code, r['topic'])
            t = self.topics[anchor]
            self.assertEqual((r['anchor'], r['anchorTitle'], r['subject']), (anchor, t['title'], t['subject']), code)
            self.assertTrue(1 <= t['grade'] <= r['grade'], code)
            self.assertTrue(r['lesson'].strip())
            self.assertEqual(r['lesson'] != r['title'], code in ANCHORS, code)
            for field in ('same', 'cross'):
                peer, title, grade, subject, reason, basic, transfer = r[field]
                other = self.topics[peer]
                self.assertNotEqual(peer, anchor, code)
                self.assertIn(reason, self.edges[anchor, peer], code)
                self.assertEqual((title, grade, subject), (other['title'], other['grade'], other['subject']), code)
                self.assertEqual(subject == r['subject'], field == 'same', code)
                self.assertTrue(1 <= grade <= r['grade'], code)
                for i, qid in enumerate((basic, transfer)):
                    q = self.bank[qid]
                    self.assertEqual((q['topic'], bool(q.get('transfer'))), (peer, bool(i)), code)
                    self.assertFalse(q.get('textbook_only'), code)

    def test_new_classroom_work_separate_from_bank(self):
        prompts, ids = set(), set()
        for r in self.rows:
            code, note = r['id'], self.notes[r['id']]
            self.assertTrue(r['focus'].strip(), code)
            self.assertEqual(r['focus'], note['focus'], code)
            self.assertEqual(len(r['questions']), 2, code)
            for q, field, suffix, mode in zip(r['questions'], ('basic', 'transfer'), 'AB', ('基础', '迁移')):
                self.assertEqual((q['id'], q['mode']), ('N' + code + suffix, mode), code)
                self.assertEqual(q['type'], '口头或动作' if r['grade'] <= 2 else '课堂任务', code)
                self.assertTrue(all(s.strip() for s in note[field]), code)
                self.assertEqual([q['prompt'], q['answer'], q['feedback']], note[field], code)
                self.assertEqual((q['options'], q['audio'], q['bankId'], q['registered']), ([], '', '', []), code)
                prompts.add(q['prompt'].strip())
                ids.add(q['id'])
        self.assertEqual((len(prompts), len(ids)), (280, 280))
        self.assertTrue(prompts.isdisjoint(q['prompt'].strip() for r in self.rows for q in r['bank']))

    def test_bank_ids_modes_answers_and_registrations(self):
        # Confirm all R742 listening edits before comparing the original R728 wording.
        edits = read(HERE.parent / 'R742/listening.json')
        corrections = {entry['question']: entry for entry in edits.values()}
        self.assertEqual(len(corrections), 11)
        restored = set()
        stored = {}
        self.assertEqual(Counter(len(r['bank']) for r in self.rows), {2: 138, 4: 1, 6: 1})
        for r in self.rows:
            code = r['id']
            old = self.pages[code]
            self.assertEqual([q['bankId'] for q in r['bank']], old['basic'] + old['transfer'], code)
            registered = []
            for i, item in enumerate(r['bank']):
                qid = item['bankId']
                q = self.bank[qid]
                if qid in corrections:
                    edit = corrections[qid]
                    self.assertEqual(q['audio'], edit['audio'], qid)
                    self.assertEqual(edit['after'].keys(), edit['before'].keys(), qid)
                    self.assertLessEqual(edit['after'].keys(), {'options', 'feedback', 'prompt', 'hint'})
                    self.assertEqual({k: q[k] for k in edit['after']}, edit['after'], qid)
                    q = dict(q, **edit['before'])
                    restored.add(qid)
                if qid in stored:
                    self.assertEqual(item, stored[qid], code)
                else:
                    self.assertEqual(item['id'], f'Q{len(stored) + 1:04d}', code)
                    stored[qid] = item
                transfer = i >= len(old['basic'])
                self.assertEqual((q['topic'], bool(q.get('transfer'))), (r['topic'], transfer), code)
                self.assertEqual(item['mode'], '迁移' if transfer else '基础', code)
                self.assertEqual((item['prompt'], item['feedback'], item['options']),
                                 (q['prompt'], q['feedback'], q.get('options', [])), qid)
                self.assertEqual(item['audio'], f"audio/{item['id']}.wav" if q.get('audio') else '', qid)
                if q['type'] == 'choice':
                    n = q['correct']
                    self.assertTrue(0 <= n < len(q['options']), qid)
                    answer = 'ABCD'[n] + ' · ' + q['options'][n]
                    self.assertEqual(item['type'], '单选', qid)
                else:
                    self.assertEqual((q['type'], item['type']), ('text', '短答'), qid)
                    answer = ' 或 '.join(q['accepted'])
                self.assertEqual(item['answer'], answer, qid)
                expected = [s for _, s in sorted(self.direct[qid])]
                self.assertEqual(item['registered'], expected, qid)
                registered.append(set(expected))
            self.assertFalse(set.intersection(*registered), code)
        self.assertEqual(restored, corrections.keys())
        self.assertEqual(len(stored), 266)


if __name__ == '__main__':
    unittest.main()
