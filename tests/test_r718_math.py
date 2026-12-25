"""R718 math. Validate the graph and printed-page evidence without network access."""
from collections import Counter
import csv
import hashlib
import json
import unittest

from export_grade_practice import standard_rows, volume_page
from grade_nine_routes import CONTENT, read


RECORD = CONTENT.parent / 'handoff' / 'R718'
# Each key is the physical volume and the printed page, independent of catalog aliases.
PAGES = {
    ('三年级上册', 37): '430477840631d05ca4145e2add431e6a75430a7885af6cd7ab2b5b749a508ccd',
    ('三年级下册', 55): 'fa5421f856ff8eb9d45e4872ea8ce7bc05849f27448e8afbfea21185c4a34999',
    ('四年级上册', 34): 'e753f0c9cb498427c19e60b9d8dbcb46bdea0c08348d22fc01f3903c08adf836',
    ('五年级上册', 56): 'd0670084af672c1505460eec06b5e216acccdd5e63dab34e39df069afc527d58',
    ('五年级上册', 113): '2b65d5accbc4c2df57acdccca014412168d33d5448bffde373e952529023e5a4',
    ('六年级下册', 105): '58780533c9db2ba2548d24ad1453916570a4479d55d4539140d67ed1f638ec82',
}


class GradeMath(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.new = read(RECORD / 'math.json')
        cls.pairs = read(RECORD / 'pairs.json')
        cls.lessons = cls.new + cls.pairs
        graph = read('subjects/math.json')
        cls.topics = {t['id']: t for t in graph['topics']}
        cls.questions = {q['id']: q for q in graph['questions']}
        cls.links = {(e['prerequisite'], e['unlocks']): e for e in graph['links']}
        cross = {p['cross'] for p in cls.lessons}
        for subject in ('chinese', 'english-primary'):
            cls.topics.update((t['id'], t) for t in read(f'subjects/{subject}.json')['topics']
                              if t['id'] in cross)
        routes = {p['topic']: ('数学',) for p in cls.lessons}
        selected = {i: cls.questions[i] for p in cls.lessons for i in p['diagnostic_questions']}
        cls.proof = standard_rows(selected, routes)
        with (CONTENT / 'textbooks/smartedu-core-493379552.csv').open(encoding='utf-8-sig') as f:
            cls.books = {r[0]: r[1:6] for r in csv.reader(f)}

    def test_append_six_unique_worksheets_after_r717(self):
        volume = read('practice/volume-pairs.json')
        old = json.dumps(volume[:36], ensure_ascii=False, sort_keys=True).encode()
        self.assertEqual(hashlib.sha256(old).hexdigest(),
                         '3f878377f166ec34472299913afabf815bc64f5f68e33d66d76571983520b440')
        self.assertEqual(len(self.pairs), 6)
        self.assertCountEqual([(p['volume'], p['printed']) for p in self.pairs], PAGES.keys())
        self.assertEqual(volume[36:42], [{k: p[k] for k in volume[0]} for p in self.pairs])
        # Distinct pages can share a topic and grade. Each worksheet question is used once.
        ids = [qid for p in volume[:42] for qid in p['diagnostic_questions']]
        self.assertEqual(len(ids), 84)
        counts = Counter(qid for p in volume for qid in p['diagnostic_questions'])
        self.assertEqual(len(set(ids)), 84)
        self.assertTrue(all(counts[qid] == 1 for qid in ids))

    def test_old_selection_and_main_grade_stay_available(self):
        self.assertEqual([p['grade'] for p in self.new], [3, 4, 5, 6])
        reused = []
        for p in self.pairs:
            topic = self.topics[p['topic']]
            self.assertLess(p['grade'], topic['grade'])
            self.assertEqual(p['topic_grade'], topic['grade'])
            self.assertTrue(any(e.get('grade', topic['grade']) == topic['grade']
                                and e.get('diagnostic_questions') for e in topic['editions']))
            for qid in p['previous']:
                self.assertEqual(self.questions[qid]['topic'], p['topic'])
                if qid in p['diagnostic_questions']:
                    reused.append((p['printed'], qid))
        self.assertEqual(reused, [(105, self.pairs[-1]['previous'][0])])

    def test_page_and_curriculum_identity(self):
        pages = {}
        for p in self.lessons:
            topic = self.topics[p['topic']]
            self.assertEqual((p['subject'], p['title']), (topic['subject'], topic['title']))
            grade, printed = p['grade'], p['printed']
            self.assertEqual(topic['grade'], p.get('topic_grade', grade))
            self.assertTrue(p['section'].startswith('第二学段' if grade < 5 else '第三学段'))
            edition = volume_page(p, topic, self.questions, self.proof)
            for field in ('grade', 'unit', 'volume', 'chapter', 'location', 'reference'):
                self.assertEqual(edition[field], p[field])
            names = p['editions'] if 'editions' in p else [p['edition']]
            self.assertEqual(edition['name'].split('／'), names)
            self.assertCountEqual(names, ['人教版（旧版）', '人教版（2011课标）']
                                  if grade == 6 else ['人教版（2022课标）'])
            key = (p['volume'], printed)
            self.assertEqual(p['sha256'], PAGES[key])
            self.assertEqual(pages.setdefault(key, p['reference']), p['reference'])
            uid = p['reference'].split('/assets/')[1].split('.t/')[0]
            self.assertIn('contentId=' + uid, edition['reader'])
            self.assertEqual(self.books[uid], ['数学', '小学', '人教版', p['volume'][:3], p['volume'][3:]])
            self.assertTrue(p['reference'].endswith(f'/image/{printed + 5}.jpg'))
            self.assertIn(f'第{printed}页', p['chapter'])
            prefix = f'印刷第 {printed} 页'
            if grade == 6:
                # The two names of the older volume use the same location parser in Rust.
                self.assertTrue(p['location'].startswith(prefix + ' · '))
                self.assertIn(f'国家平台第 {printed + 5} 图', p['location'])
            else:
                self.assertTrue(p['location'].startswith(prefix + f'（国家平台第 {printed + 5} 图）'))
        self.assertEqual(set(pages), set(PAGES))

    def test_reasons_and_question_roles(self):
        ids, subjects = set(), Counter()
        for p in self.lessons:
            for name in ('same', 'cross'):
                peer = self.topics[p[name]]
                subjects[peer['subject']] += 1
                self.assertEqual(peer['subject'] == '数学', name == 'same')
                self.assertLessEqual(peer['grade'], p['grade'])
                link = self.links[p[name], p['topic']]
                self.assertEqual(link['strength'], 'helpful')
                self.assertTrue(link['reason'].strip())
            for n, qid in enumerate(p['diagnostic_questions']):
                q = self.questions[qid]
                self.assertEqual((q['topic'], q['transfer']), (p['topic'], bool(n)))
                self.assertEqual(len(set(q['options'])), 3)
                self.assertTrue(q['hint'].strip() and q['feedback'].strip())
                if qid not in p.get('previous', []):
                    self.assertEqual(bool(q.get('textbook_only')), 'previous' in p)
                    ids.add(qid)
        self.assertEqual(subjects, {'数学': 10, '语文': 7, '英语': 3})
        self.assertEqual(len(ids), 19)

    def test_solutions_and_grade_appropriate_language(self):
        expected = [
            ('50 克', '700 克'), ('270°', '235°'), ('2 种', '两枚同面时小文赢，不同面时小军赢。'),
            ('750 人次', '同比增长 10%，环比下降 12%。'),
            ('还要查两把秤的一斤各合多少克。', '乙摊多卖 100 克。'),
            ('甲图大 1 平方厘米。', '7 平方厘米'), ('55°', '把射线画在原角里面，仍与这条边成 30°。'),
            ('7', '只可以填卡二。'), ('蓝色', '2 格'), ('480千克', '4.8 千克'),
        ]
        for p, answers in zip(self.lessons, expected, strict=True):
            for qid, answer in zip(p['diagnostic_questions'], answers, strict=True):
                q = self.questions[qid]
                self.assertEqual(q['options'][q['correct']], answer)
                text = ''.join([q['prompt'], *q['options'], q['hint'], q['feedback']])
                self.assertNotRegex(text, '实数|离散|横轴|圆心角|半平面|人千米|车千米|上界|下界|∠[A-Z]')


if __name__ == '__main__':
    unittest.main()
