"""Extend the verified R733 page workbook with independent Grade 1–8 math tasks."""
from collections import Counter
from hashlib import sha256
import json
from pathlib import Path
import runpy
import unicodedata
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
PRIOR = HERE.parent/'R733'
BASELINE = '91cf7ee61f10f2c8ec94080d6bdaaff487c219ec'
NAME = 'Knowhow-R734-handoff.zip'
SOURCE = '1b32c312c9ceb6bf1b92b78353e4d3deaaa2b968f9235acb4addacd1bd3169ea'
COUNTS = (17, 25, 22, 8, 35, 34, 194, 212, 212)
NAMES = ('1', '2', '3', '4', '5', '6', '7', '8a', '8b')
tools = runpy.run_path(str(HERE.parent/'R730/build.py'))
read, valid, table, payload = (tools[k] for k in ('read', 'valid', 'table', 'payload'))


def normalized(text):
    return ''.join(c for c in unicodedata.normalize('NFKC', text).lower() if c.isalnum())


def unique(pairs):
    obj = dict(pairs)
    valid(len(pairs) == len(obj), 'Repeated key in classroom tasks')
    return obj


def lessons():
    result = {}
    for suffix, count in zip(NAMES, COUNTS, strict=True):
        path = HERE / f'math{suffix}.json'
        group = json.loads(path.read_bytes(), object_pairs_hook=unique)
        valid(len(group) == count and result.keys().isdisjoint(group), path)
        for code, item in group.items():
            valid(code.startswith(f'M{suffix[0]}-') and item.keys() == {'focus', 'basic', 'transfer'}, code)
            valid(isinstance(item['focus'], str) and item['focus'].strip(), code)
            for mode in ('basic', 'transfer'):
                parts = item[mode]
                valid(isinstance(parts, list) and len(parts) == 3 and
                      all(isinstance(v, str) and v == v.strip() and v for v in parts), (code, mode))
        result.update(group)
    return result


def build():
    source = PRIOR/'Knowhow-R733-handoff.zip'
    state = read(PRIOR/'state.json')
    valid(sha256(source.read_bytes()).hexdigest() == state['sha256'] == SOURCE, 'R733 checksum')
    with ZipFile(source) as z:
        teacher, student = payload(z, 'index.html'), payload(z, 'student/练习.html')
        files = {f: z.read(f) for f in z.namelist() if f not in {
            'sha256.json', 'index.html', 'student/练习.html', 'student/课堂题.csv', 'teacher/课堂答案.csv', '使用说明.txt'}}
    added = lessons()
    new_ids = set(added)
    questions, answers = teacher['questions'], teacher['solutions']
    prompts = {normalized(q['prompt']) for q in questions.values()}
    assignments = [['选练号', '练习号', '学科', '选练年级', '知识点', '任务', '题面', '我的答案']]
    keys = [['选练号', '练习号', '参考答案', '解析', '教学观察']]
    plan = [['选练号', '新增批次', '选练年级', '主年级', '年级建议', '册次', '单元', '知识点编号', '知识点',
             '选练位置', '课堂基础题', '课堂迁移题', '观察重点', '题库对应课标条目', '同科知识点', '跨科知识点', '使用建议']]
    for row, card in zip(teacher['rows'], student['rows'], strict=True):
        code = row['id']
        valid(card['id'] == code and (not row['classroom']) == (code in new_ids), code)
        if code in new_ids:
            lesson = added.pop(code)
            row['focus'] = lesson['focus']
            for mode, label, suffix in [('basic', '基础', 'A'), ('transfer', '迁移', 'B')]:
                prompt, answer, explanation = lesson[mode]
                key = 'N'+code+suffix
                norm = normalized(prompt)
                valid(norm and norm not in prompts and key not in questions, key)
                prompts.add(norm)
                questions[key] = dict(mode=label, type='短答', prompt=prompt, options=[], caption='', unit='', figure='', audio='')
                answers[key] = dict(answer=answer, feedback=explanation)
                row['classroom'].append(key)
            card['classroom'] = row['classroom']
        for key in row['classroom']:
            q, a = questions[key], answers[key]
            assignments.append([code, key, row['subject'], row['grade'], row['title'], q['mode'], q['prompt'], ''])
            keys.append([code, key, a['answer'], a['feedback'], row['focus']])
        grade, main = row['grade'], row['main']
        action = '提前选练' if grade < main else '复习' if grade > main else '同年级'
        paths = {p['label']: p['key'] for p in row['paths']}
        plan.append([code, 'R734' if code in new_ids else 'R733', grade, main, action, row['volume'], row['unit'],
                     row['topic'], row['title'], row['place'], *row['classroom'], row['focus'], row['section'],
                     paths['同科'], paths['跨科'], row['advice']])
    valid(not added and len(assignments) == len(keys) == 2309, 'Incomplete classroom pairs')
    student['questions'] = questions
    template = (HERE/'workbook.html.in').read_text(encoding='utf-8')
    for page, data in [('index.html', teacher), ('student/练习.html', student)]:
        files[page] = tools['render'](template, data)
    files['student/课堂题.csv'] = table(assignments)
    files['teacher/课堂答案.csv'] = table(keys)
    files['teacher/备课索引.csv'] = table(plan)
    files['使用说明.txt'] = (HERE/'使用说明.txt').read_bytes()
    dest = HERE/NAME
    tools['archive'](files, dest)
    state.update(revision='R734', baseline=BASELINE, sha256=sha256(dest.read_bytes()).hexdigest(),
                 source_sha256=SOURCE, classroom_groups=len(plan)-1, classroom=len(keys)-1, bank_only=0,
                 added=2*len(new_ids), added_by_grade=dict(sorted(Counter(k[:2] for k in new_ids).items())))
    (HERE/'state.json').write_text(json.dumps(state, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
    print(state)


if __name__ == '__main__':
    build()
