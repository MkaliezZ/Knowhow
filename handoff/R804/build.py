"""Build an offline index of the published modules, textbook registrations and evidence."""
import argparse
import csv
import hashlib
import io
import json
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

HERE = Path(__file__).resolve().parent
CONTENT = HERE.parents[1] / 'content'
SUBJECT = 'technology-engineering'
CODE = 'moe-senior-technology-engineering-2025'
PACK = 'Knowhow-R804-handoff.zip'
RELATED = ['physics', 'chemistry', 'science', 'geography', 'information-technology', 'information-technology-senior']


def read(name):
    return json.loads((CONTENT / name).read_bytes())


def require(condition, message):
    if not condition:
        raise ValueError(message)


def csv_bytes(records):
    output = io.StringIO(newline='')
    csv.writer(output, lineterminator='\n').writerows(records)
    return output.getvalue().encode('utf-8-sig')


def lesson(t):
    return dict(title=t['title'], grade=t['grade'], subject=t['subject'])


def routes(data, topics):
    subjects = {'技术与工程', '科学', '物理', '化学', '地理', '信息科技'}
    selected = set(topics)
    links = list(data['links'])
    names = dict(topics)
    for name in ['curriculum', *('subjects/' + s for s in RELATED)]:
        book = read(name + '.json')
        names.update({t['id']: lesson(t) for t in book['topics'] if t['subject'] in subjects})
        links.extend(book['links'])
    result = []
    seen = set()
    for edge in links:
        before, after = edge['prerequisite'], edge['unlocks']
        if not ({before, after} & selected) or before not in names or after not in names:
            continue
        require((before, after) not in seen and edge['reason'].strip(), edge)
        seen.add((before, after))
        topics.update({before: names[before], after: names[after]})
        result.append(dict(before=before, after=after, reason=edge['reason']))
    return result


def index():
    original = read('textbooks/engineering-standard.json')
    pages = read('textbooks/engineering-pages.json')
    data = read(f'subjects/{SUBJECT}.json')
    rules = read(f'standards/{SUBJECT}.json')[CODE]
    require(data['sources'][CODE] == {'label': original['title'], 'url': original['url']}, CODE)
    pending = {r['section']: r for r in rules}
    require(len(pending) == len(rules), '条款重复')
    topics = {t['id']: lesson(t) for t in data['topics']}
    bank = {q['id']: q for q in data['questions']}
    tasks = {key: {k: q[k] for k in ('prompt','type','options','transfer','unit','figure','hint') if k in q}
             for key, q in bank.items()}
    answers = {key: {k: q[k] for k in ('correct','value','tolerance','feedback') if k in q} for key,q in bank.items()}
    headings = json.loads((HERE/'reading.json').read_bytes())
    standards = []
    for m in original['modules']:
        name = m['category'] + ' · ' + m['title']
        items = [(f"内容要求（{item['number']}）", item['pages']) for item in m['requirements']]
        for title, printed in [*items, ('学业要求', m['academic'])]:
            label = name + ' · ' + title
            rule = pending.pop(label, None)
            pdf = [x+original['offset'] for x in printed]
            refs = [original['url'] + '#page=' + str(x) for x in pdf]
            groups = {}
            if rule:
                require(printed == rule['printed_pages'] and pdf == rule['pdf_pages']
                        and refs[0] == rule['reference'], label)
                groups = {key:[] for key in rule['topics']}
                for q in rule['questions']:
                    groups[bank[q]['topic']].append(q)
                require(all(groups.values()) and groups, label)
            code = f'S{len(standards)+1:03}'
            reading = '' if rule else headings.pop(code)
            require(rule or reading.strip(), label)
            standards.append(dict(id=code, module=name, title=title, reading=reading, printed=printed, pdf=pdf,
                                  refs=refs, groups=groups, outcome=rule['outcome'] if rule else ''))
    require(not pending, list(pending))
    require(not headings, list(headings))
    require(set(bank) == {q for s in standards for ids in s['groups'].values() for q in ids}, '未对应的题目')
    volumes = [b['volume'] for b in json.loads((HERE/'books.json').read_bytes())['books']]
    entries = []
    for t in data['topics']:
        for i, e in enumerate(t['editions']):
            ref = e['reference']
            page = pages[ref]
            ids = e.get('diagnostic_questions', [])
            if ids:
                require(len(ids)==2 and {bank[q]['transfer'] for q in ids} == {True,False}
                        and all(bank[q]['topic']==t['id'] for q in ids), ref)
            # Keep each original registration. Different chapters can share a source image.
            matches = [s['id'] for s in standards if set(s['groups'].get(t['id'], ())) & set(ids)]
            entries.append(dict(topic=t['id'], index=i, volume=e['volume'], grade=e['grade'], unit=e['unit'],
                                chapter=e['chapter'], location=e['location'], original=ref, page=page,
                                questions=ids, standards=matches))
    entries.sort(key=lambda e:(volumes.index(e['volume']),e['page']['printed'],e['topic'],e['index']))
    for n, entry in enumerate(entries,1):
        entry['id'] = f'B{n:03}'
    links = routes(data, topics)
    return dict(title=original['title'], topics=topics, tasks=tasks, entries=entries, standards=standards,
                links=links), answers


def tables(c):
    rules = [['索引','模块','要求','印刷页','文件页','原页','续页','已有题证对应的学习目标','知识点数','题数','题号','仅查阅项的主题']]
    for s in c['standards']:
        ids = [q for group in s['groups'].values() for q in group]
        rules.append([s['id'],s['module'],s['title'],'、'.join(map(str,s['printed'])),
                      '、'.join(map(str,s['pdf'])),s['refs'][0],' '.join(s['refs'][1:]),
                      s['outcome'] or '仅定位，未挂题',len(s['groups']),len(ids),' '.join(ids),s['reading']])
    editions = [['索引','册名','教材年级','印刷页','PDF 页','整册入口','续页','原登记','章节','知识点编号','知识点年级',
                 '知识点','登记索引','配题题号','课标索引','核查说明']]
    for e in c['entries']:
        t = c['topics'][e['topic']]
        p = e['page']
        editions.append([e['id'],e['volume'],e['grade'],p['printed'],p['pdf'],p['url'],p.get('continuation',{}).get('url',''),
                         e['original'],e['chapter'],e['topic'],t['grade'],t['title'],e['index'],
                         ' '.join(e['questions']),' '.join(e['standards']),p.get('note','')])
    return {'standards.csv':csv_bytes(rules),'editions.csv':csv_bytes(editions)}


def js(name, data):
    return ('const ' + name + '=' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n').encode()


def files():
    catalog, answers = index()
    public = tables(catalog)
    template = (HERE/'reader.html').read_text(encoding='utf-8')
    parts = {**public, 'data.js':js('catalog',catalog), 'keys.js':js('solutions',answers)}
    for name in ('reader.js','reader.css'):
        parts[name] = (HERE/name).read_bytes()
    for name, title, extra in [('index.html','学生',''),('teacher.html','教师','<script src="keys.js"></script>')]:
        parts[name] = template.replace('@@view@@',title).replace('<!--keys-->',extra).encode()
    return public, parts


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--write',action='store_true')
    args = parser.parse_args()
    public, parts = files()
    if args.write:
        for name, raw in public.items():
            (HERE/name).write_bytes(raw)
        with ZipFile(HERE/PACK,'w') as archive:
            for name, raw in parts.items():
                member = ZipInfo(name)
                member.create_system = 3
                member.external_attr = 0o100644 << 16
                archive.writestr(member, raw, compress_type=ZIP_DEFLATED, compresslevel=9)
    with ZipFile(HERE/PACK) as archive:
        require(archive.namelist()==list(parts), '离线包清单不符')
        for name, raw in parts.items():
            require(archive.read(name)==raw,name)
    for name, raw in public.items():
        require((HERE/name).read_bytes()==raw,name)
    print(PACK,hashlib.sha256((HERE/PACK).read_bytes()).hexdigest())


if __name__=='__main__':
    main()
