"""Generate student and teacher readers for the nine original IT teaching guides."""
import argparse
from collections import defaultdict
import csv
import io
import json
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

from audit import HERE, ROOT, check, confirm, folios, number, read, sha256

CONTENT = ROOT / 'content'
TITLES = ('信息交流与分享','信息隐私与安全','在线学习与生活','数据与编码','身边的算法',
          '过程与控制','互联网应用与创新','物联网实践与探索','人工智能与智慧社会')


def csv_bytes(rows):
    out = io.StringIO(newline='')
    csv.writer(out,lineterminator='\n').writerows(rows)
    return out.getvalue().encode('utf-8-sig')


def encode(var, value):
    data = json.dumps(value,ensure_ascii=False,separators=(',',':'))
    return f'const {var}={data};\n'.encode()


def registrations(guides):
    original = read(HERE.parent/'R805/guides.json')
    ids = {b['uid']:b['grade'] for b in original}
    prior = folios()
    books = {g['grade']:g for g in guides}
    items, bank = [], {}
    for stem in ('information-technology','information-technology-senior'):
        subject = read(CONTENT/'subjects'/(stem+'.json'))
        for q in subject['questions']:
            if not q.get('preview'):
                check(bank.setdefault(q['id'],q) == q, q['id'])
        for t in subject['topics']:
            for index, e in enumerate(t['editions']):
                ref = e.get('reference')
                row = prior.get(ref)
                if not row or ids.get(row['教材编号']) not in books:
                    continue
                grade = ids[row['教材编号']]
                g = books[grade]
                n = number(e['chapter'])
                image = int(row['平台图号'])
                page = int(row['印刷页'])
                check(e['grade'] == grade and g['printed'][image-1] == page,ref)
                if n:
                    stop = (g['starts'] + [min(g['extra'].values(),default=1+len(g['printed']))])[n]
                    check(g['starts'][n-1] <= page < stop,(grade,n,image,e['chapter']))
                else:
                    check(grade == 9 and page >= g['extra']['术语'], ref)
                items.append(dict(topic=t['id'], title=t['title'], topic_grade=t['grade'], index=index,
                                  grade=grade, lesson=n, printed=page, image=image, scan=ref,
                                  chapter=e['chapter'], location=e['location'],
                                  questions=e.get('diagnostic_questions',[])))
    items.sort(key=lambda r:(r['grade'],r['image'],r['topic'],r['index']))
    for i,r in enumerate(items,1):
        r['id'] = f'G{i:03}'
        keys = r['questions']
        check(len(keys) in (0,2) and len(set(keys)) == len(keys),r['id'])
        for j,key in enumerate(keys):
            q = bank[key]
            check(q['topic'] == r['topic'] and bool(q.get('transfer')) == bool(j),key)
    return items, bank


def practice(items,bank):
    links = defaultdict(list)
    pages = read(CONTENT/'textbooks/standard-pages.json')
    for stem in ('information-technology','information-technology-senior'):
        for code, entries in read(CONTENT/'standards'/(stem+'.json')).items():
            for row in entries:
                for key in row.get('questions',[]):
                    if code in pages:
                        name = row['section']
                        book = pages[code]
                        refs = [(p,p+3,book['url']+f'#page={p+3}') for p in book['sections'][name]]
                        match = (code,name,refs)
                        if match not in links[key]:
                            links[key].append(match)
                    else:
                        check(not any(key in r['questions'] for r in items),key)
    tasks, answers = {}, {}
    rows = [['题号','知识点编号','课标编号','按题号对应的条款','课标原页']]
    for key in sorted({k for r in items for k in r['questions']}):
        q = bank[key]
        tasks[key] = {k:q[k] for k in ('type','prompt','options','hint','figure','unit') if k in q}
        tasks[key].update(transfer=bool(q.get('transfer')),rules=links[key])
        answers[key] = {k:q[k] for k in ('correct','value','tolerance','feedback') if k in q}
        for code,name,refs in links[key] or [('', '', [])]:
            rows.append([key,q['topic'],code,name,' '.join(r[2] for r in refs)])
    return tasks,answers,rows


def tables(guides):
    items,bank = registrations(guides)
    tasks,answers,rules = practice(items,bank)
    pages = [['用书年级','教学指南','平台图号','实印页码','页码说明','书影','登记号','书影SHA-256']]
    units = [['用书年级','教学指南','活动或课序号','指南目录题名','起始印刷页','起始图号','起页书影',
              '课件平台题名','配套课件','幻灯片数','课件PDF','课件资源编号','平台文件标识','课件SHA-256']]
    placements = [['登记号','用书年级','教学指南','活动或课序号','实印页码','平台图号','原书影','章节',
                   '知识点年级','知识点编号','知识点','登记索引','题号']]
    at = defaultdict(list)
    for r in items:
        at[r['grade'],r['image']].append(r['id'])
        placements.append([r['id'],r['grade'],TITLES[r['grade']-1],r['lesson'] or '术语',r['printed'],
                           r['image'],r['scan'],r['chapter'],r['topic_grade'],r['topic'],r['title'],
                           r['index'],' '.join(r['questions'])])
    books = []
    for g in guides:
        n = g['grade']
        def url(image):
            return g['prefix'] + str(image) + '.jpg'
        title = TITLES[n-1]
        current = {k:g[k] for k in ('grade','printed','prefix','toc','exceptions','extra')}
        current.update(title=title, lessons=[])
        for i,p in enumerate(g['printed'],1):
            pages.append([n,title,i,p,g['exceptions'].get(str(i),''),url(i),' '.join(at[n,i]),g['images'][i-1]])
        for i,(h,p,d) in enumerate(zip(g['headings'],g['starts'],g['decks'],strict=True),1):
            image = g['printed'].index(p)+1
            lesson = {k:d[k] for k in ('name','ppt','pdf','slides') if k in d}
            lesson.update(number=i,heading=h,printed=p,image=image)
            current['lessons'].append(lesson)
            units.append([n,title,i,h,p,image,url(image),d['name'],d.get('ppt'),d.get('slides'),
                          d.get('pdf'),d['id'],d['identifier'],d.get('sha256')])
        books.append(current)
    sheets = {'pages.csv':pages, 'lessons.csv':units, 'practice.csv':placements, 'standards.csv':rules}
    return dict(books=books,items=items,tasks=tasks),answers,{k:csv_bytes(v) for k,v in sheets.items()}


def archive(path, files, write):
    if write:
        with ZipFile(path, 'w') as z:
            for name, raw in files.items():
                member = ZipInfo(name)
                member.create_system = 3
                member.external_attr = 0o100644 << 16
                z.writestr(member, raw, compress_type=ZIP_DEFLATED, compresslevel=9)
    with ZipFile(path) as z:
        check(z.namelist() == list(files),path)
        for name,data in files.items():
            check(z.read(name) == data,name)
    print(path.name,sha256(path.read_bytes()).hexdigest())


def publish(folder, guides, write):
    data,answers,sheets = tables(guides)
    for name,raw in sheets.items():
        if write:
            (folder/name).write_bytes(raw)
        check((folder/name).read_bytes() == raw,name)
    html = (HERE/'reader.html').read_text(encoding='utf-8')
    def render(title,script):
        return html.replace('@@view@@',title).replace('<!--keys-->',script).encode()
    student = {'index.html':render('学生',''), 'reader.css':(HERE/'reader.css').read_bytes(),
               'data.js':encode('catalog',data),'reader.js':(HERE/'reader.js').read_bytes()}
    full = {**student, 'teacher.html':render('教师','<script src="keys.js"></script>'),
            'keys.js':encode('answers',answers), **sheets}
    archive(folder/'Knowhow-R806-student.zip',student,write)
    archive(folder/'Knowhow-R806-handoff.zip',full,write)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write',action='store_true')
    publish(HERE,confirm(),parser.parse_args().write)
