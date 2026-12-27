"""Select R765's grade-eleven binary tree exercise, submit and resume it after a restart."""
import argparse
from pathlib import Path

from check_r745_sessions import ROOT, exercise, page_records, read


def records():
    pending = read(ROOT / 'handoff/R764/remaining.json')
    gap, = [r for r in pending if r['id'] == 'V026']
    earlier, = [r for r in read(ROOT / 'handoff/R754/alternates.json') if r['id'] == 'V026']
    row, = read(ROOT / 'handoff/R765/alternates.json')
    source, = row['sources']
    rule, = row['standard_sources']
    if (len(pending) != 170 or gap['subject'] != '信息科技' or gap['volume'] != '选修1 算法初步'
            or gap['edition'] != '沪科教版普通高中信息技术' or row['id'] != gap['id']
            or row['name'] != gap['edition'] or row['volume'] != '选择性必修1 数据与数据结构'
            or (row['index'], row['grade'], row['end_grade'], row['topic_grade']) != (6, 11, 11, 12)
            or any(row[k] != earlier[k] for k in ('name', 'volume', 'topic', 'standard', 'section'))
            or earlier['printed'] != 88 or earlier['index'] != 5):
        raise ValueError('V026 must use the second supplementary pair and preserve the Algorithms gap')
    if (row['format'] != 'JPEG' or (row['printed'], row['leaf']) != (90, 97)
            or (source['printed'], source['image'], source['pdf']) != (90, 97, None)
            or source['url'] != row['reference']
            or source['url'] != earlier['reference'].removesuffix('/95.jpg') + '/97.jpg'
            or source['sha256'] != '39067a3a24126f2375482252171f150fa963eafa52100819df55a36591a898ac'
            or row['standard'] != 'moe-senior-information-technology-2025'
            or row['section'] != '选修模块 1 算法初步 · 内容要求 1.4 · 印刷第33页'
            or (rule['printed'], rule['pdf']) != (33, 36) or not rule['url'].endswith('#page=36')):
        raise ValueError('V026: wrong page, platform image or curriculum reference')
    pair = [f"{gap['topic']}.r765-p90-{role}" for role in ('basic', 'transfer')]
    if row['new'] is not True or row['questions'] != pair or set(pair).intersection(earlier['questions']):
        raise ValueError('V026: expected two new page-90 questions')
    books = {'V026': dict(gap, volume=row['volume'])}
    cases, bank = page_records([row], books, {'V026': 90}, {'信息科技': 'information-technology-senior'}, set(), 1)
    if [bank[q]['options'][bank[q]['correct']] for q in pair] != ['1011', 'A D M C B']:
        raise ValueError('V026: unexpected postorder or inorder result')
    return [row], cases, bank


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    books, cases, bank = records()
    exercise(parser.parse_args().executable.resolve(), 'R765', cases, bank, extra_books=books)
