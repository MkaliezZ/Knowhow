"""Rebuild or verify the R745 teacher and student files without network access."""
import argparse
import csv
import io
import json
from pathlib import Path
import sys
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path.insert(0, str(ROOT / 'tests'))
from export_core_practice import safe
from page_reference import page_numbers

PACK = HERE / 'Knowhow-R745-handoff.zip'
SUBJECTS = ('science', 'biology', 'information-technology', 'politics', 'arts-senior')


def read(path):
    return json.loads(path.read_bytes())


def sheet(rows):
    buffer = io.StringIO(newline='')
    writer = csv.writer(buffer, lineterminator='\n')
    for row in rows:
        if len(row) != len(rows[0]):
            raise ValueError(f'Unexpected column count in {row[0]}')
        writer.writerow([safe(value) for value in row])
    return buffer.getvalue().encode('utf-8-sig')


def load_questions(pages):
    ids = {key for page in pages for key in page['questions']}
    bank = {}
    for stem in SUBJECTS:
        for q in read(ROOT / 'content' / 'subjects' / (stem + '.json'))['questions']:
            if q['id'] in ids:
                if q['id'] in bank:
                    raise ValueError('Duplicate question ' + q['id'])
                bank[q['id']] = q
    if bank.keys() != ids:
        raise ValueError('Missing a classroom question')
    return bank


def answer_rows(pages, bank):
    rows = ['组号 学科 教材起始年级 教材结束年级 知识点主年级 版本 册次 印刷页 文件或平台图序 章节 知识点 题型 题号 题干 选项 答案 讲解 题目来源 原页范围与题设 课标条目 课标核查 资料链接'.split()]
    for p in pages:
        for kind, key in zip(('基础', '迁移'), p['questions'], strict=True):
            q = bank[key]
            options = [f'{letter}. {option}' for letter, option in zip('ABCDEFGH', q['options'])]
            rows.append([p['id'], p['subject'], p['grade'], p['end_grade'], p['topic_grade'],
                         p['name'], p['volume'], p['printed'], p['format'] + str(p['leaf']),
                         p['chapter'], p['title'], kind, key, q['prompt'], '  '.join(options),
                         options[q['correct']], q['feedback'], '本次新增' if p['new'] else '沿用原题',
                         p['location'], p['section'], p['standard_note'], p['reference']])
    return rows


def audit_tables(pages, remaining):
    rows = ['组号 学科 版本 册次 知识点编号 本次结论 已配题的印刷页 核对范围及限制 原登记 本次核对入口'.split()]
    ledger = ['组号 资料用途 定位 资料印刷页 PDF页 链接 SHA-256 压缩包内文件 压缩包SHA-256'.split()]

    def record(code, role, entries):
        for src in entries:
            ledger.append([code, role, src['locator'], src['printed'], src['pdf'],
                           src['url'], src['sha256'], src.get('archive_member'), src.get('archive_sha256')])

    done = {r['id']: r for r in pages}
    pending = {r['id']: r for r in remaining}
    before = read(HERE.parent / 'R740/remaining.json')
    if done.keys() & pending.keys() or done.keys() | pending.keys() != {r['id'] for r in before}:
        raise ValueError('Review does not partition the R740 list')
    for old in before:
        code = old['id']
        if code in done:
            row = done[code]
            label = '已配同页题组'
            record(code, '原页与版本核对', row['sources'])
            record(code, '课标', row['standard_sources'])
        else:
            row = pending[code]
            label = '沿用旧记录，本次未复核' if row['kind'] == 'unchanged' else row['status']
            record(code, '核查线索，未据此配题', row['sources'])
        link = row['sources'][0]['url'] if row['sources'] else ''
        rows.append([code, old['subject'], old['edition'], old['volume'], old['topic'],
                     label, row.get('printed'), row['reason'], old['reference'], link])
    record('V224–V243', '共用的目录和样本对照', read(HERE / 'samples.json')['sources'])
    return sheet(rows), sheet(ledger)


def documents():
    from student import render
    pages = sorted(read(HERE / 'pages.json'), key=lambda p: (p['grade'], p['id']))
    for p in pages:
        if page_numbers(p)[0] != str(p['printed']):
            raise ValueError('Inconsistent printed page ' + p['id'])
    bank = load_questions(pages)
    audit, ledger = audit_tables(pages, read(HERE / 'remaining.json'))
    files = {
        'student/index.html': render(pages, bank).encode('utf-8'),
        'teacher/原页与答案.csv': sheet(answer_rows(pages, bank)),
        'teacher/分册核查.csv': audit,
        'teacher/出处.csv': ledger,
        'teacher/科学选练.html': (HERE / 'science/index.html').read_bytes(),
        '使用说明.txt': (
            'Knowhow R745 · 分册原页核查与选练\n\n'
            '给学生分发 student 文件夹，打开 index.html，按教材年级或学科选练。\n'
            '教师在“原页与答案”查本次 9 组题和教学边界。在“分册核查”按组号查 R740 的 227 处，'
            '只有“已配题的印刷页”一列可作为本次新增题组的页码。\n'
            '“出处”列出印刷页、文件页和来源。课标、对照本、索引及网络资料请按用途区分。'
            '空校验值表示没有取得原文件。14 处高中数学沿用原记录。\n'
            '“科学选练”另列 31 组其他教材练习，页面和打印件含答案。'
            'tides 文件夹内的潮位观测练习附教师参考答案。\n'
            '练习可离线使用，访问原书和资料链接需要联网。\n'
            'https://github.com/MkaliezZ/Knowhow/tree/main/handoff/R745\n'
        ).encode('utf-8-sig'),
    }
    for name in ('README.md', 'levels.svg', 'quarry-bay.csv', 'check_tides.py'):
        files['tides/' + name] = (HERE / 'tides' / name).read_bytes()
    return files


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true', help='Replace the archive and review table')
    args = parser.parse_args()
    files = documents()
    audit = HERE / 'review.csv'
    if args.write:
        with ZipFile(PACK, 'w') as archive:
            for name, data in sorted(files.items()):
                info = ZipInfo(name, (2026, 12, 26, 0, 0, 0))
                info.create_system = 3
                info.external_attr = 0o100644 << 16
                archive.writestr(info, data, compress_type=ZIP_DEFLATED)
        audit.write_bytes(files['teacher/分册核查.csv'])
    with ZipFile(PACK) as archive:
        if archive.namelist() != sorted(files) or archive.testzip():
            raise ValueError('Unexpected or corrupted files')
        for name, data in files.items():
            if archive.read(name) != data:
                raise ValueError('Out of date: ' + name)
    if audit.read_bytes() != files['teacher/分册核查.csv']:
        raise ValueError('Review table out of date')
    print(f'R745 OK · {len(files)} offline files, review table verified')


if __name__ == '__main__':
    main()
