"""Rebuild the science, chemistry, biology and IT practice packs without network access."""
import argparse
from collections import defaultdict
import csv
import hashlib
import io
import json
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

from links import CONTENT, HERE, SUBJECTS, catalogs, check, read, register, require
from science import code

PACK = HERE / 'Knowhow-R808-handoff.zip'
STUDENT = HERE / 'Knowhow-R808-student.zip'


def csv_bytes(rows):
    out = io.StringIO(newline='')
    csv.writer(out, lineterminator='\n').writerows(rows)
    return out.getvalue().encode('utf-8-sig')


def script(name, value):
    data = json.dumps(value, ensure_ascii=False, separators=(',', ':'))
    return f'const {name}={data};\n'.encode()


def grade_range(subject, entry, topic_grade):
    if 'grade_range' in entry or 'grade' in entry:
        low, high = entry.get('grade_range', [entry.get('grade')] * 2)
        return low, high, '登记年级'
    if subject == '科学':
        volume = entry['volume']
        require(volume[1:3] == '年级', volume)
        grade = '一二三四五六'.index(volume[0]) + 1
        return grade, grade, '册次年级'
    return topic_grade, topic_grade, '知识点主年级'


def collect(index, topics):
    notes = read(HERE/'openers.json')
    items = []
    for topic, rows in index.items():
        t = topics[topic]
        for j, row in rows.items():
            e = row['previous']
            sub = row['subject']
            low, high, source = grade_range(sub, e, t['grade'])
            missing = notes.get(code(row['base']), {})
            items.append(dict(subject=sub, name=e['name'], volume=e['volume'],
                              uid=' · '.join((sub, e['name'], e['volume'])),
                              low=low, high=high, grade_source=source, book_grade=row.get('book_grade'),
                              topic=topic, title=t['title'], topic_grade=t['grade'], index=int(j),
                              unit=e.get('unit',''), chapter=e.get('chapter',''), location=e['location'],
                              questions=e.get('diagnostic_questions',[]), reference=e['reference'],
                              pages=row['pages'], base=row['base'], note=row.get('note',''),
                              unprinted=[n for _,n in row['pages'] if str(n) in missing]))
    items.sort(key=lambda r: (SUBJECTS.index(r['subject']), r['low'], r['name'], r['volume'],
                              r['pages'][0][1], r['topic'], r['index']))
    pages = [['编号','学科','查找起始年级','查找终止年级','年级依据','跨册教材年级','教材','册次','单元','章节',
              '书中页序','文件页','原件逐页链接','原登记链接','内容定位','页码说明','知识点编号','知识点主年级',
              '知识点','原登记索引','题号']]
    for i,r in enumerate(items, 1):
        r['id'] = f'D{i:04}'
        folios = ['未印码' if p is None else f'{p}（按页序）' if n in r['unprinted'] else str(p)
                  for p,n in r['pages']]
        pages.append([r[k] for k in ('id','subject','low','high','grade_source','book_grade',
                                     'name','volume','unit','chapter')]
                     + ['、'.join(folios), '、'.join(str(n) for _,n in r['pages']),
                        ' '.join(r['base']+'#page='+str(n) for _,n in r['pages'])]
                     + [r[k] for k in ('reference','location','note','topic','topic_grade','title','index')]
                     + [' '.join(r['questions'])])
    require((len(items),len(index),sum(bool(r['questions']) for r in items)) == (1966,703,1341),
            '教材登记数不符')
    return items, pages


def documents(items, proof):
    records = dict((v['url'],v) for v in proof.values())
    for b in read(HERE/'biology.json')['books']:
        records[b['url']] = dict(b,length=b['pages'])
    for b in read(HERE/'chemistry.json')['books'].values():
        records[b['url']] = dict(b,length=b['pdf_pages'])
    for d in read(HERE/'it.json')['documents']:
        records[d['url']] = dict(d,title=d['volume'])
    pages, files, titles = set(), set(), set()
    leaves = defaultdict(set)
    for r in items:
        url = r['base']
        doc = records[url]
        titles.add((r['subject'],url))
        files.add(doc['sha256'])
        for p,n in r['pages']:
            require(1 <= n <= doc['length'],r['id'])
            leaves[url].add(n)
            pages.add((doc['sha256'],n))
    result = [['学科','题名','文件地址','文件总页数','引用页数','文件SHA-256','平台记录','平台记录SHA-256',
               '平台文件标识','标识核对方式']]
    for sub,url in sorted(titles,key=lambda pair:(SUBJECTS.index(pair[0]),pair[1])):
        doc = records[url]
        result.append([sub,doc['title'],url,doc['length'],len(leaves[url]),doc['sha256']]
                      + [doc.get(k,'') for k in ('record','record_sha256','identifier','check')])
    print(f'{len(leaves)} 个文件地址，按文件内容去重为 {len(files)} 份、{len(pages)} 页。')
    return result


def questions(items, pool, *, subjects=None, expected=1613):
    owners = {}
    for r in items:
        keys = r['questions']
        require(len(keys) in (0, 2, 4) and len(set(keys)) == len(keys), r['id'])
        for i, key in enumerate(keys):
            pair = r['topic'], bool(i % 2)
            require(owners.setdefault(key, pair) == pair, key)
    rules = defaultdict(list)
    for stem in subjects or ('science','chemistry','biology','information-technology','information-technology-senior'):
        for code, lines in read(CONTENT / f'standards/{stem}.json').items():
            for line in lines:
                rule = code, line['section']
                for key in line.get('questions', []):
                    if key in owners and rule not in rules[key]:
                        rules[key].append(rule)
    bank = {k:pool[k] for k in owners}
    require(len(owners) == expected, '题号不符')
    print(f'{len(owners)} 道题中 {len(rules)} 道有题号直引，共 {sum(map(len,rules.values()))} 条对应。')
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
    from science import audit
    books = register()
    proof = read(HERE/'proof.json')
    audit(books, proof)
    topics, pool = catalogs()
    items, pages = collect(check(books), topics)
    catalog = documents(items, proof)
    tasks, answers, clauses = questions(items, pool)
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
