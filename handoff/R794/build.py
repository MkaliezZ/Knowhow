"""Build or verify the two offline editions of the grade 8–9 physics reader."""
import argparse
from collections import defaultdict
import csv
import io
from pathlib import Path
import re
from runpy import run_path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

HERE = Path(__file__).resolve().parent
PACK = HERE / 'Knowhow-R794-handoff.zip'
PAGES = HERE.parents[1] / 'content/textbooks/physics-pages.json'
PREV = run_path(str(HERE.parent / 'R793/build.py'))
BASE, LOC = PREV['BASE'], PREV['LOC']
TABLES = PREV['TABLES']
TITLE = '八、九年级物理原页选练'


def select(pages):
    topics, bank, rules = BASE['curriculum']('physics')
    pairs = defaultdict(list)
    for topic, item in topics.items():
        for index, e in enumerate(item.get('editions', [])):
            ids = e.get('diagnostic_questions')
            grade = e.get('grade', item['grade'])
            if not ids or grade not in (8, 9):
                continue
            if (item['subject'] != '物理' or any(bank[q]['topic'] != topic for q in ids)
                    or [bool(bank[q].get('transfer')) for q in ids] != [False, True]):
                raise ValueError(f'题组错配 {topic} / {index}')
            ref = e['reference']
            page = pages[ref]
            printed, pdf, url = page['printed'], page['pdf'], page['url']
            scan = ref if '/image/' in ref else page.get('scan') or ''
            image = re.search(r'/image/(\d+)\.jpg$', scan)
            image = int(image[1]) if image else None
            if (not printed or bool(pdf) != bool(url) or (not image and not url)
                    or (scan and (not image or not scan.startswith('https://')))
                    or (url and not (url.startswith('https://') and url.endswith(f'#page={pdf}')))):
                raise ValueError(f'定位与原页不符 {ref}')
            label = LOC['locator'](printed, pdf, image, None)
            note = page.get('note') or ''
            if '目录' in note and re.search(r'未印页码|图面上不可辨', note):
                label = label.replace('印刷第', '目录与邻页定位第')
            elif re.search(r'未印页码|图面上不可辨', note):
                label = label.replace('印刷第', '相邻定位第')
            pairs[tuple(ids)].append(dict(e, index=index, topic=topic, title=item['title'],
                topic_grade=item['grade'], grade=grade, printed=printed, pdf=pdf, image=image, url=url,
                page=label, comparison=note, scan=scan, extra_scan=page.get('scan')))
    if (sum(map(len, pairs.values())), len(pairs), len({q for pair in pairs for q in pair})) != (1778, 1641, 3260):
        raise ValueError('物理配题入口、题组或题号数不符')
    return pairs, bank, rules


def collect():
    pairs, bank, rules = select(BASE['read'](PAGES))
    rows = [['题组', '是否主入口', '学科', '教材', '册次', '用书年级', '知识点主年级', '知识点编号',
             '知识点', '登记索引', '单元', '章节', '印刷页', 'PDF 页', '国家平台图号', '原页说明',
             '原书影', '整册对应页', '基础题', '迁移题', '配题原件', '定位依据', '核对说明']]
    order = PREV['order']
    groups = []
    ordered = sorted((sorted(es, key=order) for es in pairs.values()), key=lambda es: order(es[0]))
    for n, entries in enumerate(ordered, 1):
        code = f'P{n:04d}'
        first = entries[0]
        ids = first['diagnostic_questions']
        readings, places = [], {}
        for r in entries:
            ref, grade = r['reference'], r['grade']
            rows.append([code, '是' if not readings else '否', '物理', r['name'], r['volume'], grade,
                         r['topic_grade'], r['topic'], r['title'], r['index'], r['unit'], r['chapter'],
                         r['printed'], r['pdf'], r['image'], r['location'], r['scan'], r['url'],
                         *ids, ref, r['page'].split('第', 1)[0], r['comparison']])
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
        groups.append(dict(id=code, subject='物理', topic=first['topic'], title=first['title'],
                           topic_grade=first['topic_grade'], index=first['index'], reference=first['reference'],
                           alias='', readings=readings, places=list(places.values()), **next(iter(places.values())),
                           standards=LOC['align'](rules, first['topic'], ids),
                           questions=[BASE['exercise'](bank[q]) for q in ids]))
    return groups, rows


def render(groups, role):
    html = PREV['render'](groups, role).decode()
    return (html.replace(PREV['TITLE'], TITLE, 2).replace('R793', 'R794', 2)
            .replace('图号或 V 编号', '图号或题组编号').replace('“V020”', '“P0001”')).encode()


def reader_js():
    js = PREV['reader_js']().decode()
    return (js.replace("query === '信息科技'", "query === '物理'")
            .replace("row.page.includes('平台') ?", "row.reference.includes('/image/') ?")
            .replace('印刷|目录列|pdf', '印刷|目录与邻页定位|相邻定位|pdf')
            .replace("/^#?目录(?:列)?/, '目录列'", "/^#?目录(?:与邻页定位|列)?/, '目录与邻页定位'")
            .replace('if(n) grade.add', 'if(n===8 || n===9) grade.add')
            .replace("    if (/^V\\d{3}$/.test(id)) search.value=id;", '')).encode()


def documents():
    groups, readings = collect()
    files = LOC['tables'](groups, readings)
    # A topic-only match or a missing individual mapping must not claim a question ID.
    rules = list(csv.reader(io.StringIO(files['standards.csv'].decode('utf-8-sig'))))
    for row in rules[1:]:
        if not row[1]:
            row[-2:] = ['', '']
    files['standards.csv'] = BASE['sheet'](rules)
    files['index.html'] = render(groups, 'student')
    files['teacher.html'] = render(groups, 'teacher')
    files['reader.js'] = reader_js()
    files['reader.css'] = (BASE['HERE'] / 'reader.css').read_bytes() + b"""
.paper, #origin:empty {display:none}
#switch button {max-width:100%;margin-top:.5rem;white-space:normal;text-align:left;font-size:.9rem}
@media (min-width:53.01rem) {
  nav {grid-template-columns:minmax(7rem,.6fr) minmax(9rem,1.1fr) minmax(13rem,2fr) auto}
  .picker {grid-column:1/3}
  .step {grid-column:3/5}
}
@media (max-width:53rem) {nav label:nth-child(3) {grid-column:1/-1}}
@media print {
  #switch {display:none}
  .paper {display:inline}
  .option {padding-block:.33mm}
  aside p.note, #standards {font-size:9pt}
  figure svg {max-height:30mm}
  #standards .entry:nth-of-type(n+4) {display:none}
}
"""
    for name in ('books.csv', 'folios.csv'):
        files['teacher/' + name] = (HERE / name).read_bytes()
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
            raise ValueError('离线练习包与现有物理题组不符')
    if any((HERE / name).read_bytes() != files[name] for name in TABLES):
        raise ValueError('交接表与练习包不一致')
    print('R794 · 已复核八、九年级物理 1778 条配题登记、1641 组练习与 3260 道不同题目')


if __name__ == '__main__':
    main()
