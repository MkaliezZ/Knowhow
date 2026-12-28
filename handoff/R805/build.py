"""Build a reproducible, self-contained scan and whole-volume reader."""
import argparse
import csv
import hashlib
import io
import json
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

from lessons import alignment, bank, lessons
from verify import CONTENT, HERE, LINKS, PDF, read, register, require, table

PACK = HERE / 'Knowhow-R805-handoff.zip'
STUDENT = HERE / 'Knowhow-R805-student.zip'
SUBJECTS = ('物理', '地理', '生物', '化学', '信息科技')


def csv_bytes(rows):
    text = io.StringIO(newline='')
    csv.writer(text, lineterminator='\n').writerows(rows)
    return text.getvalue().encode('utf-8-sig')


def script(name, value):
    encoded = json.dumps(value, ensure_ascii=False, separators=(',', ':'))
    return f'const {name}={encoded};\n'.encode('utf-8')


def positions(mapping):
    result = {}
    for url, rows in mapping.items():
        for ref, printed, leaf in rows:
            require(ref not in result, ref)
            result[ref] = (url, printed, leaf)
    return result


def sources(sheet, proof, notes):
    """Store edition, printed page and PDF leaf as separate coordinates."""
    result = {}
    books = [['教材编号', '核验范围', '教材', '册次', '用书年级', '文件页数', '登记地址数', '不同文件页',
              '整册入口', '整册字节', '整册SHA-256（仅全文件核验）', '平台记录', '记录SHA-256', '平台文件标识']]
    for uid, item in register().items():
        b = item['book']
        receipt = proof[uid]
        method = '整册文件' if 'sha256' in receipt else '所引文件页'
        url = PDF + uid
        rows = item['pages']
        books.append([uid, method, b['教材'], b['册次'], b['年级'], b['文件页数'], len(rows),
                      len({r['文件页或图号'] for r in rows}), url, b['平台PDF字节'], receipt.get('sha256',''),
                      b['平台记录'], b['记录SHA-256'], b['平台文件标识']])
        for r, obs in zip(rows, receipt['pages'], strict=True):
            ref = r['原登记']
            n, printed, edge, *scores = obs
            require(sheet[ref] == (url, printed, n), ref)
            info = '、'.join(str(s) for s in scores)
            note = ' '.join(filter(None, (r['复核说明'], notes.get(ref))))
            result[ref] = dict(uid=uid, method=method, basis=r['页码核查'], note=note, scores=info,
                               image_hash=r['原图SHA-256'], other=r['补充书影'])
    require(set(notes) <= set(result), '差异说明引用了无效的书影')
    guides = {g['uid']: g for g in read(HERE / 'guides.json') if g['kind'] == '同版'}
    scans = table('R793/folios.csv')
    for uid, g in guides.items():
        refs = [ref for ref, (base, _, _) in sheet.items() if base == g['url']]
        books.append([uid, '整册文件', g['title'], '全一册', g['grade'], g['pages'], len(refs),
                      len({sheet[r][2] for r in refs}), g['url'], g['bytes'], g['sha256'],
                      g['metadata'], g['metadata_sha256'], g['listed_md5']])
        for ref in refs:
            r = next(row for row in scans if row['平台原图'] == ref)
            n = str(sheet[ref][2])
            result[ref] = dict(uid=uid, method='整册文件', basis=r['页码核查'],
                               note=g['review'].get(n,''), scores=str(g['scores'][n]),
                               image_hash=r['原图SHA-256'], other='')
    require(result.keys() == sheet.keys(), '有整册地址未登记')
    return books, result


def parallel_guides():
    """Separate file identities and titles for the other editions. No practice on this side."""
    targets = positions(read(HERE / 'parallel-guides.json'))
    guides = {g['url']:g for g in read(HERE / 'guides.json') if g['kind'] == '另版对读'}
    rows = []
    for ref, (url, printed, leaf) in targets.items():
        guide = guides[url]
        rows.append(dict(grade=guide['grade'], name=guide['title'], scan=ref, printed=printed,
                         pdf=leaf, url=url + f'#page={leaf}', note=guide['review'].get(str(leaf), '')))
    rows.sort(key=lambda r: (r['grade'], r['printed'], r['scan']))
    for i, row in enumerate(rows, 1):
        row['id'] = f'C{i:03}'
    return rows


def evidence_pages():
    """Use each question's clause and the checked print-to-file map for that edition."""
    checks = read(CONTENT / 'standard-pages.json')
    pages = {}
    for stem in ('physics','chemistry','biology','geography','information-technology'):
        for code, rows in read(CONTENT.parent / 'standards' / f'{stem}.json').items():
            for row in rows:
                section = row['section']
                if code in checks:
                    book = checks[code]
                    url = book['url']
                    printed = book['sections'][section]
                    first = printed[0] + 3
                else:
                    url, leaf = row['reference'].rsplit('#page=',1)
                    printed, first = row['printed_pages'], int(leaf)
                refs = [(n, first+i, f'{url}#page={first+i}') for i,n in enumerate(printed)]
                require(len(refs) and all(pdf == n+3 for n,pdf,_ in refs), (code, section))
                pages[code, section] = refs
    return pages


def assemble(proof, notes):
    sheet = positions(read(LINKS))
    books, evidence = sources(sheet, proof, notes)
    items = []
    for ref, registrations in lessons(sheet).items():
        base, printed, leaf = sheet[ref]
        v = evidence[ref]
        for entry in registrations:
            items.append(dict(**entry, scan=ref, printed=printed, pdf=leaf, url=base+f'#page={leaf}',
                              note=v['note'], basis=v['basis'], method=v['method'], other=v['other']))
    items.sort(key=lambda e: (SUBJECTS.index(e['subject']), e['grade'], e['name'], e['volume'],
                              e['printed'], e['topic'], e['index']))
    keys = {q for entry in items for q in entry['questions']}
    question_bank, rules, pages_by_rule = bank(), alignment(), evidence_pages()
    public, answers = {}, {}
    for key in sorted(keys):
        q = question_bank[key]
        public[key] = {k:q[k] for k in ('prompt','type','options','figure','unit','hint') if k in q}
        matches = [(c, s, pages_by_rule[c, s]) for c, s in rules.get(key, [])]
        public[key].update(transfer=bool(q.get('transfer')), rules=matches)
        answers[key] = {k:q[k] for k in ('correct','value','tolerance','feedback') if k in q}
    pages = [['编号','学科','用书年级','教材','册次','章节','原书影','书中页','定位依据','文件页',
              '整册对应页','核验范围','阅读提示','知识点编号','知识点年级','知识点','原登记索引',
              '原题号','教材编号','整页相关系数','书影SHA-256','补充书影']]
    clauses = [['题号','知识点编号','题型','对应层次','课标编号','题号直接对应的条款','课标原页']]
    counted = set()
    for n, row in enumerate(items,1):
        row['id'] = f'B{n:04}'
        meta = evidence[row['scan']]
        pages.append([row[k] for k in ('id','subject','grade','name','volume','chapter','scan',
                     'printed','basis','pdf','url','method','note','topic','topic_grade','title','index')]
                     + [' '.join(row['questions']),meta['uid'],meta['scores'],meta['image_hash'],meta['other']])
        for q in row['questions']:
            if q in counted:
                continue
            counted.add(q)
            task = public[q]
            for code, section, refs in (task['rules'] or [('', '', [])]):
                clauses.append([q, row['topic'], '迁移' if task['transfer'] else '基础',
                                '题号直引' if code else '未见题号直引', code, section, ' '.join(p[2] for p in refs)])
    parallel = parallel_guides()
    require(set(sheet).isdisjoint(r['scan'] for r in parallel), '同版和另版入口混用')
    comparisons = [['对读号','用书年级','教学指南','原书影','书中页','另版文件页','另版对读链接','版面差异']]
    for r in parallel:
        comparisons.append([r[k] for k in ('id','grade','name','scan','printed','pdf','url','note')])
    bundle = {'books.csv':csv_bytes(books), 'pages.csv':csv_bytes(pages),
              'standards.csv':csv_bytes(clauses), 'comparisons.csv':csv_bytes(comparisons)}
    return dict(items=items, tasks=public, comparisons=parallel), answers, bundle


def files():
    catalog, answers, tables = assemble(read(HERE / 'proof.json'), read(HERE / 'notes.json'))
    parts = {**tables, 'data.js':script('catalog',catalog), 'keys.js':script('answers', answers)}
    template = (HERE / 'reader.html').read_text(encoding='utf-8')
    for name in ('reader.css','reader.js'):
        parts[name] = (HERE/name).read_bytes()
    for filename,title,extra in [('index.html','学生',''),('teacher.html','教师','<script src="keys.js"></script>')]:
        parts[filename] = template.replace('@@view@@', title).replace('<!--keys-->',extra).encode()
    return tables, parts


def check_archive(path, parts, write):
    if write:
        with ZipFile(path, 'w') as archive:
            for name, raw in parts.items():
                member = ZipInfo(name)
                member.create_system = 3
                member.external_attr = 0o100644 << 16
                archive.writestr(member, raw, compress_type=ZIP_DEFLATED, compresslevel=9)
    with ZipFile(path) as archive:
        require(archive.namelist() == list(parts), '练习包目录不符')
        for name, raw in parts.items():
            require(archive.read(name) == raw, name)
    print(path.name, hashlib.sha256(path.read_bytes()).hexdigest())


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write',action='store_true')
    args = parser.parse_args()
    tables, parts = files()
    if args.write:
        for name, raw in tables.items():
            (HERE/name).write_bytes(raw)
    check_archive(PACK, parts, args.write)
    student = {n: parts[n] for n in ('index.html', 'reader.css', 'data.js', 'reader.js')}
    check_archive(STUDENT, student, args.write)
    for name, raw in tables.items():
        require((HERE/name).read_bytes() == raw, name)


if __name__ == '__main__':
    main()
