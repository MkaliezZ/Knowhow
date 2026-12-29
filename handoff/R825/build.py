"""Publish the 37 R825 review decisions with the updated, cumulative R824 tables."""
import argparse
from collections import Counter
from pathlib import Path
from runpy import run_path
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
base = run_path(str(HERE.parent / 'R824/build.py'))
prior, read, check, sheet = (base[k] for k in ('prior', 'read', 'check', 'sheet'))
PACKAGE = HERE / 'Knowhow-R825.zip'
KINDS = {'BT': '两题', 'B': '仅基础题', 'T': '仅迁移题', 'K': '仅任务目标',
         'XBT': '跨科旁证，暂缓', 'P': '依据不足，暂缓'}


def tables(tasks, patch):
    review = read(HERE / 'review.json')
    check(review == patch['review'] and len(review) == 37, 'Review inventory')
    head = ['学科', '主年级', '原任务编号', '原任务']
    audit = [[*head, '决定', '登记基础题号', '登记迁移题号', '直接登记编号', '查阅的课标',
              '查阅条目', '印刷页', 'PDF页', '条目概述', '核对结果与限制', '原件链接', '教材定位']]
    books = [[*head, '教材与位置', '核对说明', '原页链接', 'SHA-256']]
    counts = Counter()
    for tid in sorted(review, key=lambda k: (prior['RANK'][tasks[k][1]], int(tasks[k][3]), k)):
        _, subject, _, grade, title, _, _, a, b, _, ref = tasks[tid]
        record = review[tid]
        mode, book = record['scope'], record.get('book')
        _, index, *_ = patch['evidence'][tid]
        counts[subject, mode] += 1
        check(subject in base['BASE']['SUBJECTS'] and a and b, tid)
        fields = [subject, grade, tid, title]
        if book:
            name, link, digest, note = book
            books.append([*fields, name, note, link, digest])
        if index is not None:
            check(mode in ('BT', 'B', 'T', 'K') and 'comparison' not in record, tid)
            code, section, goal = patch['clauses'][index]
            why, printed, pages, key = patch['notes'][tid]
            refs = [code] + ([record['transfer'][0]] if 'transfer' in record else [])
            check(refs == ref.split() and index >= 1536 and tid not in patch['pending'], tid)
        else:
            check(mode in ('P', 'XBT') and not ref and tid not in patch['notes'], tid)
            key, section, printed, pages, goal = record['comparison']
            why = patch['pending'][tid]['reason']
        source = patch['originals'][key]
        url = source['url'] + '#page=' + pages.split('–')[0]
        audit.append([*fields, KINDS[mode], a if mode in ('B', 'BT') else '',
                      b if mode in ('T', 'BT') else '', ref, source['label'], section, printed, pages,
                      goal, why, url, book[0] if book else ''])
    subjects = [['学科', '复核', '补登', *KINDS.values(), '暂缓合计']]
    for subject in base['BASE']['SUBJECTS']:
        values = [counts[subject, code] for code in KINDS]
        if sum(values):
            subjects.append([subject, sum(values), sum(values[:4]), *values, sum(values[4:])])
    subjects.append(['合计', *map(sum, zip(*(r[1:] for r in subjects[1:])))])
    print('R825 totals', *subjects[-1][1:], 'textbook references', len(books) - 1)
    return {'recheck.csv': ('逐项复核', audit), 'books.csv': ('教材原页', books),
            'subjects.csv': ('本轮分科', subjects)}


def build(write):
    patch = read(base['BASE']['DEST'])
    with ZipFile(base['PACKAGE']) as archive:
        files = {name: archive.read(name) for name in archive.namelist()}
        rows = base['BASE']['rows'](archive, '条目')
        next(rows)
        tasks = {r[0]: r for r in rows}
    marker = 'R824 · 离线版'.encode()
    page = files['index.html']
    check(page.count(marker) == 1 and prior['encode'](patch).encode() in page, 'Rebuild R824 first')
    files['index.html'] = page.replace(marker, 'R825 · 离线版'.encode())
    for path, (name, rows) in tables(tasks, patch).items():
        raw = sheet(rows)
        if write:
            (HERE / path).write_bytes(raw)
        check((HERE / path).read_bytes() == raw, path)
        files['核验/' + name + '.csv'] = raw
    if write:
        PACKAGE.write_bytes(prior['package'](files))
    with ZipFile(PACKAGE) as archive:
        check(archive.namelist() == list(files), PACKAGE)
        for name, raw in files.items():
            check(archive.read(name) == raw, name)
    print('Checked', PACKAGE.name, len(files), 'files')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    build(parser.parse_args().write)
