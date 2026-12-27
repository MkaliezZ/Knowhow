"""Inspect the R785 reading links and exercise the matching chapter pairs across a restart."""
import argparse
from collections import Counter
from pathlib import Path
import re

from check_r689_sessions import serve
from check_r745_sessions import ROOT, exercise, read
from page_reference import has_page
from r761_placements import before_r785, journal_r785


BATCH = ROOT / 'handoff/R785'
COUNTS = {'chemistry': 29, 'biology': 27, 'geography': 6, 'physics': 2}


def chapter(entry):
    return entry['name'], entry['volume'], entry.get('chapter')


def practice(topic, row, chapters):
    """Choose the workbook pair first. Resolve shared chapter names without changing its page."""
    reading = row['current']
    peers = [ed for ed in topic['editions'] if chapter(ed)[:2] == chapter(reading)[:2]
             and ed.get('diagnostic_questions') and has_page(ed)]

    def rank(ed):
        page = int(re.search(r'第\s*(\d+)\s*页', ed['location'])[1])
        return (ed['reference'] == reading['reference'], page == row['printed'],
                row['chapter'] in ed['chapter'], -abs(page - row['printed']), -len(ed['chapter']))

    selected = max(peers, key=rank)
    if chapters[chapter(selected)] == 1:
        return selected
    # Some open books use the same section label for more than one question pool.
    for alias in peers:
        if (chapters[chapter(alias)] == 1 and all(alias.get(k) == selected.get(k)
                for k in ('reference', 'grade', 'grade_range', 'diagnostic_questions'))):
            return alias
    raise ValueError(f"{topic['id']}: ambiguous chapter for the selected pair")


def records():
    updates = read(BATCH / 'locations.json')
    journal = journal_r785()
    if (Counter(r['stem'] for r in updates) != COUNTS
            or len({r['topic'] for r in updates} | {journal['topic']}) != 65):
        raise ValueError('Expected 64 distinct reading updates and V055')
    cases, bank = [], {}
    for stem in COUNTS:
        pack = read(ROOT / f'content/subjects/{stem}.json')
        topics = {t['id']: t for t in pack['topics']}
        chapters = Counter(chapter(e) for t in topics.values() for e in t['editions'])
        rows = [r for r in updates if r['stem'] == stem]
        if stem == 'geography':
            rows.append(journal)
        wanted = set()
        for r in rows:
            key, index, reading = r['topic'], r['index'], r['current']
            topic = topics[key]
            old = before_r785(topic)
            if (topic['title'] != r['title'] or topic['subject'] != r['subject']
                    or reading != topic['editions'][index] or not has_page(reading)):
                raise ValueError(f'{key}: stale reading entry {index}')
            if r is journal:
                book = reading
                standards = read(ROOT / 'content/standards/geography.json')['moe-senior-geography-2025']
                if (len(old) != index or topic['grade'] != 12 or chapters[chapter(book)] != 1
                        or journal['section'] != '高中选修4 · 环境保护 · 4.6'
                        or sum(s['section'] == journal['section'] and key in s['topics']
                               and set(book['diagnostic_questions']) <= set(s['questions'])
                               for s in standards) != 1):
                    raise ValueError('V055: expected one new pair in the original publication')
            else:
                if old[index] != r['previous'] or reading.get('diagnostic_questions'):
                    raise ValueError(f'{key}: changed previous or unpaired entry')
                book = practice(topic, r, chapters)
            grade = book['grade']
            if grade != reading['grade'] or book.get('grade_range', [grade, grade]) != [grade, grade]:
                raise ValueError(f'{key}: inconsistent edition grade')
            case = dict(book, id=r.get('id', key), topic=key, title=topic['title'],
                        subject=topic['subject'], topic_grade=topic['grade'], edition=book)
            cases.append((case, grade, topic['grade'] if grade != topic['grade'] else grade - 1))
            wanted.update(book['diagnostic_questions'])
        bank.update((q['id'], q) for q in pack['questions'] if q['id'] in wanted and not q.get('preview'))
    if len(bank) != 130 or len({chapter(r)[:2] for r, _, _ in cases}) != 14:
        raise ValueError('Expected 65 pairs from 14 volumes')
    for row, _, _ in cases:
        pair = [bank[q] for q in row['diagnostic_questions']]
        if ([q['topic'] for q in pair] != [row['topic']] * 2
                or [bool(q.get('transfer')) for q in pair] != [False, True]
                or (row['id'] == 'V055' and not all(q.get('textbook_only') for q in pair))):
            raise ValueError(f"{row['topic']}: incorrect practice pool")
    return cases, bank


def run(executable):
    cases, bank = records()
    updates = read(BATCH / 'locations.json')
    with serve(executable) as api:
        for r in updates + [journal_r785()]:
            key, index = r['topic'], r['index']
            detail = api('topics/' + key)
            topic = detail['topic']
            if (topic['id'] != key or topic['editions'][index] != r['current']
                    or index in detail['practice_pages'] or index in detail['practice_sections']):
                raise ValueError(f'{key}: stale book or unexpected exact-page selector at {index}')
    print(f'R785 · {len(updates)} reading updates and the new V055 journal entry')
    exercise(executable, 'R785', cases, bank, extra_books=[r for r, _, _ in cases])


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
