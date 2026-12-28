"""Build or verify the R799 senior physics reader and its same-book practice index."""
import argparse
from collections import defaultdict
import csv
from html import escape
import io
from pathlib import Path
import re
from runpy import run_path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

HERE = Path(__file__).resolve().parent
PACK = HERE / 'Knowhow-R799-handoff.zip'
TITLE = '高中物理原页选练'
VERIFY = run_path(str(HERE / 'verify.py'))
READER = run_path(str(HERE.parent / 'R794/build.py'))
BASE, LOC, TABLES = (READER[k] for k in ('BASE', 'LOC', 'TABLES'))
TABLES = (*TABLES, 'routes.csv')
PROOFS = ('books.csv', 'folios.csv', 'plates.csv')
INTRO = VERIFY['INTRO']


def locate(t, i, e, grade, page):
    ref = e['reference']
    scan = ref if VERIFY['IMAGE'].fullmatch(ref) else page.get('scan')
    image = int(VERIFY['IMAGE'].fullmatch(scan)[4]) if scan else None
    p, pdf, url = page['printed'], page['pdf'], page['url']
    note = page.get('note') or ''
    if (not p or not (image or pdf) or bool(pdf) != bool(url)
            or url and not url.endswith(f'#page={pdf}')):
        raise ValueError(f'定位与原件不符 {ref}')
    uid, leaf, expected = VERIFY['coordinates'](e)
    if expected != p or (image and image != leaf) or (pdf and pdf != leaf):
        raise ValueError(f'登记与索引页序不符 {ref}')
    intro = uid == INTRO and 4 <= leaf <= 9
    if intro != note.startswith('绪论单独编页'):
        raise ValueError(f'绪论与正文未区分 {ref}')
    kind = '印刷'
    if intro:
        kind = '绪论'
    elif uid == INTRO and leaf == 14:
        kind = '目录与重号'
    elif re.search('未印页码|图面上不可辨', note):
        kind = '目录与邻页定位' if '目录' in note else '相邻定位'
    label = LOC['locator'](p, pdf, image, None).replace('印刷第', kind + '第', 1)
    if kind == '目录与重号':
        label += ' · 正文起页，页脚实印 3'
    return dict(e, topic=t['id'], title=t['title'], index=i, grade=grade, topic_grade=t['grade'],
                printed=p, image=image, pdf=pdf, url=url, scan=scan, page=label, kind=kind,
                extra_scan=page.get('scan') if page.get('scan') != scan else None, comparison=note,
                leaf=leaf, intro=intro)


def select():
    topics, bank = VERIFY['catalog']()
    pages = VERIFY['read'](VERIFY['INDEX'])
    pairs, reading = defaultdict(list), []
    for t, i, e, grade in VERIFY['senior'](topics):
        r = locate(t, i, e, grade, pages[e['reference']])
        ids = tuple(e.get('diagnostic_questions', []))
        if not ids:
            reading.append(r)
            continue
        if (not e.get('chapter') or not e.get('unit') or t['subject'] != '物理'
                or any(bank[q]['topic'] != t['id'] for q in ids)
                or [bool(bank[q].get('transfer')) for q in ids] != [False, True]):
            raise ValueError(f"题目错配 {t['id']} / {i}")
        pairs[ids].append(r)
    if (len(reading), sum(map(len, pairs.values())), len(pairs),
            len({q for pair in pairs for q in pair})) != (633, 1790, 1734, 3397):
        raise ValueError('高中物理阅读入口、配题登记、题组或题号数不符')
    return pairs, reading, bank, VERIFY['read'](VERIFY['CONTENT'] / 'standards/physics.json')


def order(r):
    return (r['grade'], r['volume'], r['name'], r['leaf'], r['topic'],
            -len(r['chapter']), -len(r['location']), r['index'])


def book(r):
    return r['topic'], r['name'], r['volume'], r['grade']


def routes(reading, exercises):
    """Compare the actual destination leaves, including links to the end of a range."""
    rows = [['知识点编号', '登记索引', '知识点', '教材', '册次', '用书年级', '知识点主年级',
             '单元', '章节', '登记类型', '书中页序', 'PDF 页', '国家平台图号', '原登记', '原页说明',
             '定位依据', '核对说明', '同页题组', '异页题组', '同册选练', '补充书影']]
    starts = same_page = 0
    for r in sorted(reading, key=order):
        start = '页起' in r['location']
        starts += start
        same, other, options = [], [], []
        for code, q in exercises[book(r)].items():
            equal = r['leaf'] == q['leaf']
            if equal != ((r['intro'], r['printed']) == (q['intro'], q['printed'])):
                raise ValueError(f"同册坐标不一致 {r['reference']} / {code}")
            (same if equal else other).append(code)
            options.append(f"{code} · {'同页' if equal else '异页'} · {q['page']}")
        if not options:
            raise ValueError(f"同册没有配套练习 {r['topic']} / {r['index']}")
        same_page += bool(same)
        rows.append([r['topic'], r['index'], r['title'], r['name'], r['volume'], r['grade'],
                     r['topic_grade'], r['unit'], r['chapter'], '节起页' if start else '正文',
                     r['printed'], r['pdf'], r['image'], r['reference'], r['location'], r['kind'],
                     r['comparison'], '、'.join(same), '、'.join(other), '；'.join(options),
                     r['extra_scan'] if r['reference'] == r['scan'] else r['scan']])
    if (starts, same_page) != (371, 294):
        raise ValueError('节起页或同页选练数量变动')
    return rows


def links(r):
    seen = {r['reference']}
    for url, label in ((r['url'], f"整册 PDF 第 {r['pdf']} 页"),
                       (r['scan'], f"国家平台第 {r['image']} 图"),
                       (r['extra_scan'], '国家平台更新版书影'), (r.get('reader'), '阅读入口')):
        if url and url not in seen:
            seen.add(url)
            yield dict(label=label, url=url)


def collect():
    pairs, reading, bank, rules = select()
    alternate_scans = {book(r): r for r in reading if r['extra_scan']}
    rows = [['题组', '是否主入口', '学科', '教材', '册次', '用书年级', '知识点主年级', '知识点编号',
             '知识点', '登记索引', '单元', '章节', '书中页序', 'PDF 页', '国家平台图号', '原页说明',
             '书影', '整册对应页', '基础题', '迁移题', '配题原件', '定位依据', '核对说明', '更新书影']]
    groups, exercises = [], defaultdict(dict)
    for entries in pairs.values():
        entries.sort(key=order)
    for number, (ids, entries) in enumerate(sorted(pairs.items(), key=lambda x: order(x[1][0])), 1):
        code = f'H{number:04d}'
        first = entries[0]
        readings, places = [], {}
        for r in entries:
            ref, grade = r['reference'], r['grade']
            rows.append([code, '是' if not readings else '否', '物理', r['name'], r['volume'], grade,
                         r['topic_grade'], r['topic'], r['title'], r['index'], r['unit'], r['chapter'],
                         r['printed'], r['pdf'], r['image'], r['location'], r['scan'], r['url'],
                         *ids, ref, r['kind'], r['comparison'], r['extra_scan']])
            site = (book(r), ref)
            if site not in places:
                places[site] = dict(volume=r['volume'] + ' · ' + r['name'], page=r['page'], grade=grade,
                                    end=grade, unit=r['unit'], chapter=r['chapter'], pos=len(readings))
                target = code if len(places) == 1 else f'{code}-{len(places)}'
                exercises[book(r)][target] = r
            readings.append(dict(chapter=r['unit'], heading=r['chapter'], page=r['page'], previous='',
                index=r['index'], scope='direct', note=r['location'], reason=r['comparison'],
                reference=ref, kind='原页说明', links=list(links(r))))
            other = alternate_scans.get(book(r))
            if other and other['leaf'] != r['leaf']:
                readings[-1]['related'] = dict(page=other['page'], original=other['reference'],
                    updated=other['extra_scan'], note=other['comparison'].removesuffix(r['comparison']))
        groups.append(dict(id=code, subject='物理', topic=first['topic'], title=first['title'],
            topic_grade=first['topic_grade'], index=first['index'], reference=first['reference'],
            alias='', readings=readings, places=list(places.values()), **next(iter(places.values())),
            standards=LOC['align'](rules, first['topic'], ids),
            questions=[BASE['exercise'](bank[q]) for q in ids]))
    return groups, rows, routes(reading, exercises)


def render(groups, role):
    html = READER['render'](groups, role).decode()
    if role == 'teacher':
        html = html.replace('<div id="actions">', '<div id="actions"><a href="teacher/routes.csv" download>同册选练表</a>', 1)
    return (html.replace(READER['TITLE'], TITLE, 2).replace('R794', 'R799', 2)
            .replace('“P0001”', '“H0001”或“绪论1”')).encode()


def reader_js():
    js = READER['reader_js']().decode()
    return (js.replace('if(n===8 || n===9) grade.add', 'if(n>=10 && n<=12) grade.add')
            .replace('印刷|目录与邻页定位', '印刷|绪论|目录与重号|目录与邻页定位')
            .replace("prefix === p.kind ||", "prefix === p.kind || (prefix==='目录与邻页定位' && p.kind==='目录与重号') ||")
            .replace("目录(?:与邻页定位|列)?", "目录(?:与邻页定位|与重号|列)?")
            .replace('const fields = [g.id,', 'const fields = [row.page, g.id,')
            .replace('if (teacher) fields.push(', 'if (teacher) fields.push(g.readings[p.pos].reason, ')
            .replace("    const section = el('standards');", """    if (item.related) {
      const box = teacherControl(readings, 'section', 'companion');
      box.append(node('h3', '同册异页阅读 · ' + item.related.page), node('p', item.related.note, 'note'));
      link(box, '原登记书影', item.related.original);
      box.append(document.createTextNode('　'));
      link(box, '更新版书影', item.related.updated);
    }
    const section = el('standards');""")
            .replace('if (row.topic_grade>row.end)', "if (row.topic_grade<10) notes.push('初高中衔接。本组用高中教材复习初中知识点。');\n    if (row.topic_grade>row.end)")).encode()


def plates():
    """Six printable pairs that refer to five unnumbered periodic tables."""
    topics, bank = {}, {}
    for file in ('curriculum.json', 'subjects/chemistry.json'):
        data = VERIFY['read'](VERIFY['CONTENT'] / file)
        topics.update((t['id'], t) for t in data['topics'] if t['subject'] == '化学')
        bank.update((q['id'], q) for q in data['questions'] if not q.get('preview'))
    rows = VERIFY['table'](HERE / 'plates.csv')
    if [r['编号'] for r in rows] != [f'C{i:02}' for i in range(1, 7)]:
        raise ValueError('化学图版组号不符')
    template = (HERE.parent / 'R798/outside.html.in').read_text(encoding='utf-8')
    template = template.replace('生物拓展', '元素周期表').replace('R798', 'R799')
    for teacher, path in ((False, 'plates.html'), (True, 'teacher/plates.html')):
        role = '教师卷' if teacher else '学生卷'
        pages = []
        for row in rows:
            code = row['编号']
            topic = topics[row['知识点编号']]
            entry = topic['editions'][int(row['登记索引'])]
            ids = [row['基础题'], row['迁移题']]
            if (row['印刷页'] or entry['reference'] != row['原登记'] or not row['平台书影'].startswith('https://')
                    or not entry['reference'].endswith('#page=' + row['PDF页'])
                    or entry['diagnostic_questions'] != ids):
                raise ValueError('图版与配题登记不一致 ' + code)
            parts = [f'<section id="{code}"><header><b>元素周期表　{code}</b>'
                     f'<span>{row["用书年级"]} 年级　/　{role}</span></header>',
                     f'<h1>{escape(topic["title"])}</h1>',
                     f'<p>{escape(entry["name"])} · {escape(entry["volume"])} · 卷末独立图版</p>']
            if teacher:
                parts.append(f'<a href="{escape(row["原登记"])}">PDF 第 {row["PDF页"]} 页</a>　'
                             f'<a href="{escape(row["平台书影"])}">平台第 {row["平台图号"]} 图</a>')
            for i, qid in enumerate(ids):
                q = bank[qid]
                if (q['topic'] != topic['id'] or bool(q.get('transfer')) != bool(i)
                        or q['type'] not in ('choice', 'number') or q.get('figure')):
                    raise ValueError('图版题型或知识点不符 ' + qid)
                parts.append(f'<h2>{"迁移题" if i else "基础题"}</h2><p>{escape(q["prompt"])}</p>')
                if q['type'] == 'choice':
                    parts.append('<ol type="A">' + ''.join(f'<li>{escape(s)}</li>' for s in q['options']) + '</ol>')
                    answer = chr(65 + q['correct'])
                else:
                    answer = f'{q["value"]:g}' + q['unit']
                if teacher:
                    parts.append(f'<aside><b>参考答案　{escape(answer)}</b>　{escape(q["feedback"])}</aside>')
                else:
                    parts.append('<p class="line">作答与依据</p>')
            footer = ('图版没有印刷页码。核对课标时按题号查同目录的 plates.csv。' if teacher
                      else '姓名　　　　　　　　　日期')
            pages.append(''.join(parts) + '<footer>' + footer + '</footer></section>')
        yield path, template.replace('@ROLE@', role).replace('@PAGES@', '\n'.join(pages)).encode()


def documents():
    groups, readings, mapping = collect()
    files = LOC['tables'](groups, readings)
    rules = list(csv.reader(io.StringIO(files['standards.csv'].decode('utf-8-sig'))))
    for row in rules[1:]:
        if not row[1]:
            row[-2:] = ['', '']
    files['standards.csv'] = BASE['sheet'](rules)
    files['teacher/routes.csv'] = BASE['sheet'](mapping)
    files['index.html'] = render(groups, 'student')
    files['teacher.html'] = render(groups, 'teacher')
    files['reader.js'] = reader_js()
    with ZipFile(READER['PACK']) as archive:
        files['reader.css'] = archive.read('reader.css')
    for name in PROOFS:
        files['teacher/' + name] = (HERE / name).read_bytes()
    files.update(plates())
    return files


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true', help='更新交接表和离线练习包')
    args = parser.parse_args()
    files = documents()
    for name in TABLES:
        path = HERE / name
        data = files['teacher/routes.csv' if name == 'routes.csv' else name]
        if args.write:
            path.write_bytes(data)
        elif path.read_bytes() != data:
            raise ValueError(f'{name} 与原件不符')
    if args.write:
        with ZipFile(PACK, 'w') as archive:
            for name, data in sorted(files.items()):
                entry = ZipInfo(name)
                entry.create_system = 3
                entry.external_attr = 0o100644 << 16
                archive.writestr(entry, data, compress_type=ZIP_DEFLATED)
    with ZipFile(PACK) as archive:
        if archive.namelist() != sorted(files) or any(archive.read(k) != v for k, v in files.items()):
            raise ValueError('高中物理离线包与原件不符')
    print('R799 · 633 处阅读入口、1790 处配题登记、1734 组高中物理练习、3397 道不同题目，另附 6 组化学图版练习')


if __name__ == '__main__':
    main()
