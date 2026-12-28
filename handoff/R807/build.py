"""Rebuild the history, ethics and politics practice packs without network access."""
import argparse
from collections import defaultdict
import csv
import hashlib
import io
import json
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

from audit import BASE, CONTENT, HERE, INDEX, PACKS, PDF, SUBJECTS, audit, read, register, require

PACK = HERE / 'Knowhow-R807-handoff.zip'
STUDENT = HERE / 'Knowhow-R807-student.zip'


def csv_bytes(rows):
    out = io.StringIO(newline='')
    csv.writer(out, lineterminator='\n').writerows(rows)
    return out.getvalue().encode('utf-8-sig')


def script(name, value):
    data = json.dumps(value, ensure_ascii=False, separators=(',', ':'))
    return f'const {name}={data};\n'.encode()


def collect(books, proof, index, reviews, versions):
    catalog = [['教材编号','学科','平台题名','整册文件','文件页数','不同文件页','书影地址数','整册字节',
                '整册SHA-256','平台记录','平台记录SHA-256','平台文件标识','标识核对方式']]
    items = []
    for uid, book in sorted(books.items()):
        sub = book['subject']
        rec = proof[uid]
        count = len({r['leaf'] for r in book['refs'].values()})
        catalog.append([uid, sub, rec['title'], PDF + uid, rec['length'], count, len(book['refs']),
                        rec['size'], rec['sha256'], BASE + uid + '.json', rec['metadata'],
                        rec['identifier'], rec['check']])
        for ref, row in book['refs'].items():
            p = index[ref]
            note = p.get('note', '')
            basis = ('下一课首页' if '目录仅列' in note else '目录') if note else '实印'
            for topic, title, grade, j, e in row['entries']:
                low, high = e.get('grade_range', [e.get('grade',grade)] * 2)
                items.append(dict(subject=sub, name=e['name'], volume=e['volume'], uid=uid,
                                  low=low, high=high, topic=topic, title=title, topic_grade=grade,
                                  index=j, unit=e['unit'], chapter=e['chapter'], location=e['location'],
                                  questions=e['diagnostic_questions'], scan=ref, printed=p['printed'],
                                  pdf=p['pdf'], url=p['url'], basis=basis, note=note,
                                  review=reviews.get(ref,''), current=versions.get(ref,[''])[0]))
    items.sort(key=lambda r: (SUBJECTS.index(r['subject']), r['low'], r['name'], r['volume'],
                              r['printed'], r['topic'], r['index']))
    pages = [['编号','学科','用书起始年级','用书终止年级','教材','册次','章节','书中页序','页序依据','文件页',
              '原书影','整册对应页','页码说明','知识点编号','知识点主年级','知识点','原登记索引','题号',
              '教材编号','书影SHA-256','整页相关系数','图面复核','平台新地址','新图SHA-256']]
    for n, row in enumerate(items, 1):
        row['id'] = f'S{n:04}'
        ref, uid = row['scan'], row['uid']
        _, _, image_hash, _, score = proof[uid]['pages'][ref]
        pages.append([row[k] for k in ('id','subject','low','high','name','volume','chapter','printed',
                     'basis','pdf','scan','url','note','topic','topic_grade','title','index')]
                     + [' '.join(row['questions']), uid, image_hash, score, row['review'],
                        row['current'], versions.get(ref, ['', ''])[1]])
    require(len(items) == 2806 and len({r['topic'] for r in items}) == 2124, '教材登记数不符')
    return items, catalog, pages


def questions(items):
    owners = {}
    for r in items:
        keys = r['questions']
        require(len(keys) in (2, 4) and len(set(keys)) == len(keys), r['id'])
        for i, key in enumerate(keys):
            pair = r['topic'], bool(i % 2)
            require(owners.setdefault(key, pair) == pair, key)
    rules = defaultdict(list)
    for stem in ('history','civics','politics'):
        for code, lines in read(CONTENT / f'standards/{stem}.json').items():
            for line in lines:
                rule = code, line['section']
                for key in line.get('questions', []):
                    if key in owners and rule not in rules[key]:
                        rules[key].append(rule)
    bank = {}
    for pack in PACKS:
        for q in read(CONTENT / pack)['questions']:
            key = q['id']
            if key in owners:
                require(not q.get('preview') and owners[key] == (q['topic'], bool(q.get('transfer')))
                        and bank.setdefault(key, q) == q, key)
    require(len(owners) == 4945 and owners.keys() == bank.keys() and len(rules) == 3387, '题号不符')
    tasks, answers = {}, {}
    clauses = [['题号','知识点编号','题型','对应层次','课标编号','条款']]
    for key in sorted(bank):
        q = bank[key]
        require(q['type'] in ('choice','number'), key)
        task = {k:q[k] for k in ('prompt','type','options','figure','unit','hint') if k in q}
        task.update(transfer=bool(q.get('transfer')), rules=rules.get(key, []))
        tasks[key] = task
        answers[key] = {k:q[k] for k in ('correct','value','tolerance','feedback') if k in q}
        for code, section in task['rules'] or [('', '')]:
            clauses.append([key, q['topic'], '迁移' if task['transfer'] else '基础',
                            '题号直引' if code else '未见题号直引', code, section])
    return tasks, answers, clauses


def files():
    books = register()
    proof, index = read(HERE/'proof.json'), read(INDEX)
    reviews, versions = read(HERE/'reviews.json'), read(HERE/'versions.json')
    audit(books, proof, index, reviews, versions)
    items, catalog, pages = collect(books, proof, index, reviews, versions)
    tasks, answers, clauses = questions(items)
    tables = {'books.csv':csv_bytes(catalog), 'pages.csv':csv_bytes(pages),
              'standards.csv':csv_bytes(clauses)}
    data = script('catalog', {'items':items, 'tasks':tasks})
    parts = {**tables, 'data.js':data, 'keys.js':script('answers', answers)}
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
