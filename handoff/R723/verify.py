"""Check an extracted R723 checkout or the teaching ZIP alone. No packages or network needed."""
from collections import Counter, defaultdict
import csv
from hashlib import sha256
import io
import json
from pathlib import Path
import sys
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
PACK = HERE / 'Knowhow-R723-handoff.zip'


def check(ok, label):
    if not ok:
        raise ValueError(label)


def rows(z, name):
    with z.open(name + '.csv') as raw:
        header, *data = csv.reader(io.TextIOWrapper(raw, encoding='utf-8-sig', newline=''))
    check(all(len(row) == len(header) for row in data), name)
    return data


def unique(items, n):
    result = {row[0]: row for row in items}
    check(len(result) == len(items) == n, f'Expected {n} distinct records')
    return result


def safe(text):
    return "'" + text if text.lstrip().startswith(('=', '+', '@', '-')) else text


def verify(pack=PACK, grades=None, *, root=HERE, revision='R723', bridges=0, references=485,
           direct=5987, extra_check=None):
    groups = 7676 + bridges
    questions = 6389 + bridges * 2
    with ZipFile(pack) as z:
        raw = z.read('state.json')
        state = json.loads(raw)
        check(state['revision'] == revision, 'Edition')
        if (root / 'state.json').is_file():
            check(raw == (root / 'state.json').read_bytes(), 'Manifest differs from checkout')
        expected = state['sha256']
        check(len(z.namelist()) == len(expected) + 1 and set(z.namelist()) == set(expected) | {'state.json'},
              'Missing or duplicate archive member')
        for name, digest in expected.items():
            check(sha256(z.read(name)).hexdigest() == digest, name)
        html = z.read('student/练习.html').decode()
        data = json.loads(html.split('<script id="data" type="application/json">', 1)[1].split('</script>', 1)[0])
        exercises = data['questions']
        cards = unique([[r['id'], r] for r in data['rows']], groups)
        pages = unique(rows(z, 'teacher/分册选练'), groups)
        tasks = unique(rows(z, 'student/题目'), questions)
        answers = unique(rows(z, 'teacher/答案'), questions)
        evidence = unique(rows(z, 'teacher/逐题课标'), questions)
        refs = unique(rows(z, 'teacher/课标查阅'), references)
        notes = unique(rows(z, 'teacher/课堂提示'), 111 + bridges)
        check(pages.keys() == cards.keys(), 'Group codes')
        check(answers.keys() == tasks.keys() == evidence.keys() == exercises.keys(), 'Exercise codes')
        check(len({r[1] for r in tasks.values()}) == questions, 'Question IDs')
        media = set()
        for code, row in tasks.items():
            q, a = exercises[code], answers[code]
            check(a[1:3] == row[1:3] and evidence[code][1] == row[1] and a[5] and a[-1], code)
            check(row[4:6] == [q['type'], q['mode']] and row[7] == safe(q['prompt']) and
                  [v for v in row[8:12] if v] == list(map(safe, q['options'])) and not row[-1], code)
            if a[4]:
                check(a[4] in 'ABCD' and row[8 + 'ABCD'.index(a[4])] == a[5], code)
            check(row[12:16] == [safe(str(q[k])) for k in ('unit', 'caption', 'figure', 'audio')], code)
            media.update('student/' + f for f in row[14:16] if f)
        check(media == {f for f in expected if f.endswith(('.wav', '.svg'))}, 'Media')
        check(sum(f.endswith('.wav') for f in media) == 195 and len(media) == 206, 'Media counts')
        routes = defaultdict(dict)
        for route in rows(z, 'teacher/关联'):
            group, kind, subject, grade, peer, title, mid, reason, second, basic, transfer = route
            p = pages[group]
            check(kind in ('同科', '跨科') and kind not in routes[group], group)
            check(1 <= int(grade) <= int(p[2]) and (subject == p[3]) == (kind == '同科'), group)
            check(peer != p[12] and title and reason and basic and transfer and basic != transfer
                  and bool(mid) == bool(second) and (p[15] != '是' or not mid), group)
            routes[group][kind] = peer

        used, early, labels = set(), Counter(), Counter()
        for group, p in pages.items():
            card = cards[group][1]
            check(set(routes[group]) == {'同科', '跨科'}, group)
            check(p[1:8] == [safe(str(card[k])) for k in ('kind', 'grade', 'subject', 'edition',
                                                          'volume', 'unit', 'chapter')], group)
            check((group in notes) == (p[1] != '提前选练'), group)
            check((p[15] == '是') == (int(p[2]) < int(p[14])) and 1 <= int(p[2]) <= 9, group)
            pair = p[16].split('、') + p[17].split('、')
            check(card['questions'] == pair and len(pair) == len(set(pair)), group)
            used.update(pair)
            for q in pair:
                check(tasks[q][2:4] == [p[12], p[14]] and
                      tasks[q][5] == ('基础' if q in p[16].split('、') else '迁移'), q)
            if p[19]:
                check(refs[p[19]][1:3] == [p[3], p[20]], group)
            else:
                check(p[18] == '无义教条目' and int(p[14]) >= 10, group)
            if p[1] == '适龄练习':
                check(all(tasks[q][1].startswith(revision + '-') for q in pair)
                      and p[18] == '课堂参考' and p[19] and not p[10] and p[15] == '否', group)
                continue
            if p[1] == '课堂延伸':
                check(all(tasks[q][1].startswith('R723-') for q in pair) and p[18] == '课堂参考', group)
                continue
            if p[15] == '是':
                early[p[3]] += 1
                labels[p[18]] += 1
            common = set.intersection(*(set(evidence[q][2].split('、')) for q in pair)) & refs.keys()
            check((p[18] == '同条登记') == bool(common), group)
            if common:
                check(p[19] in common, group)
            if p[1] == '本批核对':
                check(len(pair) == 2 and common and p[10], group)
        check(used == tasks.keys(), 'Unreferenced exercises')
        check(early == {'数学': 283, '英语': 7289}, early)
        check(labels == Counter({'同条登记': direct, '按知识点查阅': 7540 - direct, '无义教条目': 32}), labels)
        check(Counter(p[1] for p in pages.values()) ==
              Counter({'本批核对': 89, '提前选练': 7565, '课堂延伸': 22, '适龄练习': bridges}), 'Group types')
        check(sum(not p[10] for p in pages.values()) == 1 + bridges and not pages['E0087'][10], 'Original extension')
        if extra_check:
            extra_check(z, pages, tasks, refs)
    if grades:
        with ZipFile(grades) as z:
            ids = [r[0] for name in z.namelist() if name.endswith(('/答案.csv', '/分册补充答案.csv'))
                   for r in rows(z, name[:-4])]
            check(len(ids) == len(set(ids)) == 24321, 'Grade question IDs')
            check(len({r[1] for r in tasks.values()} & set(ids)) == 448, 'Shared questions')
    print(f'{revision} OK · {groups:,} groups · 6,345 diagnostic questions · '
          f'{questions-6345} classroom tasks · 195 recordings')


if __name__ == '__main__':
    manifest = HERE / 'state.json'
    if manifest.is_file():
        for name, digest in json.loads(manifest.read_bytes())['archives'].items():
            check(sha256((HERE / name).read_bytes()).hexdigest() == digest, name)
    grades = HERE / 'Knowhow-R723-grades-1-9.zip'
    verify(Path(sys.argv[1]) if len(sys.argv) > 1 else PACK, grades if grades.is_file() else None)
