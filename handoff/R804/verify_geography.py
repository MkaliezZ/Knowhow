"""Check three read-only geography citations. Supply --sources for original PDF replay."""
import argparse
from contextlib import closing
from hashlib import sha256
import json
from pathlib import Path
import re

HERE = Path(__file__).resolve().parent
INDEX_SHA = 'a220ed702f95fb22724285ca64c07167852abc999f121d4ff5cf6c073371cc54'
# Version leaves and short, page-specific body anchors. Page numbers are one-based.
ANCHORS = {
    'stem/case4.pdf': {
        4: ('978 92 4 151612 9', '978 92 4 151055 4', 'World Health Organization 2016'),
        86: ('Table 15', 'reduce erosion', 'intercept surface run-off', 'ring channels'),
    },
    'stem/case8.pdf': {
        6: ('3rd Edition',),
        11: ('Section 1', '5 April 1995'),
        16: ('Article 5. Reasonable', 'A. On tributaries'),
        17: ('B. On the mainstream', 'wet season', 'dry season', 'Article 6.', 'Article 7.'),
        18: ('Article 8. State Responsibility',),
    },
    'stem/case10.pdf': {
        1: ('Geneva in 1986', 'amended in 1995', '2006'),
        7: ('ARTICLE 3', '2. Within their own countries'),
        8: ('3. Internationally', 'undertake the coordination'),
        11: ('ARTICLE 6', 'e) to organize, coordinate'),
        12: ('5. In each country', 'ARTICLE 7'),
    },
}


def check(ok, message):
    if not ok:
        raise ValueError(message)


def replay(folder, row):
    import pypdfium2 as pdfium

    path = folder / row['file']
    check(sha256(path.read_bytes()).hexdigest() == row['sha256'], f'{path} 文件摘要不符')
    folios = {p['pdf']: p['printed'] for p in row['pages']}
    with pdfium.PdfDocument(path) as doc:
        check(len(doc) == row['leaves'], f'{path} 文件页数不符')
        for leaf, tokens in ANCHORS[row['file']].items():
            where = f'{path} PDF {leaf}'
            with closing(doc[leaf - 1]) as page, closing(page.get_textpage()) as text:
                body = ' '.join(text.get_text_bounded().split())
                for token in tokens:
                    check(token in body, f'{where} 未找到 {token}')
                if leaf in folios:
                    h = page.get_height()
                    margin = (text.get_text_bounded(top=h * .07) if row['folio'] == 'footer'
                              else text.get_text_bounded(bottom=h * .93))
                    # Only the outermost number is a folio. The MRC running title also contains 1995.
                    numbers = re.findall(r'\b\d+\b', margin)
                    printed = folios[leaf]
                    check(numbers and numbers[-1 if printed % 2 else 0] == str(printed),
                          f'{where} 页边印刷页码不符')


def verify(sources=None):
    rows = json.loads((HERE / 'geography.json').read_bytes())
    encoded = json.dumps(rows, ensure_ascii=False, sort_keys=True, separators=(',', ':')).encode()
    check(sha256(encoded).hexdigest() == INDEX_SHA, '页码、网址或版本说明与原件复核记录不同')
    library = json.loads((HERE.parents[1] / 'content/subjects/geography.json').read_bytes())
    topics = {t['id']: t for t in library['topics']}
    pending = {r['topic'] for r in json.loads((HERE.parent / 'R792/remaining.json').read_bytes())}
    guide = (HERE / 'geography.md').read_text(encoding='utf-8')
    for row in rows:
        key = row['topic']
        topic = topics[key]
        entry = topic['editions'][row['index']]
        check(key not in pending and not entry.get('diagnostic_questions'), f'{key} 只读范围改变')
        check(topic['grade'] == row['grade'] == 12 and topic['title'] == row['title'], key)
        check(all(entry[k] == row[k] for k in ('name', 'volume', 'grade', 'chapter', 'reference')), key)
        leaves = row['version_pdf'] + [p['pdf'] for p in row['pages']]
        check(leaves == list(ANCHORS[row['file']]), f'{key} 核页范围不符')
        url, anchor = row['reference'].split('#')
        check(anchor == 'page=' + str(row['pages'][0]['pdf']), f'{key} 起始页不符')
        for n in leaves:
            check(f'({url}#page={n})' in guide, f'{key} 缺少 PDF {n} 链接')
        if sources is not None:
            replay(Path(sources), row)
    return rows


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--sources', type=Path, help='含 stem 子目录的原件目录，需 pypdfium2')
    args = parser.parse_args()
    rows = verify(args.sources)
    print('地理只读资料已核对' + ('原件与登记' if args.sources else '登记') +
          f'，共 {len(rows)} 份，正文 {sum(len(r["pages"]) for r in rows)} 页。')
