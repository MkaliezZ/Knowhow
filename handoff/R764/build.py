"""Build or verify the R764 science workbook from the catalog and original records."""
import argparse
from html import escape
from pathlib import Path
from runpy import run_path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

HERE = Path(__file__).resolve().parent
PACK = HERE / 'Knowhow-R764-handoff.zip'
PREVIOUS = run_path(str(HERE.parent / 'R763/build.py'))
BASE = PREVIOUS['BASE']
read, sheet = BASE['read'], BASE['sheet']
TABLES = ('review.csv', 'remaining.csv', 'grades.csv')
SAME = {'V180', 'V204'}
ALSO = {'V157', 'V158', 'V167'}
GUIDE = {
    'V180': '先指土面，画出照片里能看见的部分。换盆时另拍的照片能回答哪个问题？',
    'V204': '把调试前后的项目一一对齐。若少放两个垫圈再测，能判断是补缝起作用了吗？',
    'V157': '指一指提桶时绳绕在哪里，手推在哪里。加粗的套子若会空转，刀杆还转得动吗？',
    'V158': '在小孔成像活动中先把红星放在孔的上方，再移到与孔同高。先猜，再沿直线检查。',
    'V167': '逐一圈出告示上的物品和接收条件。换一个回收点，哪些图卡要重新检查？',
}


def records():
    old = read(HERE.parent / 'R763/remaining.json')
    prior = {r['id']: r for r in old}
    same, also, pending = (read(HERE / (n + '.json')) for n in ('pages', 'alternates', 'remaining'))
    if (len(old) != len(prior) or len(prior) != 172 or {r['id'] for r in same} != SAME
            or {r['id'] for r in also} != ALSO or len(same + also) != 5
            or pending != [r for r in old if r['id'] not in SAME]):
        raise ValueError('Only the two new pairs in their original books may leave the queue')
    companions = {r['id']: r for r in read(HERE / 'companions.json')}
    if companions.keys() != SAME:
        raise ValueError('Both elementary placements need a companion page')
    for p in same + also:
        code = p['id']
        row = prior[code]
        match = (p['name'], p['volume']) == (row['edition'], row['volume'])
        if (p['topic'] != row['topic'] or p['subject'] != '科学' or row['subject'] != '科学'
                or p['grade'] != p['end_grade'] or match != (code in SAME)
                or row['kind'] != ('partial' if match else 'standard')):
            raise ValueError('Wrong original registration for ' + code)
        src, = p['sources']
        if (src['url'] != p['reference'] or src['printed'] != p['printed']
                or (src.get('image') or src['pdf']) != p['leaf']):
            raise ValueError('Wrong leaf for ' + code)
        if match:
            sibling = companions[code]
            archive = read(HERE.parent / sibling['prior'] / 'alternates.json')
            ref, = [r for r in archive if r['id'] == code]
            if (row['sources'][0]['sha256'] != src['sha256'] or sibling['topic'] != p['topic']
                    or any(sibling[k] != ref[k] for k in ('name', 'volume', 'topic'))
                    or sibling['source'] != ref['sources'][0]):
                raise ValueError('Companion or primary book mismatch for ' + code)
        p['role'] = '同册选练' if match else ('科学补充阅读' if code == 'V167' else '另册选练')
        p['version'] = p['chapter']
    return sorted(same + also, key=lambda r: (r['grade'], r['id'])), companions, pending


def tables(pages, companions, pending):
    labels = ('组号 学科 用途 版本 册次 教材年级 知识点主年级 建议复习年级 教材印刷页 PDF页 平台图号 章节 知识点 知识点编号 '
              '原页证据 题设范围 原页链接 教材入口 教材SHA256 课标条目 课标印刷页 课标链接 课标文件SHA256 对读材料 对读链接 基础题号 迁移题号')
    review = [labels.split()]
    for p in pages:
        src, = p['sources']
        ref = companions.get(p['id'])
        rules = p['standard_sources']
        review.append([p['id'], p['subject'], p['role'], p['name'], p['volume'], p['grade'], p['topic_grade'],
                       max(p['grade'], p['topic_grade']), p['printed'], src['pdf'] or '', src.get('image', ''),
                       p['chapter'], p['title'], p['topic'], src['locator'], p['reason'], src['url'], p['reader'],
                       src['sha256'], p['section'], '、'.join(str(r['printed']) for r in rules),
                       ' '.join(r['url'] for r in rules), ' '.join(r['sha256'] for r in rules),
                       ref['title'] if ref else '', ref['source']['url'] if ref else '', *p['questions']])
    todo = ['登记号 学科 版本 册次 知识点编号 原登记状态 待核理由 原登记链接'.split()]
    for r in pending:
        todo.append([r[k] for k in ('id', 'subject', 'edition', 'volume', 'topic', 'status', 'reason', 'reference')])
    return {'review.csv': sheet(review), 'remaining.csv': sheet(todo)}


def documents():
    pages, companions, pending = records()
    bank = PREVIOUS['selections'](pages)
    result = tables(pages, companions, pending)
    result.update(run_path(str(HERE / 'lookup.py'))['documents'](BASE))
    for p in pages:
        p['reason'] = GUIDE[p['id']]
    nav = ('<a href="student/index.html">打开学生卷</a>　<a href="teacher/answers.csv">教师答案</a>　'
           '<a href="pinhole.html">小孔成像活动</a>　<a href="review.csv">教材对照表</a>　'
           '<a href="grades.html">科学课标配题索引</a>　<a href="remaining.csv">待核清单</a>')
    intro = ('按年级选题，展开查看答案和出处。V180、V204 各附一张对读页。'
             'V158 和 V157 选自初中科学，V167 取材于澳大利亚四年级教师用书。')
    title = '科学图解与实验判断'
    teacher, student = BASE['render'](pages, bank, {}, title, nav, intro, '')
    text = teacher.decode().replace('JPEG20', '平台第20图')
    for code, item in companions.items():
        guide = escape(GUIDE[code]) + '</p>'
        if text.count(guide) != 1:
            raise ValueError('Missing companion prompt ' + code)
        label = item['name'] + item['volume'] + '第' + str(item['source']['printed']) + '页'
        paired = BASE['WEB']['link'](item['source']['url'], label)
        text = text.replace(guide, guide + '<p><b>对读</b>　' + paired + '　' + escape(item['purpose']) + '</p>')
    pupil = student.decode().replace(f'<h1>{title}</h1><p></p>', f'<h1>{title}</h1>')
    result |= {
        'index.html': text.replace('R757', 'R764').encode(),
        'student/index.html': pupil.replace('R757', 'R764').encode(),
        'teacher/answers.csv': sheet(BASE['WEB']['BASE']['answer_rows'](pages, bank)),
        'pinhole.html': (HERE / 'pinhole.html').read_bytes(),
    }
    for name in ('pages', 'alternates', 'companions', 'catalog', 'remaining'):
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
    print('R764 OK · 2 original placements, 3 supplements, 10 questions, 170 remaining')


if __name__ == '__main__':
    main()
