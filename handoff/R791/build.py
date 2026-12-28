"""Build or verify the R791 science reader from exact scan-to-book correspondences."""
import argparse
from collections import Counter, defaultdict
import csv
from pathlib import Path
import re
from runpy import run_path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo


HERE = Path(__file__).resolve().parent
PAGES = HERE.parents[1] / 'content/textbooks/science-pages.json'
PACK = HERE / 'Knowhow-R791-handoff.zip'
TABLES = ('review.csv', 'readings.csv', 'standards.csv')
GRADES = HERE.parent / 'R790'
PREV = run_path(str(HERE.parent / 'R789/build.py'))
BASE, READER = PREV['BASE'], PREV['READER']
read, sheet = BASE['read'], BASE['sheet']
TITLE = '科学原页选练 · 读图与核对记录'


def book_name(name, volume):
    # One Zhejiang grade-eight book has two catalogue descriptions.
    name = name.replace('浙江教育出版社《科学》', '浙教版科学').replace('华东师范大学出版社《科学》', '华东师大版科学')
    name = name.replace('武汉出版社《科学》', '武汉版科学').replace('2022年版课程标准修订教材', '2022课标')
    return volume.removeprefix('科学') + ' · ' + name


def select(topics, pages):
    grouped = defaultdict(list)
    for t in topics.values():
        for i, e in enumerate(t['editions']):
            ref = e.get('reference')
            ids = e.get('diagnostic_questions')
            if not ids or ref not in pages:
                continue
            loc = pages[ref]
            book, image = re.search(r'/assets/([a-f0-9-]+)\.t/.*/image/(\d+)\.jpg$', ref).groups()
            printed, pdf, url = loc['printed'], loc['pdf'], loc['url']
            if (len(ids) != 2 or t['subject'] != '科学' or printed != READER['printed'](e)
                    or not url.startswith('https://') or not url.endswith(f'#page={pdf}')):
                raise ValueError(f"书影与配题页不符 {t['id']} / {i}")
            item = dict(topic=t['id'], index=i, subject=t['subject'], title=t['title'], topic_grade=t['grade'],
                        name=e['name'], volume=e['volume'], grade=e['grade'], unit=e['unit'], chapter=e['chapter'],
                        location=e['location'], reference=ref, printed=printed, pdf=pdf, url=url, book=book,
                        image=int(image), questions=ids)
            grouped[t['id'], book, pdf, *ids].append(item)

    # Different chapter descriptions may lead to exactly the same pair on one leaf.
    # Keep every index for tracing, but display the most specific description once.
    primary = []
    volumes = {}
    for items in grouped.values():
        if len({(r['grade'], r['printed'], r['url']) for r in items}) != 1:
            raise ValueError(f"同页登记不一致 {items[0]['topic']}")
        items.sort(key=lambda r: (-len(r['chapter']), -len(r['location']), r['index']))
        first = items[0]
        label = book_name(first['name'], first['volume'])
        if volumes.setdefault(first['book'], label) != label:
            raise ValueError(f"同册名称不一致 {label}")
        primary.append(dict(first, label=label, entries=items))

    serial = Counter()
    primary.sort(key=lambda r: (r['grade'], r['label'], r['printed'], r['pdf'], r['topic'], r['index']))
    for row in primary:
        key = (row['book'], row['printed'])
        serial[key] += 1
        row['code'] = f"S{row['book'][:6].upper()}-{row['printed']:03d}-{serial[key]}"
    if (not primary or len({r['code'] for r in primary}) != len(primary)
            or len(set(volumes.values())) != len(volumes)):
        raise ValueError('题组编号或册别不唯一')
    return primary


def records():
    return select(BASE['curriculum']('science')[0], read(PAGES))


def collect():
    topics, bank, rules = BASE['curriculum']('science')
    rows = select(topics, read(PAGES))
    groups = []
    readings = [['题组', '是否主入口', '学科', '教材', '册次', '用书年级', '知识点主年级', '知识点编号',
                 '知识点', '登记索引', '单元', '章节', '印刷页', 'PDF 页', '国家平台图号', '原页说明',
                 '原书影', '整册对应页', '基础题', '迁移题']]
    for r in rows:
        ids = r['questions']
        pair = [bank[key] for key in ids]
        if ([q.get('transfer', False) for q in pair] != [False, True]
                or any(q['topic'] != r['topic'] for q in pair)):
            raise ValueError(f"题目次序或知识点不符 {r['code']}")
        for j, e in enumerate(r['entries']):
            readings.append([r['code'], '是' if not j else '否', e['subject'], e['name'], e['volume'],
                             e['grade'], e['topic_grade'], e['topic'], e['title'], e['index'], e['unit'],
                             e['chapter'], e['printed'], e['pdf'], e['image'], e['location'], e['reference'],
                             e['url'], *ids])
        page = PREV['locator'](r['printed'], r['pdf'], r['image'], None)
        sources = [dict(chapter=e['unit'], page=page, previous='', scope='direct', note=e['location'],
                        reference=e['url'], kind='教材对照', index=e['index'],
                        links=[dict(label='整册 PDF · 本页', url=e['url'])]) for e in r['entries']]
        if len(sources) > 1:
            sources[0]['reason'] = f'本页同题有 {len(sources)} 处登记，详见 readings.csv。'
        groups.append(dict(id=r['code'], subject='科学', volume=r['label'], grade=r['grade'],
                           topic_grade=r['topic_grade'], topic=r['topic'], title=r['title'], index=r['index'],
                           chapter=r['chapter'], page=page, reference=r['reference'],
                           readings=sources,
                           standards=PREV['align'](rules, r['topic'], ids),
                           questions=[BASE['exercise'](q) for q in pair]))
    return groups, readings


def render(groups, role):
    if role == 'student':
        # Keep lesson names, but withhold explanations in the full registry heading.
        groups = [dict(g, title=g['chapter'].split(' · ')[0],
                       chapter=g['readings'][0]['chapter'].split(' · ')[0], readings=[]) for g in groups]
    text = READER['render'](groups, role).decode()
    return (text.replace('初中物理与小学科学原页 · 高中物理课标', TITLE)
            .replace('R784', 'R791')
            .replace('印刷页、PDF 页、平台图号、课名或组号', '课名、题干、组号、印刷页、PDF 页或图号')
            .replace('“印刷第35页”“PDF38”或“第69图”', '“印刷第20页”“PDF25”或“平台25”')).encode()


def reader_js():
    # Retain the existing number/choice grader, local states and print behaviour.
    js = PREV['reader_js']().decode()
    start = js.index("    if (['地理','科学','生物']")
    end = js.index('    const page = /', start)
    js = js[:start] + "    if (query === '科学') return true;\n" + js[end:]
    return (js.replace('row.title, row.chapter, ...row.questions',
                       'row.title, row.chapter, ...row.readings.map(r=>r.chapter), ...row.questions')
            .replace("prefix === '图' &&", "['图','书影'].includes(prefix) &&")
            .replace("item.kind === '沿用书影' ? '打开原书影' : '打开原件'", "'打开平台书影'")
            .replace("row.id + '　' + row.title", "row.id + '　' + row.title + ' · 第' + row.page.match(/\\d+/)[0] + '页'")
            .replace("if (!row.standards.length)", "if (row.standards.length > 3) "
                     "section.append(node('p','完整条款见 standards.csv 对应题组。','paper'));\n"
                     "    if (!row.standards.length)")).encode()


def grade_pages(groups):
    """Trace R790's grade-matched selection without expanding the current exercises."""
    def table(path):
        with path.open(encoding='utf-8-sig', newline='') as stream:
            return list(csv.DictReader(stream))

    books = {b['整册原件']: b for b in table(HERE / 'books.csv')}
    pages = read(PAGES)
    codes = {(g['topic'], *(q['id'] for q in g['questions'])): g['id'] for g in groups}
    out = [['题组', '教材', '年级', '册次', '章节', '印刷页', '平台图号', '平台书影', '整册对应页',
            'PDF页', '整册SHA-256', '课标条款', '配题课标印刷页', '课标原件', '基础题', '迁移题',
            '练习包', 'R791题组', '整册依据']]
    for g, src in zip(table(GRADES / 'grades.csv'), table(GRADES / 'grade-sources.csv'), strict=True):
        ref = g['reference']
        if (g['id'], ref, g['printed']) != (src['题组'], src['教材原件'], src['印刷页']):
            raise ValueError(f"上轮原件与选练不符 {g['id']}")
        code = codes.get((g['topic'], g['basic'], g['transfer']), '')
        if g['format'] == 'image':
            page = pages[ref]
            url, leaf = page['url'], str(page['pdf'])
            book = books[url.split('#')[0]]
            sha = book['整册SHA-256']
            if str(page['printed']) != g['printed'] or book['年级'] != g['grade'] or not code:
                raise ValueError(f"平台书影与选练不符 {g['id']}")
            if src['同页备用PDF'] and (src['同页备用PDF'], src['备用PDF页'], src['备用PDF SHA-256']) != (url, leaf, sha):
                raise ValueError(f"备用整册与本次核查不符 {g['id']}")
            basis = 'R791 复核上轮备用整册' if src['同页备用PDF'] else 'R791 书影与整册对照'
        else:
            url, leaf, sha = ref, src['PDF页'], src['教材原件SHA-256']
            basis = '沿用 R790 教材原件'
        out.append([g['id'], g['name'], g['grade'], g['volume'], g['chapter'], g['printed'],
                    src['平台图号'], ref if src['平台图号'] else '', url, leaf, sha, g['section'],
                    g['standard_page'], g['standard_reference'], g['basic'], g['transfer'],
                    'Knowhow-R791-handoff.zip' if code else 'Knowhow-R790-science.zip', code, basis])
    return sheet(out)


def documents():
    groups, rows = collect()
    files = PREV['tables'](groups, rows)
    files['index.html'] = render(groups, 'student')
    files['teacher.html'] = render(groups, 'teacher')
    files['reader.js'] = reader_js()
    files['reader.css'] = (BASE['HERE'] / 'reader.css').read_bytes() + b"""
.paper {display:none}
@media print {
  .option {padding-block:.35mm}
  aside p.note {font-size:9pt}
  figure svg {max-height:31mm}
  #standards {font-size:9pt}
  #standards .entry:nth-of-type(n+4) {display:none}
}
"""
    for name in ('folios.csv', 'books.csv', 'passages.csv', 'passages.json'):
        files['teacher/' + name] = (HERE / name).read_bytes()
    files['teacher/grade-pages.csv'] = grade_pages(groups)
    return files


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true', help='写出交接表与离线包')
    args = parser.parse_args()
    files = documents()
    tables = (*TABLES, 'teacher/grade-pages.csv')
    if args.write:
        for name in tables:
            (HERE / Path(name).name).write_bytes(files[name])
        with ZipFile(PACK, 'w') as archive:
            for name, data in sorted(files.items()):
                entry = ZipInfo(name)
                entry.create_system = 3
                entry.external_attr = 0o100644 << 16
                archive.writestr(entry, data, compress_type=ZIP_DEFLATED)
    with ZipFile(PACK) as archive:
        if archive.namelist() != sorted(files) or any(archive.read(k) != v for k, v in files.items()):
            raise ValueError('练习包与当前科学登记不符')
    if any((HERE / Path(name).name).read_bytes() != files[name] for name in tables):
        raise ValueError('交接表与练习包不一致')
    print(f'R791 · 已核对 {len(records())} 组科学双题及教材原页')


if __name__ == '__main__':
    main()
