"""Build or verify the R798 biology reader from the two live catalogs."""
import argparse
from collections import defaultdict
import csv
from html import escape
import io
from pathlib import Path
from runpy import run_path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

HERE = Path(__file__).resolve().parent
PACK = HERE / 'Knowhow-R798-handoff.zip'
TITLE = '六至八年级生物原页选练'
VERIFY = run_path(str(HERE / 'verify.py'))
READER = run_path(str(HERE.parent / 'R794/build.py'))
BASE, LOC, TABLES = (READER[key] for key in ('BASE', 'LOC', 'TABLES'))
PROOFS = ('books.csv', 'folios.csv', 'contents.json', 'legacy.json', 'legacy.md',
          'outside.csv', 'outside.md', 'v135.json')


def locator(printed, pdf, image, note):
    """Keep file/scan coordinates searchable even without a printed number."""
    folio = LOC['locator'](None, pdf, image, None)
    if not printed:
        return '未印页码', '未印页码 · ' + folio
    if '未印页码' in note or '图面上不可辨' in note:
        kind = '目录与邻页定位' if '目录' in note else '相邻定位'
        reason = '图面上不可辨' if '图面上不可辨' in note else '未印页码'
        return kind, f'{kind}第 {printed} 页 · {reason} · {folio}'
    return '印刷', LOC['locator'](printed, pdf, image, None)


def select():
    topics, bank = VERIFY['catalog']()
    pages = VERIFY['read'](VERIFY['INDEX'])
    pairs = defaultdict(list)
    count = doubles = 0
    for t, i, e, grade in VERIFY['junior'](topics):
        ids = e.get('diagnostic_questions')
        if not ids:
            continue
        count += 1
        doubles += len(ids) == 4
        if (len(ids) not in (2, 4) or len(set(ids)) != len(ids)
                or not e.get('chapter') or not e.get('unit')
                or any(bank[q]['topic'] != t['id'] or bool(bank[q].get('transfer')) != bool(j % 2)
                       for j, q in enumerate(ids))):
            raise ValueError(f"生物题对或位置不符 {t['id']} / {i}")
        ref = e['reference']
        page = pages[ref]
        scan = ref if VERIFY['IMAGE'].fullmatch(ref) else page.get('scan')
        image = int(VERIFY['IMAGE'].fullmatch(scan)[4]) if scan else None
        p, pdf, note = page['printed'], page['pdf'], page.get('note', '')
        if not (pdf or image) or (not p and '未印页码' not in note):
            raise ValueError(f'生物页码或书影号缺失 {ref}')
        kind, label = locator(p, pdf, image, note)
        for offset in range(0, len(ids), 2):
            pair = tuple(ids[offset:offset + 2])
            pairs[pair].append(dict(e, index=i, topic=t['id'], title=t['title'], topic_grade=t['grade'],
                grade=grade, printed=p, pdf=pdf, image=image, url=page['url'], scan=scan,
                extra_scan=page.get('scan') if page.get('scan') != scan else None, page=label,
                kind=kind, comparison=note, ordinal=offset // 2 + 1))
    if (count, doubles, sum(map(len, pairs.values())), len(pairs),
            len({q for pair in pairs for q in pair})) != (1806, 37, 1843, 1672, 3333):
        raise ValueError('生物配题登记、题组或题号数不符')
    return pairs, bank, VERIFY['read'](VERIFY['CONTENT'] / 'standards/biology.json')


def links(r):
    seen = {r['reference']}
    for url, label in ((r['url'], f"整册 PDF 第 {r['pdf']} 页"),
                       (r['scan'], f"国家平台第 {r['image']} 图"),
                       (r['extra_scan'], '国家平台更新版书影'), (r.get('reader'), '阅读入口')):
        if url and url not in seen:
            seen.add(url)
            yield dict(label=label, url=url)


def collect():
    pairs, bank, rules = select()
    v135, = [r['topic'] for r in VERIFY['read'](HERE.parent / 'R792/remaining.json') if r['id'] == 'V135']
    rows = [['题组', '是否主入口', '学科', '教材', '册次', '用书年级', '知识点主年级', '知识点编号',
             '知识点', '登记索引', '单元', '章节', '书中页序', 'PDF 页', '国家平台图号', '原页说明',
             '书影', '整册对应页', '基础题', '迁移题', '配题原件', '定位依据', '核对说明', '更新书影', '登记内题对序号']]
    order = READER['PREV']['order']
    for entries in pairs.values():
        entries.sort(key=order)
    groups = []
    for n, (ids, entries) in enumerate(sorted(pairs.items(), key=lambda kv: order(kv[1][0])), 1):
        code = f'B{n:04d}'
        first = entries[0]
        readings, places = [], {}
        for r in entries:
            ref, grade = r['reference'], r['grade']
            rows.append([code, '是' if not readings else '否', '生物', r['name'], r['volume'], grade,
                         r['topic_grade'], r['topic'], r['title'], r['index'], r['unit'], r['chapter'],
                         r['printed'] or '', r['pdf'], r['image'], r['location'], r['scan'], r['url'],
                         *ids, ref, r['kind'], r['comparison'], r['extra_scan'], r['ordinal']])
            place = (r['name'], r['volume'], ref, grade)
            places.setdefault(place, dict(volume=r['volume'] + ' · ' + r['name'], page=r['page'],
                grade=grade, end=grade, unit=r['unit'], chapter=r['chapter'], pos=len(readings)))
            readings.append(dict(chapter=r['unit'], heading=r['chapter'], page=r['page'], previous='',
                index=r['index'], scope='direct', note=r['location'], reason=r['comparison'],
                reference=ref, kind='原页说明', links=list(links(r))))
        groups.append(dict(id=code, subject='生物', topic=first['topic'], title=first['title'],
            topic_grade=first['topic_grade'], index=first['index'], reference=first['reference'],
            alias='V135' if first['topic'] == v135 else '',
            readings=readings, places=list(places.values()), **next(iter(places.values())),
            standards=LOC['align'](rules, first['topic'], ids),
            questions=[BASE['exercise'](bank[q]) for q in ids]))
    return groups, rows


def render(groups, role):
    html = READER['render'](groups, role).decode()
    return (html.replace(READER['TITLE'], TITLE, 2).replace('R794', 'R798', 2)
            .replace('“P0001”', '“B0001”')).encode()


def reader_js():
    js = READER['reader_js']().decode()
    return (js.replace("query === '物理'", "query === '生物'")
            .replace("if(n===8 || n===9) grade.add", "if(n>=6 && n<=8) grade.add")
            .replace("const fields = [g.id,", "const fields = [row.page, g.id,")
            .replace("同知识点选练。原登记仍待核，本组页码只适用于所列资料。",
                     "同知识点选练。济南版第129图和人教版第96图各有原页，福建省林业局问答仍待核页。")).encode()


def supplements():
    """Use the existing question IDs. Keep keys and source notes out of the pupil copy."""
    topics, bank = VERIFY['catalog']()
    rows = {}
    with (HERE / 'outside.csv').open(encoding='utf-8-sig', newline='') as f:
        for r in csv.DictReader(f):
            code = r['拓展组']
            if not code:
                continue
            entry = topics[r['知识点编号']]['editions'][int(r['登记索引'])]
            ids = [r['基础题'], r['迁移题']]
            first = rows.setdefault(code, r)
            if (entry['reference'] != r['登记网址'] or ids != entry['diagnostic_questions']
                    or ids != [first['基础题'], first['迁移题']] or r['核对资料'] != first['核对资料']):
                raise ValueError(f'拓展登记与原件不一致 {code}')
    if list(rows) != [f'X{i:02}' for i in range(1, 15)]:
        raise ValueError('生物拓展组编号不符')
    template = (HERE / 'outside.html.in').read_text(encoding='utf-8')
    for teacher, path in [(False, 'outside.html'), (True, 'teacher/outside.html')]:
        role = '教师卷' if teacher else '学生卷'
        pages = []
        for code, r in rows.items():
            p, n = r['书中页码'], r['PDF文件页']
            loc = (f'印刷 {p} · ' if p else '') + (f'PDF {n}' if n else '网页')
            parts = [f'<section id="{code}"><header><b>生物拓展　{code}</b>'
                     f'<span>{r["用书年级"]} 年级　/　{role}</span></header>',
                     f'<h1>{escape(r["知识点"])}</h1>',
                     f'<a href="{escape(r["核对资料"])}">{escape(r["资料"])} · {escape(loc)}</a>',
                     f'<p>同一知识点的教材题组　{r["同点教材题组"]}</p>']
            for field in ('基础题', '迁移题'):
                q = bank[r[field]]
                parts.append(f'<h2>{field}</h2><p>{escape(q["prompt"])}</p>')
                if q['type'] == 'choice':
                    parts.append('<ol type="A">' + ''.join(f'<li>{escape(s)}</li>' for s in q['options']) + '</ol>')
                    answer = chr(65 + q['correct'])
                else:
                    answer = str(q['value']) + q['unit']
                if teacher:
                    parts.append(f'<aside><b>参考答案　{escape(answer)}</b>　{escape(q["feedback"])}</aside>')
                else:
                    parts.append('<p class="line">作答与依据</p>')
            if teacher:
                parts.append('<footer>查证提示　' + escape(r['核查说明']) + '</footer>')
            else:
                parts.append('<footer>姓名　　　　　　　　　日期</footer>')
            pages.append(''.join(parts) + '</section>')
        yield path, template.replace('@ROLE@', role).replace('@PAGES@', '\n'.join(pages)).encode()


def documents():
    groups, readings = collect()
    files = LOC['tables'](groups, readings)
    rules = list(csv.reader(io.StringIO(files['standards.csv'].decode('utf-8-sig'))))
    for row in rules[1:]:
        if not row[1]:
            row[-2:] = ['', '']
    files['standards.csv'] = BASE['sheet'](rules)
    files['index.html'] = render(groups, 'student')
    files['teacher.html'] = render(groups, 'teacher')
    files['reader.js'] = reader_js()
    with ZipFile(READER['PACK']) as archive:
        files['reader.css'] = archive.read('reader.css')
    for name in PROOFS:
        files['teacher/' + name] = (HERE / name).read_bytes()
    files.update(supplements())
    return files


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true', help='更新交接表和离线练习包')
    args = parser.parse_args()
    files = documents()
    if args.write:
        for name in TABLES:
            (HERE / name).write_bytes(files[name])
        with ZipFile(PACK, 'w') as archive:
            for name, data in sorted(files.items()):
                entry = ZipInfo(name)
                entry.create_system = 3
                entry.external_attr = 0o100644 << 16
                archive.writestr(entry, data, compress_type=ZIP_DEFLATED)
    with ZipFile(PACK) as archive:
        if archive.namelist() != sorted(files) or any(archive.read(k) != v for k, v in files.items()):
            raise ValueError('离线包与生物原件不符')
    if any((HERE / name).read_bytes() != files[name] for name in TABLES):
        raise ValueError('交接表与离线包不一致')
    print('R798 · 1806 处生物配题登记、1843 个配题入口、1672 组练习、3333 道不同题目')


if __name__ == '__main__':
    main()
