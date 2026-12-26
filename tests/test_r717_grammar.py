"""Verify the six Grade 7–9 comprehension entries and the reviewed R717 exercise revisions."""
from collections import Counter
import json
import unittest

from grade_nine_routes import CONTENT, read

RECORD = json.loads((CONTENT.parent / 'handoff/R717/grammar.json').read_bytes())


class GrammarReview(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.topics, cls.questions = {}, {}
        for grade in (7, 8, 9):
            data = read(f'subjects/english-junior-grade{grade}.json')
            cls.topics.update((r['id'], r) for r in data['topics'])
            cls.questions.update((r['id'], r) for r in data['questions'])
        cls.sections = {s['section']: s for s in read('standards/english.json')[RECORD['source']]}

    def check_source(self, row, ids):
        matches = [e for e in self.topics[row['topic']]['editions']
                   if e.get('reference') == row['reference'] and e['name'] == row['book']
                   and e['volume'] == row['volume'] and set(ids) <= set(e.get('diagnostic_questions', []))]
        self.assertTrue(matches, row['topic'])
        self.assertTrue(any(str(row['printed']) in e['location'] for e in matches), row['reference'])
        self.assertRegex(row['sha256'], r'^[0-9a-f]{64}$')

    def test_comprehension_only(self):
        inventory = read('standards/english-inventory.json')[RECORD['source']]
        self.assertEqual(inventory['reference'], RECORD['pdf'])
        sections = [i for i in inventory['items'] if i.get('comprehension_only')]
        self.assertEqual(len(sections), 6)
        self.assertEqual(RECORD['printed'], [138, 139, 140, 141, 142])
        # Keep the R717 baseline separate from later textbook-only reading pairs.
        extra = []
        later = {
            2: ('english.nonfinite-ing-ed-recognize-role-in-context', '.p65-book-16-'),
            3: ('english.nonfinite-ing-ed-recognize-role-in-context', '.p94-book-17-'),
            4: ('english.pep9-read-the-missing-role-in-a-relative-clause', '.'),
        }
        self.assertEqual(sections[4]['section'], '附录 4 第 142 页 · 三（七）3 限定性关系从句')
        # R725 distinguishes reading a supplied option from independently producing a form.
        additions = read('practice/edition-question-sections.json')
        # R737 supplies new comprehension questions for the R729 review entries.
        workbook = json.loads((CONTENT.parent / 'handoff/R737/lessons.json').read_bytes())
        for i, count in enumerate([2, 23, 34, 10, 57, 22]):
            questions = self.sections[sections[i]['section']]['questions']
            if i in later:
                topic, suffix = later[i]
                pair = [topic + suffix + name for name in ('basic', 'transfer')]
                self.assertTrue(set(pair) <= set(questions))
                self.assertEqual([bool(self.questions[q].get('transfer')) for q in pair], [False, True])
                self.assertTrue(all(self.questions[q]['topic'] == topic for q in pair))
                count += len(pair)
                extra.extend(pair)
            new = additions.get(sections[i]['section'], [])
            self.assertEqual(len(new), (0, 4, 8, 4, 6, 0)[i])
            self.assertTrue(set(new).issubset(questions))
            self.assertEqual(sum(bool(self.questions[q].get('transfer')) for q in new), len(new) // 2)
            extra.extend(new)
            count += len(new)
            reading = [q for row in workbook if row['section'] == sections[i]['section']
                       for q in row['edition']['diagnostic_questions']]
            self.assertEqual(len(reading), (2, 0, 10, 12, 36, 0)[i])
            self.assertTrue(set(reading).issubset(questions))
            self.assertTrue(all(self.questions[q]['textbook_only'] for q in reading))
            self.assertEqual([self.questions[q]['transfer'] for q in reading], [False, True] * (len(reading) // 2))
            extra.extend(reading)
            self.assertEqual(len(questions), count + len(reading))
        ids = Counter()
        for item in sections:
            entry = self.sections[item['section']]
            self.assertTrue(entry['outcome'].startswith(item['diagnostic_scope']))
            self.assertEqual(entry['reference'], RECORD['pdf'] + '#page=' + str(item['printed_page'] + 3))
            for qid in entry['questions']:
                question = self.questions[qid]
                self.assertIn(question['topic'], entry['topics'])
                self.assertEqual(question['type'], 'choice', qid)
                ids[qid] += 1
        for qid in extra:
            self.assertEqual(ids.pop(qid), 1)
        self.assertEqual((len(ids), sum(ids.values())), (RECORD['reviewed_items'], RECORD['registrations']))
        self.assertEqual([k for k, v in ids.items() if v > 1],
                         ['english.nonfinite-ing-ed-recognize-role-in-context.z-appendix4-label'])

    def test_same_page_and_unicef_reading(self):
        topics = RECORD['selected']
        self.assertEqual(len({r['topic'] for r in topics}), 16)
        self.assertEqual(sum('仅理解' in r['section'] for r in topics), 9)
        for row in topics:
            ids = row['questions']
            self.check_source(row, ids)
            self.assertEqual([bool(self.questions[q].get('transfer')) for q in ids], [False, True])
            self.assertTrue(set(ids) <= set(self.sections[row['section']]['questions']))
            self.assertTrue(row['strategy'].strip())
        key = 'english.institutional-abbreviation-first-mention-and-source'
        ref = next(r for r in topics if r['topic'] == key)
        self.assertEqual(ref['printed'], 101)
        self.assertNotEqual(ref['reference'], RECORD['prior_placement']['reference'])
        self.assertEqual(read('practice/grade-page-pairs.json')[key],
                         {k: ref[k] for k in ('reference', 'questions')})

    def test_reference_inventory(self):
        guide = (CONTENT.parent / 'handoff/R717/grammar.md').read_text()
        for page in RECORD['printed']:
            self.assertIn(f"{RECORD['pdf']}#page={page + 3}", guide)
        self.assertRegex(RECORD['sha256'], r'^[0-9a-f]{64}$')
        pages = {}
        refs = [*RECORD['selected'], *RECORD['revisions'], *RECORD['moved'], RECORD['prior_placement']]
        for row in refs:
            self.assertEqual(pages.setdefault(row['reference'], row['sha256']), row['sha256'])
        self.assertEqual((len(refs), len(pages), len(set(pages.values()))), (46, 31, 31))
        for row in RECORD['selected']:
            self.assertIn(row['reference'], guide)
            self.assertIn(row['strategy'], guide)

    def test_revised_answers_and_history(self):
        history = read('question-history.json')
        changes = RECORD['revisions']
        self.assertEqual(len({r['id'] for r in changes}), 26)
        self.assertEqual(Counter(r['grade'] for r in changes), {7: 2, 8: 8, 9: 16})
        text_answers = []
        expected = (
            'UNICEF', 'UNICEF — clean water for children', 'China Central Television', '二维码',
            '再次使用旧收音机零件', '归还钥匙', 'Port Town', 'B 镇', 'May', '最上层架子上的卡',
            '与我说话的女士', '画家用过的那支', '不联网也能计时', '录音的志愿者', '旧路线图在墙上',
            '小组向编辑致谢', '乙是我们感谢的人', '帮助过班级的那位护士', 'Lin', 'Rui',
            '钢琴手和鼓手两人', '志愿者和组织者都在门口', '小组中每个人', '一种交通方式',
            'the players', '两句都说歌手和老师没有迟到',
        )
        for row, answer in zip(changes, expected, strict=True):
            key = row['id']
            self.check_source(row, [key])
            self.assertIn(key, self.sections[row['section']]['questions'])
            self.assertEqual(row['revision'], row['prior_revision'] + 1)
            prior = history[key][row['prior_revision']]
            current = (history[key] + [self.questions[key]])[row['revision']]
            if prior['type'] == 'text':
                text_answers.append(prior['accepted'][0])
            self.assertEqual(current['topic'], prior['topic'])
            self.assertEqual(bool(current.get('transfer')), bool(prior.get('transfer')))
            self.assertNotEqual(prior['prompt'], current['prompt'])
            self.assertEqual(current['type'], 'choice')
            self.assertNotIn('___', current['prompt'])
            self.assertIn(answer, current['options'][current['correct']])
            self.assertTrue(current['hint'].strip() and current['feedback'].strip())
        self.assertCountEqual(text_answers, ['UNICEF', 'CCTV', 'QR code', 'whom'])

    def test_past_participle_roles(self):
        source = self.sections[RECORD['from_section']]['questions']
        target = self.sections[RECORD['to_section']]['questions']
        self.assertEqual([r['printed'] for r in RECORD['moved']], [111, 113, 115])
        for row in RECORD['moved']:
            self.check_source(row, row['ids'])
            self.assertEqual([bool(self.questions[q].get('transfer')) for q in row['ids']], [False, True])
            self.assertTrue(set(row['ids']).isdisjoint(source))
            self.assertTrue(set(row['ids']) <= set(target))
