"""Verify all five R725 downloads locally using only the Python standard library."""
from collections import Counter, defaultdict
import csv
from hashlib import sha256
import io
import json
from pathlib import Path
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
PACKS = {'M': 'math', 'P': 'english-1-6', 'J': 'english-7-9'}


def check(condition, item):
    if not condition:
        raise ValueError(item)


def table(zipfile, name):
    with zipfile.open(name + '.csv') as raw:
        rows = csv.reader(io.TextIOWrapper(raw, encoding='utf-8-sig', newline=''))
        width = len(next(rows))
        for row in rows:
            check(len(row) == width, (name, rows.line_num))
            yield row


def records(z, name, count, key=0):
    result = {}
    for row in table(z, name):
        check(row[key] and row[key] not in result, (name, row[key]))
        result[row[key]] = row
    check(len(result) == count, (name, count))
    return result


def members(z):
    hashes = json.loads(z.read('sha256.json'))
    check(len(z.namelist()) == len(hashes)+1 and set(z.namelist()) == set(hashes) | {'sha256.json'},
          z.filename)
    for name, digest in hashes.items():
        check(sha256(z.read(name)).hexdigest() == digest, name)


def safe(value):
    text = str(value)
    return "'" + text if text.lstrip().startswith(('=', '+', '@', '-')) else text


def exercises(z, data, stats):
    count = stats['diagnostics'] + 2*stats['lessons']
    tasks = records(z, 'student/题目', count)
    answers = records(z, 'teacher/答案', count)
    check(tasks.keys() == answers.keys() == data.keys(), 'Question codes')
    check(len({r[1] for r in tasks.values()}) == count, 'Repeated question ID')
    media = set()
    for code, row in tasks.items():
        q, answer = data[code], answers[code]
        check(answer[1:3] == row[1:3] and answer[5] and answer[-1] and not row[-1], code)
        check(row[4:6] == [q['type'], q['mode']] and row[7] == safe(q['prompt']), code)
        check([s for s in row[8:12] if s] == [safe(v) for v in q['options']], code)
        if answer[4]:
            check(answer[4] in ('A', 'B', 'C', 'D') and row[8+'ABCD'.index(answer[4])] == answer[5], code)
        check(row[12:16] == [safe(q[k]) for k in ('unit', 'caption', 'figure', 'audio')], code)
        media.update('student/' + f for f in row[14:16] if f)
    check(media == {n for n in z.namelist() if n.endswith(('.wav', '.svg'))}, 'Missing or unused media')
    check(sum(n.endswith('.wav') for n in media) == stats['audio'] and
          len(media) == stats['audio'] + stats['figures'], 'Media counts')
    return tasks


def verify_book(z, prefix, stats, indexed, ids, topics):
    members(z)
    html = z.read('student/练习.html').decode()
    data = json.loads(html.split('<script id="data" type="application/json">', 1)[1].split('</script>', 1)[0])
    tasks = exercises(z, data['questions'], stats)
    pages = records(z, 'teacher/分册选练', stats['entries'])
    tips = records(z, 'teacher/课堂提示', stats['entries'])
    refs = records(z, 'teacher/课标查阅', stats['sections'], 1)
    lessons = records(z, 'teacher/课堂题', stats['lessons'])
    cards = {r['id']: r for r in data['rows']}
    check(len(cards) == len(data['rows']) and cards.keys() == pages.keys() | lessons.keys(), prefix)
    check(pages.keys() == indexed.keys() == tips.keys(), prefix)
    check(Counter(r[17] for r in pages.values()) == stats['status'], prefix)
    check({r[16] for r in pages.values() if r[16]} == lessons.keys(), prefix)
    routes = defaultdict(dict)
    for group, kind, subject, grade, peer, title, mid, reason, second, basic, transfer in table(z, 'teacher/关联'):
        p = pages[group]
        check(kind in ('同科', '跨科') and kind not in routes[group], group)
        check((p[1] == subject) == (kind == '同科') and 1 <= int(grade) <= int(p[2]), group)
        check(peer != p[11] and title and basic and transfer and basic != transfer and reason, group)
        check(bool(mid) == bool(second) and (kind == '跨科' or not mid), group)
        routes[group][kind] = (mid, peer)
    used = set()
    for group, page in pages.items():
        card, hint, entry = cards[group], tips[group], indexed[group]
        check(group.startswith(prefix) and page[1:14] == entry[:13] and
              [page[17], page[18], page[20], page[21]] == entry[17:21], group)
        check([card[k] for k in ('subject', 'grade', 'edition', 'volume', 'unit', 'chapter', 'kind')] ==
              [page[1], int(page[2]), *page[3:7], page[17]], group)
        check(page[19:21] == refs[page[18]][3:] and all(hint[1:5]), group)
        if page[17] in ('课堂观察', '预备级复习'):
            check(all(hint[5:]), group)
        check(routes[group] == {'同科': ('', entry[21]), '跨科': tuple(entry[22:])}, group)
        codes = []
        for i, mode in enumerate(('基础', '迁移')):
            part = page[14+i].split('、')
            check([tasks[c][1] for c in part] == entry[15+i].split('、'), group)
            check(all(tasks[c][2] == page[11] and tasks[c][5] == mode for c in part), group)
            codes.extend(part)
        check(codes == card['questions'] and len(set(codes)) == len(codes), group)
        used.update(codes)
        topics.add(page[11])
    check(len(used) == stats['diagnostics'], prefix)
    ids.update(tasks[c][1] for c in used)
    for code, row in lessons.items():
        group = row[1]
        page, card = pages[group], cards[code]
        check(code == 'T'+group == page[16] and card['kind'] == '原创课堂题', code)
        check(row[2:4] == [page[2], page[12]] and row[6] == page[18] and row[7], code)
        check(card['questions'] == row[4:6] and group in card['chapter'], code)
        for q, mode in zip(row[4:6], ('basic', 'transfer'), strict=True):
            check(tasks[q][1:3] == [f'R725-{group}-{mode}', page[11]], q)
            used.add(q)
    check(used == tasks.keys(), prefix)


def verify(root=HERE):
    state = json.loads((root / 'state.json').read_bytes())
    check(state['revision'] == 'R725', 'Revision')
    files = {k: root / ('Knowhow-R725-' + k + '.zip') for k in [*PACKS.values(), 'index', 'grades-1-9']}
    check({p.name: sha256(p.read_bytes()).hexdigest() for p in files.values()} == state['archives'], 'Archive SHA-256')
    with ZipFile(files['grades-1-9']) as grades:
        rows = list(table(grades, 'summary'))
        check(grades.testzip() is None and len(rows) == 18 and sum(int(r[2]) for r in rows) == 9555 and
              sum(int(r[3]) for r in rows) == 23271, 'Grade worksheets')
        main, extra = set(), set()
        for name in grades.namelist():
            if name.endswith('/student/题目.csv'):
                main.update(row[0] for row in table(grades, name[:-4]))
            elif name.endswith('/student/分册补充题.csv'):
                extra.update(row[1] for row in table(grades, name[:-4]))
        check(len(main) == 23271 and len(extra) == 1050 and main.isdisjoint(extra), 'Distinct grade IDs')
        check(any('句末标点' in r[4] for r in table(grades, 'grade-3/英语/teacher/课标查阅')), 'Punctuation')
    counts, paths, spare = Counter(), Counter(), 0
    topics, ids = set(), set()
    with ZipFile(files['index']) as z:
        members(z)
        for prefix, name in PACKS.items():
            indexed = {}
            for r in table(z, name+'/有题号'):
                grade, main = int(r[1]), int(r[12])
                check(1 <= grade <= 9 and prefix == ('M' if r[0] == '数学' else 'P' if grade <= 6 else 'J'), r[:3])
                check(r[13] == ('提前选练' if grade < main else '同年级' if grade == main else '后续复习'), r[10])
                check(r[15] and r[16] and r[21] and r[23] and bool(r[18]) == (r[17] != '高中拓展'), r[10])
                counts[r[17]] += 1
                paths['经同科' if r[22] else '直接跨科'] += 1
                if r[14]:
                    check(r[14] not in indexed and grade >= main, r[14])
                    indexed[r[14]] = r
            spare += sum(1 for _ in table(z, name+'/未单列题号'))
            with ZipFile(files[name]) as book:
                verify_book(book, prefix, state['workbooks'][prefix], indexed, ids, topics)
    check(counts == state['index'] and paths == state['paths'] and sum(counts.values()) == 61389, 'Scope')
    check(spare == state['unassigned'] == 2135, 'Unnumbered entries')
    check(len(ids) == state['diagnostics'] == 11508 and len(topics) == state['topics'] == 1892, 'Deduplication')
    for field, expected in (('entries', 8801), ('lessons', 19)):
        check(sum(w[field] for w in state['workbooks'].values()) == state[field] == expected, field)
    print('R725 OK. Five archives, 61,389 indexed entries, 8,801 selections, 11,508 bank questions, 19 lesson pairs.')


if __name__ == '__main__':
    verify()
