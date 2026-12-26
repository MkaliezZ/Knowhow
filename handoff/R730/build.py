"""Build the offline unit workbook from the R726 group numbers and R729 page selectors."""
from collections import Counter
from hashlib import sha256
import json
from pathlib import Path
import sys
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / 'R729'))
from lookup import (collect, curriculum_entries, earlier, entry, legacy, payload, prior, read, rows,
                    selection, signature, table, valid)
from export_grade_practice import build as build_grades
from export_core_practice import KEY, SHEET, figure_svg, listening_scripts, question_rows
from grade_nine_routes import CONTENT
from grade_stage import edition_note
from page_reference import has_page

NAME = 'Knowhow-R730-handoff.zip'
GRADES = 'Knowhow-R730-grades-1-9.zip'
BASELINE = '396c4ca48b953150f614c01e46bdc6527c50b918'
SUPPLEMENTS = {'J0148', 'J0178'}


def catalog():
    path = HERE.parent / 'R729/Knowhow-R729-handoff.zip'
    valid(sha256(path.read_bytes()).hexdigest() == read(path.parent/'state.json')['sha256'], path)
    with earlier('R726', 'handoff') as z:
        original = {r[0]: r for r in rows(z, 'teacher/选练对照.csv') if r[14] == '同单元参照' and int(r[13]) <= 9}
        picked = {r[0]: r for r in rows(z, 'teacher/题目出处.csv') if r[0] in original}
        codes = {r[1]: r[0] for r in rows(z, 'student/题目.csv')}
    valid(len(original) == 741 and original.keys() == picked.keys(), 'Unit scope')
    targets = {}
    changes = read(HERE/'changes.json')
    with ZipFile(path) as z:
        for name in z.namelist():
            if not name.startswith(('math-', 'english-')):
                continue
            for page in payload(z, name)['rows']:
                for code, kind, *alias in page.get('alternatives', []):
                    if code not in original:
                        continue
                    r, s = original[code], picked[code]
                    valid(code not in targets and kind == r[14] and alias == [r[5], r[6], r[8], r[9]], code)
                    valid([page[k] for k in ('unit', 'chapter', 'location', 'reference')] == s[1:5], code)
                    valid(page['unit'] == r[5] and page['topic'] == r[11], code)
                    valid([page['edition'], page['volume']] == r[3:5] and page['mode'] == 'page', code)
                    valid([page['basic'], page['transfer']] == [v.split('、') for v in s[5:7]], code)
                    item = dict(page)
                    item.pop('alternatives')
                    if change := changes.pop(code, None):
                        valid(page['id'] == change['id'] and all(page[k] == v for k, v in change['before'].items()), code)
                        item.update(change['after'], printed='', ordinal='1')
                    targets[code] = item
    valid(not changes and targets.keys() == original.keys(), 'Missing unit or correction')
    return original, picked, codes, targets


def source_label(url, sources):
    key, _, part = url.partition('#')
    item = sources[key]
    text = item['kind']
    if 'pages' in item:
        n = part.removeprefix('page=')
        text += f" · 印刷第 {item['pages'][n]} 页 · PDF 第 {n} 页"
    if 'printed' in item:
        text += f" · 第 {item['printed']} 页"
    if 'ordinal' in item:
        text += f" · 章首页序 {item['ordinal']}（无页脚）"
    if 'image' in item:
        text += f" · 图 {item['image']}"
    return [text, item.get('url', url), item['sha256']]


def render(template, data):
    raw = json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace('<', r'\u003c')
    return template.replace('<!--data-->', raw).encode()


def question_pack(files, codes, bank, topics, direct, *, transcripts=None):
    scripts = listening_scripts(CONTENT)
    sheets = [['练习号', *SHEET]]
    keys = [['练习号', *KEY]]
    media = [['练习号', '题库题号', '录音', '原文', 'SHA-256']]
    questions, solutions = {}, {}
    shortcuts = {}

    def original(qid):
        if qid in shortcuts:
            return shortcuts[qid]
        short = codes.get(qid, f'S{len(shortcuts)+1:04d}')
        valid(short not in questions, short)
        shortcuts[qid] = short
        q = bank[qid]
        _, year, title = topics[q['topic']]
        figure = audio = ''
        if q.get('figure'):
            figure = f'figures/{short}.svg'
            files['student/'+figure] = figure_svg(q['figure'])
        if name := q.get('audio'):
            valid(name == Path(name).name and name.endswith('.wav'), name)
            clip = (CONTENT/'audio'/name).read_bytes()
            digest = sha256(clip).hexdigest()
            audio = 'audio/'+digest[:16]+'.wav'
            files['student/'+audio] = clip
            text = scripts.get(name) or q['feedback'].partition('录音原文：')[2].strip()
            if not text and transcripts and name in transcripts:
                expected, text = transcripts[name]
                valid(digest == expected, ('Transcript digest', name))
            valid(text, ('Recording', name, qid))
            media.append([short, qid, '../student/'+audio, text, digest])
        task, answer = question_rows(q, year, title, figure, audio)
        sheets.append([short, *task])
        keys.append([short, *answer])
        questions[short] = dict(mode=task[4], type=task[3], prompt=q['prompt'], options=q.get('options', []),
                                caption=task[12], unit=task[11], figure=figure, audio=audio)
        if q['type'] == 'choice':
            value = answer[3] + ' · ' + answer[4]
        elif q['type'] == 'number':
            value = f"{q['value']:g} {q.get('unit', '')}".strip()
        else:
            value = ' 或 '.join(q['accepted'])
        solutions[short] = dict(answer=value, feedback=q['feedback'], bankId=qid, sections=sorted(direct[qid]),
                                transcript=text if audio else '')
        return short
    return original, questions, solutions, sheets, keys, media


def related(code, p, grade, topics, links, ordinary, routes):
    topic = p['topic']
    subject = topics[topic][0]
    paths = []
    for label, field in [('同科', 'same'), ('跨科', 'cross')]:
        peer, name, level = p[field]
        via = p['via'][0] if field == 'cross' and p['via'] else ''
        target = topics[peer]
        valid(target[1:] == (level, name) and (subject == target[0]) == (field == 'same'), (code, field))
        valid(level <= grade and (not via or topics[via][0] == subject and topics[via][1] <= grade), code)
        first, second = links[topic][via or peer], links[via][peer] if via else ''
        pair = [ordinary[peer][False], ordinary[peer][True]]
        routes.append([code, label, target[0], level, peer, name, via, first, second, *pair])
        paths.append(dict(label=label, subject=target[0], grade=level, key=peer, name=name,
                          via=topics[via][2] if via else '', first=first, second=second, pair=pair))
    return paths


def archive(files, dest):
    files['sha256.json'] = json.dumps({n: sha256(v).hexdigest() for n, v in sorted(files.items())},
                                      indent=2, ensure_ascii=False).encode('utf-8')
    with ZipFile(dest.with_suffix('.tmp'), 'w') as z:
        for name, data in sorted(files.items()):
            z.writestr(entry(name), data)
    dest.with_suffix('.tmp').replace(dest)


def build():
    originals, picked, codes, targets = catalog()
    topics, books, bank, ordinary, links = collect()
    sections = curriculum_entries()
    direct = prior['common_sections'](bank)
    sources = read(HERE/'sources.json')
    tasks = {**read(HERE/'math.json'), **read(HERE/'english.json')}
    valid(tasks.keys() == {k for k, r in originals.items() if r[2] == '9'}, 'Grade 9 tasks')
    edits = read(HERE/'changes.json')
    student = [['组号', '练习号', '学科', '知识点', '任务', '题面', '我的答案']]
    answers = [['组号', '练习号', '参考答案', '解析', '教学观察']]
    guide = [['组号', '选练号', '学科', '选练年级', '主年级', '版本', '册次', '单元', '知识点编号', '知识点',
              '原入口', '入口出处', '实际栏目', '实际位置', '书页', '选题出处', '依据说明', '题库练习', '课标补练']]
    standards = [['组号', '使用方式', '课标条目', '考查内容', '起始印刷页', '课标原文', '教学提示', '学制说明']]
    registry = [['组号', '用途', '练习号', '题库题号', '任务', '已登记条目']]
    routes = [['组号', '关联', '学科', '主年级', '知识点编号', '名称', '经由知识点', '第一步', '第二步', '基础题号', '迁移题号']]
    proof = [['组号', '用途', '核对材料', '链接', 'SHA-256']]
    files, public, teacher, used = {}, [], [], set()
    original, questions, solutions, sheets, keys, media = question_pack(files, codes, bank, topics, direct)
    for code in sorted(originals, key=lambda k: (-int(originals[k][2]), k[0] != 'M', k)):
        r, s, p = originals[code], picked[code], targets[code]
        grade, topic = int(r[2]), r[11]
        subject, main, title = topics[topic]
        valid([subject, str(main), title] == [r[1], r[13], r[12]], code)
        matches = [b for b in books[topic] if b.get('diagnostic_questions') and grade in prior['grades'](b, main)
                   and signature(topic, grade, b) == selection(p, grade)]
        valid(len(matches) == 1 and has_page(matches[0]), ('Selection', code))
        ids, extra = p['basic'] + p['transfer'], [v for v in s[7:9] if v]
        valid((code in SUPPLEMENTS) == bool(extra) == (p['status'] == '备课参考'), code)
        valid(all(p['section'] in direct[q] for q in ids) == (not extra), code)
        valid(all(r[23] in direct[q] for q in extra), code)
        for label, group in [('题库练习', ids), ('课标补练', extra)]:
            for qid in group:
                valid(bank[qid]['topic'] == topic, qid)
                n = original(qid)
                registry.append([code, label, n, qid, questions[n]['mode'], '、'.join(sorted(direct[qid])) or '未单独登记'])
        group = [original(q) for q in ids]
        valid(group == [v for field in r[19:21] for v in field.split('、')], code)
        supplement = [original(q) for q in extra]
        lesson = tasks.get(code)
        classroom = []
        if lesson:
            for key, suffix, label in [('basic', 'A', '基础'), ('transfer', 'B', '迁移')]:
                prompt, value, feedback = lesson[key]
                n = 'N'+code+suffix
                valid(prompt not in used and all(x.strip() for x in (prompt, value, feedback, lesson['focus'])), n)
                used.add(prompt)
                questions[n] = dict(mode=label, type='短答', prompt=prompt, options=[], caption='', unit='', figure='', audio='')
                solutions[n] = dict(answer=value, feedback=feedback)
                student.append([code, n, subject, title, label, prompt, ''])
                answers.append([code, n, value, feedback, lesson['focus']])
                classroom.append(n)
        kind = '同单元选练'
        evidence = []
        if grade == 9:
            kind = '原页对照'
            if 'itc.cn/' in p['reference']:
                kind = '公开样本，正式版待核'
            if code in edits:
                kind = '章首图，无页脚'
            if r[3].startswith('Knowhow'):
                kind = '课标拓展，另列教材页'
            for label, link in [('原入口', r[9]), ('实际选题', p['reference']), ('课标', p['standardUrl'])]:
                record = [label, *source_label(link, sources)]
                proof.append([code, *record])
                evidence.append(record[:3])
            if code in edits:
                for item in edits[code]['evidence'][::2]:
                    record = [item['note'], *source_label(item['url'], sources)]
                    proof.append([code, *record])
                    evidence.append(record[:3])
        card = dict(id=code, pick=p['id'], grade=grade, subject=subject, title=title, edition=r[3], volume=r[4],
                    unit=r[5], chapter=p['chapter'], printed=p['printed'], kind=kind, classroom=classroom,
                    bank=group, supplement=supplement)
        public.append(card)
        guide.append([code, p['id'], subject, grade, main, *r[3:6], topic, title, r[8], r[9], p['chapter'],
                      p['location'], p['printed'], p['reference'], kind, '、'.join(group), '、'.join(supplement)])
        school = edition_note(subject, grade, r[3])
        summary, number, url = sections[subject, p['section']]
        valid(url == p['standardUrl'], code)
        standards.append([code, p['status'], p['section'], summary, number, url, p['note'], school])
        if supplement:
            standards.append([code, '课标补练', r[23], *sections[subject, r[23]], '独立补练，按题号核对登记。', school])
        paths = related(code, p, grade, topics, links, ordinary, routes)
        token = ['page', grade, *r[3:6], p['chapter'], p['reference'], p['location'], sorted(ids)]
        teacher.append(dict(**card, topic=topic, main=main, origin=r[8], original=r[9], location=p['location'],
                            reference=p['reference'], token=token, evidence=evidence, focus=lesson['focus'] if lesson else '',
                            status=p['status'], section=p['section'], standardUrl=url, number=number, outcome=summary,
                            note=p['note'], school=school, paths=paths,
                            alternative=[r[23], *sections[subject, r[23]]] if extra else []))

    valid(len(public) == 741 and len(used) == 388, 'Workbook totals')
    for name, data in [('student/题库练习', sheets), ('teacher/题库答案', keys), ('student/九年级课堂题', student),
                       ('teacher/课堂答案', answers), ('teacher/选练对照', guide), ('teacher/课标', standards),
                       ('teacher/逐题登记', registry), ('teacher/关联', routes), ('teacher/核对依据', proof),
                       ('teacher/听力原文', media)]:
        files[name+'.csv'] = table(data)
    template = (HERE/'workbook.html.in').read_text(encoding='utf-8')
    files['index.html'] = render(template, dict(rows=teacher, questions=questions, solutions=solutions))
    files['student/练习.html'] = render(template, dict(rows=public, questions=questions))
    files['使用说明.txt'] = (HERE/'使用说明.txt').read_bytes()
    dest = HERE/NAME
    archive(files, dest)
    grades = HERE/GRADES
    temp = grades.with_suffix('.tmp')
    build_grades(temp, legacy['AUDIO_COMMIT'], include_pages=True)
    temp.replace(grades)
    state = dict(grades_sha256=sha256(grades.read_bytes()).hexdigest(), revision='R730', baseline=BASELINE, sha256=sha256(dest.read_bytes()).hexdigest(),
                 groups=len(public), subjects=Counter(r['subject'] for r in public),
                 grades=Counter(r['grade'] for r in public), topics=len({r['topic'] for r in teacher}),
                 bank=len({q for r in public for q in r['bank']}), with_supplements=len(keys)-1,
                 audio=sum(k.endswith('.wav') for k in files), figures=sum(k.endswith('.svg') for k in files),
                 standards=len({r['section'] for r in teacher}), statuses=Counter(r['status'] for r in teacher),
                 via=sum(bool(r['paths'][1]['via']) for r in teacher), classroom=len(used),
                 grade9=dict(groups=len(tasks), topics=len({r['topic'] for r in teacher if r['classroom']}),
                             standards=len({r['section'] for r in teacher if r['classroom']}),
                             bank=len({q for r in public if r['classroom'] for q in r['bank']}),
                             placement=Counter(r['kind'] for r in public if r['classroom'])),
                 sources=len(sources), originals=len({r['sha256'] for r in sources.values()}))
    (HERE/'state.json').write_text(json.dumps(state, indent=2, ensure_ascii=False)+'\n', encoding='utf-8')
    print(state)


if __name__ == '__main__':
    build()
