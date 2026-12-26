"""Check the R741 volume comparison against R739, the question bank and the alternate books."""
from collections import Counter, defaultdict
from hashlib import sha256
import json
import unittest
from zipfile import ZipFile

from export_core_practice import KEY, SHEET, question_rows
from export_grade_practice import curriculum_entries
from grade_nine_routes import CONTENT, SOURCES, read
from page_reference import has_page, page_numbers
from test_r735_workbook import page
from test_r740_workbook import cells, table, unique_pairs

HERE = CONTENT.parent / 'handoff/R741'
PACK = HERE / 'Knowhow-R741-handoff.zip'
ORIGINAL = HERE.parent / 'R739/Knowhow-R739-handoff.zip'
CODES = ['V109'] + [f'V{i}' for i in range(224, 244)]
PUBLIC = ('id', 'subject', 'title', 'grade', 'edition', 'volume', 'peerTitle', 'peerGrade', 'peerEdition',
          'peerVolume', 'printed', 'sameTopic', 'pair', 'other', 'gradeNote')


class VolumeComparison(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.math = read(HERE / 'V109.json')
        cls.english = read(HERE / 'english.json')
        cls.sources = read(HERE / 'alternate-sources.json')
        cls.entries = curriculum_entries()
        with ZipFile(ORIGINAL) as z:
            original = page(z, 'index.html')
        cls.previous = {r['id']: r for r in original['rows'] if r['id'] in CODES}
        cls.pairs = {code: [original['solutions'][q]['bankId'] for q in row['pair']]
                     for code, row in cls.previous.items()}
        head, tail = (HERE / 'volume.html.in').read_bytes().split(b'<!--data-->')
        with ZipFile(PACK) as z:
            def payload(role):
                html = z.read(role + '/分册选练.html')
                if not html.startswith(head) or not html.endswith(tail):
                    raise ValueError('Wrong volume template for ' + role)
                raw = html[len(head):-len(tail)]
                if b'<' in raw:
                    raise ValueError('Unescaped volume data for ' + role)
                return json.loads(raw, object_pairs_hook=unique_pairs)

            cls.teacher, cls.student = payload('teacher'), payload('student')
            cls.catalog = table(z.read('teacher/分册对照.csv'))[1:]
            cls.sheets = table(z.read('student/分册题目.csv'))
            cls.keys = table(z.read('teacher/分册答案.csv'))
            cls.clips = table(z.read('teacher/分册录音.csv'))
            cls.packed_sources = json.loads(z.read('teacher/分册原件.json'), object_pairs_hook=unique_pairs)
        cls.cards = cls.teacher['rows']
        cls.questions, cls.solutions = cls.teacher['questions'], cls.teacher['solutions']
        cls.topics, cls.bank = {}, {}
        wanted = {r['topic'] for r in cls.previous.values()} | {r['peer'] for r in cls.english}
        ids = {q for pair in cls.pairs.values() for q in pair}
        ids.update(q for item in [cls.math, *cls.english] for q in item['questions'])
        for path in ('curriculum.json', 'subjects/english-primary.json', 'subjects/math.json'):
            data = read(path)
            for kind, subset, output in [('topics', wanted, cls.topics), ('questions', ids, cls.bank)]:
                for item in data[kind]:
                    if item['id'] in subset:
                        if item['id'] in output:
                            raise AssertionError('Duplicate ' + item['id'])
                        output[item['id']] = item
            del data
        cls.direct = defaultdict(set)
        for filename, source in SOURCES.values():
            for clause in read('standards/' + filename + '.json')[source]:
                for q in ids.intersection(clause['questions']):
                    if cls.bank[q]['topic'] in clause['topics']:
                        cls.direct[q].add(clause['section'])

    def test_original_and_alternate_pairs(self):
        self.assertEqual(sha256(ORIGINAL.read_bytes()).hexdigest(), read(ORIGINAL.parent / 'state.json')['sha256'])
        self.assertEqual(self.previous.keys(), set(CODES))
        self.assertEqual([r['id'] for r in self.cards], CODES)
        self.assertEqual([r['id'] for r in self.english], CODES[1:])
        self.assertEqual(read(HERE / 'state.json')['volumes'],
                         dict(groups=21, questions=84, sources=23, same_topic=20))
        self.assertEqual([r['id'] for r in self.cards if not r['sameTopic']], ['V241'])
        self.assertEqual([r['id'] for r in self.cards if r['peerGrade'] != 6], ['V238'])
        self.assertEqual([r['id'] for r in self.cards if '五四' in r['gradeNote']], ['V227', 'V228', 'V229', 'V241'])
        self.assertEqual(sum(not r['originalReference'] for r in self.cards), 12)
        shorts = []
        for card, record, line in zip(self.cards, [self.math, *self.english], self.catalog, strict=True):
            code = card['id']
            old = self.previous[code]
            key, peer = old['topic'], record.get('peer', record['topic'])
            topic, target = self.topics[key], self.topics[peer]
            book = record.get('book', record['edition'])
            with self.subTest(group=code):
                self.assertEqual([record['id'], record['topic'], record['grade']], [code, key, 6])
                self.assertEqual((old['year'], old['end'], card['grade'], book['grade']), (6, 6, 6, 6))
                self.assertEqual((card['topic'], card['peer'], card['sameTopic']), (key, peer, key == peer))
                self.assertEqual((card['title'], old['grade']), (topic['title'], topic['grade']))
                self.assertEqual((card['peerTitle'], card['peerGrade']), (target['title'], target['grade']))
                self.assertEqual(card['subject'], target['subject'])
                self.assertEqual(topic['subject'], target['subject'])
                for field in ('title', 'edition', 'volume', 'subject'):
                    self.assertEqual(card[field], old[field])
                self.assertEqual(card['originalReference'], old['reference'])
                self.assertNotEqual(card['originalReference'], card['reference'])
                self.assertTrue(any(b.get('diagnostic_questions') == self.pairs[code] and
                                    (b['name'], b['volume'], b.get('grade'), b.get('reference', '')) ==
                                    (old['edition'], old['volume'], 6, old['reference']) for b in topic['editions']))
                self.assertEqual(book, target['editions'][record['index']])
                self.assertEqual([card['peerEdition'], card['peerVolume'], card['reference'], card['location']],
                                 [book['name'], book['volume'], book['reference'], book['location']])
                self.assertEqual(book['diagnostic_questions'], record['questions'])
                self.assertEqual(card['printed'], str(record['printed']))
                self.assertEqual((card['reason'], card['section']), (record['reason'], record['section']))
                self.assertTrue(card['gradeNote'].strip() and card['reason'].strip())
                if code == 'V109':
                    self.assertEqual(self.pairs[code], ['math.ratio-allocation.q3', 'math.ratio-allocation.q4'])
                    self.assertEqual([book['name'], book['volume'], card['printed']], ['北京版', '六年级下册', '26'])
                else:
                    self.assertFalse(record['counts_as_target_page'])
                    self.assertEqual(record['pair'], self.pairs[code])
                    self.assertEqual(record['grade_note'], card['gradeNote'])
                    self.assertEqual(record['same_topic'], key == peer)
                    self.assertEqual([record['title'], record['topic_grade'], record['peer_title'], record['peer_grade']],
                                     [topic['title'], topic['grade'], target['title'], target['grade']])
                    self.assertEqual([record['edition'], record['volume']], [old['edition'], old['volume']])
                    self.assertCountEqual(record['original_sections'],
                                          set.intersection(*(self.direct[q] for q in self.pairs[code])))
                for field, owner, pair, section in [('pair', key, self.pairs[code], old['section']),
                                                    ('other', peer, record['questions'], record['section'])]:
                    shorts.extend(card[field])
                    self.assertEqual([self.solutions[q]['bankId'] for q in card[field]], pair)
                    self.assertEqual([(self.bank[q]['topic'], bool(self.bank[q].get('transfer'))) for q in pair],
                                     [(owner, False), (owner, True)])
                    self.assertTrue(all(section in self.direct[q] for q in pair))
                self.assertEqual(record['standard'], SOURCES[card['subject']][1])
                outcome, _, url = self.entries[card['subject'], card['section']]
                self.assertEqual(card['outcome'], outcome)
                self.assertEqual(line, cells([code, card['subject'], 6, key, old['edition'], old['volume'],
                                  old['reference'], *self.pairs[code], peer, target['grade'], book['name'],
                                  book['volume'], card['printed'], book['location'], book['reference'],
                                  *record['questions'], card['section'], outcome, url, card['gradeNote'], card['reason']]))
        self.assertEqual((len(shorts), len(set(shorts)), len(self.bank)), (84, 84, 84))
        self.assertEqual(set(shorts), self.questions.keys())
        self.assertEqual(set(shorts), self.solutions.keys())

    def test_all_23_page_images_and_seven_register_entries(self):
        self.assertEqual(self.packed_sources, self.sources)
        self.assertEqual(len(self.sources), 23)
        self.assertEqual(len({s['sha256'] for s in self.sources.values()}), 23)
        fltrp = read('textbooks/english-primary-fltrp-grade6-upper.json')
        used, registered = set(), []
        for record in [self.math, *self.english]:
            code, leaf = record['id'], record['leaf']
            book = record.get('book', record['edition'])
            self.assertTrue(has_page(book))
            numbers = [int(p) for p in str(record['printed']).split('–')]
            self.assertEqual(len(numbers), 2 if code in ('V225', 'V237') else 1)
            printed, image = page_numbers(book)
            self.assertEqual(image, str(leaf))
            if register := record.get('register'):
                registered.append(code)
                self.assertEqual(register['file'], 'english-primary-fltrp-grade6-upper.json')
                lesson = fltrp['lessons'][register['index']]
                self.assertEqual((lesson['reference'], lesson['topic'], lesson['questions'], lesson['printed_pages']),
                                 (book['reference'], record['peer'], record['questions'], numbers))
                self.assertEqual(lesson['section'], book['chapter'])
                self.assertIn(record['section'], lesson['requirements'])
            else:
                self.assertEqual(printed, str(record['printed']))
            for i, number in enumerate(numbers):
                self.assertEqual(number, numbers[0]+i)
                url = book['reference'].rsplit('/', 1)[0] + f'/{leaf+i}.jpg'
                source = self.sources[url]
                self.assertEqual(source['codes'], [code + ('b' if i else '')])
                self.assertEqual((source['printed'], source['image']), (number, leaf+i))
                self.assertEqual(source['book'], book['name'] + ' · ' + book['volume'])
                self.assertRegex(source['sha256'], r'^[0-9a-f]{64}$')
                if code == 'V109':
                    self.assertEqual(source['sha256'], record['sha256'])
                used.add(url)
        self.assertEqual(used, self.sources.keys())
        self.assertEqual(registered, ['V226', 'V230', 'V232', 'V233', 'V234', 'V236', 'V240'])

    def test_teacher_answers_and_student_content(self):
        public = [{k: row[k] for k in PUBLIC} for row in self.cards]
        self.assertEqual(self.student, dict(rows=public, questions=self.questions))
        self.assertEqual(self.sheets[0], ['练习号', *SHEET])
        self.assertEqual(self.keys[0], ['练习号', *KEY])
        self.assertEqual(len(self.clips), 1)
        self.assertEqual(Counter(q['type'] for q in self.bank.values()), {'choice': 82, 'text': 1, 'number': 1})
        self.assertCountEqual([row[0] for row in self.sheets[1:]], self.questions.keys())
        for sheet, key in zip(self.sheets[1:], self.keys[1:], strict=True):
            short = sheet[0]
            qid = self.solutions[short]['bankId']
            q = self.bank[qid]
            topic = self.topics[q['topic']]
            self.assertFalse(q.get('preview') or q.get('audio') or q.get('figure'))
            task, solution = question_rows(q, topic['grade'], topic['title'], '', '')
            self.assertEqual(sheet, cells([short, *task]))
            self.assertEqual(key, cells([short, *solution]))
            self.assertEqual(self.questions[short], dict(mode=task[4], type=task[3], prompt=q['prompt'],
                             options=q.get('options', []), caption='', unit=task[11], figure='', audio=''))
            if q['type'] == 'choice':
                answer = 'ABCD'[q['correct']] + ' · ' + q['options'][q['correct']]
            elif q['type'] == 'number':
                answer = f"{q['value']:g} {q.get('unit', '')}".strip()
            else:
                answer = ' 或 '.join(q['accepted'])
            self.assertEqual(self.solutions[short], dict(answer=answer, feedback=q['feedback'], bankId=qid,
                             sections=sorted(self.direct[qid]), transcript=''))


if __name__ == '__main__':
    unittest.main()
