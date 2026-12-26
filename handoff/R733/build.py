"""Build the R733 workbook from every same-page reference, retaining merged legacy IDs."""
from collections import Counter
from hashlib import sha256
import json
from pathlib import Path
import runpy
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
BASELINE = 'd2baf77387a4e8a383173aa8d48fc3c6ea7bf2e7'
NAME = 'Knowhow-R733-handoff.zip'
old = runpy.run_path(str(HERE.parent/'R730/build.py'))
read, valid, table, payload = (old[k] for k in ('read', 'valid', 'table', 'payload'))


def catalog():
    path = HERE.parent/'R729/Knowhow-R729-handoff.zip'
    valid(sha256(path.read_bytes()).hexdigest() == read(path.parent/'state.json')['sha256'], path)
    with old['earlier']('R726', 'handoff') as z:
        originals = {r[0]: r for r in old['rows'](z, 'teacher/选练对照.csv') if r[14] == '同页参照'}
    changes = read(HERE/'changes.json')
    result = {}
    with ZipFile(path) as z:
        for name in z.namelist():
            if not name.startswith(('math-', 'english-')):
                continue
            for p in payload(z, name)['rows']:
                refs = [a for a in p.get('alternatives', []) if a[1] == '同页参照']
                if not refs:
                    continue
                code = p['id']
                valid(code not in result and p['mode'] == 'page' and p['printed'], code)
                for alias, _, unit, chapter, location, url in refs:
                    r = originals[alias]
                    valid([unit, chapter, location, url] == [r[5], r[6], r[8], r[9]], alias)
                    valid([p['edition'], p['volume'], p['topic']] == [r[3], r[4], r[11]], alias)
                if edit := changes.pop(code, None):
                    valid(p['reference'] == edit['evidence'][2] and p['topic'] == edit['topic']
                          and p['printed'] == str(edit['ordinal']) and p['image'] == str(edit['image'])
                          and all(p[k] == v for k, v in edit['before'].items()), code)
                    p.update(edit['after'], printed='', ordinal=str(edit['ordinal']))
                result[code] = dict(p, alternatives=refs)
    aliases = [a[0] for p in result.values() for a in p['alternatives']]
    valid(not changes and len(result) == 1154 and len(aliases) == 1161 and set(aliases) == originals.keys(), 'Index')
    return result, originals


def position(sources, url):
    key, _, part = url.partition('#')
    item = sources[key]
    pdf = part.removeprefix('page=')
    image = str(item.get('image', ''))
    printed = str(item['pages'][pdf] if pdf else item.get('printed', ''))
    return printed, pdf, image, item['kind'], item['sha256']


def advance(url, delta):
    if '#page=' in url:
        u, p = url.split('#page=')
        return f'{u}#page={int(p)+delta}'
    root, name = url.rsplit('/', 1)
    return f'{root}/{int(name[:-4])+delta}.jpg'


def evidence(code, p, sources, originals, proof, matches, edit):
    records = []
    visited = set()

    def add(role, url, expected):
        printed, pdf, image, kind, digest = position(sources, url)
        valid(printed == expected and url.startswith('https://') and len(digest) == 64, (code, url))
        if url in visited:
            return
        visited.add(url)
        label = f'{kind} · 印刷第 {printed} 页 · ' + (f'PDF 第 {pdf} 页' if pdf else f'图 {image}')
        if not printed:
            title = f"章首页序 {sources[url]['ordinal']}（无印刷页码）" if 'ordinal' in sources[url] else '目录'
            label = f'{kind} · {title} · 图 {image}'
        proof.append([code, role, label, url, digest])
        records.append([role, label, url])

    def span(role, url, pages):
        first, *last = pages.split('–')
        valid(first == start, (code, pages))
        add(role, url, first)
        if last:
            for n in range(int(first)+1, int(last[0])+1):
                add(role+'续页', advance(url, n-int(first)), str(n))

    url = p['reference']
    start, pdf, image, _, digest = position(sources, url)
    valid(not p.get('image') or p['image'] == image, code)
    if edit:
        n = edit['ordinal']
        valid(sources[url]['ordinal'] == n and not start, code)
        for role, u, printed in zip(('目录', '前页', '章首', '后页'), edit['evidence'],
                                    ('', str(n-1), '', str(n+1)), strict=True):
            add(role, u, printed)
    else:
        span('选练处', url, p['printed'])
    for alias, _, unit, chapter, location, prior in p['alternatives']:
        page = originals[alias][7] or start
        if edit:
            valid(alias == edit['alias'] and prior == url, alias)
            page = '章首页序 '+str(edit['ordinal'])
        else:
            span('旧入口 '+alias, prior, page)
        prev, _, _, _, old_hash = position(sources, prior)
        valid(prev == start, code)
        match = '同一链接' if url == prior else '同一原件' if digest == old_hash else '不同文件'
        matches.append([alias, code, p['topic'], unit, chapter, location, page, prior, p['chapter'], p['location'],
                        page if edit else p['printed'], url, match, old_hash, digest])
    add('课标', p['standardUrl'], position(sources, p['standardUrl'])[0])
    label = f"印刷第 {p['printed']} 页 · " + (f'PDF 第 {pdf} 页' if pdf else f'国家平台图 {image}')
    if edit:
        label = f"章首页序 {edit['ordinal']}（无印刷页码） · 国家平台图 {image}"
    pos = dict(printed=p['printed'], ordinal=p.get('ordinal', ''), image=image, pdf=pdf,
               place=label, kind='无页脚章首' if edit else '同页参照')
    return pos, records


def guidance(code, grade, main, age, p):
    notes = []
    if grade < main:
        notes.append(f'本组按{grade}年级选练，知识点主年级为{main}年级。'+age.pop(code))
    if grade > main:
        notes.append(f'按{grade}年级教材复习{main}年级知识点。先独立完成基础题，再解释迁移题的依据。')
    if p.get('ordinal'):
        notes.append('旧入口把目录页序写成页码。原图未印页码，请对照目录及前后正文定位。')
    if code == 'E8-8717':
        notes.append('本页为不规则动词表。可先挑选一组常用词，再比较过去式与过去分词，按需要分次练习。')
    if len(p['alternatives']) > 1:
        notes.append('两个旧入口对应同一组选练，按选练号布置一次即可。')
    return ''.join(notes)


def build():
    pages, originals = catalog()
    edits = read(HERE/'changes.json')
    topics, books, bank, ordinary, links = old['collect']()
    sections = old['curriculum_entries']()
    direct = old['prior']['common_sections'](bank)
    sources, age = read(HERE/'sources.json'), read(HERE/'age.json')
    lessons = {}
    for name in ('math_a', 'math_b', 'math_c', 'english'):
        batch = read(HERE/(name+'.json'))
        valid(lessons.keys().isdisjoint(batch), name)
        lessons.update(batch)
    valid(lessons.keys() == {k for k in pages if k.startswith(('M9', 'E'))}, 'Missing lessons')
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
    matches_table = [['旧号', '选练号', '知识点编号', '原单元', '原栏目', '原位置', '原起页或范围', '原网址',
                      '选练栏目', '选练位置', '选练页', '选练网址', '文件对比', '原入口 SHA-256', '选练 SHA-256']]
    for code in sorted(pages, key=lambda k: (-int(k[1]), k)):
        p, lesson = pages[code], lessons.get(code)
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
        for key, suffix, label in [('basic', 'A', '基础'), ('transfer', 'B', '迁移')] if lesson else ():
            prompt, value, feedback = lesson[key]
            n = 'N'+code+suffix
            valid(prompt not in used and all(x.strip() for x in (prompt, value, feedback, lesson['focus'])), n)
            used.add(prompt)
            questions[n] = dict(mode=label, type='短答', prompt=prompt, options=[], caption='', unit='', figure='', audio='')
            solutions[n] = dict(answer=value, feedback=feedback)
            tasks.append([code, n, subject, grade, title, label, prompt, ''])
            answers.append([code, n, value, feedback, lesson['focus']])
            classroom.append(n)
        pos, evidence_rows = evidence(code, p, sources, originals, proof, matches_table, edits.get(code))
        origins = [[a[0], *a[3:]] for a in p['alternatives']]
        aliases = [a[0] for a in origins]
        alias, _, origin, prior = origins[0]
        field = [p[k] for k in ('edition', 'volume', 'unit', 'chapter', 'reference', 'location')]
        token = [p['mode'], grade, *field, sorted(ids)]
        card = dict(id=code, pick=code, alias=alias, aliases=aliases, grade=grade, subject=subject, title=title, edition=p['edition'],
                    volume=p['volume'], unit=p['unit'], chapter=p['chapter'], classroom=classroom, bank=group, **pos)
        students.append(card)
        advice = guidance(code, grade, main, age, p)
        guide.append([code, subject, grade, main, *field[:3], topic, title, p['chapter'], pos['place'], p['location'],
                      p['reference'], '、'.join(aliases), '同页参照', origin, prior, '、'.join(group), advice])
        school = old['edition_note'](subject, grade, p['edition'])
        outcome, number, url = sections[subject, p['section']]
        valid(url == p['standardUrl'] and int(number) == int(position(sources, url)[0]), code)
        standards.append([code, p['status'], p['section'], outcome, number, url, p['note'], school])
        paths = old['related'](code, p, grade, topics, links, ordinary, routes)
        teachers.append(dict(**card, topic=topic, main=main, origins=origins, origin=origin, original=prior, location=p['location'],
                             reference=p['reference'], token=token, evidence=evidence_rows, focus=lesson['focus'] if lesson else '',
                             status=p['status'], section=p['section'], standardUrl=url, number=number, outcome=outcome,
                             note=p['note'], school=school, paths=paths, advice=advice))

    valid(not age and len(used) == 790 and len(routes) == 2309, 'Lesson totals')
    valid({row[3].partition('#')[0] for row in proof[1:]} == sources.keys(), 'Unlinked sources')
    for name, data in [('student/题库练习', sheets), ('teacher/题库答案', keys), ('student/课堂题', tasks),
                       ('teacher/课堂答案', answers), ('teacher/选练对照', guide), ('teacher/课标', standards),
                       ('teacher/逐题登记', registry), ('teacher/旧号对照', matches_table), ('teacher/关联', routes), ('teacher/核对依据', proof)]:
        files[name+'.csv'] = table(data)
    if len(media) > 1:
        files['teacher/听力原文.csv'] = table(media)
    template = (HERE/'workbook.html.in').read_text(encoding='utf-8')
    files['index.html'] = old['render'](template, dict(rows=teachers, questions=questions, solutions=solutions))
    files['student/练习.html'] = old['render'](template, dict(rows=students, questions=questions))
    files['使用说明.txt'] = (HERE/'使用说明.txt').read_bytes()
    dest = HERE/NAME
    old['archive'](files, dest)
    state = dict(revision='R733', baseline=BASELINE, sha256=sha256(dest.read_bytes()).hexdigest(),
                 groups=len(teachers), subjects=Counter(r['subject'] for r in teachers),
                 grades=Counter(r['id'][:2] for r in teachers), topics=len({r['topic'] for r in teachers}),
                 standards=len({r['section'] for r in teachers}), classroom=len(used), bank=len(sheets)-1,
                 audio=sum(f.endswith('.wav') for f in files), figures=sum(f.endswith('.svg') for f in files),
                 routes=len(routes)-1, via=sum(bool(r[6]) for r in routes[1:]),
                 earlier=sum(r['grade'] < r['main'] for r in teachers), review=sum(r['grade'] > r['main'] for r in teachers),
                 proof=len(proof)-1, sources=len(sources), originals=len({s['sha256'] for s in sources.values()}),
                 classroom_groups=len(lessons), bank_only=len(teachers)-len(lessons), aliases=len(matches_table)-1,
                 references=Counter(row[12] for row in matches_table[1:]),
                 corrected_openings=sorted(edits), registrations=len(registry)-1, multi=sum(len(r['bank']) > 2 for r in teachers))
    (HERE/'state.json').write_text(json.dumps(state, indent=2, ensure_ascii=False)+'\n', encoding='utf-8')
    print(state)


if __name__ == '__main__':
    build()
