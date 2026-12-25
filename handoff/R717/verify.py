"""Check the R717 teaching pack and optionally compare full grade downloads."""
import argparse
import csv
from hashlib import sha256
import io
import json
from pathlib import Path
from zipfile import ZipFile


INFO = {'README.md', 'grammar.md', 'grammar.json', 'topics.json', 'pairs.json',
        'plays.json', 'links.json', 'invite.json', 'verify.py'}
SHEETS = ('student/题目.csv', 'teacher/答案.csv', 'teacher/教学索引.csv')


def check(ok, label):
    if not ok:
        raise ValueError(label)


def rows(z, name):
    with io.TextIOWrapper(z.open(name), encoding='utf-8-sig', newline='') as stream:
        return list(csv.reader(stream))[1:]


def selections(files):
    new = json.loads(files['topics.json'])
    pairs = json.loads(files['pairs.json'])
    grammar = json.loads(files['grammar.json'])['selected']
    check((len(new), len(pairs), len(grammar)) == (8, 28, 16), 'selection counts')
    yield from (('新增知识点', t) for t in new)
    yield from (('分册选练', t) for t in pairs)
    for item in grammar:
        yield '理解题', dict(item, subject='英语', diagnostic_questions=item['questions'])


def check_pack(bundle, files):
    tasks, answers, guide = [rows(bundle, name) for name in SHEETS]
    check((len(tasks), len(answers), len(guide)) == (104, 104, 52), 'lesson inventory')
    selected = {tuple(s['diagnostic_questions']): (label, s) for label, s in selections(files)}
    used, sounds = set(), set()
    for n, lesson in enumerate(guide):
        code, grade, subject, kind, title, book, volume, page, url, section, pdf, basic, transfer = lesson[:13]
        label, item = selected.pop((basic, transfer))
        key = item['topic']
        check(lesson[:5] == [f'{n + 1:02}', str(item['grade']), item['subject'], label, item['title']], key)
        check([volume, page, url, section] == [item['volume'], str(item['printed']),
                                               item['reference'], item['section']], key)
        check(pdf.startswith('https://') and '.pdf#page=' in pdf and book and all(lesson[13:]), key)
        for i, qid in enumerate((basic, transfer)):
            student, answer = tasks[2 * n + i], answers[2 * n + i]
            check(student[:6] == [code, grade, subject, qid, key, ('基础', '迁移')[i]], qid)
            check(answer[:4] == [code, qid, key, title] and all(answer[-2:]), qid)
            check(qid not in used and student[6] and student[7] and not student[-1], qid)
            if answer[4]:
                check(answer[4] in list('ABCD') and student[8 + 'ABCD'.index(answer[4])] == answer[5], qid)
            else:
                check(student[6] == '数值' and answer[5], qid)
            used.add(qid)
            if student[-2]:
                path = 'student/' + student[-2]
                wav = bundle.read(path)
                check(path.startswith('student/audio/') and wav[:4] == b'RIFF' and wav[8:12] == b'WAVE', path)
                sounds.add(path)
    check(not selected and len(sounds) == 2, 'selection or audio')
    check(set(files) == INFO | set(SHEETS) | sounds, 'unexpected file')
    return used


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


def compare(main, extra, sources, old, files):
    earlier, original, references = indexes(old)
    topics = json.loads(files['topics.json'])
    pairs = json.loads(files['pairs.json'])
    grammar = json.loads(files['grammar.json'])
    check((len(earlier), len(original), len(references)) == (23127, 16, 9483), 'R716 totals')
    check(earlier.keys() <= main.keys() and original.items() <= extra.items(), 'missing R716 questions')
    check(main.keys() - earlier.keys() == {q for t in topics for q in t['diagnostic_questions']}, 'new IDs')
    check(extra.keys() - original.keys() == {q for t in pairs for q in t['diagnostic_questions']}, 'extra IDs')
    edited = {r['id'] for r in grammar['revisions']} & earlier.keys()
    check(len(edited) == 9, 'revised main questions')
    for qid, (root, t, a) in earlier.items():
        folder, task, key = main[qid]
        check(root == folder and task[:3] == t[:3] and task[4:6] == t[4:6], qid)
        # An offline copy has relative WAV filenames instead of remote URLs.
        check(bool(t[-2]) == bool(task[-2]), qid)
        changed = (task[:-2], key) != (t[:-2], a)
        check(changed == (qid in edited), qid)
    check(sources.keys() - references.keys() == {t['topic'] for t in topics}, 'new grade rows')
    changed = {key for key, row in references.items() if sources[key] != row}
    check(changed == {'english.institutional-abbreviation-first-mention-and-source',
                      'english.fltrp-wusi-nine-distinct-transport-means',
                      'english.yilin-nine-upper-distinct-connector-subject-agreement'}, 'page corrections')


def verify(bundle, grades=None, previous=None):
    check(grades or not previous, 'Supply --grades when comparing releases')
    with ZipFile(bundle) as z:
        manifest = json.loads(z.read('state.json'))['sha256']
        check(sorted(z.namelist()) == sorted([*manifest, 'state.json']) and not z.testzip(), 'ZIP')
        files = {name: z.read(name) for name in manifest}
        for name, data in files.items():
            check(sha256(data).hexdigest() == manifest[name], name)
        selected = check_pack(z, files)
        if grades:
            with ZipFile(grades) as full:
                check(not full.testzip() and len(set(full.namelist())) == len(full.namelist()), 'grades ZIP')
                main, extra, sources = indexes(full)
                check((len(main), len(extra), len(sources)) == (23143, 72, 9491), 'R717 totals')
                check(selected <= (main.keys() | extra.keys()), 'unknown exercise')
                for label, r in selections(files):
                    if label != '分册选练':
                        page = sources[r['topic']]
                        check(page[11] == r['reference'] and page[13:] == r['diagnostic_questions'], r['topic'])
                for row, answer in zip(rows(z, SHEETS[0]), rows(z, SHEETS[1]), strict=True):
                    qid = row[3]
                    root, task, key = (main if qid in main else extra)[qid]
                    check(root == f'grade-{row[1]}/{row[2]}/' and answer[1:] == key, qid)
                    check(row[5:13] == [task[4], task[3], *task[6:12]], qid)
                    check(bool(row[-2]) == bool(task[-2]), qid)
                    if row[-2] and not task[-2].startswith('https://'):
                        check(files['student/' + row[-2]] == full.read(root + 'student/' + task[-2]), qid)
                if previous:
                    with ZipFile(previous) as old:
                        compare(main, extra, sources, old, files)
    print('R717 OK · 52 pairs, 104 questions, 2 audio files')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('bundle', type=Path)
    parser.add_argument('--grades', type=Path)
    parser.add_argument('--previous', type=Path)
    verify(**vars(parser.parse_args()))
