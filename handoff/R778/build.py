"""Rebuild R778 from the original readings, chart index, exercise bank and curriculum."""
import argparse
from html import escape
from pathlib import Path
from runpy import run_path
from string import Template
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

HERE = Path(__file__).resolve().parent
CONTENT = HERE.parents[1] / 'content'
PACK = HERE / 'Knowhow-R778-handoff.zip'
TABLES = ('review.csv',)
UTIL = run_path(str(HERE.parent / 'R770/build.py'))
read, sheet, link, question = (UTIL[k] for k in ('read', 'sheet', 'link', 'question'))
EVENTS = {r['id']: r for r in read(HERE / 'events.json')}
DOCS = ('web', 'water', 'pages', 'ias', 'events')
FRAMES = {
    'V048': ('优良断面占比相同，其他水质类别也相同吗？',
             '打开“比较流域与湖库”，选择珠江流域和西南诸河，逐项比较两类断面占比。换到湖库表时，先认清年份和指标列。数据取自生态环境部2025年全年通报。'),
    'V078': ('同一笔收款，在两张表里怎么找？',
             '画两列，一列只记本月收到和付出的现金，一列从本月利润开始。把以前完成、本月收款的业务和本月完成、以后收款的业务分别标出。题目采用2021年版现金流量表准则。'),
    'V065': ('两则纪事分别在说哪件事？',
             '把时间轴分为1949年、1956年1月和1956年年底。辨别材料中的事件是国家成立、地方庆祝活动还是全国进展。'),
    'V074': ('相邻两天的记录，能否互换？',
             '1978年12月18日至22日的会议与12月23日的建设工程分别成条。阅读时为每一条找出动作和对象，再判断材料支持哪项结论。'),
}


def selections():
    water, = read(HERE / 'web.json')
    cash, = read(HERE / 'pages.json')
    old = {a['id']: a for a in read(HERE.parent / 'R756/alternates.json')}
    rows = [water, cash, old['V065'], old['V074']]
    previous = read(HERE.parent / 'R777/remaining.json')
    if read(HERE / 'remaining.json') != [r for r in previous if r['id'] != 'V078']:
        raise ValueError('Only the IAS 7 volume acquired a page pair')
    gaps = {r['id']: r for r in previous}
    if len(gaps) != 146 or [r['id'] for r in rows] != list(FRAMES):
        raise ValueError('Unexpected scope')
    bank = {}
    for subject, stem in [('地理', 'geography'), ('思想政治', 'politics')]:
        data = read(CONTENT / f'subjects/{stem}.json')
        clauses = read(CONTENT / f'standards/{stem}.json')
        topics = {t['id']: t for t in data['topics']}
        questions = {q['id']: q for q in data['questions']}
        for r in rows:
            if r['subject'] != subject:
                continue
            code = r['id']
            gap, t = gaps[code], topics[r['topic']]
            entry = t['editions'][r['index']]
            pair = r['questions']
            if (t['id'] != gap['topic'] or t['grade'] != r['topic_grade']
                    or any(entry[k] != r[k] for k in ('name', 'volume', 'reference', 'grade', 'chapter', 'location'))
                    or entry['diagnostic_questions'] != pair
                    or not any(e.get('reference') == gap['reference'] for e in t['editions'])):
                raise ValueError(f'{code}: source or grade mismatch')
            if code in EVENTS:
                if pair != EVENTS[code]['questions'] or r['name'] == gap['edition']:
                    raise ValueError(f'{code}: newspaper editions must stay separate')
            elif (r['name'], r['volume']) != (gap['edition'], gap['volume']):
                raise ValueError(f'{code}: wrong original volume')
            clause, = [c for c in clauses[r['standard']] if c['section'] == r['section']
                       and t['id'] in c['topics'] and set(pair) <= set(c['questions'])]
            if clause['reference'] != r['standard_sources'][0]['url']:
                raise ValueError(f'{code}: curriculum page mismatch')
            for qid, transfer in zip(pair, [False, True], strict=True):
                q = questions[qid]
                if (q['topic'] != t['id'] or bool(q.get('transfer')) != transfer or qid in bank
                        or ('.r778-' in qid) != (code not in EVENTS)):
                    raise ValueError('Incorrect exercise ' + qid)
                bank[qid] = q
    return rows, bank


def tables(rows, bank):
    review = [['组号', '学科', '年级', '题目', '知识点', '配题版本', '册次', '印刷页或版次', 'PDF文件页',
               '配题入口', '对读原件', '定位说明', '课标条款', '课标印刷页', '课标文件页', '课标入口',
               '基础题', '迁移题', '补齐原册页码']]
    answers = [['组号', '类别', '题号', '答案', '解析']]
    for r in rows:
        code = r['id']
        standard = r['standard_sources'][0]
        if code in EVENTS:
            also = EVENTS[code]['paper']['url']
        elif code == 'V078':
            also = read(HERE / 'ias.json')['reference']
        else:
            also = ' | '.join(s['url'] for s in r['sources'])
        review.append([code, r['subject'], r['grade'], '沿用' if code in EVENTS else '新增', r['title'],
                       r['name'], r['volume'], r['printed'], r['leaf'], r['reference'], also,
                       r['location'], r['section'], standard['printed'], standard['pdf'], standard['url'],
                       *r['questions'], '是' if code == 'V078' else '否'])
        for key in r['questions']:
            q = bank[key]
            answers.append([code, '迁移' if q['transfer'] else '基础', key, 'ABC'[q['correct']], q['feedback']])
    return {'review.csv': sheet(review), 'teacher/answers.csv': sheet(answers)}


def references(r):
    code, std = r['id'], r['standard_sources'][0]
    if code == 'V048':
        refs = [link(r['reference'], '原通报')]
        refs += [link(s['url'], caption) for s, caption in zip(r['sources'], ('图 2', '表 1'), strict=True)]
        note = '年度断面比例和湖库指数使用不同统计单位。图表编号不作页码。'
    elif code == 'V078':
        refs = [link(r['reference'], 'A1042 · PDF 第 8 页'),
                link(r['reader'] + '#page=9', '第 20 段'), link(read(HERE / 'ias.json')['reference'], '基金会简介')]
        note = '练习用2021年版第18段。新修订说明另见基金会网页。'
    else:
        e = EVENTS[code]
        refs = [link(r['reference'], f"配题 · 海外版第 {r['printed']} 版"),
                link(e['paper']['url'], f"对读 · 国内版第 {e['paper']['printed']} 版"),
                link(e['wire']['url'], '新华社通稿')]
        note = e['decision']
    refs.append(link(std['url'], f"课标第 {std['printed']} 页"))
    return '<aside>' + ' · '.join(refs) + '<p>' + escape(r['section']) + '</p><p>' + escape(note) + '</p></aside>'


def workbook(rows, bank, teacher):
    cards = []
    for r in rows:
        code = r['id']
        title, reading = FRAMES[code]
        tag, kind = ('compare', '报纸对读') if code in EVENTS else (
            ('web', '年度图表') if code == 'V048' else ('page', '准则正文'))
        grade = '高三' if r['grade'] == 12 else '高一'
        intro = f'{code}　{grade}{r["subject"]}　<em>{kind}</em>'
        tasks = ''.join(question(bank[q], teacher) for q in r['questions'])
        space = '' if teacher else '<footer>基础题 ____　迁移题 ____<p>我采用的证据</p><span></span></footer>'
        cards.append(f'<article id="{code}" data-kind="{r["subject"]}" data-material="{tag}">'
                     f'<header>{intro}</header><h2>{title}</h2><p class="reading">{reading}</p>'
                     + (references(r) if teacher else '') + tasks + space + '</article>')
    nav = '<nav><a href="water.html">比较流域与湖库</a>'
    if teacher:
        nav += ('<a href="student/index.html">学生卷</a><a href="review.csv">原件与课标</a>'
                '<a href="teacher/answers.csv">答案表</a><a href="remaining.csv">待核清单</a>')
    score = '<button id="score">核对所选</button><output id="result" aria-live="polite"></output>' if teacher else ''
    return Template((HERE / 'workbook.html.in').read_text(encoding='utf-8')).substitute(
        role='教师卷' if teacher else '学生卷', nav=nav + '</nav>', cards='\n'.join(cards), score=score,
        intro='两组新题，两组报纸对读。选择学科或资料类型后，每组打印一页。' if teacher
        else '先读材料，每组选两个答案。选定题组后可打印，写下你的依据。').encode()


def documents():
    rows, bank = selections()
    files = tables(rows, bank)
    files['index.html'] = workbook(rows, bank, True)
    files['student/index.html'] = workbook(rows, bank, False)
    files['water.html'] = files['student/water.html'] = (HERE / 'water.html').read_bytes()
    files['remaining.csv'] = (HERE / 'remaining.csv').read_bytes()
    for name in DOCS:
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
    print('R778 OK · 2 new pairs, 2 comparison pairs, 145 open records')


if __name__ == '__main__':
    main()
