"""Build offline practice, original reading spans and the teacher's page finder."""
import argparse
from collections import defaultdict
from html import escape
from pathlib import Path
from runpy import run_path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

HERE = Path(__file__).resolve().parent
PACK = HERE / 'Knowhow-R801-handoff.zip'
TITLE = '高中生物原页选练'
V = run_path(str(HERE / 'verify.py'))
PREV = run_path(str(HERE.parent / 'R800/build.py'))
READER, BOOK, LOC, BASE = (PREV[k] for k in ('READER', 'PREV', 'LOC', 'BASE'))
read, sheet, CONTENT = V['read'], PREV['sheet'], V['CONTENT']
PROOFS = ('books.csv', 'folios.csv', 'ap.csv')


def select():
    pages = read(V['INDEX'])
    bank, pairs, reading, seen = {}, defaultdict(list), [], set()
    for path in ('curriculum.json', 'subjects/biology.json'):
        data = read(CONTENT / path)
        for t in data['topics']:
            if t['subject'] != '生物':
                continue
            for i, e in enumerate(t.get('editions', [])):
                grade, ref = e.get('grade', t['grade']), e.get('reference')
                if grade < 10 or ref not in pages:
                    continue
                seen.add(ref)
                row = PREV['locate'](t, i, e, grade, pages[ref])
                ids = tuple(e.get('diagnostic_questions', []))
                if not ids:
                    reading.append(row)
                else:
                    pairs[ids].append(row)
        bank.update((q['id'], q) for q in data['questions'] if not q.get('preview'))
    if (seen != pages.keys() or len(reading) != 274 or sum(map(len, pairs.values())) != 918
            or len(pairs) != 879 or len({q for ids in pairs for q in ids}) != 1751):
        raise ValueError('生物教材、阅读或题组登记数量变化')
    for ids, entries in pairs.items():
        for r in entries:
            if len(ids) != 2 or any(bank[q]['topic'] != r['topic'] or bool(bank[q].get('transfer')) != bool(i)
                                    for i, q in enumerate(ids)):
                raise ValueError(f'题对、归属或顺序不符 {ids}')
        entries.sort(key=BOOK['order'])
    return pairs, reading, bank, read(CONTENT / 'standards/biology.json')


def collect():
    pairs, reading, bank, rules = select()
    rows = [['题组', '是否主入口', '学科', '教材', '册次', '用书年级', '知识点主年级', '知识点编号',
             '知识点', '登记索引', '单元', '章节', '书中页序', 'PDF 页', '国家平台图号', '原页说明', '书影',
             '整册对应页', '基础题', '迁移题', '配题原件', '定位依据', '核对说明']]
    groups, exercises = [], defaultdict(dict)
    ordered = sorted(pairs.items(), key=lambda item: BOOK['order'](item[1][0]))
    for count, (ids, entries) in enumerate(ordered, 1):
        code, first = f'S{count:04d}', entries[0]
        readings, places = [], {}
        for r in entries:
            ref, grade, key = r['reference'], r['grade'], BOOK['book'](r)
            rows.append([code, '否' if readings else '是', '生物', r['name'], r['volume'], grade,
                         r['topic_grade'], r['topic'], r['title'], r['index'], r['unit'], r['chapter'],
                         r['printed'], r['pdf'], r['image'], r['location'], r['scan'], r['url'],
                         *ids, ref, r['kind'], r['comparison']])
            if (key, ref) not in places:
                places[key, ref] = dict(volume=r['volume'] + ' · ' + r['name'], page=r['page'], grade=grade,
                                        end=grade, unit=r['unit'], chapter=r['chapter'], pos=len(readings))
                target = code if len(places) == 1 else f'{code}-{len(places)}'
                exercises[key][target] = r
            readings.append(dict(chapter=r['unit'], heading=r['chapter'], page=r['page'], previous='',
                                 index=r['index'], scope='direct', note=r['location'], reason=r['comparison'],
                                 reference=ref, kind='原页说明', links=list(BOOK['links'](r))))
        groups.append(dict(id=code, subject='生物', topic=first['topic'], title=first['title'],
                           topic_grade=first['topic_grade'], index=first['index'], reference=first['reference'],
                           alias='', readings=readings, places=list(places.values()), **next(iter(places.values())),
                           standards=LOC['align'](rules, first['topic'], ids),
                           questions=[BASE['exercise'](bank[q]) for q in ids]))
    routes = PREV['routes'](reading, exercises)
    return groups, rows, routes, finder(reading, exercises)


def finder(reading, exercises):
    """Expand explicit page ranges only. Preserve every gap in lists of noncontiguous pages."""
    by_leaf = {}
    for r in V['table'](HERE / 'folios.csv'):
        key = V['address'](r['原登记'])
        by_leaf.setdefault(key, r)
    rows = [['知识点编号', '登记索引', '知识点', '教材', '册次', '用书年级', '原页说明', '书中页序', 'PDF 页',
             '整册对应页', '书影', '定位依据', '复核说明', '本页题组']]
    cards = []
    for r in sorted(reading, key=BOOK['order']):
        uid, start = V['address'](r['reference'])
        pp = V['folios'](r['location'])
        book = BOOK['book'](r)
        tiles, links = [], []
        for p in pp:
            leaf = start + p - pp[0]
            src = by_leaf[uid, leaf]
            url = src['整册对应页']
            scan = r['scan'] if leaf == start else (src['补充书影'] or src['原登记'])
            if int(src['书中页']) != p or V['address'](url) != (uid, leaf) or V['address'](scan) != (uid, leaf):
                raise ValueError('跨页阅读找不到同册书页')
            here = [code for code, item in exercises[book].items() if item['leaf'] == leaf]
            rows.append([r['topic'], r['index'], r['title'], r['name'], r['volume'], r['grade'], r['location'],
                         p, leaf, url, scan, src['页码核查'], src['复核说明'], '、'.join(here)])
            detail = '目录与邻页' if src['页码核查'] == '目录与邻页' else '印刷'
            badge = '<strong>有配题</strong>' if here else ''
            tiles.append(f'<li><span>{detail}第 {p} 页</span> <a href="{escape(url)}">PDF 第 {leaf} 页</a>'
                         f' <a href="{escape(scan)}">书影</a> {badge}</li>')
        for code, item in exercises[book].items():
            pos = '本段' if item['printed'] in pp else '另页'
            links.append(f'<a href="../teacher.html#{code}">{code} · {pos}第 {item["printed"]} 页</a>')
        if not links:
            links.append('同年级同册暂无配题，保留阅读。')
        kind = '单页' if len(pp) == 1 else '连续' if len(pp) == pp[-1] - pp[0] + 1 else '跳页'
        grade = {10: '高一', 11: '高二', 12: '高三'}[r['grade']]
        key = f'{r["topic"]}/{r["index"]}'
        cards.append(f'<article data-mode="{kind}" data-key="{escape(key)}">'
                     f'<small>{grade} · {escape(r["name"])} · {escape(r["volume"])} · {kind}</small>'
                     f'<h2>{escape(r["title"])}</h2><p>{escape(r["location"])}</p>'
                     f'<ul>{"".join(tiles)}</ul><footer>{"".join(links)}</footer></article>')
    template = (HERE / 'reading.html.in').read_text(encoding='utf-8')
    return {'teacher/spans.csv': sheet(rows),
            'teacher/reading.html': template.replace('<!--cards-->', '\n'.join(cards)).encode()}


def reader_js():
    js = READER['reader_js']().decode()
    changes = [
        ("if(n===8 || n===9)", "if(n>=10 && n<=12)"),
        ("if (query === '物理')", "if (query === '生物')"),
        ("const fields = [g.id,", "const fields = [row.page, g.id,"),
        ("if (teacher) fields.push(", "if (teacher) fields.push(g.readings[p.pos].reason, "),
        ("if (row.topic_grade>row.end)", """if (row.topic_grade<10) notes.push('初高中衔接。本组用高中教材复习初中知识点。');
    if (row.topic_grade>row.end)"""),
        ("  for (const volume of new Set(index.map(item=>item.row.volume))) book.add(new Option(volume,volume));",
         """  function updateBooks() {
    const old = book.value;
    const items = index.filter(x=>!grade.value || x.row.grade===Number(grade.value));
    book.replaceChildren(new Option('全部册别',''));
    const volumes = new Set(items.map(item=>item.row.volume));
    for (const v of volumes) book.add(new Option(v,v));
    if (volumes.has(old)) book.value=old;
  }
  updateBooks();"""),
        ("search.value = book.value = grade.value = '';", "search.value = book.value = grade.value = ''; updateBooks();"),
        ("  grade.onchange = book.onchange", "  grade.onchange = () => { updateBooks(); filter(); };\n  book.onchange"),
    ]
    for old, new in changes:
        if js.count(old) != 1:
            raise ValueError('共用阅读器接口变化 ' + old)
        js = js.replace(old, new)
    return js.encode()


def documents():
    groups, rows, routes, extra = collect()
    files = PREV['tables'](groups, rows, routes)
    files.update(extra)
    for role, name in (('student', 'index.html'), ('teacher', 'teacher.html')):
        html = READER['render'](groups, role).decode()
        if role == 'teacher':
            html = html.replace('<div id="actions">', '<div id="actions"><a href="teacher/reading.html">逐页阅读</a>'
                                '<a href="teacher/routes.csv" download>同册选练表</a>', 1)
        files[name] = (html.replace(READER['TITLE'], TITLE, 2).replace('R794', 'R801', 2)
                       .replace('“P0001”', '“S0001”', 1)).encode()
    files['reader.js'] = reader_js()
    with ZipFile(READER['PACK']) as archive:
        files['reader.css'] = archive.read('reader.css')
    for name in PROOFS:
        files['teacher/' + name] = (HERE / name).read_bytes()
    return files


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    args = parser.parse_args()
    files = documents()
    for name, data in files.items():
        if name == 'teacher/answers.csv' or not name.endswith('.csv'):
            continue
        path = HERE / Path(name).name
        if args.write and path.name not in PROOFS:
            path.write_bytes(data)
        if path.read_bytes() != data:
            raise ValueError(f'{name} 与现有教材登记不符')
    if args.write:
        with ZipFile(PACK, 'w') as archive:
            for name, data in sorted(files.items()):
                entry = ZipInfo(name)
                entry.create_system = 3
                entry.external_attr = 0o100644 << 16
                archive.writestr(entry, data, compress_type=ZIP_DEFLATED)
    with ZipFile(PACK) as archive:
        if archive.namelist() != sorted(files) or any(archive.read(k) != v for k, v in files.items()):
            raise ValueError('练习包文件或内容变化')
    print('R801 · 274 处阅读、918 处配题、879 组高中生物练习、1751 道不同题目')


if __name__ == '__main__':
    main()
