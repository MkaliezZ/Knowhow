"""Export the R824 standards decisions and a self-contained reader from the R823 handoff."""
import argparse
from collections import Counter
from hashlib import sha256
from pathlib import Path
from runpy import run_path
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
BASE = run_path(str(HERE.parent / 'R823/build.py'))
prior, read, check, sheet = (BASE[k] for k in ('prior', 'read', 'check', 'sheet'))
PACKAGE = HERE / 'Knowhow-R824.zip'
# Ordered set of IDs with a null clause in 9391323f, independent of the new mapping.
SCOPE = 'a1c9b7b6d86741b3559f7b32e157f1096725d42a84250bdece4d821405c7107f'


def reports(rows, patch):
    registry = read(BASE['CONTENT'] / 'standards/r824.json')
    sources, pending = registry.pop('_sources'), registry.pop('_pending')
    notes = patch['notes']
    check(pending == patch['pending'] and sources == patch['originals'], 'Stale sources or deferrals')
    scope = notes.keys() | pending.keys()
    check(not notes.keys() & pending.keys() and len(scope) == 666 and
          sha256('\n'.join(sorted(scope)).encode()).hexdigest() == SCOPE, 'Changed R823 review cohort')
    check(set(pending) == {t for t, r in patch['evidence'].items() if r[1] is None}, 'Missing decisions')
    check(sources.keys() == registry.keys(), 'Missing source metadata')
    head = ['学科', '主年级', '原任务编号', '原任务']
    added = [[*head, '原题登记情况', '登记基础题号', '登记迁移题号', '登记文件/来源/从零起条号',
              '条目', '印刷页', 'PDF页', '要求概述', '对应理由', '课标原件']]
    deferred = [[*head, '类型', '暂缓原因']]
    originals = [['来源', '课标版本', 'PDF原件', 'SHA-256']]
    counts = Counter()
    for key, source in sources.items():
        originals.append([key, source['label'], source['url'], source['sha256']])
    for tid in sorted(scope, key=lambda k: (prior['RANK'][rows[k][1]], int(rows[k][3]), k)):
        _, subject, _, grade, title, _, _, a, b, kind, ref = rows[tid]
        check(subject in BASE['SUBJECTS'] and a and b and a != b, tid)
        fields = [subject, grade, tid, title]
        status, i = patch['evidence'][tid][:2]
        if tid in pending:
            p = pending[tid]
            check(i is None and not ref and kind == '未见直接登记' and p['reason'].strip(), tid)
            deferred.append([*fields, p['category'], p['reason']])
            counts[subject, p['category']] += 1
            continue
        primary = patch['clauses'][i][0]
        file, key, n = primary.split('/')
        c = registry[key][int(n)]
        check(file == 'r824' and tid in c['topics'] and patch['clauses'][i] ==
              [primary, c['section'], c['outcome']], tid)
        why, printed, pages, code = notes[tid]
        check([why, printed, pages, code] ==
              [c['reasons'][tid], c['printed_pages'], c['pdf_pages'], key], tid)
        questions = set(c['questions'])
        transfer = patch['review'].get(tid, {}).get('transfer')
        if transfer:
            extra = transfer[0]
            file2, key2, n2 = extra.split('/')
            other = registry[key2][int(n2)]
            check(file2 == 'r824' and ref.split() == [primary, extra] and kind == '分条直引'
                  and questions == {a} and other['topics'] == [tid] and other['questions'] == [b]
                  and transfer[1:] == [other['section'], other['outcome'], other['reasons'][tid],
                                       other['printed_pages'], other['pdf_pages'], key2], tid)
            questions.add(b)
        else:
            check(primary == ref, tid)
        qa, qb = (q if q in questions else '' for q in (a, b))
        mode = '两题' if qa and qb else '仅基础题' if qa else '仅迁移题' if qb else '仅任务'
        counts[subject, mode] += 1
        link = sources[key]['url'] + '#page=' + pages.split('–')[0]
        added.append([*fields, status, qa, qb, ref, c['section'], printed, pages, c['outcome'], why, link])
    columns = ['两题', '仅基础题', '仅迁移题', '仅任务', '缺课标原件', '依据不足']
    subjects = [['学科', '原待核', '本次登记', *columns, '暂缓']]
    for subject in BASE['SUBJECTS']:
        values = [counts[subject, col] for col in columns]
        if sum(values):
            subjects.append([subject, sum(values), sum(values[:4]), *values, sum(values[4:])])
    subjects.append(['合计', *map(sum, zip(*(r[1:] for r in subjects[1:])))])
    check(subjects[-1][1] == len(scope), 'Unreported decision type')
    print('R824 totals', *subjects[-1][1:])
    return {'matches.csv': ('新增登记', added), 'pending.csv': ('暂缓', deferred),
            'sources.csv': ('课标原件', originals), 'subjects.csv': ('课标统计', subjects)}


def build(write):
    patch = read(BASE['DEST'])
    with ZipFile(BASE['PACKAGE']) as archive:
        files = {name: archive.read(name) for name in archive.namelist()}
        rows = BASE['rows'](archive, '条目')
        next(rows)
        tasks = {r[0]: r for r in rows}
    page = files['index.html']
    check(prior['encode'](patch).encode() in page, 'Rebuild R823 first')
    marker = 'R823 · 离线版'.encode()
    check(page.count(marker) == 1, 'Unexpected reader version')
    files['index.html'] = page.replace(marker, 'R824 · 离线版'.encode())
    for path, (name, records) in reports(tasks, patch).items():
        content = sheet(records)
        files['核验/' + name + '.csv'] = content
        if write:
            (HERE / path).write_bytes(content)
        check((HERE / path).read_bytes() == content, path)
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
