"""Rebuild R722 from a checkout of this revision using only the Python standard library."""
import csv
from hashlib import sha256
from html import escape
import io
import json
from pathlib import Path
import sys
from zipfile import ZipFile

from verify import INFO, SHEETS, PRINT, check, lessons, placements, verify

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path.insert(0, str(ROOT / 'tests'))
from export_core_practice import KEY, figure_svg, question_rows, safe
from export_grade_practice import curriculum_entries, entry, shared_rows, standard_rows
from grade_stage import english_use
from grade_nine_routes import CONTENT, read

GRADES = HERE / 'Knowhow-R722-grades-1-9.zip'
PACK = HERE / 'Knowhow-R722-handoff.zip'


def as_csv(records):
    stream = io.StringIO(newline='')
    csv.writer(stream).writerows([[safe(v) for v in row] for row in records])
    return stream.getvalue().encode('utf-8-sig')


def collect(items):
    peers = ('same', 'cross')
    wanted = {p[k] for _, p in items for k in ('topic', *peers) if p.get(k)}
    ids = {q for _, p in items for q in p['diagnostic_questions']}
    topics, reasons, questions = {}, {}, {}
    for path in [CONTENT / 'curriculum.json', *sorted((CONTENT / 'subjects').glob('*.json'))]:
        data = read(path)
        topics.update((t['id'], t) for t in data['topics'] if t['id'] in wanted)
        questions.update((q['id'], q) for q in data['questions'] if q['id'] in ids)
        for edge in data['links']:
            a, b = edge['prerequisite'], edge['unlocks']
            if a in wanted and b in wanted:
                reasons[frozenset((a, b))] = edge['reason']
    check(ids == questions.keys() and wanted == topics.keys(), 'bank lookup')
    return topics, reasons, questions


def exercise(number, task, diagram):
    options = ''.join(f'<li>{escape(v)}</li>' for v in task[7:11] if v)
    if options:
        options = '<ol>' + options + '</ol>'
    art = ''
    if diagram:
        art = f'<figure>{diagram.decode()}<figcaption>{escape(task[12])}</figcaption></figure>'
    return (f'<section id="{number}"><h3>{number}　{task[4]} · {task[3]}</h3>'
            f'<p>{escape(safe(task[6]))}</p>{art}{options}'
            f'<p class="answer">我的答案　________________　{escape(task[11])}</p></section>')


def crosswalks(files, codes):
    rows = [['组号', '选练年级', '学科', '版本', '册次', '单元', '栏目', '印刷页', '教材位置', '教材原页',
             '知识点编号', '主年级', '基础题', '迁移题', '课标条目', '处理', '教材依据', '课堂追问', '阅读器']]
    for p in placements(files):
        pair = p['diagnostic_questions']
        rows.append([codes[tuple(pair)], p['grade'], p['subject'], p['edition'], p['volume'], p['unit'],
                     p['chapter'], p['printed'], p['location'], p['reference'], p['topic'], p['topic_grade'],
                     *pair, p['section'], p['action'], p['evidence'], p['follow_up'], p['reader']])
    files[SHEETS[3]] = as_csv(rows)


def worksheets(files):
    items = list(lessons(files))
    topics, reasons, bank = collect(items)
    standards = curriculum_entries()
    evidence = standard_rows(bank, {k: [t['subject']] for k, t in topics.items()})
    tasks = [['练习号', '选练年级', '学科', '学段', '册次', '任务', '题型', '题干',
              'A', 'B', 'C', 'D', '单位', '图注', '配图', '我的答案']]
    answers = [['练习号', *KEY]]
    guide = [['组号', '选练年级', '学科', '学段', '教材版本', '册次', '印刷页', '教材定位',
              '选练栏目', '知识点编号', '知识点', '主年级', '基础题', '迁移题', '课标条目',
              '课标起始印刷页', '课标原文', '课堂追问或使用说明', '同科编号', '同科知识点', '同科关联理由',
              '跨科编号', '跨科知识点', '跨科关联理由', '课标选练提示',
              '同科主年级', '跨科学科', '跨科主年级', '教材依据']]
    cards, volumes, codes = [], {}, {}
    for code, p in items:
        topic, grade = topics[p['topic']], p['grade']
        subject = topic['subject']
        pair = p['diagnostic_questions']
        codes[tuple(pair)] = code
        name = p['edition']
        edition, = [e for e in topic['editions'] if e.get('diagnostic_questions') == pair
                    and e.get('reference') == p['reference'] and e.get('grade', topic['grade']) == grade
                    and e['name'] == name and e.get('chapter') == p['chapter']]
        volume = edition['volume']
        band = edition.get('band', '小学' if grade <= 6 else '初中')
        book = f'{subject} · {band} · {volume}'
        volumes[book] = (grade, subject, band, volume)
        parts = []
        for i, qid in enumerate(pair):
            q = bank[qid]
            check(not q.get('preview') and q['topic'] == topic['id']
                  and bool(q.get('transfer')) == bool(i), qid)
            number = f'{code}-{i + 1}'
            diagram = figure_svg(q['figure']) if q.get('figure') else None
            path = f'配图/{number}.svg' if diagram else ''
            if diagram:
                files['student/' + path] = diagram
            task, answer = question_rows(q, topic['grade'], topic['title'], path, '')
            tasks.append([number, grade, subject, band, volume, task[4], task[3], *task[6:14], ''])
            answers.append([number, *answer])
            parts.append(exercise(number, task, diagram))
        cards.append(f'<article id="{code}" data-book="{escape(book)}"><h2><b>{code}</b>'
                     f'{escape(book)}<small>姓名　____________</small></h2>'
                     + ''.join(parts) + '<footer>说说你怎样检查答案，或写下还想问的问题。</footer></article>')
        peers = []
        for mode in ('same', 'cross'):
            peer = p[mode]
            check((topics[peer]['subject'] == subject) == (mode == 'same'), peer)
            check(1 <= topics[peer]['grade'] <= grade, peer)
            peers.extend([peer, topics[peer]['title'], reasons[frozenset((topic['id'], peer))]])
        section = p['section']
        _, printed, url = standards[subject, section]
        check(section in {s for _, s in shared_rows(evidence, *pair)}, code)
        advice = '按本册任务选练。'
        if subject == '英语':
            use, note = english_use(grade, section)
            advice = use + '。' + note
        if grade != topic['grade']:
            timing = '复习' if grade > topic['grade'] else '提前接触'
            advice += f'主年级为{topic["grade"]}年级，本册{timing}，只练教材涉及的部分。'
        guide.append([code, grade, subject, band, name, volume, p['printed'], edition['reference'],
                      edition['chapter'], topic['id'], topic['title'], topic['grade'], *pair, section,
                      printed, url, p['follow_up'], *peers, advice, topics[p['same']]['grade'],
                      topics[p['cross']]['subject'], topics[p['cross']]['grade'], p['evidence']])
    for name, data in zip(SHEETS[:3], (tasks, answers, guide), strict=True):
        files[name] = as_csv(data)
    crosswalks(files, codes)
    options = ''.join(f'<option>{escape(b)}</option>' for b in sorted(volumes, key=volumes.get))
    layout = (HERE / 'worksheet.html.in').read_text(encoding='utf-8')
    files[PRINT] = layout.replace('<!--volumes-->', options).replace('<!--cards-->', '\n'.join(cards)).encode()


def main():
    files = {n: (HERE / n).read_bytes() for n in INFO}
    worksheets(files)
    state = json.loads((HERE / 'state.json').read_bytes())
    state['archives'] = {p.name: sha256(p.read_bytes()).hexdigest() for p in sorted(HERE.glob('*.zip'))
                         if p != PACK}
    state['sha256'] = {n: sha256(v).hexdigest() for n, v in sorted(files.items())}
    files['state.json'] = (json.dumps(state, ensure_ascii=False, indent=2) + '\n').encode()
    pending = PACK.with_suffix('.tmp')
    with ZipFile(pending, 'w') as z:
        for name, data in sorted(files.items()):
            z.writestr(entry(name), data)
    verify(pending, GRADES, HERE.parent / 'R721/Knowhow-R721-grades-1-9.zip')
    (HERE / 'state.json').write_bytes(files['state.json'])
    pending.replace(PACK)


if __name__ == '__main__':
    main()
