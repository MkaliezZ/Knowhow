"""Rebuild R720 from a checkout of this revision using only the Python standard library."""
import csv
from hashlib import sha256
from html import escape
import io
import json
from pathlib import Path
import sys
from zipfile import ZipFile

from verify import INFO, SHEETS, PRINT, check, lessons, verify

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path.insert(0, str(ROOT / 'tests'))
from export_core_practice import KEY, question_rows, safe
from export_grade_practice import curriculum_entries, entry, shared_rows, standard_rows
from grade_stage import english_use
from grade_nine_routes import CONTENT, read

GRADES = HERE / 'Knowhow-R720-grades-1-9.zip'
PACK = HERE / 'Knowhow-R720-handoff.zip'


def as_csv(records):
    stream = io.StringIO(newline='')
    csv.writer(stream).writerows([[safe(v) for v in row] for row in records])
    return stream.getvalue().encode('utf-8-sig')


def collect(items):
    peers = ('same', 'cross', 'five_four_same', 'five_four_cross')
    wanted = {p[k] for _, p in items for k in ('topic', *peers) if k in p}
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


def exercise(number, task, sound):
    options = ''.join(f'<li>{escape(v)}</li>' for v in task[7:11] if v)
    if options:
        options = '<ol>' + options + '</ol>'
    audio = ''
    if sound:
        audio = (f'<div class="recording">听力 · {number}.wav　<a href="{sound}">打开录音</a>'
                 f'<audio controls preload="none" aria-label="{number} 听力" src="{sound}"></audio></div>')
    return (f'<section id="{number}"><h3>{number}　{task[4]} · {task[3]}</h3>'
            f'<p>{escape(task[6])}</p>{audio}{options}'
            f'<p class="answer">我的答案　________________　{escape(task[11])}</p></section>')


def crosswalks(files, codes):
    placements = [['组号', '选练年级', '学段', '教材版本', '册次', '选练栏目', '教材位置',
                   '来源', '知识点编号', '主年级', '处理', '基础题', '迁移题', '使用说明']]
    for row in json.loads(files['placements.json']):
        e, pair = row['current'], row['diagnostic_questions']
        code = codes.get(tuple(pair), '') if row['action'] != '已有入口' else ''
        placements.append([code, row['grade'], row['band'], e['name'], e['volume'], row['selector'],
                           e['location'], e['reference'], row['topic'], row['topic_grade'], row['action'],
                           *pair, row['note']])
    bridge = [['选练年级', '版本', '册次', '原栏目或单元', '入口类型', '原知识点编号', '主年级',
               '原入口', '原页印刷页', '教材原页', '本年级知识点', '课标条目', '本年级基础题',
               '本年级迁移题', '本批组号或前版']]
    for row in json.loads(files['bridge.json']):
        pair = row['recommended_pair']
        code = codes.get(tuple(pair), 'R719')
        check((code == 'R719') == (row['grade'] in (6, 8)), row['topic'])
        bridge.append([row['grade'], row['edition'], row['volume'], row['chapter'] or row['unit'],
                       row['kind'], row['topic'], row['topic_grade'], row['reference'], row['printed'],
                       row['page_reference'], row['recommendation'], row['section'], *pair, code])
    files[SHEETS[3]] = as_csv(placements)
    files[SHEETS[4]] = as_csv(bridge)


def worksheets(files):
    items = list(lessons(files))
    topics, reasons, bank = collect(items)
    standards = curriculum_entries()
    evidence = standard_rows(bank, {k: [t['subject']] for k, t in topics.items()})
    tasks = [['练习号', '选练年级', '学科', '学段', '册次', '任务', '题型', '题干',
              'A', 'B', 'C', 'D', '单位', '录音', '我的答案']]
    answers = [['练习号', *KEY]]
    guide = [['组号', '选练年级', '学科', '学段', '教材版本', '册次', '印刷页', '教材定位',
              '选练栏目', '知识点编号', '知识点', '主年级', '基础题', '迁移题', '课标条目',
              '课标起始印刷页', '课标原文', '课堂追问或使用说明', '同科编号', '同科知识点', '同科关联理由',
              '跨科编号', '跨科知识点', '跨科关联理由', '五四同科选练', '五四跨科选练', '课标选练提示',
              '同科主年级', '跨科学科', '跨科主年级', '关联用途']]
    cards, volumes, codes = [], {}, {}
    for code, p in items:
        topic, grade = topics[p['topic']], p['grade']
        subject = topic['subject']
        pair = p['diagnostic_questions']
        codes[tuple(pair)] = code
        placement = p.get('current', p)
        name = placement.get('name') or p['edition']
        edition, = [e for e in topic['editions'] if e.get('diagnostic_questions') == pair
                    and e.get('reference') == placement['reference'] and e.get('grade', topic['grade']) == grade
                    and e['name'] == name and e.get('chapter') == placement['chapter']]
        volume = edition['volume']
        band = edition.get('band', '小学' if grade <= 6 else '初中')
        book = f'{subject} · {band} · {volume}'
        volumes[book] = (grade, subject, band, volume)
        parts = []
        for i, qid in enumerate(pair):
            q = bank[qid]
            check(not q.get('preview') and not q.get('figure') and q['topic'] == topic['id']
                  and bool(q.get('transfer')) == bool(i), qid)
            number = f'{code}-{i + 1}'
            audio = f'录音/{number}.wav' if q.get('audio') else ''
            if audio:
                files['student/' + audio] = (CONTENT / 'audio' / q['audio']).read_bytes()
            task, answer = question_rows(q, topic['grade'], topic['title'], '', audio)
            tasks.append([number, grade, subject, band, volume, task[4], task[3], *task[6:12], audio, ''])
            answers.append([number, *answer])
            parts.append(exercise(number, task, audio))
        cards.append(f'<article id="{code}" data-book="{escape(book)}"><h2><b>{code}</b>'
                     f'{escape(book)}<small>姓名　____________</small></h2>'
                     + ''.join(parts) + '<footer>说说你怎样检查答案，或写下还想问的问题。</footer></article>')
        peers = []
        later = bool(p.get('teacher_only_links'))
        for mode in ('same', 'cross'):
            peer = p[mode]
            level = topics[peer]['grade']
            check((topics[peer]['subject'] == subject) == (mode == 'same'), peer)
            if later:
                check(code.startswith('P') and grade == 3 and level in (4, 5), peer)
            else:
                check(1 <= level <= grade, peer)
            peers.extend([peer, topics[peer]['title'], reasons[frozenset((topic['id'], peer))]])
        labels = [s for _, s in shared_rows(evidence, *pair)]
        check(labels, code)
        section = p.get('section', labels[0])
        check(section in labels, code)
        _, printed, url = standards[subject, section]
        advice = '按本册任务选练。'
        if code.startswith('P'):
            advice = (f'分册提前选练。按{grade}年级本册活动选用，知识点主年级为{topic["grade"]}年级。'
                      '条目供教师查阅，不作为本年级统一达标要求。')
        elif subject == '英语':
            use, advice = english_use(grade, section)
            advice = use + '。' + advice
        guide.append([code, grade, subject, band, name, volume, p['printed'], edition['reference'],
                      edition['chapter'], topic['id'], topic['title'], topic['grade'], *pair, section,
                      printed, url, p.get('follow_up') or p['note'], *peers, p.get('five_four_same', ''),
                      p.get('five_four_cross', ''), advice,
                      topics[p['same']]['grade'], topics[p['cross']]['subject'], topics[p['cross']]['grade'],
                      '仅供教师备课，关联内容留待相应年级。' if later else '按已学内容选用。'])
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
    verify(pending, GRADES, HERE.parent / 'R719/Knowhow-R719-grades-1-9.zip')
    (HERE / 'state.json').write_bytes(files['state.json'])
    pending.replace(PACK)


if __name__ == '__main__':
    main()
