"""Check R759's six alternate pairs, five Mobile CSP readers and SQLite recovery."""
import argparse
from contextlib import nullcontext
from pathlib import Path
import tempfile
from unittest.mock import patch
from urllib.parse import urlencode

from check_r689_sessions import serve
from check_r718_sessions import exclude
from check_r728_sessions import submit
from check_r731_sessions import saved
from check_r740_sessions import start
from check_r745_sessions import CURRENT_GAPS, ROOT, check_coverage, page_records, read
from check_r770_sessions import before_r770
from page_reference import has_page
from r761_placements import before_r775, before_r788


BATCH = ROOT / 'handoff/R759'
SUBJECTS = {'地理': 'geography', '生物': 'biology'}
# Book page, PDF leaf, grade, standard page.
PAGES = {
    'V048': (1, 3, 12, 21), 'V049': (2, 4, 12, 22),
    'V129': (12, 12, 10, 76), 'V140': (10, 10, 11, 75),
    'V145': (14, 14, 11, 75), 'V146': (4, 1, 11, 30),
}
MOBILE = {'V012', 'V013', 'V014', 'V015', 'V016'}
PEER = 'biology.biotech-dna-identification-evidence-in-finished-records'
PAPER = 'https://pmc-oa-opendata.s3.amazonaws.com/PMC11748555.1/PMC11748555.1.pdf#page=10'
FIGURE = 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11748555/figure/Fig3/'


def records():
    rows = read(BATCH / 'alternates.json')
    pending = {r['id']: r for r in read(ROOT / 'handoff/R754/remaining.json')}
    if len(rows) != 6 or {r['id'] for r in rows} != PAGES.keys():
        raise ValueError('Expected all six R759 alternate pairs')
    books, printed = {}, {}
    standards = {s: read(ROOT / 'content/standards' / (stem + '.json')) for s, stem in SUBJECTS.items()}
    for row in rows:
        code = row['id']
        gap, src, proof = pending[code], row['sources'][0], row['standard_sources'][0]
        page, leaf, grade, standard_page = PAGES[code]
        if ((row['name'], row['volume']) == (gap['edition'], gap['volume'])
                or (row['printed'], row['leaf'], row['grade'], row['end_grade'], row['topic_grade'])
                != (page, leaf, grade, grade, grade)
                or (src['printed'], src['pdf'], src['url']) != (page, leaf, row['reference'])
                or not row['reference'].endswith(f'#page={leaf}')
                or row['new'] is not (code not in {'V140', 'V145'})):
            raise ValueError(f'{code}: wrong alternate, grade, PDF or question origin')
        clause, = [c for c in standards[row['subject']][row['standard']] if c['section'] == row['section']]
        if (clause.get('preparation_only') or standard_page not in clause['printed_pages']
                or proof['printed'] != standard_page or proof['url'] != clause['reference']
                or not proof['url'].endswith(f"#page={proof['pdf']}")):
            raise ValueError(f'{code}: wrong curriculum page')
        books[code] = dict(gap, edition=row['name'], volume=row['volume'])
        printed[code] = page

    # V140 keeps the existing ordinary pair. V145 reuses a textbook-only pair.
    cases, bank = page_records(rows, books, printed, SUBJECTS, {'V140'}, 6)
    if len({(r['subject'], r['name'], r['volume']) for r in rows if r['id'] != 'V140'}) != 5:
        raise ValueError('Expected five additional volumes besides the existing V140 paper')
    mobile = read(BATCH / 'mobile.json')['checks']
    if (len(mobile) != 5 or {r['id'] for r in mobile} != MOBILE
            or len({r['original']['reader'] for r in mobile}) != 4):
        raise ValueError('Expected five Mobile CSP entries in four web lessons')
    return rows, cases, bank, mobile, pending


def search(api, scope, *keys):
    result = api('topics?' + urlencode(scope))
    if result['total'] != len(keys) or {t['id'] for t in result['items']} != set(keys):
        raise ValueError(f'Wrong search result for {scope}')


def scope_for(topic, book):
    return dict(subject=topic['subject'], grade=book['grade'], edition=book['name'],
                volume=book['volume'], unit=book['chapter'])


def check_mobile(api, mobile, pending):
    current = {r['id']: r for r in read(ROOT / 'handoff/R767/mobile.json')['checks']}
    for row in mobile:
        code, key, original = row['id'], row['topic'], row['original']
        gap = pending[code]
        pair = [key + '.q1', key + '.q2']
        if (original['questions'] != ([] if code in ('V014', 'V015') else pair)
                or current[code]['topic'] != key or current[code]['original']['url'] != original['url']
                or current[code]['questions'] != pair):
            raise ValueError(f'{code}: unexpected change to the R759 Mobile CSP archive or R767 pair')
        topic = api('topics/' + key)['topic']
        book, = [e for e in before_r775(code, topic)
                 if (e['name'], e['volume']) == (gap['edition'], gap['volume'])]
        if (gap['topic'] != key or (topic['id'], topic['subject'], topic['grade']) != (key, '信息科技', 12)
                or book['grade'] != 12 or row['grade'] != 12 or has_page(book)
                or book['reference'] != gap['reference'] or book['reference'] != original['url']
                or book['reader'] != original['reader'] or book['reader'] != book['reference'] + '#learning-activities'
                or not book['chapter'].startswith(original['chapter'])
                or book.get('diagnostic_questions') != pair):
            raise ValueError(f'{code}: stale Mobile CSP reader, grade, chapter or pool')
        # Two entries share the TinyDB page. Qualify the chapter by the topic title.
        scope = dict(scope_for(topic, book), q=topic['title'])
        search(api, scope, key)
        exclude(api, scope, grade=11)


def check_paper(api, topic, paper, gap):
    if paper['reference'] != PAPER or paper['reader'] != FIGURE:
        raise ValueError('V140: expected the full PDF and the figure reader')
    other = api('topics/' + PEER)['topic']
    peer, = [e for e in other['editions'] if e.get('reference') == PAPER]
    if (peer['reader'] != FIGURE or peer['unit'] != paper['unit'] or peer['chapter'] == paper['chapter']
            or peer['diagnostic_questions'] != [PEER + '.fruit-compare-reference-and-blank', PEER + '.q4']):
        raise ValueError('V140: wrong second chapter or question pool on the shared page')
    scope = scope_for(topic, paper)
    search(api, dict(scope, unit=paper['unit']), topic['id'], PEER)
    search(api, scope_for(other, peer), PEER)
    original = topic['editions'][0]
    prior = before_r770('V140', topic['id'], before_r788(topic)[0])
    archived, = [r for r in read(BATCH / 'biology.json') if r['id'] == 'V140']
    if (prior != archived['after'] or prior['reference'] != gap['reference']
            or prior['chapter'] != 'PCR Tests · What are PCR tests?'
            or prior.get('diagnostic_questions') or has_page(prior)):
        raise ValueError('V140: wrong unpaired public reading')
    scope = scope_for(topic, original)
    search(api, scope, topic['id'])
    exclude(api, scope, unit='PCR Tests · What do the results mean?')


def run(executable):
    rows, cases, bank, mobile, pending = records()
    gaps = check_coverage(executable, rows)
    if gaps != CURRENT_GAPS:
        raise ValueError(f'Expected {CURRENT_GAPS} original volume gaps, found {gaps}')
    sessions = {}
    with tempfile.TemporaryDirectory() as directory, patch('check_r689_sessions.tempfile') as storage:
        storage.TemporaryDirectory.side_effect = lambda: nullcontext(directory)
        with serve(executable) as api:
            check_mobile(api, mobile, pending)
            owners = {s: api('learners', nickname='R759 ' + s)['id'] for s in SUBJECTS}
            for row, grade, wrong in cases:
                code, book = row['id'], row['edition']
                topic = api('topics/' + row['topic'])['topic']
                if (topic['source'] != row['standard'] or topic['editions'][row['index']] != book
                        or book['reader'] != row['reader']):
                    raise ValueError(f'{code}: stale API standard, reader or placement index')
                if code == 'V140':
                    check_paper(api, topic, book, pending[code])
                exclude(api, scope_for(topic, book), grade=wrong)
                result = start(api, owners[row['subject']], row, grade, wrong, bank)
                sid = result[3]['id']
                if sid in sessions:
                    raise ValueError(f'Duplicate session {sid}')
                sessions[sid] = result
        saved(directory, sessions)
        with serve(executable) as api:
            for sid, (code, owner, choice, paused, answers) in sessions.items():
                url = f'learners/{owner}/diagnoses/{sid}'
                final = submit(api, code, url, paused, choice, bank, 1)
                report, key = final['report'], choice['topic']
                if (final['id'] != sid or final['next'] is not None or report['answered'] != 2
                        or report['focus'] != [key] or report['topics'][key] != 'demonstrated'
                        or api(url) != final):
                    raise ValueError(f'{code}: wrong final report after restart')
                answers.add(paused['next']['id'])
        saved(directory, sessions)
    if len(sessions) != 6 or set().union(*(s[-1] for s in sessions.values())) != bank.keys():
        raise ValueError('Incomplete R759 sessions or answers')
    print(f'R759 OK · {gaps} volume gaps, {len(mobile)} Mobile CSP readers, '
          f'{len(sessions)} resumed sessions, {len(bank)} graded answers')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
