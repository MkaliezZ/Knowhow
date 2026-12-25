"""Verify the R722 teaching pack offline with Python 3.10 or later."""
import argparse
import csv
from hashlib import sha256
from html import escape
import io
import json
from pathlib import Path
from zipfile import ZipFile

INFO = {'README.md', 'math.md', 'english.md', 'math.json', 'english.json', 'links.json', 'verify.py'}
SHEETS = ('student/题目.csv', 'teacher/答案.csv', 'teacher/教学索引.csv', 'teacher/教材栏目.csv')
PRINT = 'student/练习.html'


def check(ok, label):
    if not ok:
        raise ValueError(label)


def rows(z, name):
    with io.TextIOWrapper(z.open(name), encoding='utf-8-sig', newline='') as stream:
        return list(csv.reader(stream))[1:]


def placements(files):
    for subject, tag, total in [('英语', 'english', 446), ('数学', 'math', 41)]:
        rows = json.loads(files[tag + '.json'])
        check(len(rows) == total and len({r['index'] for r in rows}) == total, tag)
        for row in rows:
            check(row['subject'] == subject and row['current']['diagnostic_questions']
                  == row['diagnostic_questions'], row['topic'])
            yield row


def lessons(files):
    groups = {'英语': {}, '数学': {}}
    for row in placements(files):
        groups[row['subject']].setdefault(tuple(row['diagnostic_questions']), row)
    for subject, prefix, total, digits in [('英语', 'E', 409, 3), ('数学', 'M', 41, 2)]:
        check(len(groups[subject]) == total, subject)
        for i, item in enumerate(groups[subject].values(), 1):
            yield prefix + str(i).zfill(digits), item


def check_pack(z, files):
    tasks, answers, guide, review = [rows(z, name) for name in SHEETS]
    check(list(map(len, (tasks, answers, guide, review))) == [900, 900, 450, 487], 'totals')
    html = files[PRINT].decode('utf-8')
    check(html.count('<article ') == 450 and html.count('<figure>') == 1, 'printable cards')
    seen, diagrams, codes = {}, set(), {}
    all_items = dict(lessons(files))
    for (code, item), line in zip(all_items.items(), guide, strict=True):
        grade = str(item['grade'])
        ids = item['diagnostic_questions']
        codes[tuple(ids)] = code
        check(line[:3] == [code, grade, item['subject']] and line[3] in ('小学', '初中'), code)
        check(line[4:14] == [item['edition'], item['volume'], str(item['printed']), item['reference'],
                              item['chapter'], item['topic'], item['title'], str(item['topic_grade']), *ids], code)
        check(line[14] == item['section'] and line[16].endswith('.pdf#page=' + str(int(line[15]) + 3))
              and line[17] == item['follow_up'] and line[24] and len(ids) == 2, code)
        check(line[18] == item['same'] and line[21] == item['cross'] and all(line[18:24])
              and line[26] and line[26] != line[2] and line[28] == item['evidence'], code)
        for level in (line[25], line[27]):
            check(1 <= int(level) <= int(grade), code)
        for i, qid in enumerate(ids):
            task, key = tasks[len(seen)], answers[len(seen)]
            num = f'{code}-{i+1}'
            check(task[:6] == [num, grade, line[2], line[3], item['volume'], ('基础', '迁移')[i]]
                  and len(task) == 16 and task[7] and not task[-1], qid)
            check(key[:4] == [num, qid, item['topic'], item['title']] and all(key[-2:]), qid)
            check(qid not in seen and qid not in html and html.count(f'id="{num}"') == 1, num)
            card = html.split(f'id="{num}"', 1)[1].split('</section>', 1)[0]
            check(escape(task[7]) in card and all(escape(t) in card for t in task[8:12]), num)
            if task[6] == '单选':
                check(key[4] in list('ABCD') and task[8 + 'ABCD'.index(key[4])] == key[5], qid)
            else:
                check(task[6] in ('短答', '数值') and not key[4] and key[5] and not any(task[8:12]), qid)
            if task[14]:
                path = 'student/' + task[14]
                check(path == f'student/配图/{num}.svg' and files[path].decode() in card
                      and task[13] and escape(task[13]) in card, num)
                diagrams.add(path)
            seen[qid] = task, key
    check(len(diagrams) == 1 and set(files) == INFO | set(SHEETS) | {PRINT} | diagrams, 'pack files')
    for row, p in zip(review, placements(files), strict=True):
        pair = p['diagnostic_questions']
        check(row == [codes[tuple(pair)], str(p['grade']), p['subject'], p['edition'], p['volume'], p['unit'],
                      p['chapter'], p['printed'], p['location'], p['reference'], p['topic'], str(p['topic_grade']),
                      *pair, p['section'], p['action'], p['evidence'], p['follow_up'], p['reader']], p['topic'])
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
    check((len(main), len(extra), len(pages)) == (23271, 1036, 9555), 'R722 grade totals')
    shared = seen.keys() & (main.keys() | extra.keys())
    check(len(shared) == 888, f'{len(shared)} shared questions')
    for qid in shared:
        student, answer = seen[qid]
        folder, task, key = (main if qid in main else extra)[qid]
        check(answer[1:] == key and student[5:14] == [task[4], task[3], *task[6:13]]
              and bool(student[14]) == bool(task[13]) and not task[14], qid)
    supplement = set()
    for code, item in lessons(files):
        pair = item['diagnostic_questions']
        if item['action'] == '新增':
            supplement.update(pair)
            for qid in pair:
                check(extra[qid][0] == f"grade-{item['grade']}/{item['subject']}/", qid)
    if previous:
        with ZipFile(previous) as z:
            before, old_extra, old_pages = indexes(z)
        check((len(before), len(old_extra), len(old_pages)) == (23271, 200, 9555), 'R721 totals')
        check(extra.keys() - old_extra.keys() == supplement, 'supplements')
        check(old_extra.items() <= extra.items() and old_pages.items() <= pages.items(), 'previous pages')
        check(main.keys() == before.keys(), 'worksheet additions')
        for qid, (folder, task, key) in before.items():
            now_folder, now, now_key = main[qid]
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
    print('R722 OK · 450 pairs, 900 questions, 1 diagram')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('bundle', type=Path)
    parser.add_argument('--grades', type=Path)
    parser.add_argument('--previous', type=Path)
    args = parser.parse_args()
    if args.previous and not args.grades:
        parser.error('--previous requires --grades')
    verify(**vars(args))
