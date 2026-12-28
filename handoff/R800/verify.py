"""Rebuild the senior chemistry index and optionally replay its original-file checks."""
import argparse
from collections import Counter, defaultdict
import json
from pathlib import Path
import re
from runpy import run_path

HERE = Path(__file__).resolve().parent
CONTENT = HERE.parents[1] / 'content'
INDEX = CONTENT / 'textbooks/chemistry-senior-pages.json'
BASE = run_path(str(HERE.parent / 'R799/verify.py'))
IMAGE, PDF, VALID, table, read, digest = (BASE[k] for k in ('IMAGE', 'PDF', 'VALID', 'table', 'read', 'digest'))
PACKAGE = re.compile(r'https://r[123]-ndr\.ykt\.cbern\.com\.cn/edu_product/esp/assets_document/'
                     r'([0-9a-f-]{36})\.pkg/pdf\.pdf#page=(\d+)')
MIRROR = re.compile(re.escape(PDF) + r'([0-9a-f-]{36})#page=(\d+)')
PRIOR = ('https://moodle.scnu.edu.cn/', 'https://www.hxzxs.cn/')
TOC = {'07f7d6': (4, 5), '3502fe': (4, 5), '39329b': (6,), '5cd190': (5, 6),
       '604993': (6, 7), 'b82cef': (4,), 'c561d8': (4, 5), 'd7df92': (6,), 'ec8efb': (5, 6),
       'ea2d16': (6, 10)}
ROTATED = {('604993', 171): 164, ('ec8efb', 141): 135}


def catalog():
    topics, questions = {}, []
    for source in ('subjects/chemistry.json', 'curriculum.json'):
        data = read(CONTENT / source)
        for t in data['topics']:
            if t['subject'] == '化学':
                if t['id'] in topics:
                    raise ValueError('化学知识点重复')
                topics[t['id']] = t
        questions.extend(data['questions'])
    return topics, {q['id']: q for q in questions if q['topic'] in topics and not q.get('preview')}


def senior(topics):
    for t in topics.values():
        for i, e in enumerate(t.get('editions', [])):
            grade = e.get('grade', t['grade'])
            if grade not in (10, 11, 12):
                continue
            ref = e['reference']
            if (IMAGE.fullmatch(ref) or PACKAGE.fullmatch(ref) or MIRROR.fullmatch(ref)
                    or e['name'] == '人教版（2017课标）' and ref.startswith(PRIOR)):
                yield t, i, e, grade
            elif '.ykt.cbern.com.cn/' in ref or '.bdfz.net/' in ref:
                raise ValueError('无法识别平台登记 ' + ref)


def registry():
    names, years, refs = {}, defaultdict(set), defaultdict(list)
    volumes, older = {}, []
    topics, _ = catalog()
    for t, i, e, grade in senior(topics):
        ref, name = e['reference'], (e['name'], e['volume'])
        if m := IMAGE.fullmatch(ref):
            uid, n = m[2], int(m[4])
        elif m := PACKAGE.fullmatch(ref) or MIRROR.fullmatch(ref):
            uid, n = m[1], int(m[2])
        else:
            older.append((e, grade))
            continue
        if names.setdefault(uid, name) != name or volumes.setdefault(name, uid) != uid:
            raise ValueError('书名、版本或平台编号冲突 ' + ref)
        years[uid].add(grade)
        p = 0 if '卷末独立图版' in e['location'] else int(re.search(r'第\s*(\d+)(?:–\d+)?\s*页', e['location'])[1])
        refs[ref].append((uid, n, p, bool(e.get('diagnostic_questions'))))
    for e, grade in older:
        ref = e['reference']
        uid = volumes[e['name'], e['volume']]
        n = int(re.search(r'#page=(\d+)$', ref)[1])
        p = int(re.search(r'第(\d+)页起', e['location'])[1])
        if e.get('diagnostic_questions') or grade not in years[uid]:
            raise ValueError('旧版节起页的年级或只读属性变化')
        refs[ref].append((uid, n, p, False))
    if (len(names), len(refs), sum(map(len, refs.values())), len(older)) != (19, 1615, 1886, 50):
        raise ValueError('化学登记范围有变动')
    return {uid: (*name, '、'.join(map(str, sorted(years[uid])))) for uid, name in names.items()}, refs


def index(books, folios):
    names, refs = registry()
    by_id = {b['教材编号']: b for b in books}
    if by_id.keys() != names.keys() or len(by_id) != len(books):
        raise ValueError('化学书目缺失或重复')
    for uid, b in by_id.items():
        addr = b['整册地址']
        if (names[uid] != (b['教材'], b['册次'], b['年级']) or not VALID(b['记录SHA-256'])
                or not re.fullmatch(r'https://s-file-[123]\.ykt\.cbern\.com\.cn/zxx/ndrv2/resources/'
                                    r'tch_material/details/' + re.escape(uid) + r'\.json', b['平台记录'])
                or int(b['平台PDF字节']) < 1 or not re.fullmatch(r'[0-9a-f]{32}(?:-\d+)?', b['平台文件标识'])
                or bool(addr) != bool(b['整册SHA-256'])
                or bool(addr) != (int(b['核对页数']) > 1 or uid.startswith('ea2d16'))
                or addr and (addr != PDF + uid or not VALID(b['整册SHA-256']))):
            raise ValueError('化学教材版本标识不符 ' + uid)

    plates = {r['原登记']: r for r in table(HERE.parent / 'R799/plates.csv')}
    pages, leaves, offsets = {}, defaultdict(dict), {}
    for r in folios:
        ref, uid = r['原登记'], r['教材编号']
        if ref in pages or ref not in refs or uid not in names:
            raise ValueError('重复或未登记 ' + ref)
        b, entries = by_id[uid], refs[ref]
        p, n = int(r['书中页'] or 0), int(r['文件页或图号'])
        if (not 0 <= p < n <= int(b['文件页数']) or any(a[:3] != (uid, n, p) for a in entries)
                or int(r['引用数']) != len(entries) or int(r['有题入口数']) != sum(a[3] for a in entries)
                or p and offsets.setdefault(uid, n-p) != n-p):
            raise ValueError('原登记位置或配题数不符 ' + ref)
        direct = bool(IMAGE.fullmatch(ref))
        file, scan = r['整册对应页'], r['补充书影']
        expected = b['整册地址'] + f'#page={n}' if b['整册地址'] else ''
        first, second = r['原图SHA-256'], r['补图SHA-256']
        if (file != expected or ref.startswith(PDF) and ref != file or bool(scan) == direct
                or bool(first) != direct or bool(second) != bool(scan) or not VALID(first or second)):
            raise ValueError('对应整册或书影不符 ' + ref)
        BASE['scan_path'](uid, n, scan or ref)
        score, mode, note = r['整页相关系数'], r['页码核查'], r['复核说明']
        hidden = '未印页码' in note or '图面上不可辨' in note
        if (bool(score) != bool(file) or score and (not 0 <= float(score) <= 1 or float(score) < .75 and not note)
                or mode not in ('PDF页边', '书影目视', '目录与邻页', '卷末独立图版')
                or (mode == 'PDF页边') != (bool(file) and not hidden)
                or (mode == '书影目视') != (not file)
                or mode == '目录与邻页' and not (hidden and '目录' in note)
                or (mode == '卷末独立图版') != (not p) or (not p) != (ref in plates)):
            raise ValueError('页码依据不符 ' + ref)
        if ref in plates:
            plate = plates[ref]
            if (not note.startswith('卷末独立图版') or r['书中页'] or not hidden
                    or n != int(b['文件页数']) - 1 or plate['整册SHA-256'] != b['整册SHA-256']
                    or plate['书影SHA-256'] != second or plate['元数据SHA-256'] != b['记录SHA-256']):
                raise ValueError('卷末图版与原核对记录不符 ' + ref)
        if (uid[:6], n) in ROTATED and (mode != '目录与邻页' or p != ROTATED[uid[:6], n]):
            raise ValueError('横排元素周期表的页序来自目录')
        facts = p, mode, first or second
        if leaves[uid].setdefault(n, facts) != facts:
            raise ValueError('同页的印刷页码、书影或判断不一致 ' + ref)
        if PACKAGE.fullmatch(ref) and '403' not in note or ref.startswith(PRIOR) and '节起页' not in note:
            raise ValueError('缺少不同来源的说明 ' + ref)
        item = dict(printed=p, pdf=n if file else None, url=file or None)
        if scan:
            item['scan'] = scan
        if note:
            item['note'] = note
        pages[ref] = item
    if pages.keys() != refs.keys() or pages.keys() & read(CONTENT / 'textbooks/chemistry-pages.json').keys():
        raise ValueError('缺页或与初中重复')
    total = Counter()
    for uid, numbered in leaves.items():
        b = by_id[uid]
        if len(numbered) != int(b['核对页数']):
            raise ValueError('单册核页数不符')
        for n, (p, mode, _) in numbered.items():
            if mode == '目录与邻页':
                d = -1 if (uid[:6], n) in ROTATED else 1
                if (uid[:6] not in TOC or n+d not in numbered
                        or numbered[n+d][:2] != (p+d, 'PDF页边')):
                    raise ValueError('目录页序缺少邻页支持 ' + uid)
            total[mode] += 1
    if total != {'PDF页边': 1252, '书影目视': 8, '目录与邻页': 35, '卷末独立图版': 5}:
        raise ValueError(f'化学实印与目录页序数量异常 {total}')
    return pages


def support(books, folios):
    evidence = read(HERE / 'support.json')
    ids = {b['教材编号'][:6]: b['教材编号'] for b in books}
    addresses = {(ids[z], n) for z, nums in TOC.items() for n in nums}
    seen = set()
    for item in evidence:
        uid, n = item['book'], item['leaf']
        BASE['scan_path'](uid, n, item['url'])
        if ((uid, n) not in addresses or (uid, n) in seen or not VALID(item['sha256'])
                or not 0 <= item['similarity'] <= 1):
            raise ValueError('目录证据不符')
        seen.add((uid, n))
    used = {(r['教材编号'], int(r['文件页或图号'])) for r in folios}
    if seen != addresses or used & seen:
        raise ValueError('缺少目录或重复计数')
    return evidence


def previous(books, folios, folder=None):
    """Match the three other printings by registration, not just by a shared title."""
    rows = table(HERE / 'printings.csv')
    old = {r['原登记']: r for r in folios if r['原登记'].startswith(PRIOR)}
    originals = {b['教材编号']: b for b in books}
    files = defaultdict(list)
    if len(rows) != 27 or {r['原登记'] for r in rows} != old.keys():
        raise ValueError('人教版节起页不全')
    for r in rows:
        item = old[r['原登记']]
        uid, n = item['教材编号'], int(item['文件页或图号'])
        if (any(r[k] != item[k] for k in ('教材编号', '书中页', '引用数', '整册对应页', '补充书影'))
                or int(r['文件页']) != n or r['文件页数'] != originals[uid]['文件页数']
                or not VALID(r['原文件SHA-256']) or r['原文件SHA-256'] == originals[uid]['整册SHA-256']
                or not 0 <= float(r['整页相关系数']) <= 1):
            raise ValueError('节起页与原件不符')
        files[uid].append(r)
    if sorted(map(len, files.values())) != [8, 8, 11]:
        raise ValueError('人教版册次核对数量不符')
    for uid, group in files.items():
        if len({(r['原登记'].split('#')[0], r['原文件SHA-256']) for r in group}) != 1:
            raise ValueError('同册来源不一致')
        if folder:
            import pypdfium2 as pdf
            path = folder / 'sources' / (uid + '.prior.pdf')
            if digest(path) != group[0]['原文件SHA-256']:
                raise ValueError('节起页原文件发生变化 ' + uid)
            with pdf.PdfDocument(path) as before, pdf.PdfDocument(folder / 'sources' / (uid + '.pdf')) as now:
                if len(before) != len(now) or len(before) != int(group[0]['文件页数']):
                    raise ValueError('节起页文件页数不同')
                for row in group:
                    pos = int(row['文件页']) - 1
                    a, b = before[pos], now[pos]
                    try:
                        if not BASE['stamped'](a, int(row['书中页'])):
                            raise ValueError('无法复读原文件页码 ' + row['原登记'])
                        render = a.render(scale=720 / a.get_height())
                        value = BASE['PREV']['SCIENCE']['compare'](render.to_pil().convert('RGB'), b)
                        if abs(float(row['整页相关系数']) - value) > .003:
                            raise ValueError('节起页比对结果变化')
                    finally:
                        a.close()
                        b.close()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    parser.add_argument('--sources', type=Path, help='原件根目录，含 metadata 和 sources')
    args = parser.parse_args()
    books, folios = table(HERE / 'books.csv'), table(HERE / 'folios.csv')
    pages = index(books, folios)
    extra = support(books, folios)
    previous(books, folios, args.sources)
    if args.sources:
        BASE['check_files'](args.sources, books, folios, extra)
    raw = (json.dumps(pages, ensure_ascii=False, sort_keys=True, indent=2) + '\n').encode()
    if args.write:
        INDEX.write_bytes(raw)
    if INDEX.read_bytes() != raw:
        raise ValueError('高中化学原页索引变化')
    print('R800 化学 · 19 册、1300 个书页、1615 个登记地址、1886 处登记')


if __name__ == '__main__':
    main()
