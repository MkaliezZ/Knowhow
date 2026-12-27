"""Build or check the R768 workbook, original-volume queue and science grade index."""
import argparse
from pathlib import Path
from runpy import run_path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

HERE = Path(__file__).resolve().parent
PACK = HERE / 'Knowhow-R768-handoff.zip'
BASE = run_path(str(HERE.parent / 'R757/build.py'))
read, sheet = BASE['read'], BASE['sheet']
TABLES = ('review.csv', 'remaining.csv', 'grades.csv', 'sources.csv')
SAME = {'V007'}
SUBJECTS = {'科学': 'science', '体育与健康': 'physical-education'}
GUIDE = {
    'V007': '请同学扮演发信号和接球的两个人，分别说说眼睛和大脑做了什么。',
    'V157': '在图中指出同轴转动的两个部分。比较两次推力时，应怎样设置门锁的松紧？',
    'V158': '沿两条光线找到像点，再画一条更远的屏线。两次量到的像点间距有什么变化？',
    'V167': '先按材料给物品卡分类，再读回收点的告示。材料相同就能放进同一个箱子吗？',
}


def records():
    old = read(HERE.parent / 'R767/remaining.json')
    same, other, pending = (read(HERE / (n + '.json')) for n in ('pages', 'alternates', 'remaining'))
    prior = {r['id']: r for r in old}
    if (len(old) != len(prior) or len(prior) != 164 or [r['id'] for r in same] != ['V007']
            or [r['id'] for r in other] != ['V157', 'V158', 'V167']
            or pending != [r for r in old if r['id'] not in SAME]):
        raise ValueError('Only V007 can leave the original-volume queue')
    for p in same + other:
        src, = p['sources']
        rule, = p['standard_sources']
        row = prior[p['id']]
        match = (p['name'], p['volume']) == (row['edition'], row['volume'])
        if (src['url'] != p['reference'] or src['printed'] != p['printed'] or p['grade'] != p['end_grade']
                or src['image'] != p['leaf'] or not src['url'].endswith(f"/{p['leaf']}.jpg")
                or (match and not rule['url'].endswith('#page=' + str(rule['pdf'])))
                or (not match and not rule['url'].endswith('.webp'))):
            raise ValueError('Wrong source page for ' + p['id'])
        if (row['topic'] != p['topic'] or row['subject'] != p['subject'] or match != (p['id'] in SAME)
                or row['kind'] != ('partial' if match else 'standard')):
            raise ValueError('Wrong source assignment for ' + p['id'])
        p['role'] = '同册选练' if match else '跨科对读'
        p['version'] = p['chapter']
    return sorted(same + other, key=lambda r: (r['grade'], r['id'])), pending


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
    labels = ('组号 学科 用途 版本 册次 教材年级 知识点主年级 建议复习年级 教材印刷页 PDF页 平台图号 章节 知识点 知识点编号 '
              '原页证据 题设范围 原页链接 教材入口 教材SHA256 课标条目 课标印刷页 课标PDF页 课标链接 课标文件SHA256 补充登记课标页 补充登记链接 补充登记SHA256 基础题号 迁移题号')
    review = [labels.split()]
    for p in pages:
        src, = p['sources']
        rule, = p['standard_sources']
        reg = p.get('registration_source', {})
        review.append([p['id'], p['subject'], p['role'], p['name'], p['volume'], p['grade'], p['topic_grade'],
                       max(p['grade'], p['topic_grade']), p['printed'], src['pdf'] or '', src.get('image', ''),
                       p['chapter'], p['title'], p['topic'], src['locator'], p['reason'], src['url'], p['reader'],
                       src['sha256'], p['section'], rule['printed'], rule['pdf'], rule['url'], rule['sha256'],
                       reg.get('printed', ''), reg.get('url', ''), reg.get('sha256', ''), *p['questions']])
    todo = ['登记号 学科 版本 册次 知识点编号 原登记状态 待核理由 原登记链接'.split()]
    for r in pending:
        todo.append([r[k] for k in ('id', 'subject', 'edition', 'volume', 'topic', 'status', 'reason', 'reference')])
    return {'review.csv': sheet(review), 'remaining.csv': sheet(todo)}


def documents():
    pages, pending = records()
    bank = selections(pages)
    result = tables(pages, pending)
    result.update(run_path(str(HERE / 'lookup.py'))['documents'](BASE))
    result.update(run_path(str(HERE / 'ledger.py'))['documents'](BASE, pending, result['grades.csv']))
    for p in pages:
        p['reason'] = GUIDE[p['id']]
    nav = ('<a href="student/index.html">打开学生卷</a>　<a href="teacher/answers.csv">教师答案</a>　'
           '<a href="review.csv">教材对照表</a>　<a href="grades.html">科学年级索引</a>　'
           '<a href="sources.csv">理科原件表</a>　<a href="remaining.csv">原册待核清单</a>')
    intro = ('按用书年级或复习年级筛选。体育使用原册，三组科学题按登记年级选用物理或道德与法治教材。'
             '科学知识点主年级与补充登记年级分开列出。')
    title = '科学同年级对读与运动反应'
    teacher, student = BASE['render'](pages, bank, {}, title, nav, intro, '')
    text = teacher.decode()
    text = text.replace('<h2>认识主要器官的作用和生命孕育</h2>', '<h2>看见来球，谁指挥身体接球？</h2>')
    link = BASE['WEB']['link']
    for p in pages:
        text = text.replace(f"JPEG{p['leaf']}", f"平台第{p['leaf']}图")
        if 'registration_source' in p:
            reg = p['registration_source']
            src, = p['standard_sources']
            original = link(src['url'], f"课标第{src['printed']}页")
            labels = (link(src['url'], f"配题第{src['printed']}页") + '　'
                      + link(reg['url'], f"登记第{reg['printed']}页"))
            if text.count(original) != 1:
                raise ValueError('Missing source link for ' + p['id'])
            text = text.replace(original, labels)
    pupil = student.decode().replace(f'<h1>{title}</h1><p></p>', f'<h1>{title}</h1>')
    result |= {
        'index.html': text.replace('R757', 'R768').encode(),
        'student/index.html': pupil.replace('R757', 'R768').encode(),
        'teacher/answers.csv': sheet(BASE['WEB']['BASE']['answer_rows'](pages, bank)),
    }
    for name in ('pages', 'alternates', 'remaining', 'audit', 'exclusions', 'tide', 'geography', 'biology'):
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
    print('R768 OK · 4 pairs, 8 new questions, 31 grade matches, 163 remaining')


if __name__ == '__main__':
    main()
