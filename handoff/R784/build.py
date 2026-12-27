"""Build the R784 offline reading and practice workbook from the live registry."""
import argparse
from collections import Counter, defaultdict
from pathlib import Path
import json
import re
from runpy import run_path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

HERE = Path(__file__).resolve().parent
BASE = run_path(str(HERE.parent / 'R783/build.py'))
read, sheet, exercise, curriculum = (BASE[name] for name in ('read', 'sheet', 'exercise', 'curriculum'))
PACK = HERE / 'Knowhow-R784-handoff.zip'
TABLES = ('review.csv', 'readings.csv', 'standards.csv')
CATALOG = 'https://www.scmlzx.cn/news/202511/497838942620618752.html'
VOLUMES = {'二年级上册': '2U', '三年级上册': '3U', '三年级下册': '3L',
           '八年级上册': '8U', '八年级下册': '8L', '九年级全一册': '9A'}


def book(record):
    edition = record['current']
    volume = edition['volume']
    if record['stem'] == 'science':
        return 'S' + VOLUMES[volume], volume, 'moe-science-2025'
    if edition['name'] == '普通高中物理课程标准（2025年修订）':
        return 'H' + volume[2], '高中课标 · ' + volume, 'moe-senior-physics-2025'
    old = edition['name'] == '人教版'
    return (('O' if old else 'P') + VOLUMES[volume],
            volume + (' · 旧版' if old else ' · 2022课标'), 'moe-physics-2025')


def page(printed, reference, senior):
    m = re.search(r'(?:#page=(\d+)|/image/(\d+)[.]jpg)$', reference)
    if not m:
        raise ValueError(reference)
    locator = f'PDF 第 {m[1]} 页' if m[1] else f'国家平台第 {m[2]} 图'
    return ('课标' if senior else '') + f'印刷第 {printed} 页 · {locator}'


def reading(r, senior):
    url = r['current']['reference']
    entry = dict(chapter=r['chapter'], page=page(r['printed'], url, senior), reference=url,
                 previous=r['previous']['location'], scope=r['scope'], note=r['note'], index=r['index'])
    if senior:
        entry['catalog'] = CATALOG
    return entry


def printed(ed):
    return int(re.search(r'第\s*(\d+)\s*页', ed['location'])[1])


def practice(topic, rows):
    """Prefer an exact source, then the same print page and lesson, within one edition."""
    sample = rows[0]['current']
    eligible = [ed for ed in topic['editions'] if ed['name'] == sample['name']
                and ed['volume'] == sample['volume'] and ed.get('diagnostic_questions')
                and re.search(r'(#page=\d+|/image/\d+[.]jpg)$', ed['reference'])]

    def rank(ed):
        return max((ed['reference'] == r['current']['reference'], printed(ed) == r['printed'],
                    r['chapter'] in ed['chapter'], -abs(printed(ed) - r['printed']), -len(ed['chapter']))
                   for r in rows)

    return max(eligible, key=rank)


def align(rules, topic, ids, senior_pdf):
    for rule in rules:
        if topic not in rule['topics']:
            continue
        basic, transfer = (q in rule['questions'] for q in ids)
        kind = ('题组' if basic and transfer else '仅基础题' if basic else
                '仅迁移题' if transfer else '知识点')
        reference = rule.get('reference')
        if not reference and senior_pdf:
            # This edition has three front-matter pages. Link ranges at their first folio.
            folio = int(re.search(r'第\s*(\d+)', rule['section'])[1])
            reference = f'{senior_pdf}#page={folio + 3}'
        if not reference:
            raise ValueError('Missing standard location for ' + topic)
        yield dict(kind=kind, section=rule['section'], reference=reference)


def correspondences(rules, primary, topic, ids, senior_pdf):
    direct = list(align(rules[primary], topic['id'], ids,
                        senior_pdf if primary == 'moe-senior-physics-2025' else None))
    if direct:
        return direct
    if topic['subject'] == '科学' and topic['source'] == 'ncet-primary-science-experiments-2023':
        # These topics are registered under the experiment list, not a curriculum clause.
        number = int(re.search(r'第(\d+)项', topic['section'])[1])
        item = read(HERE / 'experiments.json')['items'][str(number)]
        return [dict(kind='实验目录', section=(f"小学科学 · 第{number}项 · {item['grades']}年级 · "
                                          f"印刷第{item['printed']}页（PDF第{item['pdf']}页） · {item['activity']}"),
                     reference=item['reference'])]
    if topic['subject'] != '物理':
        return []
    # A few book placements reuse another stage's questions. Keep that stage explicit.
    target = 'moe-physics-2025' if primary == 'moe-senior-physics-2025' else 'moe-senior-physics-2025'
    stage = '初中' if target == 'moe-physics-2025' else '高中'
    return [dict(row, kind=stage + '衔接 · ' + row['kind'])
            for row in align(rules[target], topic['id'], ids, senior_pdf if stage == '高中' else None)]


def groups():
    data = {stem: curriculum(stem) for stem in ('physics', 'science')}
    grouped = defaultdict(list)
    counts = Counter()
    ledger = read(HERE / 'locations.json')
    senior_pdf, = {r['current']['reference'].split('#')[0] for r in ledger if book(r)[0].startswith('H')}
    for r in ledger:
        topic = data[r['stem']][0][r['topic']]
        ed = topic['editions'][r['index']]
        if (ed != r['current'] or ed.get('diagnostic_questions') or r['title'] != topic['title']
                or printed(ed) != r['printed'] or r['scope'] not in BASE['LABELS']):
            raise ValueError('Reading changed for ' + r['topic'])
        grouped[book(r), r['topic']].append(r)

    def order(item):
        ((key, _, _), topic), rows = item
        return ('SPOH'.index(key[0]), key[1], key.endswith('L'), min(r['printed'] for r in rows),
                rows[0]['chapter'], topic)

    result = []
    for ((key, volume, curriculum_id), t), rows in sorted(grouped.items(), key=order):
        counts[key] += 1
        code = f'{key}{counts[key]:02}'
        topics, bank, rules = data[rows[0]['stem']]
        topic, senior = topics[t], key.startswith('H')
        ed = practice(topic, rows)
        ids = ed['diagnostic_questions']
        pair = [bank[q] for q in ids]
        if [q['transfer'] for q in pair] != [False, True] or any(q['topic'] != t for q in pair):
            raise ValueError('Question pair changed for ' + code)
        # Chapter titles supplied by the old question bank can describe a nearby page.
        # Only label a practice page with the new lesson when the printed pages agree.
        matches = [r for r in rows if r['printed'] == printed(ed)]
        chapter = matches[0]['chapter'] if matches else '同册练习 · ' + topic['title']
        result.append(dict(id=code, subject=topic['subject'], volume=volume, grade=ed['grade'],
                           topic_grade=topic['grade'], topic=t, title=topic['title'], chapter=chapter,
                           page=page(printed(ed), ed['reference'], senior), reference=ed['reference'],
                           readings=[reading(r, senior) for r in sorted(rows, key=lambda r: r['printed'])],
                           standards=correspondences(rules, curriculum_id, topic, ids, senior_pdf),
                           questions=[exercise(q) for q in pair]))
    if len(result) != 283 or sum(len(g['readings']) for g in result) != 284 or len(counts) != 12:
        raise ValueError('Incomplete set of reading locations')
    return result


def render(records, role):
    if role == 'student':
        public = []
        for row in records:
            entry = {k: row[k] for k in ('id', 'subject', 'volume', 'grade', 'topic_grade', 'title',
                                        'chapter', 'page')}
            entry['readings'] = [{k: r[k] for k in ('chapter', 'page', 'previous', 'scope')}
                                 for r in row['readings']]
            entry['questions'] = [{k: q[k] for k in ('prompt', 'options', 'unit', 'type', 'figureHtml')
                                   if k in q} for q in row['questions']]
            public.append(entry)
        records = public
    payload = json.dumps(records, ensure_ascii=False, separators=(',', ':')).replace('<', r'\u003c')
    template = (HERE / 'reader.html.in').read_text(encoding='utf-8')
    return template.replace('{{ROLE}}', role).replace('{{DATA}}', payload).encode()


def tables(records):
    files = BASE['tables'](records)
    # A PDF page and a scan can show the same printed page at different offsets.
    rows = [['题组', '用书', '知识点', '原登记', '核实课次或条款', '阅读页', '用途', '原页线索',
             '阅读原件', '配题页', '与配题同一印刷页', '课标汇编（附件8）']]
    for g in records:
        for r in g['readings']:
            same = g['page'].split(' · ')[0] == r['page'].split(' · ')[0]
            rows.append([g['id'], g['volume'], g['title'], r['previous'], r['chapter'], r['page'],
                         BASE['LABELS'][r['scope']], r['note'], r['reference'], g['page'],
                         '是' if same else '否', r.get('catalog', '')])
    files['readings.csv'] = sheet(rows)
    return files


def documents():
    records = groups()
    files = tables(records)
    files['index.html'] = render(records, 'student')
    files['teacher.html'] = render(records, 'teacher')
    files['reader.js'] = (HERE / 'reader.js').read_bytes()
    files['reader.css'] = (HERE.parent / 'R783/reader.css').read_bytes()
    for name in ('locations.json', 'sources.json', 'experiments.json'):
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
    print('R784 OK · 214 textbook links, 70 curriculum links, 283 practice groups')


if __name__ == '__main__':
    main()
