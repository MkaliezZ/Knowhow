"""Build or verify the R757 offline workbook, primary science collection and source tables."""
import argparse
from html import escape
from pathlib import Path
from runpy import run_path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED


HERE = Path(__file__).resolve().parent
PREV = HERE.parent / 'R756'
PACK = HERE / 'Knowhow-R757-handoff.zip'
BASE = run_path(str(HERE.parent / 'R749/build.py'))
TABLES = run_path(str(HERE.parent / 'R749/tables.py'))
WEB, read, sheet = BASE['WEB'], BASE['read'], BASE['sheet']
index = TABLES['index']


def load(name):
    return read(HERE / (name + '.json'))


PUBLIC = {'review.csv': 'review.csv', 'science.csv': 'teacher/science.csv', 'source-check.csv': 'teacher/source-check.csv',
          'standards.csv': 'teacher/standards.csv', 'science-index.csv': 'teacher/science-index.csv'}


def source_tables(groups):
    pending = index(read(HERE.parent / 'R754/remaining.json'))
    audit = index(load('originals'))
    with ZipFile(PREV / 'Knowhow-R756-handoff.zip') as archive:
        header, *rows = TABLES['previous_rows'](archive, 'teacher/originals.csv')
    if (len(rows) != 227 or {r[0] for r in rows if not r[10]} != pending.keys()
            or audit.keys() != groups.keys() or not groups.keys() <= pending.keys()):
        raise ValueError('Source ledger mismatch')
    checks = ['组号 学科 原登记版本 原册 知识点编号 原登记链接 原件核查位置 原件核查结果 核查文件 核查文件SHA-256 另册版本 另册册次 另册印刷页 另册原页'.split()]
    for row in rows:
        code = row[0]
        if code not in groups:
            continue
        p, prev, a = groups[code], pending[code], audit[code]
        if (row[10] or row[12] or row[4] != p['topic'] or row[4] != a['topic']
                or row[8] != prev['reference'] or row[8] != a['reference']
                or row[2:4] == [p['name'], p['volume']] or p['reference'] != p['sources'][0]['url']):
            raise ValueError('Unexpected or already assigned source for ' + code)
        row[12:] = [p['name'], p['volume'], p['printed'], p['reference'], 'R757', p['location']]
        checks.append([*row[:5], row[8], a['locator'], a['result'], a.get('source_url', a['reference']), a['sha256'], *row[12:16]])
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


CONTENT = HERE.parents[1] / 'content'
REVIEW = run_path(str(HERE.parent / 'R750/review.py'))
TEMPLATE = run_path(str(HERE.parent / 'R753/build.py'))['teacher_template']()
STYLE = 'fieldset svg,article section svg{display:block;width:min(100%,320px);height:auto;margin:6px auto}'


def standards(pages):
    """List every clause in the five modules, including the two page breaks."""
    rows = ['学科 模块 条款 印刷页 PDF页 首面链接 原件SHA-256'.split()]
    for stem, subject, prefixes in [
        ('geography', '地理', ('高中选修2 ', '高中选修3 ', '高中选修8 ')),
        ('information-technology-senior', '信息科技', ('选修模块 1 ', '选修模块 2 ')),
    ]:
        src = next(p['standard_sources'][0] for p in pages if p['subject'] == subject)
        data = read(CONTENT / 'standards' / (stem + '.json'))
        clauses = next(cs for sid, cs in data.items() if sid.startswith('moe-senior-'))
        for c in clauses:
            if not c['section'].startswith(prefixes):
                continue
            printed = c['printed_pages']
            leaves = [p + 3 for p in printed]
            if c['reference'] != src['url'].partition('#')[0] + '#page=' + str(leaves[0]):
                raise ValueError('Mismatched standard page for ' + c['section'])
            module = c['section'].split(' · ')[0] if subject == '信息科技' else c['section'].rsplit(' · ', 1)[0]
            rows.append([subject, module, c['section'], '–'.join(map(str, printed)),
                         '–'.join(map(str, leaves)), c['reference'], src['sha256']])
    if len(rows) != 49:
        raise ValueError('Expected 31 geography and 17 information technology clauses')
    return sheet([rows[0], *sorted(rows[1:], key=lambda r: (r[0], r[1]))])


def selections(pages):
    """Different chapters sometimes share both a URL and an exercise pair."""
    bank = {}
    for stem in sorted({BASE['pack_stem'](p['topic']) for p in pages}):
        if stem.startswith(('english', 'math')):
            raise ValueError('Unrelated subject in workbook')
        items = [p for p in pages if BASE['pack_stem'](p['topic']) == stem]
        wanted = {q for p in items for q in p['questions']}
        pack = read(CONTENT / 'subjects' / (stem + '.json'))
        topics = {t['id']: t for t in pack['topics']}
        bank.update((q['id'], q) for q in pack['questions'] if q['id'] in wanted)
        curriculum = read(CONTENT / 'standards' / (stem + '.json'))
        for p in items:
            t = topics[p['topic']]
            e = t['editions'][p['index']]
            clause, = [c for c in curriculum[p['standard']] if c['section'] == p['section']]
            if (any(e.get(k) != p[k] for k in ('name', 'volume', 'chapter', 'reference', 'location', 'grade'))
                    or t['grade'] != p['topic_grade'] or t['title'] != p['title']
                    or e['diagnostic_questions'] != p['questions'] or t['id'] not in clause['topics']
                    or not set(p['questions']) <= set(clause['questions'])):
                raise ValueError('Wrong placement or curriculum for ' + p['id'])
            for transfer, key in enumerate(p['questions']):
                q = bank[key]
                if (q['topic'] != p['topic'] or q.get('preview') or q['type'] != 'choice'
                        or bool(q.get('transfer')) != bool(transfer)):
                    raise ValueError('Invalid question ' + key)
            p['role'] = {'V034': '写作指南', 'V035': '软件手册', 'V040': '航次报告',
                         'V045': '地理教材', 'V053': '地理教材', 'V135': '生物教材'}.get(
                             p['id'], '科学教材' if p['subject'] == '科学' else '专题阅读')
        del pack, topics
    if len(bank) != len(pages) * 2:
        raise ValueError('Repeated question in the same worksheet')
    return bank


def render(pages, bank, plans, title, nav, intro, student_nav, routes=None):
    articles = []
    student = WEB['student'](pages, bank).replace('R746', 'R757')
    for p in pages:
        code = p['id']
        p['routes'] = []
        for field, label in (('same', '同科'), ('cross', '跨科')):
            peer = routes[code][field] if routes else None
            if peer:
                direction = '先学' if peer['link']['prerequisite'] == peer['topic'] else '后续'
                p['routes'].append((label, direction, peer))
        pair = [dict(transfer=False) | bank[q] for q in p['questions']]
        html = WEB['article'](p, pair)
        if code == 'V045':
            html = html.replace('对照教材学校避险演练与学校安全材料', '对照教材防灾避险要求与学校疏散演练资料')
        for pos, q in enumerate(pair):
            if q.get('figure'):
                plain = REVIEW['STUDENT']['_exercise'](code, pos, q)
                svg = WEB['WEB']['figure'](q['figure'])
                if student.count(plain) != 1 or html.count(svg) != 1:
                    raise ValueError('Missing drawing slot for ' + q['id'])
                student = student.replace(plain, REVIEW['exercise'](code, pos, q))
                html = html.replace(svg, REVIEW['figure_svg'](q['figure']).decode())
        if p['routes']:
            anchor = f'<a href="student/review.html#{code}">打开本组复习卷</a>'
            html = html.replace('关联复习 · 在库题号', '关联复习　' + anchor)
        extra = '<p><b>使用说明</b>　' + escape(p['reason']) + '</p>'
        for source in p['sources'][1:]:
            if not source.get('printed'):
                extra += '　' + WEB['link'](source['url'], source.get('source_role', '补充材料'))
        if code in plans:
            plan = plans[code]
            prompts = ''.join('<p><b>' + label + '</b>　' + escape(plan[key]) + '</p>' for label, key in
                              [('导入', 'lead'), ('基础题追问', 'basic'), ('迁移题追问', 'transfer'),
                               ('观察要点', 'check'), ('证据范围', 'boundary')])
            extra += '<aside><h3>课堂提问</h3>' + prompts + '</aside>'
        articles.append(html.replace('</details>', extra + '</details>'))
    teacher = (TEMPLATE.replace('R748', 'R757').replace('科学、物理与生物', title)
               .replace('</style>', STYLE + '</style>').replace('<!--INTRO-->', intro)
               .replace('<!--NAV-->', nav).replace('<!--ROWS-->', '\n'.join(articles)))
    pupil = (student.replace('</style>', STYLE + '</style>')
             .replace('<title>分册练习 ·', f'<title>{title} ·')
             .replace('<h1>分册练习</h1>', f'<h1>{title}</h1><p>{student_nav}</p>'))
    return teacher.encode(), pupil.encode()


def documents():
    paths = run_path(str(HERE / 'routes.py'))['build']()
    if paths != load('routes'):
        raise ValueError('R757 review routes are stale')
    pages = load('alternates')
    groups, routes = index(pages), index(paths)
    bank = selections(pages)
    files = BASE['teacher_files'](pages, bank, comparisons=[])
    files['teacher/standards.csv'] = standards(pages)
    plans, files['teacher/science.csv'] = lessons(groups)
    files['teacher/originals.csv'], files['teacher/source-check.csv'] = source_tables(groups)
    files['teacher/routes.csv'] = TABLES['route_table'](groups, paths).encode()
    files.update(REVIEW['documents'](paths, edition='R757', group_count=31, question_count=68))
    nav = ('<a href="student/index.html">学生主练</a>　<a href="student/review.html">学生复习</a>　'
           '<a href="science.html">小学科学合册</a>　<a href="teacher/review-answers.csv" download>复习答案</a>　'
           '<a href="teacher/originals.csv" download>原册核查总表</a>　'
           '<a href="teacher/source-check.csv" download>本轮原件对照</a>　'
           '<a href="teacher/standards.csv" download>五个选修模块课标</a>')
    intro = '本轮 31 组使用同一知识点的其他教材或读物。原登记来源与另册页码分列在原件对照表中。'
    student_nav = '<a href="review.html">同科与跨科复习</a>　<a href="science.html">小学科学合册</a>'
    files['index.html'], files['student/index.html'] = render(
        pages, bank, plans, '分册练习与专题阅读', nav, intro, student_nav, routes)

    # Assemble the full set of standards-only science placements without changing their original status.
    science = [dict(p, new=False) for batch in ('R750', 'R755', 'R756', 'R757')
               for p in read(HERE.parent / batch / 'alternates.json') if 'V147' <= p['id'] <= 'V177']
    if len(science) != 31 or set(index(science)) != {f'V{i}' for i in range(147, 178)}:
        raise ValueError('Science collection is incomplete')
    science.sort(key=lambda p: (max(p['grade'], p['topic_grade']), p['id']))
    pupils = selections(science)
    tables = BASE['teacher_files'](science, pupils, comparisons=[])
    files['teacher/science-index.csv'] = tables['review.csv']
    files['teacher/science-answers.csv'] = tables['teacher/answers.csv']
    files['teacher/science-sources.csv'] = tables['teacher/sources.csv']
    nav = ('<a href="index.html">返回本轮选练</a>　<a href="student/science.html">科学学生卷</a>　'
           '<a href="teacher/science-index.csv" download>分册索引</a>　'
           '<a href="teacher/science-answers.csv" download>科学答案</a>　'
           '<a href="teacher/science.csv" download>本轮 13 组课堂提问</a>')
    intro = '合册收录 V147 至 V177 对应的 31 组教材练习，其中 13 组也在本轮主练中。课标页和教材页分开标注。'
    note = ('<a href="index.html">返回本轮主练</a>　其中 13 组与本轮主练相同，'
            'V152 也用于 V159 的同科复习。做过的题可跳过。')
    files['science.html'], files['student/science.html'] = render(
        science, pupils, plans, '小学科学合册', nav, intro, note)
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
            raise ValueError('Stale or incomplete R757 workbook')
    for name, key in PUBLIC.items():
        if (HERE / name).read_bytes() != files[key]:
            raise ValueError('Stale public table ' + name)
    print('R757 OK · 31 alternate pairs, 34 review pairs, 31 science pairs')


if __name__ == '__main__':
    main()
