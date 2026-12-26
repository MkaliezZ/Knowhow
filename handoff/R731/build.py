"""Attach verified sources and classroom pairs to the frozen R730 unit workbook."""
from collections import Counter
import csv
from hashlib import sha256
from html import escape
import io
import json
from pathlib import Path
import runpy
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
LAST = HERE.parent / 'R730'
BASELINE = 'e6530d96a06b9ec54f6ba28f24bbcafb1567fc49'
NAME = 'Knowhow-R731-handoff.zip'
legacy = runpy.run_path(str(LAST / 'build.py'))
archive, render, source_label = (legacy[k] for k in ('archive', 'render', 'source_label'))
payload, read, table, valid = (legacy[k] for k in ('payload', 'read', 'table', 'valid'))
OPENERS = {'M1558', 'M0360', 'M0436', 'M1523', 'M1531'}
LESSONS = ('math1278', 'math456', 'primary', 'english78')


def sheet(files, name):
    return list(csv.reader(io.StringIO(files[name+'.csv'].decode('utf-8-sig'), newline='')))


def lesson_data():
    tasks = {}
    for name in LESSONS:
        data = read(HERE / (name+'.json'))
        valid(tasks.keys().isdisjoint(data), name)
        tasks.update(data)
    return tasks


def annotation(r):
    code = r['id']
    if code == 'J0124':
        return '跨年级备课参考', '选练年级为八年级，所引构词示例来自外研九上第 87 页。只借熟词辨认词形与用法，不据此要求提前掌握九年级内容。'
    if code == 'J0064':
        return '课标附录对照', '查附录 3 印刷第 130–131 页的地名和相关信息。这里的页码属于课标，英文地图为课堂应用。'
    if code == 'M1558':
        return '章首参照，另列原页', '原入口是无印刷页脚的章首图，正文页序 24。下一张为印刷第 25 页。题组选用第 26 页的有理数加法，反推起点为拓展。'
    if code in OPENERS:
        return '单元首页参照，另列原页', '原入口是多边形田野图，正文页序 72，没有印刷页脚。第 73 页提出面积问题，请按选题处核对实际练习。'
    if code in ('J0110', 'P0057'):
        return '跨页阅读', '请顺次查阅两页。' + ('第 94 页续写治疗犬探访及病人的反馈。' if code == 'J0110'
                                       else '第 49 页续写果树结果与家人分享的情景。')
    if r['edition'].startswith('Knowhow'):
        return '课标拓展，另列教材页', '以课标为选练依据，另列可供对读的教材版本与原页。'
    if 'pep.com.cn/' in r['original']:
        return '目录与原页对读', '配套目录用于查单元名称。请按选题处查具体活动，课堂题为另编任务。'
    return '原页对照', ''


def evidence(r, sources):
    links = [('原入口', r['original']), ('实际选题', r['reference']), ('课标', r['standardUrl'])]
    if r['id'] in OPENERS or r['id'] in {'J0110', 'P0057'}:
        opener = r['id'] in OPENERS
        url = r['original'] if opener else r['reference']
        base, name = url.rsplit('/', 1)
        links.append(('首页后页' if opener else '阅读续页', f'{base}/{int(name[:-4])+1}.jpg'))
    elif r['id'] == 'J0064':
        links.append(('附录前页', r['reference'].split('#')[0]+'#page=133'))
    return [[label, *source_label(url, sources)] for label, url in links]


def listening_sheets(staff, files):
    # Distribute the student file on its own. The written workbook includes reading cues.
    tasks = {}
    for name in ('listening36', 'listening78'):
        batch = read(HERE / (name+'.json'))
        valid(tasks.keys().isdisjoint(batch), name)
        tasks.update(batch)
    groups = {n: r for r in staff['rows'] if r['subject'] == '英语' for n in r['classroom']}
    valid(tasks.keys() <= groups.keys(), 'Listening task without a matching lesson')
    grades = sorted({groups[n]['grade'] for n in tasks})
    options = ''.join(f'<option value="{g}">{g} 年级</option>' for g in grades)
    template = (HERE/'listening.html.in').read_text(encoding='utf-8')
    for teacher, dest, role, instructions in [
        (False, 'student/英语听辨单.html', '英语听辨单', '姓名 ____________　 日期 ____________　 听老师读，再按题目要求回答。'),
        (True, 'teacher/英语朗读稿.html', '英语听辨 · 教师朗读稿', '只发英语听辨单，先让学生读问题，再按提示朗读。原题的答案和解析列在每段朗读稿下方。'),
    ]:
        cards = []
        for n in sorted(tasks, key=lambda code: (groups[code]['grade'], code)):
            prompt, script, note = (escape(s.strip()) for s in tasks[n])
            valid(prompt and script and note and script not in prompt, n)
            grade = groups[n]['grade']
            mode = staff['questions'][n]['mode']
            card = (f'<section id="{n}" data-grade="{grade}"><h2>{grade} 年级　{mode}　{n}</h2>'
                    f'<p class="prompt">{prompt}</p>')
            if teacher:
                solution = staff['solutions'][n]
                card += (f'<p>朗读提示　{note}</p><p class="script" lang="en">{script}</p>'
                         f'<p>参考答案　{escape(solution["answer"])}</p><p>{escape(solution["feedback"])}</p>')
            else:
                card += '<div class="line"></div>' * 2
            cards.append(card+'</section>')
        page = template.replace('<!--role-->', role).replace('<!--grades-->', options)
        files[dest] = page.replace('<!--directions-->', instructions).replace('<!--cards-->', '\n'.join(cards)).encode()
    return len(tasks)


def build():
    before = read(LAST/'state.json')
    src = LAST/'Knowhow-R730-handoff.zip'
    valid(sha256(src.read_bytes()).hexdigest() == before['sha256'], src)
    with ZipFile(src) as z:
        staff = payload(z, 'index.html')
        student = payload(z, 'student/练习.html')
        files = {n: z.read(n) for n in z.namelist() if not n.endswith(('.html', '.json'))}
    tasks, age, sources = lesson_data(), read(HERE/'age.json'), read(HERE/'sources.json')
    new = [r for r in staff['rows'] if r['grade'] < 9]
    valid(len(new) == 547 and {r['id'] for r in new} == tasks.keys(), 'Missing classroom pairs')
    valid({r['id'] for r in new if r['main'] > r['grade']} == age.keys(), 'Grade limits')
    answers = sheet(files, 'teacher/课堂答案')
    exercises = sheet(files, 'student/九年级课堂题')
    del files['student/九年级课堂题.csv']
    routes = sheet(files, 'teacher/选练对照')
    proof = sheet(files, 'teacher/核对依据')
    standards = sheet(files, 'teacher/课标')
    notes = {row[0]: row for row in standards[1:] if row[1] != '课标补练'}
    questions, solutions = staff['questions'], staff['solutions']
    seen = {q['prompt'] for q in questions.values()}
    for r, public, guide in zip(staff['rows'], student['rows'], routes[1:], strict=True):
        code = r['id']
        valid(code == public['id'] == guide[0], code)
        if r['grade'] == 9:
            continue
        lesson = tasks[code]
        kind, hint = annotation(r)
        r['kind'] = public['kind'] = guide[16] = kind
        if code in age:
            hint = ' '.join(filter(None, [hint, f"本组按{r['grade']}年级选练，知识点主年级为{r['main']}年级。", age[code]]))
        if hint:
            r['advice'] = hint
            notes[code][6] = r['note']+' '+hint
        records = evidence(r, sources)
        proof.extend([code, *row] for row in records)
        r['evidence'] = [row[:3] for row in records]
        r['focus'] = lesson['focus']
        valid(not r['classroom'] and not public['classroom'], code)
        for field, suffix, mode in [('basic', 'A', '基础'), ('transfer', 'B', '迁移')]:
            prompt, answer, feedback = lesson[field]
            n = 'N'+code+suffix
            valid(n not in questions and prompt not in seen, n)
            valid(all(isinstance(x, str) and x.strip() for x in (r['focus'], prompt, answer, feedback)), n)
            seen.add(prompt)
            questions[n] = dict(mode=mode, type='短答', prompt=prompt, options=[], caption='', unit='', figure='', audio='')
            solutions[n] = dict(answer=answer, feedback=feedback)
            exercises.append([code, n, r['subject'], r['title'], mode, prompt, ''])
            answers.append([code, n, answer, feedback, r['focus']])
            r['classroom'].append(n)
            public['classroom'].append(n)
    for name, data in [('teacher/选练对照', routes), ('teacher/核对依据', proof), ('teacher/课标', standards),
                       ('student/课堂题', exercises), ('teacher/课堂答案', answers)]:
        files[name+'.csv'] = table(data)
    prior = read(LAST/'sources.json')
    hashes = {r['sha256'] for r in [*sources.values(), *prior.values()]}
    valid({r[-1] for r in proof[1:]} == hashes and len(proof) == 2234, 'Source coverage')
    template = (HERE/'workbook.html.in').read_text(encoding='utf-8')
    student['questions'] = questions
    files['student/练习.html'] = render(template, student)
    files['index.html'] = render(template, staff)
    files['使用说明.txt'] = (HERE/'使用说明.txt').read_bytes()
    listening = listening_sheets(staff, files)
    dest = HERE/NAME
    archive(files, dest)
    state = dict(revision='R731', baseline=BASELINE, sha256=sha256(dest.read_bytes()).hexdigest(),
                 **{k: before[k] for k in ('groups', 'subjects', 'grades', 'topics', 'bank', 'with_supplements',
                                            'audio', 'figures', 'standards', 'statuses', 'via')},
                 classroom=len(exercises)-1, added=2*len(tasks), listening=listening, evidence=len(proof)-1,
                 sources=len(sources.keys() | prior.keys()), originals=len(hashes),
                 grade1to8=dict(groups=len(tasks), subjects=Counter(r['subject'] for r in new),
                                topics=len({r['topic'] for r in new}), standards=len({r['section'] for r in new}),
                                bank=len({n for r in new for n in r['bank']}), earlier=len(age),
                                review=sum(r['grade'] > r['main'] for r in new),
                                placement=Counter(r['kind'] for r in new),
                                sources=len(sources), originals=len({r['sha256'] for r in sources.values()})))
    (HERE/'state.json').write_text(json.dumps(state, indent=2, ensure_ascii=False)+'\n', encoding='utf-8')
    print(state)


if __name__ == '__main__':
    build()
