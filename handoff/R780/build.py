"""Assemble the R780 geography workbook from the curriculum and verified scans."""
import argparse
from html import escape
import json
from pathlib import Path
from runpy import run_path
from string import Template
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

HERE = Path(__file__).resolve().parent
PREVIOUS = HERE.parent / 'R779'
PREV = run_path(str(PREVIOUS / 'build.py'))
GEO = PREV['GEO']
read, link, sheet = (GEO[k] for k in ('read', 'link', 'sheet'))
PACK = HERE / 'Knowhow-R780-handoff.zip'
TABLES = PREV['TABLES'] + ('remaining.json',)


def scans(pages):
    def index(rows):
        return {(r['book'], r['image']): r for r in rows}

    current = index(PREV['scans']())
    extra = index(read(PREVIOUS / 'extra.json'))
    for row in pages:
        key = row['book'], row['image']
        if key in extra:
            current[key] = dict(extra.pop(key), reader=row['reader'], reader_sha256=row['reader_sha256'],
                                placements=[], verified_in='R780')
        scan = current[key]
        if (not scan['printed'] or scan['image_sha256'] != row['sha256']
                or any(scan[k] != row[k] for k in ('reference', 'reader', 'reader_sha256', 'printed', 'footer', 'position'))):
            raise ValueError(f"Evidence changed for {row['id']}")
        scan['placements'].append(dict(topic=row['topic'], index=row['index']))
    if len(extra) != 53 or any(r['printed'] for r in extra.values()):
        raise ValueError('Each printed folio must have its own landing page')
    return [current[k] for k in sorted(current)], list(extra.values())


def remaining(proofs):
    gaps = read(PREVIOUS / 'remaining.json')
    by_id = {r['id']: r for r in gaps}
    for p in proofs:
        gap = by_id[p['id']]
        kind = 'data' if p['id'] == 'V206' else 'web'
        if gap['kind'] != kind or any(gap[k] != p[k] for k in ('topic', 'reference')):
            raise ValueError(f"Wrong edition for {p['id']}")
        gap['reason'] = p['reason']
        candidates = p.get('snapshots', p.get('sources'))
        src, = (r for r in candidates if r['url'] == p['primary'])
        # Preserve older locators. The newly compared page isn't a print source.
        if not any(s['url'] == src['url'] and s['sha256'] == src['sha256'] for s in gap['sources']):
            gap['sources'].append(dict(url=src['url'], sha256=src['sha256'], locator=src.get('locator', p['locator']),
                                       printed=None, pdf=None))
    fields = ('id', 'subject', 'edition', 'volume', 'topic', 'status', 'reason', 'reference')
    return {'remaining.json': (json.dumps(gaps, indent=2, ensure_ascii=False) + '\n').encode(),
            'remaining.csv': sheet([['登记号', '学科', '版本', '册次', '知识点编号', '原登记状态', '待核理由', '原登记链接'],
                                    *[[r[k] for k in fields] for r in gaps]])}


def evidence(proofs):
    cards = []
    for p in proofs:
        name = {'V075': '出版社目录', 'V206': '天文台逐日潮位'}.get(p['id'], '固定存档')
        refs = [link(p['reference'], '原登记页'), link(p['primary'], name)]
        detail = ''
        if p['id'] == 'V056':
            refs.append('<a href="river.html">对照六站年报</a>')
        if p['id'] == 'V206':
            detail = f'<p>{escape(p["comparison"])}</p><p>{escape(p["boundary"])}</p>'
            refs.append(link(p['sources'][2]['url'], '2023 年逐日数据'))
        cards.append(f'<article id="{p["id"]}"><h2>{p["id"]}　{escape(p["title"])}</h2>'
                     f'<p class="locator">{escape(p["locator"])}</p><p>{escape(p["tip"])}</p>'
                     f'<p>{escape(p["reason"])}</p>{detail}<footer>{"　".join(refs)}</footer></article>')
    template = Template((HERE / 'evidence.html.in').read_text(encoding='utf-8'))
    return template.substitute(cards='\n'.join(cards)).encode()


def river(page, report, clauses):
    comparison = report['comparison']
    data = read(GEO['CONTENT'] / 'subjects/geography.json')
    topic, = (t for t in data['topics'] if t['id'] == page['topic'])
    entry = topic['editions'][page['index']]
    if (entry['diagnostic_questions'] != page['questions'] or entry['reference'] != comparison['url']
            or comparison['sha256'] != page['sha256'] or comparison['printed'] != page['printed']
            or topic['id'] != report['topic'] or comparison['counts_as_original_page']):
        raise ValueError('Keep the 2005 report distinct from the survey website')
    refs = [link(report['reference'], '专题页'), link(report['primary'], '站表存档'), link(comparison['index'], '年报目录'),
            link(comparison['url'], '调查说明 · 第5页')]
    refs += [link(s['url'], f"图{s['figure']} · 第{s['printed']}页") for s in comparison['stations']]
    bank = {q['id']: q for q in data['questions']}
    group = dict(code='V056', qs=[bank[k] for k in page['questions']], topic=page)
    template = Template((HERE / 'river.html.in').read_text(encoding='utf-8'))
    files = {}
    for teacher, name in [(True, 'river.html'), (False, 'student/river.html')]:
        questions = ''.join(GEO['exercise']('V056', q, teacher, clauses) for q in group['qs'])
        files[name] = template.substitute(questions=questions, references='　'.join(refs) if teacher else '').encode()
    return files, group


def documents():
    *pages, water = read(HERE / 'pages.json')
    current, extra = scans(pages)
    rows, groups, clauses = GEO['records'](current, expected=(205, 336, 204, 405))
    new = {p['id']: p['questions'] for p in pages}
    printed = [g for g in groups if g['scan']['printed']]
    if (len(printed), len({g['scan']['reference'] for g in printed}), len(new)) != (64, 62, 8) or new != {
            g['code']: [q['id'] for q in g['qs']] for g in printed if g['code'] in new}:
        raise ValueError('Invalid printed-page or new practice selection')
    for row in rows:
        if row[5].startswith('选修'):
            row[5] = '课标单元（2025 年修订） · ' + row[5]
    report = read(HERE / 'nj.json')
    proofs = sorted([*read(HERE / 'web.json'), report, read(HERE / 'cpi.json'), read(HERE / 'tide.json')],
                    key=lambda p: p['id'])
    files, group = river(water, report, clauses)
    files.update(remaining(proofs))
    files.update(GEO['tables'](rows, groups + [group], clauses))
    files['images.csv'], links = PREV['image_table'](current, rows, extra_rows=extra)
    guide = ('七册历史教材共有 205 张入口书影、53 张补充书影。搜“页脚左下”或“页脚右下”可找印刷页。'
             '书影编号取自文件名，课标单元号按 2025 年修订版另列。选“另见书影”可核对多图说明。'
             '<a href="images.csv">全部书影</a>　<a href="evidence.html">核对版本</a>　<a href="river.html">六站水质</a>')
    files['sources.html'] = GEO['sources'](rows, release='R780', guide=guide, other_links=links)
    files['evidence.html'] = evidence(proofs)
    for path, teacher in [('', True), ('student/', False)]:
        files[path + 'index.html'] = GEO['workbook'](groups, clauses, teacher, release='R780',
                                                    new_codes=new, template=HERE / 'workbook.html.in')
        files[path + 'spectrum.html'] = (HERE / 'spectrum.html').read_bytes()
    for name in ('pages.json', 'nj.json', 'web.json', 'cpi.json', 'tide.json'):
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
    print('R780 OK · 64 pairs on 62 printed pages, 204 geography pairs and a separate USGS pair')


if __name__ == '__main__':
    main()
