"""Rebuild the study space from the R831 archive and the reviewed science tasks."""
import argparse
import csv
import json
import re
import sys
from collections import Counter
from hashlib import sha256
from itertools import zip_longest
from pathlib import Path
from runpy import run_path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

HERE = Path(__file__).resolve().parent
PREVIOUS = HERE.parent / 'R831'
BASE = PREVIOUS / 'Knowhow-R831.zip'
OUT = HERE / 'Knowhow-R832.zip'
UI = HERE.parents[1] / 'ui'
sys.path.insert(0, str(PREVIOUS))
from library import (
    SUBJECTS,
    book_label,
    catalog,
    check,
    dump,
    encode,
    read,
    read_table,
    sheet,
)

previous = run_path(str(PREVIOUS / 'build.py'))
REF = previous['REF']


def book_proofs():
    with (HERE / 'books.csv').open(encoding='utf-8-sig', newline='') as stream:
        rows = list(csv.DictReader(stream, strict=True))
    proofs = {r['原任务编号']: r for r in rows}
    check(len(proofs) == len(rows), 'Repeated textbook entry')
    for r in rows:
        url, image = r['教材登记页'], r['核对原件']
        if url != image:
            # A single-page image can stand in for the same asset and file page.
            asset, page = url.rsplit('/', 1)[1].split('#page=')
            check('/'+asset+'.t/' in image and image.endswith('/image/'+page+'.jpg'), r)
        check(re.fullmatch('[0-9a-f]{64}', r['SHA-256']), url)
    return proofs


def select_lesson(t, e, clause, entry, bank, ref):
    # A unit beginning with a power of ten needs a separator after the coefficient.
    display = entry.get('display', [None, None])
    normal = []
    for value, qid in zip(display, entry['pair'], strict=True):
        if value and ' × ' in value:
            coefficient, unit = value.split(' × ')
            check(unit == bank[qid]['unit'], qid)
            value = coefficient + unit
        normal.append(value)
    lesson = previous['lesson'](t, e, clause, dict(entry, display=normal), bank, ref)
    for q, value in zip(lesson['pair'], display):
        if value:
            q['answer'] = value
    return lesson


def assemble(files):
    topics, bank, standards = catalog()
    proofs = book_proofs()
    folds = json.loads((HERE / 'groups.json').read_bytes())
    core, extra = read('concepts'), read('practice/concept-supplement')
    old = json.loads((PREVIOUS / 'cards.json').read_bytes())
    cards = {c['subject']+'/'+c['title']: c for part in (core, extra, old) for c in part['cards']}
    shown = {e[0] for c in cards.values() for e in c['examples']} | set(core['linked']) | set(extra['linked'])
    tasks, totals, links = (read_table(files, name) for name in ('条目', '分科', '推荐关联'))
    rows = {r['原编号']: r for r in tasks}
    former = {k: rows[k].copy() for k in topics}
    degrees = Counter(r[k] for r in links for k in ('起点', '终点'))
    changed, decisions, by_subject = set(), {}, []
    result = {'cards': [], 'links': [], 'lessons': {}}
    report = [['学科', '主年级', '知识点', '处理', '题组', '题组规律', '原任务编号', '原任务',
               '基础题', '迁移题', REF, '课标条目', '课标原页', '教材', '教材位置', '教材原页',
               '选练说明', '原归类', '相关知识点', '关联理由']]

    def assign(tid, key, verdict, why):
        check(tid not in shown and tid not in decisions, tid)
        row, card = rows[tid], cards[key]
        check(row['学科'] == card['subject'] == topics[tid]['subject'] and why.strip(), tid)
        decisions[tid] = verdict, why
        changed.add(key)
        if row['知识点']:
            changed.add(row['知识点'])
        row.update({'处理': '知识点下的任务', '知识点': key})

    for name, subject in SUBJECTS.items():
        entries = read('standards/r832-'+name)
        grouping = folds[name]
        prefix = subject + '/'
        check(grouping.keys() <= {e['title'] for e in entries}, name)
        new = []
        for entry in entries:
            title = entry['title']
            if title in grouping:
                continue
            key = prefix + title
            check(key not in cards and all(c['rule'] != entry['rule'] for c in cards.values()), key)
            cards[key] = {'subject': subject, 'title': title, 'rule': entry['rule'], 'examples': []}
            new.append(key)
        by_subject.append(new)
        for entry in entries:
            title, tid = entry['title'], entry['topic']
            t, row = topics[tid], rows[tid]
            grade = t['grade']
            key = prefix + grouping.get(title, title)
            verdict = '并入题组' if title in grouping else '新增独立卡'
            assign(tid, key, verdict, entry['rule'])
            ref = f"{name}/{entry['source']}/{entry['index']}"
            c, e = standards[ref], t['editions'][entry['edition']]
            proof = proofs[tid]
            check([proof[k] for k in ('学科', '题组', '教材登记页')] == [subject, title, e['reference']], tid)
            lesson = select_lesson(t, e, c, entry, bank, ref)
            if title in grouping:
                lesson.update(focus=title, subrule=entry['rule'])
            result['lessons'][tid] = lesson
            row.update({'基础题': entry['pair'][0], '迁移题': entry['pair'][1], REF: ref, '课标匹配': '同条直引两题'})
            cards[key]['examples'].append([tid, grade, t['band'], t['title'], None, None, t['goal']])
        for entry in entries:
            tid, title = entry['topic'], entry['title']
            t, row = topics[tid], rows[tid]
            key = row['知识点']
            ref = row[REF]
            c, e = standards[ref], t['editions'][entry['edition']]
            related = entry.get('related', '')
            dest = prefix + related
            why = ''
            # Do not transfer a narrow relationship to a broader card after grouping.
            if related and title not in grouping and related not in grouping and degrees[dest] < 4 and degrees[key] < 4:
                why = entry['why']
                check(why and dest != key, key)
                near = min(cards[dest]['examples'], key=lambda ex: (ex[2] != t['band'], abs(ex[1]-t['grade'])))
                start, end, a, b = dest, key, near[0], tid
                if near[1] > t['grade']:
                    start, end, a, b = end, start, b, a
                degrees.update([dest, key])
                result['links'].append([start, end, why, a, b, 0])
                links.append(dict(zip(links[0], [start, end, why, a, b, '方法', 'R832'], strict=True)))
            report.append([subject, t['grade'], cards[key]['title'], decisions[tid][0], title, entry['rule'],
                           tid, t['title'], *entry['pair'], ref, c['section'], c['urls'][0], book_label(t, e),
                           e['location'], e['reference'], entry['guidance'], former[tid]['知识点'], related if why else '', why])
        for title, merged in read('standards/r832-'+name+'-merge').items():
            for tid, why in merged.items():
                check(not former[tid]['知识点'], tid)
                assign(tid, prefix + grouping.get(title, title), '同类归并', why)

    result['updates'] = [k for group in zip_longest(*by_subject) for k in group if k]
    check(proofs.keys() == result['lessons'].keys(), 'Textbook coverage')
    counts = Counter(t['知识点'] for t in tasks)
    for k in sorted(changed):
        check(counts[k] >= len(cards[k]['examples']) > 0, k)
        result['cards'].append(dict(cards[k], count=counts[k]))
    for r in totals:
        if r['学科'] in SUBJECTS.values():
            mapped = sum(t['学科'] == r['学科'] and bool(t['知识点']) for t in tasks)
            r.update({'归入知识点': mapped, '仅留资料': int(r['核验条目'])-mapped,
                      '精简知识点': sum(c['subject'] == r['学科'] for c in cards.values())})
    review = [['学科', '主年级', '原编号', '原任务', '原处理', '原归类', '本次处理', '当前知识点', '归入依据']]
    for tid, before in former.items():
        if before['知识点'] and tid not in decisions:
            continue
        verdict, why = decisions.get(tid, (before['处理'], ''))
        review.append([*(before[k] for k in ('学科', '主年级', '原编号', '原任务', '处理', '知识点')),
                       verdict, rows[tid]['知识点'], why])
    edges = read_table(files, '关联')
    for edge in edges:
        a, b = edge['起点'], edge['终点']
        if a not in decisions and b not in decisions:
            continue
        if {rows[a]['学科'], rows[b]['学科']} & {'英语', '数学'}:
            continue
        source, dest = rows[a]['知识点'], rows[b]['知识点']
        edge.update({'起点知识': source, '终点知识': dest, '目标基础题': rows[b]['基础题'],
                     '目标迁移题': rows[b]['迁移题']})
        if edge['处理'] in ('资料层', '概念内部', '仅原任务关系'):
            edge['处理'] = ('概念内部' if source == dest else '仅原任务关系') if source and dest else '资料层'
    for label, data in [('条目', tasks), ('分科', totals), ('关联', edges), ('推荐关联', links)]:
        files['核验/'+label+'.csv'] = dump(data)
    return result, sheet(report), sheet(review), dump([r for r in totals if r['学科'] in SUBJECTS.values()])


def reader(page, payload):
    head, sep, body = page.partition(b'<script>')
    before, call, args = body.partition(b'\nmountScienceConcepts(')
    check(sep and call and before.endswith((UI / 'sciences.js').read_bytes()), 'Unexpected R831 reader')
    template = (UI / 'index.html').read_bytes().split(b'  <link')[0]
    check(template.startswith(head.split(b'  <title>')[0]), 'Unexpected header')
    css = b'\n'.join((UI / f).read_bytes() for f in ('style.css', 'study.css'))
    # R832 predates the six-subject data loader. Keep its standalone reader reproducible.
    js = b'\n'.join(path.read_bytes() for path in (UI / 'study-art.js', UI / 'lens.js',
                      HERE / 'study.js', UI / 'review.js', UI / 'recheck.js'))
    return (template + b'<style>' + css + b'</style></head><body><header class="masthead">Knowhow</header>'
            + head[head.index(b'<main>'):] + b'<script>' + js + b'\nstartStudy(' + payload + b', ' + args)


def build(write=False):
    def save(name, raw):
        path = HERE / name
        if write:
            path.write_bytes(raw)
        check(path.read_bytes() == raw, name)
        return raw

    check(sha256(BASE.read_bytes()).hexdigest() ==
          '400749ff61aafe14497801df63e1c7964a80695aa3b077c47ef1c875343675a8', BASE)
    with ZipFile(BASE) as archive:
        files = {n: archive.read(n) for n in archive.namelist()}
    data, cards, review, subjects = assemble(files)
    payload = save('cards.json', (encode(data)+'\n').encode())
    files['index.html'] = reader(files['index.html'], payload)
    for name, title, raw in [('cards', '知识点与题组', cards), ('review', '任务归类', review),
                             ('subjects', '分科', subjects), ('books', '教材核验', (HERE / 'books.csv').read_bytes())]:
        files['核验/R832'+title+'.csv'] = save(name+'.csv', raw)
    if write:
        with ZipFile(OUT, 'w') as archive:
            for name, raw in files.items():
                info = ZipInfo(name)
                info.create_system = 3
                info.external_attr = 0o100644 << 16
                archive.writestr(info, raw, compress_type=ZIP_DEFLATED, compresslevel=8)
    with ZipFile(OUT) as archive:
        check(archive.namelist() == list(files), 'ZIP contents')
        for name, raw in files.items():
            check(archive.read(name) == raw, name)
    digest = sha256(OUT.read_bytes()).hexdigest()
    save('SHA256SUMS.txt', f'{digest}  {OUT.name}\n'.encode())
    print(OUT.name, len(data['updates']), 'new cards', len(data['lessons']), 'pairs', len(data['links']), 'links', digest)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    build(parser.parse_args().write)
