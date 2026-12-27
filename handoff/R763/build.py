"""Build or check the R763 workbook and its ordered original-volume queue."""
import argparse
from pathlib import Path
from runpy import run_path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

HERE = Path(__file__).resolve().parent
PACK = HERE / 'Knowhow-R763-handoff.zip'
BASE = run_path(str(HERE.parent / 'R757/build.py'))
read, sheet = BASE['read'], BASE['sheet']
TABLES = ('review.csv', 'remaining.csv')
CODES = {'V182', 'V183', 'V187', 'V009', 'V095'}
GUIDE = {
    'V182': '分别圈出食物的边缘和管壁，指出哪种表面随食物切开而改变。',
    'V183': '让学生画出水穿过纸面和绕过纸边的两条路线，再判断哪次试验需要重做。',
    'V187': '打开小槽接水活动。先标旗子，再选低的一头。交换高低后，想想杯子要不要换边。',
    'V009': '把每包和每100克分两栏填写。另起一栏记录要从完整包装和批次记录中查什么。',
    'V095': '对照欠税统计和另给回执，分别写明哪一份表示尚欠、哪一份证明已缴。',
}


def selections(pages):
    bank = {}
    for subject, stem in [('科学', 'science'), ('体育与健康', 'physical-education-senior'),
                          ('思想政治', 'politics')]:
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
    original = read(HERE.parent / 'R762/remaining.json')
    pending = read(HERE / 'remaining.json')
    if (len(original) != 177 or len(pages) != 5 or {p['id'] for p in pages} != CODES
            or pending != [r for r in original if r['id'] not in CODES] or len(pending) != 172):
        raise ValueError('The remaining queue must keep all other R762 records in order')
    prior = {r['id']: r for r in original}
    review = [('组号 学科 版本 册次 选练起始年级 选练截止年级 知识点主年级 建议复习起始年级 建议复习截止年级 教材印刷页 PDF页 平台图号 章节 知识点 知识点编号 '
               '原页证据 题设范围 原页链接 同版备用链接 教材入口 教材SHA256 课标条目 课标印刷页 课标PDF页 课标链接 课标文件SHA256 基础题号 迁移题号').split()]
    for p in pages:
        source, = p['sources']
        rules = p['standard_sources']
        old = prior[p['id']]
        original_file = old['sources'][0]
        is_image = p['format'] == 'JPEG'
        original_url = original_file['url'] if is_image else original_file['url'].split('#')[0] + '#page=' + str(p['leaf'])
        if (old['kind'] != 'partial' or old['edition'] != p['name']
                or any(old[k] != p[k] for k in ('subject', 'volume', 'topic'))
                or source['sha256'] != original_file['sha256'] or source['printed'] != p['printed']
                or source['pdf'] != (None if is_image else p['leaf']) or p['reference'] != source['url']
                or source.get('image') != (p['leaf'] if is_image else None) or source['url'] != original_url):
            raise ValueError('Wrong original book or printed page for ' + p['id'])
        review.append([p['id'], p['subject'], p['name'], p['volume'], p['grade'], p['end_grade'], p['topic_grade'],
                       max(p['grade'], p['topic_grade']), max(p['end_grade'], p['topic_grade']),
                       p['printed'], source['pdf'] or '', source.get('image', ''), p['chapter'], p['title'],
                       p['topic'], source['locator'], p['reason'], source['url'], source.get('mirror', ''),
                       p['reader'], source['sha256'],
                       p['section'],
                       '、'.join(str(r['printed']) for r in rules),
                       '、'.join(str(r['pdf']) for r in rules if r['pdf']),
                       ' '.join(r['url'] for r in rules), ' '.join(r['sha256'] for r in rules), *p['questions']])
    todo = [('登记号 学科 版本 册次 知识点编号 原登记状态 待核理由 原登记链接').split()]
    for r in pending:
        todo.append([r[k] for k in ('id', 'subject', 'edition', 'volume', 'topic', 'status', 'reason', 'reference')])
    return {'review.csv': sheet(review), 'remaining.csv': sheet(todo)}


def teacher_page(raw, pages):
    # Two different topics use the same reader. Match by exact page, including the leaf.
    text = raw.decode()
    link = BASE['WEB']['link']
    for p in pages:
        mirror = p['sources'][0].get('mirror')
        if not mirror:
            continue
        anchor = link(p['reference'], f"印刷第{p['printed']}页 · PDF{p['leaf']}")
        if text.count(anchor) != 1:
            raise ValueError('No unique textbook page for ' + p['id'])
        text = text.replace(anchor, anchor + '　' + link(mirror, '同版备用页'))
    return text.replace('JPEG63', '平台第63图').encode()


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
           '<a href="review.csv">教材对照表</a>　<a href="channel.html">小槽接水活动</a>　'
           '<a href="remaining.csv">待核清单</a>')
    intro = ('三组小学科学、一组高中体育与健康和一组高中思想政治。每组都有基础题和迁移题。'
             '切换教材年级和建议复习年级，可以分别找到取材的课本和适合复习的题目。')
    teacher, pupil = BASE['render'](ordered, bank, {}, '从图表找依据', nav, intro, '')
    answers = BASE['WEB']['BASE']['answer_rows'](ordered, bank)
    pupil = pupil.decode().replace('<h1>从图表找依据</h1><p></p>', '<h1>从图表找依据</h1>')
    result |= {
        'index.html': teacher_page(teacher, ordered).replace(b'R757', b'R763'),
        'student/index.html': pupil.replace('R757', 'R763').encode(),
        'teacher/answers.csv': sheet(answers),
        'channel.html': (HERE / 'channel.html').read_bytes(),
    }
    for stem in ('search', 'pages', 'remaining'):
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
            raise ValueError('R763 ZIP differs from current sources')
    if any((HERE / name).read_bytes() != files[name] for name in TABLES):
        raise ValueError('R763 public tables are stale')
    print('R763 OK · 5 original placements, 10 questions, 172 remaining')


if __name__ == '__main__':
    main()
