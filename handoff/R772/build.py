"""Build the R772 catalogue exercises without treating a standard as a textbook page."""
import argparse
from html import escape
from pathlib import Path
from runpy import run_path
from string import Template
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

HERE = Path(__file__).resolve().parent
CONTENT = HERE.parents[1] / 'content'
PACK = HERE / 'Knowhow-R772-handoff.zip'
TABLES = ('review.csv', 'science.csv', 'remaining.csv')
BASE = run_path(str(HERE.parent / 'R770/build.py'))
read, sheet, link = BASE['read'], BASE['sheet'], BASE['link']
FILE = 'information-technology-senior.json'
CLAUSES = ['1.6', '1.5', '1.5', '1.3', '1.5', '1.5', '1.4', '2.8', '2.1', '2.6']
# Catalogue starts only. None has been verified against a full textbook page.
STARTS = {'V027': 106, 'V028': 2, 'V029': 81}
TITLES = [
    '记录多一倍，工作量和存储也翻倍吗？', '每次都取最大的，结果会最省吗？',
    '分开处理后，要保留哪些信息？', '从运算记录追踪每个系数',
    '多一种选择，旧的结果还能用吗？', '撤销一步时，哪些记录要恢复？',
    '先处理子树，还是先处理根？', '关掉定位，分享时就看不到住址了吗？',
    '把排队搬到手机上，谁节省了时间？', '重开应用后，怎样证明记录真的保存了？',
]


def projects():
    pending = read(HERE.parent / 'R771/remaining.json')
    gaps = {r['id']: r for r in pending}
    standards = read(CONTENT / 'standards' / FILE)
    library = read(CONTENT / 'subjects' / FILE)
    topics = {t['id']: t for t in library['topics']}
    bank = {q['id']: q for q in library['questions'] if '.r772-' in q['id']}
    proof = read(HERE / 'editions.json')
    clauses = {c['clause']: c for c in proof['clauses']}
    equipment = read(HERE / 'equipment.json')
    activity = {s['printed']: s['url'] for s in equipment['sources']}
    items = []
    for i, e in enumerate(equipment['items']):
        code = f'V{i + 20:03}'
        gap = gaps[code]
        t = topics[gap['topic']]
        book = t['editions'][0]
        module = int(i >= 7)
        publisher = proof['publisher'][module]
        clause = clauses[CLAUSES[i]]
        current = clause['versions']['2025']
        rule, = [c for c in standards[t['source']] if c['section'] == e['section']]
        ids = [t['id'] + '.r772-' + code.lower() + '-' + mode for mode in ('basic', 'transfer')]
        if (e['id'] != code or e['topic'] != t['id'] or t['grade'] != 12 or book['grade'] != 12
                or gap['subject'] != t['subject'] or book['name'] != gap['edition']
                or book['volume'] != gap['volume'] or gap['kind'] != 'index' or e['printed'] is not None
                or book['reference'] != publisher['url'] or book['reader'] != gap['reference']
                or book['reference'] != gap['reference'] or '#' in book['reference']
                or '出版社目录' not in book['location'] or book['diagnostic_questions'] != ids
                or publisher['basis'] != ('2017' if module else '2020')):
            raise ValueError(code + ': unexpected catalogue or practice')
        if (rule['reference'] != current['url'] or rule['printed_pages'] != [current['printed']]
                or t['id'] not in rule['topics'] or '内容要求 ' + CLAUSES[i] + ' ·' not in e['section']
                or any(rule['questions'].count(q) != 1 for q in ids)):
            raise ValueError(code + ': curriculum mismatch')
        for j, key in enumerate(ids):
            q = bank[key]
            if (q['topic'] != t['id'] or q.get('textbook_only') is not True or q.get('preview')
                    or q['transfer'] is not bool(j) or q['type'] != 'choice' or len(q['options']) != 4):
                raise ValueError(key + ': invalid diagnostic')
        items.append(dict(e, publisher=publisher, unit=book['unit'], chapter=book['chapter'],
                          heading=TITLES[i], start=STARTS.get(code), clause=clause, questions=ids,
                          activity=activity[e['source_page']], kind='mobile' if module else 'algorithm'))
    if (len(items), len(bank), len(pending)) != (10, 20, 152):
        raise ValueError('Expected ten pairs, with all gaps intact')
    return items, bank


def tables(items, bank):
    review = ['登记号 学科 年级 册次 单元 项目 同单元对读 ISBN 出版社目录 目录起页仅供检索 教材正文已核页 书介依据 内容要求'.split()]
    for year in ('2017', '2020', '2025'):
        review[0].extend(year + c for c in ('课标印刷页', '发布包文件页', '直达文件页', '直达链接'))
    review[0].extend('条文对读 装备标准页 活动范围 活动建议 证据边界 基础题号 迁移题号'.split())
    answers = ['登记号 题型 题号 答案 选项内容 解析'.split()]
    for p in items:
        c, pub = p['clause'], p['publisher']
        row = [p['id'], '信息科技', 12, p['volume'], p['unit'], p['chapter'],
               '项目十三 寻找重复数据' if p['id'] == 'V020' else '', pub['isbn'], pub['url'],
               p['start'] or '', '', pub['basis'], c['clause']]
        for year in ('2017', '2020', '2025'):
            row.extend(c['versions'][year][k] for k in ('printed', 'pdf', 'link_pdf', 'url'))
        review.append(row + [c['comparison'], p['source_page'], p['scope'], p['use'], p['limit'], *p['questions']])
        for key in p['questions']:
            q = bank[key]
            n = q['correct']
            answers.append([p['id'], '迁移' if q['transfer'] else '基础', key,
                            'ABCD'[n], q['options'][n], q['feedback']])
    old = {p['id']: p for p in read(HERE.parent / 'R770/native.json')}
    science = ['登记号 学科 知识点 来源链接 原件SHA256 与R770逐字节相同 检索词命中 PDF直链数 排除依据'.split()]
    for rec in read(HERE / 'science.json')['records']:
        for code in rec['ids']:
            r = old.pop(code)
            if r['source']['url'].split('#')[0] != rec['url'] or rec['markers'] != rec['expected']:
                raise ValueError('Unmatched source ' + code)
            science.append([code, r['subject'], r['title'], rec['url'], rec['sha256'],
                            '是' if rec['equal_R770'] else '否', len(r['source']['markers']),
                            len(rec['pdf_links']), rec.get('limit', '本次核对未发现 PDF 直链。')])
    if old or len(science) != 50:
        raise ValueError('Expected all 49 original materials')
    return {'review.csv': sheet(review), 'teacher/answers.csv': sheet(answers),
            'science.csv': sheet(science), 'remaining.csv': (HERE.parent / 'R771/remaining.csv').read_bytes()}


def sources(p):
    pub, clause = p['publisher'], p['clause']
    start = '目录列起页 ' + str(p['start']) if p['start'] else '目录未列起页'
    rows = []
    for year, r in clause['versions'].items():
        title = f"{year} 课标第 {r['printed']} 页"
        if year == pub['basis']:
            title += '（书介所据）'
        detail = f"直达 PDF 第 {r['link_pdf']} 页"
        if r['pdf'] != r['link_pdf']:
            detail += f" · 教育部包内第 {r['pdf']} 页"
        rows.append(f'<div class="edition" data-year="{year}">' + link(r['url'], title)
                    + '<span>' + detail + '</span></div>')
    return ('<aside>' + link(pub['url'], '出版社目录') + f'　{start}，正文页待核。'
            + ''.join(rows) + '<details><summary>版本差异与活动建议</summary><div><p>'
            + escape(clause['comparison']) + '</p><p>郑骏主编 · ' + pub['published'] + ' · ISBN '
            + pub['isbn'] + ' · 书介依据 ' + pub['basis'] + ' 年课标版本。</p><p>'
            + link(p['activity'], '装备标准第 ' + str(p['source_page']) + ' 页')
            + '（' + p['scope'] + '）　' + escape(p['use'] + p['limit']) + '</p></div></details></aside>')


def workbook(items, bank, teacher):
    cards = []
    for p in items:
        code, category = p['id'], p['kind']
        project = p['chapter'] + ('、项目十三 寻找重复数据' if code == 'V020' else '')
        keys = escape(' '.join((code, p['volume'], project, p['title'], p['heading'], p['clause']['clause'])))
        badge = p['volume'] + '　·　' + project + '　·　' + p['clause']['clause']
        questions = ''.join(BASE['question'](bank[q], teacher) for q in p['questions'])
        space = '' if teacher else ('<footer>姓名 ____________　班级 ____________　日期 ____________'
                                    '<p>记下关键步骤或支持你判断的证据。</p><span></span><span></span></footer>')
        cards.append(f'<article id="{code}" data-kind="{category}" data-search="{keys}">'
                     f'<header>{code}　{escape(badge)}</header><h2>{escape(p["heading"])}</h2>'
                     + (sources(p) if teacher else '') + questions + space + '</article>')
    editions = ('<label>课标版本<select id="year"><option value="2025">2025 修订</option>'
                '<option value="2020">2020 修订</option><option value="2017">2017 版</option></select></label>')
    nav = ('<nav><a href="student/index.html">学生卷</a><a href="review.csv">三版课标对照</a>'
           '<a href="teacher/answers.csv">答案表</a><a href="science.csv">理科原件复核</a></nav>')
    score = '<button id="score">核对所选</button><output id="result" aria-live="polite"></output>'
    return Template((HERE / 'workbook.html.in').read_text(encoding='utf-8')).substitute(
        role='教师卷' if teacher else '学生卷', cards='\n'.join(cards), nav=nav if teacher else '',
        versions=editions if teacher else '', score=score if teacher else '',
        intro='按出版社目录选做原创题。切换课标版本可对照同一条款的页码。打印教师卷含解析。' if teacher
        else '每组含两道原创题。先做基础题，再尝试新情境。打印时只保留选中的题组。').encode()


def documents():
    items, bank = projects()
    files = tables(items, bank)
    files['index.html'] = workbook(items, bank, True)
    files['student/index.html'] = workbook(items, bank, False)
    for name in ('editions', 'equipment', 'science', 'article', 'tide'):
        files['teacher/' + name + '.json'] = (HERE / (name + '.json')).read_bytes()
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
            raise ValueError('Workbook differs from the current questions or sources')
    if any((HERE / name).read_bytes() != files[name] for name in TABLES):
        raise ValueError('Published CSV files differ from the workbook')
    print('R772 OK · 10 IT projects, 20 questions, 3 standards editions, 49 source records, 152 open records')


if __name__ == '__main__':
    main()
