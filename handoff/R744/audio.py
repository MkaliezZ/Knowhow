"""Resolve the grade worksheets' English recordings and export the teacher's listening key."""
from collections import Counter
import csv
from functools import cache
from hashlib import sha256
import io
import json
from pathlib import Path
import re
import sys
from urllib.parse import quote
import wave
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
CONTENT = ROOT / 'content'
AUDIO = CONTENT / 'audio'
PREVIOUS = HERE.parent / 'R743/Knowhow-R743-grades-1-9.zip'
SCRIPTS = 'content/audio/AUDIO-SOURCES.md'
NOTES = 'content/audio/english-listening-notes.csv'
sys.path.insert(0, str(ROOT / 'tests'))
from export_core_practice import listening_scripts, question_rows, safe


def require(condition, key):
    if not condition:
        raise ValueError(f'R744 听力核对失败 · {key}')


def records(z, path):
    with io.TextIOWrapper(z.open(path), encoding='utf-8-sig', newline='') as f:
        yield from csv.DictReader(f)


@cache
def catalog():
    """Retain just the recordings selected in the nine English worksheets."""
    with ZipFile(PREVIOUS) as z:
        ids = [r['题号'] for grade in range(1, 10)
               for r in records(z, f'grade-{grade}/英语/student/题目.csv') if r['录音']]
    selected = set(ids)
    require(len(ids) == len(selected) == 793, 'R743 录音题清单')
    titles, bank = {}, {}
    subjects = CONTENT / 'subjects'
    for path in [CONTENT / 'curriculum.json', subjects / 'english-primary.json',
                 *sorted(subjects.glob('english-junior*.json'))]:
        data = json.loads(path.read_bytes())
        for t in data['topics']:
            if t['subject'] == '英语':
                titles[t['id']] = t['grade'], t['title']
        for q in data['questions']:
            if q['id'] in selected:
                require(q['id'] not in bank and q.get('audio') and not q.get('preview'), q['id'])
                bank[q['id']] = q
        del data
    require(bank.keys() == selected, '录音题号与题库不一致')
    return {qid: (bank[qid], *titles[bank[qid]['topic']]) for qid in ids}


def check_rows(archive, bank, edits):
    """R743 keeps its original wording. Later exports must contain the corrected questions."""
    previous = json.loads((PREVIOUS.parent / 'state.json').read_bytes())['grades_sha256']
    archived = sha256(archive.read_bytes()).hexdigest() == previous
    seen, commits = set(), set()
    with ZipFile(archive) as z:
        for grade in range(1, 10):
            root = f'grade-{grade}/英语/'
            answers = {r['题号']: r for r in records(z, root + 'teacher/答案.csv') if r['题号'] in bank}
            for row in records(z, root + 'student/题目.csv'):
                qid, url = row['题号'], row['录音']
                if not url:
                    continue
                require(qid in bank and qid not in seen, qid)
                seen.add(qid)
                q, year, title = bank[qid]
                name = q['audio']
                require(year == grade and re.fullmatch(r'english-[\w.-]+\.wav', name), qid)
                if archived and qid in edits:
                    q = dict(q, **edits[qid]['before'])
                # A worksheet may point to the fixed Git revision or carry its own WAV.
                if url.startswith('https://'):
                    prefix = 'https://raw.githubusercontent.com/MkaliezZ/Knowhow/'
                    commit = url.removeprefix(prefix).split('/', 1)[0]
                    require(re.fullmatch('[0-9a-f]{40}', commit) and
                            url == f'{prefix}{commit}/content/audio/{quote(name)}', qid)
                    commits.add(commit)
                else:
                    require(re.fullmatch(r'audio/\d+\.wav', url) and
                            z.read(root + 'student/' + url) == (AUDIO / name).read_bytes(), qid)
                exercise, answer = question_rows(q, grade, title, row['配图'], url)
                for raw, values in ((row, exercise), (answers.pop(qid), answer)):
                    require(list(raw.values()) == [str(safe(v)) for v in values], qid)
            require(not answers, root + '答案表')
            supplement = root + 'student/分册补充题.csv'
            if supplement in z.namelist():
                require(not any(r['录音'] for r in records(z, supplement)), supplement)
    require(seen == bank.keys() and len(commits) <= 1, '年级包录音范围')


def read_clip(path):
    data = path.read_bytes()
    require(data[:4] == b'RIFF' and data[8:12] == b'WAVE'
            and int.from_bytes(data[4:8], 'little') + 8 == len(data), path.name)
    rates = (24000,) if path.name in ('chinese-instruction-01.wav', 'chinese-instruction-03.wav') else (16000, 22050)
    with wave.open(io.BytesIO(data), 'rb') as w:
        rate, frames = w.getframerate(), w.getnframes()
        pcm = w.readframes(frames + 1)
        require(w.getcomptype() == 'NONE' and w.getnchannels() == 1 and w.getsampwidth() == 2
                and rate in rates and frames > 0 and len(pcm) == 2 * frames
                and pcm.strip(b'\0') and not w.readframes(1), path.name)
    return sha256(data).hexdigest(), round(frames / rate, 3)


def load_audio(grade_zip_path=PREVIOUS):
    """Index every sound by the original question ID, including intentional reuse."""
    edits = json.loads((HERE / 'listening.json').read_bytes())
    bank = catalog()
    check_rows(Path(grade_zip_path), bank, edits)
    scripts = listening_scripts(CONTENT)
    notes = {}
    with (ROOT / NOTES).open(encoding='utf-8-sig', newline='') as f:
        for r in csv.DictReader(f):
            require(r['文件'] not in notes, r['文件'])
            notes[r['文件']] = r
    result, files, sources = {}, {}, Counter()
    for qid, (q, grade, _) in bank.items():
        name = q['audio']
        if name not in files:
            digest, seconds = read_clip(AUDIO / name)
            require((name in scripts) != (name in notes), name)
            if name in scripts:
                source, kind, text = SCRIPTS, '录音来源文档', scripts[name]
            else:
                note = notes[name]
                source, kind, text = NOTES, note['依据'], note['文本']
                require(note['SHA256'] == digest and kind in ('录音转写稿', '非语音提示音'), name)
            require(text.strip(), name)
            sources[kind] += 1
            files[name] = dict(name=name, text=text, sha256=digest, seconds=seconds, source=source)
        clip = files[name]
        if qid in edits:
            change = edits[qid]
            require(change['grade'] == grade and change['audio'] == 'content/audio/' + name
                    and change['sha256'] == clip['sha256'] and change['source'] == clip['source']
                    and change['transcript'] == clip['text'] and change['reason'].strip()
                    and change['before'].keys() == change['after'].keys()
                    and change['after'].keys() <= {'prompt', 'options', 'hint', 'feedback'}
                    and all(q[k] == v != change['before'][k] for k, v in change['after'].items()), qid)
        result[qid] = clip.copy()
    require(len(edits) == 20 and edits.keys() <= result.keys(), '听力修订记录')
    require(sources == {'录音来源文档': 632, '录音转写稿': 151, '非语音提示音': 2}
            and len({c['sha256'][:16] for c in files.values()}) == len(files), '录音文件与出处')
    return result


def teacher_files(audio):
    """Write a BOM CSV. The two nonverbal signals have descriptions, not spoken scripts."""
    bank = catalog()
    require(audio.keys() == bank.keys(), '教师听力对照表题号')
    stream = io.StringIO(newline='')
    writer = csv.writer(stream)
    writer.writerow(['主年级', '题号', '知识点编号', '知识点', '任务', '录音', '时长（秒）',
                     '文本依据', '原文、转写稿或声音说明', '正确选项', '参考答案', '解析',
                     '原文件名', '文字出处', 'SHA-256'])
    with (ROOT / NOTES).open(encoding='utf-8-sig', newline='') as f:
        categories = {r['文件']: r['依据'] for r in csv.DictReader(f)}
    for qid, (q, grade, title) in bank.items():
        clip = audio[qid]
        name, digest = clip['name'], clip['sha256']
        require(name == q['audio'], qid)
        path = f'../student/audio/{digest[:16]}.wav'
        exercise, answer = question_rows(q, grade, title, '', path)
        writer.writerow([safe(v) for v in [
            grade, qid, q['topic'], title, exercise[4], path, clip['seconds'],
            categories.get(name, '录音来源文档'), clip['text'], answer[3], answer[4],
            q['feedback'], name, clip['source'], digest]])
    return {'teacher/听力对照.csv': stream.getvalue().encode('utf-8-sig')}
