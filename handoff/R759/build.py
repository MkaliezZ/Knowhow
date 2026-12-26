"""Build or verify the R759 source guide and its independent student worksheet."""
import argparse
from html import escape
from pathlib import Path
from runpy import run_path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED


HERE = Path(__file__).resolve().parent
CONTENT = HERE.parents[1] / 'content'
PACK = HERE / 'Knowhow-R759-handoff.zip'
BASE = run_path(str(HERE.parent / 'R757/build.py'))
read, sheet, link = BASE['read'], BASE['sheet'], BASE['WEB']['link']
EVIDENCE = ('china', 'field', 'biology', 'mobile', 'alternates', 'standard-summary', 'standards', 'tide')
EARLIER = {750: (41, 42, 44), 753: (58, 59, 60), 756: (61,), 757: (12, 13, 14, 15, 16)}


def load(stem):
    return read(HERE / (stem + '.json'))


def review():
    gaps = {r['id']: r for r in read(HERE.parent / 'R754/remaining.json')}
    rows = {}
    for r in [*load('china')['items'], *load('field')['checks'], *load('biology'), *load('mobile')['checks']]:
        code, src = r['id'], r['original']
        g = gaps[code]
        if (code in rows or r['topic'] != g['topic'] or src['url'] != g['reference']
                or src['printed'] is not None or src['pdf'] is not None):
            raise ValueError('Unexpected original record ' + code)
        url = src.get('reader') or src.get('captured_url') or src['url']
        note = r.get('decision') or r.get('limit') or src['scope']
        rows[code] = dict(g, locator=src['locator'], url=url, note=note)
    return rows


def selections(rows):
    topics, bank, standards = {}, {}, {}
    for stem in ('biology', 'information-technology-senior', 'geography'):
        data = read(CONTENT / 'subjects' / (stem + '.json'))
        topics.update({t['id']: t for t in data['topics']})
        bank.update({q['id']: dict(transfer=False) | q for q in data['questions']})
        standards.update(read(CONTENT / 'standards' / (stem + '.json')))
    pages = {p['id']: p for p in load('alternates')}
    for batch, ids in EARLIER.items():
        selected = {f'V{i:03}' for i in ids}
        for p in read(HERE.parent / f'R{batch}/alternates.json'):
            if p['id'] in selected:
                pages[p['id']] = dict(p, new=False)
    if (len(rows) != 18 or rows.keys() != pages.keys() or sum(p['new'] for p in pages.values()) != 4
            or len({k for p in pages.values() for k in p['questions']}) != 36):
        raise ValueError('Expected 18 original records and 18 distinct pairs, four new')
    for code, p in pages.items():
        p['role'] = '对读练习'
        t = topics[p['topic']]
        placement = t['editions'][p['index']]
        clause, = [s for s in standards[p['standard']] if s['section'] == p['section']]
        if (rows[code]['topic'] != p['topic'] or t['grade'] != p['topic_grade']
                or p['topic'] not in clause['topics'] or not set(p['questions']) <= set(clause['questions'])
                or placement['diagnostic_questions'] != p['questions']
                or any(p[k] != placement[k] for k in ('name', 'volume', 'grade', 'reference'))):
            raise ValueError('Mismatched placement or curriculum for ' + code)
    return pages, bank


def workbook():
    rows = review()
    pages, bank = selections(rows)
    ordered = sorted(pages.values(), key=lambda p: (p['grade'], p['subject'], p['id']))
    answers = BASE['WEB']['BASE']['answer_rows'](ordered, bank)
    table = ['编号 学科 知识点编号 原登记版本 原登记册次 原登记链接 原件定位 核查入口 结论与限制 练习来源 练习册次 印刷页 文件页或图号 练习入口 课标条款 基础题号 迁移题号'.split()]
    nav = ('<a href="student/index.html">打开学生卷</a>　<a href="standards.html">查课标页码</a>　'
           '<a href="review.csv">原件核查表</a>　<a href="teacher/answers.csv">教师答案</a>')
    tide = load('tide')
    nav += ('<br><b>教师补充 · 潮汐</b>　' + link(tide['catalog']['url'], '2005 年版馆藏第 201 项')
            + '只提供书目。另看' + link(tide['comparison']['url'], '香港天文台第 26 页图 2.2.5')
            + '，先根据图例区分实测潮位和风暴潮，再比较两天下午的低谷。此图不能补作教材图 2.28 的页码。')
    intro = ('先看原登记材料的适用范围，再看下方练习依据。18 条登记尚未核到同版印刷页。'
             '所列印刷页均属于对读资料。年级筛选按配题材料计算。')
    teacher, pupil = BASE['render'](ordered, bank, {}, '生物、地理与信息科技', nav, intro, '')
    teacher = teacher.decode().replace('R757', 'R759')
    for code, r in sorted(rows.items()):
        p = pages[code]
        table.append([code, r['subject'], r['topic'], r['edition'], r['volume'], r['reference'],
                      r['locator'], r['url'], r['note'], p['name'], p['volume'], p['printed'],
                      p['format'] + str(p['leaf']), p['reference'], p['section'], *p['questions']])
        title = ' · '.join((code, r['edition'], r['volume']))
        anchor = link(r['url'], '核对原文')
        block = (f'<aside><h3>原登记材料　{escape(title)}</h3><p>{anchor}　{escape(r["locator"])}</p>'
                 f'<p>{escape(r["note"])}</p></aside>')
        start = teacher.index(f'<article id="{code}"')
        pos = teacher.index('<div class="sources">', start)
        teacher = teacher[:pos] + block + teacher[pos:]
    return {'index.html': teacher.encode(), 'student/index.html': pupil.replace(b'R757', b'R759'),
            'teacher/answers.csv': sheet(answers), 'review.csv': sheet(table)}


def documents():
    files = workbook()
    files.update(run_path(str(HERE / 'standards.py'))['files'](archived=True))
    for stem in EVIDENCE:
        files[f'teacher/{stem}.json'] = (HERE / (stem + '.json')).read_bytes()
    return files


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    args = parser.parse_args()
    files = documents()
    tables = ('review.csv', 'standards.csv')
    if args.write:
        for name in tables:
            (HERE / name).write_bytes(files[name])
        with ZipFile(PACK, 'w') as archive:
            for name in sorted(files):
                info = ZipInfo(name)
                info.create_system = 3
                info.external_attr = 0o100644 << 16
                archive.writestr(info, files[name], compress_type=ZIP_DEFLATED)
    with ZipFile(PACK) as archive:
        if archive.namelist() != sorted(files) or any(archive.read(k) != v for k, v in files.items()):
            raise ValueError('Stale or incomplete R759 archive')
    for name in tables:
        if (HERE / name).read_bytes() != files[name]:
            raise ValueError('Stale R759 table ' + name)
    print('R759 OK · 18 source records, 36 distinct questions and 929 curriculum clauses')


if __name__ == '__main__':
    main()
