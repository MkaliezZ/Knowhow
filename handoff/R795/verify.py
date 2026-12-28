"""Reconcile the shared and subject-specific book records and rebuild the page indexes."""
import argparse
from collections import defaultdict
import json
from pathlib import Path
import re
from runpy import run_path


HERE = Path(__file__).resolve().parent
CONTENT = HERE.parents[1] / 'content'
INDEX = CONTENT / 'textbooks/chemistry-pages.json'
CORE = CONTENT / 'textbooks/core-pages.json'
PREV = run_path(str(HERE.parent / 'R794/verify.py'))
IMAGE, PDF, VALID, table = (PREV[name] for name in ('IMAGE', 'PDF', 'VALID', 'table'))
SUBJECTS = {'chemistry': '化学', 'physics': '物理', 'science': '科学'}


def read(path):
    return json.loads(path.read_bytes())


def catalog():
    """Chemistry uses both packs. For physics and science only take the shared pack here."""
    topics, bank = {}, {}
    for path in (CONTENT / 'subjects/chemistry.json', CONTENT / 'curriculum.json'):
        pack = read(path)
        selected = {t['id']: t for t in pack['topics'] if t['subject'] in SUBJECTS.values()}
        if topics.keys() & selected.keys():
            raise ValueError(f'知识点在共用库与分科库重复 {path}')
        topics.update(selected)
        for q in pack['questions']:
            if q['topic'] not in selected or q.get('preview'):
                continue
            if q['id'] in bank:
                raise ValueError(f"题号重复 {q['id']}")
            bank[q['id']] = q
    # Some questions for shared science topics are stored in the subject bank.
    for q in read(CONTENT / 'subjects/science.json')['questions']:
        if q['topic'] in topics and not q.get('preview'):
            if q['id'] in bank:
                raise ValueError(f"共用科学题号重复 {q['id']}")
            bank[q['id']] = q
    return topics, bank


def junior(topics):
    for key, topic in topics.items():
        for ix, entry in enumerate(topic.get('editions', [])):
            grade = entry.get('grade', topic['grade'])
            if grade <= 9:
                yield key, ix, entry, grade


def registry():
    books, addresses = {}, defaultdict(list)
    topics, _ = catalog()
    for key, ix, e, grade in junior(topics):
        if topics[key]['subject'] != '化学':
            continue
        ref = e['reference']
        if m := IMAGE.fullmatch(ref):
            uid, n = m[2], int(m[4])
        elif m := re.fullmatch(re.escape(PDF) + r'([a-f0-9-]{36})#page=(\d+)', ref):
            uid, n = m[1], int(m[2])
        else:
            raise ValueError(f'无法定位原件 {ref}')
        edition = (e['name'], e['volume'], grade)
        p = re.search(r'第\s*(\d+)\s*(?:[-—–至、][0-9 ]+)?页', e['location'])
        if not p or grade not in (8, 9) or books.setdefault(uid, edition) != edition:
            raise ValueError(f'册次或页码不符 {key} / {ix}')
        addresses[ref].append((uid, n, int(p[1]), bool(e.get('diagnostic_questions'))))
    return books, addresses


def chemistry(books, folios):
    names, addresses = registry()
    catalog = {b['教材编号']: b for b in books}
    if len(catalog) != len(books) or catalog.keys() != names.keys():
        raise ValueError('化学书目重复或遗漏')
    for uid, b in catalog.items():
        url = b['整册地址']
        if (names[uid] != (b['教材'], b['册次'], int(b['年级'])) or '化学' not in b['平台题名']
                or int(b['平台PDF字节']) <= 0 or not VALID(b['记录SHA-256'])
                or not re.fullmatch(r'[a-f0-9]{32}(-[1-9]\d*)?', b['平台文件标识'])
                or not re.fullmatch(r'https://s-file-[123]\.ykt\.cbern\.com\.cn/zxx/ndrv2/resources/tch_material/details/'
                                    + re.escape(uid) + r'\.json', b['平台记录'])
                or bool(url) != bool(b['整册SHA-256'])
                or url and (url != PDF + uid or not VALID(b['整册SHA-256']))):
            raise ValueError(f'册次、版本或整册摘要不符 {uid}')
    result, seen = {}, defaultdict(dict)
    paired = set()
    for r in folios:
        ref, uid = r['原登记'], r['教材编号']
        if ref in result or ref not in addresses or uid not in catalog:
            raise ValueError(f'非登记地址或原页重复 {ref}')
        b = catalog[uid]
        n, p = int(r['文件页或图号']), int(r['书中页'])
        entries = addresses[ref]
        if (not 1 <= n <= int(b['文件页数']) or not 1 <= p <= n
                or any(x[:3] != (uid, n, p) for x in entries)
                or len(entries) != int(r['引用数']) or sum(x[3] for x in entries) != int(r['有题入口数'])):
            raise ValueError(f'页码或题组数量不符 {ref}')
        if any(x[3] for x in entries):
            paired.add((uid, n))
        pdf, scan = r['整册对应页'], r['补充书影']
        expected = b['整册地址'] + f'#page={n}' if b['整册地址'] else ''
        direct = bool(IMAGE.fullmatch(ref))
        if (pdf != expected or bool(scan) == direct or not direct and pdf != ref
                or (r['补图SHA-256'] if direct else r['原图SHA-256'])):
            raise ValueError(f'整册或平台链接不符 {ref}')
        PREV['scan_path'](uid, n, ref if direct else scan)
        sha = r['原图SHA-256'] if direct else r['补图SHA-256']
        score, mode, note = r['整页相关系数'], r['页码核查'], r['复核说明']
        indirect = '未印页码' in note or '图面上不可辨' in note
        if (not VALID(sha) or bool(pdf) != bool(score)
                or score and (not 0 < float(score) <= 1 or float(score) < .80 and not note)
                or mode not in ('PDF页边', '目录与邻页', '相邻页', '书影目视')
                or not pdf and mode == 'PDF页边' or indirect != (mode in PREV['ADJACENT'])
                or indirect and ('目录' in note) != (mode == '目录与邻页')):
            raise ValueError(f'书影、页码证据不符 {ref}')
        proof = (p, mode, note, sha, score)
        if seen[uid].setdefault(n, proof) != proof:
            raise ValueError(f'同一教材页的不同入口证据冲突 {ref}')
        page = dict(printed=p, pdf=n if pdf else None, url=pdf or None)
        if scan:
            page['scan'] = scan
        if note:
            page['note'] = note
        result[ref] = page
    if addresses.keys() != result.keys():
        raise ValueError('缺少化学原件')
    for uid, b in catalog.items():
        pages = seen[uid]
        if (len(pages) != int(b['核对页数']) or len(pages) != max(pages) - min(pages) + 1
                or any((uid, n) not in paired for n in pages)):
            raise ValueError(f'缺少教材页或原页配题 {uid}')
    return result


def core():
    topics, _ = catalog()
    existing = read(CONTENT / 'textbooks/physics-pages.json')
    result = {}
    for stem, script in (('physics', 'physics.py'), ('science', 'primary.py')):
        pages = run_path(str(HERE / script))['pages']()
        used = set()
        for key, ix, entry, grade in junior(topics):
            if topics[key]['subject'] != SUBJECTS[stem]:
                continue
            ref = entry['reference']
            if entry.get('diagnostic_questions') and ref not in pages:
                raise ValueError(f'共用库配题缺少原页 {key} / {ix}')
            if ref in pages:
                used.add(ref)
                page = pages[ref]
                if (not page['printed'] or bool(page['pdf']) != bool(page['url'])
                        or page['pdf'] and not page['url'].endswith(f"#page={page['pdf']}")
                        or ref in existing and existing[ref] != page):
                    raise ValueError(f'原页冲突 {ref}')
        if pages.keys() != used:
            raise ValueError(f'未登记的共用原页 {stem}')
        result[stem] = pages
    return result


def save(path, value, write):
    data = (json.dumps(value, ensure_ascii=False, indent=2, sort_keys=True) + '\n').encode()
    if write:
        path.write_bytes(data)
    if path.read_bytes() != data:
        raise ValueError(f'页码索引有变化 {path}')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true', help='更新教材页索引')
    parser.add_argument('--sources', type=Path, help='化学教材的 metadata 和 sources 所在目录')
    args = parser.parse_args()
    books, folios = table(HERE / 'books.csv'), table(HERE / 'folios.csv')
    pages = chemistry(books, folios)
    shared = core()
    if args.sources:
        PREV['check_files'](args.sources, books, folios)
    save(INDEX, pages, args.write)
    save(CORE, shared, args.write)
    print(f"R795 · 化学 {len(books)} 册、{sum(int(b['核对页数']) for b in books)} 页、{len(pages)} 个原址，"
          f"共用物理 {len(shared['physics'])} 个原址、科学 {len(shared['science'])} 个原址")


if __name__ == '__main__':
    main()
