"""Build or verify the R754 offline science, biology and computing workbook and the source ledger."""
import argparse
from html import escape
from pathlib import Path
from runpy import run_path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED


HERE = Path(__file__).resolve().parent
PREV = HERE.parent / 'R753'
PACK = HERE / 'Knowhow-R754-handoff.zip'
BASE = run_path(str(HERE.parent / 'R749/build.py'))
TABLES = run_path(str(HERE.parent / 'R749/tables.py'))
WEB, read, sheet = BASE['WEB'], BASE['read'], BASE['sheet']
index = TABLES['index']


def load(name):
    return read(HERE / (name + '.json'))


PUBLIC = {'review.csv': 'review.csv', 'priority.csv': 'teacher/priority.csv'}


def ledger(groups, originals):
    pending = index(read(HERE.parent / 'R751/remaining.json'))
    with ZipFile(PREV / 'Knowhow-R753-handoff.zip') as archive:
        header, *rows = TABLES['previous_rows'](archive, 'teacher/originals.csv')
    if len(rows) != 227 or {r[0] for r in rows if not r[10]} != pending.keys():
        raise ValueError('R753 source ledger mismatch')
    for row in rows:
        code = row[0]
        if code not in groups:
            continue
        p = groups[code]
        if row[10] or row[4] != p['topic'] or row[8] != pending[code]['reference']:
            raise ValueError('Unexpected ledger entry for ' + code)
        same = row[2:4] == [p['name'], p['volume']]
        if same != (code in originals) or p['reference'] != p['sources'][0]['url']:
            raise ValueError('Unexpected edition for ' + code)
        if same:
            row[5:8] = ['已配同页题组', p['printed'], p['location']]
            row[9:12] = [p['reference'], 'R754', '']
        else:
            if row[12]:
                raise ValueError('Existing alternate for ' + code)
            row[12:] = [p['name'], p['volume'], p['printed'], p['reference'], 'R754', p['location']]
    if load('remaining') != [v for code, v in pending.items() if code not in originals]:
        raise ValueError('Stale remaining source list')
    return sheet([header, *rows])


def priority():
    records = read(HERE.parent / 'R749/priority.json')['items']
    remaining = index(load('remaining'))
    review = index([load('ratio'), *load('pep')['review']])
    if len(review) != 21 or review.keys() != index(records).keys():
        raise ValueError('Priority checklist mismatch')
    rows = [['组号', '学科', '版本', '册次', '知识点编号', '活动', '原登记', '已核印刷页', '本次核查结果']]
    for r in records:
        code = r['id']
        p, audit = remaining[code], review[code]
        if (any(p[k] != r[k] for k in ('topic', 'subject', 'edition', 'volume'))
                or r.get('activity') != audit.get('activity') or audit['printed'] is not None):
            raise ValueError('Check priority activity ' + code)
        rows.append([code, p['subject'], p['edition'], p['volume'], p['topic'], r.get('activity'),
                     p['reference'], None, audit['reason']])
    return sheet(rows)


def documents():
    routes = run_path(str(HERE / 'routes.py'))['build']()
    if routes != load('routes'):
        raise ValueError('R754 review routes are stale')
    originals = load('pages')
    pages, bank = BASE['selections'](originals=originals, alternatives=load('alternates'), paths=routes)
    groups, primary = index(pages), index(originals)
    expected = {'V136', 'V137', 'V138', 'V139', 'V178', 'V179'}
    if primary.keys() != expected or groups.keys() - expected != {'V021', 'V026', 'V028'}:
        raise ValueError('Expected six original and three alternate editions')
    for p in pages:
        p['role'] = {'科学': '原册选练', '生物': '原词典选练', '信息科技': '另册选练'}[p['subject']]
    files = BASE['teacher_files'](pages, bank, comparisons=[])
    files['choices.html'] = run_path(str(HERE / 'choices.py'))['render']()
    files['river.html'] = run_path(str(HERE / 'river.py'))['render']()
    files['teacher/originals.csv'] = ledger(groups, primary)
    files['teacher/priority.csv'] = priority()
    files['teacher/routes.csv'] = TABLES['route_table'](groups, routes).encode()
    files.update(run_path(str(HERE.parent / 'R750/review.py'))['documents'](
        routes, edition='R754', group_count=9, question_count=22))
    student = WEB['student'](pages, bank).replace('R746', 'R754')
    files['student/index.html'] = student.replace(
        '<h1>分册练习</h1>', '<h1>分册练习</h1><p><a href="review.html">另选同科与跨科复习题</a></p>').encode()
    articles = []
    for p in pages:
        html = WEB['article'](p, [bank[q] for q in p['questions']])
        anchor = f"""<a href="student/review.html#{p['id']}">打开本组复习卷</a>"""
        html = html.replace('关联复习 · 在库题号', '关联复习　' + anchor)
        link = '　<a href="choices.html">背包与二叉树演示</a>' if p['id'] in ('V021', 'V026') else ''
        note = '<aside><h3>核对版本</h3><p>' + escape(p['cover']) + link + '</p></aside>'
        articles.append(html.replace('</details>', note + '</details>'))
    template = run_path(str(PREV / 'build.py'))['teacher_template']()
    nav = ('<a href="student/index.html">学生主练</a>　<a href="student/review.html">学生复习</a>　'
           '<a href="teacher/review-answers.csv" download>复习答案</a>　'
           '<a href="teacher/originals.csv" download>原册核查</a>　'
           '<a href="teacher/priority.csv" download>优先核查 21 项</a>　'
           '<a href="choices.html">背包与二叉树演示</a>　<a href="river.html">V056 河流读图</a>')
    intro = '小学科学两组用原册，高二生物四组从术语词典查定义。高三信息技术三组回看高一、高二教材。'
    files['index.html'] = (template.replace('R748', 'R754').replace('科学、物理与生物', '小学科学、高中生物与信息技术')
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
            raise ValueError('Stale or incomplete R754 workbook')
    for name, key in PUBLIC.items():
        if (HERE / name).read_bytes() != files[key]:
            raise ValueError('Stale public table ' + name)
    print('R754 OK · 6 original and 3 alternate pairs, 11 review pairs, 21 open priority records')


if __name__ == '__main__':
    main()
