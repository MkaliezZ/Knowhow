"""Verify the R716 supplement alone or with online/offline grade packages."""
import argparse
import csv
import hashlib
import io
import json
from pathlib import Path
from zipfile import ZipFile


SHEETS = {f'grade-{g}/数学/{s}.csv' for g in (1, 6)
          for s in ('student/分册补充题', 'teacher/分册补充答案', 'teacher/分册补充出处')}
SHEETS.update({'grade-2/英语/student/听说任务.csv', 'grade-2/英语/teacher/听说任务参考.csv'})
INFO = {'README.md', 'verify.py', 'math.json', 'stage3.json', 'english.csv', 'revisions.json',
        'catalog.md', 'catalog.json'}


def check(ok, error):
    if not ok:
        raise ValueError(error)


def rows(z, name):
    with io.TextIOWrapper(z.open(name), encoding='utf-8-sig', newline='') as f:
        return list(csv.reader(f))[1:]


def verify_sheets(z):
    pages = json.loads(z.read('math.json'))
    ids = set()
    for g, count in ((1, 7), (6, 1)):
        root = f'grade-{g}/数学/'
        sources = rows(z, root + 'teacher/分册补充出处.csv')
        tasks = rows(z, root + 'student/分册补充题.csv')
        keys = rows(z, root + 'teacher/分册补充答案.csv')
        check(len(sources) == count and len(tasks) == len(keys) == 2 * count, root)
        detail = [p for p in pages if p['grade'] == g]
        for page, ref in zip(detail, sources, strict=True):
            check(ref[0] == page['topic'] and ref[9:11] == [page['reference'], page['section']], ref[0])
            check(ref[14:16] == page['diagnostic_questions'] and [ref[16], ref[20]] ==
                  [page['same'], page['cross']] and all(ref[16:]), ref[0])
            check(max(int(ref[18]), int(ref[22])) <= g, ref[0])
        for i, (task, answer) in enumerate(zip(tasks, keys, strict=True)):
            qid = task[1]
            check(qid not in ids and qid == answer[0] == sources[i // 2][14 + i % 2], qid)
            check(task[0] == str(g) and task[2] == answer[1] == sources[i // 2][0], qid)
            check(task[5] == ('基础', '迁移')[i % 2] and not task[-1], qid)
            check(answer[3] in ('A', 'B', 'C', 'D') and task[8 + 'ABCD'.index(answer[3])] == answer[4], qid)
            ids.add(qid)
    check(sum('.r716-' in q for q in ids) == 14, 'new questions')
    refs = rows(z, 'english.csv')
    students = rows(z, 'grade-2/英语/student/听说任务.csv')
    teachers = rows(z, 'grade-2/英语/teacher/听说任务参考.csv')
    check(len(students) == len(teachers) == 2 * len(refs) == 28, 'listening')
    for n, (s, t) in enumerate(zip(students, teachers, strict=True)):
        ref = refs[n // 2]
        check(s[:2] == t[:2] == [ref[0], ('基础', '迁移')[n % 2]], s[0])
        check(t[7] == ref[1] and t[12:15] == [ref[11], ref[2], ref[5]], s[0])
        check(all(t[2:6]) and not t[6] and t[3] not in s[2], s[0])
    return ids


def compare(full, old, revised):
    check(set(full.namelist()) == set(old.namelist()) | SHEETS, 'worksheet inventory')
    changed, routes = set(), 0
    for name in old.namelist():
        if name == 'README.txt' or full.read(name) == old.read(name):
            continue
        for a, b in zip(rows(old, name), rows(full, name), strict=True):
            if a == b:
                continue
            if name == 'grade-1/数学/student/题目.csv':
                check(a[:6] == b[:6] and a[0] in revised, name)
                changed.add(a[0])
            else:
                check(name.endswith('/数学/teacher/选练.csv') and a[:9] == b[:9]
                      and a[11:15] == b[11:15] and a[9] != b[9] and a[17:] == b[17:], name)
                routes += 1
    check(len(changed) == 2 and routes == 18, 'worksheet revisions')


def verify(bundle, grades=None, previous=None):
    check(grades or not previous, 'Supply --grades with --previous')
    with ZipFile(bundle) as z:
        check(sorted(z.namelist()) == sorted(SHEETS | INFO | {'state.json'}) and not z.testzip(), 'bundle')
        state = json.loads(z.read('state.json'))
        for name in SHEETS | INFO:
            check(hashlib.sha256(z.read(name)).hexdigest() == state['sha256'][name], name)
        extra = verify_sheets(z)
        if grades:
            with ZipFile(grades) as full:
                check(not full.testzip() and len(set(full.namelist())) == len(full.namelist()), 'grades')
                for name in SHEETS:
                    check(full.read(name) == z.read(name), name)
                files = [n for n in full.namelist() if n.endswith('/student/题目.csv')]
                ids = [r[0] for n in files for r in rows(full, n)]
                check(len(files) == 18 and len(ids) == len(set(ids)) == 23127 and extra.isdisjoint(ids), 'IDs')
                if previous:
                    with ZipFile(previous) as old:
                        compare(full, old, {q['id'] for q in json.loads(z.read('revisions.json'))})
    print('R716 OK · 8 sheets, 16 math questions, 28 English tasks')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('bundle', type=Path)
    parser.add_argument('--grades', type=Path)
    parser.add_argument('--previous', type=Path)
    verify(**vars(parser.parse_args()))
