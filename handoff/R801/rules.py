"""Index both biology curriculum standards by printed page, including the ends of spans."""
import argparse
from collections import Counter, defaultdict
from hashlib import file_digest
from pathlib import Path
import re
from runpy import run_path

HERE = Path(__file__).resolve().parent
V = run_path(str(HERE / 'verify.py'))
sheet = run_path(str(HERE.parent / 'R777/build.py'))['sheet']
CONTENT, read = V['CONTENT'], V['read']
JUNIOR, SENIOR = 'moe-biology-2025', 'moe-senior-biology-2025'
# File names are relative to the optional local evidence directory.
FILES = {
    JUNIOR: ('junior.pdf', 72, '7085de949f5431e307d75ec267948ce8743c6a1a4e020fc05f62bc96bd3dc7ad'),
    SENIOR: ('senior.pdf', 94, 'f5924aedf3b776a8031f159c90893384a876891f261d8eb00a5b8b7840199cbf'),
}


def check_files(folder, pages):
    import pypdfium2 as pdf

    for code, (filename, length, checksum) in FILES.items():
        path = folder / 'rules' / filename
        with path.open('rb') as f:
            if file_digest(f, 'sha256').hexdigest() != checksum:
                raise ValueError('课标文件版本变化 ' + filename)
        with pdf.PdfDocument(path) as doc:
            if len(doc) != length:
                raise ValueError('课标整册页数变化')
            for printed in sorted(pages[code]):
                page = doc[printed + 2]
                try:
                    if code == SENIOR:
                        if not V['BASE']['stamped'](page, printed):
                            raise ValueError(f'高中课标页边数字不符 {printed}')
                    else:
                        # The junior standard is a scan. A matching file pins the manual reading.
                        if page.get_textpage().get_text_range().strip():
                            raise ValueError('义教版文本层有变化')
                finally:
                    page.close()
            print(filename, length, '个文件页，登记涉及', len(pages[code]), '个印刷页')


def documents(folder=None):
    rules = read(CONTENT / 'standards/biology.json')
    editions = {code: {r['reference'].split('#')[0] for r in data} for code, data in rules.items()}
    if set(editions) != set(FILES) or any(len(group) != 1 for group in editions.values()):
        raise ValueError('生物课标版本或来源变化')
    base = {k: next(iter(v)) for k, v in editions.items()}
    selections = defaultdict(list)
    mapped = {}
    for r in V['table'](HERE / 'standards.csv'):
        code = r['课标编号']
        if not code:
            if r['课标条款'] != '暂无逐题登记' or r['课标原件'] or r['课标印刷页']:
                raise ValueError('缺少题号时不能代填条款原页')
            continue
        key = code, r['课标条款']
        value = (r['课标印刷页'], r['课标原件'])
        if mapped.setdefault(key, value) != value:
            raise ValueError('同一条款原页不一致')
        selections[key].append(r['题组'])
    pages = defaultdict(set)
    sections = [['课标编号', '条款', '印刷页', 'PDF文件页', '页码依据', '本页原件', '本轮对应题组']]
    for code, data in rules.items():
        for item in data:
            pp = item['printed_pages']
            key = code, item['section']
            if (not pp or pp != list(range(pp[0], pp[-1]+1))
                    or item['reference'] != base[code] + f'#page={pp[0]+3}'):
                raise ValueError('课标原页、跨度或首叶不一致 ' + item['section'])
            value = '、'.join(map(str, pp)), item['reference']
            if mapped.pop(key, value) != value:
                raise ValueError('题组和课标页码不一致')
            for p in pp:
                pages[code].add(p)
                sections.append([*key, p, p+3, '扫描页目视' if code == JUNIOR else 'PDF页边',
                                 base[code] + f'#page={p+3}', '、'.join(selections.get(key, []))])
    if (mapped or len(sections) != 408 or len(selections) != 241
            or sum(map(len, selections.values())) != 1347 or [len(pages[k]) for k in FILES] != [22, 43]):
        raise ValueError('课标分页或题组对应范围变化')

    rows = [['知识点编号', '登记索引', '用书年级', '知识点主年级', '教材', '册次', '课标印刷页', 'PDF文件页',
             '原登记', '基础题号', '迁移题号']]
    by_label = Counter()
    for path in ('curriculum.json', 'subjects/biology.json'):
        for t in read(CONTENT / path)['topics']:
            if t['subject'] != '生物':
                continue
            for i, e in enumerate(t.get('editions', [])):
                grade = e.get('grade', t['grade'])
                ref = e.get('reference') or ''
                if grade < 10 or ref.split('#')[0] != base[SENIOR]:
                    continue
                p = int(re.search(r'第\s*(\d+)\s*页', e['location'])[1])
                if ref != base[SENIOR] + f'#page={p+3}':
                    raise ValueError('补充阅读登记页不符 ' + t['id'])
                pages[SENIOR].add(p)
                ids = e.get('diagnostic_questions') or ['', '']
                if len(ids) != 2:
                    raise ValueError('补充阅读配题变动')
                by_label[bool(ids[0])] += 1
                rows.append([t['id'], i, grade, t['grade'], e['name'], e['volume'], p, p+3, ref, *ids])
    if by_label != {True: 37, False: 13} or len(pages[SENIOR]) != 48 or len({r[6] for r in rows[1:]}) != 27:
        raise ValueError('课标补充阅读范围变化')
    if folder:
        check_files(folder, pages)
    return {'rule-pages.csv': sheet(sections), 'rule-readings.csv': sheet(rows)}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    parser.add_argument('--sources', type=Path, help='包含 rules 子目录的原件目录')
    args = parser.parse_args()
    for name, data in documents(args.sources).items():
        if args.write:
            (HERE / name).write_bytes(data)
        if (HERE / name).read_bytes() != data:
            raise ValueError('课标对照表有变化 ' + name)
    print('R801 · 391 条课标记录、407 条分页对应、50 处课标阅读登记')


if __name__ == '__main__':
    main()
