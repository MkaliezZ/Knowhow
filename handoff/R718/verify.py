"""Verify a standalone R718 teaching pack and compare grade exports, including offline copies."""
import argparse
import csv
from hashlib import sha256
import io
import json
from pathlib import Path
from zipfile import ZipFile


INFO = {'README.md', 'math.md', 'english.md', 'words.md', 'catalog.md', 'catalog.json',
        'links.json', 'english.json', 'math.json', 'pairs.json', 'words.json', 'verify.py'}
SHEETS = ('student/题目.csv', 'teacher/答案.csv', 'teacher/教学索引.csv', 'teacher/词汇索引.csv')


def check(ok, label):
    if not ok:
        raise ValueError(label)


def rows(z, name):
    with io.TextIOWrapper(z.open(name), encoding='utf-8-sig', newline='') as stream:
        return list(csv.reader(stream))[1:]


def groups(files):
    new = json.loads(files['math.json']) + json.loads(files['english.json'])
    extra = json.loads(files['pairs.json'])
    entries = json.loads(files['words.json'])['entries']
    check((len(new), len(extra), len(entries)) == (12, 6, 74), 'selection counts')
    lessons, words = {}, {}
    for row in sorted(new + extra, key=lambda r: (r['grade'], r['subject'], r['volume'], r['printed'])):
        kind = '分册选练' if row in extra else '新增知识点'
        pair = tuple(row['diagnostic_questions'])
        lessons[pair] = (f'K{len(lessons) + 1:02}', kind, row)
    for row in sorted(entries, key=lambda r: (r['word'], r['edition']['grade'], r['edition']['name'],
                                               r['edition']['volume'], r['printed'])):
        pair = tuple(row['edition']['diagnostic_questions'])
        words.setdefault(pair, (f'W{len(words) + 1:02}', []))[1].append(row)
    check((len(lessons), len(words)) == (18, 28), 'distinct pair counts')
    return lessons, words


def check_pack(z, files):
    tasks, answers, guide, lexicon = [rows(z, name) for name in SHEETS]
    check(tuple(map(len, (tasks, answers, guide, lexicon))) == (92, 92, 18, 74), 'pack totals')
    lessons, words = groups(files)
    for line, (pair, (code, kind, item)) in zip(guide, lessons.items(), strict=True):
        check(line[:5] == [code, str(item['grade']), item['subject'], kind, item['title']], code)
        check(line[6:10] == [item['volume'], str(item['printed']), item['reference'], item['section']], code)
        check(tuple(line[11:13]) == pair and all(line) and '.pdf#page=' in line[10], code)
    it = iter(lexicon)
    for pair, (code, entries) in words.items():
        for item in entries:
            line = next(it)
            e = item['edition']
            check(line[:8] == [code, str(e['grade']), item['word'], e['name'], e['volume'],
                               e['chapter'], str(item['printed']), item['image']], code)
            context = item.get('context') or {}
            check(line[8:11] == [str(context.get('printed', '')), context.get('image', ''),
                                 context.get('note', '')], code)
            check(line[11] == item['section'] and '.pdf#page=23' in line[12] and tuple(line[13:]) == pair, code)
    seen = {}
    for pair, (code, *_) in [*lessons.items(), *words.items()]:
        for part, qid in enumerate(pair):
            task, answer = tasks[len(seen)], answers[len(seen)]
            check(task[0] == answer[0] == f'{code}-{part + 1}' and qid == answer[1], qid)
            check(task[1] == ('基础', '迁移')[part] and task[3] and len(task) == 10 and not task[-1], qid)
            check(qid not in seen and answer[5] and all(answer[-2:]), qid)
            if task[2] == '单选':
                check(answer[4] in list('ABCD') and task[4 + 'ABCD'.index(answer[4])] == answer[5], qid)
            else:
                check(task[2] in ('数值', '短答') and not answer[4] and not any(task[4:8]), qid)
            seen[qid] = task, answer
    return seen


def indexes(archive):
    main, extra, sources = {}, {}, {}
    folders = {n.removesuffix('student/题目.csv') for n in archive.namelist()
               if n.endswith('/student/题目.csv')}
    check(folders == {f'grade-{g}/{s}/' for g in range(1, 10) for s in ('数学', '英语')}, 'folders')
    for root in folders:
        for group, exercises, solutions in [(main, '题目', '答案'), (extra, '分册补充题', '分册补充答案')]:
            path = root + 'student/' + exercises + '.csv'
            if path not in archive.namelist():
                continue
            tasks = rows(archive, path)
            answers = rows(archive, root + 'teacher/' + solutions + '.csv')
            for task, key in zip(tasks, answers, strict=True):
                if group is extra:
                    check(root.startswith('grade-' + task[0] + '/'), task[1])
                    task = task[1:]
                qid = task[0]
                check(task[:2] == key[:2] and qid not in group, qid)
                group[qid] = (root, task, key)
        for book in rows(archive, root + 'teacher/同页选练.csv'):
            check(book[0] not in sources and book[2] == book[3], book[0])
            sources[book[0]] = book
    check(main.keys().isdisjoint(extra), 'repeated questions')
    return main, extra, sources


def compare(grades, previous, files, seen):
    with ZipFile(grades) as full:
        main, extra, sources = indexes(full)
    check((len(main), len(extra), len(sources)) == (23167, 84, 9503), 'R718 worksheet totals')
    lessons, words = groups(files)
    for pair, (_, kind, row) in lessons.items():
        if kind == '新增知识点':
            page = sources[row['topic']]
            check(page[11] == row['reference'] and tuple(page[13:]) == pair, row['topic'])
        for qid in pair:
            folder, task, key = (main if kind == '新增知识点' else extra)[qid]
            check(folder == f"grade-{row['grade']}/{row['subject']}/", qid)
            student, answer = seen[qid]
            check(answer[1:] == key and student[1:9] == [task[4], task[3], *task[6:12]], qid)
    shared = {q for pair in words for q in pair} & (main.keys() | extra.keys())
    check(len(shared) == 2, 'shared vocabulary items')
    for qid in shared:
        _, task, key = main[qid]
        check(seen[qid][1][1:] == key and seen[qid][0][1:9] == [task[4], task[3], *task[6:12]], qid)
    if not previous:
        return
    with ZipFile(previous) as old:
        old_main, old_extra, old_sources = indexes(old)
    check((len(old_main), len(old_extra), len(old_sources)) == (23143, 72, 9491), 'R717 totals')
    check(old_sources.items() <= sources.items() and old_extra.items() <= extra.items(), 'prior worksheets')
    for qid, (root, task, answer) in old_main.items():
        folder, current, key = main[qid]
        check(root == folder and current[:-2] == task[:-2] and current[-1] == task[-1]
              and bool(current[-2]) == bool(task[-2]) and answer == key, qid)
    for key, data, prior in [('新增知识点', main, old_main), ('分册选练', extra, old_extra)]:
        expected = {qid for pair, (_, kind, _) in lessons.items() if kind == key for qid in pair}
        check(data.keys() - prior.keys() == expected, key)


def verify(bundle, grades=None, previous=None):
    with ZipFile(bundle) as z:
        manifest = json.loads(z.read('state.json'))['sha256']
        check(set(manifest) == INFO | set(SHEETS), 'manifest')
        check(sorted(z.namelist()) == sorted([*manifest, 'state.json']) and not z.testzip(), 'ZIP')
        files = {name: z.read(name) for name in manifest}
        for name, data in files.items():
            check(sha256(data).hexdigest() == manifest[name], name)
        seen = check_pack(z, files)
    if grades:
        compare(grades, previous, files, seen)
    print('R718 OK · 46 pairs, 92 questions, 74 vocabulary entries')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('bundle', type=Path)
    parser.add_argument('--grades', type=Path)
    parser.add_argument('--previous', type=Path)
    verify(**vars(parser.parse_args()))
