"""Resume each R787 supplementary pair without attributing it to the original entry."""
import argparse
from hashlib import sha256
import json
from pathlib import Path

from check_r745_sessions import ROOT, exercise, page_records, read
from r761_placements import PLACEMENTS, additions, before_r787


SUBJECTS = {'信息科技': 'information-technology-senior', '科学': 'science'}
# R786 editions for the Mobile CSP topic and all 31 science-standard placements.
PRIOR = '8c36ecb4e85f816ad76fc334da81eca36c7dd74aeafaa90a12795ae79dadfc91'


def records():
    gaps = read(ROOT / 'handoff/R785/remaining.json')
    candidates = {r['id']: r for r in gaps if r['id'] == 'V016' or 'V147' <= r['id'] <= 'V177'}
    rows = additions('R787')
    if (len(gaps) != 143 or len(candidates) != 32
            or not {'V016', 'V157', 'V158'} <= rows.keys() <= candidates.keys()):
        raise ValueError('Unexpected R787 supplement or original-source inventory')

    previous, books, ids = {}, {}, set()
    for subject, stem in SUBJECTS.items():
        pack = read(ROOT / f'content/subjects/{stem}.json')
        topics = {t['id']: t for t in pack['topics']}
        ids.update(q['id'] for q in pack['questions'] if '.r787-' in q['id'])
        rules = read(ROOT / f'content/standards/{stem}.json')
        for code, gap in candidates.items():
            if gap['subject'] != subject:
                continue
            old = previous[code] = before_r787(topics[gap['topic']])
            if code not in rows:
                continue
            row = rows[code]
            original, = [e for e in old if (e['name'], e['volume'], e['reference']) ==
                         (gap['edition'], gap['volume'], gap['reference'])]
            if (row['original'] != code or row['counts_as_original_page'] is not False
                    or row['index'] != len(old) or (row['name'], row['volume']) == (gap['edition'], gap['volume'])
                    or row['reference'] == gap['reference']
                    or (gap['kind'], bool(original.get('diagnostic_questions'))) !=
                    (('web', True) if code == 'V016' else ('standard', False))):
                raise ValueError(f'{code}: do not replace the original web exercise or science standard')
            rule, = [s for s in rules[row['standard']] if s['section'] == row['section']]
            if (row['standard_reference'] != rule['reference'] or row['standard_pages'] != rule['printed_pages']
                    or row['grade'] != row['end_grade'] or row['pdf'] <= 0
                    or not row['reference'].endswith(f"#page={row['pdf']}")):
                raise ValueError(f'{code}: incorrect grade, curriculum or PDF leaf')
            books[code] = dict(gap, edition=row['name'], volume=row['volume'])

    snapshot = json.dumps(previous, sort_keys=True, ensure_ascii=False, separators=(',', ':'))
    if sha256(snapshot.encode()).hexdigest() != PRIOR:
        raise ValueError('Changed an earlier reading, grade or practice pair')
    printed = {code: page for code, (_, page) in PLACEMENTS['R787'].items()}
    cases, bank = page_records(list(rows.values()), books, printed, SUBJECTS, set(), len(rows))
    if ids != bank.keys() or any(q['type'] != 'choice' for q in bank.values()):
        raise ValueError('Missing or extra R787 choice questions')
    return cases, bank


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    args = parser.parse_args()
    cases, bank = records()
    exercise(args.executable.resolve(), 'R787', cases, bank, extra_books=[r for r, _, _ in cases])
