"""Publish the six R829 decisions without rewriting the R828 reader or its English/math data."""
import argparse
import csv
from hashlib import sha256
import io
import json
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
BASE = HERE.parent / 'R828/Knowhow-R828.zip'
OUT = HERE / 'Knowhow-R829.zip'
AUDIT = ROOT / 'content/standards/r829.json'
REF = '登记文件/来源/从零起条号'
SCOPE = '仅四年级下册 · 同条列出原基础题和迁移题'


def check(ok, label):
    if not ok:
        raise ValueError(label)


def sheet(rows):
    result = io.StringIO(newline='')
    csv.writer(result, lineterminator='\n').writerows(rows)
    return result.getvalue().encode('utf-8-sig')


def read_table(files, name):
    data = files['核验/' + name + '.csv'].decode('utf-8-sig')
    return list(csv.DictReader(io.StringIO(data, newline=''), strict=True))


def dump(rows):
    keys = list(rows[0])
    check(all(list(row) == keys for row in rows), keys)
    return sheet([keys, *(row.values() for row in rows)])


def reports(files, audit):
    extra = json.loads((ROOT / 'content/practice/concept-supplement.json').read_bytes())
    sources = extra['originals'] | audit['_sources']
    review = audit['review']
    tables = {k: read_table(files, k) for k in (
        '条目', '原任务依据', '暂缓', '新增登记', '课标统计', '逐项复核', '本轮分科',
        '十二项复核', '逐题定位', '九项复核', '补充原页')}
    check({r['原任务编号'] for r in tables['暂缓'] if r['类型'] == '依据不足'} == review.keys(), 'R829 scope')
    tasks = {r['原编号']: r for r in tables['条目'] if r['原编号'] in review}
    registrations = []
    pages = []
    for tid, entry in review.items():
        t = tasks[tid]
        pair = entry['pair']
        check([q['id'] for q in pair] == [t['基础题'], t['迁移题']] and not t[REF], tid)
        fields = [t['学科'], t['主年级'], tid, t['原任务']]
        for code in entry['checks']:
            key, printed, page, note = audit['_checks'][code]
            source = sources[key]
            suffix = f' · 印刷第{printed}页（PDF第{page}页）' if page else ''
            url = source['url'] + (f'#page={page}' if page else '')
            pages.append([*fields, source['label'] + suffix, note, url, source['sha256']])
        if 'ref' not in entry:
            continue
        ref = entry['ref']
        file, key, n = ref.split('/')
        c = audit[key][int(n)]
        check(file == 'r829' and c['topics'] == [tid] and c['grade'] == 4 and
              c['questions'] == [t['基础题'], t['迁移题']], tid)
        t.update({'课标匹配': SCOPE, REF: ref})
        source = sources[key]
        url = source['url'] + '#page=' + c['pdf_pages']
        reason = entry['reason']
        result = {
            '决定': SCOPE, '登记范围': SCOPE, '结论': SCOPE, '原题登记情况': SCOPE,
            '登记编号': ref, '直接登记编号': ref, REF: ref,
            '登记基础题号': t['基础题'], '登记迁移题号': t['迁移题'],
            '查阅的课标': source['label'], '查阅条目': c['section'], '条目': c['section'],
            '印刷页': c['printed_pages'], 'PDF页': c['pdf_pages'],
            '学习要求': c['outcome'], '条目概述': c['outcome'], '要求概述': c['outcome'],
            '原件链接': url, '课标原页': url, '课标原件': url, '对应理由': reason}
        registrations.append(dict(zip(['学科', '主年级', '原任务编号', '原任务'], fields)) | result)
    check(len(registrations) == 1, 'One edition-specific registration expected')
    registered = registrations[0]
    current = registered['原任务编号']
    tables['新增登记'].append({k: registered[k] for k in tables['新增登记'][0]})
    tables['暂缓'] = [r for r in tables['暂缓'] if r['原任务编号'] != current]
    for name in ('原任务依据', '暂缓', '逐项复核', '十二项复核', '逐题定位', '九项复核'):
        for row in tables[name]:
            tid = row['原任务编号']
            if tid not in review:
                continue
            entry = review[tid]
            a, b = entry['judgements']
            updates = {'基础题核对': a, '迁移题核对': b}
            for field in ('暂缓原因', '适用范围与限制', '核对结果与限制'):
                updates[field] = entry['reason']
            if tid == current:
                updates.update(registered)
            if name == '逐题定位':
                updates['判断依据'] = a if row['题型'] == '基础题' else b
            row.update({k: updates[k] for k in row if k in updates})
    for name, added, held, total in [('课标统计', '本次登记', '依据不足', '暂缓'),
                                     ('本轮分科', '补登', '依据不足，暂缓', '暂缓合计')]:
        for row in tables[name]:
            if row['学科'] in (registered['学科'], '合计'):
                for field, delta in [(added, 1), ('两题', 1), (held, -1), (total, -1)]:
                    row[field] = str(int(row[field]) + delta)
    pages_header = list(tables['补充原页'][0])
    tables['补充原页'].extend(dict(zip(pages_header, row, strict=True)) for row in pages)
    for name, records in tables.items():
        files['核验/' + name + '.csv'] = dump(records)
    details = []
    for row in tables['逐题定位']:
        if row['原任务编号'] not in review:
            continue
        entry = review[row['原任务编号']]
        q = entry['pair'][int(row['题型'] == '迁移题')]
        check(row['核对题号'] == q['id'], q['id'])
        options = dict(zip('ABCD', q['options'] + [''] * (4-len(q['options'])), strict=True))
        details.append({**row, '题干': q['prompt'], **options, '正确选项': 'ABCD'[q['correct']],
                        '参考答案': q['options'][q['correct']], '解析': q['feedback'], '适用范围与限制': entry['reason']})
    decisions = [r.copy() for r in tables['九项复核'] if r['原任务编号'] in review]
    for row in decisions + details:
        row['登记适用年级'] = '4' if row['原任务编号'] == current else ''
    check(len(decisions) == 6 and len(details) == 12, 'Task/answer count')
    return {'review': ('六项复核', dump(decisions)), 'questions': ('六项逐题', dump(details)),
            'sources': ('六项补充原页', sheet([pages_header, *pages])),
            'pending': ('暂缓', dump(tables['暂缓'])), 'subjects': ('课标统计', dump(tables['课标统计']))}


def render(page, audit):
    # Preserve the three embedded datasets byte for byte. Both modes use the same adapter.
    before, call, args = page.partition(b'\nmountConcepts(')
    inputs, end, tail = args.rpartition(b');')
    code = (ROOT / 'ui/concepts.js').read_bytes()
    check(call and end and before.endswith(code) and b'</script>' in tail, 'Unexpected R828 interface')
    check(before.count('R828 · 离线版'.encode()) == 1, 'Reader version')
    before = before.replace('R828 · 离线版'.encode(), 'R829 · 离线版'.encode())
    data = json.dumps(audit, ensure_ascii=False, separators=(',', ':')).replace('<', r'\u003c').encode()
    return (before + b'\n' + (ROOT / 'ui/review.js').read_bytes() +
            b'\nmountReviewedConcepts(' + inputs + b', ' + data + end + tail)


def build(write):
    def save(path, data):
        if write:
            path.write_bytes(data)
        check(path.read_bytes() == data, path)

    audit = json.loads(AUDIT.read_bytes())
    check(sha256(BASE.read_bytes()).hexdigest() ==
          'c50124cb4d2c96873bb450594ecd690a181dbb1c3990dfd9382b388cd9f056b0', BASE)
    with ZipFile(BASE) as archive:
        files = {n: archive.read(n) for n in archive.namelist()}
    files['index.html'] = render(files['index.html'], audit)
    for name, (label, raw) in reports(files, audit).items():
        save(HERE / (name + '.csv'), raw)
        files['核验/' + label + '.csv'] = raw
    if write:
        data = io.BytesIO()
        with ZipFile(data, 'w') as archive:
            for name, raw in files.items():
                meta = ZipInfo(name)
                meta.create_system = 3
                meta.external_attr = 0o100644 << 16
                archive.writestr(meta, raw, compress_type=ZIP_DEFLATED, compresslevel=8)
        OUT.write_bytes(data.getvalue())
    with ZipFile(OUT) as archive:
        check(list(files) == archive.namelist(), 'Unexpected archive members')
        for name, raw in files.items():
            check(archive.read(name) == raw, name)
    digest = sha256(OUT.read_bytes()).hexdigest()
    save(HERE / 'SHA256SUMS.txt', f'{digest}  {OUT.name}\n'.encode())
    print(OUT.name, len(files), 'files', digest)


if __name__ == '__main__':
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('--write', action='store_true')
    build(cli.parse_args().write)
