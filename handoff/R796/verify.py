"""Reconcile geography page registrations, platform manifests, scans and PDF leaves."""
import argparse
from collections import defaultdict
import json
from pathlib import Path
import re
from runpy import run_path

HERE = Path(__file__).resolve().parent
CONTENT = HERE.parents[1] / 'content'
INDEX = CONTENT / 'textbooks/geography-pages.json'
PREV = run_path(str(HERE.parent / 'R794/verify.py'))
IMAGE, PDF, VALID, table, scan_path, digest = (PREV[k] for k in (
    'IMAGE', 'PDF', 'VALID', 'table', 'scan_path', 'digest'))
ATLAS = 'a4bea2ce-bfd5-42d0-92a3-e066850809ab'
FOLDOUTS = '4d045a6b'


def read(file):
    return json.loads(file.read_bytes())


def catalog():
    topics, questions = {}, {}
    for filename in ('subjects/geography.json', 'curriculum.json'):
        data = read(CONTENT / filename)
        selected = {t['id']: t for t in data['topics'] if t['subject'] == '地理'}
        if selected.keys() & topics.keys():
            raise ValueError('共用题库与分科知识点重复')
        topics.update(selected)
        for q in data['questions']:
            if q.get('preview') or q['topic'] not in selected:
                continue
            if q['id'] in questions:
                raise ValueError('题号重复 ' + q['id'])
            questions[q['id']] = q
    return topics, questions


def junior(topics):
    for t in topics.values():
        for i, e in enumerate(t.get('editions', [])):
            grade = e.get('grade', t['grade'])
            if grade <= 9:
                yield t, i, e, grade


def position(location):
    # Chapter dividers and end maps have an ordinal, not a printed number.
    # Where neighboring pages are listed first, take the explicitly inferred position.
    match = (re.search(r'(?:册内序号|章首页序)\s*(\d+)', location)
             or re.search(r'按第\s*(\d+)\s*页核序', location)
             or re.search(r'第\s*(\d+)\s*(?:[-—–至、][0-9 ]+)?页', location))
    if not match:
        raise ValueError('无书中位置 ' + location)
    return int(match[1])


def registry():
    topics, _ = catalog()
    names, refs = {}, defaultdict(list)
    for topic, index, e, grade in junior(topics):
        ref = e['reference']
        if m := IMAGE.fullmatch(ref):
            uid, n = m[2], int(m[4])
        elif m := re.fullmatch(re.escape(PDF) + r'([a-f0-9-]{36})#page=(\d+)', ref):
            uid, n = m[1], int(m[2])
        else:
            raise ValueError('没有固定地理原页 ' + ref)
        key = e['name'], e['volume'], grade
        if grade not in (6, 7, 8) or names.setdefault(uid, key) != key:
            raise ValueError(f"地理册次或年级不符 {topic['id']} / {index}")
        refs[ref].append((uid, n, position(e['location']), bool(e.get('diagnostic_questions'))))
    return names, refs


def index(books, folios):
    names, refs = registry()
    catalog = {b['教材编号']: b for b in books}
    if len(books) != len(catalog) or catalog.keys() != names.keys():
        raise ValueError('重复或漏列书目')
    for uid, b in catalog.items():
        url = b['整册地址']
        if (names[uid] != (b['教材'], b['册次'], int(b['年级'])) or '地理' not in b['平台题名']
                or not VALID(b['记录SHA-256']) or not int(b['平台PDF字节']) > 0
                or not re.fullmatch(r'[a-f0-9]{32}(-[1-9]\d*)?', b['平台文件标识'])
                or not re.fullmatch(r'https://s-file-[123]\.ykt\.cbern\.com\.cn/zxx/ndrv2/resources/tch_material/details/'
                                    + re.escape(uid) + r'\.json', b['平台记录'])
                or bool(url) != bool(b['整册SHA-256'])
                or url and (url != PDF + uid or not VALID(b['整册SHA-256']))):
            raise ValueError('教材版本或摘要不符 ' + uid)

    result, leaves, practice = {}, defaultdict(dict), set()
    for r in folios:
        ref, uid = r['原登记'], r['教材编号']
        if ref not in refs or ref in result or uid not in catalog:
            raise ValueError('原登记重复或地址错误 ' + ref)
        b = catalog[uid]
        n, p = int(r['文件页或图号']), int(r['书中页'])
        if (not 1 <= p <= n <= int(b['文件页数'])
                or any(t[:3] != (uid, n, p) for t in refs[ref])
                or int(r['引用数']) != len(refs[ref])
                or int(r['有题入口数']) != sum(t[3] for t in refs[ref])):
            raise ValueError('页码、登记或题量不符 ' + ref)
        if any(t[3] for t in refs[ref]):
            practice.add((uid, n))
        pdf, scan = r['整册对应页'], r['补充书影']
        direct, shared = bool(IMAGE.fullmatch(ref)), uid == ATLAS and n == 10
        expected = b['整册地址'] + f'#page={n}' if b['整册地址'] else ''
        first, second = r['原图SHA-256'], r['补图SHA-256']
        if shared and (not IMAGE.fullmatch(scan) or not IMAGE.fullmatch(ref)
                       or IMAGE.fullmatch(ref)[3] != '1772098668776'
                       or IMAGE.fullmatch(scan)[3] != '1772437391618'):
            raise ValueError('图册预览图和新版图的时间标记不符')
        if (pdf != expected or not direct and pdf != ref or bool(scan) != (not direct or shared)
                or bool(first) != direct or bool(second) != bool(scan)
                or any(value and not VALID(value) for value in (first, second))
                or shared and (not pdf or ref == scan or first != second)):
            raise ValueError('整册、平台双版本或摘要错误 ' + ref)
        for addr in (ref if direct else '', scan):
            if addr:
                scan_path(uid, n, addr)
        score, mode, note = r['整页相关系数'], r['页码核查'], r['复核说明']
        indirect = '未印页码' in note or '图面上不可辨' in note
        appendix = uid.startswith(FOLDOUTS) and n in (126, 127)
        if uid.startswith('661e0653') and n == 41 and (
                p != 33 or mode != '相邻页' or '图面上不可辨' not in note):
            raise ValueError('第 41 图页脚被遮挡，应按相邻两页确认第 33 页')
        if (bool(score) != bool(pdf) or score and (not 0 < float(score) <= 1 or float(score) < .8 and not note)
                or mode not in ('PDF页边', '书影目视', '目录与邻页', '相邻页', '附图序号')
                or mode == 'PDF页边' and not pdf
                or indirect != (mode in PREV['ADJACENT'] or appendix)
                or (mode == '附图序号') != appendix
                or appendix and (p != n - 5 or not note.startswith(f'附图 {n - 125} 未印页码'))
                or mode in PREV['ADJACENT'] and ('目录' in note) != (mode == '目录与邻页')):
            raise ValueError('页码依据或书影比对不符 ' + ref)
        stamp = IMAGE.fullmatch(scan or ref)[3]
        proof = p, first or second, stamp, score, mode, note
        if leaves[uid].setdefault(n, proof) != proof:
            raise ValueError('同页多址核对结果不同 ' + ref)
        page = dict(printed=p, pdf=n if pdf else None, url=pdf or None)
        if scan:
            page['scan'] = scan
        if note:
            page['note'] = note
        result[ref] = page

    if refs.keys() != result.keys():
        raise ValueError('缺少已登记的地理原页')
    for uid, b in catalog.items():
        pages = leaves[uid]
        if (int(b['核对页数']) != len(pages) or max(pages) - min(pages) + 1 != len(pages)
                or len({n - proof[0] for n, proof in pages.items()}) != 1
                or any((uid, n) not in practice for n in pages)):
            raise ValueError('书中页序断开或配题不全 ' + uid)
    return result


def check_contents(folios, folder=None):
    # Twelve unnumbered section openings in three image-only volumes.
    expected = defaultdict(set)
    for row in folios:
        if row['页码核查'] == '目录与邻页' and not row['整册对应页']:
            expected[row['教材编号']].add(int(row['书中页']))
    for r in read(HERE / 'contents.json'):
        uid, n = r['uid'], r['leaf']
        scan_path(uid, n, r['url'])
        if (uid not in expected or sorted(expected.pop(uid)) != r['printed']
                or r['file'] != f'field/{uid[:8]}-{n}.jpg' or not VALID(r['sha256'])):
            raise ValueError('目录与无页码的节首页不符 ' + uid)
        if folder:
            data = read(folder / 'metadata' / (uid + '.json'))
            image, = [t for t in data['ti_items'] if t['ti_file_flag'] == 'image']
            current = image['ti_storage'].split('/edu_product/')[-1]
            if (not r['url'].endswith('/edu_product/' + current + f'/{n}.jpg')
                    or digest(folder / r['file']) != r['sha256']):
                raise ValueError('原目录版本或摘要不符 ' + uid)
    if expected:
        raise ValueError('缺失教材目录')


def check_sources(folder, books, folios):
    # One platform record still lists an earlier preview object for the same atlas image.
    # Prove the original and current files are identical before replaying the PDF comparison.
    checks = []
    for row in folios:
        if row['教材编号'] == ATLAS:
            old, current = row['原登记'], row['补充书影']
            preview = read(folder / 'metadata' / (ATLAS + '.json'))['custom_properties']['preview']
            scan = folder / 'sources' / scan_path(ATLAS, 10, old)
            if (IMAGE.fullmatch(old).groups()[1:] != IMAGE.fullmatch(preview['Slide10']).groups()[1:]
                    or digest(scan) != row['原图SHA-256']
                    or scan.read_bytes() != (folder / 'sources' / scan_path(ATLAS, 10, current)).read_bytes()):
                raise ValueError('图册新旧地址的实物不同')
            row = {**row, '原登记': current, '补充书影': '', '补图SHA-256': ''}
        checks.append(row)
    PREV['check_files'](folder, books, checks)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    parser.add_argument('--sources', type=Path, help='包含 metadata、sources 和 field 的原件目录')
    args = parser.parse_args()
    books, folios = table(HERE / 'books.csv'), table(HERE / 'folios.csv')
    pages = index(books, folios)
    check_contents(folios, args.sources)
    if args.sources:
        check_sources(args.sources, books, folios)
    data = (json.dumps(pages, ensure_ascii=False, indent=2, sort_keys=True) + '\n').encode()
    if args.write:
        INDEX.write_bytes(data)
    if INDEX.read_bytes() != data:
        raise ValueError('地理教材页索引有变化')
    print(f"R796 · {len(books)} 册、{sum(int(b['核对页数']) for b in books)} 个不同书页、{len(pages)} 个登记地址")


if __name__ == '__main__':
    main()
