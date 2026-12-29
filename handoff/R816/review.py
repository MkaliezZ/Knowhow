"""Join the reviewed question pairs to the concise reader without rewriting historical registrations."""
import argparse
from collections import Counter
import csv
from hashlib import sha256
import json
from pathlib import Path
import re

HERE = Path(__file__).resolve().parent
CONTENT = HERE.parents[1] / 'content'
LABEL = {'同条': '两题涉及同一条款', '分条': '两题分条对照', '仅基础': '仅基础题有对应',
         '仅迁移': '仅迁移题有对应', '不认定': '暂不认定对应'}
SUBJECTS = {'数学': 'math', '英语': 'english', '物理': 'physics', '科学': 'science',
            '地理': 'geography', '生物': 'biology', '信息科技': 'information-technology'}


def check(ok, detail):
    if not ok:
        raise ValueError(detail)


def read(path):
    return json.loads(path.read_bytes())


def rows(path):
    with path.open(encoding='utf-8-sig', newline='') as stream:
        return list(csv.DictReader(stream))


def numbers(text):
    values = [int(i) for i in text.split()]
    check(values == sorted(set(values)) and all(i >= 0 for i in values), text)
    return values


def books():
    result = read(HERE / 'standards.json')
    for name, book in result.items():
        check(book['url'].startswith('https://') and '#' not in book['url']
              and book['offset'] == (7 if name == 'moe-math-2022' else 3)
              and len(book['sha256']) == 64, name)
    return result


def apply_review(tasks):
    required = {k for k, t in tasks.items()
                if t['subject'] in ('数学', '英语') or t['status'] != '同条列出两题'}
    sources = books()
    counts, used = review_entries(tasks, required, sources, HERE / 'review.csv', SUBJECTS)
    check(counts == {'同条': 192, '分条': 6, '仅基础': 1, '仅迁移': 4, '不认定': 11}, counts)
    check(len(used) == 87 and {s for s, _ in used} == sources.keys(), used)
    print('R816', counts, len(used), 'standard pages')
    return used


def review_entries(tasks, required, sources, table, subjects):
    rules = {k: read(CONTENT / 'standards' / (v + '.json')) for k, v in subjects.items()}
    if '信息科技' in subjects:
        rules['信息科技'].update(read(CONTENT / 'standards/information-technology-senior.json'))
    mapped = read(CONTENT / 'textbooks/standard-pages.json')
    pages = {}
    for r in rows(HERE.parent / 'R811/pages.csv'):
        pages.setdefault(r['题库入口'], []).append(r)
    counts, used = Counter(), set()
    for row in rows(table):
        tid, source = row['题库入口'], row['课标来源']
        check(tid in required, tid)
        required.remove(tid)
        task = tasks[tid]
        check([task[k] for k in ('subject', 'title', 'basic', 'transfer')] ==
              [row[k] for k in ('学科', '学习任务', '基础题', '迁移题')], tid)
        basic, transfer = (numbers(row[k]) for k in ('基础条款', '迁移条款'))
        kind = ('同条' if basic == transfer and basic else '分条' if basic and transfer
                else '仅基础' if basic else '仅迁移' if transfer else '不认定')
        check(kind == row['判定'] and row['说明'].endswith('。'), tid)
        counts[kind] += 1
        book = sources[source]
        clauses = rules[task['subject']][source]
        printed = numbers(row['课标印刷页'])
        check(bool(printed) == bool(basic or transfer), tid)
        expected = set()
        for i in set(basic + transfer):
            clause = clauses[i]
            if source in mapped:
                expected.update(mapped[source]['sections'][clause['section']])
            elif task['subject'] != '数学':
                expected.update(clause['printed_pages'])
            elif source != 'moe-math-2022':
                expected.update(map(int, re.findall(r'\d+', clause['section'].rsplit('第', 1)[-1])))
        # The 2022 math catalog has no folios. Keep the readings from that edition.
        if source != 'moe-math-2022':
            check(sorted(expected) == printed, tid)

        def sections(indices):
            return '、'.join(clauses[i]['section'] for i in indices)

        if kind == '分条':
            section = '基础题 · ' + sections(basic) + '　迁移题 · ' + sections(transfer)
        else:
            section = sections(basic or transfer)
        refs = []
        for page in sorted(pages.get(tid, []), key=lambda p: int(p['印刷页'])):
            scan = page['核对文件'] == 'scan'
            url = page['书影'] if scan else page['整册']
            check(url.startswith('https://') and page['主年级'] == str(task['grade']), tid)
            label = page['版本及册次'] + ' 第 ' + page['印刷页'] + ' 页'
            if page['定位'] != '登记页':
                label += ' · ' + page['定位']
            refs.append([label, url])
        for number in printed:
            pdf = number + book['offset']
            check(0 < number and pdf <= book['leaves'], tid)
            used.add((source, number))
            refs.append([book['label'] + f' 第 {number} 页', book['url'] + f'#page={pdf}'])
        task.update(status='复核 · ' + LABEL[kind], section=section, note=row['说明'], refs=refs)
    check(not required, required)
    return counts, used


def originals(directory):
    expected = {s + '.pdf': v['sha256'] for s, v in books().items()}
    active = {r['题库入口'] for r in rows(HERE / 'review.csv')}
    for row in rows(HERE.parent / 'R811/pages.csv'):
        if row['题库入口'] in active:
            digest = row['SHA-256']
            suffix = '.jpg' if row['核对文件'] == 'scan' else '.pdf'
            expected[digest[:16] + suffix] = digest
    check(len(expected) == 56, len(expected))
    for name, digest in expected.items():
        check(sha256((directory / name).read_bytes()).hexdigest() == digest, name)
    print(len(expected), 'originals verified')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--originals', type=Path, required=True)
    originals(parser.parse_args().originals)
