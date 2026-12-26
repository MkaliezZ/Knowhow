"""Build or verify the R753 offline science and geography workbook and the source ledger."""
import argparse
from html import escape
from pathlib import Path
from runpy import run_path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED


HERE = Path(__file__).resolve().parent
PREV = HERE.parent / 'R752'
PACK = HERE / 'Knowhow-R753-handoff.zip'
BASE = run_path(str(HERE.parent / 'R749/build.py'))
TABLES = run_path(str(HERE.parent / 'R749/tables.py'))
WEB, read, sheet = BASE['WEB'], BASE['read'], BASE['sheet']
index = TABLES['index']


def load(name):
    return read(HERE / (name + '.json'))


def ledger(groups):
    pending = index(read(HERE.parent / 'R751/remaining.json'))
    with ZipFile(PREV / 'Knowhow-R752-handoff.zip') as archive:
        header, *rows = TABLES['previous_rows'](archive, 'teacher/originals.csv')
    if len(rows) != 227 or {r[0] for r in rows if not r[10]} != pending.keys():
        raise ValueError('R752 source ledger mismatch')
    for row in rows:
        code = row[0]
        if code not in groups:
            continue
        p = groups[code]
        if (row[10] or row[12] or row[4] != p['topic'] or row[8] != pending[code]['reference']
                or row[2:4] == [p['name'], p['volume']] or p['reference'] != p['sources'][0]['url']):
            raise ValueError('Unexpected alternate edition for ' + code)
        row[12:] = [p['name'], p['volume'], p['printed'], p['reference'], 'R753', p['location']]
    return sheet([header, *rows])


def note(p):
    if p['id'] == 'V205':
        return ('<aside><h3>另看一份真实记录</h3><p><a href="tide.html">V206 · 鲗鱼涌逐小时潮位</a>。'
                '2001 年图示比较风暴潮期间的实测与理论潮位。2023 年实测序列另用站点零点，'
                '两份记录的年份和基准不同，不能直接相减。</p></aside>')
    return '<aside><h3>核对版本</h3><p>' + escape(p['cover']) + '</p></aside>'


def tide_lesson():
    activity = run_path(str(HERE / 'tide.py'))
    record = index(read(HERE.parent / 'R751/remaining.json'))['V206']
    for (_, url, digest), src in zip(activity['SOURCES'][:3], record['sources'], strict=True):
        if src['url'] != url or src['sha256'] != digest:
            raise ValueError('Mismatched V206 station series')
    return activity['render']()


def teacher_template():
    """Handle both the print button and the browser's native print command."""
    source = (HERE.parent / 'R748/teacher.html.in').read_text(encoding='utf-8')
    old = "byId('print').onclick=()=>{expand(true);window.print()};"
    if source.count(old) != 1:
        raise ValueError('Unexpected teacher print handler')
    return source.replace(old, """let printState;
window.addEventListener('beforeprint', () => {
  if (printState) return;
  printState = visible().map(row => row.querySelector('details')).filter(el => !el.open);
  for (const el of printState) el.open = true;
});
window.addEventListener('afterprint', () => {
  for (const el of printState || []) el.open = false;
  printState = undefined;
  status();
});
byId('print').onclick=()=>window.print();""")


def documents():
    routes = run_path(str(HERE / 'routes.py'))['build']()
    if routes != load('routes'):
        raise ValueError('R753 review routes are stale')
    pages, bank = BASE['selections'](originals=[], alternatives=load('alternates'), paths=routes)
    groups = index(pages)
    if groups.keys() != {'V037', 'V050', 'V058', 'V059', 'V060', 'V205'}:
        raise ValueError('Expected exactly six R753 groups')
    for p in pages:
        p['role'] = {'V037': '天文学习笔记', 'V050': '技术报告', 'V060': '地貌指南',
                     'V205': '科学拓展读物'}.get(p['id'], '野外实习指南')
    files = BASE['teacher_files'](pages, bank, comparisons=[])
    files['tide.html'] = tide_lesson()
    files['teacher/originals.csv'] = ledger(groups)
    files['teacher/routes.csv'] = TABLES['route_table'](groups, routes).encode()
    files.update(run_path(str(HERE.parent / 'R750/review.py'))['documents'](
        routes, edition='R753', group_count=6, question_count=22))
    student = WEB['student'](pages, bank).replace('R746', 'R753')
    files['student/index.html'] = student.replace(
        '<h1>分册练习</h1>', '<h1>分册练习</h1><p><a href="review.html">另选同科与跨科复习题</a></p>').encode()
    articles = []
    for p in pages:
        html = WEB['article'](p, [bank[q] for q in p['questions']])
        anchor = f"""<a href="student/review.html#{p['id']}">打开本组复习卷</a>"""
        html = html.replace('关联复习 · 在库题号', '关联复习　' + anchor)
        html = html.replace('</details>', note(p) + '</details>')
        articles.append(html)
    template = teacher_template()
    nav = ('<a href="student/index.html">学生主练</a>　<a href="student/review.html">学生复习</a>　'
           '<a href="teacher/review-answers.csv" download>复习答案</a>　'
           '<a href="teacher/originals.csv" download>原册核查</a>　<a href="tide.html">V206 潮位互动图</a>')
    files['index.html'] = (template.replace('R748', 'R753').replace('科学、物理与生物', '小学科学与高中地理')
                           .replace('<!--INTRO-->', '六年级读潮位图，高三辨认星位、卫星导航系统和野外记录。六组均按另册选练。')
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
            raise ValueError('Stale or incomplete R753 workbook')
    if (HERE / 'review.csv').read_bytes() != files['review.csv']:
        raise ValueError('Public review table is stale')
    print('R753 OK · 6 pairs, 11 review pairs, 1 interactive tide chart')


if __name__ == '__main__':
    main()
