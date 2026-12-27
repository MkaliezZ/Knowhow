"""Build the offline R775 mobile storage lab, cloud observations and science worksheets."""
import argparse
from html import escape
from pathlib import Path
from runpy import run_path
from string import Template
from tempfile import TemporaryDirectory
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

HERE = Path(__file__).resolve().parent
CONTENT = HERE.parents[1] / 'content'
PACK = HERE / 'Knowhow-R775-handoff.zip'
TABLES = ('review.csv', 'remaining.csv', 'science.csv')
PREV = run_path(str(HERE.parent / 'R770/build.py'))
read, sheet, link = PREV['read'], PREV['sheet'], PREV['link']
SCIENCE = run_path(str(HERE / 'render_science.py'))
LESSONS = {
    'V012': ('讲义印刷页', '高三信息科技 · TinyDB 双表删除', '同名的桥，删掉的是哪一座？',
             '在纸上画两列，一列写地点名，一列写定位编号。在最左边加一列序号。圈出准备删去的一行，比较操作前、操作后和重开应用后三个时刻的记录。'),
    'V013': ('讲义文件页', '高三信息科技 · CloudDB 事件', '最后到达的值，就是最新的吗？',
             '把主动查询和收到通知分两行记录。为每次查询画一条从发出到收到的线段，标上对象。观察线段的起点和终点是否总按同样的次序排列。'),
    'V014': ('讲义文件页', '高三信息科技 · 数据地图', '同名的字段，藏在哪一层？',
             '把一条天气记录画成几层相套的方框，用序号标出列表里的每一项。给所需的类别字段画一条查找路线，再试试当天气列表为空时能走到哪一步。'),
    'V015': ('讲义印刷页', '高三信息科技 · TinyDB 启动读回', '屏幕上的值来自哪里？',
             '为地点和坐标各画一行，分列写下启动前的初始值、存档中能找到的值和重新打开后的显示值。思考怎样选测试数据才能分清默认显示和读回的结果。'),
    'V036': ('异版印刷页', '高三地理 · 沿岸积云', '陆地和海面，镜头拍全了吗？',
             '海风由海面吹向陆地，陆风由陆地吹向海面。画出海岸线，标出两个风向。把白天和夜间的记录分列，留出地方注明相机朝向和观察范围。'),
}
DIRECT = {'V012', 'V013', 'V014', 'V015'}


def selections():
    old = read(HERE.parent / 'R774/remaining.json')
    remaining = read(HERE / 'remaining.json')
    if remaining != [r for r in old if r['id'] not in DIRECT] or len(remaining) != 146:
        raise ValueError('Only the four assigned Mobile CSP readings gained pages')
    mobile = read(HERE / 'mobile.json')
    documents = {a['id']: (mobile['documents'][a['document']], a)
                 for a in mobile['checks'] if a['direct_lesson']}
    cloud = read(HERE / 'cloud.json')['book']
    rows = {p['id']: p for group in ('pages', 'alternates')
            for p in read(HERE / (group + '.json'))}
    if rows.keys() != LESSONS.keys() or documents.keys() != DIRECT:
        raise ValueError('Unexpected lesson set')
    records, bank = [], {}
    for stem in ('information-technology-senior', 'geography'):
        catalog = read(CONTENT / 'subjects' / (stem + '.json'))
        curriculum = read(CONTENT / 'standards' / (stem + '.json'))
        topics = {r['id']: r for r in catalog['topics']}
        bank.update({q['id']: q for q in catalog['questions'] if '.r775-' in q['id']})
        for code in LESSONS:
            p = rows[code]
            if p['topic'] not in topics:
                continue
            topic = topics[p['topic']]
            before, = [r for r in old if r['id'] == code]
            book = topic['editions'][p['index']]
            src, c = p['sources'][0], p['standard_sources'][0]
            if (before['topic'] != topic['id'] or p['title'] != topic['title']
                    or book['grade'] != topic['grade'] or book['diagnostic_questions'] != p['questions']
                    or any(p[k] != book[k] for k in ('name', 'volume', 'chapter', 'unit', 'location',
                                                      'reference', 'reader', 'grade'))
                    or ((book['name'], book['volume']) == (before['edition'], before['volume'])) != (code in DIRECT)
                    or (src['url'], src['printed'], src['pdf']) != (p['reference'], p['printed'], p['leaf'])):
                raise ValueError('Source mismatch ' + code)
            doc, check = documents.get(code, (cloud, cloud))
            if (doc['sha256'] != src['sha256'] or (check['printed'], check['pdf']) != (p['printed'], p['leaf'])
                    or doc['url'] + '#page=' + str(check['pdf']) != p['reference']
                    or before['reference'] != p['reader'] or p['grade'] != 12):
                raise ValueError('Evidence mismatch ' + code)
            rule, = [r for r in curriculum[p['standard']] if r['section'] == p['section']]
            if (p['topic'] not in rule['topics'] or not set(p['questions']) <= set(rule['questions'])
                    or rule['printed_pages'] != [c['printed']] or rule['reference'] != c['url']
                    or p['standard_note'] != rule['outcome']):
                raise ValueError('Curriculum mismatch ' + code)
            for key, mode in zip(p['questions'], ['basic', 'transfer'], strict=True):
                q = bank[key]
                if (q['topic'] != p['topic'] or not q['textbook_only'] or q['transfer'] != (mode == 'transfer')
                        or q['type'] != 'choice' or key != p['topic'] + '.r775-' + code.lower() + '-' + mode):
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
                       LESSONS[p['id']][0], '是' if p['id'] in DIRECT else '否', p['location'], p['printed'] or '',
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
    label = f"印刷第 {p['printed']} 页" if p['printed'] else f"PDF 文件第 {p['leaf']} 页"
    links = [link(p['reference'], label), link(p['reader'], '原登记网页')]
    if code == 'V036':
        links.append(link(read(HERE / 'cloud.json')['revised']['reference'], '1975 年版印刷第 48 页'))
    elif code in ('V012', 'V015'):
        links.append('<a href="tinydb.html">双表实验</a>')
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
    nav = '<nav><a href="tinydb.html">双表实验</a><a href="science.html">科学自测</a>'
    if teacher:
        nav += ('<a href="student/index.html">学生卷</a><a href="review.csv">原件与课标</a>'
                '<a href="teacher/answers.csv">答案表</a><a href="remaining.csv">待核清单</a>')
    nav += '</nav>'
    score = '<button id="score">核对所选</button><output id="result"></output>' if teacher else ''
    return Template((HERE / 'workbook.html.in').read_text(encoding='utf-8')).substitute(
        role='教师卷' if teacher else '学生卷', nav=nav, cards='\n'.join(cards), score=score,
        intro='选择学科或输入题组号。可用双表实验演示删除与重开，另有 31 组科学自测。教师卷打印时含答案和解析。' if teacher
        else '每组两道题。先读材料，再比较各项判断的依据。打印时只保留筛选出的题组。').encode()


def documents():
    pages, bank, pending = selections()
    files = tables(pages, bank, pending)
    files['index.html'] = workbook(pages, bank, True)
    files['student/index.html'] = workbook(pages, bank, False)
    for name in ('pages', 'alternates', 'mobile', 'cloud', 'remaining', 'science', 'it'):
        files['teacher/' + name + '.json'] = (HERE / (name + '.json')).read_bytes()
    files['tinydb.html'] = files['student/tinydb.html'] = (HERE / 'tinydb.html').read_bytes()
    with TemporaryDirectory() as directory:
        root = Path(directory)
        SCIENCE['render'](root)
        files.update({p.relative_to(root).as_posix(): p.read_bytes()
                      for p in root.rglob('*') if p.is_file()})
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
    print('R775 OK · 4 assigned tutorial pages, 1 separate edition, 10 new + 62 science questions, 146 open records')


if __name__ == '__main__':
    main()
