"""Build the chemistry, physics and science classroom packet from the two topic stores."""
import argparse
from collections import defaultdict
import csv
import io
from pathlib import Path
import re
from runpy import run_path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo


HERE = Path(__file__).resolve().parent
VERIFY = run_path(str(HERE / 'verify.py'))
LAST = run_path(str(HERE.parent / 'R794/build.py'))
LOC, BASE = LAST['LOC'], LAST['BASE']
PACK = HERE / 'Knowhow-R795-handoff.zip'
TITLE = '初中化学与物理、科学原页选练'
CODES = {'化学': 'C', '物理': 'P', '科学': 'S'}
TABLES = LAST['TABLES']


def select(chemistry, shared):
    catalog, bank = VERIFY['catalog']()
    subjects = VERIFY['SUBJECTS']
    pages = {subjects[k]: values for k, values in dict(shared, chemistry=chemistry).items()}
    rules = {subject: BASE['read'](VERIFY['CONTENT'] / f'standards/{stem}.json')
             for stem, subject in subjects.items()}
    pairs = defaultdict(list)
    placements = 0
    for topic, index, entry, grade in VERIFY['junior'](catalog):
        ids = entry.get('diagnostic_questions')
        if not ids:
            continue
        placements += 1
        item = catalog[topic]
        subject = item['subject']
        ref = entry['reference']
        page = pages[subject][ref]
        url, pdf, printed = page['url'], page['pdf'], page['printed']
        scan = ref if '/image/' in ref else page.get('scan') or ''
        slide = re.search(r'/image/(\d+)\.jpg$', scan)
        image = int(slide[1]) if slide else None
        note = page.get('note') or ''
        label = LOC['locator'](printed, pdf, image, None)
        if re.search('未印页码|图面上不可辨', note):
            tag = '目录与邻页定位' if '目录' in note else '相邻定位'
            label = label.replace('印刷第', tag + '第')
        if (len(ids) not in (2, 4) or len(ids) != len(set(ids))
                or any(bank[q]['topic'] != topic for q in ids)
                or [bool(bank[q].get('transfer')) for q in ids] != [False, True] * (len(ids) // 2)):
            raise ValueError(f'题目顺序或归属不符 {topic} / {index}')
        # Four-question registrations offer two adjacent basic/transfer pairs.
        # Retain the original index and full online selection in the audit table.
        for pos in range(0, len(ids), 2):
            pair = tuple(ids[pos:pos + 2])
            pairs[pair].append(dict(entry, index=index, topic=topic, title=item['title'], subject=subject,
                topic_grade=item['grade'], grade=grade, printed=printed, pdf=pdf, image=image, url=url,
                page=label, comparison=note, scan=scan, part=pos // 2 + 1))
    if (placements, sum(map(len, pairs.values())), len(pairs), len({q for pair in pairs for q in pair})) != (1433, 1447, 1133, 2258):
        raise ValueError('登记、题位、题组或题号数不符')
    return pairs, bank, rules


def collect():
    pairs, bank, rules = select(BASE['read'](VERIFY['INDEX']), BASE['read'](VERIFY['CORE']))
    rows = [['题组', '是否主入口', '学科', '教材', '册次', '用书年级', '知识点主年级', '知识点编号',
             '知识点', '登记索引', '单元', '章节', '书中页', 'PDF 页', '国家平台图号', '原页说明',
             '书影', '整册对应页', '基础题', '迁移题', '配题原件', '定位依据', '核对说明', '原登记内组序', '原登记题号']]
    groups, counts = [], defaultdict(int)
    order = LAST['PREV']['order']
    ordered = sorted(((ids, sorted(rs, key=order)) for ids, rs in pairs.items()),
                     key=lambda x: (CODES[x[1][0]['subject']], order(x[1][0]), x[1][0]['part']))
    for ids, entries in ordered:
        first = entries[0]
        subject = first['subject']
        counts[subject] += 1
        # Continue the physics sequence after R794.
        code = CODES[subject] + f"{counts[subject] + (1641 if subject == '物理' else 0):04d}"
        readings, places = [], {}
        for r in entries:
            ref, grade = r['reference'], r['grade']
            rows.append([code, '是' if not readings else '否', subject, r['name'], r['volume'], grade,
                         r['topic_grade'], r['topic'], r['title'], r['index'], r['unit'], r['chapter'],
                         r['printed'], r['pdf'], r['image'], r['location'], r['scan'], r['url'], *ids, ref,
                         r['page'].split('第', 1)[0], r['comparison'], r['part'], ' | '.join(r['diagnostic_questions'])])
            site = (r['name'], r['volume'], ref, grade)
            places.setdefault(site, dict(volume=r['volume'] + ' · ' + r['name'], page=r['page'],
                                         grade=grade, end=grade, unit=r['unit'], chapter=r['chapter'],
                                         pos=len(readings)))
            links = []
            for label, url in ((f"整册 PDF 第 {r['pdf']} 页", r['url']),
                               (f"国家平台第 {r['image']} 图", r['scan']), ('阅读入口', r.get('reader'))):
                if url and url != ref and not any(link['url'] == url for link in links):
                    links.append(dict(label=label, url=url))
            readings.append(dict(chapter=r['unit'], heading=r['chapter'], page=r['page'], previous='',
                                 index=r['index'], scope='direct', note=r['location'], reason=r['comparison'],
                                 reference=ref, kind='原页说明', links=links))
        groups.append(dict(id=code, subject=subject, topic=first['topic'], title=first['title'],
                           topic_grade=first['topic_grade'], index=first['index'], reference=first['reference'],
                           alias='', readings=readings, places=list(places.values()), **next(iter(places.values())),
                           standards=LOC['align'](rules[subject], first['topic'], ids),
                           questions=[BASE['exercise'](bank[q]) for q in ids]))
    return groups, rows


def render(groups, role):
    html = LAST['render'](groups, role).decode()
    return (html.replace(LAST['TITLE'], TITLE, 2).replace('R794', 'R795', 2)
            .replace('“P0001”', '“C0001”')).encode()


def reader_js():
    js = LAST['reader_js']().decode()
    return (js.replace("if (query === '物理') return true;",
                       "if (['化学','物理','科学'].includes(query)) return item.row.subject === query;")
            .replace("if(n===8 || n===9) grade.add", "if(index.some(x => x.row.grade===n)) grade.add")
            .replace("row.reference.includes('/image/') ? '打开平台书影' : '打开 PDF 原页'",
                     "row.reference.includes('/image/') ? '打开平台书影' : row.reference.includes('#page=') ? '打开 PDF 原页' : '打开教材原页'")).encode()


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
    with ZipFile(LAST['PACK']) as archive:
        files['reader.css'] = archive.read('reader.css')
    for name in ('books.csv', 'folios.csv', 'physics.csv', 'primary.csv'):
        files['teacher/' + name] = (HERE / name).read_bytes()
    return files


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true', help='更新交接表和离线包')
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
            raise ValueError('离线包与化学、物理、科学原件不符')
    if any((HERE / name).read_bytes() != files[name] for name in TABLES):
        raise ValueError('交接表与离线包不一致')
    print('R795 · 1433 个配题入口、1133 组练习、2258 道不同题目')


if __name__ == '__main__':
    main()
