"""Build the R782 mobile app workbook and the science source review offline."""
import argparse
from html import escape
from pathlib import Path
from runpy import run_path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

HERE = Path(__file__).resolve().parent
PREVIOUS = HERE.parent / 'R781'
TOOLS = run_path(str(PREVIOUS / 'build.py'))
read, link = TOOLS['read'], TOOLS['link']
CONTENT = TOOLS['GEO']['CONTENT']
PACK = HERE / 'Knowhow-R782-handoff.zip'
TABLES = ('review.csv', 'remaining.csv', 'remaining.json')
RECORDS = ('mobile.json', 'book.json', 'chem.json', 'color.json', 'journal.json', 'lunar.json')


def pending():
    gaps = read(PREVIOUS / 'remaining.json')
    old = {g['id']: g for g in gaps}
    proofs = {}
    records = []
    for filename in RECORDS:
        payload = read(HERE / filename)
        records.extend(payload if isinstance(payload, list) else [payload])
    for doc in records:
        source, = [s for s in doc['sources'] if s['url'] == doc['primary']]
        for code in doc['ids'] if 'ids' in doc else [doc['id']]:
            gap = old[code]
            if code in proofs or doc['counts_as_original_page'] or doc['printed'] is not None:
                raise ValueError(f'Unexpected original page or duplicate {code}')
            if 'books' in doc:
                book, = [b for b in doc['books'] if code in b['ids']]
                if book['url'] != gap['reference'] or book['title'] != '信息技术 ' + gap['volume']:
                    raise ValueError(f'Wrong elective {code}')
                gap['reason'] += ' ' + doc['reason']
            else:
                if any(doc[k] != gap[k] for k in ('subject', 'reference', 'topic')):
                    raise ValueError(f'Wrong source {code}')
                gap['reason'] = doc['reason']
            # This ledger records evidence for the original edition only.
            # The handout and library catalogue have their own file page numbers.
            evidence = dict(url=doc['primary'], sha256=source['sha256'], locator=doc['locator'],
                            printed=None, pdf=None)
            if not any(s['url'] == evidence['url'] for s in gap['sources']):
                gap['sources'].append(evidence)
            proofs[code] = (doc, gap)
    if len(gaps) != len(old) or len(old) != 144 or len(proofs) != 16:
        raise ValueError('Incomplete source review')
    return proofs, gaps


def prepare():
    data = read(CONTENT / 'subjects/information-technology-senior.json')
    standards = read(CONTENT / 'standards/information-technology-senior.json')
    bank = {q['id']: q for q in data['questions']}
    topics = {t['id']: t for t in data['topics']}
    page, = read(HERE / 'pages.json')
    proofs, gaps = pending()
    handout = proofs['V016'][0]
    original, = [s for s in handout['sources'] if s['url'] == handout['primary']]
    if (page['counts_as_original_page'] or page['sha256'] != original['sha256']
            or page['reference'] != handout['primary'] or page['pdf'] != 1 or page['printed'] is not None):
        raise ValueError('Check the single-page teacher handout')
    groups, clauses = [], {}

    def add(p, anchor, index, kind, title, note, printed, leaf):
        topic = topics[p['topic']]
        ed = topic['editions'][index]
        pair = ed['diagnostic_questions']
        if index == p['index'] and (p['questions'] != pair or any(
                ed[k] != p[k] for k in ('name', 'volume', 'chapter', 'location', 'reference', 'grade'))):
            raise ValueError(f'Edition mismatch for {anchor}')
        if (leaf and not ed['reference'].endswith(f'#page={leaf}')) or ed['grade'] != 12:
            raise ValueError(f'Wrong PDF page or grade for {anchor}')
        rule, = [r for r in standards[p['standard']] if r['section'] == p['section']
                 and topic['id'] in r['topics'] and set(pair) <= set(r['questions'])]
        qs = [bank[key] for key in pair]
        if (any(q['topic'] != p['topic'] or q.get('preview') for q in qs)
                or [q['transfer'] for q in qs] != [False, True]
                or p['standard_reference'] != rule['reference'] or p['standard_pages'] != rule['printed_pages']):
            raise ValueError(f'Question or standard mismatch for {anchor}')
        for key in pair:
            clauses[key] = [(p['standard'], rule)]
        groups.append(dict(anchor=anchor, base=p['id'], page=dict(p, id=anchor), kind=kind, title=title, note=note,
                           publication=ed['name'] + ' · ' + ed['volume'], href=ed['reference'],
                           printed=printed, leaf=leaf, qs=qs))

    add(page, 'V016', page['index'], '教师配套讲义', '拆开记录声音请求与播放结果',
        '先打开“模拟实验”，按相同步骤操作两边。记录启动和点击各自的画面、声音请求和听到的结果。两种环境只代表本组设例。', None, 1)
    add(page, 'V016-web', 0, '学生网页', '从起始状态重放操作',
        '学生课文以欢迎应用演示启动和点击。换成表单和展览提醒，分别写下重现问题的步骤和需要的设备。', None, None)
    add(page, 'V016-book', 1, '另册读本', '连接方式与验收范围',
        '清华读本图 1-3-5 列出了模拟器和真机连接方式。先写出要观察的现象，再选测试路径。', 8, 8)
    for row in read(HERE.parent / 'R775/pages.json'):
        if row['id'] not in {'V012', 'V013', 'V014', 'V015'}:
            continue
        src, = row['standard_sources']
        p = dict(row, standard_reference=src['url'], standard_pages=[src['printed']])
        add(p, p['id'], p['index'], '学生指定讲义', p['title'], p['location'], p['printed'], p['leaf'])
    if len(groups) != 7 or len(clauses) != 14:
        raise ValueError('Expected seven distinct pairs')
    return groups, clauses, proofs, gaps, topics


def sources(groups, proofs, topics):
    cards = []
    for g in groups:
        code, page = g['anchor'], g['page']
        label = (f'印刷第 {g["printed"]} 页' if g['printed'] else
                 f'PDF 第 {g["leaf"]} 页，原件无印刷页码' if g['leaf'] else '原网页')
        refs = [link(g['href'], label), link(page['standard_reference'], page['section']),
                f'<a href="teacher.html#{code}">教师卷</a>']
        note = g['note']
        if code == 'V016':
            note = proofs[code][0]['reason']
            refs.append(link(page['reader'], '教师指南第 28 行'))
        elif code == 'V016-book':
            note = topics[page['topic']]['editions'][1]['location']
        elif code == 'V016-web':
            note = proofs['V016'][0]['sources'][0]['locator']
        else:
            note = page['location'] + page['reason']
        cards.append(f'<article id="{code}"><header>{code}　{escape(g["kind"])}　{escape(g["publication"])}</header>'
                     f'<h2>{escape(g["title"])}</h2><p>{escape(note)}</p>'
                     f'<div class="links">{"".join(refs)}</div></article>')
    cards.append('<h2 id="review">另查选修教材、化工流程、遥感图像、物种调查和潮汐图</h2>')
    for code, (proof, gap) in proofs.items():
        if code == 'V016':
            continue
        refs = [link(gap['reference'], '原登记'), link(proof['primary'], '本次核查')]
        if 'books' in proof:
            book, = [b for b in proof['books'] if code in b['ids']]
            name = book['title'] + ' · ISBN ' + book['isbn']
            title = topics[gap['topic']]['title']
            note = gap['reason'].removesuffix(' ' + proof['reason'])
            if code == book['ids'][0]:
                note += proof['reason']
                refs.append(link(proof['sources'][1]['url'], '培训栏目'))
            else:
                refs.append(f'<a href="#{book["ids"][0]}">本册核查说明</a>')
            if code == 'V029':
                refs.append('<a href="#V015">同一知识点的另册讲义</a>')
        else:
            name, title = gap['volume'], proof['title']
            note = proof['reason'] + proof['tip']
        cards.append(f'<article id="{code}"><header>{code}　{escape(name)}</header><h2>{escape(title)}</h2>'
                     f'<p>{escape(note)}</p><div class="links">{"".join(refs)}</div></article>')
    return ('''<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>模拟器验收与排障 · 教师资料 · R782</title>
<link rel="stylesheet" href="reader.css"></head><body>
<nav><strong>R782　教师资料</strong><a href="teacher.html">教师卷</a><a href="index.html">学生卷</a>
<a href="review.csv">题组与来源</a><a href="teacher/answers.csv">答案</a><a href="remaining.csv">待核清单</a></nav>
<main><h1>核对七组练习的依据</h1>
<p>前三组从不同材料看同一个知识点，各自保留原来的页码。后四组取自课程指定的学生讲义。
本次复核 16 处原登记，包括 V016 和<a href="#review">另外 15 处</a>。访问原站需联网。</p>
''' + '\n'.join(cards) + '</main></body></html>\n').encode()


def documents():
    groups, clauses, proofs, gaps, topics = prepare()
    files = TOOLS['tables'](groups, gaps)
    for name in ('index.html', 'teacher.html'):
        files[name] = TOOLS['workbook'](
            groups, clauses, name == 'teacher.html', heading='模拟器验收与排障', course='高三信息科技',
            activity='emulator.html', activity_title='模拟实验', release='R782', student='index.html')
    files['reader.css'] = (PREVIOUS / 'reader.css').read_bytes()
    files['emulator.html'] = (HERE / 'emulator.html').read_bytes()
    files['sources.html'] = sources(groups, proofs, topics)
    for name in (*RECORDS, 'pages.json'):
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
            for name in sorted(files):
                entry = ZipInfo(name)
                entry.create_system = 3
                entry.external_attr = 0o100644 << 16
                archive.writestr(entry, files[name], compress_type=ZIP_DEFLATED)
    with ZipFile(PACK) as archive:
        if archive.namelist() != sorted(files) or any(archive.read(k) != v for k, v in files.items()):
            raise ValueError('Workbook differs from current curriculum or evidence')
    if any((HERE / name).read_bytes() != files[name] for name in TABLES):
        raise ValueError('Published tables differ from the workbook')
    print('R782 OK · 7 pairs, 16 source checks, 144 unresolved placements')


if __name__ == '__main__':
    main()
