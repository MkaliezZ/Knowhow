"""Build or verify the R755 offline science and computing workbook and the source ledger."""
import argparse
from html import escape
from pathlib import Path
from runpy import run_path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED


HERE = Path(__file__).resolve().parent
PREV = HERE.parent / 'R754'
PACK = HERE / 'Knowhow-R755-handoff.zip'
BASE = run_path(str(HERE.parent / 'R749/build.py'))
TABLES = run_path(str(HERE.parent / 'R749/tables.py'))
WEB, read, sheet = BASE['WEB'], BASE['read'], BASE['sheet']
index = TABLES['index']


def load(name):
    return read(HERE / (name + '.json'))


PUBLIC = {'review.csv': 'review.csv', 'source-check.csv': 'teacher/source-check.csv'}


def source_tables(groups):
    pending = index(read(PREV / 'remaining.json'))
    audit = index(load('originals'))
    with ZipFile(PREV / 'Knowhow-R754-handoff.zip') as archive:
        header, *rows = TABLES['previous_rows'](archive, 'teacher/originals.csv')
    if (len(rows) != 227 or {r[0] for r in rows if not r[10]} != pending.keys()
            or audit.keys() != groups.keys() or not groups.keys() <= pending.keys()):
        raise ValueError('Source ledger mismatch')
    checks = ['组号 学科 原登记版本 原册 知识点编号 原登记链接 原件核查位置 原件核查结果 原链接文件SHA-256 另册版本 另册册次 另册印刷页 另册原页'.split()]
    for row in rows:
        code = row[0]
        if code not in groups:
            continue
        p, prev, a = groups[code], pending[code], audit[code]
        if (row[10] or row[12] or row[4] != p['topic'] or row[4] != a['topic']
                or row[8] != prev['reference'] or row[8] != a['reference']
                or row[2:4] == [p['name'], p['volume']] or p['reference'] != p['sources'][0]['url']):
            raise ValueError('Unexpected or already assigned source for ' + code)
        row[12:] = [p['name'], p['volume'], p['printed'], p['reference'], 'R755', p['location']]
        checks.append([*row[:5], row[8], a['locator'], a['result'], a['sha256'], *row[12:16]])
    return sheet([header, *rows]), sheet(checks)


def documents():
    routes = run_path(str(HERE / 'routes.py'))['build']()
    if routes != load('routes'):
        raise ValueError('R755 review routes are stale')
    pages, bank = BASE['selections'](originals=[], alternatives=load('alternates'), paths=routes)
    groups = index(pages)
    for p in pages:
        p['role'] = {'V201': '儿童科普读本', 'V030': '研究报告摘要', 'V142': '公众读本',
                     'V046': '期刊论文', 'V047': '期刊论文'}.get(p['id'], '另册教材')
    files = BASE['teacher_files'](pages, bank, comparisons=[])
    for stem in ('tower', 'air'):
        files[stem + '.html'] = run_path(str(HERE / (stem + '.py')))['render']()
    files['teacher/originals.csv'], files['teacher/source-check.csv'] = source_tables(groups)
    files['teacher/routes.csv'] = TABLES['route_table'](groups, routes).encode()
    files.update(run_path(str(HERE.parent / 'R750/review.py'))['documents'](
        routes, edition='R755', group_count=10, question_count=20))
    student = WEB['student'](pages, bank).replace('R746', 'R755')
    files['student/index.html'] = student.replace(
        '<h1>分册练习</h1>', '<h1>分册练习</h1><p><a href="review.html">另选同科与跨科复习题</a></p>').encode()
    articles = []
    for p in pages:
        html = WEB['article'](p, [bank[q] for q in p['questions']])
        anchor = f"""<a href="student/review.html#{p['id']}">打开本组复习卷</a>"""
        html = html.replace('关联复习 · 在库题号', '关联复习　' + anchor)
        link = ''
        if p['id'] == 'V022':
            link = '　<a href="tower.html">演示汉诺塔</a>'
        elif p['id'] in ('V046', 'V047'):
            link = '　<a href="air.html">比较北京减排情景</a>'
        note = '<aside><h3>核对版本</h3><p>' + escape(p['cover']) + link + '</p></aside>'
        articles.append(html.replace('</details>', note + '</details>'))
    template = run_path(str(HERE.parent / 'R753/build.py'))['teacher_template']()
    nav = ('<a href="student/index.html">学生主练</a>　<a href="student/review.html">学生复习</a>　'
           '<a href="teacher/review-answers.csv" download>复习答案</a>　'
           '<a href="teacher/originals.csv" download>原册核查总表</a>　'
           '<a href="teacher/source-check.csv" download>本轮原件对照</a>　'
           '<a href="tower.html">演示汉诺塔</a>　<a href="air.html">比较北京减排情景</a>')
    intro = '10 组练习采用另册教材、读本和论文。印刷页只对应各组所列版本。原登记依据和限制见本轮原件对照表。'
    files['index.html'] = (template.replace('R748', 'R755').replace('科学、物理与生物', '科学、信息科技、化学、生物与地理')
                           .replace('<!--INTRO-->', intro).replace('<!--NAV-->', nav)
                           .replace('<!--ROWS-->', '\n'.join(articles)).encode())
    return files


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    args = parser.parse_args()
    files = documents()
    if args.write:
        for name, key in PUBLIC.items():
            (HERE / name).write_bytes(files[key])
        with ZipFile(PACK, 'w') as archive:
            for name in sorted(files):
                info = ZipInfo(name)
                info.create_system = 3
                info.external_attr = 0o100644 << 16
                archive.writestr(info, files[name], compress_type=ZIP_DEFLATED)
    with ZipFile(PACK) as archive:
        if archive.namelist() != sorted(files) or any(archive.read(k) != v for k, v in files.items()):
            raise ValueError('Stale or incomplete R755 workbook')
    for name, key in PUBLIC.items():
        if (HERE / name).read_bytes() != files[key]:
            raise ValueError('Stale public table ' + name)
    print('R755 OK · 10 alternate pairs, 10 review pairs, 10 original checks')


if __name__ == '__main__':
    main()
