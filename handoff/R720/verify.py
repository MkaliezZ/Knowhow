"""Verify the R720 teaching pack offline with Python 3.10 or later."""
import argparse
import csv
from hashlib import sha256
from html import escape
import io
import json
from pathlib import Path
import wave
from zipfile import ZipFile

INFO = {'README.md', 'math.md', 'six.md', 'nine.md', 'placements.md', 'math.json', 'six.json',
        'nine.json', 'placements.json', 'bridge.json', 'alignment.json', 'links.json', 'verify.py'}
SHEETS = ('student/题目.csv', 'teacher/答案.csv', 'teacher/教学索引.csv',
          'teacher/提前选练.csv', 'teacher/年级对照.csv')
PRINT = 'student/练习.html'


def check(ok, label):
    if not ok:
        raise ValueError(label)


def rows(z, name):
    with io.TextIOWrapper(z.open(name), encoding='utf-8-sig', newline='') as stream:
        return list(csv.reader(stream))[1:]


def lessons(files):
    new = [item for name in ('math', 'six', 'nine') for item in json.loads(files[name + '.json'])]
    restored = {}
    for row in json.loads(files['placements.json']):
        if row['action'] != '已有入口':
            restored.setdefault(tuple(row['diagnostic_questions']), row)
    check((len(new), len(restored)) == (27, 23), 'lesson inventory')

    def order(p):
        place = p.get('current', p)
        return (p['grade'], place['volume'], place.get('name') or p['edition'],
                int(str(p['printed'] or 0).split('–')[0]), p['topic'])

    for prefix, items in [('K', new), ('P', restored.values())]:
        for i, item in enumerate(sorted(items, key=order), 1):
            yield f'{prefix}{i:02}', item


def check_pack(z, files):
    tasks, answers, guide, earlier, bridge = [rows(z, name) for name in SHEETS]
    check(list(map(len, (tasks, answers, guide, earlier, bridge))) == [100, 100, 50, 39, 28], 'totals')
    html = files[PRINT].decode('utf-8')
    check(html.count('<article ') == 50 and html.count('<audio ') == 15, 'printable cards')
    seen, sounds, codes = {}, set(), {}
    for (code, item), line in zip(lessons(files), guide, strict=True):
        grade = str(item['grade'])
        place = item.get('current', item)
        ids = item['diagnostic_questions']
        codes[tuple(ids)] = code
        check(line[:3] == [code, grade, item.get('subject', '英语')] and line[3] in ('小学', '初中'), code)
        check(line[4:14] == [place.get('name') or item['edition'], place['volume'], str(item['printed']),
                              place['reference'], place['chapter'], item['topic'], item['title'],
                              str(item.get('topic_grade', grade)), *ids], code)
        check(line[14] and line[15] and line[16].endswith('.pdf#page=' + str(int(line[15]) + 3))
              and line[17] and line[26] and len(ids) == 2, code)
        if code.startswith('K'):
            check(line[14] == item['section'], code)
        check(line[18] == item['same'] and line[21] == item['cross'] and all(line[18:24])
              and line[28] and line[28] != line[2], code)
        later = code in ('P08', 'P09', 'P13')
        check(later == bool(item.get('teacher_only_links')) == line[30].startswith('仅供教师备课'), code)
        for level in [int(line[27]), int(line[29])]:
            check(level in (4, 5) if later else 1 <= level <= int(grade), code)
        for i, qid in enumerate(ids):
            task, key = tasks[len(seen)], answers[len(seen)]
            num = f'{code}-{i+1}'
            check(task[:6] == [num, grade, line[2], line[3], place['volume'], ('基础', '迁移')[i]]
                  and len(task) == 15 and task[7] and not task[-1], qid)
            check(key[:4] == [num, qid, item['topic'], item['title']] and all(key[-2:]), qid)
            check(qid not in seen and qid not in html and html.count(f'id="{num}"') == 1, num)
            card = html.split(f'id="{num}"', 1)[1].split('</section>', 1)[0]
            check(escape(task[7]) in card and all(escape(t) in card for t in task[8:12]), num)
            if task[6] == '单选':
                check(key[4] in list('ABCD') and task[8 + 'ABCD'.index(key[4])] == key[5], qid)
            else:
                check(task[6] == '短答' and not key[4] and key[5] and not any(task[8:12]), qid)
            if task[13]:
                path = 'student/' + task[13]
                check(path == f'student/录音/{num}.wav' and f'src="{task[13]}"' in card, num)
                with wave.open(io.BytesIO(files[path])) as sound:
                    check(sound.getnframes() > 0 and sound.getframerate() > 0, path)
                sounds.add(path)
            seen[qid] = task, key
    check(len(sounds) == 15 and set(files) == INFO | set(SHEETS) | {PRINT} | sounds, 'pack files')
    for row, p in zip(earlier, json.loads(files['placements.json']), strict=True):
        ref = codes[tuple(p['diagnostic_questions'])] if p['action'] != '已有入口' else ''
        check(row[0] == ref and row[11:13] == p['diagnostic_questions'] and row[7] == p['current']['reference'],
              p['topic'])
    for row, p in zip(bridge, json.loads(files['bridge.json']), strict=True):
        check(row[10:14] == [p['recommendation'], p['section'], *p['recommended_pair']]
              and row[14] == codes.get(tuple(p['recommended_pair']), 'R719'), p['topic'])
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
    check((len(main), len(extra), len(pages)) == (23247, 100, 9543), 'R720 grade totals')
    shared = seen.keys() & (main.keys() | extra.keys())
    check(len(shared) == 71, f'{len(shared)} shared questions')
    for qid in shared:
        student, answer = seen[qid]
        folder, task, key = (main if qid in main else extra)[qid]
        check(answer[1:] == key and student[5:13] == [task[4], task[3], *task[6:12]]
              and bool(student[13]) == bool(task[14]), qid)
    added = set()
    for code, item in lessons(files):
        if code.startswith('K'):
            pair = item['diagnostic_questions']
            added.update(pair)
            check(pages[item['topic']][13:] == pair, code)
            for qid in pair:
                check(main[qid][0] == f"grade-{item['grade']}/{item['subject']}/", qid)
    if previous:
        with ZipFile(previous) as z:
            before, old_extra, old_pages = indexes(z)
        check((len(before), len(old_extra), len(old_pages)) == (23193, 100, 9516), 'R719 totals')
        check(old_extra == extra and old_pages.items() <= pages.items(), 'previous pages')
        check(main.keys() - before.keys() == added, 'worksheet additions')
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
    print('R720 OK · 50 pairs, 100 questions, 15 recordings')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('bundle', type=Path)
    parser.add_argument('--grades', type=Path)
    parser.add_argument('--previous', type=Path)
    args = parser.parse_args()
    if args.previous and not args.grades:
        parser.error('--previous requires --grades')
    verify(**vars(args))
