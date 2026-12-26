"""Produce R749 teacher CSV text from the R748 ledger and the local review records."""
import csv
import io
import json
from pathlib import Path
from zipfile import ZipFile


HERE = Path(__file__).resolve().parent
PREVIOUS = HERE.parent / 'R748' / 'Knowhow-R748-handoff.zip'


def read(name):
    return json.loads((HERE / (name + '.json')).read_bytes())


def index(rows):
    result = {row['id']: row for row in rows}
    if len(result) != len(rows):
        raise ValueError('Duplicate R749 group code')
    return result


def sheet(rows):
    output = io.StringIO(newline='')
    output.write('\ufeff')
    writer = csv.writer(output, lineterminator='\n')
    for row in rows:
        if len(row) != len(rows[0]):
            raise ValueError(f'Unexpected CSV width for {row[0]}')
        writer.writerow(row)
    return output.getvalue()


def previous_rows(archive, name):
    raw = archive.read(name).decode('utf-8-sig')
    return list(csv.reader(io.StringIO(raw, newline='')))


def originals(done, other, pending, priority):
    with ZipFile(PREVIOUS) as archive:
        header, *rows = previous_rows(archive, 'teacher/originals.csv')
        old_notes = {r[0]: r[13] for r in previous_rows(archive, 'review.csv')[1:]
                     if r[2] == '另册选练'}
    before = {row[0] for row in rows if not row[10]}
    if (len(rows) != 227 or len({row[0] for row in rows}) != 227
            or before != pending.keys() | done.keys() or done.keys() & pending.keys()
            or not other.keys() <= pending.keys() or not priority.keys() <= pending.keys()):
        raise ValueError('Only new original-source pairs may leave the pending list')
    header[12] = '另册版本'
    header.extend(['另册练习包版本', '另册依据与限制'])
    for row in rows:
        code = row[0]
        row.extend(['R748', old_notes[code]] if row[12] else ['', ''])
        if code in pending:
            entry = pending[code]
            identity = [entry[k] for k in ('subject', 'edition', 'volume', 'topic', 'reference')]
            if identity != row[1:5] + [row[8]]:
                raise ValueError(f'Original registration changed for {code}')
        if code in priority:
            # The sample comparison pages belong only to the priority worksheet.
            row[7] = priority[code]['reason']
        if code not in done and code not in other:
            continue
        p = done.get(code) or other[code]
        same = [p['name'], p['volume']] == row[2:4]
        if (same != (code in done) or [p['subject'], p['topic']] != [row[1], row[4]]
                or p['reference'] != p['sources'][0]['url'] or row[12]):
            raise ValueError(f'Incorrect source identity for {code}')
        if code in other:
            # Columns 9 and 10 still locate the original, even for the same topic.
            row[12:] = [p['name'], p['volume'], p['printed'], p['reference'], 'R749', p['location']]
        else:
            numbered = p['printed'] is not None
            row[5] = '已配同页题组' if numbered else '已配同版资料题组，原件无印刷页号'
            row[6] = p['printed']
            row[7] = ('高中思想政治专题阅读材料。' if code == 'V064' else '') + p['location']
            row[9:12] = [p['reference'], 'R749', None if numbered else p['leaf']]
    return sheet([header, *rows])


def priority_table(priority, sources, pending):
    rows = ['组号 学科 版本 册次 知识点编号 主年级 活动编号 基础题号 迁移题号 本次结论 已配题的印刷页 核对范围及限制 原登记 样本对照页（不计入配题） 证据编号 证据定位 核对入口 SHA-256 版本说明'.split()]
    for code, item in priority.items():
        entry = pending[code]
        if (item['printed'] is not None or any(item[k] != entry[k]
                for k in ('subject', 'edition', 'volume', 'topic'))):
            raise ValueError(f'Unexpected original page for {code}')
        keys = item['sources']
        evidence = [sources[k] for k in keys]
        sample = [str(s['printed']) for s in evidence if s['printed'] is not None]
        note = ('拓展网页按栏目定位，原站的年级索引和浏览器打印顺序均不能充当出版页码。'
                if code == 'V109' else
                '2024 年审定样本可核正文仅第 2–7 页。国家平台的六下为 2013 年审定本，不能移用页码。')
        rows.append([code, item['subject'], item['edition'], item['volume'], item['topic'],
                     item['topic_grade'], item.get('activity'), *item['questions'], entry['status'],
                     None, item['reason'], entry['reference'], '、'.join(sample), ' '.join(keys),
                     ' | '.join(k + ' ' + sources[k]['locator'] for k in keys),
                     ' '.join(s['url'] for s in evidence), ' '.join(s['sha256'] for s in evidence), note])
    return sheet(rows)


def route_table(groups, routes=None):
    rows = ['组号 建议复习年级 关联 方向 原题知识点 关联知识点编号 学科 关联知识点 主年级 教材年级 版本 册次 定位 印刷页 原页 课标条目 课标原件 基础题号 迁移题号 需配图题号 关联依据'.split()]
    paths = index(read('routes') if routes is None else routes)
    if paths.keys() != groups.keys():
        raise ValueError('Unexpected R749 review groups')
    for code, p in groups.items():
        path = paths[code]
        grade = max(p['grade'], p['topic_grade'])
        if (path['review_grade'] != grade or path['topic'] != p['topic']
                or path['questions'] != p['questions']):
            raise ValueError(f'Review group changed for {code}')
        for kind, label in (('same', '同科'), ('cross', '跨科')):
            r = path[kind]
            if r is None:
                continue
            edge = r['link']
            if ({edge['prerequisite'], edge['unlocks']} != {p['topic'], r['topic']}
                    or (p['subject'] == r['subject']) != (kind == 'same')
                    or r['subject'] in ('数学', '英语')
                    or max(r['topic_grade'], r['end_grade']) > grade):
                raise ValueError(f'Invalid direct review for {code}')
            direction = '先学' if edge['prerequisite'] == r['topic'] else '后续'
            rows.append([code, grade, label, direction, p['topic'], r['topic'], r['subject'],
                         r['title'], r['topic_grade'], r['grade'], r['name'], r['volume'], r['chapter'],
                         r['printed'], r['reference'], r['section'], r['standard_reference'],
                         *r['questions'], ' '.join(r['figures']), edge['reason']])
    return sheet(rows)


def tables() -> dict[str, str]:
    done, other, pending = (index(read(name)) for name in ('pages', 'alternates', 'remaining'))
    report = read('priority')
    priority = index(report['items'])
    return {
        'teacher/originals.csv': originals(done, other, pending, priority),
        'teacher/priority.csv': priority_table(priority, report['sources'], pending),
        'teacher/routes.csv': route_table(done | other),
    }
