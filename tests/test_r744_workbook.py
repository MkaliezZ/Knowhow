"""Compare each printed prompt and teacher solution with the bank and approved extension."""
from collections import Counter
from hashlib import file_digest, sha256
import json
from pathlib import Path
import re
import unittest
from zipfile import ZipFile

from export_core_practice import answer, figure_svg
from r811_archive import ERRATUM, historical_question

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R744'
PACK = HERE / 'Knowhow-R744-handoff.zip'


def load(z, path, name):
    raw = z.read(path).decode()
    if not raw.startswith('window.' + name + '=') or not raw.endswith(';\n'):
        raise ValueError(path)
    return json.loads(raw.partition('=')[2][:-2])


class Workbook(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.z = ZipFile(PACK)
        cls.addClassCleanup(cls.z.close)
        cls.state = json.loads((HERE/'state.json').read_bytes())
        cls.public = load(cls.z, 'student/data.js', 'PRACTICE')
        cls.guide = load(cls.z, 'teacher/guide.js', 'GUIDE')
        cls.media = load(cls.z, 'student/media.js', 'MEDIA')

    def test_distribution(self):
        for name, key in [(PACK, 'sha256'), (HERE/'Knowhow-R744-grades-1-9.zip', 'grades_sha256')]:
            with name.open('rb') as stream:
                self.assertEqual(file_digest(stream, 'sha256').hexdigest(), self.state[key])
        hashes = json.loads(self.z.read('sha256.json'))
        self.assertCountEqual(self.z.namelist(), [*hashes, 'sha256.json'])
        for path, digest in hashes.items():
            self.assertFalse(path.startswith('/') or '..' in path.split('/'))
            self.assertEqual(sha256(self.z.read(path)).hexdigest(), digest, path)
        for name in ('practice.css', 'practice.js'):
            self.assertEqual(self.z.read('student/' + name), (HERE/name).read_bytes())
        self.assertEqual(set(self.public), {'cards', 'questions'})
        self.assertEqual(set(self.guide), {'info', 'solutions'})
        self.assertNotIn(b'teacher/', self.z.read('student/练习.html'))
        self.assertIn(b'teacher/guide.js', self.z.read('index.html'))
        self.assertFalse(any(f.startswith('student/') and not
                             (f in ('student/data.js', 'student/media.js', 'student/练习.html',
                                    'student/practice.css', 'student/practice.js')
                              or re.fullmatch(r'student/figures/Q[0-9]{5}\.svg', f))
                             for f in self.z.namelist()))

    def test_all_cards_have_only_required_fields(self):
        cards, questions = self.public['cards'], self.public['questions']
        meta = self.guide['info']
        self.assertEqual(cards.keys(), meta.keys())
        self.assertEqual(Counter(c[0] for c in cards), {'E':5291, 'M':4310, 'X':2128, 'V':21, 'L':793})
        used = set()
        for code, card in cards.items():
            fields = {'pair', 'grade', 'subject'}
            if code[0] in 'ME':
                fields.add('peers')
            if 'rubric' in meta[code]:
                fields.add('activity')
            if code == 'V241':
                fields.add('compare')
            self.assertEqual(card.keys(), fields, code)
            self.assertEqual(len(card['pair']), 1 if code.startswith('L') else 2)
            for pair in [card['pair']] + ([card['compare']] if code == 'V241' else []):
                used.update(pair)
                if code.startswith('L'):
                    self.assertIn('audio', questions[pair[0]])
                else:
                    self.assertEqual([questions[k]['mode'] for k in pair], ['基础', '迁移'], code)
            self.assertTrue(meta[code]['title'].strip(), code)
        self.assertEqual(used, questions.keys())
        self.assertEqual(used, self.guide['solutions'].keys())
        self.assertEqual(len(used), self.state['questions'])

    def test_every_prompt_answer_and_recording(self):
        by_id = {a['id']: n for n, a in self.guide['solutions'].items()}
        self.assertEqual(len(by_id), len(self.public['questions']))
        self.assertEqual(by_id[ERRATUM['question']], ERRATUM['code'])
        sounds, figures = set(), set()
        content = ROOT/'content'
        paths = [content/'curriculum.json', *sorted((content/'subjects').glob('*.json')), HERE/'privacy.json']
        seen = set()
        for path in paths:
            for q in json.loads(path.read_bytes())['questions']:
                key = q['id']
                if key not in by_id:
                    continue
                self.assertNotIn(key, seen)
                seen.add(key)
                num = by_id[key]
                self.assertFalse(q.get('preview'), key)
                if key == ERRATUM['question']:
                    self.assertIn('x(5−x)＝4', q['prompt'])
                    roots = [x for x in (1, 4) if x * (5 - x) == 4 and x > 5 - x > 0]
                    self.assertEqual(roots, [int(q['options'][q['correct']])])
                    q = historical_question(q)
                task = dict(mode='迁移' if q.get('transfer') else '基础', prompt=q['prompt'])
                letter, expected, unit, tol, _ = answer(q)
                if letter:
                    expected = letter + ' · ' + expected
                    task['options'] = q['options']
                elif q['type'] == 'text':
                    expected = ' 或 '.join(json.loads(expected)) + ('（区分大小写）' if q.get('case_sensitive') else '')
                else:
                    task['unit'] = unit
                    expected = f'{expected} {unit}'.strip() + (f'（允许绝对误差 {tol}）' if tol else '')
                if q.get('figure'):
                    path_svg = 'figures/' + num + '.svg'
                    figures.add(path_svg)
                    task.update(figure=path_svg, caption=q['figure']['caption'])
                    self.assertEqual(self.z.read('student/'+path_svg), figure_svg(q['figure']))
                solution = self.guide['solutions'][num]
                if q.get('audio'):
                    wav = q['audio']
                    dig = sha256((content/'audio'/wav).read_bytes()).hexdigest()
                    task['audio'] = 'audio/' + dig[:16] + '.wav'
                    sounds.add(task['audio'])
                    self.assertTrue(solution['transcript'].strip())
                    self.assertTrue(self.media[task['audio']].endswith('/'+self.state['baseline']+'/content/audio/'+wav))
                self.assertEqual(self.public['questions'][num], task, key)
                self.assertEqual(solution['answer'], expected, key)
                self.assertEqual(solution['hint'], q['hint'], key)
                self.assertEqual(solution['feedback'], q['feedback'], key)
        self.assertEqual(seen, by_id.keys())
        self.assertEqual(sounds, self.media.keys())
        self.assertEqual(len(sounds), 785 + 2)
        self.assertEqual(len(figures), self.state['images'])


if __name__ == '__main__':
    unittest.main()
