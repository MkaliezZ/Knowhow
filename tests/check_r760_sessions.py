"""Select the eleven R760 science chapters and resume each two-question session."""
import argparse
from pathlib import Path

from check_r745_sessions import ROOT, exercise, read
from page_reference import has_page, page_numbers


BATCH = ROOT / 'handoff/R760'
# Original entry and printed textbook page -> file leaf or platform image.
PAGES = {
    ('V147', 10): 17, ('V157', 14): 21, ('V161', 22): 27, ('V161', 54): 61,
    ('V162', 20): 26, ('V163', 70): 75, ('V164', 31): 36, ('V164', 55): 60,
    ('V166', 7): 12, ('V166', 63): 68, ('V168', 59): 65,
}


def records():
    rows = read(BATCH / 'pages.json')
    pending = {r['id']: r for r in read(ROOT / 'handoff/R754/remaining.json')}
    if (len(pending) != 194 or len(rows) != 11
            or {(r['id'], r['printed']) for r in rows} != PAGES.keys()):
        raise ValueError('Expected 194 original gaps and eleven distinct R760 placements')
    pack = read(ROOT / 'content/subjects/science.json')
    topics = {t['id']: t for t in pack['topics']}
    bank = {q['id']: q for q in pack['questions'] if '.r760-' in q['id']}
    clauses = read(ROOT / 'content/standards/science.json')['moe-science-2025']
    wanted = {q for r in rows for q in r['questions']}
    if len(wanted) != 22 or wanted != bank.keys():
        raise ValueError('Missing, repeated or unexpected R760 science questions')

    cases = []
    for row in rows:
        source, page, key = row['id'], row['printed'], row['topic']
        code = f'{source}-p{page}'
        gap = pending[source]
        grade = {'V147': 2, 'V157': 9}.get(source, 4)
        main = 8 if source == 'V157' else grade
        topic = topics[key]
        book = topic['editions'][row['index']]
        # V157 leads from the grade-six prerequisite to a distinct grade-eight
        # topic. The new textbook chapter itself is selectable in grade nine.
        if source == 'V157':
            edge, = [e for e in read(BATCH / 'links.json')
                     if (e['prerequisite'], e['unlocks']) == (gap['topic'], key)]
            if topics[gap['topic']]['grade'] != 6 or pack['links'].count(edge) != 1:
                raise ValueError('V157: missing wheel-and-axle progression')
        elif gap['topic'] != key:
            raise ValueError(f'{code}: incorrect topic')
        if (gap['kind'] != 'standard' or gap['edition'] == book['name']
                or row['subject'] != '科学' or topic['subject'] != '科学'
                or (topic['grade'], row['topic_grade'], book['grade'], row['grade']) != (main, main, grade, grade)
                or topic['title'] != row['title']
                or any(book[k] != row[k] for k in ('name', 'volume', 'unit', 'chapter', 'location', 'reference', 'reader'))):
            raise ValueError(f'{code}: wrong grade or textbook chapter')
        leaf = PAGES[source, page]
        suffix = {'PDF': f'#page={leaf}', '平台原图': f'/transcode/image/{leaf}.jpg'}[row['format']]
        if (row['leaf'] != leaf or not has_page(book) or not book['reference'].endswith(suffix)
                or page_numbers(book)[0] != str(page)):
            raise ValueError(f'{code}: wrong printed page or source file')
        pair = [f'{key}.r760-p{page}-{mode}' for mode in ('basic', 'transfer')]
        if (pair != row['questions'] or pair != book['diagnostic_questions']
                or any(bank[q]['topic'] != key or bank[q].get('preview') or not bank[q].get('textbook_only')
                       for q in pair)
                or [bool(bank[q].get('transfer')) for q in pair] != [False, True]):
            raise ValueError(f'{code}: wrong chapter pool or question order')
        clause, = [s for s in clauses if s['section'] == row['section']]
        if (row['standard'] != 'moe-science-2025' or topic['source'] != row['standard']
                or key not in clause['topics'] or not set(pair) <= set(clause['questions'])):
            raise ValueError(f'{code}: pair lacks a shared curriculum entry')
        cases.append((dict(row, id=code, edition=book), grade, grade - 1))
    return cases, bank


def run(executable):
    cases, bank = records()
    # exercise checks the exact CLI gap set, rejects other grades, saves after
    # the basic item, restarts the server, grades transfer and checks SQLite.
    exercise(executable, 'R760', cases, bank, extra_books=[row for row, _, _ in cases])


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
