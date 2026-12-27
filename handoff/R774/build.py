"""Build the offline R774 storage simulator, readings and chapter exercises."""
import argparse
from html import escape
from pathlib import Path
from runpy import run_path
from string import Template
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

HERE = Path(__file__).resolve().parent
CONTENT = HERE.parents[1] / 'content'
PACK = HERE / 'Knowhow-R774-handoff.zip'
TABLES = ('review.csv', 'remaining.csv')
PREV = run_path(str(HERE.parent / 'R770/build.py'))
read, sheet, link = PREV['read'], PREV['sheet'], PREV['link']
# Source label, question and short reading for offline use.
LESSONS = {
    'V033': ('另册印本', '高三化学 · 电池储能', '能输出多大功率，又能坚持多久？',
             '材料中的平均功率指各装置功率容量的平均值。把单台设备的功率和能量分别记在两列。为一项供电任务画一条时间轴，在上面写出所需功率和持续时间，想想两列数值各能帮助你检查什么。'),
    'V039': ('另册印本', '高三地理 · 海域试采', '同一海域，怎样比较两轮试采？',
             '论文引言列出两轮试采的产气天数、累计产量和日均产量，还给出首轮单日最高产量。为每个数字写上单位，标明统计时段，再给两轮记录拟一个可比较的标题。'),
    'V045': ('另册印本', '高三地理 · 学校避震', '两幅图记录的是两个阶段吗？',
             '把图上能直接看到的场所、人物和活动写下来。用另一种颜色标出从图注或演练记录中得到的信息，看看哪些判断需要更多证据。'),
    'V076': ('原始附表', '高三思想政治 · 工业企业利润', '收入增加，利润一定增加吗？',
             '阅读企业统计表时，先对齐年份和企业范围，再分别圈出收入、成本与利润三栏。注意同一栏中的金额和增速分别使用什么单位。'),
    'V077': ('同文文件页', '高三思想政治 · 居民消费支出', '多花了钱，占比就更高吗？',
             '分别为全国、城镇和农村居民画三行，每行记录一项消费和消费总额。核对每个数对应的人群，再考虑怎样比较不同人群的消费结构。'),
}


def selections():
    old = read(HERE.parent / 'R773/remaining.json')
    remaining = read(HERE / 'remaining.json')
    if remaining != [r for r in old if r['id'] != 'V077'] or len(remaining) != 150:
        raise ValueError('Only V077 gained an original PDF locator')
    rows = {p['id']: p for group in ('pages', 'data', 'alternates')
            for p in read(HERE / (group + '.json'))}
    if rows.keys() != LESSONS.keys():
        raise ValueError('Unexpected lesson set')
    records, bank = [], {}
    for stem in ('chemistry', 'geography', 'politics'):
        catalog = read(CONTENT / 'subjects' / (stem + '.json'))
        curriculum = read(CONTENT / 'standards' / (stem + '.json'))
        topics = {r['id']: r for r in catalog['topics']}
        bank.update({q['id']: q for q in catalog['questions'] if '.r774-' in q['id']})
        for code in LESSONS:
            p = rows[code]
            if not p['topic'].startswith(stem + '.'):
                continue
            topic = topics[p['topic']]
            before, = [r for r in old if r['id'] == code]
            book = PREV['before_r788'](topic)[p['index']]
            src, c = p['sources'][0], p['standard_sources'][0]
            if (before['topic'] != topic['id'] or p['title'] != topic['title']
                    or book['grade'] != topic['grade'] or book['diagnostic_questions'] != p['questions']
                    or any(p[k] != book[k] for k in ('name', 'volume', 'chapter', 'unit', 'location',
                                                      'reference', 'reader', 'grade'))
                    or ((book['name'], book['volume']) == (before['edition'], before['volume'])) != (code in ('V076', 'V077'))
                    or (src['url'], src['printed'], src['pdf']) != (p['reference'], p['printed'], p['leaf'])):
                raise ValueError('Source mismatch ' + code)
            rule, = [r for r in curriculum[p['standard']] if r['section'] == p['section']]
            if (p['topic'] not in rule['topics'] or not set(p['questions']) <= set(rule['questions'])
                    or (code == 'V033' and (p['standard'] not in rule['evidence_sources']
                                            or [x['printed'] for x in p['standard_sources']] != [59, 60]))
                    or (code != 'V033' and (rule['printed_pages'] != [c['printed']]
                                            or rule['reference'] != c['url']))):
                raise ValueError('Curriculum mismatch ' + code)
            for key, mode in zip(p['questions'], ['basic', 'transfer'], strict=True):
                q = bank[key]
                if (q['topic'] != p['topic'] or not q['textbook_only'] or q['transfer'] != (mode == 'transfer')
                        or q['type'] != 'choice' or key != p['topic'] + '.r774-' + code.lower() + '-' + mode):
                    raise ValueError('Wrong question ' + key)
            records.append(p)
    if [p['id'] for p in records] != list(LESSONS) or len(bank) != 10:
        raise ValueError('Expected five exercise pairs')
    return records, bank, remaining


def tables(pages, bank, remaining):
    review = ['登记号 学科 年级 版本 册次 知识点编号 知识点 选练依据 原登记补页 位置 印刷页 PDF页 选练链接 网页对读 核验对象 SHA256 课标条目 课标印刷页 课标PDF页 课标链接 基础题号 迁移题号 对读说明'.split()]
    answers = ['登记号 学科 年级 题型 题号 答案 选项内容 解析'.split()]
    for p in pages:
        def columns(field):
            return ' / '.join(str(c[field]) for c in p['standard_sources'])

        source = p["sources"][0]
        review.append([p['id'], p['subject'], p['grade'], p['name'], p['volume'], p['topic'], p['title'],
                       LESSONS[p['id']][0], '是' if p['id'] == 'V077' else '否', p['location'], p['printed'] or '',
                       p['leaf'] or '', p['reference'], p['reader'], source['locator'], p['sources'][0]['sha256'], p['section'],
                       columns('printed'), columns('pdf'), columns('url'), *p['questions'], p['reason']])
        for key in p['questions']:
            q = bank[key]
            answers.append([p['id'], p['subject'], p['grade'], '迁移' if q['transfer'] else '基础', key,
                            'ABC'[q['correct']], q['options'][q['correct']], q['feedback']])
    todo = ['登记号 学科 版本 册次 知识点编号 原登记状态 待核理由 原登记链接'.split()]
    for r in remaining:
        todo.append([r[k] for k in ('id', 'subject', 'edition', 'volume', 'topic', 'status', 'reason', 'reference')])
    return {'review.csv': sheet(review), 'teacher/answers.csv': sheet(answers),
            'remaining.csv': sheet(todo)}


def references(p):
    code = p['id']
    label = {'V076': '统计局附表', 'V077': '同文 PDF 第 4 页'}.get(code, f"印刷第 {p['printed']} 页")
    links = [link(p['reference'], label), link(p['reader'], '原登记网页')]
    if code == 'V033':
        links.insert(0, '<a href="power.html">储能实验</a>')
    if code == 'V077':
        links.append(link(read(HERE / 'statistics.json')[code]['book']['url'], '统计局附表'))
    for c in p['standard_sources']:
        links.append(link(c['url'], f"课标第 {c['printed']} 页"))
    return ('<aside>' + ' · '.join(links) + '<p>' + escape(p['section']) + '</p><p>'
            + escape(p['location']) + '</p><details><summary>核查依据</summary><div>'
            + escape(p['reason']) + '</div></details></aside>')


def workbook(pages, bank, teacher):
    cards = []
    for p in pages:
        code = p['id']
        kind = p['topic'].split('.')[0]
        badge, work, title, reading = LESSONS[code]
        questions = ''.join(PREV['question'](bank[q], teacher) for q in p['questions'])
        space = '' if teacher else ('<footer>姓名 ____________　班级 ____________　日期 ____________'
                                    '<p>写下支持你判断的材料，并说明理由。</p><span></span><span></span></footer>')
        cards.append(f'<article id="{code}" data-kind="{kind}"><header>{code}　{badge}　·　{work}</header>'
                     f'<h2>{title}</h2><p class="reading"><b>读前准备</b>　{reading}</p>'
                     + (references(p) if teacher else '') + questions + space + '</article>')
    nav = ('<nav><a href="student/index.html">学生卷</a><a href="power.html">储能实验</a>'
           '<a href="review.csv">原件与课标</a><a href="teacher/answers.csv">答案表</a>'
           '<a href="remaining.csv">待核清单</a></nav>') if teacher else ''
    score = '<button id="score">核对所选</button><output id="result"></output>' if teacher else ''
    return Template((HERE / 'workbook.html.in').read_text(encoding='utf-8')).substitute(
        role='教师卷' if teacher else '学生卷', nav=nav, cards='\n'.join(cards), score=score,
        intro='按学科选题，或打开储能实验，比较不同电池能否完成同一任务。教师卷打印时含答案和解析。' if teacher
        else '每组两道题。先读材料，再比较各项判断的依据。打印时只保留筛选出的题组。').encode()


def documents():
    pages, bank, pending = selections()
    files = tables(pages, bank, pending)
    files['index.html'] = workbook(pages, bank, True)
    files['student/index.html'] = workbook(pages, bank, False)
    for name in ('pages', 'alternates', 'data', 'statistics', 'geography', 'energy', 'power', 'remaining'):
        files['teacher/' + name + '.json'] = (HERE / (name + '.json')).read_bytes()
    template = (HERE / 'power.html.in').read_text(encoding='utf-8')
    data = files['teacher/power.json'].decode().strip()
    files['power.html'] = template.replace('__POWER__', data).encode()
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
    print('R774 OK · 1 original PDF, 3 separate editions, 1 data table, 10 questions, 150 open records')


if __name__ == '__main__':
    main()
