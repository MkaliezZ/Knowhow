"""R804 通用技术教材索引。默认离线核库，--sources 另核本地 PDF 和书影。"""

import argparse
import hashlib
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
CONTENT = HERE.parents[1] / 'content'


def check(ok, label):
    if not ok:
        raise ValueError(str(label))


def verify_files(base, book, rows):
    import numpy as np
    import pypdfium2 as pdfium
    from PIL import Image

    def source(record):
        path = base / record['file']
        with path.open('rb') as stream:
            digest = hashlib.file_digest(stream, 'sha256').hexdigest()
        check(digest == record['sha256'], path)
        return path

    def gray(im):
        small = im.convert('L').resize((130, 180), Image.Resampling.LANCZOS)
        return np.asarray(small, dtype='f').ravel()

    title = book['volume'].split()[-1]
    with pdfium.PdfDocument(source(book)) as doc:
        check(len(doc) == book['leaves'], title)

        def read(n, printed=None, term=None):
            page = doc[n - 1]
            text = page.get_textpage()
            try:
                full = ''.join(text.get_text_bounded().split())
                if printed is None:
                    return full
                footer = text.get_text_bounded(top=page.get_height() * .075)
                check(re.search(rf'(?<!\d){printed}(?!\d)', footer) and term in full,
                      (title, n, printed, term, footer))
                return gray(page.render(scale=407 / page.get_width()).to_pil().convert('RGB'))
            finally:
                text.close()
                page.close()

        check(all(title in read(n) for n in (1, 2, 3)), title)
        check('本册主编：' + book['editor'] in read(3) and 'www.pep.com.cn' in read(3), title)
        toc = ''.join(read(n) for n in book['contents'])
        check('第一章' in toc and '第四章' in toc, title)
        if title == '机器人设计与制作':
            check('第4节控制器通信接口64' in toc and '第3节机器人控制策略实例82' in toc, title)
        # 用页脚和短语分别核对，书影另与本册候选页整体比对。
        vectors = {int(p): read(int(p) + 7, int(p), term) for p, term in book['markers'].items()}
        for row in rows:
            if 'file' not in row:
                continue
            with Image.open(source(row)) as image:
                pixels = gray(image)
            scores = {p: np.corrcoef(vector, pixels)[0, 1] for p, vector in vectors.items()}
            best = max(scores, key=scores.get)
            check(best == row['printed'] and scores[best] >= .82
                  and abs(scores[best] - row['correlation']) < .02, (row['file'], best, scores[best]))


def verify(sources=None):
    doc = json.loads((HERE / 'books.json').read_bytes())
    index = json.loads((CONTENT / 'textbooks/engineering-pages.json').read_bytes())
    bank = json.loads((CONTENT / 'subjects/technology-engineering.json').read_bytes())
    topics = {t['id']: t['editions'] for t in bank['topics']}
    questions = {q['id']: q for q in bank['questions']}
    pages = {r['reference']: r for r in doc['pages']}
    books = {b['volume']: b for b in doc['books']}
    check(len(doc['pages']) == len(pages) == 85 and pages.keys() == index.keys(), '地址清单')
    check(len(books) == len(doc['books']) == 5, '分册')
    pairs, placed = set(), 0
    registrations = [(t, e) for t, es in topics.items() for e in es]
    check((len(topics), len(registrations)) == (61, 149), '知识点和登记数')
    check({e['reference'] for _, e in registrations} == pages.keys(), '教材引用差集')
    for tid, e in registrations:
        page = pages[e['reference']]
        book = books[e['volume']]
        check(page['url'] == f"{book['url']}#page={page['pdf']}", tid)
        match = re.match(r'(?:学生书)?印刷第\s*([0-9、 ]+)\s*页', e['location'])
        printed = [page['printed']]
        if 'continuation' in page:
            printed.append(page['continuation']['printed'])
        check(match and list(map(int, match[1].split('、'))) == printed, e['location'])
        if pair := tuple(e.get('diagnostic_questions', [])):
            check([(questions[q]['topic'], questions[q]['transfer']) for q in pair]
                  == [(tid, False), (tid, True)], pair)
            pairs.add(pair)
            placed += 1
    check((placed, len(pairs), len(set().union(*pairs))) == (116, 69, 138), '配题口径')

    files = list(books.values()) + [r for r in pages.values() if 'file' in r]
    check(len(files) == len({f['file'] for f in files}) == 80 and
          all(re.fullmatch('[0-9a-f]{64}', f['sha256']) and
              re.fullmatch(r'engineer/[A-Za-z0-9-]+\.(?:jpg|pdf)', f['file']) for f in files), '原件清单')
    legacy = doc['legacy']
    old = [r for r in pages.values() if 'status' in r]
    check(legacy['status'] == 403 and [r['printed'] for r in old] == legacy['printed']
          == [9, 13, 19, 32, 43, 59, 77, 92, 99, 104], '旧 PDF')
    check([r['continuation'] for r in old if 'continuation' in r] ==
          [dict(printed=93, pdf=100, url=books[legacy['volume']]['url'] + '#page=100')]
          and 'continuation' in old[7], '控制的方法')
    check(old[8]['context'] == [dict(printed=100, pdf=107), dict(printed=101, pdf=108)], '闭环补读')
    for ref, r in pages.items():
        runtime = {k: r[k] for k in ('printed', 'pdf', 'url', 'note', 'continuation') if k in r}
        check(index[ref] == runtime and r['pdf'] == r['printed'] + 7, ref)
        if 'status' in r:
            check(r['status'] == 403 and ref == f"{legacy['url']}#page={r['pdf']}"
                  and not {'file', 'sha256'}.intersection(r), ref)
        else:
            check(ref.endswith(f"/transcode/image/{r['pdf']}.jpg") and .82 <= r['correlation'] <= 1, ref)
    check(len({r['url'] for r in pages.values()}) == 80, '起始页')
    for book in books.values():
        rows = [r for r in pages.values() if r['url'].split('#')[0] == book['url']]
        check(book['url'] == 'https://jks-ai.bdfz.net/pdf/' + book['uid'] and
              all('/' + book['uid'] + '.t/' in r['reference'] for r in rows if 'file' in r), book['uid'])
        extra = {'必修 技术与设计2': {93, 100, 101}, '选择性必修2 机器人设计与制作': {64}}
        check(set(map(int, book['markers'])) == {r['printed'] for r in rows} | extra.get(book['volume'], set()),
              book['volume'])
        if sources is not None:
            verify_files(Path(sources), book, rows)
    check([(r['printed'], r['current']) for r in doc['corrections']] ==
          [(65, '控制器通信接口'), (82, '机器人控制策略实例')], '勘误')
    for fix in doc['corrections']:
        check(fix['indices'] == [1, 2], fix['topic'])
        for i in fix['indices']:
            e = topics[fix['topic']][i]
            check(e['reference'] == fix['reference'] and e['chapter'].split(' ·')[0] == fix['current'], e)
    historical = [r for r in json.loads((HERE.parent / 'R689/pages.json').read_bytes()) if r['subject'] == '技术与工程']
    check(len(historical) == 8, 'R689')
    for h in historical:
        r = pages[h['reference']]
        check((r['printed'], r['pdf'], r['sha256']) == (h['printed'], h['slide'], h['sha256']) and
              any(e['reference'] == h['reference'] and e['chapter'] == h['chapter']
                  and e.get('diagnostic_questions') == h['questions'] for e in topics[h['topic']]), h['topic'])


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--sources', type=Path, help='原件目录，内含 engineer 子目录')
    args = parser.parse_args()
    verify(args.sources)
    print('5 册，85 个地址，80 个起始页，149 处登记，69 对题。' +
          ('已核 5 份 PDF 和 75 张书影。' if args.sources else '本次仅核库内数据。'))
