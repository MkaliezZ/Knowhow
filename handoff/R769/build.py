"""Build or check the R769 workbook, original-volume queue and observations from a water report."""
import argparse
from html import escape
from pathlib import Path
from runpy import run_path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

HERE = Path(__file__).resolve().parent
PACK = HERE / 'Knowhow-R769-handoff.zip'
BASE = run_path(str(HERE.parent / 'R757/build.py'))
read, sheet = BASE['read'], BASE['sheet']
TABLES = ('review.csv', 'remaining.csv', 'water.csv', 'sources.csv')
SUBJECTS = {'地理': 'geography', '艺术': 'arts'}
GUIDE = {
    'V040': '分开标注见报日和拍摄的作业日。图上看不到哪些需要靠航迹或点位记录核实的情况？',
    'V056': '在年报曲线上分别读两个日期的早晚浓度，再换到饱和度。能用这两张图估计全年最大值吗？',
    'V208': '按同一视点画两张草图。近处轮廓怎样遮住远山，才让人看出前后关系？',
    'V209': '在每张草图上只标三个物体的中心，连线比较重心与观看路线。',
    'V210': '分别圈出轮廓线和笔腹落下的位置，说明哪一步能看出浓淡变化。',
    'V211': '在墙面草图上标出观众眼睛的高度，再为作品和展签配对。',
    'V212': '用两秒钟看海报，遮住后说出活动、时间和地点。哪个信息最容易漏读？',
    'V213': '画出支撑点和接合面。整体倾倒与局部脱开需要检查同一处吗？',
    'V214': '把观察、改造预期和试行后的记录分成三列。哪些暂时不能写成结论？',
    'V222': '把旋律材料、音高、速度和情绪分栏。高音区的尾奏能说明整段移调吗？',
    'V223': '标出每个阶段的主题所在声部。伴奏更响时，主题一定转交了吗？',
}


def records():
    old = read(HERE.parent / 'R768/remaining.json')
    same, other, pending = (read(HERE / (n + '.json')) for n in ('pages', 'alternates', 'remaining'))
    prior = {r['id']: r for r in old}
    stage = {r['id'] for r in old if r['kind'] == 'stage'}
    if (len(prior) != 163 or len(same) != 9 or {p['id'] for p in same} != stage
            or [p['id'] for p in other] != ['V040', 'V056']
            or pending != [r for r in old if r['id'] not in stage]):
        raise ValueError('Only the nine senior review placements can leave the queue')
    for p in same + other:
        row = prior[p['id']]
        src = p['sources'][0]
        match = (p['name'], p['volume']) == (row['edition'], row['volume'])
        if (row['topic'] != p['topic'] or row['subject'] != p['subject'] or match != (p['id'] in stage)
                or row['kind'] != ('stage' if match else 'web') or src['url'] != p['reference']
                or src['printed'] != p['printed'] or src['pdf'] != p['leaf']
                or any(not s['url'].endswith('#page=' + str(s['pdf'])) or s['sha256'] != src['sha256']
                       for s in p['sources'])
                or match and row['sources'][0]['sha256'] != src['sha256']):
            raise ValueError('Wrong original or companion page for ' + p['id'])
        p['role'] = '高中复习' if match else ('观测年报' if p['id'] == 'V056' else '现场报道')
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
              '同册参照印刷页 同册参照PDF页 同册参照链接 同册参照依据 课标条目 课标印刷页 课标PDF页 课标链接 课标文件SHA256 高中复习条目 高中印刷页 高中PDF页 高中课标链接 高中课标SHA256 基础题号 迁移题号')
    review = [labels.split()]
    for p in pages:
        src, *rest = p['sources']
        other = rest[0] if rest else dict.fromkeys(('printed', 'pdf', 'url', 'locator'), '')
        high = p.get('senior_source', {})
        rule, = p['standard_sources']
        review.append([p['id'], p['subject'], p['role'], p['name'], p['volume'], p['grade'], p['end_grade'],
                       p['topic_grade'], max(p['grade'], p['topic_grade']), max(p['end_grade'], p['topic_grade']),
                       p['printed'], src['pdf'], p['chapter'], p['title'], p['topic'], src['locator'],
                       p['reason'], src['url'], p['reader'], src['sha256'], other['printed'], other['pdf'],
                       other['url'], other['locator'], p['section'], rule['printed'], rule['pdf'] or '',
                       rule['url'], rule['sha256'], p.get('senior_section', ''), high.get('printed', ''),
                       high.get('pdf', ''), high.get('url', ''), high.get('sha256', ''), *p['questions']])
    todo = ['登记号 学科 版本 册次 知识点编号 原登记状态 待核理由 原登记链接'.split()]
    for r in pending:
        todo.append([r[k] for k in ('id', 'subject', 'edition', 'volume', 'topic', 'status', 'reason', 'reference')])
    return {'review.csv': sheet(review), 'remaining.csv': sheet(todo)}


def teacher_page(raw, pages):
    """Format each article separately. Several topics share both age labels and clauses."""
    text = raw.decode().replace('<label>教材 <select', '<label>选练 <select')
    link = BASE['WEB']['link']
    for p in pages:
        lo, hi, main = p['grade'], p['end_grade'], p['topic_grade']
        header = f'<article id="{p["id"]}"'
        start = text.index(header)
        end = text.index('</article>', start)
        article = text[start:end]
        if 'senior_source' in p:
            rule, = p['standard_sources']
            high = p['senior_source']
            token = link(rule['url'], f"课标第{rule['printed']}页")
            label = (link(rule['url'], f"义教修订版登记第{rule['printed']}页") + '　'
                     + link(high['url'], '高中课标压缩包') + '<br>' + escape(p['senior_section'])
                     + '（包内第13份，PDF第' + str(high['pdf']) + '页）')
            if article.count(token) != 1:
                raise ValueError('Missing curriculum link for ' + p['id'])
            article = article.replace(token, label)
        if lo != hi:
            caption = f'教材 {lo} 年级　主年级 {main}　建议复习 {max(lo, main)} 年级'
            if article.count(caption) != 1:
                raise ValueError('Missing range caption for ' + p['id'])
            article = article.replace(header, header + f' data-end="{hi}"')
            article = article.replace(caption, f'选练 {lo}–{hi} 年级　主年级 {main}　建议复习 {max(lo, main)}–{hi} 年级')
        text = text[:start] + article + text[end:]
    text = text.replace('for(const select of [year, review])', """
function grades(row, select) {
  const lo=Number(row.dataset[select.id]), hi=Math.max(lo,Number(row.dataset.end || lo));
  return Array.from({length:hi-lo+1},(_,i)=>String(lo+i));
}
for(const select of [year, review])""").replace('rows.map(row=>row.dataset[select.id])',
                                               'rows.flatMap(row=>grades(row,select))')
    for attr in ('year', 'review'):
        text = text.replace(f'row.dataset.{attr}!=={attr}.value', f'!grades(row,{attr}).includes({attr}.value)')
    return text.replace('R757', 'R769').encode()


def documents():
    pages, pending = records()
    bank = selections(pages)
    result = tables(pages, pending)
    result.update(run_path(str(HERE / 'observations.py'))['documents'](BASE, pending, pages))
    for p in pages:
        p['reason'] = GUIDE[p['id']]
    nav = ('<a href="water.html">河流昼夜读图与报道比对</a>　<a href="student/index.html">打开学生卷</a>　'
           '<a href="teacher/answers.csv">教师答案</a>　<a href="review.csv">教材对照表</a>　'
           '<a href="sources.csv">理科原件表</a>　<a href="remaining.csv">原册待核清单</a>')
    intro = ('高三地理有两组原始资料阅读，另有九组高中艺术复习。艺术题归入原知识点，按高中用书年级选练。'
             '义教修订版链接暂时无法打开，原登记、2022 年版对读与转录线索见'
             '<a href="teacher/junior.json">课标核对表</a>。')
    title = '河流昼夜观测与高中艺术复习'
    teacher, student = BASE['render'](pages, bank, {}, title, nav, intro, '')
    pupil = student.decode().replace(f'<h1>{title}</h1><p></p>', f'<h1>{title}</h1>')
    answers = BASE['WEB']['BASE']['answer_rows'](pages, bank)
    answers[0][2:4] = ['选练起始年级', '选练截止年级']
    result |= {
        'index.html': teacher_page(teacher, pages),
        'student/index.html': pupil.replace('R757', 'R769').replace('教材年级', '选练年级').encode(),
        'teacher/answers.csv': sheet(answers),
    }
    for name in ('pages', 'alternates', 'remaining', 'reports', 'water', 'junior'):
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
    print('R769 OK · 9 senior review pairs, 2 geography pairs, 22 new questions, 154 remaining')


if __name__ == '__main__':
    main()
