"""Create the R746 workbook and refresh the cumulative R740 page review offline."""
import argparse
import csv
import io
from pathlib import Path
from runpy import run_path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

HERE = Path(__file__).resolve().parent
PRIOR = HERE.parent / 'R745'
BASE = run_path(str(PRIOR / 'build.py'))
read, sheet = BASE['read'], BASE['sheet']
PACK = HERE / 'Knowhow-R746-handoff.zip'


def review(pages):
    previous = read(PRIOR / 'pages.json')
    outstanding = read(PRIOR / 'remaining.json')
    remaining = read(HERE / 'remaining.json')
    ids = {p['id'] for p in pages}
    if len(ids) != len(pages) or remaining != [p for p in outstanding if p['id'] not in ids]:
        raise ValueError('The remaining list must preserve every unresolved R745 entry')
    prior = {p['id']: p for p in outstanding}
    for p in pages:
        source = prior[p['id']]
        if (p['name'] != source['edition'] or
                any(p[key] != source[key] for key in ('subject', 'volume', 'topic'))):
            raise ValueError('Unexpected change of edition or topic: ' + p['id'])

    # Use the original V numbers throughout the review. The two sets of
    # exercises are distributed separately so teachers can locate each one.
    audit, ledger = BASE['audit_tables'](previous + pages, remaining)
    rows = list(csv.reader(io.StringIO(audit.decode('utf-8-sig'), newline='')))
    releases = {p['id']: 'R745' for p in previous} | dict.fromkeys(ids, 'R746')
    rows[0].append('练习包版本')
    for row in rows[1:]:
        row.append(releases.get(row[0], ''))
    return sheet(rows), ledger


def newspaper():
    """Keep the newspaper comparison out of the original web article's page count."""
    item = read(HERE / 'compare.json')
    source, = [r for r in read(HERE / 'remaining.json') if r['id'] == item['id']]
    if (item['counts_as_textbook_page'] is not False or item['original']['printed'] is not None
            or source['reference'] != item['original']['reference'] or source['topic'] != item['topic']):
        raise ValueError('An independent printing cannot supply a web page number')
    lines = ['V065 · 报刊对读（教师用）', '', f"{item['name']}　{item['volume']}　第{item['printed']}版",
             item['title'], item['reason'], '', '课堂练习']
    answers = ['', '教师参考']
    for index, question in enumerate(item['items'], 1):
        options = [f'{label}. {text}' for label, text in zip('ABC', question['options'], strict=True)]
        lines.extend([f"{index}. {question['prompt']}", *options, ''])
        answers.extend([f"{index}. {options[question['correct']]}", question['feedback'], ''])
    lines.extend([*answers, '教学对照　' + item['section'], item['standard_note'],
                  item['reference'], item['sources'][-1]['url'], item['standard_source']['url']])
    return ('\n'.join(lines) + '\n').encode('utf-8-sig')


def documents():
    pages = sorted(read(HERE / 'pages.json'), key=lambda p: (p['grade'], p['id']))
    bank = BASE['load_questions'](pages)
    for p in pages:
        if BASE['page_numbers'](p)[0] != str(p['printed']):
            raise ValueError('Inconsistent location: ' + p['id'])
        for transfer, key in enumerate(p['questions']):
            q = bank[key]
            if (q['topic'] != p['topic'] or q['transfer'] != bool(transfer)
                    or not q.get('textbook_only')):
                raise ValueError('Wrong question for this page: ' + key)
    render = run_path(str(HERE / 'student.py'))['render']
    audit, ledger = review(pages)
    answers = BASE['answer_rows'](pages, bank)
    answers[0].insert(5, '建议复习年级')
    for row in answers[1:]:
        row.insert(5, max(row[2], row[4]))
    return {
        'student/index.html': render(pages, bank).encode('utf-8'),
        'teacher/原页与答案.csv': sheet(answers),
        'teacher/报刊对读.txt': newspaper(),
        'teacher/分册核查.csv': audit,
        'teacher/出处.csv': ledger,
        '使用说明.txt': (
            'Knowhow R746 · 原页与复习年级\n\n'
            '只向学生分发 student 文件夹。在浏览器中打开 index.html，可离线选择和打印，不自动评分。\n'
            '例如选择建议复习年级 5，可看到三下的小球轨迹和五上的测光比较。\n'
            '教材年级用于找书。建议复习年级取教材起始年级和知识点主年级中较晚者，供备课参考。\n'
            '教师用组号在“原页与答案”中查这 6 组题的答案、解析、课标及课堂另设条件。\n'
            '“分册核查”保留 R740 的 227 个编号，末列注明每组练习所在的版本。'
            'R745 的 9 组需另取对应练习包。未配题的条目不能用对照资料的页码代替。\n'
            '“报刊对读”附两道教师用题，版号仅属报纸，不计入 V065 原网页的配题统计。\n'
            '“出处”区分印刷页、文件页和网页。校验值为空表示未取得对应原件。'
            '查阅原始资料需联网，包内不含教材扫描件。\n'
            'https://github.com/MkaliezZ/Knowhow/tree/main/handoff/R746\n'
            'https://github.com/MkaliezZ/Knowhow/tree/main/handoff/R745\n'
        ).encode('utf-8-sig'),
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true', help='Rebuild the ZIP and public CSV')
    args = parser.parse_args()
    files = documents()
    public = HERE / 'review.csv'
    if args.write:
        with ZipFile(PACK, 'w') as z:
            for name, data in sorted(files.items()):
                info = ZipInfo(name, (2026, 12, 26, 0, 0, 0))
                info.create_system = 3
                info.external_attr = 0o100644 << 16
                z.writestr(info, data, compress_type=ZIP_DEFLATED)
        public.write_bytes(files['teacher/分册核查.csv'])
    with ZipFile(PACK) as z:
        if z.namelist() != sorted(files) or z.testzip():
            raise ValueError('Invalid workbook archive')
        for name, expected in files.items():
            if z.read(name) != expected:
                raise ValueError('Rebuild the workbook: ' + name)
    if public.read_bytes() != files['teacher/分册核查.csv']:
        raise ValueError('Rebuild the review table')
    print('R746 OK · student worksheet, answers, cumulative review and source ledger')


if __name__ == '__main__':
    main()
