"""Replay the open science decisions and the humanities supplement against R846."""

import argparse
import json
import runpy
from hashlib import sha256
from pathlib import Path
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
BASE = HERE.parent / 'R846/Knowhow-R846.zip'
BUNDLE = HERE / 'Knowhow-R847.zip'
SHA = 'dc796b75b00a3439c41c5f8bd6b0647e4783b6a27b8368810eabb01b7eb6c16a'
previous = runpy.run_path(str(HERE.parent / 'R846/build.py'))
audit, check, raw, prior = (previous[k] for k in ('audit', 'check', 'raw', 'prior'))


def drills(base, data, tasks):
    bank = audit.reader(base, 'science')['tasks']
    refs = {row[1]: row[4].split() for row in tasks[1:]}
    prompts = {q['prompt'].strip() for task in bank.values() for q in task['pair']}
    rows = [['原题编号', '主年级', '加练编号', '题干', 'A', 'B', 'C', '正确选项', '解析', '加练依据']]
    for qid, item in data['review'].items():
        if item['ref']:
            check('drill' not in item, qid)
            continue
        d = item['drill']
        tid = item['topic']
        text, opts, key = d['prompt'].strip(), d['options'], d['answer']
        check(
            d['id'] == f'science.r847.{len(rows):03}'
            and text not in prompts
            and d['ref'] in refs[tid]
            and type(key) is int
            and 0 <= key < 3
            and len(opts) == len(set(opts)) == 3
            and all(x.strip() for x in [text, *opts, d['feedback']]),
            qid,
        )
        prompts.add(text)
        rows.append(
            [
                qid,
                bank[tid]['grade'],
                d['id'],
                text,
                *opts,
                'ABC'[key] + ' · ' + opts[key],
                d['feedback'],
                d['ref'],
            ]
        )
    return rows


def routes(base, content, lessons):
    """Partition original tasks without moving pairs or inheriting a related lesson's references."""
    rows = [
        [
            '学科',
            '主年级',
            '原任务编号',
            '原任务',
            '基础题',
            '迁移题',
            '原题登记范围',
            '去向',
            '要点编号',
            '要点',
            '讲解年级',
            '登记复核说明',
            '暂不归并原因',
        ]
    ]
    for name, layer in content.items():
        d = audit.reader(base, name)
        tasks, subject = d['tasks'], d['subject']
        taught = {r[5]: r for r in lessons[1:] if r[0] == subject}
        links, excluded, flags = (layer[k] for k in ('extensions', 'excluded', 'flags'))
        check(
            links.keys().isdisjoint(excluded)
            and links.keys() | excluded.keys() == tasks.keys() - taught.keys(),
            name,
        )
        check(flags.keys() <= tasks.keys() and all(r.strip() for r in flags.values()), name)
        for tid, t in tasks.items():
            first, second = t['pair']
            check(
                first['id'] != second['id'] and all(q['answer'] and q['feedback'] for q in (first, second)),
                tid,
            )
            topic = links.get(tid, tid)
            status = '配套原题' if tid in taught else '拓展练习'
            if tid in excluded:
                check(excluded[tid].strip(), tid)
                status, topic, title, grade = '单独保留', '', '', ''
            else:
                selected = taught[topic]
                title, grade = selected[3], selected[1]
            scope = '、'.join(code + '（' + kind + '）' for code, kind in t['refs'])
            rows.append(
                [
                    subject,
                    t['grade'],
                    tid,
                    t['title'],
                    first['id'],
                    second['id'],
                    scope,
                    status,
                    topic,
                    title,
                    grade,
                    flags.get(tid, ''),
                    excluded.get(tid, ''),
                ]
            )
    return rows


def build(write, originals):
    def save(name, body):
        file = HERE / name
        if write:
            file.write_bytes(body)
        check(file.read_bytes() == body, name)

    check(sha256(BASE.read_bytes()).hexdigest() == SHA, 'R846 digest')
    with ZipFile(BASE) as base:
        page = base.read('index.html')
        js = (HERE / 'register.js').read_bytes()
        inputs = [raw('r847'), raw('r847-humanities')]
        science = json.loads(inputs[0])
        layers = [(v, json.loads(raw(v.lower() + '-humanities'))) for v in ('R844', 'R845', 'R846', 'R847')]
        start, call, end = b'\nstartStudy(', b', false, registerR846(', raw('r846-humanities') + b')'
        check(
            all(page.count(t) == 1 for t in (start, call, end))
            and b'</script' not in (js + b''.join(inputs)).lower(),
            'Script boundary',
        )
        page = page.replace(start, b'\n' + js + start).replace(call, b', false, registerR847(registerR846(')
        page = page.replace(end, end + b', ' + b', '.join(inputs) + b')')
        old_ui = (HERE.parent / 'R843/study.js').read_bytes()
        ui = (HERE.parents[1] / 'ui/study.js').read_bytes()
        check(page.count(old_ui) == 1 and b'</script' not in ui.lower(), 'Study UI')
        base_css = (HERE.parents[1] / 'ui/study.css').read_bytes()
        css = (HERE / 'practice.css').read_bytes()
        check(page.count(base_css) == 1 and b'</style' not in css.lower(), 'Practice styles')
        page = page.replace(old_ui, ui).replace(base_css, base_css + b'\n' + css)
        result = previous['evidence'](base, science, originals, source='R846', current='r847', expected=51)
        result['drills'] = drills(base, science, result['tasks'])
        lessons, result['humanities'] = audit.humanities(
            base, json.loads(raw('r843-humanities')), originals, expansion=layers[0][1], revisions=layers[1:]
        )
        earlier = []
        for version, content in layers:
            result['practice'] = prior['authored'](base, content, lessons, version=version, earlier=earlier)
            earlier.append(content)
        result['lessons'] = lessons
        result['routes'] = routes(base, layers[-1][1], lessons)
        labels = prior['TABLES'] | {'routes': '文科原任务与要点', 'drills': '科学同学段加练'}
        prior['package'](base, page, result, write, save, BUNDLE, 'R847', labels=labels)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    parser.add_argument('--originals', type=Path)
    options = parser.parse_args()
    build(options.write, options.originals)
