"""Build or check the junior geography page workbook and answer key."""
import argparse
from collections import defaultdict
import csv
import io
from pathlib import Path
import re
from runpy import run_path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo


HERE = Path(__file__).resolve().parent
PACK = HERE / 'Knowhow-R796-handoff.zip'
VERIFY = run_path(str(HERE / 'verify.py'))
READER = run_path(str(HERE.parent / 'R794/build.py'))
BASE, LOC, TABLES = (READER[name] for name in ('BASE', 'LOC', 'TABLES'))
TITLE = '六至八年级地理原页选练'
EXTRA = run_path(str(HERE / 'extension.py'))
TABLES = (*TABLES, 'extension.csv', 'extension.html')


def locator(p, pdf, slide, note):
    label = LOC['locator'](p, pdf, slide, None)
    if m := re.match(r'附图 ([12]) 未印页码', note):
        return label.replace(f'印刷第 {p} 页', f'附图 {m[1]} · 册内序号 {p}')
    if '未印页码' in note or '图面上不可辨' in note:
        kind = '目录与邻页定位' if '目录' in note else '相邻定位'
        return label.replace('印刷第', kind + '第')
    return label


def select():
    topics, bank = VERIFY['catalog']()
    pages = VERIFY['read'](VERIFY['INDEX'])
    pairs = defaultdict(list)
    for t, i, e, grade in VERIFY['junior'](topics):
        ids = e.get('diagnostic_questions')
        if not ids:
            continue
        ref = e['reference']
        page = pages[ref]
        if (len(ids) != 2 or any(bank[q]['topic'] != t['id'] for q in ids)
                or bank[ids[0]].get('transfer') or not bank[ids[1]].get('transfer')
                or not e.get('unit') or not e.get('chapter')):
            raise ValueError(f"地理题对或单元不符 {t['id']} / {i}")
        scan = ref if '/image/' in ref else page['scan']
        slide = int(VERIFY['IMAGE'].fullmatch(scan)[4])
        p, pdf, note = page['printed'], page['pdf'], page.get('note', '')
        if '未印页码' in note or '图面上不可辨' in note:
            # Preserve mentions of actual printed neighbours after the opening locator.
            e = dict(e, location=re.sub(r'^(学生书|教材)?印刷第', r'\1书中页序第', e['location']))
        pairs[tuple(ids)].append(dict(e, index=i, topic=t['id'], title=t['title'], topic_grade=t['grade'],
            grade=grade, printed=p, pdf=pdf, image=slide, url=page['url'], scan=scan,
            extra_scan=page.get('scan'), page=locator(p, pdf, slide, note), comparison=note))
    if (sum(map(len, pairs.values())), len(pairs), len({q for pair in pairs for q in pair})) != (1654, 1595, 3186):
        raise ValueError('地理配题登记、题组或题号数不符')
    return pairs, bank, VERIFY['read'](VERIFY['CONTENT'] / 'standards/geography.json')


def collect():
    pairs, bank, rules = select()
    rows = [['题组', '是否主入口', '学科', '教材', '册次', '用书年级', '知识点主年级', '知识点编号',
             '知识点', '登记索引', '单元', '章节', '书中页序', 'PDF 页', '国家平台图号', '原页说明',
             '书影', '整册对应页', '基础题', '迁移题', '配题原件', '定位依据', '核对说明', '更新书影']]
    order = READER['PREV']['order']
    groups = []
    ordered = sorted((sorted(es, key=order) for es in pairs.values()), key=lambda es: order(es[0]))
    for n, entries in enumerate(ordered, 1):
        code = f'G{n:04d}'
        first = entries[0]
        ids = first['diagnostic_questions']
        readings, places = [], {}
        for r in entries:
            ref, grade = r['reference'], r['grade']
            rows.append([code, '是' if not readings else '否', '地理', r['name'], r['volume'], grade,
                         r['topic_grade'], r['topic'], r['title'], r['index'], r['unit'], r['chapter'],
                         r['printed'], r['pdf'], r['image'], r['location'], r['scan'], r['url'],
                         *ids, ref, '附图序号' if r['page'].startswith('附图') else r['page'].split('第', 1)[0],
                         r['comparison'], r['extra_scan'] if r['extra_scan'] != r['scan'] else ''])
            site = (r['name'], r['volume'], ref, grade)
            places.setdefault(site, dict(volume=r['volume'] + ' · ' + r['name'], page=r['page'],
                                         grade=grade, end=grade, unit=r['unit'], chapter=r['chapter'],
                                         pos=len(readings)))
            links = []
            if r['url'] and r['url'] != ref:
                links.append(dict(label=f"整册 PDF 第 {r['pdf']} 页", url=r['url']))
            if r['scan'] and r['scan'] != ref:
                links.append(dict(label=f"国家平台第 {r['image']} 图", url=r['scan']))
            if r['extra_scan'] and r['extra_scan'] != r['scan']:
                links.append(dict(label=f"国家平台更新版第 {r['image']} 图", url=r['extra_scan']))
            if r.get('reader') and r['reader'] not in (ref, r['url'], r['scan']):
                links.append(dict(label='阅读入口', url=r['reader']))
            readings.append(dict(chapter=r['unit'], heading=r['chapter'], page=r['page'], previous='',
                                 index=r['index'], scope='direct', note=r['location'], reason=r['comparison'],
                                 reference=ref, kind='原页说明', links=links))
        groups.append(dict(id=code, subject='地理', topic=first['topic'], title=first['title'],
                           topic_grade=first['topic_grade'], index=first['index'], reference=first['reference'],
                           alias='', readings=readings, places=list(places.values()), **next(iter(places.values())),
                           standards=LOC['align'](rules, first['topic'], ids),
                           questions=[BASE['exercise'](bank[q]) for q in ids]))
    return groups, rows


def render(groups, role):
    html = READER['render'](groups, role).decode()
    if role == 'teacher':
        html = html.replace('</h1>', '</h1><a href="teacher/extension.html">从课本到野外 · 26 组高三对读</a>', 1)
    return (html.replace(READER['TITLE'], TITLE, 2).replace('R794', 'R796', 2)
            .replace('“P0001”', '“G0001”').replace('图号或题组编号', '图号、附图或题组编号')).encode()


def reader_js():
    js = READER['reader_js']().decode()
    return (js.replace("query === '物理'", "query === '地理'")
            .replace("if(n===8 || n===9) grade.add", "if(n>=6 && n<=8) grade.add")
            .replace("const fields = [g.id,", "const fields = [row.page.startsWith('附图') ? row.page : '', g.id,")
            .replace("const page = /^(", """const appendix = /^(附图|册内序号)([0-9]+)$/.exec(query);
    if (appendix) return normalized(item.row.page).split('·').includes(query);
    const page = /^(""")).encode()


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
    for name in ('books.csv', 'folios.csv', 'contents.json', 'field.md', 'field.json', 'reports.md', 'reports.json'):
        files['teacher/' + name] = (HERE / name).read_bytes()
    files.update({'teacher/' + name: data for name, data in EXTRA['documents'](VERIFY, groups, BASE).items()})
    return files


def published(files, name):
    return files['teacher/' + name] if name.startswith('extension.') else files[name]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true', help='更新交接表和离线包')
    args = parser.parse_args()
    files = documents()
    if args.write:
        for name in TABLES:
            (HERE / name).write_bytes(published(files, name))
        with ZipFile(PACK, 'w') as archive:
            for name, data in sorted(files.items()):
                entry = ZipInfo(name)
                entry.create_system = 3
                entry.external_attr = 0o100644 << 16
                archive.writestr(entry, data, compress_type=ZIP_DEFLATED)
    with ZipFile(PACK) as archive:
        if archive.namelist() != sorted(files) or any(archive.read(k) != v for k, v in files.items()):
            raise ValueError('离线包与地理原件不符')
    if any((HERE / name).read_bytes() != published(files, name) for name in TABLES):
        raise ValueError('交接表与离线包不一致')
    print('R796 · 1654 处地理配题登记、1595 组练习、3186 道不同题目')


if __name__ == '__main__':
    main()
