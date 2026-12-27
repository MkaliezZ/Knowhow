"""Build or check the R767 workbook, original-volume queue and original reading exercises."""
import argparse
from pathlib import Path
from runpy import run_path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

HERE = Path(__file__).resolve().parent
PACK = HERE / 'Knowhow-R767-handoff.zip'
BASE = run_path(str(HERE.parent / 'R757/build.py'))
read, sheet = BASE['read'], BASE['sheet']
TABLES = ('review.csv', 'remaining.csv', 'originals.csv')
SAME = {'V098', 'V217', 'V220'}
SUBJECTS = {'科学': 'science', '艺术': 'arts-senior', '思想政治': 'politics'}
GUIDE = {
    'V206': '要核对六月最高水位发生在哪一分钟，该看小时值还是分钟记录？在原始记录页检查两种统计各能回答什么。',
    'V098': '删掉姓名后，听众还能通过哪些线索辨认当事人？怎样保留讨论的问题，同时保护当事人的隐私？',
    'V217': '把提示地点的动作和提示情绪的声音分栏写下。拿掉一栏，观众还能读出哪些变化？',
    'V220': '画出三格时间线，分别放入伴奏提示、转身和第一字。改动哪一格能检验起腔位置？',
}


def records():
    old = read(HERE.parent / 'R766/remaining.json')
    same, other, pending = (read(HERE / (n + '.json')) for n in ('pages', 'alternates', 'remaining'))
    prior = {r['id']: r for r in old}
    if (len(old) != len(prior) or len(prior) != 167 or {r['id'] for r in same} != SAME
            or len(same) != 3 or [r['id'] for r in other] != ['V206']
            or pending != [r for r in old if r['id'] not in SAME]):
        raise ValueError('Wrong set of original-volume placements')
    for p in same + other:
        src, companion = p['sources']
        row = prior[p['id']]
        match = (p['name'], p['volume']) == (row['edition'], row['volume'])
        if (row['topic'] != p['topic'] or row['subject'] != p['subject'] or match != (p['id'] in SAME)
                or row['kind'] != ('partial' if match else 'data') or src['url'] != p['reference']
                or src['printed'] != p['printed'] or src['pdf'] != p['leaf']
                or src['sha256'] != companion['sha256'] or src['printed'] == companion['printed']
                or any(not s['url'].endswith('#page=' + str(s['pdf'])) for s in p['sources'])
                or match and row['sources'][0]['sha256'] != src['sha256']):
            raise ValueError('Wrong original or companion page for ' + p['id'])
        p['role'] = '同册选练' if match else '观测年报'
        p['version'] = p['chapter']
    return sorted(same + other, key=lambda r: (r['grade'], r['subject'], r['id'])), pending


def selections(pages):
    bank = {}
    for subject, stem in SUBJECTS.items():
        content = HERE.parents[1] / 'content'
        pack = read(content / 'subjects' / (stem + '.json'))
        standards = read(content / 'standards' / (stem + '.json'))
        topics = {t['id']: t for t in pack['topics']}
        questions = {q['id']: q for q in pack['questions']}
        for p in pages:
            if p['subject'] != subject:
                continue
            topic = topics[p['topic']]
            edition = topic['editions'][p['index']]
            grades = edition.get('grade_range', [edition.get('grade')] * 2)
            section, = [s for s in standards[p['standard']] if s['section'] == p['section']]
            if (grades != [p['grade'], p['end_grade']] or p['topic_grade'] != topic['grade']
                    or topic['title'] != p['title'] or topic['subject'] != subject
                    or any(edition[k] != p[k] for k in ('name', 'volume', 'unit', 'chapter',
                                                        'reference', 'reader', 'location'))
                    or edition['diagnostic_questions'] != p['questions'] or len(p['questions']) != 2
                    or topic['id'] not in section['topics'] or not set(p['questions']) <= set(section['questions'])):
                raise ValueError('Wrong placement or curriculum for ' + p['id'])
            for transfer, key in enumerate(p['questions']):
                q = questions[key]
                if (key in bank or q['topic'] != p['topic'] or not q['textbook_only'] or q.get('preview')
                        or q['type'] != 'choice' or bool(q.get('transfer')) != bool(transfer)):
                    raise ValueError('Invalid question ' + key)
                bank[key] = q
    if len(bank) != 2 * len(pages):
        raise ValueError('Incomplete workbook')
    return bank


def tables(pages, pending):
    labels = ('组号 学科 用途 版本 册次 选练起始年级 选练截止年级 知识点主年级 建议复习起始年级 建议复习截止年级 '
              '教材印刷页 PDF页 章节 知识点 知识点编号 原页证据 题设范围 原页链接 教材入口 教材SHA256 '
              '同册参照印刷页 同册参照PDF页 同册参照链接 同册参照依据 课标条目 课标印刷页 课标PDF页 课标链接 课标文件SHA256 基础题号 迁移题号')
    review = [labels.split()]
    for p in pages:
        src, other = p['sources']
        rule, = p['standard_sources']
        review.append([p['id'], p['subject'], p['role'], p['name'], p['volume'], p['grade'], p['end_grade'],
                       p['topic_grade'], max(p['grade'], p['topic_grade']), max(p['end_grade'], p['topic_grade']),
                       p['printed'], src['pdf'], p['chapter'], p['title'], p['topic'], src['locator'],
                       p['reason'], src['url'], p['reader'], src['sha256'], other['printed'], other['pdf'],
                       other['url'], other['locator'], p['section'], rule['printed'], rule['pdf'] or '',
                       rule['url'], rule['sha256'], *p['questions']])
    todo = ['登记号 学科 版本 册次 知识点编号 原登记状态 待核理由 原登记链接'.split()]
    for r in pending:
        todo.append([r[k] for k in ('id', 'subject', 'edition', 'volume', 'topic', 'status', 'reason', 'reference')])
    return {'review.csv': sheet(review), 'remaining.csv': sheet(todo)}


def teacher_page(raw, pages):
    """Filter by the full grade interval, including grade 11 inside the 10–12 range."""
    text = raw.decode().replace('<label>教材 <select', '<label>选练 <select')
    for p in pages:
        lo, hi, main = p['grade'], p['end_grade'], p['topic_grade']
        if lo == hi:
            continue
        header = f'<article id="{p["id"]}"'
        caption = f'教材 {lo} 年级　主年级 {main}　建议复习 {max(lo, main)} 年级'
        if text.count(header) != 1 or text.count(caption) != 1:
            raise ValueError('Missing range caption for ' + p['id'])
        text = text.replace(header, header + f' data-end="{hi}"')
        text = text.replace(caption, f'选练 {lo}–{hi} 年级　主年级 {main}　建议复习 {max(lo, main)}–{hi} 年级')
    text = text.replace('for(const select of [year, review])', """
function grades(row, select) {
  const lo=Number(row.dataset[select.id]), hi=Math.max(lo,Number(row.dataset.end || lo));
  return Array.from({length:hi-lo+1},(_,i)=>String(lo+i));
}
for(const select of [year, review])""").replace('rows.map(row=>row.dataset[select.id])',
                                               'rows.flatMap(row=>grades(row,select))')
    for attr in ('year', 'review'):
        text = text.replace(f'row.dataset.{attr}!=={attr}.value', f'!grades(row,{attr}).includes({attr}.value)')
    return text.replace('R757', 'R767').encode()


def documents():
    pages, pending = records()
    bank = selections(pages)
    result = tables(pages, pending)
    result.update(run_path(str(HERE / 'originals.py'))['documents'](BASE, pending))
    for p in pages:
        p['reason'] = GUIDE[p['id']]
    nav = ('<a href="student/index.html">打开学生卷</a>　<a href="teacher/answers.csv">教师答案</a>　'
           '<a href="originals.html">潮位读数与原文选练</a>　<a href="review.csv">教材对照表</a>　'
           '<a href="remaining.csv">原册待核清单</a>')
    intro = ('4 组新题，按选练或复习年级筛选。每组有两个同册页码。'
             '另开原文选练，可查鲗鱼涌逐小时观测和信息科技的 6 组已有练习。')
    title = '原始记录与课堂判断'
    teacher, student = BASE['render'](pages, bank, {}, title, nav, intro, '')
    pupil = student.decode().replace(f'<h1>{title}</h1><p></p>', f'<h1>{title}</h1>')
    answers = BASE['WEB']['BASE']['answer_rows'](pages, bank)
    answers[0][2:4] = ['选练起始年级', '选练截止年级']
    result |= {
        'index.html': teacher_page(teacher, pages),
        'student/index.html': pupil.replace('R757', 'R767').replace('教材年级', '选练年级').encode(),
        'teacher/answers.csv': sheet(answers),
    }
    for name in ('pages', 'alternates', 'remaining', 'tide', 'mobile', 'comparisons'):
        result['teacher/' + name + '.json'] = (HERE / (name + '.json')).read_bytes()
    return result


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
    print('R767 OK · 3 original placements, 1 annual report, 6 unpaginated pairs, 164 remaining')


if __name__ == '__main__':
    main()
