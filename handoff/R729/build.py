"""Assemble the R729 workbook. Archived groups retain their original short IDs."""
from collections import Counter
from hashlib import sha256
import json
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZipFile

from lookup import HERE, build_index, entry, legacy, prior, read, table, valid
from export_core_practice import KEY, SHEET, listening_scripts, question_rows
from export_grade_practice import build as build_grades
from grade_nine_routes import CONTENT
from grade_stage import edition_note

NAME = 'Knowhow-R729-handoff.zip'
GRADES = 'Knowhow-R729-grades-1-9.zip'
BASELINE = '0c0fe2aa571696fc8dd86f2e4c142f368e34d7f1'
render = legacy['render']


def activities():
    mapping, prompts = {}, set()
    for name, count in [('fltrp', 62), ('primary', 29), ('sample', 53)]:
        lessons = read(HERE/f'{name}.json')
        valid(len(lessons) == count, name)
        for lesson in lessons:
            group = lesson['groups'][0]
            questions = []
            for field, label, suffix in [('basic', '基础', 'A'), ('transfer', '迁移', 'B')]:
                prompt, answer, feedback = lesson[field]
                valid(prompt not in prompts and all(v.strip() for v in lesson[field]), group)
                prompts.add(prompt)
                questions.append(dict(id='N'+group+suffix, prompt=prompt, answer=answer, feedback=feedback,
                                      mode=label, type='课堂任务', options=[], audio='', registered=[], bankId=''))
            for code in lesson['groups']:
                valid(code not in mapping, code)
                mapping[code] = (lesson, questions)
    valid(len(prompts) == 288 and len(mapping) == 195, 'Classroom tasks')
    return mapping


def workbook(context, files):
    old, cards, topics, bank, ordinary, links, outcomes, direct, sources = context
    tasks = activities()
    sheets, answers = [['练习号', *SHEET]], [['练习号', *KEY]]
    questions, recordings = {}, {}
    scripts = listening_scripts(CONTENT)
    evidence = [['组号', '用途', '材料', '材料页码', '原件', 'SHA256', '核对范围']]

    def original(qid, key):
        q = bank[qid]
        valid(q['topic'] == key and not q.get('figure'), qid)
        if qid in questions:
            return questions[qid]
        short = f'Q{len(questions)+1:04d}'
        audio = ''
        if source := q.get('audio'):
            audio = f'audio/{short}.wav'
            clip = (CONTENT/'audio'/source).read_bytes()
            files['student/'+audio] = clip
            if source in scripts:
                recordings[sha256(clip).hexdigest()] = '录音来源文档', scripts[source]
        task, answer = question_rows(q, topics[key][1], topics[key][2], '', audio)
        sheets.append([short, *task])
        answers.append([short, *answer])
        if q['type'] == 'choice':
            solution = answer[3] + ' · ' + answer[4]
        elif q['type'] == 'text':
            solution = ' 或 '.join(q['accepted'])
        else:
            solution = f"{q['value']:g} {q.get('unit', '')}".strip()
        questions[qid] = dict(id=short, mode='迁移' if q.get('transfer') else '基础', type=task[3],
                              prompt=q['prompt'], answer=solution, feedback=q['feedback'],
                              options=q.get('options', []), audio=audio, bankId=qid, registered=sorted(direct[qid]))
        return questions[qid]

    for r in old:
        for q in r['bank']:
            item = original(q['bankId'], r['topic'])
            valid(all(item[k] == q[k] for k in ('id', 'mode', 'prompt', 'audio', 'answer', 'feedback')), q['id'])
    valid(len(questions) == 266, 'R728 short IDs')
    teachers = list(old)
    for code, row in cards.items():
        key, source = row['topic'], sources[code]
        grade, section = source['grade'], row['section']
        lesson, classroom = tasks.pop(code)
        valid(all(sources[k]['topic'] == key and sources[k]['grade'] == grade for k in lesson['groups']), code)
        subject = topics[key][0]
        row.update(lesson=lesson['title'], focus=lesson['focus'])
        summary, page, url = outcomes[subject, section]
        _, use, hint = prior['alignment'](subject, grade, section)
        attachments, digest = [], ''
        for item in source['sources']:
            label = item['kind']
            if printed := item.get('printed'):
                label += f' · 第 {printed} 页'
            if item.get('chapter'):
                label += ' · ' + item['chapter']
            if item['url'] == row['reference']:
                digest = item['sha256']
            else:
                attachments.append([label, item['url']])
            evidence.append([code, source['kind'], item['kind'], item.get('printed', ''), item['url'],
                             item['sha256'], item.get('scope', item.get('chapter', source['scope']))])
        row['checks'] = attachments

        def related(which):
            peer, title, year = row[which]
            valid(year <= grade and (topics[peer][0] == subject) == (which == 'same'), code)
            return [peer, title, year, topics[peer][0], links[key][peer], ordinary[peer][False], ordinary[peer][True]]

        card = {k: row[k] for k in ('id', 'topic', 'main', 'title', 'edition', 'volume', 'unit', 'chapter',
                                     'printed', 'location', 'reference', 'lesson', 'kind', 'section', 'mode')}
        guidance = source['scope']+' '+lesson['focus']
        if source['kind'] == '公开样本':
            guidance = '书影供对照，正式版待核。'+guidance
        card.update(grade=grade, subject=subject, focus=guidance, school=edition_note(subject, grade, row['edition']),
                    anchor=key, anchorTitle=row['title'], same=related('same'), cross=related('cross'),
                    questions=classroom, bank=[original(q, key) for q in row['basic']+row['transfer']],
                    usage=use, hint=hint, outcome=summary, standardPage=page, standardUrl=url, extra=attachments,
                    sha256=digest)
        teachers.append(card)
    valid(not tasks and len(teachers) == 335, 'Teacher records')
    files['student/原题.csv'] = table(sheets)
    files['teacher/原题答案.csv'] = table(answers)
    files['teacher/本批依据.csv'] = table(evidence)
    info = legacy['workbook'](teachers, files, supplemental_audio=recordings)
    # Keep the shared CSV schema and rendering code, including the offline player.
    for path in ('student/练习.html', 'teacher/备课.html'):
        html = files[path].decode().replace('R728', 'R729')
        if path.startswith('teacher/'):
            html = html.replace("sources.append(link('教材来源',r.reference));",
                "if (r.reference) sources.append(link(r.mode==='section'?'栏目资料':'教材来源',r.reference));")
        files[path] = html.encode()
    new = teachers[len(old):]
    return dict(cards=len(teachers), bank=len(questions), classroom=len({q['id'] for t in teachers for q in t['questions']}),
                audio=info['audio'], reviewed=len(new), new_tasks=288, new_topics=len({r['topic'] for r in new}),
                new_sections=len({r['section'] for r in new}), reviewed_bank=len({q['id'] for r in new for q in r['bank']}),
                reviewed_audio=len({q['audio'] for r in new for q in r['bank'] if q['audio']}),
                sources=len({r[5] for r in evidence[1:]}), kinds=Counter(r['kind'] for r in new))


def build():
    indexes, context, routes = build_index()
    files = {}
    state = workbook(context, files)
    template = (HERE/'pages.html.in').read_text(encoding='utf-8')
    groups = []
    records, modes, statuses = {}, Counter(), Counter()
    for year, label in enumerate('一二三四五六七八九', 1):
        choices = ''
        for stem, subject in [('math', '数学'), ('english', '英语')]:
            name = f'{stem}-{year}.html'
            data = indexes[name]
            for r in data['rows']:
                valid(r['id'] not in records, r['id'])
                records[r['id']] = r
                modes[r['mode']] += 1
                statuses[r['status']] += 1
            files[name] = render(template, data)
            choices += f'<a href="{name}">{subject}<span>{len(data["rows"]):,} 条　→</span></a>'
        groups.append(f'<section><h2>{label}年级</h2>{choices}</section>')
    valid(modes == {'page': 61240, 'section': 133}, modes)
    files['index.html'] = (HERE/'index.html.in').read_text(encoding='utf-8').replace(
        '<!--grades-->', '\n'.join(groups)).encode()
    files['使用说明.txt'] = (HERE/'使用说明.txt').read_bytes()
    files['sha256.json'] = (json.dumps({k: sha256(v).hexdigest() for k, v in sorted(files.items())},
                                      ensure_ascii=False, indent=2)+'\n').encode()
    dest = HERE/NAME
    tmp = dest.with_suffix('.tmp')
    with ZipFile(tmp, 'w') as z:
        for name, content in sorted(files.items()):
            z.writestr(entry(name), content)
    with TemporaryDirectory(dir=HERE) as work:
        grades = Path(work)/GRADES
        build_grades(grades, legacy['AUDIO_COMMIT'], include_pages=True)
        grades.replace(HERE/GRADES)
    tmp.replace(dest)
    state.update(revision='R729', baseline=BASELINE, records=len(records), modes=modes, standards=statuses,
                 aliases=routes, topics=len({r['topic'] for r in records.values()}),
                 bank_ids=len({q for r in records.values() for q in r['basic']+r['transfer']}),
                 grades_sha256=sha256((HERE/GRADES).read_bytes()).hexdigest(),
                 sha256=sha256(dest.read_bytes()).hexdigest())
    (HERE/'state.json').write_text(json.dumps(state, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
    print(state)


if __name__ == '__main__':
    build()
