"""Check the R719 additions and every reviewed math placement against a temporary local API."""
import argparse
from collections import Counter
from pathlib import Path

from check_r689_sessions import serve
from check_r692_sessions import ROOT, exercise, read
from check_r718_sessions import exclude


RECORD = ROOT / 'handoff/R719'


def placements(rows, topics, bank, reviewed=False):
    selections = []
    for row in rows:
        topic = topics[row['topic']]
        grade, pair = row['grade'], row['diagnostic_questions']
        if (topic['subject'] != row['subject'] or row.get('topic_grade', topic['grade']) != topic['grade']
                or (grade >= topic['grade'] if reviewed else grade != topic['grade'])):
            raise ValueError(f'Unexpected subject or grade for {topic["id"]}')
        if len(pair) != 2 or any(bank[q]['topic'] != topic['id'] or bank[q].get('preview')
                                 or bool(bank[q].get('transfer')) != bool(n) for n, q in enumerate(pair)):
            raise ValueError(f'Wrong basic/transfer order for {pair}')
        names = row['editions'] if 'editions' in row else [row['edition']]
        fields = ('chapter', 'volume', 'reference', 'diagnostic_questions')
        matches = [e for e in topic['editions'] if e.get('grade', topic['grade']) == grade
                   and all(e.get(k) == row[k] for k in fields)]
        if not names or sorted(e['name'] for e in matches) != sorted(names):
            raise ValueError(f'Wrong textbook aliases for {topic["id"]} / {row["chapter"]}')
        for entry in matches:
            band = entry.get('band') or ('小学' if grade <= 6 else '初中')
            if grade == 6 and band != ('初中' if '五四' in entry['name'] else '小学'):
                raise ValueError(f'Wrong school stage for {entry["name"]} / {entry["volume"]}')
            # The API's unit selector accepts the exact chapter. The broader unit may have several pairs.
            if (not entry.get('chapter') or row.get('unit', entry.get('unit')) != entry.get('unit')
                    or not entry['location'].startswith(f"印刷第 {row['printed']} 页")):
                raise ValueError(f'Wrong unit or page for {row["chapter"]}')
            scope = dict(subject=topic['subject'], grade=grade, band=band, edition=entry['name'],
                         volume=entry['volume'], unit=entry['chapter'])
            if not reviewed:
                scope['q'] = topic['title']
            # Remove the stage constraint when testing the wrong grade, so the grade itself is checked.
            other = topic['grade'] if grade != topic['grade'] else grade + (1 if grade < 9 else -1)
            selections.append((scope, topic['id'], pair, other))
    if len({tuple(s.items()) for s, *_ in selections}) != len(selections):
        raise ValueError('Duplicate R719 selection scope')
    return selections


def records():
    math, english, audit = [read(RECORD / f'{name}.json') for name in ('math', 'english', 'audit')]
    if (len(math) != 5 or len(english) != 8 or len({r['topic'] for r in math + english}) != 13
            or any(r['subject'] != '数学' for r in math + audit) or any(r['subject'] != '英语' for r in english)):
        raise ValueError('Missing or duplicate new topics')
    if len(audit) != 74 or len({tuple(r['diagnostic_questions']) for r in audit}) != 74:
        raise ValueError('Expected 74 reviewed math pairs')
    wanted = {r['topic'] for r in math + english + audit}
    topics, bank = {}, {}
    for name in ('math', 'english-primary', 'english-junior-grade8'):
        data = read(ROOT / f'content/subjects/{name}.json')
        topics.update((t['id'], t) for t in data['topics'] if t['id'] in wanted)
        bank.update((q['id'], q) for q in data['questions'] if q['topic'] in wanted)
    reviewed = placements(audit, topics, bank, reviewed=True)
    stages = Counter((s['grade'], s['band']) for s, *_ in reviewed)
    if stages != {(3, '小学'): 15, (4, '小学'): 23, (5, '小学'): 13, (6, '小学'): 2, (6, '初中'): 34}:
        raise ValueError(f'Incomplete R719 math placements: {stages}')
    groups = [('math', placements(math, topics, bank)), ('English', placements(english, topics, bank)),
              ('math review', reviewed)]
    return groups, bank


def main(executable):
    groups, bank = records()
    with serve(executable) as api:
        for label, selections in groups:
            learner = api('learners', nickname='R719 ' + label)['id']
            stages = 0
            for scope, key, pair, other in selections:
                exercise(api, learner, scope, {key: pair}, bank)
                exclude(api, {k: v for k, v in scope.items() if k != 'band'}, grade=other)
                if scope['grade'] == 6:
                    exclude(api, scope, band='小学' if scope['band'] == '初中' else '初中')
                    stages += 1
            count = len(selections)
            print(f'R719 {label} OK · {count} selections, {2 * count} answers and resumptions, '
                  f'{count} grade exclusions, {stages} stage exclusions', flush=True)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    main(parser.parse_args().executable.resolve())
