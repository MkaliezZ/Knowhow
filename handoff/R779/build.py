"""Build the seven geography electives and the cross-subject air-quality activity."""
import argparse
from html import escape
from pathlib import Path
import re
from runpy import run_path
from string import Template
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

HERE = Path(__file__).resolve().parent
BASE = HERE.parent / 'R777'
CONTENT = HERE.parents[1] / 'content'
GEO = run_path(str(BASE / 'build.py'))
read, link, sheet = (GEO[k] for k in ('read', 'link', 'sheet'))
PACK = HERE / 'Knowhow-R779-handoff.zip'
TABLES = ('review.csv', 'practice.csv', 'images.csv', 'remaining.csv')


def scans():
    old = read(BASE / 'scans.json')
    current = read(HERE / 'scans.json')
    if len(current) != 202 or len({r['reader'] for r in current}) != 202:
        raise ValueError('Each of the 202 images needs its own reader')
    for row, previous in zip(current, old, strict=True):
        for k in ('book', 'image', 'reference', 'image_sha256', 'reader', 'reader_sha256', 'verified_in'):
            if previous[k] is not None and previous[k] != row[k]:
                raise ValueError(f"Unrelated change in {row['reference']} ({k})")
        row['placements'] = previous['placements']
    return current


def related(where):
    m = re.search(r'电子书影第([0-9、]+)页', where)
    return [int(n) for n in m[1].split('、')[1:]] if m else []


def image_table(scans, rows, *, extra_rows=None):
    images = {(s['book'], s['image']): s for s in scans}
    if extra_rows is None:
        extra_rows = read(HERE / 'extra.json')
    extra = {(r['book'], r['image']): r for r in extra_rows}
    cited = {(r[0], n) for r in rows for n in related(r[6])}
    if cited - images.keys() != extra.keys() or len(extra) != len(extra_rows) or len(images) + len(extra) != 258:
        raise ValueError('Missing, duplicated or unused secondary image')
    all_images = images | extra
    table = [['选修册', '书影编号', '用途', '印刷页', '页脚位置', '页脚章或节', '原图', '图像SHA256', '阅读页']]
    for (b, n), r in sorted(all_images.items()):
        if (not r['image_sha256'] or bool(r['printed']) != bool(r['footer'])
                or bool(r['printed']) != bool(r['position'])):
            raise ValueError(f'Incomplete evidence for book {b}, scan {n}')
        table.append([b, n, '入口' if (b, n) in images else '补充', r['printed'], r['position'], r['footer'],
                      r['reference'], r['image_sha256'], r.get('reader')])

    def links(book, number, where):
        main = images[book, number]
        caption = ''
        if main['printed']:
            caption = f"<p>页脚{main['position']}　{escape(main['footer'])}　{main['printed']}</p>"
        for n in related(where):
            r = all_images[book, n]
            label = f"　印刷第{r['printed']}页" if r['printed'] else '　未见页码'
            caption += '　' + link(r['reference'], f'另见书影 {n}{label}')
        return caption

    return sheet(table), links


def air_activity():
    page, = read(HERE / 'pages.json')
    d = read(CONTENT / 'subjects/politics.json')
    t, = [t for t in d['topics'] if t['id'] == page['topic']]
    entry = t['editions'][page['index']]
    pair = page['questions']
    if (entry['diagnostic_questions'] != pair or page['printed'] != 39 or page['leaf'] != 2
            or any(entry[k] != page[k] for k in ('grade', 'volume', 'name', 'chapter', 'location', 'reference', 'reader'))):
        raise ValueError('The printed IMF article or question order changed')
    bank = {q['id']: q for q in d['questions']}
    c, = [c for c in read(CONTENT / 'standards/politics.json')[page['standard']]
          if c['section'] == page['section'] and t['id'] in c['topics'] and set(pair) <= set(c['questions'])]
    sources = '　'.join([link(page['reader'], 'IMF 汇编原文'), link(page['reference'], '印刷第39页 · PDF第2页'),
                         link(c['reference'], page['section'])])
    template = Template((HERE / 'air.html.in').read_text(encoding='utf-8'))
    render = GEO['exercise']
    files = {}
    for teacher, name in [(True, 'air.html'), (False, 'student/air.html')]:
        questions = ''.join(render('V079', bank[k], teacher, {k: [(page['standard'], c)]}) for k in pair)
        files[name] = template.substitute(questions=questions, references=sources if teacher else '').encode()
    return files, [bank[k] for k in pair], [(page['standard'], c)]


def documents():
    current = scans()
    rows, groups, clauses = GEO['records'](current)
    # Some unpaired reading notes use the 2025 curriculum unit as their section.
    # Retain the historical volume in its own column and label the unit explicitly.
    for row in rows:
        if row[5].startswith('选修'):
            if row[7] or row[5] != {5: '选修3 自然灾害与防治', 7: '选修8 地理信息技术应用'}.get(row[0]):
                raise ValueError(f'Unexpected curriculum unit for {row[8]}')
            row[5] = '课标单元（2025 年修订） · ' + row[5]
    files, qs, matches = air_activity()
    for q in qs:
        clauses[q['id']] = matches
    topic = read(HERE / 'pages.json')[0]
    air = dict(code='V079', qs=qs, topic=topic)
    files.update(GEO['tables'](rows, groups + [air], clauses))
    files['images.csv'], links = image_table(current, rows)
    guide = ('选修册号取自历史教材，课标单元号按 2025 年修订版另列。七册有 202 张入口书影、56 张补充书影。搜“页脚左下”或“页脚右下”可找有印刷页码的入口。'
             '同一张图可对应多个知识点。选择“另见书影”单独核对多图说明。'
             + link('images.csv', '下载全部书影索引') + '　<a href="air.html">风向与受益范围</a>')
    files['sources.html'] = GEO['sources'](rows, release='R779', guide=guide, other_links=links)
    for name, teacher in [('index.html', True), ('student/index.html', False)]:
        files[name] = GEO['workbook'](groups, clauses, teacher, release='R779', air=True)
    old = read(HERE.parent / 'R778/remaining.json')
    gaps = read(HERE / 'remaining.json')
    if gaps != [r for r in old if r['id'] != 'V079'] or len(gaps) != 144:
        raise ValueError('Only V079 gained a page pair in the originally registered volume')
    fields = ('id', 'subject', 'edition', 'volume', 'topic', 'status', 'reason', 'reference')
    files['remaining.csv'] = sheet([['登记号', '学科', '版本', '册次', '知识点编号', '原登记状态', '待核理由', '原登记链接'],
                                    *[[r[k] for k in fields] for r in gaps]])
    for name in ['scans.json', 'extra.json', 'imf.json', 'pages.json']:
        files['teacher/' + name] = (HERE / name).read_bytes()
    return files


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    files = documents()
    if parser.parse_args().write:
        for name in TABLES:
            (HERE / name).write_bytes(files[name])
        with ZipFile(PACK, 'w') as archive:
            for name in sorted(files):
                entry = ZipInfo(name)
                entry.create_system = 3
                entry.external_attr = 0o100644 << 16
                archive.writestr(entry, files[name], compress_type=ZIP_DEFLATED)
    with ZipFile(PACK) as archive:
        if archive.namelist() != sorted(files) or any(archive.read(k) != v for k, v in files.items()):
            raise ValueError('Workbook differs from current curriculum or evidence')
    if any((HERE / name).read_bytes() != files[name] for name in TABLES):
        raise ValueError('Published tables differ from the workbook')
    print('R779 OK · 202 entry scans, 56 secondary scans, 196 geography pairs and one IMF pair')


if __name__ == '__main__':
    main()
