"""Build and verify the R776 source readings, field survey and practice sheets."""
import argparse
from html import escape
from pathlib import Path
from runpy import run_path
from string import Template
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

HERE = Path(__file__).resolve().parent
CONTENT = HERE.parents[1] / 'content'
PACK = HERE / 'Knowhow-R776-handoff.zip'
TABLES = ('review.csv', 'remaining.csv')
PREV = run_path(str(HERE.parent / 'R770/build.py'))
read, sheet, link, question = (PREV[k] for k in ('read', 'sheet', 'link', 'question'))
SOURCES = ('alternates', 'web', 'china', 'cases', 'field', 'biology', 'chem', 'history')
STEMS = {'地理': 'geography', '生物': 'biology', '历史': 'history', '化学': 'chemistry'}
LESSONS = {
    'V038': ('同一条消息，有几个日期？', '画一条时间线，分别标出机构发布消息和报纸刊登报道的日期。再用箭头表示每段材料来自谁。'),
    'V058': ('沙丘上的颜色代表什么？', '把海侧到内陆画成一条线，沿线标出丘顶和洼地。给实际布设的样点和用邻近样点推算的位置各选一个符号。'),
    'V059': ('冰斗后壁到底有多高？', '画一幅剖面，标出后壁两端和谷底的观测点。在图上分别画一条竖线和一条横线，说明它们量的是哪段距离。'),
    'V060': ('从哪里看这条冰川谷？', '在草图旁画一幅简单的方位图。把相机所在的位置和被拍摄的景物分别标出，再画出照片的取景范围。'),
    'V061': ('行前档案还缺哪一项？', '准备一张审核表，为每条材料写下日期、版本与证据来源。以下两题只讨论模拟档案的完整性。'),
    'V142': ('两次记录对得上吗？', '把每条虚构记录的初筛结果和核实结果分成两列，留出“未核实”的位置。练习只用匿名的课堂数据。'),
    'V031-web': ('循环流量该计入哪一个分母？', '用两个框分别圈出反应器和完整流程。把每个流量标在对应的边界上。'),
    'V032-web': ('一股物料从哪里来，又到哪里去？', '沿流程图标出入口、出口和返回上游的路线。为各个单元写出输入和输出的变化。'),
    'V034-web': ('脚注里的页码指向哪份材料？', '写出能让同伴找到原文的线索。将通告要求与现场记录分开，看看各自能说明什么。'),
    'V038-web': ('怎样给交涉公告写资料卡？', '2025 年 5 月 4 日，中国外交部网站发布消息，记载外交部亚洲司司长就公告所述的日本民用飞机事件向日本驻华使馆首席公使提出交涉，并说明中方立场。'),
    'V043-web': ('发布者记下了什么行动？', '日本外务省 2025 年 5 月 3 日的新闻稿先叙述其对相关海空事件的说法，随后记载该省官员当日下午召见中国驻日使馆外交人员并提出抗议。'),
}


def selections():
    pending = read(HERE.parent / 'R775/remaining.json')
    gaps = {g['id']: g for g in pending}
    rows = {a['id']: a for a in read(HERE / 'alternates.json')}
    rows.update({a['id'] + '-web': a for a in read(HERE / 'web.json')})
    if len(gaps) != 146 or set(LESSONS) != rows.keys():
        raise ValueError('Incomplete set of sources')
    bank = {}
    for subject, stem in STEMS.items():
        catalog = read(CONTENT / 'subjects' / (stem + '.json'))
        curriculum = read(CONTENT / 'standards' / (stem + '.json'))
        topics = {t['id']: t for t in catalog['topics']}
        questions = {q['id']: q for q in catalog['questions']}
        for anchor, r in rows.items():
            if r['subject'] != subject:
                continue
            code, web = r['id'], anchor.endswith('-web')
            gap, topic = gaps[code], topics[r['topic']]
            book = topic['editions'][r['index']]
            same = (book['name'], book['volume']) == (gap['edition'], gap['volume'])
            if (web != same or gap['topic'] != r['topic'] or topic['title'] != r['title']
                    or gap['reference'] != (r['reference'] if web else r['reader'])
                    or any(book[k] != r[k] for k in ('name', 'volume', 'grade', 'chapter', 'reference'))
                    or book['diagnostic_questions'] != r['questions'] or r['grade'] != topic['grade']):
                raise ValueError('Unexpected registration ' + anchor)
            if web:
                if r['leaf'] is not None or r['printed'] is not None:
                    raise ValueError('Web readers remain unpaginated')
            elif (book['location'] != r['location'] or book['reader'] != r['reader']
                  or not r['reference'].endswith('#page=' + str(r['leaf']))):
                raise ValueError('Unexpected separate source ' + anchor)
            rule, = [s for s in curriculum[r['standard']] if s['section'] == r['section']]
            src, = r['standard_sources']
            if (r['topic'] not in rule['topics'] or not set(r['questions']) <= set(rule['questions'])
                    or (subject != '化学' and (rule['reference'] != src['url']
                                             or rule['printed_pages'] != [src['printed']]))
                    or (subject == '化学' and f"第 {src['printed']} 页" not in rule['section'])):
                raise ValueError('Curriculum mismatch ' + anchor)
            for key, transfer in zip(r['questions'], (False, True), strict=True):
                q = questions[key]
                if (key in bank or q['topic'] != r['topic'] or q['type'] != 'choice'
                        or not q['textbook_only'] or q['transfer'] != transfer or ('.r776-' in key) == web):
                    raise ValueError('Question mismatch ' + key)
                bank[key] = q
    if len(bank) != 22:
        raise ValueError('Expected eleven exercise pairs')
    return [(anchor, rows[anchor]) for anchor in LESSONS], bank


def tables(rows, bank):
    review = ['题组 登记号 学科 年级 选练依据 版本 册次 知识点编号 知识点 章节 印刷页或版 PDF文件页 资料链接 对读链接 课标条目 课标印刷页 课标PDF页 课标链接 基础题号 迁移题号 核查说明'.split()]
    answers = ['题组 学科 年级 题型 题号 答案 选项内容 解析'.split()]
    for anchor, r in rows:
        src, = r['standard_sources']
        review.append([anchor, r['id'], r['subject'], r['grade'], '原网页' if not r['leaf'] else '另册',
                       r['name'], r['volume'], r['topic'], r['title'], r['chapter'], r['printed'] or '',
                       r['leaf'] or '', r['reference'], r['reader'], r['section'], src['printed'], src['pdf'],
                       src['url'], *r['questions'], r['reason']])
        for key in r['questions']:
            q = bank[key]
            answers.append([anchor, r['subject'], r['grade'], '迁移' if q['transfer'] else '基础', key,
                            'ABCD'[q['correct']], q['options'][q['correct']], q['feedback']])
    return {'review.csv': sheet(review), 'teacher/answers.csv': sheet(answers),
            'remaining.csv': (HERE.parent / 'R775/remaining.csv').read_bytes()}


def references(r):
    code, leaf = r['id'], r['leaf']
    src, = r['standard_sources']
    links = []
    if leaf:
        label = f'PDF 文件第 {leaf} 页'
        if r['printed']:
            label = ('第 1 版' if code == 'V038' else '印刷第 3 页') + ' · ' + label
        links += [link(r['reference'], label), link(r['reader'], '原登记网页')]
    else:
        links.append(link(r['reference'], '原登记网页'))
        if code == 'V043':
            links.append(link(r['reader'], '网页存档'))
        if code == 'V034':
            links.append(link(read(HERE / 'history.json')['documents']['print2005']['snapshot'], '2005 年打印版存档'))
        if code in ('V031', 'V032'):
            links.append(link(read(HERE / 'chem.json')['examples']['url'], '同模块例题页'))
    links.append(link(src['url'], f"课标第 {src['printed']} 页"))
    return ('<aside>' + ' · '.join(links) + '<p>' + escape(r['section']) + '</p><p>'
            + escape(r.get('location', r['chapter'])) + '</p><details><summary>核查依据</summary><div>'
            + escape(r['name'] + ' · ' + r['volume'] + '。' + r['reason']) + '</div></details></aside>')


def workbook(rows, bank, teacher):
    cards = []
    for anchor, r in rows:
        title, reading = LESSONS[anchor]
        badge = '原网页 · 已有题' if not r['leaf'] else '另册 · 新题'
        grade = {10: '高一', 12: '高三'}[r['grade']]
        tag = 'web' if not r['leaf'] else 'page'
        intro = f"{r['id']}　{grade}{r['subject']}　·　{badge}"
        lab = '<a href="survey.html">打开冰斗剖面实验</a>' if anchor == 'V059' else ''
        tasks = ''.join(question(bank[q], teacher) for q in r['questions'])
        space = '' if teacher else ('<footer>姓名 ____________　班级 ____________　日期 ____________'
                                    '<p>写下支持你判断的材料，并说明理由。</p><span></span><span></span></footer>')
        cards.append(f'<article id="{anchor}" data-kind="{r["subject"]}" data-material="{tag}">'
                     f'<header>{intro}</header><h2>{title}</h2><p class="reading">{reading}</p>{lab}'
                     + (references(r) if teacher else '') + tasks + space + '</article>')
    nav = '<nav><a href="survey.html">冰斗剖面实验</a>'
    if teacher:
        nav += ('<a href="student/index.html">学生卷</a><a href="review.csv">原件与课标</a>'
                '<a href="teacher/answers.csv">答案表</a><a href="remaining.csv">待核清单</a>')
    nav += '</nav>'
    score = '<button id="score">核对所选</button><output id="result" aria-live="polite"></output>' if teacher else ''
    return Template((HERE / 'workbook.html.in').read_text(encoding='utf-8')).substitute(
        role='教师卷' if teacher else '学生卷', nav=nav, cards='\n'.join(cards), score=score,
        intro='6 组新题取材于另册资料，5 组复用原网页配题。搜索 V038 可对读两组。打印教师卷时附答案和解析。' if teacher
        else '每组先读材料，再答两道题。可选学科、资料类型或题组号，打印时只保留所选题组。').encode()


def documents():
    rows, bank = selections()
    files = tables(rows, bank)
    files['index.html'] = workbook(rows, bank, True)
    files['student/index.html'] = workbook(rows, bank, False)
    for name in SOURCES:
        files['teacher/' + name + '.json'] = (HERE / (name + '.json')).read_bytes()
    files['survey.html'] = files['student/survey.html'] = (HERE / 'survey.html').read_bytes()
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
    print('R776 OK · 6 new + 5 existing pairs, 22 questions, 146 open records')


if __name__ == '__main__':
    main()
