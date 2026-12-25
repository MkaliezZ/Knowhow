"""Rebuild the R728 offline page finder and its linked teacher and learner materials."""
from collections import Counter
import csv
from hashlib import sha256
import json
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZipFile

from lessons import HERE, CONTENT, compile_lessons, indexes, read, table, update, valid
from export_grade_practice import build as build_grades, entry

NAME = 'Knowhow-R728-handoff.zip'
GRADES = 'Knowhow-R728-grades-1-9.zip'
AUDIO_COMMIT = '6b4817cf7362d942be2cf125a872ba5b126ea394'
BASELINE = '2aa0c129cc3cc8dab852f0f9bffa3492225ccab9'


def render(template, data):
    valid(template.count('<!--data-->') == 1, 'Missing data marker')
    payload = json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace('<', r'\u003c')
    return template.replace('<!--data-->', payload).encode()


def workbook(rows, files, *, supplemental_audio=None):
    student, questions = [], {}
    classroom = [['组号', '练习号', '选练年级', '学科', '课堂任务', '难度', '题干']]
    answers = [['组号', '练习号', '可接受的反应或参考答案', '观察要点或解析']]
    sources = [['组号', '学科', '选练年级', '学制提示', '版本', '册次', '单元', '栏目', '页码', '教材位置',
                '出处', '原件SHA256', '原知识点编号', '主年级', '原知识点', '课堂关联起点', '课堂标题',
                '课堂用法', '基础练习号', '迁移练习号', '原题练习号', '补充页']]
    standards = [['组号', '使用方式', '课堂备课参照', '内容概括', '课标起始印刷页', '原文', '教学方式', '适用提示']]
    registration = [['组号', '原题练习号', '题库题号', '模式', '直接登记的课标条目']]
    routes = [['组号', '课堂关联起点', '关联', '关联知识点编号', '标题', '主年级', '学科', '理由', '基础题号', '迁移题号']]
    audio = [['原题练习号', '题库题号', '录音路径（相对教师目录）', '文本依据', '听力原文', '录音SHA256']]
    recordings = dict(supplemental_audio or {})
    with (CONTENT/'audio/english-listening-notes.csv').open(encoding='utf-8') as stream:
        for _, digest, basis, text in list(csv.reader(stream))[1:]:
            recordings[digest] = basis, text
    for r in rows:
        code = r['id']
        card = {key: r[key] for key in
                ('id', 'grade', 'subject', 'edition', 'volume', 'unit', 'chapter', 'printed', 'title', 'lesson')}
        student.append(card)
        for field in ('questions', 'bank'):
            card[field] = [q['id'] for q in r[field]]
            for q in r[field]:
                short = q['id']
                if field == 'questions':
                    classroom.append([code, short, r['grade'], r['subject'], r['lesson'], q['mode'], q['prompt']])
                    answers.append([code, short, q['answer'], q['feedback']])
                else:
                    registration.append([code, short, q['bankId'], q['mode'], '、'.join(q['registered']) or '未单独登记'])
                if short in questions:
                    continue
                questions[short] = {k: q[k] for k in ('prompt', 'options', 'type', 'mode', 'audio')}
                if q['audio']:
                    digest = sha256(files['student/'+q['audio']]).hexdigest()
                    audio.append([short, q['bankId'], '../student/'+q['audio'], *recordings[digest], digest])
        sources.append([code, *[r[k] for k in ('subject', 'grade', 'school', 'edition', 'volume', 'unit', 'chapter',
                        'printed', 'location', 'reference', 'sha256', 'topic', 'main', 'title', 'anchor', 'lesson',
                        'focus')], *card['questions'], '、'.join(card['bank']),
                        '\n'.join(' '.join(link) for link in r['extra'])])
        standards.append([code, *[r[k] for k in ('kind', 'section', 'outcome', 'standardPage',
                                                  'standardUrl', 'usage', 'hint')]])
        for kind, field in [('同科', 'same'), ('跨科', 'cross')]:
            routes.append([code, r['anchor'], kind, *r[field]])
    for name, data in [('student/课堂任务', classroom), ('teacher/课堂答案', answers), ('teacher/教材', sources),
                       ('teacher/课标', standards), ('teacher/原题登记', registration),
                       ('teacher/关联', routes), ('teacher/听力原文', audio)]:
        files[name+'.csv'] = table(data)
    files['student/练习.html'] = render((HERE/'student.html.in').read_text(), dict(rows=student, questions=questions))
    files['teacher/备课.html'] = render((HERE/'teacher.html.in').read_text(), dict(rows=rows))
    return dict(classroom=len(classroom)-1, bank=len(questions)-len(classroom)+1, audio=len(audio)-1,
                sections=len({r['section'] for r in rows}), topics=len({r['anchor'] for r in rows}),
                originals=len({r['sha256'] for r in rows}), kinds=Counter(r['kind'] for r in rows))


def build():
    changes = read(HERE/'changes.json')
    files, gaps = {}, {}
    for _, data in indexes():
        for row in data['rows']:
            if row['status'] == '分开查阅':
                update(row, changes)
                gaps[row['id']] = dict(row, grade=data['grade'], subject=data['subject'])
    rows = compile_lessons(gaps, files)
    info = workbook(rows, files)
    supplement = {r['id']: r for r in rows}
    template = (HERE/'pages.html.in').read_text()
    totals, labels, statuses = {}, Counter(), Counter()
    revised = set()
    for name, data in indexes():
        totals[name] = len(data['rows'])
        for row in data['rows']:
            key = row['id']
            old = bool(row['printed'])
            update(row, changes)
            if key in changes:
                revised.add(key)
            if old:
                labels['已有页码'] += 1
            elif row['printed']:
                labels[row.get('pageKind', '印刷页')] += 1
            else:
                labels['页序' if row.get('ordinal') else '附页' if row.get('insert') else '仅文件定位'] += 1
            if item := supplement.pop(key, None):
                valid(not row['section'] and row['status'] == '分开查阅', key)
                row.update(lesson=item['lesson'], focus=item['focus'], section=item['section'],
                           standardUrl=item['standardUrl'],
                           status='课堂观察' if item['grade'] <= 2 else '备课参考',
                           note=item['hint'] + ' 原题登记请按题号分开查阅。' + item['school'])
            valid(row['section'] and row['standardUrl'], key)
            statuses[row['status']] += 1
        files[name] = render(template, data)
    valid(not supplement and revised == changes.keys() and len(revised) == 14, 'Corrections and cards')
    valid(statuses == {'同条登记': 61038, '课堂观察': 82, '备课参考': 58}, statuses)
    grades = []
    for grade, year in enumerate('一二三四五六七八九', 1):
        choices = ''
        for stem, subject in [('math', '数学'), ('english', '英语')]:
            name = f'{stem}-{grade}.html'
            choices += f'<a href="{name}">{subject}<span>{totals[name]:,} 条　→</span></a>'
        grades.append(f'<section><h2>{year}年级</h2>{choices}</section>')
    files['index.html'] = (HERE/'index.html.in').read_text().replace('<!--grades-->', '\n'.join(grades)).encode()
    files['使用说明.txt'] = (HERE/'使用说明.txt').read_bytes()
    files['sha256.json'] = (json.dumps({k: sha256(v).hexdigest() for k,v in sorted(files.items())},
                                      ensure_ascii=False, indent=2)+'\n').encode()
    archive = HERE/NAME
    temp = archive.with_suffix('.tmp')
    with ZipFile(temp, 'w') as z:
        for name, content in sorted(files.items()):
            z.writestr(entry(name), content)
    with TemporaryDirectory(dir=HERE) as work:
        grades = Path(work)/GRADES
        build_grades(grades, AUDIO_COMMIT, include_pages=True)
        grades.replace(HERE/GRADES)
    temp.replace(archive)
    state = dict(revision='R728', baseline=BASELINE, corrections=len(changes), records=sum(totals.values()),
                 grades_sha256=sha256((HERE/GRADES).read_bytes()).hexdigest(),
                 page_labels=labels, standards=statuses, **info, sha256=sha256(archive.read_bytes()).hexdigest())
    (HERE/'state.json').write_text(json.dumps(state, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
    print(state)


if __name__ == '__main__':
    build()
