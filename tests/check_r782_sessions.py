"""Exercise the V016 teacher handout without closing the student web placement."""
import argparse
from hashlib import sha256
import json
from pathlib import Path

from check_r745_sessions import ROOT, exercise, page_records, read
from page_reference import has_page
from r761_placements import additions, before_r782


STEM = 'information-technology-senior'
PRIOR = '193ce239aabf08f2441a3ffc1ec8285e9c6d4f30bc5a2bdef4a60fdfa6db58ba'
HANDOUT = 'https://docs.google.com/document/d/1oR6GE5Kr3m9IxvsZp-xrWbUkJVgqtEE0p8qVZ9zKX4o/export?format=pdf'


def records():
    row = additions('R782')['V016']
    gaps = read(ROOT / 'handoff/R781/remaining.json')
    gap, = [r for r in gaps if r['id'] == 'V016']
    science = {'信息科技', '化学', '地理', '生物', '科学'}
    if len(gaps) != 144 or sum(r['subject'] in science for r in gaps) != 88:
        raise ValueError('Unexpected R781 gap counts')
    pack = read(ROOT / f'content/subjects/{STEM}.json')
    topic, = [t for t in pack['topics'] if t['id'] == gap['topic']]
    old = before_r782(topic)
    snapshot = json.dumps(old, sort_keys=True, ensure_ascii=False, separators=(',', ':'))
    if (sha256(snapshot.encode()).hexdigest() != PRIOR or gap['kind'] != 'web'
            or old[0]['reference'] != gap['reference'] or has_page(old[0])):
        raise ValueError('V016: earlier web exercises or Tsinghua textbook changed')

    evidence = read(ROOT / 'handoff/R782/mobile.json')
    source, = [s for s in evidence['sources'] if s['url'] == HANDOUT + '#page=1']
    if (evidence['reference'] != gap['reference'] or evidence['counts_as_original_page'] is not False
            or source['printed'] is not None or source['pdf'] != 1
            or not row['reference'] == evidence['primary'] == source['url']
            or row['sha256'] != source['sha256']):
        raise ValueError('V016: distinguish the unpaginated student page from the teacher PDF')

    standard = 'moe-senior-information-technology-2025'
    section = '选修模块 2 移动应用设计 · 内容要求 2.3 · 印刷第34–35页'
    rules = read(ROOT / f'content/standards/{STEM}.json')[standard]
    rule, = [r for r in rules if r['section'] == section]
    if (row['pdf'] != source['pdf']
            or row['unit'] != '移动应用设计' or (row['standard'], row['section']) != (standard, section)
            or not row['standard_pages'] == rule['printed_pages'] == [34, 35]
            or row['standard_reference'] != rule['reference']):
        raise ValueError('V016: wrong handout page or curriculum reference')

    book = dict(gap, edition='Mobile CSP 高中计算机科学教师配套讲义',
                volume='Unit 1 Troubleshooting Connection Problems')
    cases, bank = page_records([row], {'V016': book}, {'V016': None}, {'信息科技': STEM}, set(), 1)
    pair = [bank[qid] for qid in row['questions']]
    if (cases[0][1:] != (12, 11) or any(q['type'] != 'choice' for q in pair)
            or [q['correct'] for q in pair] != [0, 2]):
        raise ValueError('V016: wrong grade or answer key')
    return cases, bank


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    cases, bank = records()
    exercise(parser.parse_args().executable.resolve(), 'R782', cases, bank,
             extra_books=[row for row, _, _ in cases])
