"""Build or check the R766 workbook, original-volume queue and science source index."""
import argparse
from pathlib import Path
from runpy import run_path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

HERE = Path(__file__).resolve().parent
PACK = HERE / 'Knowhow-R766-handoff.zip'
BASE = run_path(str(HERE.parent / 'R757/build.py'))
read, sheet = BASE['read'], BASE['sheet']
TABLES = ('review.csv', 'remaining.csv', 'sources.csv')
SAME = {'V008', 'V093', 'V096'}
SUBJECTS = {'生物': 'biology', '体育与健康': 'physical-education', '思想政治': 'politics'}
GUIDE = {
    'V008': '把观察分栏。能从服装看出动作是否连贯吗？哪些要求来自本班的展示约定？',
    'V093': '先在课本中找出财产性收入的例子，再圈出题目给的期限。哪笔款项能按时取用？',
    'V096': '把账单分成两列。一列记本期确认的收入与成本，一列记实际收付款。预收款在哪一列？',
    'V134': '用手指着纵轴说出单位。三篇报道引用同一张卡，可以算几份原始记录？本组也供 V143 对读。',
}


def records():
    old = read(HERE.parent / 'R764/remaining.json')
    same, other, pending = (read(HERE / (n + '.json')) for n in ('pages', 'alternates', 'remaining'))
    prior = {r['id']: r for r in old}
    if (len(old) != len(prior) or len(prior) != 170 or {r['id'] for r in same} != SAME
            or len(same) != 3 or [r['id'] for r in other] != ['V134'] or other[0]['also'] != ['V143']
            or pending != [r for r in old if r['id'] not in SAME]):
        raise ValueError('Only the three original-volume pairs may leave the queue')
    for p in same + other:
        src, = p['sources']
        rule, = p['standard_sources']
        if (src['url'] != p['reference'] or src['printed'] != p['printed'] or p['grade'] != p['end_grade']
                or (src.get('image') or src['pdf']) != p['leaf']
                or not rule['url'].endswith('#page=' + str(rule['pdf']))):
            raise ValueError('Wrong source page for ' + p['id'])
        for key in [p['id'], *p.get('also', [])]:
            row = prior[key]
            match = (p['name'], p['volume']) == (row['edition'], row['volume'])
            if (row['topic'] != p['topic'] or row['subject'] != p['subject'] or match != (key in SAME)
                    or row['kind'] != ('partial' if match else 'web')):
                raise ValueError('Wrong source assignment for ' + key)
        p['role'] = '同册选练' if p['id'] in SAME else '期刊对读'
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
    labels = ('组号 学科 用途 版本 册次 教材年级 知识点主年级 建议复习年级 教材印刷页 PDF页 平台图号 章节 知识点 知识点编号 '
              '原页证据 题设范围 原页链接 教材入口 教材SHA256 课标条目 课标印刷页 课标PDF页 课标链接 课标文件SHA256 基础题号 迁移题号')
    review = [labels.split()]
    for p in pages:
        src, = p['sources']
        rule, = p['standard_sources']
        review.append([p['id'], p['subject'], p['role'], p['name'], p['volume'], p['grade'], p['topic_grade'],
                       max(p['grade'], p['topic_grade']), p['printed'], src['pdf'] or '', src.get('image', ''),
                       p['chapter'], p['title'], p['topic'], src['locator'], p['reason'], src['url'], p['reader'],
                       src['sha256'], p['section'], rule['printed'], rule['pdf'], rule['url'], rule['sha256'],
                       *p['questions']])
    todo = ['登记号 学科 版本 册次 知识点编号 原登记状态 待核理由 原登记链接'.split()]
    for r in pending:
        todo.append([r[k] for k in ('id', 'subject', 'edition', 'volume', 'topic', 'status', 'reason', 'reference')])
    return {'review.csv': sheet(review), 'remaining.csv': sheet(todo)}


def documents():
    pages, pending = records()
    bank = selections(pages)
    result = tables(pages, pending)
    result.update(run_path(str(HERE / 'ledger.py'))['documents'](BASE))
    for p in pages:
        p['reason'] = GUIDE[p['id']]
    nav = ('<a href="student/index.html">打开学生卷</a>　<a href="teacher/answers.csv">教师答案</a>　'
           '<a href="review.csv">教材对照表</a>　<a href="sources.html">理科原件索引</a>　'
           '<a href="remaining.csv">原册待核清单</a>')
    intro = ('按用书年级或复习年级筛选，展开查看答案和出处。体育和思想政治用原册，'
             '生物用期刊图表，V134 与 V143 共用一组题。')
    title = '材料能证明什么'
    teacher, student = BASE['render'](pages, bank, {}, title, nav, intro, '')
    text = teacher.decode().replace('JPEG35', '平台第35图')
    pupil = student.decode().replace(f'<h1>{title}</h1><p></p>', f'<h1>{title}</h1>')
    result |= {
        'index.html': text.replace('R757', 'R766').encode(),
        'student/index.html': pupil.replace('R757', 'R766').encode(),
        'teacher/answers.csv': sheet(BASE['WEB']['BASE']['answer_rows'](pages, bank)),
    }
    for name in ('pages', 'alternates', 'remaining'):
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
    print('R766 OK · 3 original placements, 1 shared supplement, 8 questions, 167 remaining')


if __name__ == '__main__':
    main()
