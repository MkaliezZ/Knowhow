"""Recreate the R785 reading pack from original page locations and live question pairs."""
import argparse
from collections import Counter
import csv
import io
from pathlib import Path
from runpy import run_path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

HERE = Path(__file__).resolve().parent
PREVIOUS = run_path(str(HERE.parent / 'R784/build.py'))
read, sheet, exercise, curriculum, page, practice, printed = (
    PREVIOUS[k] for k in ('read', 'sheet', 'exercise', 'curriculum', 'page', 'practice', 'printed'))
PACK = HERE / 'Knowhow-R785-handoff.zip'
TABLES = ('review.csv', 'readings.csv', 'standards.csv')
TITLE = '化学原页与理科读图'
STEMS = ('chemistry', 'biology', 'geography', 'physics')


def volume(row):
    ed = row['current']
    if ed['name'].startswith('人教版'):
        return {'九年级上册': ('C9U', '人教化学 · 九上'), '九年级下册': ('C9L', '人教化学 · 九下'),
                '选择性必修1 化学反应原理': ('C11', '人教化学 · 化学反应原理')}[ed['volume']]
    if row['stem'] == 'biology':
        if 'Biology' in ed['name']:
            return 'BA', '拓展生物 · AP Biology'
        if '统计学' in ed['name']:
            if '例题' in ed['name']:
                return 'BS', '拓展生物 · 拟合优度'
            return 'BD', '拓展生物 · 抽样偏差'
        return 'BC', '拓展生物 · 浓度与产率'
    if row['stem'] == 'physics':
        return 'PA', '拓展物理 · 超声'
    if row['stem'] == 'chemistry':
        if '选修' in ed['name']:
            return 'CE', '拓展化学 · 浓差电池'
        return 'CA', '拓展化学 · 化学计量与元素性质'
    if ed['volume'].startswith('Laboratory'):
        return 'GL', '拓展地理 · 地理实习'
    if ed['volume'] == 'Physical Geology':
        return 'GG', '拓展地理 · 地质学'
    return 'GS', '拓展地理 · 地质学第 2 版'


def mappings(rules, sources, topic, ids, grade):
    """Preserve the stage of every link. Topic-only rules do not count as pair coverage."""
    for key, entries in rules.items():
        senior = 'senior' in key
        prefix = '' if senior == (grade >= 10) else ('高中衔接 · ' if senior else '初中衔接 · ')
        for rule in entries:
            if topic not in rule['topics']:
                continue
            first, second = (qid in rule['questions'] for qid in ids)
            kind = ('题组' if first and second else '仅基础题' if first else
                    '仅迁移题' if second else '知识点')
            yield dict(kind=prefix + kind, section=rule['section'],
                       reference=rule.get('reference') or sources[key]['url'])


def groups():
    sources = read(HERE.parents[1] / 'content/curriculum.json')['sources']
    data = {s: curriculum(s) for s in STEMS}
    journal = read(HERE / 'journal.json')
    gap, = [r for r in read(HERE.parent / 'R782/remaining.json') if r['id'] == 'V055']
    remaining = read(HERE / 'remaining.json')
    if len(remaining) != 143 or any(r['id'] == 'V055' for r in remaining):
        raise ValueError('Check the V055 resolution')
    counts, records = Counter(), []

    def order(r):
        key, _ = volume(r)
        return STEMS.index(r['stem']), key.replace('9U', '01').replace('9L', '02'), r['printed'], r['topic']

    for row in [journal] + sorted(read(HERE / 'locations.json'), key=order):
        article = row is journal
        topics, bank, rules = data['geography' if article else row['stem']]
        t = topics[row['topic']]
        current = t['editions'][row['index']]
        if current != row['current'] or printed(current) != row['printed'] or row['title'] != t['title']:
            raise ValueError('Source record changed for ' + t['id'])
        if article:
            if (row['topic'], current['name'], current['volume']) != (gap['topic'], gap['edition'], gap['volume']):
                raise ValueError('Journal edition mismatch')
            code, book, ed = 'V055', '地理 · 物种分布调查', current
            entry = dict(chapter=current['chapter'], scope='direct', reference=current['reference'],
                         previous='', page=page(8, current['reference'], False), index=row['index'],
                         catalog=gap['reference'], note=journal['observations'][1]['note'] +
                         ' 原刊全文可能需要机构访问。公开摘要仅列取整后的比例。')
        else:
            key, book = volume(row)
            counts[key] += 1
            code = f'{key}-{counts[key]:02}'
            ed = practice(t, [row])
            if current.get('diagnostic_questions'):
                raise ValueError('Reading unexpectedly carries questions for ' + code)
            entry = PREVIOUS['reading'](row, False)
        ids = ed['diagnostic_questions']
        pair = [bank[k] for k in ids]
        if [q.get('transfer', False) for q in pair] != [False, True] or any(q['topic'] != t['id'] for q in pair):
            raise ValueError('Question pair changed for ' + code)
        label = entry['chapter'] if printed(ed) == row['printed'] else ed['chapter'].split(' · 印刷第')[0]
        records.append(dict(id=code, subject=t['subject'], volume=book, grade=ed['grade'],
                            topic_grade=t['grade'], topic=t['id'], title=t['title'], chapter=label,
                            page=page(printed(ed), ed['reference'], False), reference=ed['reference'],
                            readings=[entry], standards=list(mappings(rules, sources, t['id'], ids, ed['grade'])),
                            questions=[exercise(q) for q in pair]))
    if len(records) != 65 or len(counts) != 13 or len({q['id'] for g in records for q in g['questions']}) != 130:
        raise ValueError('Expected 65 different pairs across 14 volumes')
    return records


def render(records, role):
    template = PREVIOUS['render'](records, role).decode()
    text = template.replace('初中物理与小学科学原页 · 高中物理课标', TITLE).replace('R784', 'R785')
    if role == 'teacher':
        text = text.replace('<div id="actions">', '<div id="actions"><a href="edges.html#V055">边缘覆盖演示</a>')
    return text.encode()


def documents():
    records = groups()
    files = PREVIOUS['tables'](records)
    rows = list(csv.reader(io.StringIO(files['readings.csv'].decode('utf-8-sig'))))
    rows[0][-1] = '作者公开摘要'
    files['readings.csv'] = sheet(rows)
    files['index.html'] = render(records, 'student')
    files['teacher.html'] = render(records, 'teacher')
    js = (HERE.parent / 'R784/reader.js').read_text(encoding='utf-8')
    files['reader.js'] = js.replace('备用入口 · 选附件8', '公开摘要').encode()
    files['reader.css'] = (HERE.parent / 'R783/reader.css').read_bytes()
    files['edges.html'] = (HERE / 'edges.html').read_bytes()
    for name in ('locations.json', 'sources.json', 'journal.json', 'tide.json', 'remaining.csv'):
        files['teacher/' + name] = (HERE / name).read_bytes()
    return files


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    files = documents()
    if parser.parse_args().write:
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
            raise ValueError('Workbook differs from the current questions or evidence')
    if any((HERE / name).read_bytes() != files[name] for name in TABLES):
        raise ValueError('Published CSV files are out of date')
    print('R785 OK · 64 readings, V055, 65 pairs, 143 open records')


if __name__ == '__main__':
    main()
