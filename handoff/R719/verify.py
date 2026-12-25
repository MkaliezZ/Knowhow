"""Verify the R719 teaching pack offline. No repository or third-party libraries needed."""
import argparse
from collections import Counter
import csv
from hashlib import sha256
from html import escape
import io
import json
from pathlib import Path
from zipfile import ZipFile

INFO = {'README.md', 'math.md', 'english.md', 'audit.json', 'math.json', 'pairs.json',
        'english.json', 'sources.json', 'links.json', 'verify.py'}
SHEETS = ('student/题目.csv', 'teacher/答案.csv', 'teacher/教学索引.csv')
PRINT = 'student/练习.html'


def check(ok, label):
    if not ok:
        raise ValueError(label)


def rows(z, name):
    with io.TextIOWrapper(z.open(name), encoding='utf-8-sig', newline='') as stream:
        return list(csv.reader(stream))[1:]


def lessons(files):
    new = json.loads(files['math.json']) + json.loads(files['english.json'])
    audit = json.loads(files['audit.json'])
    check((len(new), len(audit)) == (13, 74), 'lesson inventory')
    check(Counter(p['action'] for p in audit) == {'引导': 28, '保留': 38, '改题': 8}, 'review decisions')
    check([p for p in audit if p['action'] == '改题'] == json.loads(files['pairs.json']), 'revised pairs')
    order = lambda p: (p['grade'], p['subject'], p['volume'], p['printed'], p['topic'])
    for prefix, items in [('K', new), ('M', audit)]:
        for i, item in enumerate(sorted(items, key=order), 1):
            yield f'{prefix}{i:02}', item


def check_pack(z, files):
    tasks, answers, guide = [rows(z, name) for name in SHEETS]
    check((len(tasks), len(answers), len(guide)) == (174, 174, 87), 'exercise totals')
    html = files[PRINT].decode('utf-8')
    check(html.count('<article ') == 87 and html.count('<svg ') == 5, 'printable cards')
    seen, figures = {}, set()
    for (code, item), line in zip(lessons(files), guide, strict=True):
        grade = str(item['grade'])
        book = '／'.join(item['editions']) if 'editions' in item else item['edition']
        ids = item['diagnostic_questions']
        check(line[:3] == [code, grade, item['subject']] and line[3] in ('小学', '初中'), code)
        check(line[4:15] == [book, item['volume'], str(item['printed']), item['reference'],
                              item['chapter'], item['topic'], item['title'],
                              str(item.get('topic_grade', grade)), item.get('action', '新增'),
                              item.get('guide', item.get('follow_up')), item['section']], code)
        check(line[15] and line[16].endswith('.pdf#page=' + str(int(line[15]) + 3))
              and line[17:19] == ids and line[19] == item['same'] and line[22] == item['cross']
              and all(line[19:25]) and len(ids) == 2, code)
        if code.startswith('M'):
            check(line[25:] == [item['evidence'], item['fit'], item['proof']], code)
        for i, qid in enumerate(ids):
            task, key = tasks[len(seen)], answers[len(seen)]
            num = f'{code}-{i+1}'
            check(task[:6] == [num, grade, item['subject'], line[3], item['volume'], ('基础', '迁移')[i]]
                  and len(task) == 16 and task[7] and not task[-1], qid)
            check(key[:4] == [num, qid, item['topic'], item['title']] and all(key[-2:]), qid)
            check(qid not in seen and qid not in html and escape(task[7]) in html
                  and html.count(f'id="{num}"') == 1, num)
            if task[6] == '单选':
                check(key[4] in list('ABCD') and task[8 + 'ABCD'.index(key[4])] == key[5], qid)
            else:
                check(task[6] == '数值' and not key[4] and key[5] and not any(task[8:12]), qid)
            if task[14]:
                path = 'student/' + task[14]
                check(path == f'student/配图/{num}.svg' and task[13]
                      and files[path].decode('utf-8') in html, num)
                figures.add(path)
            seen[qid] = task, key
    check(len(figures) == 5 and set(files) == INFO | set(SHEETS) | {PRINT} | figures, 'pack files')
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
    with ZipFile(grades) as z:
        main, extra, pages = indexes(z)
    check((len(main), len(extra), len(pages)) == (23193, 100, 9516), 'R719 grade totals')
    shared = seen.keys() & (main.keys() | extra.keys())
    check(len(shared) == 83 and len(shared & main.keys()) == 53, 'shared questions')
    for qid in shared:
        student, answer = seen[qid]
        folder, task, key = (main if qid in main else extra)[qid]
        check(answer[1:] == key and student[5:14] == [task[4], task[3], *task[6:13]]
              and bool(student[14]) == bool(task[13]), qid)
    added, supplements = set(), set()
    for code, item in lessons(files):
        pair = item['diagnostic_questions']
        if code.startswith('K'):
            added.update(pair)
            check(pages[item['topic']][13:] == pair, code)
            group = main
        elif item['action'] == '改题':
            supplements.update(pair)
            group = extra
        else:
            continue
        for qid in pair:
            check(group[qid][0] == f"grade-{item['grade']}/{item['subject']}/", qid)
    if previous:
        with ZipFile(previous) as z:
            before, old_extra, old_pages = indexes(z)
        check((len(before), len(old_extra), len(old_pages)) == (23167, 84, 9503), 'R718 totals')
        check(old_extra.items() <= extra.items() and old_pages.items() <= pages.items(), 'previous pages')
        check(main.keys() - before.keys() == added and extra.keys() - old_extra.keys() == supplements,
              'worksheet additions')
        for qid, (folder, task, key) in before.items():
            now_folder, now, now_key = main[qid]
            if qid == 'math.rectangular-prism-net-opposite.q1':
                check(task[6].startswith('一个木盒') and now[6].startswith('一个长方体木盒'), qid)
                task[6] = now[6]
            check(folder == now_folder and key == now_key and task[:-2] == now[:-2]
                  and task[-1] == now[-1] and bool(task[-2]) == bool(now[-2]), qid)


def verify(bundle, grades=None, previous=None):
    with ZipFile(bundle) as z:
        manifest = json.loads(z.read('state.json'))['sha256']
        check(sorted(z.namelist()) == sorted([*manifest, 'state.json']) and not z.testzip(), 'ZIP')
        files = {name: z.read(name) for name in manifest}
        for name, data in files.items():
            check(sha256(data).hexdigest() == manifest[name], name)
        seen = check_pack(z, files)
    if grades:
        compare(grades, previous, files, seen)
    print('R719 OK · 87 pairs, 174 questions, 5 diagrams')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('bundle', type=Path)
    parser.add_argument('--grades', type=Path)
    parser.add_argument('--previous', type=Path)
    args = parser.parse_args()
    if args.previous and not args.grades:
        parser.error('--previous requires --grades')
    verify(**vars(args))
