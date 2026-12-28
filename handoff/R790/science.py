"""Build the independent, grade-matched science workbook without changing the main pack."""
import argparse
import csv
from pathlib import Path
import re
from runpy import run_path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

HERE = Path(__file__).resolve().parent
PACK = HERE / 'Knowhow-R790-science.zip'
APP = run_path(str(HERE / 'build.py'))
BASE = APP['BASE']
TITLE = '小学科学 · 同年级教材练习'
CODES = [f'V{i}' for i in range(147, 178)]


def groups(rows):
    """Validate exact book placements separately from the curriculum-only entries."""
    if [r['id'] for r in rows] != CODES:
        raise ValueError('科学题组应为 V147 至 V177')
    topics, bank, standards = BASE['curriculum']('science')
    before_r792 = run_path(str(HERE.parents[1] / 'tests/r761_placements.py'))['before_r792']
    original = {s['id']: s for s in BASE['read'](HERE.parent / 'R747/standards.json')}
    records, used = [], set()
    for row in rows:
        code, key = row['id'], row['topic']
        src, topic = original[code], topics[key]
        grade, leaf = int(row['grade']), int(row['leaf'])
        printed = [int(n) for n in row['printed'].split('、')]
        book = topic['editions'][int(row['index'])]
        supplement, = [e for e in before_r792(topic) if e['name'] == src['edition']]
        ids = [row['basic'], row['transfer']]
        pair = [bank[q] for q in ids]
        clause, = [c for c in standards['moe-science-2025'] if c['section'] == row['section']]
        page = APP['READER']['page'](printed[0], row['reference'], False)
        if len(printed) > 1:
            folios = '、'.join(f'第 {n} 页' for n in printed)
            page = f'印刷{folios} · PDF 第 {leaf} 页起'
        file_kind = 'PDF' if '#page=' in row['reference'] else 'image'
        if (src['topic'] != key or topic['subject'] != '科学'
                or supplement.get('diagnostic_questions') or supplement['reference'] != src['url']
                or not grade == topic['grade'] == book['grade'] or grade not in range(1, 7)
                or any(book[k] != row[k] for k in ('name', 'volume', 'chapter', 'reference'))
                or row['format'] != file_kind or leaf != int(re.search(r'(\d+)(?:\.jpg)?$', book['reference'])[1])
                or row['printed'] != re.search(r'印刷第\s*([\d、]+)', book['location'])[1]
                or ids != book['diagnostic_questions'] or len(set(ids) - used) != 2
                or [q.get('transfer', False) for q in pair] != [False, True] or any(q['topic'] != key for q in pair)
                or key not in clause['topics'] or not set(ids) <= set(clause['questions'])
                or clause['reference'] != row['standard_reference']
                or clause['printed_pages'] != [int(row['standard_page'])]):
            raise ValueError(f'教材、年级、课标或题目不匹配 {code}')
        used.update(ids)
        note = '本组按知识点主年级选用学生教材。课标补充条目单独保留。'
        if src['grade'] != grade:
            note = (f"原课标补充登记在{src['volume']}。本组改用知识点主年级的教材和课标，"
                    "原课标补充条目单独保留。")
        links = []
        if book.get('reader') and book['reader'] != book['reference']:
            links.append(dict(label='阅读入口', url=book['reader']))
        reading = dict(chapter=book['name'], page=page, previous='', scope='direct',
                       reference=book['reference'], note=book['location'], reason=note, links=links)
        rule = dict(kind='题组', section=clause['section'], reference=clause['reference'],
                    pages=clause['printed_pages'], sources=[dict(url=clause['reference'])])
        records.append(dict(id=code, grade=grade, topic_grade=topic['grade'], subject='科学',
                            title=topic['title'], topic=key, volume=book['volume'] + ' · ' + book['name'],
                            chapter=book['chapter'], reference=book['reference'], page=page,
                            readings=[reading], standards=[rule], questions=list(map(BASE['exercise'], pair))))
    return records


def documents():
    run_path(str(HERE / 'create_grades.py'))['verify']()
    path = HERE / 'grades.csv'
    with path.open(encoding='utf-8-sig', newline='') as stream:
        rows = list(csv.DictReader(stream))
    records = groups(rows)
    # R790's neutral labels are selected before R784 strips the teacher-only fields.
    labels = [dict(id=r['id'], original=r['id'], subject='科学', student_title=r['title'],
                   grade=r['grade'], end_grade=r['grade']) for r in rows]
    files = {'grades.csv': path.read_bytes(), 'reader.css': (HERE.parent / 'R783/reader.css').read_bytes(),
             'teacher/grade-sources.csv': (HERE / 'grade-sources.csv').read_bytes(),
             'teacher/answers.csv': BASE['tables'](records)['teacher/answers.csv']}
    for name, role in (('index.html', 'student'), ('teacher.html', 'teacher')):
        page = APP['render'](labels, records, role).decode()
        files[name] = (page.replace(APP['TITLE'], TITLE)
                       .replace('学科、组号、主题、印刷页或 PDF 页', '年级、组号、主题、印刷页或图号')
                       .replace('“印刷第20页”“PDF28”或题组编号', '“二年级”“V157”“PDF68”或“第17图”')).encode()
    script = APP['reader_js'](labels).decode()
    script = script.replace('    if (subjects.has(query))', """    const grade = /^([一二三四五六1-6])年级$/.exec(query);
    if (grade) return item.row.grade === (Number(grade[1]) || '一二三四五六'.indexOf(grade[1])+1);
    if (subjects.has(query))""")
    files['reader.js'] = (script.replace('补充阅读与课堂设例', '教材依据与使用范围')
                          .replace('每题只选一项。', '')).encode()
    return files


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true', help='只重新生成独立科学包')
    args = parser.parse_args()
    files = documents()
    if args.write:
        with ZipFile(PACK, 'w') as archive:
            for name, data in sorted(files.items()):
                entry = ZipInfo(name)
                entry.create_system = 3
                entry.external_attr = 0o100644 << 16
                archive.writestr(entry, data, compress_type=ZIP_DEFLATED)
    with ZipFile(PACK) as archive:
        if archive.namelist() != sorted(files) or any(archive.read(k) != v for k, v in files.items()):
            raise ValueError('独立科学包与题库或年级对照表不符')
    print('R790 · 小学科学同年级教材练习，31 组 62 题')


if __name__ == '__main__':
    main()
