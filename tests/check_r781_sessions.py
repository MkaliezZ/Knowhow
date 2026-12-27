"""Resume five marine geography chapters, including three distinct V040 question pools."""
import argparse
from hashlib import sha256
import json
from pathlib import Path

from check_r745_sessions import ROOT, exercise, page_records, read
from r761_placements import PLACEMENTS, additions, before_r781


# Edition, volume, PDF leaf (or a newspaper image), and answer indices.
READINGS = {
    'V038': ('澳门时报（海洋地理读报）', '2025年5月5日 · 第04版', None, (1, 2)),
    'V039': ('钻探工程（海洋地理选读）', '2021年第48卷第1期 · 2020年探矿工程十大新闻', 2, (0, 1)),
    'V040': ('The Navhind Times（海洋地理读报）', '2017年9月6日 · Global', 10, (2, 0)),
    'V040A': ('MicrobiologyOpen（海洋地理图版）', '2020年第9卷 · e1031', 3, (1, 0)),
    'V040B': ('Frontiers in Marine Science（海洋地理选读）', '2022年第9卷 · 1036914', 5, (2, 1)),
}
# R780 editions, including previously registered web exercises and other volumes.
PRIOR = {
    'V038': ('2.11', '399c4a0b3d986fdfc7243a9f724c17913247783a8cd73e23e540a096303f45a0'),
    'V039': ('2.5', '323759514ad24d94e487360e756105d93a0eb0323f44fed87732169c15a5eeb5'),
    'V040': ('2.6', '23f0c6f631b3ea1fa09fe0e9ce61d702f027dc80c54b4357e201413546020198'),
}


def records():
    pages = list(additions('R781').values())
    gaps = {r['id']: r for r in read(ROOT / 'handoff/R780/remaining.json')}
    topics = {t['id']: t for t in read(ROOT / 'content/subjects/geography.json')['topics']}
    standard = 'moe-senior-geography-2025'
    rules = read(ROOT / 'content/standards/geography.json')[standard]
    for original, (_, digest) in PRIOR.items():
        gap = gaps[original]
        old = before_r781(topics[gap['topic']])
        snapshot = json.dumps(old, sort_keys=True, ensure_ascii=False, separators=(',', ':'))
        if (sha256(snapshot.encode()).hexdigest() != digest or gap['kind'] != 'web'
                or not any(b['reference'] == gap['reference'] and b.get('diagnostic_questions') for b in old)):
            raise ValueError(f'{original}: earlier editions or original web exercises changed')

    books = {}
    for row in pages:
        code, original = row['id'], row['original']
        name, volume, leaf, _ = READINGS[code]
        books[code] = dict(gaps[original], edition=name, volume=volume)
        section = '高中选修2 · 海洋地理 · ' + PRIOR[original][0]
        rule, = [s for s in rules if s['section'] == section]
        if (row['pdf'] != leaf or row['unit'] != '选修2 海洋地理'
                or (leaf is not None and row['reference'] != row['reader'] + f'#page={leaf}')
                or (row['standard'], row['section']) != (standard, section)
                or not row['standard_pages'] == rule['printed_pages'] == [19]
                or row['standard_reference'] != rule['reference']):
            raise ValueError(f'{code}: unexpected reading or curriculum reference')
    printed = {code: page for code, (_, page) in PLACEMENTS['R781'].items()}
    cases, bank = page_records(pages, books, printed, {'地理': 'geography'}, set(), 5,
                               shared_topic=('V040', 'V040A', 'V040B'))
    for row, grade, wrong in cases:
        pair = [bank[qid] for qid in row['questions']]
        if ((grade, wrong) != (12, 11) or any(q['type'] != 'choice' for q in pair)
                or tuple(q['correct'] for q in pair) != READINGS[row['id']][3]):
            raise ValueError(f"{row['id']}: wrong grade or answer key")
    return cases, bank


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    cases, bank = records()
    exercise(parser.parse_args().executable.resolve(), 'R781', cases, bank,
             extra_books=[row for row, _, _ in cases])
