"""R718 Grade 6 English, five-four review paths and printable teaching pack."""
from collections import Counter
from hashlib import sha256
import re
import runpy
import unittest
from zipfile import ZipFile

from export_core_practice import question_rows, safe
from export_english_unit import matches_outcome
from grade_nine_routes import CONTENT, read


RECORD = CONTENT.parent / 'handoff/R718'
PACK = RECORD / 'Knowhow-R718-handoff.zip'
FULL = RECORD / 'Knowhow-R718-grades-1-9.zip'
VERIFY = runpy.run_path(str(RECORD / 'verify.py'))
BOOK = 'ec3945f9-9e54-f3f1-471c-45d9675fa73b'
# Printed page, outcome, printed standard page, correct choices in order.
READ = '二级 表16 理解性技能 5'
LESSONS = {
    34: ('二级 表16 理解性技能 8', 26, (0, 2)),
    35: ('二级 表13 语用知识 3', 23, (1, 2)),
    46: ('二级 表10 词汇知识 2', 20, (2, 0)),
    54: (READ, 26, (1, 1)),
    56: (READ, 26, (0, 2)),
    64: (READ, 26, (1, 0)),
    71: ('二级 表12 语篇知识 3', 22, (2, 1)),
    76: (READ, 26, (2, 0)),
}


class EnglishAndPack(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.pages = read(RECORD / 'english.json')
        cls.guide = (RECORD / 'english.md').read_text(encoding='utf-8')
        cls.outcomes = {r['section']: r for r in read('standards/english.json')['en-comp-2025']}
        cls.topics, cls.questions, cls.edges = {}, {}, {}
        for name in ('english-primary', 'english-junior-grade7', 'math', 'chinese'):
            data = read(f'subjects/{name}.json')
            cls.topics.update((t['id'], t) for t in data['topics'])
            cls.questions.update((q['id'], q) for q in data['questions'])
            cls.edges.update(((e['prerequisite'], e['unlocks']), e) for e in data['links'])

    def test_grade_and_original_pages(self):
        self.assertCountEqual([p['printed'] for p in self.pages], LESSONS)
        self.assertEqual(len({p['sha256'] for p in self.pages}), 8)
        for p in self.pages:
            topic = self.topics[p['topic']]
            self.assertEqual((topic['grade'], topic['band'], topic['subject'], topic['source']),
                             (6, '初中', '英语', 'en-comp-2025'))
            self.assertEqual((p['grade'], p['title'], p['unit']), (6, topic['title'], topic['unit']))
            edition, = [e for e in topic['editions'] if BOOK in e.get('reader', '')]
            self.assertEqual((edition['name'], edition['volume'], edition['grade'], edition['band']),
                             ('沪教版初中英语（五四学制·新教材）', '六年级下册', 6, '初中'))
            self.assertEqual(p['edition'], edition['name'])
            for field in ('volume', 'chapter', 'unit', 'location', 'reference', 'diagnostic_questions'):
                self.assertEqual(edition[field], p[field])
            page = p['printed']
            self.assertTrue(p['location'].startswith(f'印刷第 {page} 页 · '))
            self.assertTrue(p['reference'].endswith(
                f'/assets/{BOOK}.t/zh-CN/1771057435928/transcode/image/{page + 7}.jpg'))
            self.assertRegex(p['sha256'], '^[a-f0-9]{64}$')
            for value in (p['reference'], p['follow_up'], p['title']):
                self.assertIn(value, self.guide)

    def test_answer_order_and_outcomes(self):
        for p in self.pages:
            section, page, choices = LESSONS[p['printed']]
            self.assertEqual(p['section'], section)
            evidence = self.outcomes[section]
            self.assertIn(p['topic'], evidence['topics'])
            self.assertEqual(len(p['diagnostic_questions']), 2)
            self.assertEqual(evidence['printed_pages'], [page])
            self.assertTrue(evidence['reference'].endswith(f'.pdf#page={page + 3}'))
            self.assertIn(evidence['reference'], self.guide)
            for i, qid in enumerate(p['diagnostic_questions']):
                self.assertIn(qid, evidence['questions'])
                q = self.questions[qid]
                self.assertEqual((q['topic'], q['type'], q['correct'], bool(q.get('transfer'))),
                                 (p['topic'], 'choice', choices[i], bool(i)))
                self.assertEqual(len(set(q['options'])), 3)
                self.assertFalse(q.get('preview') or q.get('textbook_only'))
                self.assertTrue(q['hint'] and q['feedback'])

    def test_archived_vocabulary_outcome_keeps_the_full_original_sentence(self):
        section = LESSONS[46][0]
        archived = read(RECORD.parent / 'R692/english.json')['pages']
        old, = {p['outcome'] for p in archived if p['section'] == section}
        current = self.outcomes[section]['outcome']
        self.assertTrue(matches_outcome(old, current))
        self.assertTrue(matches_outcome(current, current))
        self.assertFalse(matches_outcome(old[:-1], current))
        self.assertFalse(matches_outcome(old.replace('人物', '数字'), current))
        self.assertFalse(matches_outcome(current, old))
        self.assertFalse(matches_outcome('', current))

    def test_review_links(self):
        edges = read(RECORD / 'links.json')
        selected = {(e['prerequisite'], e['unlocks']) for e in edges}
        self.assertEqual(len(selected), len(edges))
        counts = Counter()
        for e in edges:
            a, b = e['prerequisite'], e['unlocks']
            self.assertEqual(e, self.edges[a, b])
            self.assertTrue(e['strength'] == 'helpful' and e['reason'].strip())
            counts['same' if self.topics[a]['subject'] == self.topics[b]['subject'] else 'cross'] += 1
        self.assertEqual(counts, {'same': 23, 'cross': 22})
        self.assertEqual(counts, read(RECORD / 'state.json')['new_links'])
        for p in self.pages:
            for mode in ('same', 'cross'):
                extra = 'five_four_' + mode
                self.assertEqual(extra in p, p['printed'] in ({46, 56, 64, 71, 76} if mode == 'same'
                                                               else {46, 64, 71, 76}))
                for key in (mode, extra):
                    if key not in p:
                        continue
                    peer = self.topics[p[key]]
                    self.assertIn((p[key], p['topic']), selected)
                    self.assertTrue(1 <= peer['grade'] <= 6)
                    self.assertIn(peer['subject'], ('英语',) if mode == 'same' else ('数学', '语文'))
                    if key == extra:
                        self.assertIn(peer['title'], self.guide)
                        self.assertTrue(any('五四' in e['name'] and e.get('grade', peer['grade']) <= 6
                                            and e.get('diagnostic_questions') for e in peer['editions']))

    def test_archives_and_sources(self):
        VERIFY['verify'](PACK, FULL, RECORD.parent / 'R717/Knowhow-R717-grades-1-9.zip')
        state = read(RECORD / 'state.json')
        self.assertEqual(set(state['archives']), {FULL.name, 'Knowhow-R718-grade-routes.zip'})
        for name, digest in state['archives'].items():
            self.assertEqual(sha256((RECORD / name).read_bytes()).hexdigest(), digest)
        with ZipFile(PACK) as z:
            for name in VERIFY['INFO'] | {'state.json'}:
                self.assertEqual(z.read(name), (RECORD / name).read_bytes())
                if name.endswith('.md'):
                    for href in re.findall(r'\]\(([^)]+)\)', z.read(name).decode()):
                        if not href.startswith('https://'):
                            self.assertIn(href, z.namelist())

    def test_printed_questions_and_answers_match_bank(self):
        with ZipFile(PACK) as z:
            tasks, answers, guide, _ = [VERIFY['rows'](z, n) for n in VERIFY['SHEETS']]
        self.assertEqual(len(tasks), 92)
        for student, key in zip(tasks, answers, strict=True):
            number, qid, topic = key[:3]
            self.assertRegex(number, r'^[KW]\d{2}-[12]$')
            q, t = self.questions[qid], self.topics[topic]
            self.assertEqual(q['topic'], topic)
            task, answer = question_rows(q, t['grade'], t['title'], '', '')
            self.assertEqual(student, [number, task[4], task[3], *map(safe, task[6:12]), ''])
            self.assertEqual(key, [number, *(str(safe(v)) for v in answer)])
            self.assertNotIn(qid, ''.join(student))
        for row in guide:
            if row[2] == '英语':
                page, = [p for p in self.pages if p['printed'] == int(row[7])]
                self.assertEqual(row[10], self.outcomes[page['section']]['reference'])
                self.assertEqual(row[-1], page['follow_up'])
                for i, field in [(13, 'same'), (15, 'cross')]:
                    self.assertEqual(row[i], self.topics[page[field]]['title'])
                    self.assertEqual(row[i+1], self.edges[page[field], page['topic']]['reason'])


if __name__ == '__main__':
    unittest.main()
