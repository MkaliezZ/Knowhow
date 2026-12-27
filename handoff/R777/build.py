"""Assemble R777 from the live curriculum, seven geography electives and the source ledger."""
import argparse
from collections import defaultdict
import csv
from html import escape
import io
import json
from functools import cache
from pathlib import Path
from runpy import run_path
from string import Template
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

HERE = Path(__file__).resolve().parent
CONTENT = HERE.parents[1] / 'content'
PACK = HERE / 'Knowhow-R777-handoff.zip'
TABLES = ('review.csv', 'practice.csv')


def read(path):
    return json.loads(path.read_bytes())


def sheet(rows):
    buf = io.StringIO(newline='')
    writer = csv.writer(buf, lineterminator='\n')
    for row in rows:
        if len(row) != len(rows[0]):
            raise ValueError('Unexpected column count')
        writer.writerow(["'" + x if isinstance(x, str) and x.lstrip().startswith(('=', '+', '-', '@')) else x
                         for x in row])
    return buf.getvalue().encode('utf-8-sig')


def link(url, text):
    return f'<a href="{escape(url)}" target="_blank" rel="noopener noreferrer">{escape(text)}</a>'


@cache
def revised_scans():
    path = HERE.parent / 'R779/scans.json'
    return {s['reference']: s for s in read(path)} if path.exists() else {}


def archived_entry(entry, scan):
    """Reverse only the reader and verified footer added after R777."""
    old = dict(entry)
    link = scan['reference']
    if old['reference'] != link:
        raise ValueError(f'Wrong scan {link}')
    current = revised_scans().get(link, scan)
    if old.get('reader') != current['reader']:
        raise ValueError(f'Wrong reader for {link}')
    if not scan['reader']:
        old.pop('reader', None)
    if current['printed'] is not None:
        tag = f"印刷第{current['printed']}页（入口书影页脚） · "
        if not old['location'].startswith(tag):
            raise ValueError(f'Wrong folio for {link}')
        old['location'] = old['location'][len(tag):]
    return old


def records(scans=None, *, expected=(202, 328, 196, 389)):
    before_r789 = run_path(str(HERE.parents[1] / 'tests/r761_placements.py'))['before_r789']
    archived = scans is None
    if archived:
        scans = read(HERE / 'scans.json')
    topics = {}
    for stem in ('geography', 'science'):
        data = read(CONTENT / f'subjects/{stem}.json')
        topics.update({t['id']: t for t in data['topics']})
        if stem == 'geography':
            bank = {q['id']: q for q in data['questions']}
    clauses = defaultdict(list)
    for code, entries in read(CONTENT / 'standards/geography.json').items():
        for c in entries:
            for qid in c['questions']:
                clauses[qid].append((code, c))
    rows, groups = [], []
    for scan in scans:
        for p in scan['placements']:
            t = topics[p['topic']]
            e = before_r789(t)[p['index']]
            if archived:
                e = archived_entry(e, scan)
            if (e['reference'], e.get('reader')) != (scan['reference'], scan['reader']):
                raise ValueError(f"Reader mismatch for {t['id']}")
            pair = e.get('diagnostic_questions', [])
            code = ''
            if pair:
                code = f"G{scan['book']}-{scan['image']:02}-{1 + sum(g['scan'] is scan for g in groups)}"
                qs = [bank[k] for k in pair]
                if ([q.get('transfer', False) for q in qs] != [False, True]
                        or any(q['topic'] != t['id'] or q['type'] != 'choice' for q in qs)):
                    raise ValueError(f'Unexpected practice pair in {code}')
                groups.append(dict(code=code, scan=scan, entry=e, topic=t, qs=qs))
            rows.append([scan['book'], scan['image'], t['subject'], t['title'], e['volume'], e['unit'],
                         e['location'], code, scan['reference'], scan['reader'], scan['verified_in'],
                         scan['printed'] or '纸本页另核', t['id']])
    if (len(scans), len(rows), len(groups), len({q['id'] for g in groups for q in g['qs']})) != expected:
        raise ValueError('The seven-volume index changed')
    return rows, groups, clauses


def figure(data):
    if not data:
        return ''
    parts = []
    for mark in data['marks']:
        kind = mark['type']
        if kind == 'label':
            x, y = mark['at']
            parts.append(f'<text x="{x}" y="{y}">{escape(mark["text"])}</text>')
        elif kind == 'dot':
            x, y = mark['at']
            parts.append(f'<circle cx="{x}" cy="{y}" r="4"/>')
        elif kind == 'rectangle':
            (x, y), (a, b) = mark['from'], mark['to']
            parts.append(f'<rect x="{x}" y="{y}" width="{a-x}" height="{b-y}"/>')
        elif kind == 'line':
            (x, y), (a, b) = mark['from'], mark['to']
            parts.append(f'<line x1="{x}" y1="{y}" x2="{a}" y2="{b}"/>')
        else:
            raise ValueError(kind)
    return (f'<figure><svg aria-hidden="true" viewBox="0 0 {data["width"]} {data["height"]}">'
            + ''.join(parts) + f'</svg><figcaption>{escape(data["caption"])}</figcaption></figure>')


def exercise(code, q, teacher, clauses):
    mode = '迁移' if q.get('transfer') else '基础'
    name = code + ('-t' if q.get('transfer') else '-b')
    choices = ''.join(f'<label><input type="radio" name="{name}" value="{k}"><span>{k}. {escape(opt)}</span></label>'
                      for k, opt in zip('ABCD', q['options']))
    key = solution = ''
    if teacher:
        answer = 'ABCD'[q['correct']]
        key = f' data-key="{answer}"'
        refs = ' · '.join(link(c['reference'], c['section']) for _, c in clauses[q['id']])
        solution = (f'<details><summary>答案与解析</summary><div><b>{answer}</b>　{escape(q["feedback"])}</div>'
                    f'<small>课标　{refs or "暂无逐题对照"}</small></details>')
    return (f'<fieldset{key}><legend><b>{mode}</b>　{escape(q["prompt"])}</legend>'
            + figure(q.get('figure')) + choices + solution + '</fieldset>')


def workbook(groups, clauses, teacher, *, release='R777', air=False,
             template=HERE / 'workbook.html.in', new_codes=None):
    cards = []
    options = {}
    for g in groups:
        s, t, e, code = g['scan'], g['topic'], g['entry'], g['code']
        n, number = s['book'], s['image']
        volume = e['volume'].removeprefix('普通高中课程标准实验教科书 地理 ')
        options[n] = escape(volume)
        source = ''
        if teacher:
            source = link(s['reference'], '原书影')
            if s['reader']:
                source += '　' + link(s['reader'], '本图阅读页')
        folio = f"　印刷第{s['printed']}页" if s['printed'] else ''
        flags = ''
        if new_codes is not None:
            flags = f' data-printed="{s["printed"] or ""}" data-new="{int(code in new_codes)}"'
        cards.append(f'<article id="{code}" data-book="{n}" data-image="{number}"{flags} hidden>'
                     f'<div class="meta">{code}　{escape(volume)}　书影 {number}{folio}　{source}</div>'
                     f'<h2>{escape(t["title"])}</h2><p class="unit">{escape(e["unit"])}</p>'
                     + ''.join(exercise(code, q, teacher, clauses) for q in g['qs']) + '</article>')
    extra = '<a href="sources.html">查原件</a>' if teacher else ''
    if teacher and new_codes is not None:
        extra += '<a href="evidence.html">核对版本</a>'
    if air:
        extra = '<div><a href="air.html">风向与受益范围</a>　' + extra + '</div>'
    fields = dict(release=release, cards='\n'.join(cards), role='教师' if teacher else '学生',
                  books=''.join(f'<option value="{n}">{name}</option>' for n, name in options.items()),
                  check='<button id="check">核对本组</button>' if teacher else '',
                  extras=extra)
    return Template(template.read_text(encoding='utf-8')).substitute(fields).encode()


def tables(rows, groups, clauses):
    practice = [['题组', '类别', '题号', '知识点', '课标编号', '逐题条款', '课标印刷页', '课标原件']]
    answers = [['题组', '类别', '题号', '答案', '解析']]
    for g in groups:
        for q, kind in zip(g['qs'], ['基础', '迁移']):
            head = [g['code'], kind, q['id']]
            answers.append(head + ['ABCD'[q['correct']], q['feedback']])
            matches = clauses[q['id']]
            if not matches:
                practice.append(head + [g['topic']['title'], '', '暂无逐题对照', '', ''])
            for standard, c in matches:
                practice.append(head + [g['topic']['title'], standard, c['section'],
                                        '、'.join(map(str, c['printed_pages'])), c['reference']])
    headings = ['选修册', '书影编号', '学科', '知识点', '册名', '章节', '定位说明', '题组', '原书影',
                '对应阅读页', '阅读页核验批次', '纸本页', '知识点编号']
    return {'review.csv': sheet([headings, *rows]), 'practice.csv': sheet(practice),
            'teacher/answers.csv': sheet(answers)}


def sources(rows, *, release='R777', other_links=None, guide=None):
    if guide is None:
        guide = '七册有 202 张入口书影。多图说明以链接指向的书影为准，其余图号没有逐一核验。相同书影可能用于多个知识点，或分别作为教材说明和练习依据。书影号取自文件名，纸本页码须另查。选练离线可用，访问原件需联网。'
    body = []
    for n, image, subject, title, volume, unit, where, code, scan, reader, proof, _, _ in rows:
        paths = link(scan, '原书影')
        if reader:
            paths += '　' + link(reader, '本图阅读页')
        if other_links:
            paths += other_links(n, image, where)
        if code:
            paths += f'　<a href="index.html#{code}">选练 {code}</a>'
        body.append(f'<li><strong>选修{n}　书影 {image}　{escape(subject)}</strong><h2>{escape(title)}</h2>'
                    f'<p>{escape(unit)}　{escape(where)}</p>{paths}</li>')
    v162, = [r for r in read(HERE / 'remaining.json') if r['id'] == 'V162']
    also = ['<li>V162　' + link(v162['reference'], '科学课标 5.6⑧ · 印刷第 49 页') + '</li>']
    for c in read(HERE / 'classics.json'):
        also.append('<li>' + c['id'] + '　' + link(c['url'], c['locator']) + '</li>')
    return Template((HERE / 'sources.html.in').read_text(encoding='utf-8')).substitute(
        release=release, guide=guide, items='\n'.join(body), also='\n'.join(also)).encode()


def documents():
    rows, groups, clauses = records()
    files = tables(rows, groups, clauses)
    files['sources.html'] = sources(rows)
    files['index.html'] = workbook(groups, clauses, True)
    files['student/index.html'] = workbook(groups, clauses, False)
    files['remaining.csv'] = (HERE / 'remaining.csv').read_bytes()
    for name in ('scans.json', 'classics.json', 'alignments.json'):
        files['teacher/' + name] = (HERE / name).read_bytes()
    return files



def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    files = documents()
    if parser.parse_args().write:
        for name in TABLES:
            (HERE / name).write_bytes(files[name])
        with ZipFile(PACK, 'w') as archive:
            for name in sorted(files):
                entry = ZipInfo(name)
                entry.create_system = 3
                entry.external_attr = 0o100644 << 16
                archive.writestr(entry, files[name], compress_type=ZIP_DEFLATED)
    with ZipFile(PACK) as archive:
        if archive.namelist() != sorted(files) or any(archive.read(k) != v for k, v in files.items()):
            raise ValueError('Workbook differs from the current questions or sources')
    if any((HERE / name).read_bytes() != files[name] for name in TABLES):
        raise ValueError('Published CSV files differ from the workbook')
    print('R777 OK · 7 electives, 202 scans, 196 pairs, 389 distinct questions')


if __name__ == '__main__':
    main()
