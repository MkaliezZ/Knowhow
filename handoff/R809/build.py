"""Rebuild the historical geography and science practice packs without network access."""
import argparse
from collections import defaultdict
import csv
import hashlib
import io
import json
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

from electives import CONTENT, HERE, PREVIOUS, check, read, require

PACK = HERE / 'Knowhow-R809-handoff.zip'
STUDENT = HERE / 'Knowhow-R809-student.zip'


def csv_bytes(rows):
    out = io.StringIO(newline='')
    csv.writer(out, lineterminator='\n').writerows(rows)
    return out.getvalue().encode('utf-8-sig')


def script(name, value):
    data = json.dumps(value, ensure_ascii=False, separators=(',', ':'))
    return f'const {name}={data};\n'.encode()


def collect(topics, index, codes):
    items = []
    for tid,entries in index.items():
        t = topics[tid]
        for j,reading in entries.items():
            e = reading['previous']
            item = {k:e[k] for k in ('name','volume','unit','chapter','location','reference','reader')}
            item.update({k:reading[k] for k in ('subject','book','catalog','pages')})
            item.update(topic=tid,title=t['title'],topic_grade=t['grade'],index=int(j),
                        questions=e.get('diagnostic_questions',[]), code=codes[tid,int(j)])
            items.append(item)
    items.sort(key=lambda x:(x['book'],x['pages'][0]['image'],x['topic'],x['index']))
    pages = [['编号','原题组','学科','选修册号','教材','册次','章节','书影编号','实印页','PDF 文件页',
              '目录起页','书影直达','原登记','章节入口','学校附件页','定位依据','知识点编号','知识点主年级',
              '知识点','登记下标','题号']]
    references = defaultdict(list)
    for i,r in enumerate(items,1):
        r['id'] = f'E{i:03}'
        for p in r['pages']:
            references[r['book'],p['image']].append(r['id'])
            pages.append([r[k] for k in ('id','code','subject','book','name','volume','chapter')]
                         + [p[k] for k in ('image','printed','pdf','contents_page','url')]
                         + [r[k] for k in ('reference','reader','catalog','location','topic','topic_grade',
                                           'title','index')] + [' '.join(r['questions'])])
    scans = [['选修册号','册名','书影编号','实印页','PDF 文件页','目录起页','书影直达','原图 SHA-256',
              '学校附件页','PDF 总页数','R789 整册 SHA-256','相关登记']]
    for b in read(PREVIOUS/'originals.json'):
        for p in b['folios']:
            codes_used = references[b['book'],p['image']]
            require(codes_used,p['url'])
            scans.append([b['book'],b['title']]+[p[k] for k in ('image','printed','pdf','contents_page',
                          'url','sha256')]+[b['catalog'],b['leaves'],b['sha256'],' '.join(codes_used)])
    return items, scans, pages


def questions(items, pool):
    owners = {}
    for r in items:
        keys = r['questions']
        require(len(keys) in (0, 2, 4) and len(set(keys)) == len(keys), r['id'])
        for i, key in enumerate(keys):
            pair = r['topic'], bool(i % 2)
            require(owners.setdefault(key, pair) == pair, key)
    rules = defaultdict(list)
    for stem in ('science','geography'):
        for code, lines in read(CONTENT / f'standards/{stem}.json').items():
            for line in lines:
                rule = code, line['section']
                for key in line.get('questions', []):
                    if key in owners and rule not in rules[key]:
                        rules[key].append(rule)
    bank = {k:pool[k] for k in owners}
    require(len(owners) == 407, '题号不符')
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
    topics,pool,index,codes = check()
    items, scans, pages = collect(topics,index,codes)
    tasks, answers, clauses = questions(items, pool)
    tables = {'scans.csv':csv_bytes(scans), 'pages.csv':csv_bytes(pages),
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
