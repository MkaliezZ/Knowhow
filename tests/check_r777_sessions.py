"""Exercise R777 geography chapters across a restart, keeping V205 outside geography practice."""
import argparse
from pathlib import Path

from check_r745_sessions import ROOT, exercise, page_records, read
from page_reference import has_page, page_numbers
from r761_placements import before_r789


HERE = ROOT / 'handoff/R777'
PEP_2005 = '人教版普通高中课程标准实验教科书（2005年版）'
EXPERIMENTAL = '人教版（普通高中课程标准实验教科书）'
HISTORICAL = '人教版（2003课标实验教材·历史版本）'
BOOKS = {
    1: (PEP_2005, '选修1 宇宙与地球'),
    2: (PEP_2005, '选修2 海洋地理'),
    3: (EXPERIMENTAL, '选修3 旅游地理（历史版）'),
    4: (EXPERIMENTAL, '选修4 城乡规划（历史版）'),
    5: (HISTORICAL, '选修5 自然灾害与防治'),
    6: ('人教版（历史实验教材）', '普通高中课程标准实验教科书 地理 选修6 环境保护'),
    7: (HISTORICAL, '选修7 地理信息技术应用'),
}
# Volume, image file number, topic stem, two exact question suffixes, answers, curriculum section.
# The two distinct exercises on image 19 test disambiguation within a chapter.
SAMPLES = [
    (1, 59, 'lunar-phase-sun-angle-and-observation-window',
     'q1', 'q3', (2, 0), '高中选修1 · 天文学基础 · 1.6'),
    (1, 69, 'marine-fossils-and-changing-land-sea-evidence',
     'cosmos-basic', 'cosmos-transfer', (2, 2), '地球的表层 · 陆地和海洋第4项（印刷第11页）'),
    (2, 26, 'estuarine-salt-front-river-flow-and-tidal-stage',
     'marine-26-basic', 'q3', (0, 1), '高中选修2 · 海洋地理 · 2.3'),
    (3, 8, 'china-domestic-tourism-trips-spending-and-per-trip-indicators',
     'tourism-8-basic', 'tourism-8-transfer', (2, 2), '高中选修5 · 旅游地理 · 5.6'),
    (4, 14, 'national-urbanization-share-and-human-centered-indicators',
     'urban-planning-basic', 'q3', (1, 0), '高中选修6 · 城乡规划 · 6.4'),
    (5, 41, 'coastal-compound-flood-sea-boundary-and-river-flow',
     'q1', 'hazards-transfer', (0, 2), '高中选修3 · 自然灾害与防治 · 3.3'),
    (6, 19, 'taihu-water-quality-recovery-and-multi-indicator-evidence',
     'environment-elective-basic', 'q3', (0, 2), '高中选修4 · 环境保护 · 4.3'),
    (6, 19, 'regional-drinking-water-source-protection-plan-by-catchment',
     'q1', 'q3', (2, 2), '高中选修4 · 环境保护 · 4.5'),
    (7, 56, 'compare-gis-desktop-tools-and-portable-layer-formats',
     'gis-elective-basic', 'q3', (0, 0), '高中选修8 · 地理信息技术应用 · 8.3'),
]


def check_tide(scan):
    gaps = read(HERE / 'remaining.json')
    tide, = [r for r in gaps if r['id'] == 'V205']
    key = 'science.ephemeral-tide-repeat-record'
    topic, = [t for t in read(ROOT / 'content/subjects/science.json')['topics'] if t['id'] == key]
    item, = [p for p in scan['placements'] if p['topic'] == key]
    book = before_r789(topic)[item['index']]
    if (len(gaps) != 146 or (tide['subject'], tide['topic']) != ('科学', key)
            or (tide['edition'], tide['volume']) != BOOKS[1]
            or (book['name'], book['volume']) != BOOKS[1]
            or not tide['reference'] == scan['reference'] == book['reference']
            or book.get('reader') != scan['reader'] or book.get('diagnostic_questions') or has_page(book)):
        raise ValueError('V205 had no science pair in the R777 image archive')


def live_scan(topic, row):
    """Check the old scan before testing the same chapter and pair in its current PDF."""
    index = row['index']
    old = before_r789(topic)[index]
    if (any(row[k] != old[k] for k in ('name', 'volume', 'chapter', 'unit', 'location', 'reference'))
            or row['questions'] != old['diagnostic_questions']):
        raise ValueError(f"{row['id']}: archived scan or pair changed")
    current = topic['editions'][index]
    printed, _ = page_numbers(current)
    return dict(row, archived_printed=row['printed'], printed=int(printed),
                location=current['location'], reference=current['reference'])


def records():
    from runpy import run_path
    scans = run_path(str(HERE.parent / 'R779/build.py'))['scans']()
    images = {(s['book'], s['image']): s for s in scans}
    if len(images) != len(scans) or {sample[0] for sample in SAMPLES} != BOOKS.keys():
        raise ValueError('Duplicate scan or missing elective')
    check_tide(images[1, 59])
    topics = {t['id']: t for t in read(ROOT / 'content/subjects/geography.json')['topics']}
    rows, books, answers = [], {}, {}
    for number, image, stem, basic, transfer, correct, section in SAMPLES:
        scan = images[number, image]
        key = 'geography.' + stem
        topic = topics[key]
        entries = [(p, before_r789(topics[p['topic']])[p['index']]) for p in scan['placements']
                   if p['topic'] in topics]
        pairs = [(p, e) for p, e in entries if e.get('diagnostic_questions')]
        (slot, placement, entry), = [(j, p, e) for j, (p, e) in enumerate(pairs, 1) if p['topic'] == key]
        code = f'G{number}-{image:02}-{slot}'
        name, volume = BOOKS[number]
        reference = f'https://www.dljs.net/uploads/allimg/rjxx{number}/{image}.jpg'
        tag = f"印刷第{scan['printed']}页（入口书影页脚） · " if scan['printed'] else ''
        if (scan['reference'] != reference
                or entry.get('reader') != scan['reader'] or f' · 书影{image} · ' not in entry['chapter']
                or not entry['location'].startswith(tag + f'电子书影第{image}页（按文件编号定位）')):
            raise ValueError(f'{code}: image file number must not be used as a printed folio')
        junior = (number, image) == (1, 69)
        standard = 'moe-junior-geography-2025' if junior else 'moe-senior-geography-2025'
        books[code] = dict(topic=key, subject='地理', edition=name, volume=volume)
        rows.append(dict(id=code, topic=key, title=topic['title'], subject='地理', name=name, volume=volume,
                         grade=12, end_grade=12, topic_grade=7 if junior else 12, printed=scan['printed'],
                         reference=reference, location=entry['location'], index=placement['index'],
                         chapter=entry['chapter'], unit=entry['unit'], standard=standard, section=section,
                         questions=[key + '.' + basic, key + '.' + transfer]))
        answers[code] = correct
    rows = [live_scan(topics[r['topic']], r) for r in rows]
    cases, bank = page_records(rows, books, {r['id']: r['printed'] for r in rows}, {'地理': 'geography'}, set(books), 9)
    for row, grade, wrong in cases:
        pair = [bank[qid] for qid in row['questions']]
        if (grade != 12 or wrong != (7 if row['topic_grade'] == 7 else 11)
                or any(q['type'] != 'choice' for q in pair)
                or tuple(q['correct'] for q in pair) != answers[row['id']]):
            raise ValueError(f"{row['id']}: wrong textbook grade or answer key")
    return cases, bank


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    cases, bank = records()
    # Shared coverage now verifies the separate science pair for V205.
    exercise(parser.parse_args().executable.resolve(), 'R777', cases, bank,
             extra_books=[row for row, _, _ in cases])
