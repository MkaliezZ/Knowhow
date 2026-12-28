"""Check the module index offline. With --sources, reconstruct it from the original PDF."""
import argparse
from contextlib import closing
from hashlib import sha256
import json
from pathlib import Path
import re

INDEX = Path(__file__).resolve().parents[2] / 'content/textbooks/engineering-standard.json'
CATEGORIES = {'必修': 2, '选择性必修': 8, '选修': 6}
DIGEST = 'd0f386dfcadf30f57a33367a8b0fb5f4610c9da4270f8ed4d13a7bbfb4c58fee'


def check(condition, message):
    if not condition:
        raise ValueError(message)


def extract(path, data):
    import pypdfium2 as pdfium

    check(sha256(path.read_bytes()).hexdigest() == data['sha256'], '高中技术与工程课标 PDF 摘要不符')
    modules = []
    category = state = None
    with pdfium.PdfDocument(path) as doc:
        check(len(doc) == data['leaves'], '原件文件页数不符')

        def lines(leaf):
            with closing(doc[leaf - 1]) as page, closing(page.get_textpage()) as text:
                return [re.sub(r'\s+', '', line) for line in text.get_text_range().splitlines() if line.strip()]

        cover = ''.join(lines(1))
        check(all(word in cover for word in ['普通高中', '技术与工程课程标准', '日常修订版',
                                             '（2017年版2025年修订）']), '封面版次不符')
        # The text layer puts the bottom folio first, together with the running title.
        for n in range(11, 64):
            header, *body = lines(n + data['offset'])
            check(header == (f'│五、课程内容│{n}' if n % 2 else
                             f'{n}普通高中技术与工程课程标准（2017年版2025年修订）'),
                  f'第 {n} 页的章名或页码不符')
            for line in body:
                if match := re.fullmatch(r'（[一二三]）(必修|选择性必修|选修)课程', line):
                    category, state = match[1], None
                elif match := re.fullmatch(r'([1-8])\.([\u4e00-\u9fff]+[12]?)', line):
                    module = dict(category=category, number=int(match[1]), title=match[2],
                                  printed=n, requirements=[], academic=[])
                    modules.append(module)
                    state = None
                elif line == '【内容要求】':
                    module['content'] = n
                    state = 'content'
                elif line == '【教学提示】':
                    state = None
                elif line == '【学业要求】':
                    state = 'academic'
                    module['academic'].append(n)
                elif state == 'content':
                    # Circled project choices belong to the enclosing requirement.
                    if match := re.match(r'（([0-9]+)）', line):
                        module['requirements'].append(dict(number=int(match[1]), pages=[]))
                    pages = module['requirements'][-1]['pages']
                    if n not in pages:
                        pages.append(n)
                elif state == 'academic' and n not in module['academic']:
                    module['academic'].append(n)
        check('六、学业质量' in ''.join(lines(64 + data['offset'])), '课程内容终点不符')
    return modules


def verify(sources=None):
    data = json.loads(INDEX.read_bytes())
    check(data['title'] == '普通高中技术与工程课程标准日常修订版（2017年版2025年修订）' and
          data['sha256'] == DIGEST and (data['leaves'], data['offset']) == (105, 3), '课标版本有误')
    check(data['url'] == 'https://whty-ypt-public-source-1256736654-cdn.huijiaoyun.com/999999/'
          'uploads/ue/2025/12/19/6945042e6c1af/1766130734_4427_86771.pdf' and
          data['listing'] == 'https://shjyxxzx.tianyuyun.com/index.php?r=space/org/content/view'
          '&sid=83b0fc096649400b87cdf4a44ae65da4&id=4417440&cid=552112', '文件或发布页链接不符')
    rows = data['modules']
    check([(m['category'], m['number']) for m in rows] ==
          [(name, i) for name, count in CATEGORIES.items() for i in range(1, count + 1)], '模块课序不符')
    for row in rows:
        items = row['requirements']
        check([r['number'] for r in items] == list(range(1, len(items) + 1)), row['title'])
    counts = [sum(len(m['requirements']) for m in rows if m['category'] == name) for name in CATEGORIES]
    check(counts == [19, 64, 42], '内容要求总数不符')
    check(sum(len(r['pages']) > 1 for m in rows for r in m['requirements']) == 8 and
          sum(len(m['academic']) > 1 for m in rows) == 4, '跨页条数不符')
    if sources is not None:
        matched = extract(Path(sources) / 'main/tech.pdf', data)
        for expected, actual in zip(rows, matched, strict=True):
            check(expected == actual, f"{expected['title']} 与原件页码或编号不符")
    encoded = json.dumps(rows, sort_keys=True, ensure_ascii=False, separators=(',', ':')).encode()
    check(sha256(encoded).hexdigest() == '780c1fa4c51d4306610504244402934d94654a8bff5bd57131c88fd864b7fe95',
          '模块名称、编号或印刷页与逐页校对记录不符')
    return rows


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--sources', type=Path, help='含 main/tech.pdf 的原件目录，需 pypdfium2')
    args = parser.parse_args()
    verify(args.sources)
    print('已核对' + ('原件与索引' if args.sources else '索引') +
          '，16 个模块，125 条内容要求，其中 8 条跨页。16 组学业要求中 4 组跨页。')
