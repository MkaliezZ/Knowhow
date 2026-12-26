"""Build or check R750's alternate sources, chapter pairs and review worksheets."""
import argparse
from html import escape
from pathlib import Path
from runpy import run_path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

HERE = Path(__file__).resolve().parent
PREV = HERE.parent / 'R749'
PACK = HERE / 'Knowhow-R750-handoff.zip'
BASE = run_path(str(PREV / 'build.py'))
WEB, read, sheet = BASE['WEB'], BASE['read'], BASE['sheet']
TABLES = run_path(str(PREV / 'tables.py'))
link = WEB['link']


def load(name):
    return read(HERE / f'{name}.json')


def selections():
    groups, bank = BASE['selections'](originals=[], alternatives=load('alternates'), paths=load('routes'))
    for p in groups:
        if p['subject'] == '地理':
            p['role'] = '另册研究案例' if p['id'] == 'V042' else '另册报告'
    return groups, bank


def source_url(p):
    source = p['sources'][0]
    if p['id'] == 'V044':
        # The ministry distributes this PDF over HTTP. Keep the app on HTTPS
        # and take the actual download and its digest from the same edition.
        original = load('water')['R748_pdf']
        note = (HERE / 'V044.md').read_text(encoding='utf-8')
        if (p['reference'] != 'https://github.com/MkaliezZ/Knowhow/blob/main/handoff/R750/V044.md#page=6'
                or any(source[k] != original[k] for k in ('printed', 'pdf', 'url', 'sha256'))
                or f'<a name="page={source["pdf"]}"></a>' not in note
                or source['url'] not in note or source['sha256'] not in note):
            raise ValueError('Water report and verification note disagree')
    elif p['reference'] != source['url']:
        raise ValueError('Unmatched source for ' + p['id'])
    return source['url']


def ledger(groups):
    """Update only alternate columns. Preserve all original identifiers and links."""
    old = TABLES['index'](read(PREV / 'remaining.json'))
    with ZipFile(PREV / 'Knowhow-R749-handoff.zip') as archive:
        header, *rows = TABLES['previous_rows'](archive, 'teacher/originals.csv')
    if {r[0] for r in rows if not r[10]} != old.keys() or not groups.keys() <= old.keys():
        raise ValueError('R749 gaps and source ledger disagree')
    for r in rows:
        if r[0] not in groups:
            continue
        p = groups[r[0]]
        source = old[r[0]]
        if (any(p[k] != source[k] for k in ('subject', 'topic')) or r[12]
                or (p['name'], p['volume']) == (source['edition'], source['volume'])
                or source_url(p) in (r[8], source['reference'])):
            raise ValueError('Original and alternate not separated for ' + r[0])
        r[12:] = [p['name'], p['volume'], p['printed'], source_url(p), 'R750', p['location']]
    return sheet([header, *rows])


def discussion(p, labels):
    return ''.join(
        f"<section><h3>{label}</h3><p>{escape(item['prompt'])}</p>"
        f"<p><b>教师参考　</b>{escape(item['answer'])}</p></section>"
        for label, item in zip(labels, p['items'], strict=True))


def comparison():
    p = load('valve')
    book = next(b for b in load('bounds') if b['id'] == p['id'])
    template = (PREV / 'reading.html.in').read_text(encoding='utf-8').replace('R749', 'R750')
    article = f"""<article id="V201">
<small>R750　/　V201　/　科学 · 教师对读</small>
<h2>{escape(p['title'])}</h2>
<p>{escape(p['cover'])}</p>
<p><b>原册核对　</b>{escape(book['old_boundary'])}</p>
<p><b>讲义依据　</b>{escape(p['location'])}</p>
{discussion(p, ('读记录', '查改进'))}
<p><b>选用范围　</b>{escape(p['standard_note'])}</p>
<footer>{link(book['reference'] + '#page=100', '原册 · 第95页')}
{link(p['reader'], '课程与适用年级')} {link(p['reference'], '学生讲义 · PDF 第1页')}
{link(p['standard_sources'][0]['url'], '义务教育科学课标 · 第103页')}</footer></article>"""
    articles = [article]
    nav = ['<a href="#V201">单向门</a>']
    for case, label in zip(load('geography'), ('试采', '测区', '污染过程'), strict=True):
        code, clause = case['id'], case['standard_source']
        nav.append(f'<a href="#{code}">{label}</a>')
        refs = [link(src['url'], kind) for kind, src in zip(case['labels'], case['sources'], strict=True)]
        refs.append(link(clause['url'], f"高中地理课标 · 第{clause['printed']}页"))
        articles.append(f"""<article id="{code}">
<small>R750　/　{code}　/　高三地理 · 教师对读</small>
<h2>{escape(case['heading'])}</h2>
<p>{escape(clause['locator'])}</p>
{discussion(case, ('读资料', '查证据'))}
<p><b>资料范围　</b>{escape(case['limit'])}</p>
<footer>{'　'.join(refs)}</footer></article>""")
    return template.replace('<!--ROWS-->', '\n'.join(articles)).replace('<!--NAV-->', ''.join(nav)).encode()


def source_notes():
    notes = ['组号 原登记 官方标题 原件链接 核对结果 处理 适用范围 网页SHA-256'.split()]
    for p in load('headings'):
        notes.append([p['id'], p['registered'], p['actual_title'], p['reference'], p['issue'],
                      p['decision'], p['boundary'], p['original_sha256']])
    checks = ['组号 来源 类别 印刷页 文件页 链接 核对结果 SHA-256'.split()]
    for r in load('bounds'):
        for folio, leaf in r['old_pages']:
            checks.append([r['id'], r['book'], '原册', folio, leaf, r['reference'] + f'#page={leaf}',
                           r['old_boundary'], r['old_sha256']])
    v = load('valve')
    for role, key in [('学生讲义', 'sources'), ('年级', 'cover_sources'), ('课标', 'standard_sources')]:
        for s in v[key]:
            checks.append([v['id'], v['name'], role, s['printed'], s.get('pdf'), s['url'],
                           s['locator'], s['sha256']])
    for case in load('geography'):
        for role, src in zip([*case['labels'], '课标'], [*case['sources'], case['standard_source']], strict=True):
            checks.append([case['id'], src.get('title', '高中地理课标'), role, src['printed'], src['pdf'],
                           src['url'], src['locator'], src['sha256']])
    return {'teacher/headings.csv': sheet(notes), 'teacher/comparisons.csv': sheet(checks)}


def documents():
    pages, bank = selections()
    groups = TABLES['index'](pages)
    files = BASE['teacher_files']([dict(p, reference=source_url(p)) for p in pages], bank, comparisons=[])
    files['teacher/routes.csv'] = TABLES['route_table'](groups, load('routes')).encode()
    files['teacher/originals.csv'] = ledger(groups)
    files.update(source_notes())
    files['reading.html'] = comparison()
    files.update(run_path(str(HERE / 'review.py'))['documents']())
    student = WEB['student'](pages, bank).replace('R746', 'R750')
    files['student/index.html'] = student.replace(
        '<h1>分册练习</h1>', '<h1>分册练习</h1><p><a href="review.html">另选同科与跨科复习题</a></p>').encode()
    rows = []
    for p in pages:
        html = WEB['article'](p, [bank[q] for q in p['questions']])
        if p['id'] == 'V044':
            html = html.replace('印刷第1页 · PDF6</a>', '原件核查 · 印刷第1页 · PDF6</a>')
            html = html.replace('来源入口</a>', '发布消息</a>')
        target = f"student/review.html#{p['id']}"
        html = html.replace('关联复习 · 在库题号', f'关联复习　<a href="{target}">打开本组复习卷</a>')
        rows.append(html)
    template = (HERE.parent / 'R748/teacher.html.in').read_text(encoding='utf-8')
    nav = ('<a href="student/index.html">学生主练</a>　<a href="student/review.html">学生复习</a>　'
           '<a href="teacher/review-answers.csv" download>复习答案</a>　'
           '<a href="reading.html">科学与地理教师对读</a>　<a href="teacher/originals.csv" download>原册核查</a>')
    files['index.html'] = (template.replace('R748', 'R750').replace('科学、物理与生物', '小学科学与高中地理')
                           .replace('<!--INTRO-->', '本次页码供另册练习使用。展开题目可按本组选择同科或跨科复习。')
                           .replace('<!--NAV-->', nav).replace('<!--ROWS-->', '\n'.join(rows)).encode())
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
            raise ValueError('Stale or incomplete R750 workbook')
    if (HERE / 'review.csv').read_bytes() != files['review.csv']:
        raise ValueError('Public review table is stale')
    print('R750 OK ·', len(WEB['csv_rows'](files['review.csv'])) - 1, 'pairs')


if __name__ == '__main__':
    main()
