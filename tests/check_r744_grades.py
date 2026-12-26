"""Compare the complete R744 offline grade book with its linked copy and R743 baseline."""
import argparse
from collections import Counter
import csv
from hashlib import sha256
import io
import json
from pathlib import Path
import re
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R744'
BEFORE = HERE.parent / 'R743/Knowhow-R743-grades-1-9.zip'
ONLINE = HERE / 'Knowhow-R744-grades-1-9.zip'
RAW = 'https://raw.githubusercontent.com/MkaliezZ/Knowhow/{}/content/audio/'
REVISION = 'b602b898660e121a6785e5098ff6b8033709ca99'
# Name -> SHA-256, verified against the revision's Git blobs. Also works in a shallow checkout.
RECORDINGS = 'a74e5312a5be8eb9753b72ab00706775b96d7817c848376539641cc1675d2c96'
INTERNET = '录音列链接到 GitHub，需要联网播放。'
LOCAL = '录音列指向 student 目录下的 WAV 文件。'


def check(condition, detail):
    if not condition:
        raise ValueError(f'R744 grade book mismatch: {detail}')


def rows(z, name):
    with io.TextIOWrapper(z.open(name), encoding='utf-8-sig', newline='') as f:
        return list(csv.DictReader(f))


def compare_csv(z, name, expected):
    """Compare the entire file, including column order and cells outside the amendment."""
    buf = io.StringIO(newline='')
    writer = csv.DictWriter(buf, fieldnames=list(expected[0]))
    writer.writeheader()
    writer.writerows(expected)
    check(z.read(name) == buf.getvalue().encode('utf-8-sig'), name)


def apply_edit(question, answer, edit):
    """Replay only the recorded wording changes. Never move the correct answer index."""
    fields = {'prompt': (question, '题干'), 'hint': (answer, '提示'), 'feedback': (answer, '解析')}
    qid = question['题号']
    check(edit['before'].keys() == edit['after'].keys() and edit['after']
          and str(edit['grade']) == question['主年级'] and question['录音'].endswith('/' + edit['audio']), qid)
    for field, old in edit['before'].items():
        new = edit['after'][field]
        check(new != old, qid)
        if field == 'options':
            key = answer['正确选项']
            check(len(new) == len(old) and old == [question[k] for k in 'ABCD' if question[k]]
                  and key in 'ABCD' and question[key] == answer['参考答案'], qid)
            question.update(zip('ABCD', new))
            answer['参考答案'] = question[key]
        else:
            row, column = fields[field]
            check(row[column] == old, qid)
            row[column] = new


def verify_selections(z, root, tasks, extra):
    """Follow regular, textbook, and supplementary pairs back to the student questions."""
    index = {r['题号']: (r['知识点编号'], r['任务']) for r in tasks}
    sources = [('分册补充出处', ('',))] if extra else [('选练', ('', '普通')), ('同页选练', ('',))]
    used = set()
    for sheet, prefixes in sources:
        for row in rows(z, root + 'teacher/' + sheet + '.csv'):
            for prefix in prefixes:
                for mode in ('基础', '迁移'):
                    qid = row[prefix + mode + '题']
                    check(index[qid] == (row['知识点编号'], mode), qid)
                    used.add(qid)
    check(used == index.keys(), root + ' teacher selections')


def verify(path):
    state = json.loads((BEFORE.parent / 'state.json').read_bytes())
    check(sha256(BEFORE.read_bytes()).hexdigest() == state['grades_sha256'], BEFORE)
    previous_url = RAW.format(state['baseline'])
    current_url = RAW.format(REVISION)
    edits = json.loads((HERE / 'listening.json').read_bytes())
    check(len(edits) == 20, 'listening changes')
    unchanged, media, names, figures, primary, extra_ids = set(), {}, {}, set(), set(), set()
    recordings = 0
    with ZipFile(BEFORE) as old, ZipFile(ONLINE) as web, ZipFile(path) as local:
        for z in (old, web, local):
            check(len(z.namelist()) == len(set(z.namelist())), 'duplicate ZIP member')
        unchanged.update(old.namelist())
        check(unchanged == set(web.namelist()), 'linked file list')
        check(Counter(Path(p).suffix for p in unchanged) == {'.csv': 249, '.svg': 393, '.txt': 1},
              'worksheet inventory')
        note = old.read('README.txt')
        check(web.read('README.txt') == note and note.count(INTERNET.encode()) == 1
              and local.read('README.txt') == note.replace(INTERNET.encode(), LOCAL.encode()), 'README')
        unchanged.remove('README.txt')
        summary = rows(web, 'summary.csv')
        check(len(summary) == 18 and {(int(r['年级']), r['学科']) for r in summary} ==
              {(g, s) for g in range(1, 10) for s in ('数学', '英语')}, 'grade groups')
        for row in summary:
            grade, subject = row['年级'], row['学科']
            root = f'grade-{grade}/{subject}/'
            sounds, pages = {}, set()
            for extra in (False, True):
                task = root + ('student/分册补充题.csv' if extra else 'student/题目.csv')
                key = root + ('teacher/分册补充答案.csv' if extra else 'teacher/答案.csv')
                if extra and task not in unchanged:
                    continue
                questions, answers = rows(old, task), rows(old, key)
                if not extra:
                    check(len(questions) == int(row['去重题数'])
                          and len({q['知识点编号'] for q in questions}) == int(row['知识点']), root)
                for q, a in zip(questions, answers, strict=True):
                    qid = q['题号']
                    check(qid == a['题号'] and q['知识点编号'] == a['知识点编号']
                          and q['选练年级' if extra else '主年级'] == grade
                          and qid not in primary and qid not in extra_ids, qid)
                    (extra_ids if extra else primary).add(qid)
                    if qid in edits:
                        check(not extra and subject == '英语', qid)
                        apply_edit(q, a, edits.pop(qid))
                    if q['配图']:
                        check(re.fullmatch(r'figures/\d{4}\.svg', q['配图']), qid)
                        pages.add(root + 'student/' + q['配图'])
                    if q['录音']:
                        check(subject == '英语' and not extra and q['录音'].startswith(previous_url), qid)
                        name = q['录音'].removeprefix(previous_url)
                        check(re.fullmatch(r'english-[\w.-]+\.wav', name), qid)
                        sounds.setdefault(name, f'audio/{len(sounds) + 1:04}.wav')
                        q['录音'] = current_url + name
                        recordings += 1
                verify_selections(web, root, questions, extra)
                # Every table must be byte-identical except for these three changes:
                # recorded listening edits, the fixed Git revision and local WAV paths.
                compare_csv(web, task, questions)
                compare_csv(web, key, answers)
                compare_csv(local, key, answers)
                for q in questions:
                    if q['录音']:
                        q['录音'] = sounds[q['录音'].removeprefix(current_url)]
                compare_csv(local, task, questions)
                unchanged.difference_update((task, key))
            check(len(sounds) == int(row['录音']) and len(pages) == int(row['配图']), root)
            figures.update(pages)
            for name, rel in sounds.items():
                member = root + 'student/' + rel
                data = local.read(member)
                check(data == (ROOT / 'content/audio' / name).read_bytes(), member)
                digest = sha256(data).hexdigest()
                check(names.setdefault(name, digest) == digest, name)
                media[member] = digest
        check(not edits and (len(primary), len(extra_ids)) == (23363, 1050), 'question coverage')
        check((recordings, len(media), len(names), len(set(names.values()))) == (793, 786, 785, 785),
              'recording coverage')
        manifest = json.dumps(names, sort_keys=True, separators=(',', ':')).encode()
        check(sha256(manifest).hexdigest() == RECORDINGS, 'recordings at ' + REVISION)
        check(set(local.namelist()) == set(web.namelist()) | media.keys(), 'offline file list')
        check(figures == {n for n in unchanged if n.endswith('.svg')}, 'figure references')
        for name in sorted(unchanged):
            check(old.read(name) == web.read(name) == local.read(name), name)
    print('R744 grades OK · 18 groups, 23,363 main + 1,050 supplementary questions, '
          '20 corrections, 249 CSVs, 393 SVGs, 793 listening rows, 786 local WAVs (785 unique)')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('offline', type=Path, help='Path to Knowhow-R744-grades-1-9-offline.zip')
    verify(parser.parse_args().offline)
