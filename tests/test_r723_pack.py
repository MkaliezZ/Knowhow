"""Check the shipped textbook pack against the bank, its evidence and earlier selections."""
import json
from pathlib import Path
import runpy
import unittest
from zipfile import ZipFile

from archive_placements import before_r744_listening
from export_core_practice import answer, safe
from grade_nine_routes import CONTENT, read


ROOT = Path(__file__).resolve().parents[1]
BASE = ROOT / 'handoff/R722/Knowhow-R722-grades-1-9.zip'
HERE = ROOT / 'handoff/R723'
GRADES = HERE / 'Knowhow-R723-grades-1-9.zip'
VERIFY = runpy.run_path(str(HERE / 'verify.py'))
ROWS = VERIFY['rows']


class Pack(unittest.TestCase):
    def test_cards_keys_and_grade_overlap(self):
        VERIFY['verify'](VERIFY['PACK'], GRADES)

    def test_preserved_main_and_page_pairs(self):
        with ZipFile(BASE) as before, ZipFile(GRADES) as after:
            names = [n for n in before.namelist()
                     if n.endswith(('/题目.csv', '/答案.csv', '/同页选练.csv'))]
            self.assertEqual(len(names), 54)
            for name in names:
                self.assertEqual(before.read(name), after.read(name), name)

    def test_english_activities(self):
        activities = json.loads((HERE / 'english-activities.json').read_bytes())
        entries = {r['section']: set(r['topics']) for r in read('standards/english.json')['en-comp-2025']}
        self.assertEqual(len({r['index'] for r in activities}), 13)
        prompts = set()
        for row in activities:
            lesson = row['lesson']
            self.assertIn(lesson['topic'], entries[row['section']])
            self.assertEqual(lesson['topic'], row['topic'])
            self.assertRegex(row['reference'], r'^https://.+/image/\d+[.]jpg$')
            self.assertRegex(row['sha256'], r'^[a-f0-9]{64}$')
            self.assertIn(row['original']['grade'], (7, 8, 9))
            for task in (lesson['basic'], lesson['transfer']):
                prompts.add(task['prompt'])
                self.assertTrue(task['answer'].strip() and task['explanation'].strip())
        self.assertEqual(len(prompts), 26)

    def test_answers_and_media_from_bank(self):
        history = read('question-history.json')
        with ZipFile(VERIFY['PACK']) as z:
            tasks = {r[1]: r for r in ROWS(z, 'student/题目') if not r[1].startswith('R723-')}
            answers = {r[1]: r for r in ROWS(z, 'teacher/答案')}
            seen = set()
            for path in [CONTENT / 'curriculum.json', *sorted((CONTENT / 'subjects').glob('math*.json')),
                         *sorted((CONTENT / 'subjects').glob('english*.json'))]:
                for q in json.loads(path.read_bytes())['questions']:
                    key = q['id']
                    if key not in tasks:
                        continue
                    if key.startswith('english.rewrite-interview-as-third-person-profile.fltrp54-g6-upper-school-days-'):
                        # R724 clarified the speaker and time frame. Check the text that shipped.
                        old = history[key][0]
                        self.assertEqual(q, dict(old, prompt=q['prompt'], hint=q['hint']))
                        q = old
                    q = before_r744_listening(q)
                    seen.add(key)
                    row = tasks[key]
                    self.assertEqual(row[7], safe(q['prompt']), key)
                    self.assertEqual(answers[key][4:9], [str(safe(x)) for x in answer(q)], key)
                    self.assertEqual(answers[key][-2:], [safe(q['hint']), safe(q['feedback'])], key)
                    if q.get('audio'):
                        self.assertEqual(z.read('student/' + row[15]), (CONTENT / 'audio' / q['audio']).read_bytes())
            self.assertEqual(len(seen), 6345)


if __name__ == '__main__':
    unittest.main()
