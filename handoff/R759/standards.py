"""Build the R759 offline curriculum finder and its UTF-8 spreadsheet."""
import csv
from html import escape
import io
import json
from pathlib import Path
from runpy import run_path
from string import Template


HERE = Path(__file__).resolve().parent
CATALOG = HERE.parents[1] / 'content/standards'
SCIENCE = 'moe-science-2025'
IT = 'moe-senior-information-technology-2025'
BOOKS = {
    'moe-junior-geography-2025': ('geography', '初中地理', '初中', 98),
    'moe-senior-geography-2025': ('geography', '高中地理', '高中', 171),
    IT: ('information-technology-senior', '高中信息科技', '高中', 144),
    SCIENCE: ('science', '义务教育科学', '', 516),
}
STAGES = {'第一学段': '1–2', '第二学段': '3–4', '第三学段': '5–6', '第四学段': '7–9'}
HEADER = ('课标编号', '课标', '学段', '课标条目', '学习目标', '印刷起页', '印刷末页', 'PDF起页', 'PDF末页',
          '首页链接', '末页链接', '知识点数', '题目数', '知识点编号', '题目编号')


def restore_pairs(clauses, standard, release):
    """Remove only the exact pair appended at each recorded clause."""
    pages = run_path(str(HERE.parents[1] / 'tests/r761_placements.py'))['additions'](release)
    for page in reversed(list(pages.values())):
        if page['standard'] != standard:
            continue
        clause, = [c for c in clauses if c['section'] == page['section']]
        if (page['topic'] not in clause['topics'] or page['standard_pages'] != clause['printed_pages']
                or page['standard_reference'] != clause['reference']
                or clause['questions'][-2:] != page['questions']):
            raise ValueError(f'Unexpected {release} curriculum pair for ' + page['id'])
        del clause['questions'][-2:]
    if any(f'.{release.lower()}-' in q for c in clauses for q in c['questions']):
        raise ValueError(f'Unexpected additional {release} curriculum pair in {standard}')


def restore_r787(clauses, standard):
    """Undo the supplementary pairs only at the end of their assigned clauses."""
    pages = json.loads((HERE.parent / 'R787/pages.json').read_bytes())
    expected = {'V016': [34, 35]}
    expected.update({f'V{i}': [p] for i, p in enumerate(
        (43, 36, 12, 49, 49, 62, 93, 43, 36, 85, 85, 85, 29, 79), 157)})
    if [p['id'] for p in pages] != list(expected):
        raise ValueError('Unexpected R787 supplementary readings')
    gaps = {r['id']: r for r in json.loads((HERE.parent / 'R785/remaining.json').read_bytes())}
    for page in reversed(pages):
        code = page['id']
        if standard != (IT if code == 'V016' else SCIENCE):
            continue
        topic = gaps[code]['topic']
        pair = [f'{topic}.r787-{code.lower()}-{kind}' for kind in ('basic', 'transfer')]
        clause, = [c for c in clauses if c['section'] == page['section']]
        if ((page['standard'], page['topic']) != (standard, topic)
                or not page['standard_pages'] == clause['printed_pages'] == expected[code]
                or page['standard_reference'] != clause['reference']
                or page['questions'] != pair or page['counts_as_original_page'] is not False
                or topic not in clause['topics'] or clause['questions'][-2:] != pair):
            raise ValueError('Unexpected R787 curriculum pair for ' + code)
        del clause['questions'][-2:]
    if any('.r787-' in q for c in clauses for q in c['questions']):
        raise ValueError(f'Unexpected additional R787 curriculum pair in {standard}')


def restore_science(clauses, archived):
    """Undo only the exact section/question registrations added after the requested pack."""
    if archived is not True and archived != 'R760':
        raise ValueError('Unknown curriculum archive')
    # R795 registered the grade-three pair only. The other books share the topic.
    control = 'science.control-variables'
    pair = [control + '.re3l19-p17-basic', control + '.bank-02']
    goal, = [c for c in clauses if c.get('stage_goal') == 'S2-P1']
    if (goal['section'] != '第二学段 · 印刷第12页 · 学段目标：探究实践（1）'
            or goal['printed_pages'] != [12] or goal['topics'][-1:] != [control]
            or goal['questions'][-2:] != pair
            or sum(c['topics'].count(control) for c in clauses) != 1
            or [q for c in clauses for q in c['questions'] if q.startswith(control + '.')] != pair):
        raise ValueError('Invalid R795 science registration for S0001')
    goal['topics'].pop()
    del goal['questions'][-2:]
    # R767 mapped both the original unpaginated readings and a separate printed pair.
    tide, = [p for p in json.loads((HERE.parent / 'R767/alternates.json').read_bytes())
             if p['id'] == 'V206']
    topic = 'science.ephemeral-tide-repeat-record'
    section = '第三学段 · 印刷第12页 · 学段目标：探究实践（2）'
    hourly = [f'{topic}.quarry-bay-hourly-{index:02d}' for index in (1, 2)]
    printed = [f'{topic}.r767-p16-{kind}' for kind in ('basic', 'transfer')]
    if ((tide['standard'], tide['topic'], tide['section'], tide['printed']) != (SCIENCE, topic, section, 16)
            or tide['questions'] != printed
            or [(c['section'], q) for c in clauses for q in c['questions'] if q in hourly + printed]
            != [(section, q) for q in hourly + printed]):
        raise ValueError('Invalid R767 science registration for V206')
    additions = [tide, dict(tide, questions=hourly)]
    for release in ('R768', 'R764', 'R763', 'R762', 'R761'):
        pages = json.loads((HERE.parent / release / 'pages.json').read_bytes())
        if release in ('R764', 'R768'):
            pages.extend(json.loads((HERE.parent / release / 'alternates.json').read_bytes()))
        additions.extend(p for p in pages if p['standard'] == SCIENCE)
    if archived is True:  # R759 predates both the R760 pairs and V159's second mapping.
        additions.extend(json.loads((HERE.parent / 'R760/pages.json').read_bytes()))
        reuse = json.loads((HERE.parent / 'R760/reuse.json').read_bytes())
        v159, = [p for p in reuse if p['id'] == 'V159']
        additions.append(v159)
    index = {c['section']: c for c in clauses}
    for page in additions:
        clause = index[page['section']]
        pair = page['questions']
        if (page['topic'] not in clause['topics'] or len(set(pair)) != 2 or len(pair) != 2
                or any(clause['questions'].count(q) != 1 for q in pair)):
            raise ValueError('Invalid science registration for ' + page['id'])
        for q in pair:
            clause['questions'].remove(q)


def restore_readings(clauses, standard):
    """Remove only the thirteen R773–776 pairs added to these two standards."""
    mobile = '选修模块 2 移动应用设计 · 内容要求 {} · 印刷第35页'
    expected = {
        'V012': ('R775', mobile.format('2.6')), 'V013': ('R775', mobile.format('2.7')),
        'V014': ('R775', mobile.format('2.7')), 'V015': ('R775', mobile.format('2.6')),
    } if standard == IT else {
        'V055': ('R773', '高中选修4 · 环境保护 · 4.6'),
        'V039': ('R774', '高中选修2 · 海洋地理 · 2.5'),
        'V045': ('R774', '高中选修3 · 自然灾害与防治 · 3.9'),
        'V036': ('R775', '高中选修9 · 地理野外实习 · 9.8'),
        'V038': ('R776', '高中选修2 · 海洋地理 · 2.11'),
        'V058': ('R776', '高中选修9 · 地理野外实习 · 9.4'),
        'V059': ('R776', '高中选修9 · 地理野外实习 · 9.5'),
        'V060': ('R776', '高中选修9 · 地理野外实习 · 9.4'),
        'V061': ('R776', '高中选修9 · 地理野外实习 · 9.1'),
    }
    gaps = {r['id']: r for r in json.loads((HERE.parent / 'R771/remaining.json').read_bytes())}
    for code, (release, section) in expected.items():
        topic = gaps[code]['topic']
        pair = [f'{topic}.{release.lower()}-{code.lower()}-{kind}' for kind in ('basic', 'transfer')]
        clause, = [c for c in clauses if c['section'] == section]
        if topic not in clause['topics'] or any(clause['questions'].count(q) != 1 for q in pair):
            raise ValueError(f'Invalid {release} curriculum registration for {code}')
        for q in pair:
            clause['questions'].remove(q)
    if any(marker in q for c in clauses for q in c['questions'] for marker in ('.r773-', '.r774-', '.r775-', '.r776-')):
        raise ValueError(f'Unexpected R773–776 registration for {standard}')


def restore_it(clauses):
    """Undo the R772 catalogue practice and the R765 second printed pair for V026."""
    gaps = {r['id']: r for r in json.loads((HERE.parent / 'R771/remaining.json').read_bytes())}
    numbers = ('1.6', '1.5', '1.5', '1.3', '1.5', '1.5', '1.4', '2.8', '2.1', '2.6')
    for i, number in enumerate(numbers, 20):
        code = f'V{i:03}'
        gap = gaps[code]
        module = '1 算法初步' if i < 27 else '2 移动应用设计'
        printed = 33 if i < 27 else 34 if i == 28 else 35
        section = f'选修模块 {module} · 内容要求 {number} · 印刷第{printed}页'
        clause, = [c for c in clauses if c['section'] == section]
        topic = gap['topic']
        pair = [f'{topic}.r772-{code.lower()}-{kind}' for kind in ('basic', 'transfer')]
        if ((gap['kind'], gap['subject'], gap['volume']) != ('index', '信息科技', '选修' + module)
                or topic not in clause['topics'] or any(clause['questions'].count(q) != 1 for q in pair)):
            raise ValueError(f'Invalid R772 catalogue registration for {code}')
        for q in pair:
            clause['questions'].remove(q)
    if any('.r772-' in q for c in clauses for q in c['questions']):
        raise ValueError('Unexpected additional R772 IT registration')

    pages = json.loads((HERE.parent / 'R765/alternates.json').read_bytes())
    page, = [p for p in pages if p['id'] == 'V026']
    topic = 'it.senior-trace-binary-tree-visits'
    pair = [f'{topic}.r765-p90-{kind}' for kind in ('basic', 'transfer')]
    section = '选修模块 1 算法初步 · 内容要求 1.4 · 印刷第33页'
    clause, = [c for c in clauses if c['section'] == section]
    if ((page['standard'], page['topic'], page['section'], page['printed']) != (IT, topic, section, 90)
            or page['questions'] != pair or topic not in clause['topics']
            or any(clause['questions'].count(q) != 1 for q in pair)):
        raise ValueError('Invalid R765 registration for V026')
    for q in pair:
        clause['questions'].remove(q)


def restore_later_pairs(clauses, standard):
    """Check and remove the R780–783 and R785 additions before restoring R777."""
    sections = {c['section']: c for c in clauses}
    releases = {782: ['V016']} if standard == IT else {
        780: ['G4-55-1', 'G4-57-1', 'G4-61-1', 'G5-19-1', 'G5-35-1',
              'G6-20-1', 'G6-56-1', 'G7-31-1', 'V056'],
        781: ['V038', 'V039', 'V040', 'V040A', 'V040B'],
        783: ['V049', 'V051', 'V056'],
    }
    groups = []
    for release, codes in releases.items():
        rows = json.loads((HERE.parent / f'R{release}/pages.json').read_bytes())
        if [row['id'] for row in rows] != codes:
            raise ValueError(f'Unexpected R{release} readings')
        for row in rows:
            topic = row['topic']
            prefix = f"{topic}.r{release}-{row['id'].lower()}"
            pair = [f'{prefix}-{kind}' for kind in ('basic', 'transfer')]
            if row['standard'] != standard or row['questions'] != pair:
                raise ValueError(f'Unexpected {prefix} curriculum pair')
            groups.append((row['section'], topic, pair))
    if standard != IT:
        paper = json.loads((HERE.parent / 'R785/journal.json').read_bytes())
        topic = 'geography.climate-warming-ecosystem-phenology-range-and-controls'
        pair = [f'{topic}.r785-edges-{kind}' for kind in ('basic', 'transfer')]
        if ((paper['id'], paper['topic'], paper['printed'], paper['pdf']) != ('V055', topic, 8, 8)
                or paper['section'] != '高中选修4 · 环境保护 · 4.6'
                or paper['current']['diagnostic_questions'] != pair):
            raise ValueError('Unexpected R785 journal pair')
        groups.append((paper['section'], topic, pair))
    for section, topic, pair in reversed(groups):
        clause = sections[section]
        if topic not in clause['topics'] or clause['questions'][-2:] != pair:
            raise ValueError(f'Invalid curriculum registration for {pair[0]}')
        del clause['questions'][-2:]
    removed = {q for _, _, pair in groups for q in pair}
    if any(removed.intersection(c['questions']) for c in clauses):
        raise ValueError(f'Duplicate curriculum registration in {standard}')


def restore_water_reading(clauses):
    """Undo the R778 annual chart pair before checking R777 clause endings."""
    row, = json.loads((HERE.parent / 'R778/web.json').read_bytes())
    key = 'geography.china-surface-water-monitoring-groups-denominators-and-sites'
    pair = [f'{key}.r778-v048-{kind}' for kind in ('basic', 'transfer')]
    section = '高中选修4 · 环境保护 · 4.3'
    entry, = [c for c in clauses if c['section'] == section]
    if ((row['id'], row['topic'], row['section'], row['questions']) != ('V048', key, section, pair)
            or entry['questions'][-2:] != pair or key not in entry['topics']):
        raise ValueError('Invalid R778 chart pair')
    del entry['questions'][-2:]
    if any('.r778-' in q for c in clauses for q in c['questions']):
        raise ValueError('Unexpected R778 geography registration')


def restore_alignments(clauses, standard):
    """Remove only the R777 question IDs appended to the 24 geography clauses."""
    rows = json.loads((HERE.parent / 'R777/alignments.json').read_bytes())
    expected = {'moe-junior-geography-2025': (4, 2), 'moe-senior-geography-2025': (32, 22)}
    index = {c['section']: c for c in clauses}
    added = {}
    for row in rows:
        if row['standard'] == standard:
            added.setdefault(row['section'], []).append(row['id'])
    ids = {q for group in added.values() for q in group}
    if len(rows) != 36 or (len(ids), len(added)) != expected[standard]:
        raise ValueError(f'Unexpected R777 geography alignments for {standard}')
    for section, group in added.items():
        clause = index[section]
        if (clause['questions'][-len(group):] != group
                or any(q.rpartition('.')[0] not in clause['topics'] for q in group)):
            raise ValueError(f'Invalid R777 geography registration for {section}')
        del clause['questions'][-len(group):]
    if any(ids.intersection(c['questions']) for c in clauses):
        raise ValueError(f'Duplicate R777 geography question in {standard}')


def restore_geography(clauses):
    """Keep R759/R760's web pairs and undo exactly the R769 companion readings."""
    pages = json.loads((HERE.parent / 'R769/alternates.json').read_bytes())
    expected = {
        'V040': ('geography.deep-sea-observation-platforms-scale-sampling-and-evidence',
                 '高中选修2 · 海洋地理 · 2.6', 1),
        'V056': ('geography.oxygen-cycle-diel-aquatic-balance-and-saturation',
                 '高中选修4 · 环境保护 · 4.1', 175),
    }
    if sorted(p['id'] for p in pages) != sorted(expected):
        raise ValueError('Unexpected R769 geography readings')
    for page in pages:
        topic, section, printed = expected[page['id']]
        pair = [f'{topic}.r769-p{printed}-{kind}' for kind in ('basic', 'transfer')]
        clause, = [c for c in clauses if c['section'] == section]
        if (page['standard'] != 'moe-senior-geography-2025'
                or (page['topic'], page['section'], page['printed']) != (topic, section, printed)
                or page['questions'] != pair or topic not in clause['topics']
                or any(clause['questions'].count(q) != 1 for q in pair)):
            raise ValueError('Invalid R769 geography registration for ' + page['id'])
        for q in pair:
            clause['questions'].remove(q)
    if any('.r769-' in q for c in clauses for q in c['questions']):
        raise ValueError('Unexpected additional R769 geography registration')


def records(*, archived=False):
    proof = json.loads((HERE / 'standard-summary.json').read_bytes())
    images = {p['printed']: p['url'] for p in proof['pages']}
    if proof['standard'] != SCIENCE or len(images) != 68:
        raise ValueError('Incomplete science page index')
    for code, (stem, label, band, expected) in BOOKS.items():
        clauses = json.loads((CATALOG / (stem + '.json')).read_bytes())[code]
        if len(clauses) != expected:
            raise ValueError(f'{code}: expected {expected} clauses')
        if archived:
            restore_pairs(clauses, code, 'R790')
        if archived and stem in ('science', 'geography'):
            restore_pairs(clauses, code, 'R789')
        if archived and code in (SCIENCE, IT):
            restore_r787(clauses, code)
        if archived and code == SCIENCE:
            restore_science(clauses, archived)
        elif archived and code == IT:
            restore_later_pairs(clauses, code)
            restore_readings(clauses, code)
            restore_it(clauses)
        elif archived and stem == 'geography':
            if code == 'moe-senior-geography-2025':
                restore_later_pairs(clauses, code)
                restore_water_reading(clauses)
            restore_alignments(clauses, code)
            if code == 'moe-senior-geography-2025':
                restore_readings(clauses, code)
                restore_geography(clauses)
        for clause in sorted(clauses, key=lambda c: c['printed_pages'][0]):
            pages, first = clause['printed_pages'], clause['reference']
            heading = clause['section']
            if pages != list(range(pages[0], pages[-1] + 1)) or not first.startswith('https://'):
                raise ValueError(f'{heading}: invalid pages or URL')
            if code == SCIENCE:
                stage = heading.split(' · ', 1)[0]
                level = f'{stage}（{STAGES[stage]} 年级）'
                if first != images[pages[0]]:
                    raise ValueError(f'{heading}: wrong science page')
                last = images[pages[-1]]
                start_pdf = end_pdf = ''
            else:
                level = band
                base, _, leaf = first.partition('#page=')
                # All three registered editions have three unnumbered front leaves.
                if not base.lower().endswith('.pdf') or leaf != str(pages[0] + 3):
                    raise ValueError(f'{heading}: check PDF pagination')
                start_pdf = int(leaf)
                end_pdf = start_pdf + pages[-1] - pages[0]
                last = f'{base}#page={end_pdf}'
            topics, questions = clause['topics'], clause['questions']
            yield (code, label, level, heading, clause['outcome'], pages[0], pages[-1],
                   start_pdf, end_pdf, first, last, len(topics), len(questions),
                   '|'.join(topics), '|'.join(questions))


def entry(row):
    code, label, level, heading, goal, p, end, pdf, final, url, last, nt, nq, topics, questions = row

    def link(page, leaf, href):
        detail = f'PDF 第 {leaf} 页' if leaf else '课标书影'
        return (f'<a href="{escape(href)}" target="_blank" rel="noopener noreferrer">'
                f'印刷第 {page} 页 ↗<small>{detail}</small></a>')

    links = link(p, pdf, url)
    if end != p:
        links += link(end, final, last)
    caption = label if code != SCIENCE else label + ' · ' + level
    return f"""<article data-book="{code}" data-first="{p}" data-last="{end}" data-pdf="{pdf}"
 data-ids="{escape(topics)}|{escape(questions)}">
<div><div class="meta"><strong>{caption}</strong><span>{nt} 个知识点 · {nq} 道题</span></div>
<h2>{escape(heading)}</h2><p>{escape(goal)}</p></div><aside>{links}</aside></article>"""


def files(*, archived=False):
    out = io.StringIO(newline='')
    writer = csv.writer(out, lineterminator='\n')
    writer.writerow(HEADER)
    items = []
    for row in records(archived=archived):
        writer.writerow(row)
        items.append(entry(row))
    options = ''.join(f'<option value="{code}">{label}（{count}）</option>'
                      for code, (_, label, _, count) in BOOKS.items())
    page = PAGE.substitute(total=len(items), options=options, items='\n'.join(items))
    return {'standards.html': page.encode('utf-8'), 'standards.csv': out.getvalue().encode('utf-8-sig')}


PAGE = Template(r"""<!doctype html>
<html lang="zh-CN"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>课标检索 · Knowhow R759</title>
<style>
*{box-sizing:border-box}
:root{font:16px/1.6 system-ui,"PingFang SC","Microsoft YaHei",sans-serif;color:#173548;background:#eff4f5}
body{margin:0}main{max-width:1080px;margin:auto;padding:20px 24px 42px}
nav,.tools,.meta,.bar,footer,aside{display:flex;align-items:center;flex-wrap:wrap;gap:8px 16px}
nav,.bar,.meta{justify-content:space-between}
a,button,strong{color:#00635e}a{text-underline-offset:4px}
:focus-visible{outline:3px solid #c66417;outline-offset:3px}
nav{font-size:.95rem}header{margin:26px 0 18px}
h1,h2,p{margin:0}h1{font-size:clamp(1.7rem,5vw,2.2rem);letter-spacing:.04em}
header p,.meta,small,#range,footer{color:#455f70}header p{margin-top:4px}
#panel{background:#143b4c;border-radius:14px;padding:16px 20px;color:white}
.fields{display:grid;grid-template-columns:1fr 1.55fr .62fr .55fr;align-items:end;gap:12px}
label{font-size:.9rem;font-weight:600;min-width:0}
input,select,button{min-width:0;border:1px solid #a6bcc1;border-radius:8px;background:white;font:inherit;font-size:1rem;min-height:44px;padding:7px 10px}
input,select{display:block;width:100%;color:#18394b;margin-top:4px;font-weight:400}
select:disabled{color:#4e6570;background:#dce5e7;opacity:1}
button,select{cursor:pointer}button:disabled{opacity:.48;cursor:default}
button:enabled:hover{background:#e2f3ed}#panel p{margin-top:10px;color:#d3e6ed;font-size:.89rem}
.bar{margin:17px 0 12px}.tools{gap:8px}
#count{font-weight:700}#range{font-size:.92rem;margin-left:8px}
#print{background:#096865;color:white;border-color:#096865}#print:enabled:hover{background:#044f4c}
article{display:grid;grid-template-columns:minmax(0,1fr) 136px;gap:24px;align-items:center;background:white;
 border:1px solid #cbdadc;padding:16px 20px;margin-bottom:10px;border-radius:12px;overflow-wrap:anywhere}
.meta{font-size:.89rem;margin-bottom:5px;gap:0 10px}
h2{font-size:1.1rem;line-height:1.45;margin-bottom:4px}article p{color:#304d5d}
aside{gap:6px}aside a{width:100%;text-align:center;padding:6px;background:#f0f8f6;border:1px solid #bed9d4;
 border-radius:8px;text-decoration:none;font-weight:650}aside a:hover{border-color:#00635e}
small{font-size:.83rem;display:block;font-weight:400}
footer{justify-content:center;margin-top:16px}#empty{padding:34px 20px;text-align:center;background:white;border-radius:12px}
[hidden],.on-print,#results article.later{display:none}
@media(max-width:800px){.fields{grid-template-columns:1fr 1fr}article{gap:15px}}
@media(max-width:580px){
 main{padding:12px 13px 28px}header{margin:14px 0}header p{font-size:.93rem}
 .fields label:nth-child(-n+2){grid-column:1/-1}#panel,article{padding:13px}
 .fields{gap:8px}article{grid-template-columns:1fr;gap:10px}aside a{width:auto;flex:1}aside{max-width:100%}
 .bar{gap:8px}.tools{width:100%}.tools button{flex:1}footer{gap:6px}footer button{padding:6px 9px}
}
@page{size:A4;margin:14mm}
@media print{
 :root{font-size:10pt;line-height:1.45;background:white}main{max-width:none;padding:0}
 nav,#panel,.tools,footer,header p,#range{display:none}
 .on-print{display:block}header,.bar{margin:0 0 3mm}h1{font-size:15pt}
 #results article.later,article{display:grid;grid-template-columns:minmax(0,1fr) 32mm;gap:3mm;
  break-inside:avoid;page-break-inside:avoid;border:none;border-top:1px solid #aaa;
  padding:3mm 0;margin:0;border-radius:0}
 article[hidden]{display:none!important}aside a{border:none;padding:0;background:white}
 h2{font-size:11pt}p,strong,small,aside a,.meta,article p{color:black}
}
</style></head><body><main>
<nav><a href="index.html">← 返回教师页</a><a href="standards.csv" download>下载完整 CSV</a></nav>
<header><h1>课标检索</h1><p>四份 2025 年修订课标，共 $total 条。学习目标为教学概述，原页链接需联网打开。</p></header>
<section id="panel" aria-label="检索条件">
<div class="fields">
<label>课标<select id="standard"><option value="">全部课标</option>$options</select></label>
<label>关键词或编号<input id="keyword" type="search" placeholder="如 斜面、地表水、4.3" autocomplete="off"></label>
<label>页码类型<select id="kind"><option value="print">印刷页</option><option value="pdf">PDF 页</option></select></label>
<label>页码<input id="page" type="text" inputmode="numeric" placeholder="全部" autocomplete="off" aria-describedby="help"></label>
</div>
<p id="help">用空格分隔多个关键词，可查条目、学习目标、知识点编号或题号。跨页条目可按任一页查找，科学书影只按印刷页查找。</p>
</section>
<div class="bar" id="bar" tabindex="-1"><div role="status" aria-live="polite"><span id="count">$total 条</span><span id="range"></span></div>
<div class="tools"><button id="clear" type="button">清空筛选</button><button id="print" type="button">打印筛选结果</button></div></div>
<p class="on-print" id="summary"></p>
<p id="empty" hidden>没有符合条件的条目。请更换关键词或页码。</p>
<section id="results" aria-label="课标条目">
$items
</section>
<footer id="pager" hidden><button id="prev" type="button">上一页</button><span id="position"></span><button id="next" type="button">下一页</button></footer>
</main>
<script>
'use strict';
const byId=id=>document.getElementById(id);
const book=byId('standard'),query=byId('keyword'),kind=byId('kind'),page=byId('page');
const normalize=s=>s.normalize('NFKC').trim().toLowerCase();
const rows=Array.from(document.querySelectorAll('article'), el=>({
 el,code:el.dataset.book,first:+el.dataset.first,last:+el.dataset.last,pdf:+el.dataset.pdf,
 text:normalize(el.querySelector('strong').textContent+' '+el.querySelector('h2').textContent+' '+
 el.querySelector('p').textContent+' '+el.dataset.ids)
}));
const size=20;
let matches=[],offset=0;
function show(scroll){
 const n=matches.length,limit=Math.min(n,offset+size);
 matches.forEach((r,i)=>r.el.classList.toggle('later',i<offset||i>=limit));
 byId('range').textContent=n?'第 '+(offset+1)+'–'+limit+' 条':'';
 byId('pager').hidden=n<=size;
 byId('position').textContent=(offset/size+1)+' / '+Math.ceil(n/size);
 byId('prev').disabled=offset===0;
 byId('next').disabled=limit===n;
 if(scroll){byId('bar').focus({preventScroll:true});byId('bar').scrollIntoView({block:'start'});}
}
function filter(){
 kind.disabled=book.value==='moe-science-2025';
 if(kind.disabled)kind.value='print';
 const raw=normalize(page.value),valid=!raw||/^[0-9]+$$/.test(raw)&&Number(raw)>0;
 const terms=normalize(query.value).split(/\s+/).filter(Boolean);
 const pdf=kind.value==='pdf';
 matches=[];
 for(const r of rows){
  const start=pdf?r.pdf:r.first;
  const hit=valid&&(!book.value||book.value===r.code)&&start>0&&
   (!raw||(+raw>=start&&+raw<=start+r.last-r.first))&&terms.every(t=>r.text.includes(t));
  r.el.hidden=!hit;
  if(hit)matches.push(r);else r.el.classList.remove('later');
 }
 page.setAttribute('aria-invalid',String(!valid));
 byId('empty').textContent=valid?'没有符合条件的条目。请更换关键词或页码。':'请输入正整数页码。';
 byId('empty').hidden=matches.length!==0;
 byId('print').disabled=!matches.length;
 byId('count').textContent='匹配 '+matches.length+' 条';
 byId('print').textContent='打印结果（'+matches.length+'）';
 byId('summary').textContent=[book.selectedOptions[0].textContent,query.value.trim(),
  raw||pdf?kind.selectedOptions[0].textContent+' '+raw:''].filter(Boolean).join(' · ');
 offset=0;show(false);
}
[book,kind].forEach(el=>el.addEventListener('change',filter));
[query,page].forEach(el=>el.addEventListener('input',filter));
byId('clear').onclick=()=>{book.value=query.value=page.value='';kind.value='print';filter();query.focus();};
byId('print').onclick=()=>window.print();
byId('prev').onclick=()=>{offset-=size;show(true);};
byId('next').onclick=()=>{offset+=size;show(true);};
filter();
</script></body></html>""")
