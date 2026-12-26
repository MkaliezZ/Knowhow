"""Build or check the R761 workbook and its ordered original-volume queue."""
import argparse
from pathlib import Path
from runpy import run_path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

HERE = Path(__file__).resolve().parent
PACK = HERE / 'Knowhow-R761-handoff.zip'
BASE = run_path(str(HERE.parent / 'R757/build.py'))
read, sheet = BASE['read'], BASE['sheet']
TABLES = ('review.csv', 'remaining.csv')
CODES = {'V189', 'V194', 'V195', 'V201', 'V133', 'V091', 'V092', 'V094'}


def tables(pages):
    original = read(HERE.parent / 'R754/remaining.json')
    pending = read(HERE / 'remaining.json')
    if (len(original) != 194 or len(pages) != 8 or {p['id'] for p in pages} != CODES
            or pending != [r for r in original if r['id'] not in CODES] or len(pending) != 186):
        raise ValueError('The remaining queue must keep all other R754 records in order')
    prior = {r['id']: r for r in original}
    review = [('组号 学科 版本 册次 教材年级 知识点主年级 建议复习年级 教材印刷页 PDF页 章节 知识点 知识点编号 '
               '原页证据 题设范围 原页链接 教材SHA256 课标条目 课标印刷页 课标链接 基础题号 迁移题号').split()]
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
        review.append([p['id'], p['subject'], p['name'], p['volume'], p['grade'], p['topic_grade'],
                       max(p['grade'], p['topic_grade']), p['printed'], p['leaf'], p['chapter'], p['title'],
                       p['topic'], source['locator'], p['reason'], source['url'], source['sha256'], p['section'],
                       rule['printed'], rule['url'], *p['questions']])
    todo = [('登记号 学科 版本 册次 知识点编号 原登记状态 待核理由 原登记链接').split()]
    for r in pending:
        todo.append([r[k] for k in ('id', 'subject', 'edition', 'volume', 'topic', 'status', 'reason', 'reference')])
    return {'review.csv': sheet(review), 'remaining.csv': sheet(todo)}


def documents():
    pages = read(HERE / 'pages.json')
    result = tables(pages)
    bank = BASE['selections'](pages)
    for p in pages:
        p['role'] = '同册选练'
        p['version'] = p['chapter']
        p['reason'] = {'V189': '先还原动过哪些物件，再讨论哪一份记录保留了原来的顺序。',
                       'V194': '请学生分别写下按图计数和按水量比较时各自的整体。',
                       'V195': '可打开池塘选格活动，换一组同学按格号复查。',
                       'V201': '请指出哪条箭头在排水管内，哪项证据来自另给的模型。',
                       'V133': '请把图中位置和纸卡上的判读记录分两栏填写。',
                       'V091': '先在每份问卷上标出调查对象和月份，再算占比。',
                       'V092': '先圈出数据涉及的年份和业务范围，再判断能否相减。',
                       'V094': '请把持有的凭据和取得的收入分别写在两栏。'}[p['id']]
    ordered = sorted(pages, key=lambda p: (p['grade'], p['subject'], p['id']))
    nav = ('<a href="student/index.html">打开学生卷</a>　<a href="teacher/answers.csv">教师答案</a>　'
           '<a href="review.csv">教材对照表</a>　<a href="pond.html">池塘选格活动</a>　'
           '<a href="remaining.csv">待核清单</a>')
    intro = ('8 组均使用原登记的同版同册教材。图文、课堂另给的数据和课标要求分别列出。'
             '按复习年级筛选时，五、六年级教材的四组科学题都在六年级，三组高一教材题用于高三选修复习。')
    teacher, pupil = BASE['render'](ordered, bank, {}, '同册原页选练', nav, intro, '')
    result |= {
        'index.html': teacher.replace(b'R757', b'R761'),
        'student/index.html': pupil.replace(b'R757', b'R761'),
        'teacher/answers.csv': sheet(BASE['WEB']['BASE']['answer_rows'](ordered, bank)),
        'pond.html': (HERE / 'pond.html').read_bytes(),
    }
    for stem in ('information-technology', 'pages', 'remaining'):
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
            raise ValueError('R761 ZIP differs from current sources')
    if any((HERE / name).read_bytes() != files[name] for name in TABLES):
        raise ValueError('R761 public tables are stale')
    print('R761 OK · 8 original placements, 16 questions, 186 remaining')


if __name__ == '__main__':
    main()
