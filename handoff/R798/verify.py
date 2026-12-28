"""Reconcile the biology book entries and resolve the shared read-only references."""
import argparse
from collections import defaultdict
import json
from pathlib import Path
import re
from runpy import run_path
from urllib.parse import urlsplit

HERE = Path(__file__).resolve().parent
CONTENT = HERE.parents[1] / 'content'
INDEX = CONTENT / 'textbooks/biology-pages.json'
PASSAGES = CONTENT / 'textbooks/reading-pages.json'
PREV = run_path(str(HERE.parent / 'R794/verify.py'))
IMAGE, PDF, VALID, table, scan_path, digest = (PREV[k] for k in (
    'IMAGE', 'PDF', 'VALID', 'table', 'scan_path', 'digest'))


def read(path):
    return json.loads(path.read_bytes())


def catalog():
    topics, questions = {}, {}
    for filename in ('subjects/biology.json', 'curriculum.json'):
        data = read(CONTENT / filename)
        selected = {t['id']: t for t in data['topics'] if t['subject'] == '生物'}
        if selected.keys() & topics.keys():
            raise ValueError('两库生物知识点重复')
        topics.update(selected)
        for q in data['questions']:
            if not q.get('preview') and q['topic'] in selected:
                if q['id'] in questions:
                    raise ValueError('生物题号重复')
                questions[q['id']] = q
    return topics, questions


def junior(topics):
    for t in topics.values():
        for i, e in enumerate(t.get('editions', [])):
            grade = e.get('grade', t['grade'])
            if grade > 9:
                continue
            ref = e['reference']
            if IMAGE.fullmatch(ref) or ref.startswith(PDF):
                yield t, i, e, grade
            elif urlsplit(ref).hostname.endswith(('.ykt.cbern.com.cn', 'bdfz.net')):
                raise ValueError('教材地址不完整 ' + ref)


def position(text):
    # Some ranges are discontinuous. A file link points to the first page only.
    if '目录后导问' in text:
        return 0
    if text.startswith('文件第') and '原件无印刷页码' in text:
        return None
    m = re.search(r'(?:单元首页序|册内序号|章首页序|第)\s*(\d+)\s*(?:[\d、\-—–至 ]*页|（据目录)', text)
    if not m:
        raise ValueError('没有书页位置 ' + text)
    return int(m[1])


def registry():
    topics, _ = catalog()
    names, refs = {}, defaultdict(list)
    for t, _, e, grade in junior(topics):
        ref = e['reference']
        if m := IMAGE.fullmatch(ref):
            uid, n = m[2], int(m[4])
        elif m := re.fullmatch(re.escape(PDF) + r'([a-f0-9-]{36})#page=(\d+)', ref):
            uid, n = m[1], int(m[2])
        else:
            raise ValueError('原件地址不完整 ' + ref)
        key = e['name'], e['volume'], grade
        if grade not in (6, 7, 8) or names.setdefault(uid, key) != key:
            raise ValueError('生物册次或年级不符 ' + uid)
        p = position(e['location'])
        if not p and not e['location'].startswith(f'文件第{n}页（原件无印刷页码'):
            raise ValueError('导页文件页有误 ' + ref)
        refs[ref].append((uid, n, p, bool(e.get('diagnostic_questions'))))
    return names, refs


def index(books, folios):
    names, refs = registry()
    catalog = {b['教材编号']: b for b in books}
    if len(books) != len(catalog) or catalog.keys() != names.keys():
        raise ValueError('书目重复或遗漏')
    for uid, b in catalog.items():
        url = b['整册地址']
        # The 2023 five-four Shandong record has a literal leading hyphen.
        # It is an image-only lookup. Retain the platform identifier verbatim.
        identifier = b['平台文件标识']
        if uid == 'e2e8e6a0-5cfc-4875-90fe-fcba87540f0c':
            if url or identifier != '-fe03c5cc60ad3e6a32d79a03e369e8c8':
                raise ValueError('鲁科八下平台标识不符')
        elif not re.fullmatch(r'[a-f0-9]{32}(-[1-9]\d*)?', identifier):
            raise ValueError('教材文件标识错误 ' + uid)
        if (names[uid] != (b['教材'], b['册次'], int(b['年级'])) or '生物' not in b['平台题名']
                or not VALID(b['记录SHA-256']) or int(b['平台PDF字节']) <= 0
                or not re.fullmatch(r'https://s-file-[123]\.ykt\.cbern\.com\.cn/zxx/ndrv2/resources/tch_material/details/'
                                    + re.escape(uid) + r'\.json', b['平台记录'])
                or bool(url) != bool(b['整册SHA-256'])
                or url and (url != PDF + uid or not VALID(b['整册SHA-256']))):
            raise ValueError('版本或摘要不符 ' + uid)
    result, leaves, offsets, practice = {}, defaultdict(dict), {}, set()
    for r in folios:
        ref, uid = r['原登记'], r['教材编号']
        if ref not in refs or ref in result or uid not in catalog:
            raise ValueError('重复或错误的原登记 ' + ref)
        b, rows = catalog[uid], refs[ref]
        n, p = int(r['文件页或图号']), int(r['书中页'] or 0)
        if (not 0 <= p < n <= int(b['文件页数'])
                or any((book, leaf) != (uid, n) or page is not None and page != p for book, leaf, page, _ in rows)
                or int(r['引用数']) != len(rows) or int(r['有题入口数']) != sum(q[3] for q in rows)
                or offsets.setdefault(uid, n - p) != n - p):
            raise ValueError('文件页、印刷页、引用或配题数不符 ' + ref)
        if any(row[3] for row in rows):
            practice.add((uid, n))
        pdf, scan = r['整册对应页'], r['补充书影']
        direct = bool(IMAGE.fullmatch(ref))
        expected = b['整册地址'] + f'#page={n}' if b['整册地址'] else ''
        first, second = r['原图SHA-256'], r['补图SHA-256']
        if (pdf != expected or not direct and pdf != ref or bool(scan) == direct
                or bool(first) != direct or bool(second) != bool(scan)
                or not VALID(first or second)):
            raise ValueError('教材、书影或摘要错误 ' + ref)
        scan_path(uid, n, scan or ref)
        score, mode, note = r['整页相关系数'], r['页码核查'], r['复核说明']
        inferred = '未印页码' in note or '图面上不可辨' in note
        if (bool(score) != bool(pdf) or score and (not 0 < float(score) <= 1 or float(score) < .8 and not note)
                or mode not in ('PDF页边', '书影目视', '目录与邻页', '相邻页', '目录后导问')
                or mode == 'PDF页边' and not pdf
                or (p == 0) != (mode == '目录后导问')
                or p == 0 and not (note.startswith('目录后导问') and any(row[2] == 0 for row in rows))
                or inferred != (mode in PREV['ADJACENT'] or not p)
                or mode in PREV['ADJACENT'] and ('目录' in note) != (mode == '目录与邻页')):
            raise ValueError('页码依据或书影差异不符 ' + ref)
        proof = p, first or second, IMAGE.fullmatch(scan or ref)[3], score, mode, note
        if leaves[uid].setdefault(n, proof) != proof:
            raise ValueError('同页多址的核对结果不一致 ' + ref)
        page = dict(printed=p, pdf=n if pdf else None, url=pdf or None)
        if scan:
            page['scan'] = scan
        if note:
            page['note'] = note
        result[ref] = page
    if refs.keys() != result.keys():
        raise ValueError('生物原页有遗漏')
    for uid, b in catalog.items():
        pages = leaves[uid]
        if (int(b['核对页数']) != len(pages) or any((uid, n) not in practice for n in pages)
                or len(pages) > 2 and max(pages) - min(pages) + 1 != len(pages)):
            raise ValueError('册内页序或配题不符 ' + uid)
        for n, (_, _, _, _, mode, _) in pages.items():
            if mode in PREV['ADJACENT'] and not ({n - 1, n + 1} & pages.keys()):
                raise ValueError('无相邻页 ' + uid)
    return result


def passages():
    topics = {t['id']: t for t in read(CONTENT / 'curriculum.json')['topics']}
    result = defaultdict(dict)
    for item in read(HERE / 'legacy.json')['rows']:
        topic, i = item['topic'], item['index']
        t = topics[topic]
        e = t['editions'][i]
        if (i in result[topic] or e != item['previous'] or e.get('diagnostic_questions')
                or t['subject'] not in ('物理', '科学') or t['subject'] != item['subject']
                or item['scope'] != ('context' if t['subject'] == '科学' else 'direct')):
            raise ValueError('只读来源不符 ' + topic)
        row = {k: item[k] for k in ('previous', 'scope', 'printed', 'pdf', 'url', 'note', 'supplements')}
        for page in [row, *row['supplements']]:
            if not (0 < page['printed'] <= page['pdf'] and page['note']
                    and page['url'].startswith('https://') and page['url'].endswith(f"#page={page['pdf']}")):
                raise ValueError('正文或补读链接不符 ' + topic)
        result[topic][i] = row
    return result


def check_contents(folios, folder):
    # In these scan-only books the contents give the next chapter's number.
    # The unnumbered opening is one leaf earlier, confirmed by the next scan.
    by_leaf = {(r['教材编号'], int(r['书中页'] or 0)): r for r in folios}
    required = {key for key, r in by_leaf.items()
                if not r['整册对应页'] and r['页码核查'] == '目录与邻页'}
    for toc in read(HERE / 'contents.json'):
        uid, p, n = toc['uid'], toc['printed'], toc['leaf']
        following = by_leaf[uid, p + 1]
        file = scan_path(uid, n, toc['url'])
        if ((uid, p) not in required or p + 1 != toc['chapter']
                or not VALID(toc['sha256']) or following['页码核查'] != '书影目视'
                or int(by_leaf[uid, p]['文件页或图号']) + 1 != int(following['文件页或图号'])
                or IMAGE.fullmatch(toc['url'])[3] != IMAGE.fullmatch(following['原登记'])[3]
                or folder and digest(folder / 'sources' / file) != toc['sha256']):
            raise ValueError('目录与相邻书影不符 ' + uid)
        required.remove((uid, p))
    if required:
        raise ValueError('缺少用于定位的目录书影')


def save(file, values, write):
    data = (json.dumps(values, ensure_ascii=False, indent=2, sort_keys=True) + '\n').encode()
    if write:
        file.write_bytes(data)
    if file.read_bytes() != data:
        raise ValueError(f'索引有变化 {file.name}')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    parser.add_argument('--sources', type=Path, help='包含 metadata 和 sources 的原件目录')
    args = parser.parse_args()
    books, folios = table(HERE / 'books.csv'), table(HERE / 'folios.csv')
    pages, extra = index(books, folios), passages()
    check_contents(folios, args.sources)
    if args.sources:
        PREV['check_files'](args.sources, books, folios)
    save(INDEX, pages, args.write)
    save(PASSAGES, extra, args.write)
    print(f"R798 · {len(books)} 册、{sum(int(b['核对页数']) for b in books)} 个不同书页、"
          f"{len(pages)} 个登记地址、{sum(map(len, extra.values()))} 处物理和科学只读材料")


if __name__ == '__main__':
    main()
