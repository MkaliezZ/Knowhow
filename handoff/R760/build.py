"""Rebuild or verify the R760 offline exercise pack and source tables."""
import argparse
from collections import Counter
from html import escape
from pathlib import Path
import re
from runpy import run_path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

HERE = Path(__file__).resolve().parent
CONTENT = HERE.parents[1] / 'content'
PACK = HERE / 'Knowhow-R760-handoff.zip'
BASE = run_path(str(HERE.parent / 'R757/build.py'))
SEARCH = run_path(str(HERE.parent / 'R759/standards.py'))
read, sheet, link = BASE['read'], BASE['sheet'], BASE['WEB']['link']
SCIENTIFIC = 'moe-science-2025'
EVIDENCE = ('pages', 'reuse', 'bridges', 'links', 'china', 'world', 'article', 'edition', 'tide')
ADDITIONAL = {'V153': [30], 'V160': [37], 'V171': [37, 38]}


def load(name):
    return read(HERE / (name + '.json'))


def selections():
    topics, bank, clauses = {}, {}, {}
    for stem in ('science', 'physics', 'civics'):
        body = read(CONTENT / 'subjects' / (stem + '.json'))
        topics.update({t['id']: t for t in body['topics']})
        bank.update({q['id']: dict(transfer=False) | q for q in body['questions']})
        clauses.update(read(CONTENT / 'standards' / (stem + '.json')))
    records = {row['id']: row for row in read(HERE.parent / 'R754/remaining.json') if row['kind'] == 'standard'}
    material = [dict(r, new=True) for r in load('pages')]
    material.extend(dict(r, new=False) for r in load('reuse') + load('bridges'))
    material.sort(key=lambda p: (p['id'], p['grade'], p['printed']))
    used, result, counts = set(), [], Counter()
    for p in material:
        code, key = p['id'], p['topic']
        src = records[code]
        initial = topics[src['topic']]
        reg, = [e for e in initial['editions'] if e['name'] == src['edition'] and e['volume'] == src['volume']]
        t = topics[key]
        candidates = [e for e in t['editions'] if e.get('diagnostic_questions') == p['questions']
                      and e.get('reference') == p['reference'] and e['chapter'] == p['chapter']]
        book, = candidates
        if any(book[k] != p[k] for k in ('name', 'volume', 'grade', 'location')):
            raise ValueError('Source changed for ' + code)
        std = p.get('standard', SCIENTIFIC)
        rule, = [c for c in clauses[std] if c['section'] == p['section']]
        if (not set(p['questions']) <= set(rule['questions']) or key not in rule['topics']
                or not used.isdisjoint(p['questions']) or len(p['questions']) != 2):
            raise ValueError('Unmatched or repeated question for ' + code)
        for i, qid in enumerate(p['questions']):
            question = bank[qid]
            if question['topic'] != key or bool(question['transfer']) != bool(i):
                raise ValueError(qid)
        used.update(p['questions'])
        if p['grade'] != reg['grade'] and (code, p['grade']) != ('V157', 9):
            raise ValueError('Unexpected grade change ' + code)
        if key == initial['id']:
            role, note = '科学教材', '练习来自登记年级的科学教材。'
        else:
            edge, = [e for e in load('links') if {e['prerequisite'], e['unlocks']} == {initial['id'], key}]
            if std == SCIENTIFIC:
                role, note = '九年级拓展', '后续知识点拓展，建议九年级。'
            else:
                role, note = '跨科对读', '按原登记年级选用跨科教材，配题对应本学科课标。'
            note += edge['reason']
        primary = rule.get('printed_pages') or [int(re.search(r'印刷第(\d+)页', p['section'])[1])]
        sources = [dict(url=p['reference'], printed=p['printed'])]
        for page in ADDITIONAL.get(code, []):
            url = p['reference'].split('#')[0] + '#page=' + str(p['leaf'] + page - p['printed'])
            sources.append(dict(url=url, printed=page))
        counts[code] += 1
        p.update(id=code if counts[code] == 1 else code + 'B', code=code, grade_record=reg['grade'],
                 original=reg, original_topic=src['topic'], original_title=initial['title'], role=role,
                 title=t['title'], topic_grade=t['grade'], end_grade=book.get('end_grade', p['grade']),
                 subject=t['subject'], standard=std, standard_note=rule['outcome'], reason=note,
                 sources=sources, standard_sources=[dict(url=rule['reference'], printed=primary[0])])
        result.append(p)
    if (len(records) != 31 or records.keys() != counts.keys() or len(used) != 70
            or {k for k, n in counts.items() if n == 2} != {'V157', 'V161', 'V164', 'V166'}
            or sum(p['new'] for p in result) != 11 or sum(p['role'] == '科学教材' for p in result) != 31):
        raise ValueError('Unexpected number of grade matches or practice pairs')
    return result, bank


def workbook():
    groups, bank = selections()
    bank = run_path(str(HERE.parents[1] / 'tests/r761_placements.py'))['before_r792_bank'](bank)
    ordered = sorted(groups, key=lambda p: (p['grade'], p['subject'], p['id']))
    answers = BASE['WEB']['BASE']['answer_rows'](ordered, bank)
    table = [('组号 登记号 科学知识点 登记年级 补充材料定位 课标书影 类型 配题学科 教材年级 知识点主年级 版本 册次 '
              '教材印刷页 文件页或平台图 教材原页 其余页链接 配题知识点 配题课标条款 配题课标原页 基础题号 迁移题号 教材原件SHA256').split()]
    nav = ('<a href="student/index.html">打开学生卷</a>　<a href="review.csv">教材对照表</a>　'
           '<a href="teacher/answers.csv">教师答案</a>　<a href="standards.html">查课标页码</a>　'
           '<a href="geography.html">地理原件核查</a>　<a href="tide.html">潮位互动图</a>')
    intro = ('31 处科学课标补充记录共 35 组。V157、V158 和 V167 为同年级跨科对读。'
             '组号末尾的 B 表示另有一组。V157B 供九年级拓展。课标书影与配题教材页分别列出。')
    teacher, student = BASE['render'](ordered, bank, {}, '科学分年级选练与跨科对读', nav, intro, '')
    teacher = teacher.decode().replace('R757', 'R760')
    for p in groups:
        source = p['original']
        pages = '、'.join(str(s['printed']) for s in p['sources'])
        leaves = '、'.join(str(p['leaf'] + s['printed'] - p['printed']) for s in p['sources'])
        table.append([p['id'], p['code'], p['original_topic'], p['grade_record'], source['location'],
                      source['reference'], p['role'], p['subject'], p['grade'], p['topic_grade'], p['name'],
                      p['volume'], pages, p['format'] + leaves, p['reference'],
                      ' '.join(s['url'] for s in p['sources'][1:]), p['topic'], p['section'],
                      p['standard_sources'][0]['url'], *p['questions'], p['sha256']])
        label = link(source['reference'], source['location'])
        note = (f'<aside><h3>科学登记　{escape(p["original_title"])}</h3>'
                f'<p>登记年级 {p["grade_record"]}　{label}</p><p>{escape(p["reason"])}</p></aside>')
        start = teacher.index(f'<article id="{p["id"]}"')
        pos = teacher.index('<div class="sources">', start)
        teacher = teacher[:pos] + note + teacher[pos:]
    # V170 changes from a diagram to a separate written observation card.
    prompt = escape(bank[next(p for p in groups if p['id'] == 'V170')['questions'][1]]['prompt'])
    note = '示意图只用于基础题。请按下面三条文字记录作答。'
    teacher = teacher.replace(prompt, note + prompt)
    student = student.replace(prompt.encode(), (note + prompt).encode())
    return {'index.html': teacher.encode(), 'student/index.html': student.replace(b'R757', b'R760'),
            'teacher/answers.csv': sheet(answers), 'review.csv': sheet(table)}


def geography():
    china = load('china')
    more = {'V039': [china['marine']['comparison']], 'V045': [china['shenzhen']['mirror']],
            'V046': [china['air']['index'], china['air']['mirror']]}
    more['V047'] = more['V046']
    rows = ['编号 知识点 登记材料 原始链接 核查入口 原节定位 可用证据 范围限制 对读链接'.split()]
    cards = []
    for entry in sorted(china['items'] + load('world')['checks'], key=lambda r: r['id']):
        src = entry['original']
        url = src.get('reader') or src['url']
        title = src.get('title') or entry['volume']
        reading = entry.get('reading') or src['scope']
        limit = entry.get('limit') or entry['boundary']
        extras = more.get(entry['id'], entry.get('comparisons', []))
        rows.append([entry['id'], entry['topic'], entry['volume'], src['url'], url, src['locator'],
                     reading, limit, ' '.join(c['url'] for c in extras)])
        refs = [link(url, '查网页存档' if 'web.archive.org' in url else '查登记原节')]
        for extra in extras:
            label = extra.get('host') or extra.get('source') or extra['title']
            if extra.get('printed'):
                label += f" · 第{extra['printed']}页"
            refs.append(link(extra['url'], label))
        cards.append(f'<article id="{entry["id"]}"><h2>{entry["id"]}　{escape(title)}</h2>'
                     f'<p>{escape(src["locator"])}</p><p>{escape(reading)}</p><p class="limit">{escape(limit)}</p>'
                     f'<p>{"　".join(refs)}</p></article>')
    paper = load('article')
    cards.append(f'<aside id="V055"><h2>附读 · V055 怎样理解物种调查的 8%</h2>'
                 f'<p>{escape(paper["basic"])}</p><p>{escape(paper["transfer"])}</p>'
                 f'<p class="limit">{escape(paper["limit"])}</p>'
                 f'<p>{link(paper["reference"], "作者摘要")}　{link(paper["publisher"], "原刊入口")}</p></aside>')
    return {'geography.html': (GEO + ''.join(cards) + '</main>').encode(), 'geography.csv': sheet(rows)}


GEO = """<!doctype html><html lang="zh-CN"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>地理原件核查 · Knowhow R760</title>
<style>
body{margin:auto;padding:1rem;max-width:48rem;color:#153834;background:#f5f8f5;font:1rem/1.65 system-ui;overflow-wrap:anywhere}
a{color:#006658;text-underline-offset:.2rem}h1{font-size:1.55rem}h2{font-size:1.13rem;margin:0}
p{margin:.5rem 0}article{background:white;padding:1rem;margin-top:1rem;border-left:3px solid #307d6a}
.limit{color:#814219}@media print{nav{display:none}article{break-inside:avoid}body{font-size:10pt}}
</style><main><nav><a href="index.html">← 返回教师页</a>　<a href="geography.csv">下载核查表</a></nav>
<h1>高中地理 · 原件核查</h1><p>9 处原登记均为网页。对读材料的页码只用于相应出版物。网页存档保留抓取日期，打开链接需联网。</p>
"""


def tide():
    # Retain the original interactive graph, CSV, licence and teaching notes.
    page = run_path(str(HERE.parent / 'R753/build.py'))['tide_lesson']().decode()
    record, book = load('tide'), load('edition')
    sources = ''.join(f'<li>{link(item["url"], item["locator"])}</li>'
                      for item in record['sources'])
    samples = '　'.join(link(item['url'], item['locator']) for item in book['sources'])
    note = (f'<h3>V206 · 逐小时数据复核</h3><p>{escape(record["comparison"])}</p>'
            '<p>2023 年 6 月 26 日 08:00 UTC 为缺测时刻。年度档的 9999 和逐时表的 −32767 '
            '均表示缺测，不参与比较。图中 6 月 1 日至 4 日的记录完整。</p>'
            f'<p>{escape(record["scope"])}</p><ul>{sources}</ul>'
            f'<h3>V205 · 《宇宙与地球》样张</h3><p>{escape(book["scope"])}</p><p>{samples}</p>')
    start = page.index('<ol>', page.index('<details id="source">'))
    return (page[:start] + note + page[start:]).replace('R753', 'R760').encode()


def documents():
    files = workbook() | geography() | SEARCH['files'](archived='R760')
    files['tide.html'] = tide()
    files['standards.html'] = files['standards.html'].replace(b'R759', b'R760')
    for stem in EVIDENCE:
        files[f'teacher/{stem}.json'] = (HERE / (stem + '.json')).read_bytes()
    return files


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    args = parser.parse_args()
    files = documents()
    tables = ('review.csv', 'geography.csv')
    if args.write:
        for name in tables:
            (HERE / name).write_bytes(files[name])
        with ZipFile(PACK, 'w') as archive:
            for name in sorted(files):
                info = ZipInfo(name)
                info.create_system = 3
                info.external_attr = 0o100644 << 16
                archive.writestr(info, files[name], compress_type=ZIP_DEFLATED)
    with ZipFile(PACK) as archive:
        if archive.namelist() != sorted(files) or any(archive.read(k) != v for k, v in files.items()):
            raise ValueError('Stale or incomplete R760 archive')
    for name in tables:
        if (HERE / name).read_bytes() != files[name]:
            raise ValueError('Stale R760 table ' + name)
    print('R760 OK · 31 science records, 70 distinct questions and 929 curriculum clauses')


if __name__ == '__main__':
    main()
