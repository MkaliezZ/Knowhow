"""Build or check the R762 workbook and its ordered original-volume queue."""
import argparse
from pathlib import Path
from runpy import run_path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

HERE = Path(__file__).resolve().parent
PACK = HERE / 'Knowhow-R762-handoff.zip'
BASE = run_path(str(HERE.parent / 'R757/build.py'))
read, sheet = BASE['read'], BASE['sheet']
TABLES = ('review.csv', 'remaining.csv')
CODES = {'V181', 'V186', 'V188', 'V191', 'V199', 'V200', 'V218', 'V219', 'V221'}
GUIDE = {
    'V181': '让学生在步骤图中找到盐仍是干颗粒的时刻，再分别说明筛上和筛下各有什么。',
    'V186': '将船歪斜、船舱进水和实心块沉浮分成三行，逐行记录证据。',
    'V188': '在纸上标出太阳、月面和眼睛。加一块屋顶，逐段检查哪段光路被挡。',
    'V191': '在镜像方格活动中先选像点再核对。只量到镜面的垂直距离。',
    'V199': '让学生分别画出整条管和管壁的一小段，在图旁写出能比较的量。',
    'V200': '读出原表中移动的是哪个物体，再画一张同高上坡时测路程和拉力的新表。',
    'V218': '请先指出圆形和竖线，再按同一观察标准选试件。',
    'V219': '对照三个视点，标记哪些轮廓重叠了，哪些连接仍然存在。',
    'V221': '把停住、恢复动作和重音的时点逐一标在同一条线上。',
}


def selections(pages):
    # Senior arts uses a grade range. Retain it when selecting both years of a course.
    bank = {}
    for subject, stem in [('科学', 'science'), ('艺术', 'arts-senior')]:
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


def tables(pages):
    original = read(HERE.parent / 'R761/remaining.json')
    pending = read(HERE / 'remaining.json')
    if (len(original) != 186 or len(pages) != 9 or {p['id'] for p in pages} != CODES
            or pending != [r for r in original if r['id'] not in CODES] or len(pending) != 177):
        raise ValueError('The remaining queue must keep all other R761 records in order')
    prior = {r['id']: r for r in original}
    review = [('组号 学科 版本 册次 选练起始年级 选练截止年级 知识点主年级 建议复习起始年级 建议复习截止年级 教材印刷页 PDF页 章节 知识点 知识点编号 '
               '原页证据 题设范围 原页链接 同版备用链接 教材入口 教材SHA256 课标条目 课标印刷页 课标PDF页 课标链接 课标文件SHA256 基础题号 迁移题号').split()]
    for p in pages:
        source, = p['sources']
        rule, = p['standard_sources']
        old = prior[p['id']]
        pdf = old['sources'][0]
        if (old['edition'] != p['name'] or any(old[k] != p[k] for k in ('subject', 'volume', 'topic'))
                or source['sha256'] != pdf['sha256'] or source['printed'] != p['printed']
                or source['pdf'] != p['leaf'] or p['reference'] != source['url']
                or source['url'] != pdf['url'].split('#')[0] + '#page=' + str(p['leaf'])):
            raise ValueError('Wrong original book or printed page for ' + p['id'])
        review.append([p['id'], p['subject'], p['name'], p['volume'], p['grade'], p['end_grade'], p['topic_grade'],
                       max(p['grade'], p['topic_grade']), max(p['end_grade'], p['topic_grade']),
                       p['printed'], p['leaf'], p['chapter'], p['title'],
                       p['topic'], source['locator'], p['reason'], source['url'], source.get('mirror', ''),
                       p['reader'], source['sha256'],
                       p['section'],
                       rule['printed'], rule['pdf'] or '', rule['url'], rule['sha256'], *p['questions']])
    todo = [('登记号 学科 版本 册次 知识点编号 原登记状态 待核理由 原登记链接').split()]
    for r in pending:
        todo.append([r[k] for k in ('id', 'subject', 'edition', 'volume', 'topic', 'status', 'reason', 'reference')])
    return {'review.csv': sheet(review), 'remaining.csv': sheet(todo)}


def teacher_page(raw, pages):
    """Add verified fallback links and synchronize grade ranges with the pupil filter."""
    text = raw.decode().replace('<label>教材 <select', '<label>选练 <select')
    for p in pages:
        if mirror := p['sources'][0].get('mirror'):
            link = BASE['WEB']['link']
            original = link(p['reader'], '来源入口')
            if text.count(original) != 1:
                raise ValueError('No unique source link for ' + p['id'])
            text = text.replace(original, link(mirror, '同版备用页') + '　' + original)
        lo, hi = p['grade'], p['end_grade']
        if lo == hi:
            continue
        card = f'<article id="{p["id"]}"'
        text = text.replace(card, card + f' data-end="{hi}"')
        caption = f'教材 {lo} 年级　主年级 {lo}　建议复习 {lo} 年级'
        text = text.replace(caption, f'选练 {lo}–{hi} 年级　主年级 {lo}　建议复习 {lo}–{hi} 年级')
    text = text.replace('rows.map(row=>row.dataset[select.id])',
                        'rows.flatMap(row=>[row.dataset[select.id],row.dataset.end].filter(Boolean))')
    for attr in ('year', 'review'):
        text = text.replace(f'row.dataset.{attr}!=={attr}.value',
                            f'row.dataset.{attr}!=={attr}.value && row.dataset.end!=={attr}.value')
    return text.replace('按教材或复习年级筛选', '按选练或复习年级筛选').encode()


def documents():
    pages = read(HERE / 'pages.json')
    result = tables(pages)
    bank = selections(pages)
    for p in pages:
        p['role'] = '同册选练'
        p['version'] = p['chapter']
        p['reason'] = GUIDE[p['id']]
    ordered = sorted(pages, key=lambda p: (p['grade'], p['subject'], p['id']))
    nav = ('<a href="student/index.html">打开学生卷</a>　<a href="teacher/answers.csv">教师答案</a>　'
           '<a href="review.csv">教材对照表</a>　<a href="mirror.html">镜像方格活动</a>　'
           '<a href="remaining.csv">待核清单</a>')
    intro = ('六组小学科学和三组高中艺术选练。每组各有一道基础题和一道迁移题。'
             '五年级复习可选小船、月亮、镜像和斜面。高中艺术三组适用于高二至高三。')
    teacher, pupil = BASE['render'](ordered, bank, {}, '科学与艺术读图选练', nav, intro, '')
    answers = BASE['WEB']['BASE']['answer_rows'](ordered, bank)
    answers[0][2:4] = ['选练起始年级', '选练截止年级']
    pupil = pupil.decode().replace('教材年级', '选练年级').replace('<h1>科学与艺术读图选练</h1><p></p>',
                                                               '<h1>科学与艺术读图选练</h1>')
    result |= {
        'index.html': teacher_page(teacher, ordered).replace(b'R757', b'R762'),
        'student/index.html': pupil.replace('R757', 'R762').encode(),
        'teacher/answers.csv': sheet(answers),
        'mirror.html': (HERE / 'mirror.html').read_bytes(),
    }
    for stem in ('geography', 'information-technology', 'chemistry', 'cloud-atlas', 'pages', 'remaining'):
        result['teacher/' + stem + '.json'] = (HERE / (stem + '.json')).read_bytes()
    return result


def main():
    args = argparse.ArgumentParser(description=__doc__)
    args.add_argument('--write', action='store_true')
    files = documents()
    if args.parse_args().write:
        for name in TABLES:
            (HERE / name).write_bytes(files[name])
        with ZipFile(PACK, 'w') as z:
            for name in sorted(files):
                info = ZipInfo(name)
                info.create_system = 3
                info.external_attr = 0o100644 << 16
                z.writestr(info, files[name], compress_type=ZIP_DEFLATED)
    with ZipFile(PACK) as z:
        if z.namelist() != sorted(files) or any(z.read(k) != v for k, v in files.items()):
            raise ValueError('R762 ZIP differs from current sources')
    if any((HERE / name).read_bytes() != files[name] for name in TABLES):
        raise ValueError('R762 public tables are stale')
    print('R762 OK · 9 original placements, 18 questions, 177 remaining')


if __name__ == '__main__':
    main()
