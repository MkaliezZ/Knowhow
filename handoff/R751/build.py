"""Build or verify the R751 offline science workbook and the source ledger."""
import argparse
from html import escape
from pathlib import Path
from runpy import run_path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED


HERE = Path(__file__).resolve().parent
PREV = HERE.parent / 'R750'
PACK = HERE / 'Knowhow-R751-handoff.zip'
BASE = run_path(str(HERE.parent / 'R749/build.py'))
TABLES = run_path(str(HERE.parent / 'R749/tables.py'))
WEB, read, sheet = BASE['WEB'], BASE['read'], BASE['sheet']
index = TABLES['index']
link = WEB['link']


def load(name):
    return read(HERE / (name + '.json'))


def ledger(groups):
    before = read(HERE.parent / 'R749/remaining.json')
    pending = load('remaining')
    if len(before) != 201 or pending != [p for p in before if p['id'] != 'V132']:
        raise ValueError('R751 resolves only the Ecology article')
    with ZipFile(PREV / 'Knowhow-R750-handoff.zip') as archive:
        header, *rows = TABLES['previous_rows'](archive, 'teacher/originals.csv')
    old = index(before)
    if len(rows) != 227 or {r[0] for r in rows if not r[10]} != old.keys() or not groups.keys() <= old.keys():
        raise ValueError('Source ledger and earlier gaps disagree')
    for row in rows:
        code = row[0]
        if code not in groups:
            continue
        p = groups[code]
        same = [p['name'], p['volume']] == row[2:4]
        if (same != (code == 'V132') or row[12] or [p['subject'], p['topic']] != [row[1], row[4]]
                or p['reference'] != p['sources'][0]['url'] or row[8] != old[code]['reference']):
            raise ValueError('Wrong source for ' + code)
        if same:
            row[5:8] = ['已配同页题组', p['printed'], p['location']]
            row[9:12] = [p['reference'], 'R751', p['leaf']]
        else:
            row[12:] = [p['name'], p['volume'], p['printed'], p['reference'], 'R751', p['location']]
    return sheet([header, *rows])


def evidence(p):
    proof = load('evidence')
    a, correction = proof['abstract'], proof['erratum']
    if (p['sources'][0]['sha256'] != proof['pdf_sha256'] or not a['identical']
            or not correction['abstract_verified'] or correction['printed_page_verified']):
        raise ValueError('Incorrect article or correction evidence')
    return f"""<aside><h3>如何核到原刊第 {a['printed']} 页</h3>
<p>{escape(proof['title'])} · <i>Ecology</i> {proof['volume']}({proof['issue']})，
{proof['year']}，{proof['first']}–{proof['last']}。</p>
<p>刊本共 {proof['pages']} 页。首页摘要与 Europe PMC 对照，规范化后 {a['length']} 个字符一致。
页码来自期刊版面。索引网页不单独计页。期刊全文可能需要订阅。</p>
<p>勘误摘要涉及两位作者同等贡献的致谢说明，未独立核对勘误版面。
课堂数字是为了比较不同指标而设，不能当作论文实测数据。</p>
<p>{link(proof['publisher'], '原刊 DOI')}　{link(p['reader'], '查询原摘要')}　
{link(p['sources'][3]['url'], '勘误记录')}　{link(p['sources'][4]['url'], '勘误摘要索引')}</p></aside>"""


def documents():
    routes = load('routes')
    pages, bank = BASE['selections'](originals=load('pages'), alternatives=load('alternates'), paths=routes)
    groups = index(pages)
    if groups.keys() != {'V031', 'V032', 'V033', 'V057', 'V132'}:
        raise ValueError('Expected exactly five R751 groups')
    for p in pages:
        p['role'] = {'V132': '原刊摘要', 'V033': '另册技术问答', 'V057': '另册报告'}.get(p['id'], '另册课程讲义')
    files = BASE['teacher_files'](pages, bank, comparisons=[])
    files['teacher/originals.csv'] = ledger(groups)
    files['teacher/routes.csv'] = TABLES['route_table'](groups, routes).encode()
    files.update(run_path(str(PREV / 'review.py'))['documents'](
        routes, edition='R751', group_count=5, question_count=20))
    student = WEB['student'](pages, bank).replace('R746', 'R751')
    files['student/index.html'] = student.replace(
        '<h1>分册练习</h1>', '<h1>分册练习</h1><p><a href="review.html">另选同科与跨科复习题</a></p>').encode()
    articles = []
    for p in pages:
        html = WEB['article'](p, [bank[q] for q in p['questions']])
        anchor = f"""<a href="student/review.html#{p['id']}">打开本组复习卷</a>"""
        html = html.replace('关联复习 · 在库题号', '关联复习　' + anchor)
        if p['id'] == 'V132':
            html = html.replace('</details>', evidence(p) + '</details>')
        articles.append(html)
    template = (HERE.parent / 'R748/teacher.html.in').read_text(encoding='utf-8')
    nav = ('<a href="student/index.html">学生主练</a>　<a href="student/review.html">学生复习</a>　'
           '<a href="teacher/review-answers.csv" download>复习答案</a>　'
           '<a href="teacher/originals.csv" download>原册核查</a>')
    files['index.html'] = (template.replace('R748', 'R751').replace('科学、物理与生物', '高中生物、化学与地理')
                           .replace('<!--INTRO-->', 'V132 以原刊摘要核页。其余四组各按另册选练。每组可接着复习同科或跨科题。')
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
            raise ValueError('Stale or incomplete R751 workbook')
    if (HERE / 'review.csv').read_bytes() != files['review.csv']:
        raise ValueError('Public review table is stale')
    print('R751 OK · 5 pairs, 10 review pairs')


if __name__ == '__main__':
    main()
