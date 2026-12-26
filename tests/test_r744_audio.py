"""Verify all grade-book recordings, teacher references and the R744 listening corrections."""
from array import array
from collections import Counter
import csv
from hashlib import sha256
import io
import json
from pathlib import Path
import runpy
import sys
import unittest
from urllib.parse import quote
import wave
from zipfile import ZipFile

from export_core_practice import listening_scripts

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R744'
CURRENT = HERE / 'Knowhow-R744-grades-1-9.zip'
PREVIOUS = HERE.parent / 'R743/Knowhow-R743-grades-1-9.zip'
AUDIO = ROOT / 'content/audio'
REVISION = 'b602b898660e121a6785e5098ff6b8033709ca99'
# R743 rows sorted by original ID with grade, role, WAV name, exact file digest and script.
PAIRING = 'cc6e5313641f03e79e8a2444b1a3d563de7ec5ae2052b0e04ede17a941abebe8'


def worksheets(path):
    def read(folder, sheet):
        with io.TextIOWrapper(z.open(folder + sheet + '.csv'), encoding='utf-8-sig', newline='') as f:
            yield from csv.DictReader(f)

    items = {}
    with ZipFile(path) as z:
        for grade in range(1, 10):
            root = f'grade-{grade}/英语/'
            questions = {r['题号']: r for r in read(root, 'student/题目') if r['录音']}
            for answer in read(root, 'teacher/答案'):
                qid = answer['题号']
                if qid in questions:
                    if qid in items:
                        raise ValueError(qid)
                    items[qid] = (grade, questions.pop(qid), answer)
            if questions:
                raise ValueError(f'Missing listening answers in {root}')
    return items


class ListeningGuide(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        module = runpy.run_path(str(HERE / 'audio.py'))
        cls.clips = module['load_audio'](CURRENT)
        cls.sheets = worksheets(CURRENT)
        cls.teacher = module['teacher_files'](cls.clips)['teacher/听力对照.csv']

    def test_all_teacher_rows(self):
        self.assertEqual(self.clips.keys(), self.sheets.keys())
        self.assertEqual(len(self.clips), 793)
        self.assertTrue(self.teacher.startswith(b'\xef\xbb\xbf'))
        rows = list(csv.DictReader(io.StringIO(self.teacher.decode('utf-8-sig'))))
        self.assertCountEqual([r['题号'] for r in rows], list(self.sheets))
        self.assertEqual(Counter(int(r['主年级']) for r in rows),
                         dict(enumerate((34, 102, 78, 109, 94, 72, 147, 101, 56), 1)))
        self.assertEqual(Counter(r['任务'] for r in rows), {'基础': 398, '迁移': 395})
        self.assertEqual(Counter(r['文本依据'] for r in rows),
                         {'录音来源文档': 640, '录音转写稿': 151, '非语音提示音': 2})
        self.assertEqual(len({r['知识点编号'] for r in rows}), 368)
        self.assertEqual(Counter(Counter(r['录音'] for r in rows).values()), {1: 777, 2: 8})
        scripts = listening_scripts(ROOT / 'content')
        with (AUDIO / 'english-listening-notes.csv').open(encoding='utf-8-sig', newline='') as f:
            notes = {r['文件']: r for r in csv.DictReader(f)}
        manifest, rates, frames, seen = [], Counter(), Counter(), set()
        for row in rows:
            qid = row['题号']
            grade, question, answer = self.sheets[qid]
            clip = self.clips[qid]
            name, digest = clip['name'], clip['sha256']
            self.assertEqual(question['录音'], f'https://raw.githubusercontent.com/MkaliezZ/Knowhow/'
                                              f'{REVISION}/content/audio/{quote(name)}')
            self.assertNotEqual(name in scripts, name in notes)
            if name in notes:
                note = notes[name]
                self.assertEqual(note['SHA256'], digest)
                kind, text, source = note['依据'], note['文本'], 'content/audio/english-listening-notes.csv'
            else:
                kind, text, source = '录音来源文档', scripts[name], 'content/audio/AUDIO-SOURCES.md'
            self.assertEqual((clip['text'], clip['source']), (text, source))
            self.assertEqual((row['主年级'], row['任务'], row['知识点编号'], row['知识点']),
                             (str(grade), question['任务'], question['知识点编号'], answer['知识点']))
            self.assertEqual((row['文本依据'], row['原文、转写稿或声音说明'], row['文字出处']),
                             (kind, text, source))
            self.assertEqual((row['录音'], row['原文件名'], row['SHA-256'], float(row['时长（秒）'])),
                             (f'../student/audio/{digest[:16]}.wav', name, digest, clip['seconds']))
            for field in ('正确选项', '参考答案', '解析'):
                self.assertEqual(row[field], answer[field], qid)
            manifest.append([qid, grade, question['任务'], name, digest, text])
            if name in seen:
                continue
            seen.add(name)
            path = AUDIO / name
            self.assertEqual(sha256(path.read_bytes()).hexdigest(), digest)
            with wave.open(str(path), 'rb') as wav:
                count, rate = wav.getnframes(), wav.getframerate()
                self.assertEqual(clip['seconds'], round(count / rate, 3))
                rates[rate] += 1
                frames[rate] += count
        self.assertEqual(rates, {22050: 643, 16000: 142})
        self.assertEqual(frames, {22050: 92218347, 16000: 13043616})
        encoded = json.dumps(sorted(manifest), ensure_ascii=False, separators=(',', ':')).encode()
        self.assertEqual(sha256(encoded).hexdigest(), PAIRING)

    def test_exact_text_changes(self):
        earlier = worksheets(PREVIOUS)
        edits = json.loads((HERE / 'listening.json').read_bytes())
        self.assertEqual(earlier.keys(), self.sheets.keys())
        self.assertEqual(Counter(e['grade'] for e in edits.values()), {3: 1, 4: 2, 5: 1, 6: 3, 7: 5, 8: 3, 9: 5})
        self.assertEqual(Counter(field for e in edits.values() for field in e['after']),
                         {'prompt': 15, 'options': 7, 'feedback': 6, 'hint': 4})

        def fields(question, answer):
            return dict(prompt=question['题干'], hint=answer['提示'], feedback=answer['解析'],
                        options=[question[k] for k in 'ABCD' if question[k]])

        changed = set()
        for qid, (grade, question, answer) in self.sheets.items():
            old_grade, original, key = earlier[qid]
            self.assertEqual(old_grade, grade)
            self.assertEqual(key['正确选项'], answer['正确选项'])
            self.assertEqual(original['录音'].rsplit('/', 1)[1], question['录音'].rsplit('/', 1)[1])
            before, after = fields(original, key), fields(question, answer)
            diff = {k for k in before if before[k] != after[k]}
            if diff:
                changed.add(qid)
                change = edits[qid]
                self.assertEqual(change['before'], {k: before[k] for k in diff})
                self.assertEqual(change['after'], {k: after[k] for k in diff})
                self.assertEqual(change['grade'], grade)
                self.assertEqual(change['transcript'], self.clips[qid]['text'])
        self.assertEqual(changed, edits.keys())

    def test_nonverbal_cues(self):
        """Check the two sound descriptions against the tempo and amplitude of the PCM bursts."""
        cues = [r for r in csv.DictReader(io.StringIO(self.teacher.decode('utf-8-sig')))
                if r['文本依据'] == '非语音提示音']
        self.assertEqual(len(cues), 2)
        for row in cues:
            with wave.open(str(AUDIO / row['原文件名']), 'rb') as wav:
                samples = array('h', wav.readframes(wav.getnframes()))
                window = wav.getframerate() // 100
            if sys.byteorder != 'little':
                samples.byteswap()
            starts, levels = [], []
            active = False
            for pos in range(0, len(samples), window):
                peak = max(map(abs, samples[pos:pos + window]))
                if peak > 128:
                    if not active:
                        starts.append(pos)
                        levels.append(peak)
                    levels[-1] = max(levels[-1], peak)
                active = peak > 128
            self.assertEqual(len(starts), 8)
            first, second = starts[3] - starts[0], starts[7] - starts[4]
            if row['任务'] == '基础':
                self.assertGreater(second, first * 2)
                self.assertLessEqual(max(levels) - min(levels), 2)
                self.assertIn('间隔更长', row['原文、转写稿或声音说明'])
            else:
                self.assertLessEqual(abs(first - second), window)
                self.assertGreater(min(levels[4:]), 3 * max(levels[:4]))
                self.assertIn('较响', row['原文、转写稿或声音说明'])


if __name__ == '__main__':
    unittest.main()
