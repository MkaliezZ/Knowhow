import json
from pathlib import Path
import unittest
from urllib.parse import parse_qs, urlsplit

ROOT = Path(__file__).resolve().parents[1]


def read(path):
    return json.loads((ROOT / path).read_bytes())


class GradeThreeEnglish(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.pages = read('handoff/R660/pages.json')
        cls.topics, cls.questions, cls.links, cls.standards = {}, {}, [], {}
        for subject in ('math', 'english'):
            cls.standards.update(read(f'content/standards/{subject}.json'))
        for filename in ('math', 'english-primary'):
            pack = read(f'content/subjects/{filename}.json')
            cls.topics.update((t['id'], t) for t in pack['topics'])
            cls.questions.update((q['id'], q) for q in pack['questions'])
            cls.links.extend(pack['links'])

    def test_sources_and_grade(self):
        original = {r['book']: r for r in read('handoff/R658/review.json') if r['subject'] == '英语' and r['stage'] == '小学'}
        self.assertEqual({p['book'] for p in self.pages}, set(original))
        self.assertEqual(len(self.pages), 75)
        self.assertEqual(len({q for p in self.pages for q in p['questions']}), 52)
        for p in self.pages:
            with self.subTest(book=p['book']):
                for field, value in original[p['book']].items():
                    if p['book'].startswith('a77ccfa5-') and field in ('slide', 'reference', 'sha256', 'observation'):
                        self.assertEqual((p['slide'], p['printed']), (11, 6))
                        self.assertTrue(p['reference'].endswith('/11.jpg'))
                    elif field == 'volume':
                        self.assertEqual(p[field], {3: '三年级', 4: '四年级'}[p['grade']] + value)
                    else:
                        self.assertEqual(p[field], value)
                t = self.topics[p['topic']]
                self.assertEqual((t['grade'], t['band'], t['subject']), (p['grade'], '小学', p['subject']))
                entry, = [e for e in t['editions'] if e['reference'] == p['reference']]
                self.assertEqual(parse_qs(urlsplit(entry['reader']).query)['contentId'], [p['book']])
                self.assertEqual('五四' in entry['name'], '五•四' in p['stage'])
                for field in ('name', 'volume', 'grade'):
                    self.assertEqual(entry[field], p[field])
                self.assertTrue(entry['location'].startswith(
                    f"印刷第 {p['printed']} 页（国家平台第 {p['slide']} 图，本册原图）"))
                ids = p['questions']
                self.assertEqual(entry['diagnostic_questions'], ids)
                self.assertEqual([(self.questions[q]['topic'], self.questions[q].get('transfer', False))
                                  for q in ids], [(p['topic'], False), (p['topic'], True)])
                self.assertTrue(p['section'].startswith('一级 '))
                self.assertTrue(any(r['section'] == p['section'] and p['topic'] in r['topics']
                                    and set(ids) <= set(r['questions']) for r in self.standards[p['standard']]))

    def test_new_pairs_and_links(self):
        new = {q for p in self.pages if p['new'] for q in p['questions']}
        self.assertEqual(len(new), 32)
        self.assertEqual(new, {q for q in self.questions if '.r660.' in q})
        topics = {self.questions[q]['topic'] for q in new}
        self.assertEqual(len(topics), 16)
        for key in topics:
            peers = {l['prerequisite'].split('.')[0] for l in self.links if l['unlocks'] == key}
            self.assertTrue({key.split('.')[0], 'chinese'} <= peers)

    def test_previous_export_and_companion_media(self):
        import csv
        import io
        from zipfile import ZipFile
        with ZipFile(ROOT / 'handoff/R659/Knowhow-R659-handoff.zip') as previous:
            with previous.open('review/smartedu.csv') as f:
                target = {r[0] for r in csv.reader(io.TextIOWrapper(f, encoding='utf-8-sig'))
                          if r[1] == '英语' and r[4] == '三年级' and r[7] == '0'}
        self.assertEqual({p['book'] for p in self.pages}, target)
        self.assertEqual(len({p['reference'] for p in self.pages}), 75)
        self.assertEqual(sum(p['book'] not in p['reference'] for p in self.pages), 3)
        audio = {self.questions[k]['audio'] for p in self.pages for k in p['questions']
                 if self.questions[k].get('audio')}
        self.assertEqual(len(audio), 2)

    def test_choices_stay_distinct_after_answer_normalization(self):
        import unicodedata
        for key, question in self.questions.items():
            if '.r660.' not in key:
                continue
            with self.subTest(question=key):
                options = question['options']
                normalized = {''.join(unicodedata.normalize('NFKC', s).lower().split()).replace('−', '-')
                              for s in options}
                self.assertNotIn('', normalized)
                self.assertEqual(len(normalized), len(options))
                self.assertIn(question['correct'], range(len(options)))
