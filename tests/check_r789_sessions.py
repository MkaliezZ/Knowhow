"""Check all seven corrected volumes and resume every old and new R789 chapter pair."""
import argparse
from collections import Counter, defaultdict
import csv
from pathlib import Path

from check_r689_sessions import serve
from check_r745_sessions import ROOT, exercise, page_records, read
from check_r777_sessions import BOOKS
from verified_spans import span_choices
from page_reference import has_page, page_numbers
from r761_placements import additions, before_r789


HERE = ROOT / 'handoff/R789'
SUBJECTS = {'地理': 'geography', '科学': 'science', '生物': 'biology'}
PRINTED = {'V051': 13, 'V135': 120, 'V205': 59}


def records():
    rows = additions('R789')
    old = read(HERE.parent / 'R785/remaining.json')
    remaining = read(HERE / 'remaining.json')
    if (len(old) != 143 or len(remaining) != 142
            or remaining != [r for r in old if r['id'] != 'V205']):
        raise ValueError('Only the original science placement V205 may leave the queue')
    books = {code: dict(topic=r['topic'], subject=r['subject'], edition=r['name'], volume=r['volume'])
             for code, r in rows.items()}
    cases, selected = page_records(list(rows.values()), books, PRINTED, SUBJECTS, set(), len(rows))

    # Pair using the old image AND the original note. A single image can occur in
    # both a general reading and an independently selectable exercise.
    with (HERE.parent / 'R780/review.csv').open(encoding='utf-8-sig', newline='') as stream:
        history = {(r['知识点编号'], r['原书影'], r['定位说明']): r for r in csv.DictReader(stream)}
    if len(history) != 336:
        raise ValueError('Missing or duplicate R780 entries')
    updates = read(HERE / 'changes.json')
    revised = {(r['topic'], r['index']): r for r in updates}
    pack = read(ROOT / 'content/subjects/geography.json')
    bank = {q['id']: q for q in pack['questions']}
    chapters = Counter((e['name'], e['volume'], e.get('chapter'))
                       for t in pack['topics'] for e in t['editions'])
    legacy = set()
    for topic in pack['topics']:
        key = topic['id']
        if not any((e['name'], e['volume']) in BOOKS.values() for e in topic['editions']):
            continue
        for i, prior in enumerate(before_r789(topic)):
            volume = prior['name'], prior['volume']
            if volume not in BOOKS.values():
                continue
            old_row = history.pop((key, prior['reference'], prior['location']))
            code = old_row['题组']
            entry = topic['editions'][i]
            update = revised.pop((key, i), None)
            if (volume != BOOKS[int(old_row['选修册'])] or topic['title'] != old_row['知识点']
                    or entry['grade'] != 12 or topic['subject'] != '地理'
                    or entry != (update['current'] if update else prior)
                    or entry.get('diagnostic_questions') != prior.get('diagnostic_questions')
                    or bool(code) != bool(entry.get('diagnostic_questions'))):
                raise ValueError(f'{key}: inconsistent geography entry {i}')
            if update and (not has_page(entry) or page_numbers(entry)[0] != str(update['printed'])
                           or update['image'] != int(old_row['书影编号'])):
                raise ValueError(f'{key}: unverified printed page or wrong scan at {i}')
            if not code:
                continue
            pair = entry['diagnostic_questions']
            if (chapters[(*volume, entry['chapter'])] != 1
                    or [bool(bank[q].get('transfer')) for q in pair] != [False, True]
                    or any(bank[q]['topic'] != key or bank[q].get('preview') for q in pair)):
                raise ValueError(f'{code}: ambiguous chapter or wrong question pool')
            row = dict(entry, id=code, topic=key, title=topic['title'], subject='地理',
                       topic_grade=topic['grade'], edition=entry, questions=pair)
            cases.append((row, 12, topic['grade'] if topic['grade'] != 12 else 11))
            legacy.update(pair)
    tide = rows['V205']
    if (len(revised) != 1 or (tide['topic'], tide['index']) not in revised
            or len(history) != 1 or next(iter(history.values()))['知识点编号'] != tide['topic']
            or len(legacy) != 405 or len(cases) != 204 + len(rows)
            or len({r['id'] for r, _, _ in cases}) != len(cases) or legacy & selected.keys()):
        raise ValueError('Expected all 204 geography chapters and three independent new pairs')
    selected.update((qid, bank[qid]) for qid in legacy)
    return cases, selected


def run(executable):
    cases, bank = records()
    by_topic = defaultdict(list)
    for update in read(HERE / 'changes.json'):
        by_topic[update['topic']].append(update)
    with serve(executable) as api:
        for key, updates in by_topic.items():
            detail = api('topics/' + key)
            topic = detail['topic']
            checked = span_choices(topic, detail)
            for r in updates:
                i = r['index']
                if (topic['id'] != key or topic['subject'] != r['subject']
                        or topic['editions'][i] != r['current']
                        or i not in {int(j) for j in detail['elective_scans']}
                        or (i in checked) != bool(r['current'].get('diagnostic_questions'))
                        or detail['practice_pages'].count(i) != int(i in checked)
                        or i in detail['practice_sections']):
                    raise ValueError(f'{key}: stale reference or unexpected page selector at {i}')
    print(f'R789 · checked {sum(map(len, by_topic.values()))} entries across {len(by_topic)} topics')
    # Three question IDs recur in different chapters. Keep their learner histories independent.
    exercise(executable, 'R789', cases, bank, extra_books=[r for r, _, _ in cases],
             owner_key=lambda row: row['id'])


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
