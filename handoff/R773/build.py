"""Build the R773 workbook and check the survey, charter and cash flow lessons."""
import argparse
from html import escape
from pathlib import Path
from runpy import run_path
from string import Template
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

HERE = Path(__file__).resolve().parent
CONTENT = HERE.parents[1] / 'content'
PACK = HERE / 'Knowhow-R773-handoff.zip'
TABLES = ('review.csv', 'remaining.csv')
PREV = run_path(str(HERE.parent / 'R770/build.py'))
read, sheet, link = PREV['read'], PREV['sheet'], PREV['link']
# Source label, question and short reading for offline use.
LESSONS = {
    'V055': ('作者数据', '高三地理 · 调查区图层', '外框重合，调查的范围就相同吗？',
             '把调查区画在透明纸上，分别标出最东、最西、最南和最北的点。用直尺画出外框，再将两张纸叠放。试着指出外框和边界各自能告诉你什么。'),
    'V069': ('同版印本', '高一思想政治 · 中国共产党章程', '引文卡上该填哪一栏？',
             '翻阅一份分章的文件时，留意总纲中的列举顺序和各章的条号。整理材料时，给每张卡片记下出处、段落的主语和它所回答的问题。'),
    'V078': ('另版印本', '高三思想政治 · IAS 7 现金流量表', '这个月赚的钱都到账了吗？',
             '为模拟店铺画两条时间线，一条记收入和费用在何时确认，另一条记实际收款和付款的日期。把跨月的事项圈出，尝试从两条线分别核算。')
}


def selections():
    old = read(HERE.parent / 'R771/remaining.json')
    remaining = read(HERE / 'remaining.json')
    if remaining != [r for r in old if r['id'] != 'V069'] or len(remaining) != 151:
        raise ValueError('Only the charter has gained an original print locator')
    records, bank = [], {}
    for stem, groups in [('geography', ['data']), ('politics', ['pages', 'alternates'])]:
        catalog = read(CONTENT / 'subjects' / (stem + '.json'))
        curriculum = read(CONTENT / 'standards' / (stem + '.json'))
        topics = {r['id']: r for r in catalog['topics']}
        bank.update({q['id']: q for q in catalog['questions'] if '.r773-' in q['id']})
        for group in groups:
            p, = read(HERE / (group + '.json'))
            code = p['id']
            topic = topics[p['topic']]
            before, = [r for r in old if r['id'] == code]
            book = topic['editions'][p['index']]
            src, c = p['sources'][0], p['standard_sources'][0]
            if (before['topic'] != topic['id'] or p['title'] != topic['title']
                    or book['grade'] != topic['grade'] or book['diagnostic_questions'] != p['questions']
                    or any(p[k] != book[k] for k in ('name', 'volume', 'chapter', 'unit', 'location',
                                                      'reference', 'reader', 'grade'))
                    or ((book['name'], book['volume']) == (before['edition'], before['volume'])) != (code != 'V078')
                    or (src['url'], src['printed'], src['pdf']) != (p['reference'], p['printed'], p['leaf'])):
                raise ValueError('Source mismatch ' + code)
            rule, = [r for r in curriculum[p['standard']] if r['section'] == p['section']]
            if (p['topic'] not in rule['topics'] or not set(p['questions']) <= set(rule['questions'])
                    or rule['printed_pages'] != [c['printed']] or rule['reference'] != c['url']):
                raise ValueError('Curriculum mismatch ' + code)
            for key, mode in zip(p['questions'], ['basic', 'transfer'], strict=True):
                q = bank[key]
                if (q['topic'] != p['topic'] or not q['textbook_only'] or q['transfer'] != (mode == 'transfer')
                        or q['type'] != 'choice' or key != p['topic'] + '.r773-' + code.lower() + '-' + mode):
                    raise ValueError('Wrong question ' + key)
            records.append(p)
    if [p['id'] for p in records] != list(LESSONS) or len(bank) != 6:
        raise ValueError('Expected three exercise pairs')
    return records, bank, remaining


def tables(pages, bank, remaining):
    review = ['登记号 学科 年级 版本 册次 知识点编号 知识点 选练依据 原登记补页 位置 印刷页 PDF页 选练链接 网页对读 核验对象 SHA256 课标条目 课标印刷页 课标PDF页 课标链接 基础题号 迁移题号 对读说明'.split()]
    answers = ['登记号 学科 年级 题型 题号 答案 选项内容 解析'.split()]
    for p in pages:
        c = p['standard_sources'][0]
        source = p["sources"][0]
        review.append([p['id'], p['subject'], p['grade'], p['name'], p['volume'], p['topic'], p['title'],
                       LESSONS[p['id']][0], '是' if p['id'] == 'V069' else '否', p['location'], p['printed'] or '',
                       p['leaf'] or '', p['reference'], p['reader'], source['locator'], p['sources'][0]['sha256'], p['section'],
                       c['printed'], c['pdf'], c['url'], *p['questions'], p['reason']])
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
    rule = p['standard_sources'][0]
    extra = ''
    if code == 'V055':
        links = ['<a href="outline.html">调查区叠图</a>', link(p['reference'], '作者图层'), link(p['reader'], '论文摘要')]
        extra = '同一外框下有 490 条记录。让学生先比较两条边界，再讨论 391 条和 99 条分别在数什么。'
    elif code == 'V069':
        links = [link(p['reference'], '印刷第 16 页'), link(p['reader'], '总纲网页')]
        extra = ' · '.join(link(s['url'], '印刷第 ' + str(s['printed']) + ' 页') for s in p['sources'][1:])
    else:
        links = [link(p['reference'], '欧盟公报 L 237/45'), link(p['reader'], '公报网页')]
        ias = read(HERE / 'ias.json')
        extra = ' · '.join([link(ias['original']['url'], '原登记网站'),
                            link(ias['uk']['url'].split('#')[0] + '#page=8', '英国采纳版第 8–9 页')])
    links.append(link(rule['url'], f"课标第 {rule['printed']} 页"))
    return ('<aside>' + ' · '.join(links) + '<p>' + escape(p['section']) + '</p><p>'
            + escape(p['location']) + '</p><details><summary>核查依据</summary><div>'
            + escape(p['reason']) + '<p>' + extra + '</p></div></details></aside>')


def workbook(pages, bank, teacher):
    cards = []
    for p in pages:
        code = p['id']
        kind = 'geo' if code == 'V055' else 'politics'
        badge, work, title, reading = LESSONS[code]
        questions = ''.join(PREV['question'](bank[q], teacher) for q in p['questions'])
        space = '' if teacher else ('<footer>姓名 ____________　班级 ____________　日期 ____________'
                                    '<p>写下支持你判断的材料，并说明理由。</p><span></span><span></span></footer>')
        cards.append(f'<article id="{code}" data-kind="{kind}"><header>{code}　{badge}　·　{work}</header>'
                     f'<h2>{title}</h2><p class="reading"><b>读前准备</b>　{reading}</p>'
                     + (references(p) if teacher else '') + questions + space + '</article>')
    nav = ('<nav><a href="student/index.html">学生卷</a><a href="outline.html">调查区叠图</a>'
           '<a href="review.csv">原件与课标</a><a href="teacher/answers.csv">答案表</a>'
           '<a href="remaining.csv">待核清单</a></nav>') if teacher else ''
    score = '<button id="score">核对所选</button><output id="result"></output>' if teacher else ''
    return Template((HERE / 'workbook.html.in').read_text(encoding='utf-8')).substitute(
        role='教师卷' if teacher else '学生卷', nav=nav, cards='\n'.join(cards), score=score,
        intro='用叠图比较两处边界，再按学科选题。教师卷打印时含答案和解析。' if teacher
        else '每组两道题。先读材料，再比较各项判断的依据。打印时只保留筛选出的题组。').encode()


def documents():
    pages, bank, pending = selections()
    files = tables(pages, bank, pending)
    files['index.html'] = workbook(pages, bank, True)
    files['student/index.html'] = workbook(pages, bank, False)
    for name in ('pages', 'alternates', 'data', 'survey', 'tide', 'ias', 'charter', 'outline', 'remaining'):
        files['teacher/' + name + '.json'] = (HERE / (name + '.json')).read_bytes()
    template = (HERE / 'outline.html.in').read_text(encoding='utf-8')
    data = files['teacher/outline.json'].decode().strip()
    files['outline.html'] = template.replace('__OUTLINE__', data).encode()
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
    print('R773 OK · 1 original page, 1 separate edition, 1 dataset, 6 questions, 151 open records')


if __name__ == '__main__':
    main()
