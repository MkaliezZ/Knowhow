"""Build the R786 offline lesson reader from the live science and history banks."""
import argparse
from collections import Counter, defaultdict
from pathlib import Path
import re
from runpy import run_path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

HERE = Path(__file__).resolve().parent
PREVIOUS = run_path(str(HERE.parent / 'R785/build.py'))
READER = PREVIOUS['PREVIOUS']
read, sheet, exercise, curriculum, page, printed = (
    READER[k] for k in ('read', 'sheet', 'exercise', 'curriculum', 'page', 'printed'))
PACK = HERE / 'Knowhow-R786-handoff.zip'
TABLES = ('review.csv', 'readings.csv', 'standards.csv', 'lessons.csv')
TITLE = '小学科学逐课练习 · 高中历史读本'


def span(a, b):
    return str(a) if a == b else f'{a}–{b}'


def reading(row):
    ed = row['current']
    first, last = span(row['printed'], row['end']), span(row['pdf'], row['last_pdf'])
    return dict(chapter=row['chapter'], page=f'印刷第 {first} 页 · PDF 第 {last} 页',
                reference=ed['reference'], catalog=ed['reader'], previous=row['previous']['location'],
                scope=row.get('scope', 'lesson'), note=row.get('note', '整课范围，配题页标明活动位置。'),
                source_topic=row['topic'], source_index=row['index'])


def groups():
    data = {k: curriculum(k) for k in ('science', 'history')}
    topics, bank, standards = data['science']
    restore = run_path(str(HERE.parents[1] / 'tests/r761_placements.py'))['before_r792_bank']
    data['science'] = topics, restore(bank), standards
    rules = read(HERE.parents[1] / 'content/curriculum.json')['sources']
    records, history, lessons = [], [], {}
    for r in read(HERE / 'locations.json'):
        t = data[r['stem']][0][r['topic']]
        if t['editions'][r['index']] != r['current'] or r['title'] != t['title']:
            raise ValueError('Stale reading: ' + r['topic'])
        if r['stem'] == 'science':
            lessons.setdefault((r['book'], r['chapter']), r)
        else:
            history.append(r)

    def add(code, row, topic, ed):
        ids = ed['diagnostic_questions']
        _, bank, standards = data[row['stem']]
        pair = [bank[q] for q in ids]
        if ([q.get('transfer', False) for q in pair] != [False, True]
                or any(q['topic'] != topic['id'] for q in pair)
                or any(ed[f] != row['current'][f] for f in ('volume', 'grade', 'name'))):
            raise ValueError('Question pair changed for ' + code)
        chapter = ed['chapter'].split(' · ')[0]
        if row['stem'] == 'science':
            if not row['printed'] <= printed(ed) <= row['end'] or chapter != row['chapter']:
                raise ValueError('Activity outside lesson: ' + code)
            chapter += ' · ' + ed['chapter'].split(' · ')[-1]
        records.append(dict(id=code, subject=topic['subject'], volume=ed['volume'], grade=ed['grade'],
                            topic_grade=topic['grade'], topic=topic['id'], title=topic['title'],
                            chapter=chapter, page=page(printed(ed), ed['reference'], False),
                            reference=ed['reference'], readings=[reading(row)],
                            standards=list(PREVIOUS['mappings'](standards, rules, topic['id'], ids, ed['grade'])),
                            questions=[exercise(q) for q in pair]))

    books = {b['url']: b['id'] for b in read(HERE / 'sources.json')}
    activities = defaultdict(list)
    for t in data['science'][0].values():
        for ed in t['editions']:
            chapter, sep, _ = (ed.get('chapter') or '').partition(' · ')
            key = books.get(ed['reference'].split('#')[0]), chapter
            if sep and key in lessons and ed.get('diagnostic_questions'):
                activities[key].append((t, ed))
    for lesson in read(HERE / 'lessons.json'):
        key = lesson['book'], lesson['chapter']
        acts = sorted(activities[key], key=lambda pair: (printed(pair[1]), pair[0]['id']))
        if not acts:
            raise ValueError('No activity for ' + lesson['id'])
        for i, (topic, ed) in enumerate(acts, 1):
            add(f"{lesson['id']}-{i}", lessons[key], topic, ed)

    counts = Counter()
    for r in sorted(history, key=lambda r: (r['book'], r['printed'], r['topic'])):
        topic = data['history'][0][r['topic']]
        ed, = [ed for ed in topic['editions'] if ed.get('diagnostic_questions')
               and all(ed[f] == r['current'][f] for f in ('name', 'volume'))]
        key = 'H' + str(int(r['book'][1:]) + 1)
        counts[key] += 1
        add(f'{key}-{counts[key]:02}', r, topic, ed)
    if len(lessons) != 191 or len(history) != 21 or len(records) != 504:
        raise ValueError('Check the science lessons and history readings')
    return records


def tables(records):
    # The reading is an entire lesson in science and one specific page in history.
    base = READER['BASE']
    labels = {**base['LABELS'], 'lesson': '整课范围'}
    # R783 writes a single-page readings table. Our own table below carries the ranges.
    base['LABELS']['lesson'] = labels['lesson']
    files = base['tables'](records)
    readings = [['题组', '册次', '原登记', '阅读课次', '阅读页', '用途', '教师提示', '阅读原件',
                 '配题课次或活动', '配题页', '配题原件', '国家平台']]
    for g in records:
        r, = g['readings']
        readings.append([g['id'], g['volume'], r['previous'], r['chapter'], r['page'], labels[r['scope']],
                         r['note'], r['reference'], g['chapter'], g['page'], g['reference'], r['catalog']])
    files['readings.csv'] = sheet(readings)
    rows = [['课号', '册次', '单元', '课名', '正文印刷页', 'PDF页', '课首页', '课末页', '单元回顾另列', '题组']]
    for lesson in read(HERE / 'lessons.json'):
        code = lesson['id']
        selected = [g for g in records if g['id'].startswith(code + '-')]
        g = selected[0]
        link = g['readings'][0]['reference']
        first, last = span(lesson['printed'], lesson['end']), span(lesson['pdf'], lesson['last_pdf'])
        rows.append([code, g['volume'], lesson['unit'], lesson['chapter'], first, last, link,
                     link.split('#')[0] + '#page=' + str(lesson['last_pdf']), lesson['review'] or '',
                     '、'.join(r['id'] for r in selected)])
    files['lessons.csv'] = sheet(rows)
    return files


def documents():
    records = groups()
    files = tables(records)
    for name, role in [('index.html', 'student'), ('teacher.html', 'teacher')]:
        template = READER['render'](records, role).decode()
        files[name] = template.replace('初中物理与小学科学原页 · 高中物理课标', TITLE).replace('R784', 'R786').encode()
    js = (HERE.parent / 'R784/reader.js').read_text(encoding='utf-8')
    js = js.replace('备用入口 · 选附件8', '国家平台').replace("direct: '原页依据'", "lesson: '整课范围', direct: '原页依据'")
    target = 'return Array.from(labels,'
    if js.count(target) != 1:
        raise ValueError('Page search code changed')
    js = js.replace(target, (HERE / 'ranges.js').read_text(encoding='utf-8').strip() + '\n      ' + target)
    files['reader.js'] = js.encode()
    files['reader.css'] = (HERE.parent / 'R783/reader.css').read_bytes()
    for name in ('locations.json', 'sources.json', 'lessons.json', 'it.json', 'tide.json'):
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
    print('R786 OK · 191 science lessons, 21 history readings, 504 pairs')


if __name__ == '__main__':
    main()
