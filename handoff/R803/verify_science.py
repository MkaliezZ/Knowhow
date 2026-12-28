"""Compare the 68 archived science scans with the corresponding pages in the complete PDF."""
import argparse
import hashlib
import json
from collections import Counter
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]


def check(condition, message):
    if not condition:
        raise ValueError(message)


def records():
    data = json.loads((HERE / 'science.json').read_bytes())
    old = json.loads((HERE.parent / 'R759/standard-summary.json').read_bytes())
    check(data['standard'] == old['standard'] == 'moe-science-2025', '科学课标版本不符')
    rows = json.loads((ROOT / 'content/standards/science.json').read_bytes())[data['standard']]
    starts = Counter(row['printed_pages'][0] for row in rows)
    entries = Counter(n for row in rows for n in row['printed_pages'])
    check((len(rows), len(starts), len(entries)) == (516, 67, 68), '登记条数或页数不符')
    check(entries.keys() - starts.keys() == {25}, '仅第 25 页为单独续页')
    pages = data['pages']
    check([r['printed'] for r in pages] == sorted(entries), '页码重复、次序或覆盖有误')
    check(len({r['url'] for r in pages}) == len({r['sha256'] for r in pages}) == 68,
          '书影或摘要重复')
    for page, prior in zip(pages, old['pages'], strict=True):
        n = page['printed']
        check(page == {**prior, 'pdf': n + 3}, f'第 {n} 页与原书影记录或文件页不符')
        check((page['starts'], page['entries']) == (starts[n], entries[n]), f'第 {n} 页条目数不符')
    links = {r['printed']: r['url'] for r in pages}
    spans = {}
    for i, row in enumerate(rows, 1):
        numbers = row['printed_pages']
        check(row['reference'] == links[numbers[0]], f'第 {i} 条未指向首张书影')
        if len(numbers) > 1:
            check(numbers == [numbers[0], numbers[0] + 1], f'第 {i} 条续页不连续')
            spans[i] = numbers
    check(len(data['spans']) == len(spans) == 12, '跨页条数不符')
    for span in data['spans']:
        check(span['locator'].strip() and spans.pop(span['row'], None) == span['printed_pages'],
              f"第 {span['row']} 条未对应所列跨页")
    check({r['section']: r['printed_pages'] for r in old['spans']} ==
          {r['section']: r['printed_pages'] for r in rows if len(r['printed_pages']) > 1},
          '与 R759 跨页条款不一致')
    return pages


def compare(directory, pages):
    import numpy as np
    import pypdfium2 as pdfium
    from PIL import Image

    def pixels(image):
        small = image.convert('L').resize((128, 180), Image.Resampling.LANCZOS)
        return np.asarray(small, dtype='f').ravel()

    scans, renders = [], []
    with pdfium.PdfDocument(directory / 'junior.pdf') as doc:
        for row in pages:
            n = row['printed']
            path = directory / f'{n}.webp'
            check(hashlib.sha256(path.read_bytes()).hexdigest() == row['sha256'], f'{path} 摘要不符')
            with Image.open(path) as image:
                check(image.format == 'WEBP', f'{path} 书影格式错误')
                scans.append(pixels(image))
            page = doc[row['pdf'] - 1]
            try:
                renders.append(pixels(page.render(scale=1.5).to_pil()))
            finally:
                page.close()

    size = len(pages)
    scores = np.corrcoef(scans + renders)[:size, size:]
    for i, row in enumerate(pages):
        match = scores[i, i]
        check(match >= 0.99 and match > np.delete(scores[i], i).max(),
              f"第 {row['printed']} 页未唯一匹配 PDF 第 {row['pdf']} 页，相关系数 {match:.6f}")
    return scores.diagonal()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--sources', type=Path, help='含 science/junior.pdf 和 science/{印刷页}.webp 的目录')
    args = parser.parse_args()
    pages = records()
    print('科学课标 516 条，67 个起始页，12 处跨页，共 68 张书影。')
    if args.sources:
        scores = compare(args.sources / 'science', pages)
        print(f'逐页匹配通过，相关系数 {min(scores):.6f} 至 {max(scores):.6f}。')


if __name__ == '__main__':
    main()
