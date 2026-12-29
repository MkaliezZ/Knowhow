"""Export the nine follow-up decisions, extra original pages and the R827 offline reader."""
import argparse
from hashlib import sha256
from pathlib import Path
from runpy import run_path
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
previous = run_path(str(HERE.parent / 'R826/build.py'))
reader = previous['reader']
read, check, sheet = (reader[name] for name in ('read', 'check', 'sheet'))
PACKAGE = HERE / 'Knowhow-R827.zip'
# The nine entries marked 依据不足 in 769b994a. The missing-original cohort is separate.
SCOPE = '396e77be008f15be53e5a17e8dd26c43e01c701471dcc86cece3b5fc8e50572b'


def reports(archive, patch):
    records = {t: r for t, r in patch['review'].items() if r.get('last_review') == 827}
    check(sha256('\n'.join(sorted(records)).encode()).hexdigest() == SCOPE, 'R827 scope')
    header = ['学科', '主年级', '原任务编号', '原任务']
    decisions = [[*header, '登记范围', '登记编号', '登记基础题号', '登记迁移题号', '适用范围与限制',
                  '基础题核对', '迁移题核对', '查阅条目', '印刷页', 'PDF页', '课标原页']]
    evidence = [[*header, '补充原页', '核对结果', '原页链接', 'SHA-256']]
    for tid, subject, _, grade, title, _, _, a, b, _, ref in reader['rows'](archive, '条目'):
        if tid not in records:
            continue
        entry = records[tid]
        fields = [subject, grade, tid, title]
        kind = entry['scope']
        check(len(entry['judgements']) == 2 and all(entry['judgements']) and entry['checks'], tid)
        index = patch['evidence'][tid][1]
        if kind == 'P':
            check(not ref and index is None and patch['pending'][tid]['category'] == '依据不足', tid)
            status = '依据不足，暂缓'
            reason = patch['pending'][tid]['reason']
            key, section, printed, pages, _ = entry['comparison']
        else:
            check(kind in ('B', 'K') and index is not None and tid not in patch['pending'], tid)
            status = '仅基础题' if kind == 'B' else '仅部分任务目标'
            primary, section, _ = patch['clauses'][index]
            reason, printed, pages, key = patch['notes'][tid]
            check(ref == primary and a and b and a != b, tid)
        url = patch['originals'][key]['url'] + '#page=' + pages.split('–')[0]
        decisions.append([*fields, status, ref, a if kind == 'B' else '', '', reason,
                          *entry['judgements'], section, printed, pages, url])
        for label, link, digest, note in entry['checks']:
            check(label and note and link.startswith('https://') and len(digest) == 64, tid)
            evidence.append([*fields, label, note, link, digest])
    check(len(decisions) == len(records) + 1, 'Missing task')
    return {'review.csv': ('九项复核', decisions), 'sources.csv': ('补充原页', evidence)}


def build(write):
    patch = read(reader['DEST'])
    with ZipFile(previous['PACKAGE']) as archive:
        files = {name: archive.read(name) for name in archive.namelist()}
        tables = reports(archive, patch)
    page = files['index.html']
    marker = 'R826 · 离线版'.encode()
    check(page.count(marker) == 1 and reader['prior']['encode'](patch).encode() in page, 'Rebuild R826 first')
    files['index.html'] = page.replace(marker, 'R827 · 离线版'.encode())
    for path, (name, rows) in tables.items():
        data = sheet(rows)
        if write:
            (HERE / path).write_bytes(data)
        check((HERE / path).read_bytes() == data, path)
        files['核验/' + name + '.csv'] = data
    if write:
        PACKAGE.write_bytes(reader['prior']['package'](files))
    with ZipFile(PACKAGE) as archive:
        check(archive.namelist() == list(files), PACKAGE)
        for name, data in files.items():
            check(archive.read(name) == data, name)
    print('Checked', PACKAGE.name, len(files), 'files, 9 entries, 18 questions')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    build(parser.parse_args().write)
