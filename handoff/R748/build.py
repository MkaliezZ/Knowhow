"""Build and verify the R748 workbook against the live bank without network access."""
import argparse
import csv
from html import escape
import io
from pathlib import Path
from runpy import run_path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
PACK = HERE / 'Knowhow-R748-handoff.zip'
BASE = run_path(str(HERE.parent / 'R745/build.py'))
WEB = run_path(str(HERE.parent / 'R745/science/build.py'))
student = run_path(str(HERE.parent / 'R746/student.py'))['render']
read, sheet = BASE['read'], BASE['sheet']
link, question = WEB['link'], WEB['question']


def load(name):
    return read(HERE / (name + '.json'))


def selections():
    groups = load('pages') + load('alternates')
    alternate_ids = alternatives().keys()
    for p in groups:
        p['role'] = ('另册选练' if p['id'] in alternate_ids else
                     '配套资料' if p['printed'] is None else '原册应用')
    for r in load('physics/mappings'):
        b = r['textbook_source']
        groups.append(dict(r, subject='物理', role='物理课标复核', end_grade=r['grade'],
                           name=b['name'], volume=b['volume'], chapter=b['chapter'], new=False,
                           format='平台原图', leaf=b['image'], printed=b['printed'], reference=b['url'],
                           reader=b['reader'], version=b['version'], sources=[b, *b['additional']],
                           location=b['locator'] + ' ' + r['boundary'], standard_note=r['outcome'],
                           standard_sources=[r['standard_source']]))
    groups.sort(key=lambda p: (p['grade'], p['id']))
    by_topic, bank, standards = {}, {}, {}
    ids = {q for p in groups for q in p['questions']}
    for name in ('physics', 'biology', 'science'):
        data = read(ROOT / 'content' / 'subjects' / (name + '.json'))
        by_topic.update({t['id']: t for t in data['topics']})
        bank.update({q['id']: q for q in data['questions'] if q['id'] in ids})
        standards.update(read(ROOT / 'content' / 'standards' / (name + '.json')))
    if len(groups) * 2 != len(bank) or len(groups) != len({p['id'] for p in groups}):
        raise ValueError('Repeated group, shared or missing question')
    for p in groups:
        topic = by_topic[p['topic']]
        p.setdefault('title', topic['title'])
        entry, = [e for e in topic['editions'] if e.get('diagnostic_questions') == p['questions']]
        clause, = [s for s in standards[p['standard']] if s['section'] == p['section']]
        if (topic['title'] != p['title'] or topic['grade'] != p['topic_grade']
                or any(p[k] != entry[k] for k in ('name', 'volume', 'grade', 'chapter', 'reference', 'reader'))
                or p['reference'] != p['sources'][0]['url'] or p['topic'] not in clause['topics']
                or not set(p['questions']) <= set(clause['questions'])):
            raise ValueError('Placement or curriculum mismatch: ' + p['id'])
        for transfer, key in enumerate(p['questions']):
            q = bank[key]
            if q['topic'] != p['topic'] or q['transfer'] != bool(transfer) or q['type'] != 'choice':
                raise ValueError('Question mismatch: ' + key)
    return groups, bank


def alternatives():
    return {p['id']: p for p in load('alternates')}


def csv_rows(data):
    return list(csv.reader(io.StringIO(data.decode('utf-8-sig'), newline='')))


def audit():
    """Reconcile the original 227 entries. Other books do not settle an original entry."""
    earlier, done = load('../R746/remaining'), load('pages')
    closed = {p['id']: p for p in done}
    pending = load('remaining')
    alt = alternatives()
    if pending != [r for r in earlier if r['id'] not in closed] or closed.keys() & alt.keys():
        raise ValueError('Only original sources may leave the pending list')
    original = {r['id']: r for r in earlier}
    for key, p in (closed | alt).items():
        r = original[key]
        same = (p['name'], p['volume']) == (r['edition'], r['volume'])
        if same != (key in closed) or p['topic'] != r['topic'] or p['subject'] != r['subject']:
            raise ValueError('Source identity mismatch: ' + key)
    releases = {release: load('../' + release + '/pages') for release in ('R745', 'R746', 'R748')}
    all_pages = [p for pages in releases.values() for p in pages]
    versions = {p['id']: release for release, pages in releases.items() for p in pages}
    table, ledger = map(csv_rows, BASE['audit_tables'](all_pages, pending))
    table[0].extend(['练习包版本', '配套资料文件页', 'R748另册版本', '另册册次', '另册印刷页', '另册原页'])
    for row in table[1:]:
        key = row[0]
        other = alt.get(key, {})
        unnumbered = key in closed and closed[key]['printed'] is None
        if unnumbered:
            row[5] = '已配同版资料题组，原件无印刷页号'
        row.extend([versions.get(key), closed[key]['leaf'] if unnumbered else None,
                    *(other.get(field) for field in ('name', 'volume', 'printed', 'reference'))])
    return sheet(table), ledger


def teacher_files(groups, bank):
    answers = BASE['answer_rows'](groups, bank)
    answers[0].insert(5, '建议复习年级')
    answers[0].extend(['登记类型', '本题说明', '课标出处'])
    index = {p['id']: p for p in groups}
    for row in answers[1:]:
        p = index[row[0]]
        note = p.get('basic_reason' if row[11] == '基础' else 'transfer_reason', p['standard_note'])
        row.insert(5, max(row[2], row[4]))
        row.extend([p['role'], note, ' '.join(s['url'] for s in p['standard_sources'])])
    audit_table, ledger = audit()
    review = ['组号 学科 登记类型 知识点 教材年级 主年级 建议复习年级 版本 册次 章节 印刷页 文件页或图号 原页 依据与限制 两题共同课标 课标核查 课标原件 基础题号 迁移题号'.split()]

    def record(code, role, sources):
        for s in sources:
            ledger.append([code, role, s['locator'], s.get('printed'), s.get('pdf'), s['url'],
                           s['sha256'], s.get('archive_member'), s.get('archive_sha256')])

    for p in groups:
        review.append([p['id'], p['subject'], p['role'], p['title'], p['grade'], p['topic_grade'],
                       max(p['topic_grade'], p['grade']), p['name'], p['volume'], p['chapter'],
                       p['printed'], p['format'] + str(p['leaf']), p['reference'], p['location'],
                       p['section'], p['standard_note'], ' '.join(s['url'] for s in p['standard_sources']),
                       *p['questions']])
        if not p['new'] or p['role'] == '另册选练':
            record(p['id'], p['role'], p['sources'])
            record(p['id'], '课标', p['standard_sources'])
        record(p['id'], '版本', p.get('cover_sources', []))
    for b in load('physics/volumes'):
        record(b['name'], '物理版本', b['front'])
    for p in load('extension'):
        record(p['id'], '教师拓展', p['sources'])
        record(p['id'], '教学对照', p['standard_sources'])
    comparisons = ['组号 学科 核查范围 资料 印刷页 PDF页 定位 解读与限制 入口 SHA-256'.split()]
    pending = {p['id']: p for p in load('remaining')}
    for r in load('science-review'):
        volume = pending[r['id']]
        for page, leaf in r['printed_leaf']:
            comparisons.append([r['id'], '科学', '原册待核',
                                volume['edition'] + ' ' + volume['volume'], page, leaf,
                                r['topic'], r['reason'], r['url'] + f'#page={leaf}', r['sha256']])
    for r in load('chemistry'):
        source = r['source']
        comparisons.append([r['id'], '化学', '原网页无固定页码', r['volume'], None, None,
                            source['locator'], r['scope'], source['url'], source['sha256']])
        record(r['id'], '化学课标', r['standard_sources'])
        if 'additional_standard' in r:
            record(r['id'], '化学课标附录', [r['additional_standard']['source']])
    for r in load('geography'):
        record(r['id'], '地理原网页', r['sources'])
        for s in r['teacher_comparison']:
            comparisons.append([r['id'], '地理', '年报对读，保留原网页待核', s['title'],
                                s['printed'], s['pdf'], s['locator'], s['scope'], s['url'], s['sha256']])
    cloud = load('clouds')
    record(cloud['id'], '云图版本', [cloud[k] for k in ('current', 'version_note', 'history')])
    volume = cloud['comparison_photos']
    for image in cloud['image_records']:
        for old in image['older_photos']:
            comparisons.append([cloud['id'], '地理', '历版附图对读', volume['edition'],
                                old['printed'], old['pdf'], f"旧图 {old['image_key']} · {old['taken']}",
                                f"2017 网页版 {image['code']} 的附图。页码只属于旧图，不属于主图 {image['image_id']}。",
                                old['reference'], volume['sha256']])
    tide = load('tides')
    record(tide['id'], '潮汐章节与版本，目标图仍待核', tide['sources'])
    return {'teacher/answers.csv': sheet(answers), 'teacher/sources.csv': sheet(ledger),
            'teacher/reading.csv': sheet(comparisons),
            'teacher/originals.csv': audit_table, 'review.csv': sheet(review)}


def review_routes(pages):
    """Attach only reviewed one-edge links, preserving their original direction."""
    rows = ['组号 建议复习年级 关联 方向 原题知识点 关联知识点编号 学科 关联知识点 主年级 教材年级 版本 册次 定位 印刷页 原页 课标条目 课标原件 基础题号 迁移题号 需配图题号 关联依据'.split()]
    paths = {path['id']: path for path in load('routes')}
    if set(paths) != {p['id'] for p in pages}:
        raise ValueError('Unexpected set of review groups')
    for p in pages:
        path = paths[p['id']]
        grade = max(p['grade'], p['topic_grade'])
        if not (grade == path['review_grade'] and path['topic'] == p['topic']
                and path['questions'] == p['questions']):
            raise ValueError('Review group changed: ' + p['id'])
        p['routes'] = []
        for field, label in [('same', '同科'), ('cross', '跨科')]:
            r = path[field]
            if r is None:
                continue
            edge = r['link']
            if ({edge['prerequisite'], edge['unlocks']} != {p['topic'], r['topic']}
                    or (p['subject'] == r['subject']) != (field == 'same')
                    or r['subject'] in ('数学', '英语') or max(r['topic_grade'], r['grade']) > grade
                    or set(r['questions']) & set(p['questions'])):
                raise ValueError('Invalid direct review: ' + p['id'])
            direction = '先学' if edge['prerequisite'] == r['topic'] else '后续'
            rows.append([p['id'], grade, label, direction, p['topic'], r['topic'], r['subject'],
                         r['title'], r['topic_grade'], r['grade'], r['name'], r['volume'], r['chapter'],
                         r['printed'], r['reference'], r['section'], r['standard_reference'],
                         *r['questions'], ' '.join(r['figures']), edge['reason']])
            p['routes'].append((label, direction, r))
    return sheet(rows)


def related(label, direction, r):
    book = f"{r['name']} · {r['volume']} · 第{r['printed']}页"
    note = '　需配合原题插图' if r['figures'] else ''
    return f"""<section><h3>{label} · {direction} · {r['subject']}　{escape(r['title'])}</h3>
<p>{escape(r['link']['reason'])}</p>
<p>{link(r['reference'], book)}　{link(r['standard_reference'], '课标')}{note}</p>
<code>{escape(' · '.join(r['questions']))}</code></section>"""


def article(p, questions):
    grade, main, code = p['grade'], p['topic_grade'], p['id']
    label = '无印刷页号' if p['printed'] is None else f"印刷第{p['printed']}页"
    standard = '　'.join(link(s['url'], f"课标第{s['printed']}页") for s in p['standard_sources'])
    source = link(p['reference'], f"{label} · {p['format']}{p['leaf']}")
    more = '　'.join(link(s['url'], f"另见第{s['printed']}页") for s in p['sources'][1:] if s.get('printed'))
    pair = ''.join(f'<div>{question(q)}<p>{escape(p.get(k, ""))}</p></div>'
                   for q, k in zip(questions, ('basic_reason', 'transfer_reason'), strict=True))
    routes = ''.join(related(*r) for r in p.get('routes', []))
    if routes:
        routes = f'<aside><h3>关联复习 · 在库题号</h3><div class="pair">{routes}</div></aside>'
    return f"""<article id="{code}" data-year="{grade}" data-main="{main}" data-subject="{p['subject']}">
<header><a href="#{code}">{code}</a><b>{p['subject']} · {p['role']}</b><h2>{escape(p['title'])}</h2>
<span>教材 {grade} 年级　主年级 {main}　建议复习 {max(main,grade)} 年级</span></header>
<div class="sources"><section><h3>{escape(p['name'])} · {escape(p['volume'])}</h3>
<p>{source}　{more} {link(p['reader'], '来源入口')}</p><small>{escape(p.get('version', p.get('cover','')))}</small></section>
<section><h3>原页依据与题设</h3><p>{escape(p['location'])}</p></section>
<section><h3>{escape(p['section'])}</h3><p>{escape(p['standard_note'])}</p>{standard}</section></div>
<details><summary>查看题目和答案　{escape(p['chapter'])}</summary><div class="pair">{pair}</div>{routes}</details></article>"""


def documents():
    pages, bank = selections()
    files = teacher_files(pages, bank)
    files['teacher/routes.csv'] = review_routes(pages)
    template = (HERE / 'teacher.html.in').read_text(encoding='utf-8')
    rows = [article(p, [bank[q] for q in p['questions']]) for p in pages]
    files['student/index.html'] = student(pages, bank).replace('R746', 'R748').encode()
    extra = [article(dict(p, role='教师拓展'), p['items']) for p in load('extension')]
    files['extension.html'] = template.replace('<!--ROWS-->', '\n'.join(extra)).replace(
        '科学、物理与生物', '教师拓展 · 科学').replace('<!--NAV-->', '<a href="index.html">返回教师表</a>').replace(
        '<!--INTRO-->', '两处原页仅提供背景。网格抽样和单向门由题目另设，均未计入原册配题或学生卷。').encode()
    files['index.html'] = template.replace('<!--ROWS-->', '\n'.join(rows)).replace('<!--NAV-->',
        '<a href="student/index.html">打开学生卷</a>　<a href="extension.html">教师拓展 · 另 2 组</a>').replace(
        '<!--INTRO-->', '另册选练保留原册待核记录。配套资料只标文件页。').encode()
    return files


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    files = documents()
    if parser.parse_args().write:
        (HERE / 'review.csv').write_bytes(files['review.csv'])
        with ZipFile(PACK, 'w') as archive:
            for name in sorted(files):
                info = ZipInfo(name)
                info.create_system = 3
                info.external_attr = 0o100644 << 16
                archive.writestr(info, files[name], compress_type=ZIP_DEFLATED)
    with ZipFile(PACK) as archive:
        if archive.namelist() != sorted(files) or any(archive.read(k) != v for k, v in files.items()):
            raise ValueError('Stale or incomplete R748 workbook')
    if (HERE / 'review.csv').read_bytes() != files['review.csv']:
        raise ValueError('Public review table is stale')
    print('R748 OK ·', len(csv_rows(files['review.csv'])) - 1, 'pairs')


if __name__ == '__main__':
    main()
