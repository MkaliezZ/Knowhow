"""Check a downloaded R728 ZIP and optionally match local textbook files by digest."""
import argparse
from collections import Counter
import csv
from hashlib import file_digest, sha256
from io import BytesIO, StringIO
import json
from pathlib import Path
import wave
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
NAME = 'Knowhow-R728-handoff.zip'
MARKER = '<script id="data" type="application/json">'


def check(condition, message):
    if not condition:
        raise ValueError(message)


def digest(path):
    with path.open('rb') as f:
        return file_digest(f, 'sha256').hexdigest()


def payload(archive, name):
    html = archive.read(name).decode('utf-8')
    check(html.count(MARKER) == 1, name)
    return json.loads(html.split(MARKER)[1].split('</script>')[0])


def sheet(archive, name, count, key=0):
    rows = csv.reader(StringIO(archive.read(name+'.csv').decode('utf-8-sig'), newline=''))
    header = next(rows)
    result = {}
    for row in rows:
        check(len(row) == len(header) and not any(
            cell.lstrip().startswith(('=', '+', '-', '@')) for cell in row), name)
        ident = row[key] if isinstance(key, int) else tuple(row[i] for i in key)
        check(ident and ident not in result, (name, ident))
        result[ident] = row
    check(len(result) == count, name)
    return result


def value(text):
    text = str(text)
    return "'" + text if text.lstrip().startswith(('=', '+', '@', '-')) else text


def pages(archive, state, teachers, changes):
    index = archive.read('index.html').decode()
    seen, topics, linked, statuses = set(), set(), set(), Counter()
    visible = 0
    for grade in range(1, 10):
        for stem, subject in [('math', '数学'), ('english', '英语')]:
            name = f'{stem}-{grade}.html'
            check(f'href="{name}"' in index, name)
            data = payload(archive, name)
            check((data['grade'], data['subject']) == (grade, subject), name)
            for row in data['rows']:
                code = row['id']
                check(code not in seen and code.startswith(stem[0].upper()+str(grade)+'-'), code)
                if code in changes:
                    change = changes[code]
                    check(change['reference'] == row['reference'] and change['topic'] == row['topic']
                          and all(row[k] == v for k, v in change['after'].items()), code)
                seen.add(code)
                topics.add(row['topic'])
                check(row['basic'] and row['transfer'] and row['same'] and row['cross'], code)
                check(row['section'] and row['standardUrl'].startswith('https://'), code)
                statuses[row['status']] += 1
                if row['printed']:
                    visible += 1
                if row['status'] == '同条登记':
                    check(not row.get('lesson'), code)
                    continue
                linked.add(code)
                r = teachers[code]
                check(r['grade'] == grade and r['subject'] == subject, code)
                check(row['status'] == ('课堂观察' if grade <= 2 else '备课参考'), code)
                for key in ('section', 'standardUrl', 'topic', 'lesson', 'focus', 'reference', 'location',
                            'edition', 'volume', 'chapter', 'printed', 'main'):
                    check(row[key] == r[key], (code, key))
                check(set(row['basic']+row['transfer']) == {q['bankId'] for q in r['bank']}, code)
    check(changes.keys() <= seen, 'Missing corrected page')
    check(linked == teachers.keys() and len(seen) == state['records'] == 61178, 'Selection IDs')
    check(len(topics) == 9555 and visible == 61051 and statuses == state['standards'], 'Index totals')


def workbook(z, teachers):
    student = payload(z, 'student/练习.html')
    cards = {r['id']: r for r in student['rows']}
    check(len(teachers) == len(student['rows']) == 140 and cards.keys() == teachers.keys(), 'Cards')
    questions = student['questions']
    tasks = sheet(z, 'student/课堂任务', 280, 1)
    answers = sheet(z, 'teacher/课堂答案', 280, 1)
    bank = sheet(z, 'student/原题', 266)
    keys = sheet(z, 'teacher/原题答案', 266)
    reg = sheet(z, 'teacher/原题登记', 286, (0, 1))
    routes = sheet(z, 'teacher/关联', 280, (0, 2))
    books = sheet(z, 'teacher/教材', 140)
    standards = sheet(z, 'teacher/课标', 140)
    audio = sheet(z, 'teacher/听力原文', 136)
    used, recordings, prompts = set(), set(), set()
    for code, r in teachers.items():
        card = cards[code]
        check(set(card) == {'id', 'grade', 'subject', 'edition', 'volume', 'unit', 'chapter',
                            'printed', 'title', 'lesson', 'questions', 'bank'}, code)
        check(all(card[k] == r[k] for k in card if k not in ('questions', 'bank')), code)
        check(books[code][9:13] == [r[k] for k in ('location', 'reference', 'sha256', 'topic')], code)
        check(standards[code][1:] == [value(r[k]) for k in (
            'kind', 'section', 'outcome', 'standardPage', 'standardUrl', 'usage', 'hint')], code)
        for label, field in [('同科', 'same'), ('跨科', 'cross')]:
            peer = r[field]
            check(peer[2] <= r['grade'] and (peer[3] == r['subject']) == (field == 'same'), code)
            check(routes[code, label][1:] == [r['anchor'], label, *map(value, peer)], code)
        for field in ('questions', 'bank'):
            check(card[field] == [q['id'] for q in r[field]], code)
            for q in r[field]:
                key = q['id']
                check(questions[key] == {k: q[k] for k in ('prompt', 'options', 'type', 'mode', 'audio')}, key)
                used.add(key)
                if field == 'questions':
                    check(tasks[key] == [code, key, str(r['grade']), r['subject'], value(r['lesson']),
                                         q['mode'], value(q['prompt'])], key)
                    check(answers[key] == [code, key, value(q['answer']), value(q['feedback'])], key)
                    prompts.add(q['prompt'])
                    continue
                check(reg[code, key][2:] == [q['bankId'], q['mode'], '、'.join(q['registered']) or '未单独登记'], key)
                check(keys[key][1] == bank[key][1] == q['bankId'] and not bank[key][-1], key)
                check(bank[key][7] == value(q['prompt']) and bank[key][-2] == q['audio'], key)
                if q['audio']:
                    recordings.add(key)
                    check(q['audio'] == f'audio/{key}.wav', key)
                    clip = z.read('student/'+q['audio'])
                    check(audio[key][1:3] == [q['bankId'], '../student/'+q['audio']]
                          and audio[key][4] and audio[key][5] == sha256(clip).hexdigest(), key)
                    with wave.open(BytesIO(clip), 'rb') as wav:
                        check(wav.getnframes() > 0 and wav.getframerate() > 0, key)
    check(used == questions.keys() == tasks.keys() | bank.keys() and len(prompts) == 280, 'Question IDs')
    check(recordings == audio.keys(), 'Recordings')
    return {'student/audio/'+k+'.wav' for k in recordings}


def sources(teachers, directory, changes):
    mapping = {}

    def add(record):
        source, sha = record['reference'].split('#')[0], record['sha256']
        check(mapping.setdefault(source, sha) == sha, source)

    for r in teachers.values():
        add(r)
    check(len(mapping) == 56, 'Textbook references')
    extra = json.loads((HERE/'extra.json').read_bytes())
    for code, row in teachers.items():
        links = extra.get(code, [])
        check([[e['page'], e['reference']] for e in links] == row['extra'], code)
        for entry in links:
            add(entry)
    for code, change in changes.items():
        check(change['evidence'][0]['reference'] == change['reference'], code)
        for item in change['evidence']:
            add(item)
    wanted = set(mapping.values())
    check(len(wanted) == 66 and len(changes) == 14, 'Source totals')
    for f in directory.rglob('*'):
        if f.is_file() and not f.is_symlink():
            wanted.discard(digest(f))
    check(not wanted, [url for url, sha in mapping.items() if sha in wanted])
    print('Matched 66 textbook and supporting files.')


def verify(directory=None, grades=False):
    state = json.loads((HERE/'state.json').read_bytes())
    if grades:
        path = HERE/'Knowhow-R728-grades-1-9.zip'
        check(digest(path) == state['grades_sha256'], path)
        with ZipFile(path) as z:
            check(z.testzip() is None, path)
        print('Verified Grades 1–9 worksheets.')
        return
    check(digest(HERE/NAME) == state['sha256'], NAME)
    with ZipFile(HERE/NAME) as z:
        members = json.loads(z.read('sha256.json'))
        names = ['index.html', '使用说明.txt', 'student/练习.html', 'teacher/备课.html',
                 'student/原题.csv', 'student/课堂任务.csv', 'teacher/课标.csv', 'teacher/教材.csv',
                 'teacher/课堂答案.csv', 'teacher/原题登记.csv', 'teacher/原题答案.csv',
                 'teacher/听力原文.csv', 'teacher/关联.csv']
        names.extend(f'{stem}-{g}.html' for g in range(1, 10) for stem in ('math', 'english'))
        check(len(z.namelist()) == len(members)+1 and set(z.namelist()) == members.keys() | {'sha256.json'},
              'Missing, duplicate or unexpected archive member')
        for name, sha in members.items():
            check(sha256(z.read(name)).hexdigest() == sha, name)
        rows = payload(z, 'teacher/备课.html')['rows']
        teachers = {r['id']: r for r in rows}
        check(len(teachers) == len(rows), 'Duplicate teacher IDs')
        check(set(names) | workbook(z, teachers) == members.keys(), 'Package layout')
        changes = json.loads((HERE/'changes.json').read_bytes()) if directory else {}
        pages(z, state, teachers, changes)
        if directory:
            sources(teachers, directory, changes)
    print('Verified 61,178 records, 140 groups, 280 tasks, 266 bank questions and 136 recordings.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument('--sources', dest='directory', type=Path, help='directory of local originals, checked by file digest')
    mode.add_argument('--grades', action='store_true', help='check the separate grade workbook ZIP')
    verify(**vars(parser.parse_args()))
