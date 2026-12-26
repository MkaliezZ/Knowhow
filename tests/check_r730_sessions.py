"""Start all R730 unit selections and finish grade-nine pairs across a real service restart."""
import argparse
from collections import Counter
from contextlib import closing, nullcontext
import json
from pathlib import Path
import runpy
import sqlite3
import tempfile
from unittest.mock import patch
from urllib.parse import urlencode

from archive_placements import before_r742
from check_r689_sessions import serve
from check_r692_sessions import ROOT, read
from check_r718_sessions import exclude
from check_r727_sessions import selection
from check_r728_sessions import submit
from check_r729_sessions import reject

BATCH = ROOT / 'handoff/R730'


def records():
    # catalog joins both R726 placement tables to the immutable R729 selectors
    # and applies the R730 chapter-opening correction before selection.
    original, _, _, targets = runpy.run_path(str(BATCH / 'build.py'))['catalog']()
    pages = {}
    for code, row in targets.items():
        grade = int(original[code][2])
        if row['mode'] != 'page' or not row['basic'] or not row['transfer']:
            raise ValueError(f'{code}: incomplete page')
        prior = pages.setdefault(row['id'], (code, grade, row))
        if prior[1:] != (grade, row):
            raise ValueError(f'{code}: conflicting entries for {row["id"]}')
    ninth = Counter(original[code][1] for code, grade, _ in pages.values() if grade == 9)
    if len(targets) != 741 or len(pages) != 740 or ninth != {'数学': 126, '英语': 68}:
        raise ValueError(f'Unexpected unit coverage: {len(targets)} groups, {len(pages)} pages, {ninth}')
    wanted = {qid for _, _, row in pages.values() for qid in row['basic'] + row['transfer']}
    bank = {}
    books = ROOT / 'content/subjects'
    for path in [ROOT / 'content/curriculum.json', books / 'math.json', *sorted(books.glob('english*.json'))]:
        for q in read(path)['questions']:
            if q['id'] in wanted:
                if q['id'] in bank or q.get('preview'):
                    raise ValueError(q['id'])
                bank[q['id']] = q
    for code, _, row in pages.values():
        for mode in ('basic', 'transfer'):
            for qid in row[mode]:
                if bank[qid]['topic'] != row['topic'] or bool(bank[qid].get('transfer')) != (mode == 'transfer'):
                    raise ValueError(f'{code}: unexpected {mode} question {qid}')
    return pages.values(), bank


def check_correction(api, base, row, index, page):
    change = read(BATCH / 'changes.json')['M1136']
    old = change['before']['chapter']
    if (row['id'] != change['id'] or page['topic'] != change['topic'] or index != change['index']
            or row['printed'] or row['ordinal'] != '1' or row['image'] != '8'
            or '章首列车图' not in page['chapter'] or '无页脚' not in row['location']
            or '第1页' not in old or old == page['chapter']):
        raise ValueError('M1136: missing unnumbered chapter-opening notice')
    scope = dict(subject='数学', band='初中', grade=9, edition=page['edition'],
                 volume=page['volume'], unit=page['chapter'], q=row['title'])
    matches = api('topics?' + urlencode(scope))
    if matches['total'] != 1 or matches['items'][0]['id'] != page['topic']:
        raise ValueError('M1136: corrected chapter is not searchable')
    exclude(api, scope, unit=old)
    reject(api, base, 'M1136', page=dict(page, chapter=old))


def resolve(api, code, grade, row):
    detail = api('topics/' + row['topic'])
    topic = detail['topic']
    if topic['id'] != row['topic'] or topic['grade'] != row['main']:
        raise ValueError(f'{code}: inconsistent topic or main grade')
    pool = sorted(row['basic'] + row['transfer'])
    # Compare M1549 to its archived note, then send the live edition to the API.
    archived = before_r742(topic['id'], topic['editions'])
    matches = []
    for index in detail['practice_pages']:
        book = archived[index]
        year = book.get('grade') or topic['grade']
        low, high = book.get('grade_range') or (year, year)
        if (low <= grade <= high and book['name'] == row['edition']
                and all(book.get(k) == row[k] for k in ('unit', 'volume', 'chapter', 'location', 'reference'))
                and sorted(book['diagnostic_questions']) == pool):
            matches.append((index, topic['editions'][index]))
    if len(matches) != 1 or matches[0][0] in detail['practice_sections']:
        raise ValueError(f'{code}: {len(matches)} matching pages or ambiguous section')
    index, book = matches[0]
    return index, selection(row['topic'], grade, book)


def run(executable):
    pages, bank = records()
    started, pending = {}, {}
    with tempfile.TemporaryDirectory() as directory, patch('check_r689_sessions.tempfile') as storage:
        storage.TemporaryDirectory.side_effect = lambda: nullcontext(directory)
        with serve(executable) as api:
            learner = api('learners', nickname='R730 同单元选练')['id']
            base = f'learners/{learner}/diagnoses'
            for code, grade, row in pages:
                index, page = resolve(api, code, grade, row)
                if code == 'M1136':
                    check_correction(api, base, row, index, page)
                session = api(base, page=page, budget=2)
                item, report = session['next'], session['report']
                if (not item or item['topic'] != page['topic'] or item['id'] not in row['basic']
                        or report['answered'] != 0 or report['budget'] != 2 or report['focus'] != [page['topic']]
                        or item['prompt'] != bank[item['id']]['prompt'] or session['id'] in started):
                    raise ValueError(f'{code}: incorrect first question or session')
                started[session['id']] = code, page
                if grade == 9:
                    url = base + '/' + session['id']
                    paused = submit(api, code, url, session, page, bank, 0)
                    pending[code] = url, paused, page

        # Compare every saved pool, including alternatives not selected on this run.
        if len(pending) != 194 or 'M1136' not in pending:
            raise ValueError('Incomplete grade-nine coverage')
        db = Path(directory) / 'qa.sqlite'
        with closing(sqlite3.connect(db.as_uri() + '?mode=ro', uri=True)) as conn:
            rows = conn.execute('SELECT id, body FROM diagnosis WHERE learner_id = ?', (learner,))
            for sid, body in rows:
                if sid not in started:
                    raise ValueError('Unexpected diagnosis, possibly created for a stale chapter')
                code, page = started.pop(sid)
                pools = json.loads(body)['chapter_questions']
                key = page['topic']
                if set(pools) != {key} or sorted(pools[key]) != sorted(page['diagnostic_questions']):
                    raise ValueError(f'{code}: saved pool differs from selected page')
            if started:
                raise ValueError(f'Missing {len(started)} saved sessions')

        with serve(executable) as api:
            for code, (url, paused, page) in pending.items():
                finished = submit(api, code, url, paused, page, bank, 1)
                report, key = finished['report'], page['topic']
                if (finished['next'] is not None or report['answered'] != 2 or report['focus'] != [key]
                        or report['topics'][key] != 'demonstrated' or api(url) != finished):
                    raise ValueError(f'{code}: incorrect report after restart')
    print('R730 OK · 741 groups, 740 distinct page starts and saved pools, M1136 stale chapter rejected, '
          '194 grade-nine resumptions after restart, 388 graded answers')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
