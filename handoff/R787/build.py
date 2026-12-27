"""Build and verify the R787 teacher and student readers from the registered pairs."""
import argparse
from pathlib import Path
import re
from runpy import run_path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

HERE = Path(__file__).resolve().parent
PACK = HERE / 'Knowhow-R787-handoff.zip'
TABLES = ('review.csv', 'readings.csv', 'standards.csv')
READER = run_path(str(HERE.parent / 'R784/build.py'))
BASE = READER['BASE']
read, sheet = BASE['read'], BASE['sheet']
STEMS = {'信息科技': 'information-technology-senior', '科学': 'science'}
# Keep the skill description and source commentary on the teacher's side.
TOPICS = {
    'V016': '在模拟器中测试应用', 'V157': '轮和轴', 'V158': '小孔成像',
    'V159': '科学学习计划', 'V160': '辨认动物', 'V161': '人体内的路径',
    'V162': '生物与环境', 'V163': '工程与模型', 'V164': '运动与能量',
    'V165': '声音与生活', 'V166': '土壤与水', 'V167': '垃圾分类',
    'V168': '矿产与生活', 'V169': '材料的变化', 'V170': '身边的水体',
}


def book_label(r):
    if r['id'] == 'V016':
        return '高三 · AP 课程指南（教师用）'
    imprint = r['name'].split('《')[0].split('（')[0]
    return r['volume'] + ' · ' + imprint + ('（五四学制）' if '五四学制' in r['name'] else '')


def student_chapter(g):
    if g['id'] == 'V016':
        return '课程指南 · 第 1 单元'
    number = re.match(r'第\d+课|\d+\.\d+', g['chapter'])
    return '科学教材' + (' · ' + number[0] if number else '')


def groups(rows):
    if [r['id'] for r in rows] != list(TOPICS):
        raise ValueError('题组清单缺失或顺序有误')
    registry = {s: BASE['curriculum'](stem) for s, stem in STEMS.items()}
    gaps = {r['id']: r for r in read(HERE.parent / 'R785/remaining.json')}
    result = []
    for r in rows:
        code, key, subject = r['id'], r['topic'], r['subject']
        topics, bank, rules = registry[subject]
        topic, gap = topics[key], gaps[code]
        book = topic['editions'][r['index']]
        ids = [f'{key}.r787-{code.lower()}-{kind}' for kind in ('basic', 'transfer')]
        pair = [bank[i] for i in ids]
        clause, = [x for x in rules[r['standard']] if x['section'] == r['section']]
        if (gap['topic'] != key or r['counts_as_original_page'] is not False
                or (r['name'], r['volume']) == (gap['edition'], gap['volume'])
                or any(book[k] != r[k] for k in ('grade', 'name', 'volume', 'unit', 'chapter',
                                                  'reference', 'location', 'reader'))
                or (topic['title'], topic['grade']) != (r['title'], r['topic_grade'])
                or not book['diagnostic_questions'] == r['questions'] == ids
                or any(q['topic'] != key or q['type'] != 'choice' for q in pair)
                or [q['transfer'] for q in pair] != [False, True]
                or clause['reference'] != r['standard_reference']
                or key not in clause['topics'] or not set(ids) <= set(clause['questions'])):
            raise ValueError(f'{code} 的资料、配题或课标与题库不符')
        volume = book_label(r)
        page = BASE['page'](r['printed'], r['pdf'])
        reading = dict(chapter=r['name'], page=page, previous=gap['volume'], scope='context',
                       reference=r['reference'], note=r['sources'][0]['locator'], reason=r['reason'],
                       links=[dict(label=f"另见 PDF 第 {src['pdf']} 页", url=src['url'])
                              for src in r['sources'][1:]])
        rule = dict(kind='题组', section=r['section'], reference=clause['reference'])
        result.append(dict(id=code, subject=subject, topic=key, title=r['title'], grade=r['grade'],
                           topic_grade=topic['grade'], volume=volume, chapter=r['chapter'], page=page,
                           reference=r['reference'], readings=[reading], standards=[rule],
                           questions=[BASE['exercise'](q) for q in pair]))
    return result


def tables(rows, records):
    files = BASE['tables'](records)
    readings = [['题组', '学科', '资料名称', '册次', '用书年级', '知识点主年级', '知识点', '章节',
                 '印刷页', 'PDF 页', '原件', '原页线索', '使用说明', '其他相关页', '计入原登记页']]
    rules = [['题组', '课标关联范围', '课标条款', '课标原件', '印刷页', '末页原件', '基础题', '迁移题']]
    for r in rows:
        readings.append([r['id'], r['subject'], r['name'], r['volume'], r['grade'], r['topic_grade'],
                         r['title'], r['chapter'], r['printed'], r['pdf'], r['reference'],
                         r['sources'][0]['locator'], r['reason'], '　'.join(s['url'] for s in r['sources'][1:]), '否'])
        refs = r['standard_sources']
        rules.append([r['id'], '题组', r['section'], r['standard_reference'],
                      '、'.join(map(str, r['standard_pages'])), refs[-1]['url'] if len(refs) > 1 else '',
                      *r['questions']])
    files['readings.csv'] = sheet(readings)
    files['standards.csv'] = sheet(rules)
    return files


def render(records, role):
    if role == 'student':
        # R784 removes answer keys, question IDs, references and explanations.
        # These supplementary readings also need neutral headings and no teacher notes.
        records = [dict(g, title=TOPICS[g['id']], chapter=student_chapter(g), readings=[]) for g in records]
    html = READER['render'](records, role).decode()
    return (html.replace('初中物理与小学科学原页 · 高中物理课标', '科学与信息科技 · 补充阅读练习')
            .replace('R784', 'R787').replace('印刷页、PDF 页、平台图号、课名或组号', '组号、主题、印刷页或 PDF 页')
            .replace('“印刷第35页”“PDF38”或“第69图”', '“V016”“印刷第10页”或“PDF13”')).encode()


def reader_js():
    # Reuse the R784 filters, print lifecycle, navigation and per-group answer state.
    # Here the reading and practice share a page. Show the source only once.
    script = (HERE.parent / 'R784/reader.js').read_text(encoding='utf-8')
    # A search for the subject 科学 must not match the title 计算机科学.
    match = 'function match(item, query) {'
    script = script.replace(match, match + """
    if (query === '科学' || query === '信息科技') return item.row.subject === query;""")
    start = script.index('    const labels = {direct:')
    end = script.index("    const section = el('standards');", start)
    panel = (HERE / 'reading.js').read_text(encoding='utf-8')
    return (script[:start] + panel + script[end:]).encode()


def documents():
    rows = read(HERE / 'pages.json')
    records = groups(rows)
    files = tables(rows, records)
    files['index.html'] = render(records, 'student')
    files['teacher.html'] = render(records, 'teacher')
    files['reader.js'] = reader_js()
    files['reader.css'] = (HERE.parent / 'R783/reader.css').read_bytes()
    files['teacher/source-checks.json'] = (HERE / 'source-checks.json').read_bytes()
    files['teacher/pages.json'] = (HERE / 'pages.json').read_bytes()
    files['teacher/remaining.csv'] = (HERE.parent / 'R785/remaining.csv').read_bytes()
    return files


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    args = parser.parse_args()
    files = documents()
    if args.write:
        for name in TABLES:
            (HERE / name).write_bytes(files[name])
        with ZipFile(PACK, 'w') as archive:
            for name, content in sorted(files.items()):
                entry = ZipInfo(name)
                entry.create_system = 3
                entry.external_attr = 0o100644 << 16
                archive.writestr(entry, content, compress_type=ZIP_DEFLATED)
    with ZipFile(PACK) as archive:
        if archive.namelist() != sorted(files) or any(archive.read(k) != v for k, v in files.items()):
            raise ValueError('练习包与当前题库或来源记录不一致')
    if any((HERE / name).read_bytes() != files[name] for name in TABLES):
        raise ValueError('交接表与练习包不一致')
    print('R787 · 15 组补充阅读，30 道练习，原登记待核清单不变')


if __name__ == '__main__':
    main()
