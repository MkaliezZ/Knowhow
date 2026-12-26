"""Build or verify the R752 offline geography workbook and the source ledger."""
import argparse
from pathlib import Path
from runpy import run_path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED


HERE = Path(__file__).resolve().parent
PREV = HERE.parent / 'R751'
PACK = HERE / 'Knowhow-R752-handoff.zip'
BASE = run_path(str(HERE.parent / 'R749/build.py'))
TABLES = run_path(str(HERE.parent / 'R749/tables.py'))
WEB, read, sheet = BASE['WEB'], BASE['read'], BASE['sheet']
index = TABLES['index']
link = WEB['link']


def load(name):
    return read(HERE / (name + '.json'))


def ledger(groups):
    pending = index(read(PREV / 'remaining.json'))
    with ZipFile(PREV / 'Knowhow-R751-handoff.zip') as archive:
        header, *rows = TABLES['previous_rows'](archive, 'teacher/originals.csv')
    if len(rows) != 227 or {r[0] for r in rows if not r[10]} != pending.keys():
        raise ValueError('R751 source ledger mismatch')
    for row in rows:
        code = row[0]
        if code not in groups:
            continue
        p = groups[code]
        if (row[10] or row[12] or row[4] != p['topic'] or row[8] != pending[code]['reference']
                or row[2:4] == [p['name'], p['volume']] or p['reference'] != p['sources'][0]['url']):
            raise ValueError('Unexpected alternate edition for ' + code)
        row[12:] = [p['name'], p['volume'], p['printed'], p['reference'], 'R752', p['location']]
    return sheet([header, *rows])


def evidence(p):
    if p['id'] == 'V051':
        src = load('evidence')[0]['same_text']['source']
        return ('<aside><h3>同一段文字的两种定位</h3><p>科罗拉多州议会讲稿的'
                + link(src['url'], '第 37 文件页') + '保留了原网页的五类干旱截图。'
                '讲稿没有给这页标印刷页号。主练使用另一份报告第 6 页，时序由题设提供。</p></aside>')
    return ('<aside><h3>先核对调查范围</h3><p>跨水年网页汇总 94 个站。年报第 18 页只谈'
            '2003 水年 12 个站。两列极值须按站号配对，无法从极值单独推出出现时刻。</p></aside>')


def mobile_index():
    rows = [['组号', '原网页', '活动和源稿位置', '锁定版本的源稿', 'SHA-256']]
    pending = index(read(PREV / 'remaining.json'))
    for item in load('mobile')['rows']:
        source, = item['sources']
        code = item['id']
        if (pending[code]['reference'] != item['reference'] or source['printed'] is not None
                or source['pdf'] is not None or source['sha256'] != pending[code]['sources'][0]['sha256']):
            raise ValueError('Mobile CSP source mismatch for ' + code)
        rows.append([code, item['reference'], source['locator'], source['url'], source['sha256']])
    return sheet(rows)


def documents():
    routes = run_path(str(HERE / 'routes.py'))['build']()
    if routes != load('routes'):
        raise ValueError('R752 review routes are stale')
    pages, bank = BASE['selections'](originals=[], alternatives=load('alternates'), paths=routes)
    groups = index(pages)
    if groups.keys() != {'V051', 'V056'}:
        raise ValueError('Expected exactly two R752 groups')
    for p in pages:
        p['role'] = '另册报告' if p['id'] == 'V051' else '另册年报'
    files = BASE['teacher_files'](pages, bank, comparisons=[])
    files['teacher/mobile.csv'] = mobile_index()
    files['teacher/originals.csv'] = ledger(groups)
    files['teacher/routes.csv'] = TABLES['route_table'](groups, routes).encode()
    files.update(run_path(str(HERE.parent / 'R750/review.py'))['documents'](
        routes, edition='R752', group_count=2, question_count=6))
    student = WEB['student'](pages, bank).replace('R746', 'R752')
    files['student/index.html'] = student.replace(
        '<h1>分册练习</h1>', '<h1>分册练习</h1><p><a href="review.html">另选同科与跨科复习题</a></p>').encode()
    articles = []
    for p in pages:
        html = WEB['article'](p, [bank[q] for q in p['questions']])
        anchor = f"""<a href="student/review.html#{p['id']}">打开本组复习卷</a>"""
        html = html.replace('关联复习 · 在库题号', '关联复习　' + anchor)
        html = html.replace('</details>', evidence(p) + '</details>')
        articles.append(html)
    template = (HERE.parent / 'R748/teacher.html.in').read_text(encoding='utf-8')
    nav = ('<a href="student/index.html">学生主练</a>　<a href="student/review.html">学生复习</a>　'
           '<a href="teacher/review-answers.csv" download>复习答案</a>　'
           '<a href="teacher/originals.csv" download>原册核查</a>　<a href="teacher/mobile.csv" download>信息技术活动定位</a>')
    files['index.html'] = (template.replace('R748', 'R752').replace('科学、物理与生物', '高中地理 · 干旱和河流监测')
                           .replace('<!--INTRO-->', '两组按另册报告选练。V051 对比三个水分指标，V056 按站号核对极值。')
                           .replace('<!--NAV-->', nav).replace('<!--ROWS-->', '\n'.join(articles)).encode())
    return files


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    args = parser.parse_args()
    files = documents()
    if args.write:
        (HERE / 'review.csv').write_bytes(files['review.csv'])
        with ZipFile(PACK, 'w') as archive:
            for name in sorted(files):
                info = ZipInfo(name)
                info.create_system = 3
                info.external_attr = 0o100644 << 16
                archive.writestr(info, files[name], compress_type=ZIP_DEFLATED)
    with ZipFile(PACK) as archive:
        if archive.namelist() != sorted(files) or any(archive.read(k) != v for k, v in files.items()):
            raise ValueError('Stale or incomplete R752 workbook')
    if (HERE / 'review.csv').read_bytes() != files['review.csv']:
        raise ValueError('Public review table is stale')
    print('R752 OK · 2 pairs, 3 review pairs')


if __name__ == '__main__':
    main()
