"""Check the R715 teacher supplement alone or against the complete R715 and R714 worksheets."""
import argparse
from collections import Counter
import csv
import hashlib
import io
import json
from pathlib import Path
from zipfile import ZipFile


BASE = '6b4817cf7362d942be2cf125a872ba5b126ea394'
PRIOR_AUDIO = '5e6f3453d3c8807f4aea1bcca81010d27a41d7a5'
SHEETS = {f'grade-{grade}/{subject}/teacher/年级与学段.csv'
          for grade in range(1, 10) for subject in ('数学', '英语')}


def check(condition, message):
    if not condition:
        raise ValueError(message)


def records(z, name):
    with io.TextIOWrapper(z.open(name), encoding='utf-8-sig', newline='') as stream:
        return list(csv.reader(stream))[1:]


def verify_rows(z):
    notes = json.loads(z.read('math-stage-notes.json'))
    check(len(notes) == len(set(notes.values())) == 57, 'math notes')
    topics, counts = set(), Counter()
    for name in sorted(SHEETS):
        grade, subject = name.split('/')[:2]
        for r in records(z, name):
            check(len(r) == 23 and all(r) and r[0] not in topics and grade == 'grade-' + r[2], name)
            topics.add(r[0])
            counts[subject] += 1
            check(r[9] == ('同条' if r[16] == r[20] else '分条查阅'), r[0])
            counts['split'] += r[16] != r[20]
            check(('五四' in r[4]) == ('五四' in r[10]), r[0])
            counts['wusi'] += '五四' in r[10]
            if subject == '数学':
                check((r[0] in notes) == (r[16].split()[0] != r[3]), r[0])
                if r[0] in notes:
                    check(notes[r[0]] == r[6] == r[8], r[0])
                    counts[r[5]] += 1
            else:
                for use, section in [(r[5], r[16]), (r[7], r[20])]:
                    check(('+' in section) == (use == '级别加号选学'), r[0])
                    check(('仅理解' in section) == (use == '三级语法仅理解'), r[0])
                for label in ('课堂观察', '级别加号选学', '三级语法仅理解', '关系从句辨认'):
                    counts[label] += label in (r[5], r[7])
    check(notes.keys() <= topics, 'unreferenced note')
    check(counts == Counter(数学=4251, 英语=5232, split=235, wusi=1139, 后段体验=42,
                            前段复习=2, 五四衔接=13, 课堂观察=82, 级别加号选学=47,
                            三级语法仅理解=9, 关系从句辨认=7), counts)


def compare(z, full):
    check(full.testzip() is None and len(full.namelist()) == len(set(full.namelist())), 'grade ZIP')
    ids = []
    for name in sorted(SHEETS):
        check(full.read(name) == z.read(name), name)
        prefix = name.rsplit('/', 1)[0] + '/'
        questions = {r[0] for r in records(full, prefix.replace('/teacher/', '/student/') + '题目.csv')}
        check(questions == {r[0] for r in records(full, prefix + '答案.csv')}, name)
        ids.extend(questions)
        tables = [records(full, prefix + f + '.csv') for f in ('同页选练', '课标查阅', '选练')]
        for r, page, ref, route in zip(records(z, name), *tables, strict=True):
            check(r[:3] == page[:3] and r[0] == ref[0] == route[2], name)
            check(r[10:14] == page[6:8] + page[10:12] and r[14:16] == page[-2:], r[0])
            check(r[16:18] == [ref[3], ref[6]] and r[18:21] == route[6:8] + route[5:6], r[0])
            check(set(r[14:16] + r[18:20]) <= questions, r[0])
    check(len(ids) == len(set(ids)) == 23127, 'questions')


def verify(bundle, grades=None, previous=None):
    with ZipFile(bundle) as z:
        meta = {'README.md', 'verify.py', 'state.json', 'math-stage-notes.json'}
        check(sorted(z.namelist()) == sorted(SHEETS | meta) and z.testzip() is None, 'bundle')
        state = json.loads(z.read('state.json'))
        check(state['baseline'] == BASE and state['pending_textbook_references'] == 21, 'baseline')
        for name in set(z.namelist()) - {'state.json'}:
            check(hashlib.sha256(z.read(name)).hexdigest() == state['sha256'][name], name)
        verify_rows(z)
        if previous and not grades:
            raise ValueError('Supply --grades with --previous')
        if grades:
            with ZipFile(grades) as full:
                compare(z, full)
                if previous:
                    with ZipFile(previous) as old:
                        check(sorted(full.namelist()) == sorted(old.namelist() + list(SHEETS)), 'changes')
                        for name in old.namelist():
                            if name == 'README.txt':
                                continue
                            data = full.read(name)
                            if name.endswith('/student/题目.csv'):
                                data = data.replace(BASE.encode(), PRIOR_AUDIO.encode())
                            check(data == old.read(name), name)
    print('R715 OK · 18 sheets, 9483 topics, 235 split references')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('bundle', type=Path)
    parser.add_argument('--grades', type=Path)
    parser.add_argument('--previous', type=Path)
    verify(**vars(parser.parse_args()))
