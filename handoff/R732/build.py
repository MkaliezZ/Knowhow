"""Produce the R732 source guide and offline classroom workbook, without fetching originals."""
from collections import Counter
from hashlib import sha256
import json
from pathlib import Path
import runpy
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
BASELINE = 'e803f6846a3a82af23f2148f329b591dccc43354'
NAME = 'Knowhow-R732-handoff.zip'
old = runpy.run_path(str(HERE.parent/'R730/build.py'))
read, valid, table, payload = (old[k] for k in ('read', 'valid', 'table', 'payload'))
EXTRA = {'E6-1371', 'E6-5963', 'E6-5969', 'E6-7088', 'E6-7089', 'M6-0777', 'M6-0778'}
KINDS = {'同页同栏', '同章参照', '新增原页'}


def catalog():
    path = HERE.parent/'R729/Knowhow-R729-handoff.zip'
    valid(sha256(path.read_bytes()).hexdigest() == read(path.parent/'state.json')['sha256'], path)
    train = read(HERE.parent/'R730/changes.json')['M1136']
    result = {}
    with ZipFile(path) as z:
        for name in z.namelist():
            if not name.startswith(('math-', 'english-')):
                continue
            for p in payload(z, name)['rows']:
                code = p['id']
                if code == train['id']:
                    valid(all(p[k] == v for k, v in train['before'].items()), code)
                    p.update(train['after'], printed='', ordinal='1')
                refs = p.get('alternatives', [])
                if (code in EXTRA or (p['mode'] == 'page' and not p['printed'])
                        or any(a[1] in KINDS for a in refs)):
                    valid(code not in result and len(refs) <= 1, code)
                    result[code] = p
    valid(len(result) == 196 and sum(not r['printed'] for r in result.values()) == 130, 'Scope')
    return result


def position(sources, url):
    key, _, fragment = url.partition('#')
    info = sources[key]
    page = ''
    if info['kind'] == 'PDF':
        page = fragment.removeprefix('page=')
        entry = info['pages'][page]
    else:
        entry = info
    printed = str(entry.get('printed', ''))
    image = str(entry.get('image', ''))
    parts = [entry['title']]
    if printed:
        parts.append(f'印刷第 {printed} 页')
    elif 'ordinal' in entry:
        parts.append(f"页序 {entry['ordinal']}（无印刷页码）")
    elif image or page:
        parts.append('未见印刷页码')
    else:
        parts.append(info['kind'])
    if image:
        parts.append('国家平台图 '+image)
    if page:
        parts.append('PDF 第 '+page+' 页')
    return dict(printed=printed, image=image, pdf=page, place=' · '.join(parts),
                kind='拓展网页' if key.endswith('ratio-share.html') else entry['title']), entry


def evidence(code, p, sources, ratio, proof):
    records = []

    def add(role, url):
        place = position(sources, url)[0]['place']
        key = url.partition('#')[0]
        digest = sources[key]['sha256']
        valid(url.startswith('https://') and len(digest) == 64, url)
        proof.append([code, role, place, url, digest])
        records.append([role, place, url])

    url = p['reference']
    pos, entry = position(sources, url)
    if p['printed']:
        valid(p['printed'] == pos['printed'], code)
    if 'ordinal' in p:
        valid(int(p['ordinal']) == entry['ordinal'], code)
    if p.get('image'):
        valid(p['image'] == pos['image'], code)
    if p['mode'] == 'section':
        valid(url == ratio['url'] and not pos['printed'], code)
        for section, book in zip(ratio['sections'], ratio['comparison']):
            add(section['heading'], section['url'])
            add('北京版六下对读', book['url'])
    else:
        add('选练依据', url)
        for key, label in [('next', '后页'), ('previous', '前页')]:
            if key in entry:
                add(label, entry[key])
    if p.get('alternatives'):
        alias, reason, unit, chapter, location, original = p['alternatives'][0]
        if original != url:
            add('原入口', original)
        if alias == 'M1562':
            for n in (18, 19, 21, 23):
                add('运算律对读', original.partition('#')[0]+f'#page={n}')
    add('课标', p['standardUrl'])
    return pos, records


def guidance(code, grade, main, age, p):
    notes = []
    if grade < main:
        notes.append(f'本组按{grade}年级选练，知识点主年级为{main}年级。'+age.pop(code))
    if grade > main:
        notes.append(f'本组按{grade}年级教材复习{main}年级知识点。先独立完成基础题，再解释迁移题的依据。')
    if code in EXTRA and code[0] == 'E':
        notes.append('教科外研五四制六下。用另编材料练习。第 56 页的 600 是待判断句中的界限，未取得可核实的同版访谈，不能据此断定真假或件数。')
    if p['mode'] == 'section':
        notes.append('网页无固定页码，可在正文查找英文小标题。北京版六下第 25 页示范两项分配，第 26 页练习六第 2 题为三项分配。两页只供同年级对读。')
    if code == 'M6-0196':
        notes.append('原入口是 PDF 第 55 页，印刷第 50 页。实际选练用第 59 页的剪圆问题，不要将两页合并。')
    if code == 'M4-0333':
        notes.append('原入口跨第 10 至 16 页，分别查看五种运算律。本组只按印刷第 10 页选练。')
    if code == 'M9-0327':
        notes.append('按 R730 更正后的章首列车图定位。下一图印刷第 2 页，旧入口是本章第 12 页。')
    return ''.join(notes)


def build():
    pages = catalog()
    topics, books, bank, ordinary, links = old['collect']()
    sections = old['curriculum_entries']()
    direct = old['prior']['common_sections'](bank)
    sources, ratio, age = (read(HERE/(k+'.json')) for k in ('sources', 'ratio', 'age'))
    lessons = {}
    for name in ('math17', 'math89', 'english', 'six'):
        batch = read(HERE/(name+'.json'))
        valid(lessons.keys().isdisjoint(batch), name)
        lessons.update(batch)
    valid(lessons.keys() == pages.keys(), 'Missing lessons')
    files, teachers, students, used = {}, [], [], set()
    original, questions, solutions, sheets, keys, media = old['question_pack'](files, {}, bank, topics, direct)
    tasks = [['选练号', '练习号', '学科', '选练年级', '知识点', '任务', '题面', '我的答案']]
    answers = [['选练号', '练习号', '参考答案', '解析', '教学观察']]
    guide = [['选练号', '学科', '选练年级', '主年级', '版本', '册次', '单元', '知识点编号', '知识点', '栏目',
              '本次核对', '原记录', '出处', '原组号', '原参照', '原入口', '原网址', '题库练习', '使用建议']]
    standards = [['选练号', '使用方式', '课标条目', '考查内容', '起始印刷页', '课标原文', '教学提示', '学制说明']]
    registry = [['选练号', '练习号', '题库题号', '任务', '已登记条目']]
    routes = [['选练号', '关联', '学科', '主年级', '知识点编号', '名称', '经由知识点', '第一步', '第二步', '基础题号', '迁移题号']]
    proof = [['选练号', '用途', '核对材料', '链接', 'SHA-256']]
    additions = {}
    for code in sorted(pages, key=lambda k: (-int(k[1]), k)):
        p, lesson = pages[code], lessons[code]
        topic, grade = p['topic'], int(code[1])
        subject, main, title = topics[topic]
        valid((main, title) == (p['main'], p['title']), code)
        matches = [b for b in books[topic] if b.get('diagnostic_questions') and grade in old['prior']['grades'](b, main)
                   and old['signature'](topic, grade, b) == old['selection'](p, grade)]
        valid(len(matches) == 1 and old['has_page'](matches[0]) == (p['mode'] == 'page'), code)
        ids = p['basic'] + p['transfer']
        valid(p['basic'] and p['transfer'] and len(set(ids)) == len(ids) and p['status'] == '同条登记', code)
        group = []
        for qid in ids:
            valid(bank[qid]['topic'] == topic and p['section'] in direct[qid], (code, qid))
            n = original(qid)
            group.append(n)
            registry.append([code, n, qid, questions[n]['mode'], '、'.join(sorted(direct[qid]))])
        classroom = []
        for key, suffix, label in [('basic', 'A', '基础'), ('transfer', 'B', '迁移')]:
            prompt, value, feedback = lesson[key]
            n = 'N'+code+suffix
            valid(prompt not in used and all(x.strip() for x in (prompt, value, feedback, lesson['focus'])), n)
            used.add(prompt)
            questions[n] = dict(mode=label, type='短答', prompt=prompt, options=[], caption='', unit='', figure='', audio='')
            solutions[n] = dict(answer=value, feedback=feedback)
            tasks.append([code, n, subject, grade, title, label, prompt, ''])
            answers.append([code, n, value, feedback, lesson['focus']])
            classroom.append(n)
        pos, evidence_rows = evidence(code, p, sources, ratio, proof)
        if not p['printed'] and pos['printed']:
            additions[code] = pos['printed']
        alias, reason, _, _, origin, prior = next(iter(p.get('alternatives', [])), ['']*6)
        field = [p[k] for k in ('edition', 'volume', 'unit', 'chapter', 'reference', 'location')]
        token = [p['mode'], grade, *field, sorted(ids)]
        card = dict(id=code, pick=code, alias=alias, grade=grade, subject=subject, title=title, edition=p['edition'],
                    volume=p['volume'], unit=p['unit'], chapter=p['chapter'], classroom=classroom, bank=group, **pos)
        students.append(card)
        advice = guidance(code, grade, main, age, p)
        guide.append([code, subject, grade, main, *field[:3], topic, title, p['chapter'], pos['place'], p['location'],
                      p['reference'], alias, reason, origin, prior, '、'.join(group), advice])
        school = old['edition_note'](subject, grade, p['edition'])
        outcome, number, url = sections[subject, p['section']]
        valid(url == p['standardUrl'] and int(number) == int(position(sources, url)[0]['printed']), code)
        standards.append([code, p['status'], p['section'], outcome, number, url, p['note'], school])
        paths = old['related'](code, p, grade, topics, links, ordinary, routes)
        teachers.append(dict(**card, topic=topic, main=main, origin=origin, original=prior, location=p['location'],
                             reference=p['reference'], token=token, evidence=evidence_rows, focus=lesson['focus'],
                             status=p['status'], section=p['section'], standardUrl=url, number=number, outcome=outcome,
                             note=p['note'], school=school, paths=paths, advice=advice))

    valid(not age and len(used) == 392 and len(routes) == 393, 'Lesson totals')
    valid({row[3].partition('#')[0] for row in proof[1:]} == sources.keys(), 'Unlinked sources')
    for name, data in [('student/题库练习', sheets), ('teacher/题库答案', keys), ('student/课堂题', tasks),
                       ('teacher/课堂答案', answers), ('teacher/选练对照', guide), ('teacher/课标', standards),
                       ('teacher/逐题登记', registry), ('teacher/关联', routes), ('teacher/核对依据', proof)]:
        files[name+'.csv'] = table(data)
    if len(media) > 1:
        files['teacher/听力原文.csv'] = table(media)
    template = (HERE/'workbook.html.in').read_text(encoding='utf-8')
    files['index.html'] = old['render'](template, dict(rows=teachers, questions=questions, solutions=solutions))
    files['student/练习.html'] = old['render'](template, dict(rows=students, questions=questions))
    files['使用说明.txt'] = (HERE/'使用说明.txt').read_bytes()
    dest = HERE/NAME
    old['archive'](files, dest)
    state = dict(revision='R732', baseline=BASELINE, sha256=sha256(dest.read_bytes()).hexdigest(),
                 groups=len(teachers), subjects=Counter(r['subject'] for r in teachers),
                 grades=Counter(r['id'][:2] for r in teachers), topics=len({r['topic'] for r in teachers}),
                 standards=len({r['section'] for r in teachers}), classroom=len(used), bank=len(sheets)-1,
                 audio=sum(f.endswith('.wav') for f in files), figures=sum(f.endswith('.svg') for f in files),
                 routes=len(routes)-1, via=sum(bool(r[6]) for r in routes[1:]),
                 earlier=sum(r['grade'] < r['main'] for r in teachers), review=sum(r['grade'] > r['main'] for r in teachers),
                 proof=len(proof)-1, sources=len(sources), originals=len({s['sha256'] for s in sources.values()}),
                 modes=Counter(r['token'][0] for r in teachers), placement=Counter(r['kind'] for r in teachers),
                 additional_printed=additions, printed=sum(bool(r['printed']) for r in teachers))
    (HERE/'state.json').write_text(json.dumps(state, indent=2, ensure_ascii=False)+'\n', encoding='utf-8')
    print(state)


if __name__ == '__main__':
    build()
