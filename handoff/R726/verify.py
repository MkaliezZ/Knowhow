"""Verify R726 offline with just state.json, both ZIPs and the Python standard library."""
from collections import Counter, defaultdict
import csv
from hashlib import sha256
import io
import json
from math import isfinite
from pathlib import Path
import re
import wave
import xml.etree.ElementTree as ET
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
PACKS = {'M': ('math', 1569), 'P': ('english-1-6', 320), 'J': ('english-7-9', 246)}
EXTENSIONS = {'J0245': 'R724 E7344', 'J0246': 'R724 E7345'}
MARKER = '<script id="data" type="application/json">'


def check(condition, item):
    if not condition:
        raise ValueError(item)


def members(z):
    hashes = json.loads(z.read('sha256.json'))
    names = z.namelist()
    check(len(names) == len(hashes) + 1 and set(names) == set(hashes) | {'sha256.json'}, z.filename)
    for name, digest in hashes.items():
        check(sha256(z.read(name)).hexdigest() == digest, name)
    return hashes


def table(z, name, width):
    with z.open(name + '.csv') as raw:
        rows = csv.reader(io.TextIOWrapper(raw, encoding='utf-8-sig', newline=''), strict=True)
        header = next(rows)
        check(len(set(header)) == len(header) == width and all(header), name)
        for row in rows:
            check(len(row) == width, (name, rows.line_num))
            yield row


def records(z, name, width):
    result = {}
    for row in table(z, name, width):
        check(row[0] and row[0] not in result, (name, row[0]))
        result[row[0]] = row
    return result


def safe(value):
    return "'" + value if value.lstrip().startswith(('=', '+', '@', '-')) else value


def exercises(z, data, state):
    tasks = records(z, 'student/题目', 17)
    answers = records(z, 'teacher/答案', 11)
    check(tasks.keys() == answers.keys() == data.keys(), 'Question codes')
    check(len({r[1] for r in tasks.values()}) == len(tasks) == state['questions'] + 2*state['classroom'],
          'Repeated or missing question IDs')
    media = set()
    for code, r in tasks.items():
        q, a = data[code], answers[code]
        check(re.fullmatch(r'Q[MJP]\d{4}', code) and all(r[:8]) and not r[-1], code)
        check(a[1:3] == r[1:3] and a[3] and a[5] and all(a[9:]) and r[6] in ('是', '否'), code)
        check(set(q) == {'type', 'mode', 'prompt', 'options', 'unit', 'caption', 'figure', 'audio'}, code)
        check(r[4:6] == [q['type'], q['mode']] and r[7] == safe(q['prompt']), code)
        check(r[12:16] == [safe(q[k]) for k in ('unit', 'caption', 'figure', 'audio')], code)
        options = [safe(s) for s in q['options']]
        check(r[8:12] == options + ['']*(4-len(options)) and r[12] == a[6], code)
        if r[4] == '单选':
            check(2 <= len(options) <= 4 and all(options) and len(set(options)) == len(options), code)
            check(a[4] in tuple('ABCD'[:len(options)]) and options['ABCD'.index(a[4])] == a[5]
                  and not any(a[6:9]), code)
        else:
            check(not options and not a[4], code)
            if r[4] == '数值':
                check(isfinite(float(a[5])) and isfinite(float(a[7])) and float(a[7]) >= 0 and not a[8], code)
            else:
                check(r[4] == '短答' and a[8] in ('是', '否') and not any(a[6:8]), code)
                accepted = json.loads(a[5])
                check(isinstance(accepted, list) and accepted and all(s.strip() for s in accepted), code)
        check(bool(r[13]) == bool(r[14]), code)
        if r[14]:
            name = 'student/' + r[14]
            check(r[14] == f'figures/{code}.svg', code)
            svg = ET.fromstring(z.read(name))
            check(svg.tag == '{http://www.w3.org/2000/svg}svg'
                  and svg.findtext('{*}title') == q['caption'] and len(svg) > 2, name)
            media.add(name)
        if r[15]:
            name = 'student/' + r[15]
            raw = z.read(name)
            check(r[15] == 'audio/' + sha256(raw).hexdigest()[:16] + '.wav', code)
            with wave.open(io.BytesIO(raw)) as sound:
                frames = sound.getnframes()
                check(frames > 0 and len(sound.readframes(frames)) ==
                      frames * sound.getsampwidth() * sound.getnchannels(), name)
            media.add(name)
    check(sum(n.endswith('.wav') for n in media) == state['audio']
          and len(media) == state['audio'] + state['figures'], 'Media counts')
    return tasks, answers, media


def links(z, pages, state):
    routes = defaultdict(dict)
    for group, kind, subject, grade, peer, title, via, reason, second, basic, transfer in table(z, 'teacher/关联', 11):
        page = pages[group]
        check(kind in ('同科', '跨科') and kind not in routes[group], group)
        check((page[1] == subject) == (kind == '同科') and 1 <= int(grade) <= int(page[2]), group)
        check(title and peer and peer != page[11] and basic and transfer and basic != transfer and reason, group)
        check(bool(via) == bool(second) and (kind == '跨科' or not via) and via not in (page[11], peer), group)
        routes[group][kind] = (via, peer)
    check(routes.keys() == pages.keys() and all(len(v) == 2 for v in routes.values()), 'Review routes')
    check(Counter('经同科' if v['跨科'][0] else '直接跨科' for v in routes.values()) == state['paths'], 'Paths')
    return routes


def leaf(url):
    match = re.search(r'/assets/([0-9a-f-]{36})[.]t/.*/image/(\d+)[.]jpg$', url)
    if not match:
        match = re.fullmatch(r'https://jks-ai[.]bdfz[.]net/pdf/([0-9a-f-]{36})#page=(\d+)', url)
    return match.groups() if match else url if '#page=' in url else None


def check_origin(p, old):
    code, how = p[0], p[14]
    if how == '校正栏目':
        check(code.startswith('M') and old[1:5] == p[1:5] and old[9] == p[9] and old[14] == how, code)
        check(p[5:8] + [p[9]] == p[15:19] and p[21], code)
        return
    check(old == p[:15], code)
    if how == '新增原页':
        check(code[0] in 'PJ' and p[5] == p[15] and p[17] and p[18] and p[21], code)
        return
    same_page = leaf(p[9]) and leaf(p[9]) == leaf(p[18])
    same_name = p[6] and p[6] == p[16]
    if same_page:
        expected = '同页同栏' if same_name else '同页参照'
    elif same_name:
        expected = '同名参照'
    elif p[5] and p[5] == p[15]:
        expected = '同单元参照'
    else:
        expected = '同章参照' if p[6] and p[6] == p[15] else '同册参照'
    check(how == expected, (code, how, expected))


def verify_book(z, state):
    hashes = members(z)
    html = z.read('student/练习.html').decode()
    check(html.count(MARKER) == 1, 'Missing or repeated HTML data')
    data = json.loads(html.split(MARKER)[1].split('</script>', 1)[0])
    tasks, answers, media = exercises(z, data['questions'], state)
    expected = {'使用说明.txt', 'student/练习.html', 'student/题目.csv'}
    expected.update('teacher/' + name + '.csv' for name in '答案 选练对照 原入口 题目出处 关联 课堂题 课标查阅'.split())
    check(hashes.keys() == expected | media, 'Missing or unused workbook members')
    pages = records(z, 'teacher/选练对照', 27)
    old = records(z, 'teacher/原入口', 15)
    sources = records(z, 'teacher/题目出处', 9)
    lessons = records(z, 'teacher/课堂题', 11)
    groups = {f'{prefix}{n:04d}' for prefix, (_, count) in PACKS.items() for n in range(1, count+1)}
    check(pages.keys() == old.keys() == sources.keys() == groups and len(groups) == state['entries'], 'Groups')
    check({p[21] for p in pages.values() if p[21]} == lessons.keys() and len(lessons) == state['classroom'],
          'Classroom references')
    check(Counter(p[14] for p in pages.values()) == state['groups'], 'Selection methods')
    check(Counter(p[22] for p in pages.values()) == state['curriculum'], 'Curriculum status')
    check(len({p[11] for p in pages.values()}) == state['topics'], 'Topic count')
    cards = {r['id']: r for r in data['rows']}
    check(len(cards) == len(data['rows']) and cards.keys() == groups | lessons.keys(), 'HTML cards')
    routes = links(z, pages, state)
    refs, used, pairs = set(), set(), set()
    for code, p in pages.items():
        s = sources[code]
        check_origin(p, old[code])
        check(s[1:3] == p[15:17] and s[3] and s[4] == p[18] and all(p[22:]), code)
        check(bool(s[7]) == bool(s[8]) == (p[22] == '另查题组'), code)
        if s[7]:
            check(s[7] != s[8] and p[24] == '备课参照', code)
        reuse = code in EXTENSIONS
        check(reuse == (p[22] == '高中拓展') == (int(p[13]) > 9), code)
        if reuse:
            check(p[21] and p[24] == '课堂参照', code)
        refs.add((p[1], p[23]))
        codes = []
        for i, mode in enumerate(('基础', '迁移')):
            part = p[19+i].split('、')
            check([tasks[c][1] for c in part] == s[5+i].split('、'), code)
            check(all(tasks[c][2:4] == [p[11], p[13]] and tasks[c][5] == mode and answers[c][3] == p[12]
                      for c in part), code)
            codes.extend(part)
        check(len(set(codes)) == len(codes), code)
        pairs.add(tuple(codes))
        used.update(codes)
        card = dict(id=code, grade=int(p[2]), subject=p[1], edition=p[3], volume=p[4], unit=p[5], source=p[6],
                    title=p[12], chapter=p[16], selectedUnit=p[15], kind='高中拓展' if reuse else p[14], questions=codes)
        check(card == cards[code], code)
    check(len(used) == state['questions'] and len(pairs) == state['sets'], 'Distinct selected questions and sets')
    for code, r in lessons.items():
        group = r[1]
        p = pages[group]
        check(code == 'T'+group == p[21] and r[2] == p[2] and all(r), code)
        check(r[9] == EXTENSIONS.get(group, 'R726'), code)
        if group in EXTENSIONS:
            check(r[3] != p[11] and r[7] == p[23], code)
        else:
            check(r[3:5] == p[11:13], code)
        refs.add((p[1], r[7]))
        kind = '适龄课堂题' if group in EXTENSIONS else '原创课堂题'
        check(cards[code] == dict(cards[group], id=code, chapter=r[4], title=r[4], questions=r[5:7], kind=kind), code)
        for c, mode, label in zip(r[5:7], ('basic', 'transfer'), ('基础', '迁移')):
            q = tasks[c]
            check(c not in used and q[1:3] == [f'R726-{group}-{mode}', r[3]] and answers[c][3] == r[4], c)
            check(q[4:6] == ['短答', label] and (group not in EXTENSIONS or int(q[3]) <= int(r[2])), c)
            used.add(c)
    check(used == tasks.keys(), 'Unused tasks')
    for subject, section, outcome, printed, url in table(z, 'teacher/课标查阅', 5):
        check((subject, section) in refs and outcome and url.endswith(f'#page={int(printed)+3}'), section)
        refs.remove((subject, section))
    check(not refs, 'Missing standards')
    return pages, sources, routes, hashes['使用说明.txt']


def verify_index(z, state, pages, sources, routes, instructions):
    hashes = members(z)
    check(hashes.keys() == {'使用说明.txt', *(name+'.csv' for name, _ in PACKS.values())}
          and hashes['使用说明.txt'] == instructions, 'Index members')
    # Prove that each reference really exists in the same grade, edition and topic.
    wanted = {tuple(p[1:5] + p[11:14] + p[15:18] + sources[c][3:7]) for c, p in pages.items()}
    seen, counts, status = set(), Counter(), Counter()
    for prefix, (name, _) in PACKS.items():
        for r in table(z, name, 25):
            grade, main, code = int(r[1]), int(r[12]), r[13]
            check(r[0] in ('数学', '英语') and 1 <= grade <= 9 and 1 <= main <= 12, r[:3])
            check(prefix == ('M' if r[0] == '数学' else 'P' if grade <= 6 else 'J'), r[:3])
            check(r[18] and r[19] and r[22] and r[24] and r[10] not in r[22:], r[10])
            check(r[20] == ('高中拓展' if main > 9 else '同条登记' if r[21] else '分开查阅'), r[10])
            counts[prefix] += 1
            status[r[20]] += 1
            if r[14] in ('原题组', '校正栏目'):
                check(r[4:6]+[r[8]] == r[15:18], r[10])
                wanted.discard(tuple(r[:4] + r[10:13] + r[4:9] + r[18:20]))
            if not code:
                check(r[14] == '原题组', r[10])
                continue
            check(code.startswith(prefix) and code not in seen, code)
            seen.add(code)
            p, s = pages[code], sources[code]
            check(p[1:14] == r[:13] and p[14:17] == r[14:17] and s[4:7] == r[17:20], code)
            check(p[22] == ('另查题组' if r[20] == '分开查阅' else r[20]), code)
            check(r[21] == (p[23] if p[22] == '同条登记' else ''), code)
            check(routes[code] == {'同科': ('', r[22]), '跨科': tuple(r[23:])}, code)
    check(not wanted, ('Missing indexed selection', next(iter(wanted), None)))
    check(seen == pages.keys() and counts == state['index'] and status == state['status'], 'Index totals')


def verify(root=HERE):
    state = json.loads((root / 'state.json').read_bytes())
    check(state['revision'] == 'R726' and state['baseline'] == '96bd46ec388046c8aa16a3c8f7ad15be981b9e50', 'Revision')
    check(state['index'] == {'M': 9032, 'P': 18942, 'J': 35554} and state['classroom'] == 22, 'R726 scope')
    files = {k: root / f'Knowhow-R726-{k}.zip' for k in ('index', 'handoff')}
    check({p.name: sha256(p.read_bytes()).hexdigest() for p in files.values()} == state['archives'], 'Archive SHA-256')
    with ZipFile(files['handoff']) as workbook, ZipFile(files['index']) as index:
        verify_index(index, state, *verify_book(workbook, state))
    print(f"R726 OK. Two archives, {sum(state['index'].values()):,} entries, {state['entries']:,} selections, "
          f"{state['questions']:,} bank questions, {state['classroom']} classroom pairs, "
          f"{state['audio']} recordings and {state['figures']} figures.")


if __name__ == '__main__':
    verify()
