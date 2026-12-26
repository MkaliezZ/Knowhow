"""Build or verify the R756 offline science, geography and politics workbook and the source ledger."""
import argparse
from html import escape
from pathlib import Path
from runpy import run_path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED


HERE = Path(__file__).resolve().parent
PREV = HERE.parent / 'R755'
PACK = HERE / 'Knowhow-R756-handoff.zip'
BASE = run_path(str(HERE.parent / 'R749/build.py'))
TABLES = run_path(str(HERE.parent / 'R749/tables.py'))
WEB, read, sheet = BASE['WEB'], BASE['read'], BASE['sheet']
index = TABLES['index']


def load(name):
    return read(HERE / (name + '.json'))


PUBLIC = {'review.csv': 'review.csv', 'science.csv': 'teacher/science.csv', 'source-check.csv': 'teacher/source-check.csv'}


def source_tables(groups):
    pending = index(read(HERE.parent / 'R754/remaining.json'))
    audit = index(load('originals'))
    with ZipFile(PREV / 'Knowhow-R755-handoff.zip') as archive:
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
        row[12:] = [p['name'], p['volume'], p['printed'], p['reference'], 'R756', p['location']]
        checks.append([*row[:5], row[8], a['locator'], a['result'], a['sha256'], *row[12:16]])
    return sheet([header, *rows]), sheet(checks)


def lessons(groups):
    items = index(load('lessons'))
    if items.keys() != {code for code, p in groups.items() if p['subject'] == '科学'}:
        raise ValueError('Science lessons and pairs differ')
    rows = ['组号 教材年级 建议复习年级 目标 导入 基础题追问 迁移题追问 观察要点 证据范围 题组说明 教材原页'.split()]
    for code, a in items.items():
        p = groups[code]
        if (any(a[k] != p[k] for k in ('topic', 'reference', 'questions', 'grade', 'topic_grade'))
                or a['review_grade'] != max(p['grade'], p['topic_grade'])):
            raise ValueError('Lesson no longer matches ' + code)
        rows.append([a[k] for k in ('id', 'grade', 'review_grade', 'goal', 'lead', 'basic',
                                   'transfer', 'check', 'boundary', 'prior', 'reference')])
    return items, sheet(rows)


def documents():
    routes = run_path(str(HERE / 'routes.py'))['build']()
    if routes != load('routes'):
        raise ValueError('R756 review routes are stale')
    pages, bank = BASE['selections'](originals=[], alternatives=load('alternates'), paths=routes)
    groups = index(pages)
    for p in pages:
        p['role'] = {'V036': '图谱', 'V055': '调查方法', 'V061': '实习案例', 'V078': '教育模块',
                     'V079': '文章汇编', 'V081': '教学刊物'}.get(
                         p['id'], '科学教材' if p['subject'] == '科学' else '报纸原版')
    files = BASE['teacher_files'](pages, bank, comparisons=[])
    plans, files['teacher/science.csv'] = lessons(groups)
    for stem in ('light', 'field'):
        files[stem + '.html'] = run_path(str(HERE / (stem + '.py')))['render']()
    files['teacher/originals.csv'], files['teacher/source-check.csv'] = source_tables(groups)
    files['teacher/routes.csv'] = TABLES['route_table'](groups, routes).encode()
    review = run_path(str(HERE.parent / 'R750/review.py'))
    files.update(review['documents'](routes, edition='R756', group_count=17, question_count=46))
    student = WEB['student'](pages, bank).replace('R746', 'R756')
    style = 'fieldset svg,article section svg{display:block;width:min(100%,320px);height:auto;margin:6px auto}'
    articles = []
    for p in pages:
        code = p['id']
        pair = [bank[q] for q in p['questions']]
        html = WEB['article'](p, pair)
        # Keep the same bank drawing in both copies. No hints or labels from the answer key.
        for pos, q in enumerate(pair):
            if q.get('figure'):
                plain = review['STUDENT']['_exercise'](code, pos, q)
                old_svg = WEB['WEB']['figure'](q['figure'])
                if student.count(plain) != 1 or html.count(old_svg) != 1:
                    raise ValueError('Missing drawing slot for ' + q['id'])
                student = student.replace(plain, review['exercise'](code, pos, q))
                html = html.replace(old_svg, review['figure_svg'](q['figure']).decode())
        if code == 'V039':
            # Two links in the same newspaper edition point to the article and contents.
            for src, label in zip(p['sources'][1:], ('报道全文', '同版目录'), strict=True):
                html = html.replace(WEB['link'](src['url'], '另见第10页'), WEB['link'](src['url'], label))
        anchor = f'<a href="student/review.html#{code}">打开本组复习卷</a>'
        html = html.replace('关联复习 · 在库题号', '关联复习　' + anchor)
        extra = ''
        if code in plans:
            plan = plans[code]
            prompts = ''.join('<p><b>' + title + '</b>　' + escape(plan[key]) + '</p>' for title, key in
                              [('导入', 'lead'), ('基础题追问', 'basic'), ('迁移题追问', 'transfer'), ('观察要点', 'check')])
            extra = '<aside><h3>课堂提问</h3>' + prompts + '</aside>'
        if code == 'V158':
            extra += '<p><a href="light.html">演示针孔成像</a></p>'
        elif code == 'V055':
            extra += '<p><a href="field.html">比较越冬鸟调查</a></p>'
        articles.append(html.replace('</details>', extra + '</details>'))
    files['student/index.html'] = (student.replace('</style>', style + '</style>')
        .replace('<h1>分册练习</h1>', '<h1>分册练习</h1><p><a href="review.html">另选同科与跨科复习题</a></p>').encode())
    template = run_path(str(HERE.parent / 'R753/build.py'))['teacher_template']()
    nav = ('<a href="student/index.html">学生主练</a>　<a href="student/review.html">学生复习</a>　'
           '<a href="teacher/review-answers.csv" download>复习答案</a>　'
           '<a href="teacher/originals.csv" download>原册核查总表</a>　'
           '<a href="teacher/source-check.csv" download>本轮原件对照</a>　'
           '<a href="teacher/science.csv" download>科学课堂提问</a>　'
           '<a href="light.html">演示针孔成像</a>　<a href="field.html">比较越冬鸟调查</a>')
    intro = '科学 8 组、地理 4 组、思想政治 5 组。页码属于所列教材或出版物。课标页和原登记网页另见本轮原件对照。'
    files['index.html'] = (template.replace('R748', 'R756').replace('科学、物理与生物', '科学、地理与思想政治')
                           .replace('</style>', style + '</style>')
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
            raise ValueError('Stale or incomplete R756 workbook')
    for name, key in PUBLIC.items():
        if (HERE / name).read_bytes() != files[key]:
            raise ValueError('Stale public table ' + name)
    print('R756 OK · 17 alternate pairs, 23 review pairs, 8 science lessons')


if __name__ == '__main__':
    main()
