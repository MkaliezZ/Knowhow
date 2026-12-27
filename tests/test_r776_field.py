"""Validate the WJEC/FSC teaching resource without assigning pages to FSC web lessons."""
from hashlib import sha256
import json
import os
from pathlib import Path
import re
import unittest


ROOT = Path(__file__).resolve().parents[1]
LOCAL = os.getenv('R776_EVIDENCE')
PDF = 'https://www.eduqas.co.uk/media/ikad5hmy/glaciation-wjec-eduqas-nea.pdf'
MIRROR = 'https://www.wjec.co.uk/media/pfqioji2/glaciation-wjec-nea.pdf'
DIGEST = 'bf39d982bcb9d85a222ee82ae68e031f08657958fa9b592995d035283cba8319'
STANDARD = '1f3df5aca5c8d55e8528c6496ab76a7c8c8546424b80402c1f62d2ee88f8df9e'
# PDF leaf, curriculum clause, original anchor and indices of the two distinct editions.
GROUPS = {'V059': (3, '9.5', 'cross', 2, 4), 'V060': (5, '9.4', 'sketch', 3, 5)}


def load(path):
    return json.loads((ROOT / path).read_bytes())


def index(entries):
    return {r['id']: r for r in entries}


FIELD = load('handoff/R776/field.json')
CHECKS = index(FIELD['checks'])


class FieldReadings(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        geography = load('content/subjects/geography.json')
        cls.topics = index(geography['topics'])
        cls.questions = index(geography['questions'])
        cls.links = {(e['prerequisite'], e['unlocks']): e for e in geography['links']}
        cls.rules = load('content/standards/geography.json')['moe-senior-geography-2025']

    def test_guide_and_source_boundaries(self):
        self.assertEqual([r['id'] for r in FIELD['checks']], list(GROUPS))
        book = FIELD['guide']
        self.assertEqual((book['title'], book['name']),
                         ('Glaciated Landscapes', '英国 WJEC 与 Field Studies Council（地理野外实习拓展）'))
        self.assertEqual((book['url'], book['mirror'], book['sha256'], book['pages'], book['printed']),
                         (PDF, MIRROR, DIGEST, 8, None))
        self.assertIn('PDF 第 1 页', book['cover'])
        self.assertIn('PDF 第 4 页', book['context'])
        self.assertIn('geography-fieldwork.org', book['context'])
        self.assertIn('原网页', FIELD['scope'])
        for code, (leaf, section, _, _, _) in GROUPS.items():
            item = CHECKS[code]
            self.assertEqual((item['grade'], item['section']), (12, '高中选修9 · 地理野外实习 · ' + section))
            self.assertFalse(item['counts_as_original_page'])
            self.assertEqual((item['reference'], item['pdf'], item['printed']),
                             (PDF + f'#page={leaf}', leaf, None))
            self.assertIn(section, item['scope'])
            terms = ('Corrie Survey', 'Altitude', 'Width and Length', '高差') if code == 'V059' else (
                'Field Sketches and Photographs', '地形图', '地质图', '周围景观')
            for token in terms:
                self.assertIn(token, item['locator'])

    def test_existing_web_pairs_and_prerequisites(self):
        archived = index(load('handoff/R759/field.json')['checks'])
        pending = index(load('handoff/R775/remaining.json'))
        prerequisites = {'V059': 'geography.field-profile-chainage-elevation-and-vertical-exaggeration',
                         'V060': 'geography.landform-field-order-scale-and-profile'}
        for code, (_, _, anchor, old, _) in GROUPS.items():
            row = CHECKS[code]
            original = row['original']
            self.assertEqual(pending[code]['kind'], 'web')
            self.assertEqual(row['topic'], pending[code]['topic'])
            self.assertEqual(original, {k: archived[code]['original'][k] for k in original})
            self.assertEqual((original['pdf'], original['printed']), (None, None))
            self.assertEqual(original['url'], pending[code]['reference'])
            self.assertTrue(original['url'].endswith('/upland-landscapes/method/#' + anchor))
            topic = self.topics[row['topic']]
            edition = topic['editions'][old]
            self.assertEqual((edition['name'], edition['volume'], edition['reference']),
                             (pending[code]['edition'], pending[code]['volume'], original['url']))
            self.assertEqual(edition['diagnostic_questions'], original['questions'])
            self.assertNotEqual(edition['name'], FIELD['guide']['name'])
            self.assertEqual(self.links[prerequisites[code], topic['id']]['strength'], 'required')
            self.assertEqual(self.topics[prerequisites[code]]['subject'], '地理')

    def test_new_pairs_share_grade_and_clause_not_book(self):
        records = load('handoff/R776/alternates.json')
        std = FIELD['standard']
        self.assertEqual((std['id'], std['sha256'], std['pdf'], std['printed']),
                         ('moe-senior-geography-2025', STANDARD, 30, 27))
        for code, (leaf, _, _, _, pos) in GROUPS.items():
            row = CHECKS[code]
            topic = self.topics[row['topic']]
            alternate, = [p for p in records if p['id'] == code]
            rule, = [r for r in self.rules if r['section'] == row['section']]
            self.assertEqual((alternate['subject'], alternate['grade'], alternate['topic_grade'],
                              alternate['index'], alternate['printed'], alternate['leaf']),
                             ('地理', 12, 12, pos, None, leaf))
            self.assertEqual((topic['subject'], topic['grade'], topic['source']), ('地理', 12, std['id']))
            self.assertEqual((alternate['name'], alternate['volume']), (FIELD['guide']['name'], FIELD['guide']['title']))
            self.assertEqual(alternate['reader'], row['original']['url'])
            for k in ('topic', 'section', 'reference', 'questions'):
                self.assertEqual(alternate[k], row[k])
            book = topic['editions'][pos]
            for k in ('grade', 'name', 'volume', 'reference', 'unit', 'chapter', 'location', 'reader'):
                self.assertEqual(book[k], alternate[k])
            self.assertEqual(book['diagnostic_questions'], row['questions'])
            self.assertNotIn('印刷第', book['location'])
            self.assertEqual(alternate['standard'], std['id'])
            self.assertIn(topic['id'], rule['topics'])
            self.assertEqual((rule['printed_pages'], rule['reference']), ([27], std['url']))
            guide = alternate['sources'][0]
            self.assertEqual((guide['url'], guide['printed'], guide['pdf'], guide['sha256']),
                             (row['reference'], None, leaf, DIGEST))
            for k in ('url', 'sha256', 'printed', 'pdf'):
                self.assertEqual(alternate['standard_sources'][0][k], std[k])
            self.assertEqual(row['questions'], [f"{topic['id']}.r776-{code.lower()}-{part}"
                                                for part in ('basic', 'transfer')])
            for pair in (row['original']['questions'], row['questions']):
                for i, key in enumerate(pair):
                    self.assertEqual(rule['questions'].count(key), 1)
                    question = self.questions[key]
                    self.assertEqual((question['topic'], question['type'], bool(question.get('transfer'))),
                                     (topic['id'], 'choice', bool(i)))
                    if key in row['questions']:
                        self.assertTrue(question['textbook_only'])
                        self.assertEqual(len(set(question['options'])), 3)
                        self.assertTrue(question['feedback'] and question['hint'])

    def test_readings_and_answer_keys(self):
        height, width = (self.questions[k] for k in CHECKS['V059']['questions'])
        floor, base, top = map(int, re.findall(r'(\d+)米', height['prompt']))
        self.assertEqual((floor, base, top), (1180, 1210, 1530))
        self.assertEqual(height['options'][height['correct']], f'{top - base}米')
        self.assertNotEqual(top - floor, top - base)
        left, station, right, partial, difference = map(int, re.findall(r'(\d+)米', width['prompt']))
        self.assertEqual((left, station, right), (80, 210, 510))
        self.assertEqual((partial, difference), (right - station, station - left))
        correct = width['options'][width['correct']]
        self.assertIn(f'{right - left}米', correct)
        self.assertIn('甲、丙', correct)
        locate, interpret = (self.questions[k] for k in CHECKS['V060']['questions'])
        for term in ('西岸P', '朝东', '东岸', '陡壁Q'):
            self.assertIn(term, locate['prompt'])
        for term in ('站点P', '向东', 'Q', '关联草图和照片'):
            self.assertIn(term, locate['options'][locate['correct']])
        self.assertIn('只拍到脊的中段', interpret['prompt'])
        for term in ('视点', '照片范围', '横跨谷底', '推测', '待查沉积物'):
            self.assertIn(term, interpret['options'][interpret['correct']])

    @unittest.skipUnless(LOCAL, 'Set R776_EVIDENCE to the R776 local evidence folder')
    def test_local_files(self):
        root = Path(LOCAL)
        files = [(root / 'field/glaciation.pdf', DIGEST), (root / 'main/geography.pdf', STANDARD)]
        mirror = root / 'field/wjec.pdf'
        if mirror.exists():
            files.append((mirror, DIGEST))
        for filename, digest in files:
            with self.subTest(name=filename.name):
                data = filename.read_bytes()
                self.assertTrue(data.startswith(b'%PDF-'))
                self.assertEqual(sha256(data).hexdigest(), digest)


if __name__ == '__main__':
    unittest.main()
