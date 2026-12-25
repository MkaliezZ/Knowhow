"""Build the R726 textbook lookup and the companion workbook for the R725 open entries."""
from collections import Counter, defaultdict
import csv
from hashlib import sha256
import io
import json
from pathlib import Path
import re
import runpy
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
PREVIOUS = HERE.parent / 'R725'
shared = runpy.run_path(str(HERE.parent / 'R723/build.py'))
from export_core_practice import KEY, SHEET, figure_svg, question_rows
from export_grade_practice import curriculum_entries, entry
from grade_nine_routes import CONTENT, SOURCES
from grade_stage import edition_note
from page_reference import page_numbers

read, table, valid, alignment = (shared[k] for k in ('read', 'table', 'valid', 'alignment'))
BASELINE = '96bd46ec388046c8aa16a3c8f7ad15be981b9e50'
FILES = {'M': 'math', 'P': 'english-1-6', 'J': 'english-7-9'}
EXTENSIONS = {'english.restrictive-relative-identification': 'E7344',
              'english.modals-certainty-evidence': 'E7345'}


def grades(p, main):
    grade = p.get('grade', main)
    lo, hi = p.get('grade_range', (grade, grade))
    return range(max(lo, 1), min(hi, 9)+1)


def meta(subject, grade, key, title, main, p):
    return [subject, str(grade), p['name'], p['volume'], p.get('unit', ''), p.get('chapter', ''),
            page_numbers(p)[0] if p.get('reference') else '', p.get('location', ''), p.get('reference', ''),
            p.get('reader', ''), key, title, str(main)]


def same_leaf(a, b):
    """Do not infer the physical page from a chapter number or an offset."""
    def leaf(p):
        url = p.get('reference', '')
        match = re.search(r'/assets/([0-9a-f-]{36})[.]t/.*/image/(\d+)[.]jpg$', url)
        if not match:
            match = re.fullmatch(r'https://jks-ai[.]bdfz[.]net/pdf/([0-9a-f-]{36})#page=(\d+)', url)
        if match:
            return match.groups()
        if '#page=' in url:
            return url
    return bool(leaf(a)) and leaf(a) == leaf(b)


def match(p, other):
    if p is other:
        return 0, '本栏补题'
    same_name = p.get('chapter') and p['chapter'] == other.get('chapter')
    if same_name and same_leaf(p, other):
        return 1, '同页同栏'
    if same_leaf(p, other):
        return 2, '同页参照'
    if same_name:
        return 3, '同名参照'
    if p.get('unit') and p['unit'] == other.get('unit'):
        return 4, '同单元参照'
    if p.get('chapter') and p['chapter'] == other.get('unit'):
        return 5, '同章参照'
    return 6, '同册参照'


def common_sections(bank):
    direct = defaultdict(set)
    for subject, (filename, key) in SOURCES.items():
        for row in read(CONTENT / f'standards/{filename}.json')[key]:
            keys = set(row['topics'])
            for qid in row['questions']:
                if qid in bank and bank[qid]['topic'] in keys:
                    direct[qid].add(row['section'])
    return direct


def prepare():
    topics, books, bank, ordinary, links = shared['collect']()
    direct = common_sections(bank)
    headers = {}
    with ZipFile(PREVIOUS / 'Knowhow-R725-index.zip') as z:
        for pre, name in FILES.items():
            with z.open(name+'/未单列题号.csv') as raw:
                rows = csv.reader(io.TextIOWrapper(raw, encoding='utf-8-sig', newline=''))
                next(rows)
                for i, r in enumerate(rows, 1):
                    sig = tuple(r[:13])
                    valid(sig not in headers, sig)
                    headers[sig] = f'{pre}{i:04d}'

    changes = {(r['target'], r['target_n']): r for r in read(HERE / 'math.json')}
    extra = {(r['topic'], r['n']): r for r in read(HERE / 'english.json')}
    lessons = {(r['topic'], r['n']): r for r in read(HERE / 'lessons.json')}
    earlier = read(HERE.parent / 'R724/lessons.json')
    refs, lookup = {}, defaultdict(list)

    def routes(key, grade):
        if (key, grade) not in refs:
            result = []
            for same in (True, False):
                path = shared['path_for'](key, grade, same, topics, ordinary, links)
                end = path[-1]
                via = path[0] if len(path) == 2 else ''
                result.append(['同科' if same else '跨科', *topics[end][:2], end, topics[end][2], via,
                               links[key][path[0]], links[via][end] if via else '',
                               ordinary[end][False], ordinary[end][True]])
            refs[key, grade] = result
        return refs[key, grade]

    def section(subject, grade, ids):
        common = set.intersection(*(direct[q] for q in ids))
        return min(common, key=lambda s: (alignment(subject, grade, s)[0], s), default='')

    chosen = {}
    for key, pages in books.items():
        subject, main, title = topics[key]
        for n, p in enumerate(pages):
            edit = changes.get((key, n))
            for grade in grades(p, main):
                group, how = '', '原题组'
                selected = p
                original = meta(subject, grade, key, title, main, p)
                if edit or not p.get('diagnostic_questions'):
                    if edit:
                        valid(p == edit['current'], key)
                        old = edit['topic']
                        original = meta(subject, grade, old, topics[old][2], topics[old][1], edit['original'])
                    group = headers.pop(tuple(original))
                    hint = extra.get((key, n))
                    if hint:
                        valid(p == hint['original'] and pages[hint['target_n']] == hint['current'], key)
                        selected, how = pages[hint['target_n']], '新增原页'
                    elif edit:
                        how = '校正栏目'
                    else:
                        choices = []
                        for j, candidate in enumerate(pages):
                            ids = candidate.get('diagnostic_questions')
                            if (not ids or grade not in grades(candidate, main)
                                    or p['name'] != candidate['name'] or p['volume'] != candidate['volume']):
                                continue
                            rank, label = match(p, candidate)
                            sec = section(subject, grade, ids)
                            fit = alignment(subject, grade, sec)[0] if sec else 3
                            choices.append(((rank, fit, len(ids), j), label, candidate))
                        valid(choices, group)
                        _, how, selected = min(choices)
                ids = selected['diagnostic_questions']
                valid(all(bank[q]['topic'] == key and not bank[q].get('preview') for q in ids), key)
                parts = [[q for q in ids if bool(bank[q].get('transfer')) == transfer] for transfer in (False, True)]
                valid(all(parts), key)
                sec = section(subject, grade, ids)
                same, cross = routes(key, grade)
                if group:
                    lesson = lessons.pop((key, n), None)
                    if key in EXTENSIONS:
                        valid(not lesson and not sec and main > 9, key)
                        lesson, = [r for r in earlier if EXTENSIONS[key] in r['groups']]
                    if edit or (key, n) in extra:
                        target = edit or extra[key, n]
                        valid(set(ids) == set(target['current']['diagnostic_questions'])
                              and all(target['section'] in direct[q] for q in ids), group)
                        sec = target['section']
                    chosen[group] = dict(key=key, grade=grade, source=p, selected=selected, original=original,
                                         how=how, section=sec, parts=parts, lesson=lesson, routes=(same, cross))
                prefix = 'M' if subject == '数学' else 'P' if grade <= 6 else 'J'
                status = '高中拓展' if main > 9 else '同条登记' if sec else '分开查阅'
                lookup[prefix].append([*meta(subject, grade, key, title, main, p), group, how,
                                       selected['unit'], selected['chapter'], selected.get('reference', ''),
                                       *['、'.join(a) for a in parts], status, sec, same[3], cross[5], cross[3]])
    valid(not headers and not lessons and len(chosen) == 2135, (len(headers), list(lessons), len(chosen)))
    return chosen, lookup, topics, bank, direct


def archive(suffix, files):
    files['使用说明.txt'] = (HERE / '使用说明.txt').read_bytes()
    hashes = {n: sha256(v).hexdigest() for n, v in sorted(files.items())}
    files['sha256.json'] = (json.dumps(hashes, ensure_ascii=False, indent=2)+'\n').encode()
    path = HERE / f'Knowhow-R726-{suffix}.zip'
    temp = path.with_suffix('.tmp')
    with ZipFile(temp, 'w') as z:
        for n, data in sorted(files.items()):
            z.writestr(entry(n), data)
    temp.replace(path)
    return {path.name: sha256(path.read_bytes()).hexdigest()}


def build():
    chosen, lookup, topics, bank, direct = prepare()
    curriculum = curriculum_entries()
    columns = ['学科', '选练年级', '版本', '册次', '单元', '栏目', '印刷页', '教材位置', '教材出处', '阅读入口',
               '知识点编号', '知识点', '主年级']
    index = columns + ['本批组号', '选题依据', '选题单元', '选题栏目', '题组出处', '基础题库题号', '迁移题库题号',
                       '对应方式', '课标条目', '同科复习', '跨科经由', '跨科复习']
    files = {}
    count, status = {}, Counter()
    for prefix, rows in lookup.items():
        files[FILES[prefix]+'.csv'] = table([index]+rows)
        count[prefix] = len(rows)
        status.update(row[20] for row in rows)
    archives = archive('index', files)
    files, data, cards, codes = {}, {}, [], {}
    sheets, keys = [['练习号', *SHEET]], [['练习号', *KEY]]
    selected = [['组号', *columns, '选题依据', '选题单元', '选题栏目', '选题印刷页', '题组出处',
                 '基础练习号', '迁移练习号', '课堂组号', '对应方式', '课标条目或备课参照', '使用方式', '教学提示', '学制说明']]
    original = [['组号', *columns, '本次处理']]
    sources = [['组号', '题组单元', '题组栏目', '题组位置', '题组出处', '基础题库题号', '迁移题库题号',
                '另查基础题号', '另查迁移题号']]
    routes = [['组号', '关联', '学科', '年级', '知识点编号', '知识点', '经由知识点', '第一步理由', '第二步理由',
               '关联点基础题号', '关联点迁移题号']]
    lessons = [['课堂组号', '配套组号', '年级', '知识点编号', '知识点', '基础练习号', '迁移练习号', '备课条目',
                '原页观察与建议', '教学材料', '出处']]
    refs = [['学科', '条目', '考查内容概括', '起始印刷页', '课标原文']]
    used = set()
    with ZipFile(HERE.parent / 'R723/Knowhow-R723-grade-routes.zip') as z:
        rows = csv.reader(io.TextIOWrapper(z.open('grade-routes.csv'), encoding='utf-8-sig'))
        next(rows)
        main_routes = {r[2]: r[5:8] for r in rows}

    def task(q, prefix):
        k = q['id']
        if k in codes:
            return codes[k]
        code = f'Q{prefix}{len(codes)+1:04d}'
        codes[k] = code
        _, year, title = topics[q['topic']]
        audio = figure = ''
        if q.get('figure'):
            figure = f'figures/{code}.svg'
            files['student/'+figure] = figure_svg(q['figure'])
        if q.get('audio'):
            path = q['audio']
            valid(Path(path).name == path and path.endswith('.wav'), path)
            raw = (CONTENT/'audio'/path).read_bytes()
            audio = f'audio/{sha256(raw).hexdigest()[:16]}.wav'
            files['student/'+audio] = raw
        sheet, key = question_rows(q, year, title, figure, audio)
        sheets.append([code, *sheet])
        keys.append([code, *key])
        data[code] = dict(type=sheet[3], mode=sheet[4], prompt=q['prompt'], options=q.get('options', []),
                          unit=sheet[11], caption=sheet[12], figure=figure, audio=audio)
        return code

    kinds, paths = Counter(), Counter()
    for code, row in sorted(chosen.items()):
        key, grade, p, mate = (row[x] for x in ('key', 'grade', 'source', 'selected'))
        subject, main, title = topics[key]
        sec, lesson, how = row['section'], row['lesson'], row['how']
        pair = [[task(bank[q], code[0]) for q in qs] for qs in row['parts']]
        alternate = ['', '']
        kind = '同条登记'
        if not sec:
            if key in EXTENSIONS:
                kind = '高中拓展'
                sec = lesson['section']
            else:
                kind = '另查题组'
                sec, *alternate = main_routes[key]
                valid(all(sec in direct[q] for q in alternate), code)
        _, label, note = alignment(subject, grade, sec)
        if kind == '高中拓展':
            label, note = '课堂参照', '原题属高中拓展。请用 T 开头的年级适用课堂题，所列条目只供课堂题参考。'
        elif kind == '另查题组':
            label, note = '备课参照', '原组没有共同登记，按题目出处表中的另查题号在分年级包核对。'
        if not mate.get('reference'):
            note = '本版正文页待核。按单元信息选练。' + note
        used.add((subject, sec))
        kinds[kind] += 1
        paths['经同科' if row['routes'][1][5] else '直接跨科'] += 1
        origin = meta(subject, grade, key, title, main, p)
        original.append([code, *row['original'], how])
        selected.append([code, *origin, how, mate['unit'], mate['chapter'], page_numbers(mate)[0] if mate.get('reference') else '',
                         mate.get('reference', ''), *['、'.join(a) for a in pair], 'T'+code if lesson else '',
                         kind, sec, label, note, edition_note(subject, grade, p['name'])])
        sources.append([code, mate['unit'], mate['chapter'], mate.get('location', ''), mate.get('reference', ''),
                        *['、'.join(a) for a in row['parts']], *alternate])
        for path in row['routes']:
            routes.append([code, *path])
        card = dict(id=code, grade=grade, subject=subject, edition=p['name'], volume=p['volume'], unit=p.get('unit', ''),
                    chapter=mate['chapter'], kind='高中拓展' if key in EXTENSIONS else how, questions=sum(pair, []),
                    title=title, source=p.get('chapter', ''), selectedUnit=mate['unit'])
        cards.append(card)
        if not lesson:
            continue
        lkey = lesson['topic']
        tasks = []
        for mode in ('basic', 'transfer'):
            q = lesson[mode]
            tasks.append(task(dict(id=f'R726-{code}-{mode}', topic=lkey, type='text',
                                   prompt=q['prompt'], accepted=[q['answer']], feedback=q['explanation'],
                                   hint='用题中信息说明你的判断或做法。', transfer=mode == 'transfer'), code[0]))
        reuse = key in EXTENSIONS
        cards.append(dict(card, id='T'+code, chapter=topics[lkey][2], title=topics[lkey][2],
                          kind='适龄课堂题' if reuse else '原创课堂题', questions=tasks))
        used.add((subject, lesson['section']))
        lessons.append(['T'+code, code, grade, lkey, topics[lkey][2], *tasks, lesson['section'], lesson['note'],
                        'R724 '+EXTENSIONS[key] if reuse else 'R726', lesson.get('reference', mate.get('reference'))])
    for subject, sec in sorted(used):
        refs.append([subject, sec, *curriculum[subject, sec]])
    for name, rows in [('student/题目', sheets), ('teacher/答案', keys), ('teacher/选练对照', selected),
                       ('teacher/原入口', original), ('teacher/题目出处', sources), ('teacher/关联', routes),
                       ('teacher/课堂题', lessons), ('teacher/课标查阅', refs)]:
        files[name+'.csv'] = table(rows)
    page = (HERE / 'worksheet.html.in').read_text()
    valid(page.count('<!--data-->') == 1, 'Worksheet data marker')
    payload = json.dumps(dict(rows=cards, questions=data), ensure_ascii=False, separators=(',', ':'))
    files['student/练习.html'] = page.replace('<!--data-->', payload.replace('<', r'\u003c')).encode()
    archives.update(archive('handoff', files))
    state = dict(revision='R726', baseline=BASELINE, index=count, status=status, entries=len(chosen),
                 topics=len({r['key'] for r in chosen.values()}), questions=sum(k in bank for k in codes),
                 sets=len({tuple(sum(r['parts'], [])) for r in chosen.values()}),
                 groups=Counter(r['how'] for r in chosen.values()), curriculum=kinds, paths=paths,
                 classroom=len(lessons)-1, audio=sum(n.endswith('.wav') for n in files),
                 figures=sum(n.endswith('.svg') for n in files), archives=archives)
    (HERE / 'state.json').write_text(json.dumps(state, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
    print(state)


if __name__ == '__main__':
    build()
