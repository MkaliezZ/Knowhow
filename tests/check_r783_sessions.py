"""Exercise the three supplementary geography PDFs and resume each transfer after restart."""
import argparse
from hashlib import sha256
import json
from pathlib import Path

from check_r745_sessions import ROOT, exercise, page_records, read
from r761_placements import PLACEMENTS, additions, before_r783


# PDF leaf, curriculum section, printed curriculum page, original document SHA-256.
READINGS = {
    'V049': (8, '高中选修4 · 环境保护 · 4.8', 22, '0e441847787f9cc414c2bee400512b2d79c960c42f8d68bb6d0f962aff1e0b4d'),
    'V051': (70, '高中选修3 · 自然灾害与防治 · 3.3', 20, 'cc8e934604c0b9c0be53a22ad52d61fb813a238c1ff99b4dc83cafc4899f56c7'),
    'V056': (188, '高中选修4 · 环境保护 · 4.1', 21, '504dbdfbfad8936ab098b9534beac983b4f3550c3784b78248247e94cfd13d10'),
}
PRIOR = {
    'V049': 'e78542cb583ba412e906aa6fd0aa92b888b39d44494d12a9b2171bc0295dbfef',
    'V051': '486362ff54b1a863a48ccbf217de0fde208e2bcd8dbbaf5d86e78f2a8f07da76',
    'V056': 'cd01b4aec238ca8d13cb14ddd3194f94235408948104fc197e52c9b6d2f6c578',
}
BOOKS = {
    'V049': ('生态环境部（月报）', '2025年11月全国城市空气质量报告'),
    'V051': ('美国国家海洋和大气管理局（干旱评估专题阅读）',
             'Drought Assessment in a Changing Climate: Priority Actions and Research Needs'),
    'V056': ('美国地质调查局（水资源年报）', 'Water Resources Data—New Jersey, Water Year 2001, Volume 3'),
}
ANSWERS = {'V049': (1, 0), 'V051': (2, 1), 'V056': (0, 2)}


def records():
    pages = list(additions('R783').values())
    gaps = {r['id']: r for r in read(ROOT / 'handoff/R782/remaining.json')}
    topics = {t['id']: t for t in read(ROOT / 'content/subjects/geography.json')['topics']}
    standard = 'moe-senior-geography-2025'
    rules = read(ROOT / 'content/standards/geography.json')[standard]
    books = {}
    for row in pages:
        code = row['id']
        gap = gaps[code]
        old = before_r783(topics[gap['topic']])
        snapshot = json.dumps(old, sort_keys=True, ensure_ascii=False, separators=(',', ':'))
        if (sha256(snapshot.encode()).hexdigest() != PRIOR[code] or gap['kind'] != 'web'
                or not any(b['reference'] == gap['reference'] and b.get('diagnostic_questions') for b in old)
                or (row['name'], row['volume']) == (gap['edition'], gap['volume'])):
            raise ValueError(f'{code}: keep the original web entry and its practice intact')
        name, volume = BOOKS[code]
        books[code] = dict(gap, edition=name, volume=volume)
        leaf, section, folio, digest = READINGS[code]
        rule, = [s for s in rules if s['section'] == section]
        if (row['pdf'] != leaf or row['sha256'] != digest or row['reference'] != row['reader'] + f'#page={leaf}'
                or row['unit'] != section.removeprefix('高中').rsplit(' · ', 1)[0].replace(' · ', ' ')
                or (row['standard'], row['section']) != (standard, section)
                or not row['standard_pages'] == rule['printed_pages'] == [folio]
                or row['standard_reference'] != rule['reference']):
            raise ValueError(f'{code}: incorrect supplementary PDF or curriculum reference')
    printed = {code: page for code, (_, page) in PLACEMENTS['R783'].items()}
    cases, bank = page_records(pages, books, printed, {'地理': 'geography'}, set(), 3)
    for row, grade, wrong in cases:
        pair = [bank[qid] for qid in row['questions']]
        if ((grade, wrong) != (12, 11) or any(q['type'] != 'choice' for q in pair)
                or tuple(q['correct'] for q in pair) != ANSWERS[row['id']]):
            raise ValueError(f"{row['id']}: wrong grade, question type or answer key")
    return cases, bank


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    cases, bank = records()
    exercise(parser.parse_args().executable.resolve(), 'R783', cases, bank,
             extra_books=[row for row, _, _ in cases])
