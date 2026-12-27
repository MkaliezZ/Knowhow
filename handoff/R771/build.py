"""Generate the R771 edition comparison and check every exercise against its live source."""
import argparse
from html import escape
from pathlib import Path
from runpy import run_path
from string import Template
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

HERE = Path(__file__).resolve().parent
CONTENT = HERE.parents[1] / 'content'
PACK = HERE / 'Knowhow-R771-handoff.zip'
TABLES = ('review.csv', 'remaining.csv', 'science.csv')
PREV = run_path(str(HERE.parent / 'R770/build.py'))
read, sheet, link = PREV['read'], PREV['sheet'], PREV['link']
HEADINGS = {
    'V066': '同样两个字母，调换次序说明什么？',
    'V067': '说出范本，就解释了事物的形成吗？',
    'V087': '一幅画能代表美本身吗？',
    'V104': '人和自然的关系在哪一节？',
    'V108': '花蕾、花和果实如何构成一个过程？',
}


# Short, original reading notes keep the exercises usable without an internet connection.
READINGS = {
    'V066': ('亚里士多德《形而上学》卷一',
             '第三章把以水为万物本原的说法归于泰勒斯。第四章转述另一些思想家的观点，借三个字母例子比较形状、次序和位置。试着把字母写在小卡片上，看看每次比较时保留了什么。'),
    'V067': ('亚里士多德《形而上学》卷一',
             '第六章写苏格拉底从具体事例中寻求定义，又写柏拉图怎样看待定义与不断变化的对象。第九章追问，如果只把理念叫作范本，我们是否已经知道具体事物怎样产生？'),
    'V087': ('柏拉图《理想国》卷六',
             '对话先谈可被称为美的许多事物，继而问能否用同一理念把握这些事物的共同本质。接着双方讨论，眼睛所见和思想所把握的对象有什么区别。'),
    'V104': ('费尔巴哈《未来哲学原理》',
             '第 54 节从人赖以生活的自然基础谈起，随后连用人类学和生理学两个学科名称。第 55 节讨论人如何在不同的精神活动中表现自己。留意节号改变时论述的重点。'),
    'V108': ('黑格尔《精神现象学》序言',
             '讨论不同哲学体系之间的分歧时，作者请读者想象一株植物。花开时，原来的花蕾不见了。等到果实形成，花又让了位。再把观察的时间拉长，考察植株的整个生命过程。'),
}


def selections():
    old = read(HERE.parent / 'R769/remaining.json')
    remaining = read(HERE / 'remaining.json')
    pages, web = read(HERE / 'pages.json'), read(HERE / 'web.json')
    if ([p['id'] for p in pages] != ['V104', 'V108'] or [p['id'] for p in web] != ['V066', 'V067', 'V087']
            or remaining != [r for r in old if r['id'] not in ('V104', 'V108')] or len(remaining) != 152):
        raise ValueError('Only two original translation exercises have verified print pages')
    catalog = read(CONTENT / 'subjects/politics.json')
    curriculum = read(CONTENT / 'standards/politics.json')
    topics = {r['id']: r for r in catalog['topics']}
    bank = {q['id']: q for q in catalog['questions'] if '.r771-' in q['id']}
    old = {r['id']: r for r in old}
    scans = {r['id']: r for r in read(HERE / 'editions.json')}
    greek = read(HERE / 'greek.json')['books']
    for p in web + pages:
        code = p['id']
        topic = topics[p['topic']]
        before, book = old[code], topic['editions'][p['index']]
        src = p['sources'][0]
        if (book['name'] != before['edition'] or book['volume'] != before['volume']
                or before['topic'] != topic['id'] or p['title'] != topic['title']
                or book['grade'] != 12 or topic['grade'] != 12 or book['diagnostic_questions'] != p['questions']
                or any(p[k] != book[k] for k in ('name', 'volume', 'chapter', 'unit', 'location', 'reference'))
                or (src['url'], src['printed'], src['pdf']) != (p['reference'], p['printed'], p['leaf'])):
            raise ValueError('Source mismatch ' + code)
        if code in scans:
            r = scans[code]
            if (r['reference'] != before['reference'] or p['reader'] != book['reader']
                    or p['reader'].split('#')[0] != before['reference']
                    or not any(s['url'] + '#page=' + str(s['pdf']) == src['url']
                               and all(s[k] == src[k] for k in ('printed', 'pdf', 'sha256'))
                               for s in r['sources'])):
                raise ValueError('Edition mismatch ' + code)
            p['note'] = r['scope']
        else:
            text, = [b for b in greek if code in b['ids']]
            if (src['sha256'] != text['original']['sha256'] or src['url'] != before['reference']
                    or any(v is not None for v in (p['printed'], p['leaf']))):
                raise ValueError('Unbound web reading ' + code)
            p['compare'] = [(r, next(s for s in text['sources'] if s['pdf'] == r['pdf']))
                            for r in text['comparisons'] if r['id'] == code]
            p['note'] = text['publication']
        rule, = [r for r in curriculum[p['standard']] if r['section'] == p['section']]
        if (p['topic'] not in rule['topics'] or not set(p['questions']) <= set(rule['questions'])
                or rule['printed_pages'] != [35] or rule['reference'] != p['standard_sources'][0]['url']):
            raise ValueError('Curriculum mismatch ' + code)
        for j, key in enumerate(p['questions']):
            q = bank[key]
            if (q['topic'] != p['topic'] or not q['textbook_only'] or q['transfer'] is not bool(j)
                    or q['type'] != 'choice' or key != p['topic'] + '.r771-' + code.lower()
                    + ('-transfer' if j else '-basic')):
                raise ValueError('Wrong question ' + key)
    if len(bank) != 10:
        raise ValueError('Expected ten distinct exercises')
    return web + pages, bank, remaining


def evidence_table(remaining):
    scope = read(HERE / 'science.json')
    by_id = {r['id']: r for r in remaining}
    rows = ['登记号 学科 知识点编号 版本 册次 原登记链接 复核内容 复核入口 仍需原件 印刷页'.split()]

    def record(code, fact, url, missing):
        row = by_id[code]
        rows.append([code, row['subject'], row['topic'], row['edition'], row['volume'],
                     row['reference'], fact, url, missing, ''])

    it = scope['it']
    for book, check in zip(it['books'], it['checks'][-2:], strict=True):
        for code in book['ids']:
            record(code, 'ISBN ' + book['isbn'] + '。' + check['locator'], check['url'],
                   '上海科技教育出版社郑骏主编选修本的版权页、目录和相应正文书页。')
    j, t = scope['journal'], scope['tide']
    record(j['id'], j['journal'] + ' ' + j['volume'] + '(' + j['issue'] + ') · ' + j['article']
           + ' · DOI ' + j['doi'] + '。' + j['limit'], j['sources'][0]['url'], '原刊正文与对应图表。')
    record(t['id'], f"{t['library']}高中教材清单第{t['record']}项，登记号 {t['registration']}，索书号 "
           + t['call_number'] + '。' + t['limit'], t['sources'][0]['url'] + '#high_school',
           '同一印次的版权页和图 2.28 所在书页，须能看清页码。')
    return sheet(rows)


def tables(pages, bank, remaining):
    review = ['登记号 学科 年级 版本 册次 知识点编号 知识点 选练依据 位置 印刷页 PDF页 选练链接 网页对读 SHA256 课标条目 课标印刷页 课标PDF页 课标链接 基础题号 迁移题号 对读说明'.split()]
    answers = ['登记号 学科 年级 题型 题号 答案 选项内容 解析'.split()]
    for p in pages:
        c = p['standard_sources'][0]
        review.append([p['id'], p['subject'], p['grade'], p['name'], p['volume'], p['topic'], p['title'],
                       '英译本书影' if p['printed'] else '网页原文', p['location'], p['printed'] or '',
                       p['leaf'] or '', p['reference'], p['reader'], p['sources'][0]['sha256'], p['section'],
                       c['printed'], c['pdf'], c['url'], *p['questions'], p['reason']])
        for key in p['questions']:
            q = bank[key]
            answers.append([p['id'], p['subject'], p['grade'], '迁移' if q['transfer'] else '基础', key,
                            'ABC'[q['correct']], q['options'][q['correct']], q['feedback']])
    todo = ['登记号 学科 版本 册次 知识点编号 原登记状态 待核理由 原登记链接'.split()]
    for r in remaining:
        todo.append([r[k] for k in ('id', 'subject', 'edition', 'volume', 'topic', 'status', 'reason', 'reference')])
    return {'review.csv': sheet(review), 'teacher/answers.csv': sheet(answers),
            'science.csv': evidence_table(remaining), 'remaining.csv': sheet(todo)}


def references(p):
    rule = p['standard_sources'][0]
    links = [link(p['reader'], '网页原段'), link(rule['url'], '课标第35页')]
    if p['printed']:
        links.insert(0, link(p['reference'], f"书影第{p['printed']}页"))
        extra = ' · '.join(link(s['url'], title) for s, title in zip(p['cover_sources'], ['扉页', '版权页']))
        extra += '<p>' + escape(p['reason']) + '</p>'
        if p['id'] == 'V108':
            record, = [r for r in read(HERE / 'editions.json') if r['id'] == 'V108']
            other, = [s for s in record['sources'] if s['printed'] == 68 and s['pdf'] == 66]
            extra += link(other['url'] + '#page=66', '另一份扫描 · 印刷第68页，PDF第66页')
    else:
        extra = '<p>对读书影　' + escape(p['note']) + '</p><ul>'
        for r, src in p['compare']:
            label = 'PDF 第' + str(r['pdf']) + '页'
            if r['printed']:
                label += ' · 印刷第' + str(r['printed']) + '页'
            extra += '<li>' + link(src['url'], label) + '　' + escape(r['locator']) + '</li>'
        extra += '</ul>印本供对读。MIT 网页没有指定这份书影为底本。'
    return ('<aside>' + ' · '.join(links) + '<p>' + escape(p['section']) + '</p><p>'
            + escape(p['location']) + '</p><details><summary>对读原件与版本说明</summary><div>'
            + extra + '</div></details></aside>')


def workbook(pages, bank, teacher):
    cards = []
    for p in pages:
        kind = 'page' if p['printed'] else 'web'
        badge = '印本选练' if p['printed'] else '网页选练'
        questions = ''.join(PREV['question'](bank[q], teacher) for q in p['questions'])
        code = p['id']
        work, reading = READINGS[code]
        space = '' if teacher else ('<footer>姓名 ____________　班级 ____________　日期 ____________'
                                    '<p>写下支持你判断的材料，并说明理由。</p><span></span><span></span></footer>')
        cards.append(f'<article id="{code}" data-kind="{kind}"><header>{code}　{badge}　·　{work}</header>'
                     f'<h2>{HEADINGS[code]}</h2><p class="reading"><b>选段导读</b>　{reading}</p>'
                     + (references(p) if teacher else '') + questions + space + '</article>')
    nav = ('<nav><a href="student/index.html">学生卷</a><a href="review.csv">原典与课标</a>'
           '<a href="teacher/answers.csv">答案表</a><a href="science.csv">理科原件核查</a></nav>') if teacher else ''
    score = '<button id="score">核对所选</button><output id="result"></output>' if teacher else ''
    return Template((HERE / 'workbook.html.in').read_text(encoding='utf-8')).substitute(
        role='教师卷' if teacher else '学生卷', nav=nav, cards='\n'.join(cards), score=score,
        intro='展开版本说明，可并排打开网页原文和印本。教师卷打印时含解析。' if teacher
        else '每组两道题。先读材料，再比较各项判断的依据。打印时只保留筛选出的题组。').encode()


def documents():
    pages, bank, pending = selections()
    files = tables(pages, bank, pending)
    files['index.html'] = workbook(pages, bank, True)
    files['student/index.html'] = workbook(pages, bank, False)
    for name in ('pages', 'web', 'editions', 'greek', 'science', 'remaining'):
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
    print('R771 OK · 2 paginated and 3 web readings, 10 new questions, 152 open records')


if __name__ == '__main__':
    main()
