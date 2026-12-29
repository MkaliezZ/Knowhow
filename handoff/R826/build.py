"""Build the R826 reader and per-question audit for the remaining 12 R825 entries."""
import argparse
from hashlib import sha256
from pathlib import Path
from runpy import run_path
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
previous = run_path(str(HERE.parent / 'R825/build.py'))
reader = previous['base']['BASE']
check, read, sheet = (previous[k] for k in ('check', 'read', 'sheet'))
PACKAGE = HERE / 'Knowhow-R826.zip'
# Entries deferred for insufficient evidence in 53ef2ee4, excluding missing originals.
SCOPE = 'a5a323b8190d4142a4237e093e53513b0c47ab67b051d56bb6e6fd9f45c773e3'


def reports(archive, patch):
    records = {t: r for t, r in patch['review'].items() if r.get('revision') == 826}
    check(sha256('\n'.join(sorted(records)).encode()).hexdigest() == SCOPE, 'Changed R826 cohort')
    header = ['学科', '主年级', '原任务编号', '原任务']
    review = [[*header, '结论', '登记基础题号', '登记迁移题号', '适用范围与限制', '教材定位', '教材原页']]
    questions = [[*header, '题型', '核对题号', '登记范围', '直接登记编号', '查阅的课标', '条目',
                  '印刷页', 'PDF页', '条目概述', '判断依据', '课标原页']]
    for tid, subject, _, grade, title, _, _, a, b, _, refs in reader['rows'](archive, '条目'):
        if tid not in records:
            continue
        record = records[tid]
        fields = [subject, grade, tid, title]
        book, url = record.get('book', ['', ''])[:2]
        mode = record['scope']
        index = patch['evidence'][tid][1]
        if index is None:
            check(not refs and mode in ('P', 'XBT') and
                  patch['pending'][tid]['category'] == '依据不足', tid)
            source, section, printed, pdf, goal = record['comparison']
            reason = patch['pending'][tid]['reason']
            primary = ['', section, goal, reason, printed, pdf, source]
        else:
            check(mode in ('B', 'T', 'BT', 'K'), tid)
            primary = [*patch['clauses'][index], *patch['notes'][tid]]
            reason = primary[3]
        approved = []
        for code, kind, qid in [('B', '基础题', a), ('T', '迁移题', b)]:
            entry = record.get('transfer', primary) if code == 'T' else primary
            ref, section, goal, why, printed, pdf, key = entry
            source = patch['originals'][key]
            link = source['url'] + '#page=' + pdf.split('–')[0]
            if index is not None and code in mode:
                check(ref in refs.split(), qid)
                status = record.get('applicability')
                if not status:
                    status = '教材对应的2017年版课标' if key == 'science-2017' else '课程实施建议'
                approved.append(qid)
            else:
                approved.append('')
                ref = ''
                if mode == 'K':
                    status = '仅登记部分任务目标，此题未登记'
                elif 'edition_grade' in record:
                    check([a, b] == record['edition_questions'], tid)
                    status = f"仅供{record['edition_grade']}年级教材对照，主年级未登记"
                else:
                    status = '跨科旁证，未登记' if mode == 'XBT' else '核对页，未登记'
            if 'judgements' in record:
                why = record['judgements'][0 if code == 'B' else 1]
            questions.append([*fields, kind, qid, status, ref, source['label'], section, printed, pdf,
                              goal, why, link])
        review.append([*fields, previous['KINDS'][mode], *approved, reason, book, url])
    check(len(review) == 13 and len(questions) == 25, 'Missing tasks')
    return {'review.csv': ('十二项复核', review), 'questions.csv': ('逐题定位', questions)}


def build(write):
    patch = read(reader['DEST'])
    with ZipFile(previous['PACKAGE']) as archive:
        files = {name: archive.read(name) for name in archive.namelist()}
        tables = reports(archive, patch)
    marker = 'R825 · 离线版'.encode()
    page = files['index.html']
    check(page.count(marker) == 1 and previous['prior']['encode'](patch).encode() in page, 'Rebuild R825 first')
    files['index.html'] = page.replace(marker, 'R826 · 离线版'.encode())
    for path, (name, rows) in tables.items():
        raw = sheet(rows)
        if write:
            (HERE / path).write_bytes(raw)
        check((HERE / path).read_bytes() == raw, path)
        files['核验/' + name + '.csv'] = raw
    if write:
        PACKAGE.write_bytes(previous['prior']['package'](files))
    with ZipFile(PACKAGE) as archive:
        check(archive.namelist() == list(files), PACKAGE)
        for name, raw in files.items():
            check(archive.read(name) == raw, name)
    print('Checked', PACKAGE.name, len(files), 'files, 12 entries and 24 original questions')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    build(parser.parse_args().write)
