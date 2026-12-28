"""Check the IT direct-PDF register offline, optionally using cached original files."""
import argparse
from collections import defaultdict
from contextlib import closing
import csv
import hashlib
import json
from pathlib import Path
import re
from runpy import run_path
from urllib.parse import urlsplit

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
DIGEST = 'f345676e8b7b2d3c8c141254b34b3914f8217afaaa90bd69189e747ee14dc001'


def check(value, message):
    if not value:
        raise ValueError(message)


def table(name):
    with (HERE.parent / 'R793' / name).open(encoding='utf-8-sig', newline='') as stream:
        return list(csv.DictReader(stream))


def catalog():
    expected, questions = {}, {}
    for name in ('curriculum', 'subjects/information-technology', 'subjects/information-technology-senior'):
        data = json.loads((ROOT / 'content' / (name + '.json')).read_bytes())
        for topic in data['topics']:
            if topic['subject'] != '信息科技':
                continue
            for index, edition in enumerate(topic['editions']):
                ref = edition.get('reference', '')
                if ref.startswith('https://ah.download.ahedu.cn/') or (
                        ref.startswith('https://jks-ai.bdfz.net/pdf/') and
                        edition['name'].endswith(('普通高中信息技术', '普通高中通用技术'))):
                    expected[topic['id'], index] = topic, edition
        questions.update((q['id'], (q['topic'], q.get('transfer'))) for q in data['questions'])
    return expected, questions


def verify(data):
    books, rows, scans = data['books'], data['entries'], data['scans']
    expected, questions = catalog()
    by_url = {r['原件']: r for r in table('books.csv')}
    by_page = {r['整册对应页']: r for r in table('folios.csv')}
    old = {(r['topic'], r['reference']): r for r in
           json.loads((HERE.parent / 'R712/others.json').read_bytes())}
    check(len(books) == 17 and len(rows) == len(expected) == 78, '册数或登记数不符')
    check({(r['topic'], r['index']) for r in rows} == expected.keys(), '登记缺失或重复')
    used = defaultdict(set)
    leaves = {}
    openers = {(r['volume'], r['chapter']): r['pdf'] for r in rows if not r['questions']}
    for r in rows:
        key = r['book']
        book = books[key]
        topic, e = expected[r['topic'], r['index']]
        ref, leaf = r['reference'], r['pdf']
        label = f"{r['topic']} / {r['index']}"
        check(all(r[k] == e.get(k) for k in ('name', 'volume', 'unit', 'chapter', 'location',
                                             'grade', 'reader', 'reference')), label + ' 教材登记不符')
        check((r['title'], r['topic_grade']) == (topic['title'], topic['grade']), label + ' 知识点不符')
        check(r['name'] == book['name'] and ref == book['url'] + f'#page={leaf}', label + ' 册或链接不符')
        check(1 <= r['opening_pdf'] <= leaf <= book['pages'] and
              r['starts_here'] is (leaf == r['opening_pdf']) and
              r['lesson'] == e['chapter'].split(' · ')[0], label + ' 课节位置不符')
        check(re.search(rf"第\s*{r['printed']}\s*页", e['location']), label + ' 印刷页不符')
        check(r['questions'] == e.get('diagnostic_questions', []), label + ' 配题不符')
        if r['questions']:
            check([questions[q] for q in r['questions']] == [(r['topic'], False), (r['topic'], True)],
                  label + ' 题目归属或顺序不符')
        used[key].add(r['volume'])
        check(leaves.setdefault((key, leaf), r['printed']) == r['printed'], label + ' 同页异号')
        if key == '00':
            check(leaf == r['printed'] + 8 and r['opening_pdf'] == openers[r['volume'], r['lesson']],
                  label + ' 六年级指南课序不符')
        else:
            prior = old[r['topic'], ref]
            check((prior['printed'], prior['leaf'], prior['sha256'], prior['questions']) ==
                  (r['printed'], leaf, book['sha256'], r['questions']), label + ' R712 证据不符')
    check(used == {k: set(b['volumes']) for k, b in books.items()}, '册次遗漏')
    check(len(leaves) == 73 and len(openers) == 28 and sum(r['starts_here'] for r in rows) == 41 and
          len({q for r in rows for q in r['questions']}) == 100, '印页、起页或题号统计有误')
    for key, b in books.items():
        if key != '00':
            known, meta = by_url[b['url']], b['metadata']
            check((meta['uid'], b['sha256'], b['pages']) ==
                  (known['教材编号'], known['原件SHA-256'], int(known['原件页数'])), f'{key} R793 整册不符')
    targets = {k: p for k, p in leaves.items() if k[0] != '00'}
    check(len(scans) == len(targets) == 29 and sum(r['new'] for r in scans) == 18, '书影数有误')
    for scan in scans:
        k, n = scan['book'], scan['pdf']
        ref = books[k]['url'] + f'#page={n}'
        check(targets.pop((k, n)) == scan['printed'] and scan['new'] is (ref not in by_page), ref)
        if not scan['new']:
            prior = by_page[ref]
            check((prior['平台原图'], prior['原图SHA-256'], int(prior['印刷页'])) ==
                  (scan['url'], scan['sha256'], scan['printed']), ref + ' R793 原图不符')


def cached(root, item):
    path = root / item['file']
    with path.open('rb') as stream:
        check(hashlib.file_digest(stream, 'sha256').hexdigest() == item['sha256'], f'{path} 摘要不符')
    return path


def verify_metadata(root, item, path):
    md = item['metadata']
    meta = json.loads(cached(root, md).read_bytes())
    check(meta['id'] == md['uid'] and meta['title'] == md['title'] and
          item['url'].endswith('/' + md['uid']), '平台书目不符')
    source = next(x for x in meta['ti_items'] if x.get('ti_is_source_file'))
    tag = source['ti_md5']
    check(source['ti_size'] == item['bytes'] and tag == md['identifier'], '平台文件大小或标识不符')
    # Two identifiers begin with a minus sign. Treat these as opaque metadata only.
    if not tag.startswith('-'):
        with path.open('rb') as stream:
            if '-' in tag:
                chunks = [hashlib.md5(buf).digest() for buf in iter(lambda: stream.read(8 << 20), b'')]
                value = hashlib.md5(b''.join(chunks)).hexdigest() + '-' + str(len(chunks))
            else:
                value = hashlib.file_digest(stream, 'md5').hexdigest()
        check(value == tag, f'{path} 平台摘要不符')
    folder = next(x for x in meta['ti_items'] if x['ti_format'] == 'folder' and x['lc_ti_format'] == 'image/jpg')
    return '/edu_product/' + folder['ti_storage'].split('/edu_product/')[-1].rstrip('/')


def verify_sources(data, root):
    import pypdfium2 as pdfium
    from PIL import Image
    compare = run_path(str(HERE.parent / 'R791/verify.py'))['compare']

    def tidy(s):
        return re.sub(r'[^\u4e00-\u9fffa-zA-Z0-9.]', '', s)

    for key, book in data['books'].items():
        path = cached(root, book)
        check(path.stat().st_size == book['bytes'], f'{path} 字节数不符')
        folder = verify_metadata(root, book, path) if key != '00' else None
        with pdfium.PdfDocument(path) as doc:
            check(len(doc) == book['pages'], f'{path} 文件页数不符')
            for r in data['entries']:
                if r['book'] != key:
                    continue
                with closing(doc[r['opening_pdf'] - 1]) as page, closing(page.get_textpage()) as text:
                    lesson = r['lesson'] if key == '00' else r['lesson'].split(' ', 1)[-1]
                    check(tidy(lesson) in tidy(text.get_text_bounded()), f'{path} 未见标题 {lesson}')
                with closing(doc[r['pdf'] - 1]) as page, closing(page.get_textpage()) as text:
                    height = page.get_height()
                    margins = text.get_text_bounded(top=height / 8) + '\n' + text.get_text_bounded(bottom=height * 7 / 8)
                    # Some folios are duplicated in the same position in the text layer.
                    check(re.search(r"(?<!\d)(?:" + str(r['printed']) + r"){1,2}(?!\d)", margins),
                          f"{path} 文件页 {r['pdf']} 的页边数字不符")
            for scan in data['scans']:
                if scan['book'] != key:
                    continue
                n = scan['pdf']
                current = scan.get('current', scan)
                check(urlsplit(current['url']).path == f'{folder}/{n}.jpg', f'{key} 平台图路径不符')
                for image in [scan] + ([current] if current is not scan else []):
                    with Image.open(cached(root, image)) as jpg, closing(doc[n - 1]) as page:
                        score = compare(jpg, page)
                    check(score > .87 and abs(score - image['similarity']) < .03, image['file'] + ' 图页不符')


def main():
    parser = argparse.ArgumentParser(description='复核信息科技直接指向整册 PDF 的原页登记')
    parser.add_argument('--sources', type=Path, help='本地原件根目录，其下为 it 子目录')
    args = parser.parse_args()
    raw = (HERE / 'it.json').read_text(encoding='utf-8').encode('utf-8')
    data = json.loads(raw)
    verify(data)
    check(hashlib.sha256(raw).hexdigest() == DIGEST, 'it.json 与审核记录不符')
    print('核对 17 册、78 处登记、73 页、50 组 100 题，29 页有平台书影。')
    if args.sources:
        verify_sources(data, args.sources)
        print('复核 17 份 PDF、16 份平台元数据和 30 张书影通过。')


if __name__ == '__main__':
    main()
