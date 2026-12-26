"""Check the main English listening pairs against both R743 exports and local PCM files."""
from array import array
from collections import Counter
import csv
from hashlib import sha256
import io
import json
import sys
import unittest
import wave
from zipfile import ZipFile

from export_core_practice import listening_scripts
from grade_nine_routes import CONTENT


HERE = CONTENT.parent / 'handoff/R743'
# Ordered rows of group, role (0 basic, 1 transfer), bank ID, WAV name, digest and transcript.
# This freezes the reviewed pairing independently of any changes to prompts or explanations.
PAIRING = 'c7c70c778da3d60f7d136e1f80b5312eeb1c7760ee041eb7abeaebde6863ef5b'
RATE = 22_050


def records(archive, name):
    with io.TextIOWrapper(archive.open(name), encoding='utf-8-sig', newline='') as stream:
        yield from csv.DictReader(stream)


class EnglishListening(unittest.TestCase):
    def check_pcm(self, data):
        """Screen structural damage and sustained full-scale plateaus, not pronunciation."""
        self.assertEqual((data[:4], data[8:12]), (b'RIFF', b'WAVE'))
        self.assertEqual(int.from_bytes(data[4:8], 'little') + 8, len(data))
        with wave.open(io.BytesIO(data), 'rb') as wav:
            self.assertEqual((wav.getcomptype(), wav.getnchannels(), wav.getsampwidth(),
                              wav.getframerate()), ('NONE', 1, 2, RATE))
            frames = wav.getnframes()
            self.assertGreater(frames, 0)
            pcm = wav.readframes(frames + 1)
            self.assertEqual(len(pcm), frames * 2)
            self.assertEqual(wav.readframes(1), b'')
        samples = array('h', pcm)
        if sys.byteorder != 'little':
            samples.byteswap()
        # Require a varying signal. In these files the last 10 ms are quiet.
        self.assertGreater(max(samples) - min(samples), 1024)
        self.assertLess(max(map(abs, samples[-RATE // 100:])), 1024)
        hits = 0
        for i, value in enumerate(samples):
            if value in (-32768, 32767):
                hits += 1
                if i:
                    self.assertNotEqual(value, samples[i - 1], f'full-scale plateau at frame {i}')
        return frames, hits

    def test_primary_clips(self):
        scripts = listening_scripts(CONTENT)
        with (CONTENT / 'audio/english-listening-notes.csv').open(encoding='utf-8-sig', newline='') as f:
            notes = {r['文件']: r for r in csv.DictReader(f)}
        manifest, lengths, hits = [], [], []
        roles = Counter()
        with ZipFile(HERE / 'Knowhow-R743-handoff.zip') as book:
            selected = {r['组号']: r for r in records(book, 'teacher/教材与课标.csv')
                        if r['组号'].startswith('E')}
            self.assertEqual(set(selected), {f'E{i:04}' for i in range(1, 190)})
            wanted = {r[k] for r in selected.values() for k in ('基础题', '迁移题')}
            self.assertEqual(len(wanted), 378)
            clips = {r['题库题号']: r for r in records(book, 'teacher/录音.csv') if r['题库题号'] in wanted}
            with ZipFile(HERE / 'Knowhow-R743-grades-1-9.zip') as grades:
                items = {r['题号']: r for g in (3, 4, 5, 7, 8)
                         for r in records(grades, f'grade-{g}/英语/student/题目.csv') if r['题号'] in wanted}
            self.assertEqual(items.keys(), wanted)
            self.assertEqual(clips.keys(), {qid for qid, item in items.items() if item['录音']})
            for code, row in sorted(selected.items()):
                for index, role in enumerate(('基础', '迁移')):
                    qid = row[role + '题']
                    if qid not in clips:
                        continue
                    with self.subTest(code=code, role=role, qid=qid):
                        item, clip = items[qid], clips[qid]
                        self.assertEqual((item['主年级'], item['知识点编号'], item['任务'], item['题型']),
                                         (row['主年级'], row['知识点编号'], role, '单选'))
                        name = item['录音'].rsplit('/', 1)[-1]
                        self.assertRegex(name, r'^english-[\w.-]+\.wav$')
                        data = (CONTENT / 'audio' / name).read_bytes()
                        digest = sha256(data).hexdigest()
                        self.assertEqual(clip['SHA-256'], digest)
                        path = f'student/audio/{digest[:16]}.wav'
                        self.assertEqual(clip['录音'], '../' + path)
                        self.assertEqual(book.read(path), data)
                        self.assertNotEqual(name in scripts, name in notes)
                        if name in notes:
                            self.assertEqual((code, notes[name]['依据'], notes[name]['SHA256']),
                                             ('E0027', '录音转写稿', digest))
                            text = notes[name]['文本']
                        else:
                            text = scripts[name]
                        self.assertTrue(text.strip())
                        self.assertEqual(clip['原文'], text)
                        frames, peaks = self.check_pcm(data)
                        lengths.append(frames)
                        hits.append(peaks)
                        roles[role, name in notes] += 1
                        manifest.append([code, index, qid, name, digest, text])
        self.assertEqual(roles, {('基础', False): 31, ('迁移', False): 32,
                                 ('基础', True): 1, ('迁移', True): 1})
        self.assertEqual(len({m[0] for m in manifest}), 33)
        self.assertEqual(len({m[4] for m in manifest}), 65)
        self.assertEqual(sum(lengths), 6_893_318)  # 312.622 s at 22,050 frames/s
        self.assertEqual((sum(bool(n) for n in hits), sum(hits), max(hits)), (30, 94, 4))
        encoded = json.dumps(manifest, ensure_ascii=False, separators=(',', ':')).encode()
        self.assertEqual(sha256(encoded).hexdigest(), PAIRING)


if __name__ == '__main__':
    unittest.main()
