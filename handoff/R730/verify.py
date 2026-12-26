"""Verify the standalone R730 download. No repository or third-party packages required."""
import argparse
from collections import Counter
import csv
from hashlib import file_digest, sha256
import io
import json
import re
from pathlib import Path
import wave
from xml.etree import ElementTree
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
NAME = 'Knowhow-R730-handoff.zip'
MARKER = b'<script id="data" type="application/json">'


def check(condition, label):
    if not condition:
        raise ValueError(label)


def digest(path):
    with path.open('rb') as stream:
        return file_digest(stream, 'sha256').hexdigest()


def value(cell):
    cell = str(cell)
    return "'" + cell if cell.lstrip().startswith(('=', '+', '-', '@')) else cell


def worksheet(z, name, count, index=(0,)):
    data = csv.reader(io.StringIO(z.read(name+'.csv').decode('utf-8-sig'), newline=''))
    columns = len(next(data))
    out = {}
    for row in data:
        key = tuple(row[i] for i in index)
        check(key not in out and all(key) and columns == len(row), (name, key))
        for column, cell in enumerate(row):
            # CSV stores numeric answers as numbers, including negative results.
            if name == 'teacher/题库答案' and column == 5 and re.fullmatch(r'-[0-9]+(?:[.][0-9]+)?', cell):
                continue
            check(value(cell) == cell, (name, key))
        out[key] = row
    check(len(out) == count, name)
    return out


def embedded(z, name):
    html = z.read(name)
    check(html.count(MARKER) == 1, name)
    return json.loads(html.split(MARKER)[1].split(b'</script>')[0])


def contents(z, state, *, all_grades=False):
    # The R731 unit workbook keeps the same bank, routes and role boundaries.
    count = 1482 if all_grades else 388
    exercise_file = 'student/课堂题' if all_grades else 'student/九年级课堂题'
    manifest = json.loads(z.read('sha256.json'))
    check(len(z.namelist()) == (207 if all_grades else 205) and set(z.namelist()) == set(manifest) | {'sha256.json'}, 'Members')
    for name, expected in manifest.items():
        check(sha256(z.read(name)).hexdigest() == expected, name)
    teacher, student = embedded(z, 'index.html'), embedded(z, 'student/练习.html')
    check(set(student) == {'rows', 'questions'} and student['questions'] == teacher['questions'], 'Student copy')
    questions, solutions = student['questions'], teacher['solutions']
    check(questions.keys() == solutions.keys() and len(questions) == 1421 + count, 'Answer count')
    bank = worksheet(z, 'student/题库练习', 1421)
    keys = worksheet(z, 'teacher/题库答案', 1421)
    tasks = worksheet(z, exercise_file, count, (1,))
    answers = worksheet(z, 'teacher/课堂答案', count, (1,))
    guide = worksheet(z, 'teacher/选练对照', 741)
    register = worksheet(z, 'teacher/逐题登记', 1501, (0, 1, 2))
    standards = worksheet(z, 'teacher/课标', 743, (0, 1))
    paths = worksheet(z, 'teacher/关联', 1482, (0, 1))
    proof = worksheet(z, 'teacher/核对依据', 2233 if all_grades else 584, (0, 1))
    clips = worksheet(z, 'teacher/听力原文', 86)
    groups, used, prompts, original, assets = set(), set(), set(), set(), set()
    for r, public in zip(teacher['rows'], student['rows'], strict=True):
        code = r['id']
        check(set(public) == {'id', 'pick', 'grade', 'subject', 'title', 'edition', 'volume', 'unit',
                              'chapter', 'printed', 'kind', 'classroom', 'bank', 'supplement'}, code)
        check(code not in groups and all(r[k] == v for k, v in public.items()), code)
        groups.add(code)
        check(guide[code,][1:17] == [value(r[k]) for k in (
            'pick', 'subject', 'grade', 'main', 'edition', 'volume', 'unit', 'topic', 'title',
            'origin', 'original', 'chapter', 'location', 'printed', 'reference', 'kind')], code)
        check(r['token'] == ['page', r['grade'], r['edition'], r['volume'], r['unit'], r['chapter'],
                             r['reference'], r['location'], sorted(solutions[n]['bankId'] for n in r['bank'])], code)
        note = r['note'] + (' '+r['advice'] if all_grades and r.get('advice') else '')
        check(standards[code, r['status']][2:] == list(map(value, (
            r['section'], r['outcome'], r['number'], r['standardUrl'], note, r['school']))), code)
        check(len(r['classroom']) == (2 if all_grades or r['grade'] == 9 else 0), code)
        check(len(r['supplement']) == (2 if code in ('J0148', 'J0178') else 0), code)
        if r['supplement']:
            check(standards[code, '课标补练'][2:6] == list(map(value, r['alternative'])), code)
        for p in r['paths']:
            check(1 <= p['grade'] <= r['grade'] and (p['label'] == '同科') == (p['subject'] == r['subject']), code)
            route = paths[code, p['label']]
            check(route[2:6] == [p['subject'], str(p['grade']), p['key'], p['name']]
                  and route[7:] == [value(p['first']), value(p['second']), *p['pair']], code)
        for label, material, url in r['evidence']:
            check(proof[code, label][2:4] == [material, url], code)
        for field, label in [('classroom', '课堂任务'), ('bank', '题库练习'), ('supplement', '课标补练')]:
            ids = r[field]
            if not ids:
                continue
            check({questions[n]['mode'] for n in ids} == {'基础', '迁移'}, code)
            for n in ids:
                q, s = questions[n], solutions[n]
                used.add(n)
                check(set(q) == {'mode', 'type', 'prompt', 'options', 'caption', 'unit', 'figure', 'audio'}, n)
                check(q['prompt'] and s['answer'] and s['feedback'], n)
                if field == 'classroom':
                    check(tasks[n,] == [code, n, r['subject'], value(r['title']), q['mode'], value(q['prompt']), ''], n)
                    check(answers[n,] == [code, n, value(s['answer']), value(s['feedback']), value(r['focus'])], n)
                    prompts.add(q['prompt'])
                    continue
                if field == 'bank':
                    original.add(n)
                check(register[code, label, n][3:] == [s['bankId'], q['mode'], '、'.join(s['sections']) or '未单独登记'], n)
                if field == 'supplement' or r['status'] == '同条登记':
                    check((r['alternative'][0] if field == 'supplement' else r['section']) in s['sections'], n)
                b, k = bank[n,], keys[n,]
                check(b[1:4] == [s['bankId'], r['topic'], str(r['main'])] and b[4:6] == [q['type'], q['mode']], n)
                check(b[7:12] == [value(q['prompt']), *map(value, q['options']), *(['']*(4-len(q['options'])))], n)
                check(b[12:] == [value(q['unit']), value(q['caption']), q['figure'], q['audio'], ''], n)
                check(k[1:3] == b[1:3] and k[-1] == value(s['feedback']), n)
                if q['options']:
                    ix = 'ABCD'.index(k[4])
                    check(k[5] == value(q['options'][ix]) and s['answer'] == k[4]+' · '+q['options'][ix], n)
                elif q['type'] == '短答':
                    check(' 或 '.join(json.loads(k[5])) == s['answer'], n)
                else:
                    check(s['answer'] == f"{float(k[5]):g} {q['unit']}".strip(), n)
                if q['audio']:
                    name = 'student/'+q['audio']
                    assets.add(name)
                    clip = z.read(name)
                    check(clips[n,][1:] == [s['bankId'], '../'+name, value(s['transcript']), sha256(clip).hexdigest()], n)
                    with wave.open(io.BytesIO(clip), 'rb') as wav:
                        check(wav.getnframes() > 0 and wav.getframerate() > 0, n)
                if q['figure']:
                    name = 'student/'+q['figure']
                    assets.add(name)
                    check(ElementTree.fromstring(z.read(name)).tag.endswith('svg'), n)
    check(assets == {name for name in manifest if name.endswith(('.svg', '.wav'))}, 'Media references')
    check(len(assets) == 191 and len(groups) == 741 and len(original) == 1418 and used == questions.keys(), 'Inventory')
    check(len(prompts) == state['classroom'] == count, 'Classroom tasks')
    check(Counter(r['status'] for r in teacher['rows']) == state['statuses'], 'Curriculum')
    return {r[4] for r in proof.values()}


def match_files(directory, wanted):
    count = len(wanted)
    for path in directory.rglob('*'):
        if path.is_file() and not path.is_symlink():
            wanted.discard(digest(path))
    check(not wanted, ('Missing originals', sorted(wanted)))
    print(f'Matched {count} distinct source files.')


def verify_book(directory=None):
    state = json.loads((HERE/'book-state.json').read_bytes())
    path = HERE/'Knowhow-R730-math-9.zip'
    check(digest(path) == state['sha256'], path.name)
    with ZipFile(path) as z:
        manifest = json.loads(z.read('sha256.json'))
        check(len(z.namelist()) == 70 and set(z.namelist()) == set(manifest) | {'sha256.json'}, 'Book members')
        for name, expected in manifest.items():
            check(sha256(z.read(name)).hexdigest() == expected, name)
        teacher, student = embedded(z, 'index.html'), embedded(z, 'student/练习.html')
        check(teacher['volume'] and student['volume'] and set(student) == {'volume', 'rows', 'questions'}, 'Book')
        questions = student['questions']
        check(teacher['questions'] == questions and teacher['solutions'].keys() == questions.keys(), 'Book answers')
        guide = worksheet(z, 'teacher/逐页对照', 177, (3,))
        routes = worksheet(z, 'teacher/关联', 354, (0, 1))
        bank = worksheet(z, 'student/题库练习', 354)
        keys = worksheet(z, 'teacher/题库答案', 354)
        tasks = worksheet(z, 'student/课堂题', 330)
        answers = worksheet(z, 'teacher/课堂答案', 330)
        pages, groups, assignments, used, figures = {}, set(), {}, set(), set()
        for r, card in zip(teacher['rows'], student['rows'], strict=True):
            code, seq = r['id'], r['ordinal']
            check(code not in groups and all(card[k] == r[k] for k in card), code)
            groups.add(code)
            info = guide[code,]
            check(info[:8] == list(map(value, [seq, r['printed'], r['image'], code, r['topic'],
                                                r['title'], r['chapter'], r['reference']])), code)
            check(r['printed'] == ('' if seq in (1, 23, 60, 86) else str(seq)), code)
            check(pages.setdefault(seq, (info[7], info[8])) == (info[7], info[8]), code)
            check(info[9:13] == card['classroom'] + card['bank'], code)
            check(info[13:] == [value(r[k]) for k in ('section', 'outcome', 'number', 'standardUrl')], code)
            check(assignments.setdefault(r['topic'], card['classroom']) == card['classroom'], code)
            for label in ['同科', '跨科']:
                route = routes[code, label]
                check(int(route[3]) <= 9 and (route[2] == '数学') == (label == '同科'), code)
            for field in ('bank', 'classroom'):
                check([questions[n]['mode'] for n in card[field]] == ['基础', '迁移'], code)
                for n in card[field]:
                    q, a = questions[n], teacher['solutions'][n]
                    check('answer' not in q and 'feedback' not in q, n)
                    used.add(n)
                    if field == 'classroom':
                        check(tasks[n,][1:] == [value(r['title']), q['mode'], value(q['prompt']), ''], n)
                        check(answers[n,][1:] == [r['topic'], value(a['answer']), value(a['feedback']), value(r['focus'])], n)
                    else:
                        check(keys[n,][1] == bank[n,][1] == a['bankId'] and r['section'] in a['sections'], n)
                        check(bank[n,][7] == value(q['prompt']) and keys[n,][-1] == value(a['feedback']), n)
                        if q['figure']:
                            filename = 'student/'+q['figure']
                            check(ElementTree.fromstring(z.read(filename)).tag.endswith('svg'), n)
                            figures.add(filename)
        check(len(assignments) == 165 and len(groups) == 177 and len(figures) == 60, 'Volume scope')
        check(set(pages) == set(range(1, 113)) and len(used) == 684 and used == questions.keys(), 'Book pages')
    if directory:
        match_files(directory, {item[1] for item in pages.values()})
    print('Verified 112 pages, 165 topics, 177 groups, 330 classroom tasks and 354 bank items.')


def verify_grades():
    state = json.loads((HERE/'state.json').read_bytes())
    path = HERE/'Knowhow-R730-grades-1-9.zip'
    check(digest(path) == state['grades_sha256'], path.name)
    with ZipFile(path) as z:
        check(len(set(z.namelist())) == 643 and z.testzip() is None, path.name)
        for grade in range(1, 10):
            for subject in ('数学', '英语'):
                for role in ('student', 'teacher'):
                    base = f'grade-{grade}/{subject}/{role}/'
                    check(any(n.startswith(base) for n in z.namelist()), base)
    print('Verified Grades 1–9 workbooks.')


def verify(directory=None):
    state = json.loads((HERE/'state.json').read_bytes())
    check(digest(HERE/NAME) == state['sha256'], NAME)
    with ZipFile(HERE/NAME) as z:
        references = contents(z, state)
    if directory:
        files = json.loads((HERE/'sources.json').read_bytes())
        wanted = {r['sha256'] for r in files.values()}
        check(references == wanted and len(wanted) == 138, 'Evidence')
        match_files(directory, wanted)
    print('Verified 741 groups, 388 classroom tasks, 1,421 bank items, 86 recordings and 105 figures.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--sources', type=Path, help='local copies of the source files named in sources.json')
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument('--book', action='store_true', help='check the Grade 9 math volume')
    mode.add_argument('--grades', action='store_true', help='check the Grades 1–9 ZIP')
    args = parser.parse_args()
    if args.grades:
        if args.sources:
            parser.error('Use --sources with the unit or book workbook')
        verify_grades()
    elif args.book:
        verify_book(args.sources)
    else:
        verify(args.sources)
