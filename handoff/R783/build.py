"""Build the R783 reader from verified student-book locations and the live question bank."""
import argparse
from collections import Counter, defaultdict
import json
from pathlib import Path
import re
from runpy import run_path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

HERE = Path(__file__).resolve().parent
CONTENT = HERE.parents[1] / 'content'
TOOLS = run_path(str(HERE.parent / 'R777/build.py'))
read, sheet, figure = (TOOLS[name] for name in ('read', 'sheet', 'figure'))
PACK = HERE / 'Knowhow-R783-handoff.zip'
TABLES = ('review.csv', 'readings.csv', 'standards.csv')
LABELS = {'direct': '原页依据', 'context': '课堂背景', 'conflict': '已纠正课序'}


def curriculum(stem):
    data = read(CONTENT / f'subjects/{stem}.json')
    topics = {t['id']: t for t in data['topics']}
    questions = {q['id']: q for q in data['questions']}
    rules = read(CONTENT / f'standards/{stem}.json')
    return topics, questions, rules


def page(folio, leaf):
    return f'印刷第 {folio} 页 · PDF 第 {leaf} 页'


def exercise(q):
    if q.get('preview') or q['type'] not in ('choice', 'number'):
        raise ValueError(f"Unexpected exercise {q['id']}")
    result = {k: q[k] for k in ('id', 'type', 'prompt', 'options', 'unit', 'correct',
                                'feedback', 'value', 'tolerance') if k in q}
    if q.get('figure'):
        result['figureHtml'] = figure(q['figure'])
    return result


def group(code, volume, topic, ed, folio, leaf, readings, bank, rules):
    ids = ed['diagnostic_questions']
    pair = [bank[q] for q in ids]
    if ([q['transfer'] for q in pair] != [False, True] or any(q['topic'] != topic['id'] for q in pair)
            or not ed['reference'].endswith(f'#page={leaf}')):
        raise ValueError(f'Question pair or file page mismatch for {code}')
    matches = []
    for rule in rules['moe-science-2025' if topic['subject'] == '科学' else 'moe-senior-geography-2025']:
        if topic['id'] not in rule['topics']:
            continue
        covers = [key in rule['questions'] for key in ids]
        kind = ('题组' if all(covers) else '仅基础题' if covers[0] else
                '仅迁移题' if covers[1] else '知识点')
        matches.append(dict(kind=kind, section=rule['section'], reference=rule['reference']))
    return dict(id=code, subject=topic['subject'], volume=volume, grade=ed['grade'],
                topic_grade=topic['grade'], topic=topic['id'], title=topic['title'],
                chapter=ed['chapter'].split(' · 印刷第')[0], page=page(folio, leaf),
                reference=ed['reference'], readings=readings, standards=matches,
                questions=[exercise(q) for q in pair])


def science():
    topics, bank, rules = curriculum('science')
    books = read(HERE / 'books.json')
    grouped = defaultdict(list)
    for row in read(HERE / 'science.json'):
        t, key = row['topic'], row['key']
        book = books[key]
        current = topics[t]['editions'][row['index']]
        if (row['current'] != current or row['title'] != topics[t]['title']
                or current['volume'] != book['volume'] or current.get('grade', topics[t]['grade']) != int(key[0])
                or current['reference'] != book['url'] + '#page=' + str(row['pdf'])
                or row['printed'] not in book['printed_pages']
                or current.get('diagnostic_questions') or row['scope'] not in LABELS):
            raise ValueError(f'Reading no longer matches {key} / {t}')
        grouped[key, t].append(row)
    numbers, groups = Counter(), []
    def order(item):
        (key, t), readings = item
        return (key[0], key[1] == 'l', min(r['printed'] for r in readings), t)
    for (key, t), rows in sorted(grouped.items(), key=order):
        numbers[key] += 1
        code = f'S{key.upper()}{numbers[key]:02}'
        topic, sample = topics[t], rows[0]['current']
        candidates = [e for e in topic['editions'] if e.get('diagnostic_questions')
                      and e['name'] == sample['name'] and e['volume'] == sample['volume']]
        if len({(tuple(e['diagnostic_questions']), e['reference']) for e in candidates}) != 1:
            raise ValueError(f'Check which exercise belongs to {code}')
        ed = candidates[0]
        match = re.search(r'印刷第\s*(\d+)\s*页', ed['location'])
        if not match or ed['grade'] != int(key[0]):
            raise ValueError(f'Invalid exercise locator for {code}')
        folio = int(match[1])
        leaf = int(ed['reference'].split('#page=')[1])
        readings = [dict(chapter=r['chapter'], page=page(r['printed'], r['pdf']),
                         reference=r['current']['reference'], previous=r['old_chapter'],
                         scope=r['scope'], note=r['note'], index=r['index'])
                    for r in sorted(rows, key=lambda x: x['printed'])]
        groups.append(group(code, sample['volume'], topic, ed, folio, leaf, readings, bank, rules))
    if len(groups) != 149 or sum(len(g['readings']) for g in groups) != 170:
        raise ValueError('Incomplete primary science collection')
    return groups


def geography():
    topics, bank, rules = curriculum('geography')
    proofs = {r['id']: r for r in read(HERE / 'earth.json')}
    gaps = {g['id']: g for g in read(HERE.parent / 'R782/remaining.json')}
    groups = []
    for row in read(HERE / 'pages.json'):
        code = row['id']
        proof, gap, topic = proofs[code], gaps[code], topics[row['topic']]
        ed = topic['editions'][row['index']]
        if (gap['topic'] != row['topic'] or gap['kind'] != 'web' or ed['reference'] == gap['reference']
                or ed['diagnostic_questions'] != row['questions'] or row['counts_as_original_page']
                or proof['counts_as_original_page'] or proof['primary'] != ed['reference']
                or any(assets != row[k] for k, assets in ed.items() if k != 'diagnostic_questions')
                or any(row[k] != proof[k] for k in ('printed', 'pdf', 'sha256'))):
            raise ValueError(f'Wrong supplementary publication for {code}')
        reading = dict(chapter=ed['volume'], page=page(row['printed'], row['pdf']),
                       reference=ed['reference'], previous='', scope='direct', note=proof['tip'])
        groups.append(group(code, '高三地理', topic, ed, row['printed'], row['pdf'], [reading], bank, rules))
    return groups


def render(groups, role):
    if role == 'student':
        student = []
        for g in groups:
            record = {k: g[k] for k in ('id', 'subject', 'volume', 'grade', 'topic_grade',
                                         'title', 'chapter', 'page')}
            record['readings'] = [{k: r[k] for k in ('chapter', 'page', 'previous', 'scope')}
                                  for r in g['readings']]
            record['questions'] = [{k: v for k, v in q.items() if k in ('prompt', 'options', 'unit', 'type', 'figureHtml')}
                                   for q in g['questions']]
            student.append(record)
        groups = student
    template = (HERE / 'reader.html.in').read_text(encoding='utf-8')
    payload = json.dumps(groups, ensure_ascii=False, separators=(',', ':')).replace('<', r'\u003c')
    return template.replace('{{ROLE}}', role).replace('{{DATA}}', payload).encode()


def tables(groups):
    review = [['题组', '学科', '用书', '用书年级', '知识点主年级', '知识点编号', '知识点', '配题课名', '配题页',
               '配题原件', '基础题', '迁移题', '阅读入口数', '两题共同对应条款数']]
    sources = [['题组', '用书', '知识点', '原目录课次', '核实课次', '阅读页', '用途', '原页线索', '阅读原件', '配题页', '与配题同页']]
    rules = [['题组', '课标关联范围', '课标条款', '课标原件']]
    answers = [['题组', '题号', '题型', '答案', '解析']]
    for g in groups:
        one, two = g['questions']
        key = g['id']
        review.append([key, g['subject'], g['volume'], g['grade'], g['topic_grade'], g['topic'], g['title'],
                       g['chapter'], g['page'], g['reference'], one['id'], two['id'], len(g['readings']),
                       sum(r['kind'] == '题组' for r in g['standards'])])
        for entry in g['readings']:
            sources.append([key, g['volume'], g['title'], entry['previous'], entry['chapter'], entry['page'],
                            LABELS[entry['scope']], entry['note'], entry['reference'], g['page'],
                            '是' if g['page'] == entry['page'] else '否'])
        for rule in g['standards']:
            rules.append([key, rule['kind'], rule['section'], rule['reference']])
        if not g['standards']:
            rules.append([key, '暂无直接登记', '', ''])
        for mode, q in zip(('基础', '迁移'), (one, two)):
            correct = 'ABCD'[q['correct']] if q['type'] == 'choice' else f"{q['value']} {q['unit']}"
            answers.append([key, q['id'], mode, correct, q['feedback']])
    return {'review.csv': sheet(review), 'readings.csv': sheet(sources), 'standards.csv': sheet(rules),
            'teacher/answers.csv': sheet(answers)}


def documents():
    groups = science() + geography()
    if len({g['id'] for g in groups}) != 152 or len({q['id'] for g in groups for q in g['questions']}) != 304:
        raise ValueError('Unexpected topic or question duplication')
    files = tables(groups)
    files['index.html'] = render(groups, 'student')
    files['teacher.html'] = render(groups, 'teacher')
    for name in ('reader.css', 'reader.js'):
        files[name] = (HERE / name).read_bytes()
    for name in ('books.json', 'science.json', 'earth.json', 'pages.json'):
        files['teacher/' + name] = (HERE / name).read_bytes()
    files['teacher/remaining.csv'] = (HERE.parent / 'R782/remaining.csv').read_bytes()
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
    print('R783 OK · 170 textbook references, 152 pairs, 304 questions')


if __name__ == '__main__':
    main()
