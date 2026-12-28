"""Replay senior chemistry and geography selectors, preserving external chapter pools."""
import argparse
from collections import Counter, defaultdict
from contextlib import closing, nullcontext
import json
from pathlib import Path
import re
import sqlite3
import tempfile
from unittest.mock import patch
from urllib.parse import urlsplit

from check_r689_sessions import serve
from verified_spans import span_choices
from check_r692_sessions import ROOT, read
from check_r727_sessions import selection
from check_r728_sessions import submit
from check_r729_sessions import check_entry, reject
from check_r731_sessions import saved
from check_r739_sessions import reject_answer, senior_book_pages
from check_r795_sessions import drawn
from page_reference import has_page


SUBJECTS = {'化学': 'chemistry', '地理': 'geography', '生物': 'biology'}
BOOKS = ROOT / 'content/textbooks'
PDF = 'https://jks-ai.bdfz.net/pdf/'
PRIOR = {
    '必修第二册': ('moodle.scnu.edu.cn', '07f7d663-a867-4eb6-ad39-03b55dbd4a65'),
    '选择性必修2 物质结构与性质': ('www.hxzxs.cn', 'b82cefe7-d631-4bde-baf9-352ca033cba4'),
    '选择性必修3 有机化学基础': ('www.hxzxs.cn', 'c561d8ee-7c06-4cb1-9a4d-e34036f02d53'),
}


def in_register(subject, entry):
    if subject == '地理' and any(s in entry['name'] for s in ('跨学科', '高中化学')):
        return False
    ref = entry['reference']
    return ref.startswith(PDF) or urlsplit(ref).hostname.endswith('.ykt.cbern.com.cn')


def records():
    """Determine the eligible set from both content packs, independently of the indexes."""
    topics, bank, placements = {}, {}, defaultdict(dict)
    references = defaultdict(dict)
    counts, grades, outside = Counter(), Counter(), Counter()
    chapters = defaultdict(lambda: defaultdict(set))
    plates, mirrors = set(), {}
    for name in ('curriculum', 'subjects/chemistry', 'subjects/geography'):
        pack = read(ROOT / 'content' / (name + '.json'))
        for t in pack['topics']:
            key, subject = t['id'], t['subject']
            if subject not in ('化学', '地理'):
                continue
            for i, e in enumerate(t['editions']):
                grade = e.get('grade', t['grade'])
                if grade < 10:
                    continue
                if (topics.setdefault(key, t) is not t or grade > 12 or e.get('grade_range')
                        or not e.get('chapter') or not e.get('unit')):
                    raise ValueError(f'{key}/{i}: duplicate topic or ambiguous placement')
                ids = e.get('diagnostic_questions', [])
                ref = e['reference']
                if in_register(subject, e):
                    uid = re.search(r'[0-9a-f-]{36}', ref + ' ' + e.get('reader', ''))[0]
                elif subject == '化学' and e['name'] == '人教版（2017课标）':
                    host, uid = PRIOR[e['volume']]
                    if ids or urlsplit(ref).hostname != host:
                        raise ValueError(f'{key}/{i}: unexpected mirror or exercise')
                    mirrors[ref] = (uid, int(re.match(r'第(\d+)页起', e['location'])[1]))
                else:
                    outside[subject, bool(ids)] += 1
                    chapters[subject, grade, e['name'], e['volume'], e['chapter']][key].update(ids)
                    continue
                leaf = int(re.search(r'(?:/image/|#page=)(\d+)', ref)[1])
                if (not has_page(e) or references[subject].setdefault(ref, (uid, leaf)) != (uid, leaf)
                        or e.get('band', '高中') != '高中' or len(set(ids)) != len(ids)):
                    raise ValueError(f'{key}/{i}: ambiguous page or duplicate question')
                if e['location'].startswith('卷末独立图版'):
                    if subject != '化学' or '元素周期表' not in e['location']:
                        raise ValueError(f'{key}/{i}: unexpected plate')
                    plates.add(ref)
                counts[subject, len(ids)] += 1
                if ids:
                    grades[subject, grade] += 1
                    placements[key][i] = grade
        for q in pack['questions']:
            if q['topic'] in topics and not q.get('preview'):
                if q['id'] in bank:
                    raise ValueError(q['id'])
                bank[q['id']] = q

    for subject, expected in [('化学', (19, 1300, 1615, 1011, 1377, 2722, 48)),
                              ('地理', (50, 741, 925, 696, 831, 1649, 51))]:
        refs = references[subject]
        keys = {k for k in placements if topics[k]['subject'] == subject}
        pairs = set()
        for key in keys:
            for i in placements[key]:
                ids = topics[key]['editions'][i]['diagnostic_questions']
                if (any(bank[q]['topic'] != key for q in ids)
                        or [bool(bank[q].get('transfer')) for q in ids] != [False, True] * (len(ids) // 2)):
                    raise ValueError(f'{key}/{i}: wrong topic or difficulty')
                pairs.update(zip(ids[::2], ids[1::2]))
        distinct = {q for pair in pairs for q in pair}
        actual = (len({u for u, _ in refs.values()}), len(set(refs.values())), len(refs),
                  len(keys), len(pairs), len(distinct), sum(bool(bank[q].get('figure')) for q in distinct))
        if actual != expected:
            raise ValueError(f'{subject}: unexpected book or question counts {actual}')
    routes = {scope: pools for scope, pools in chapters.items() if any(pools.values())}
    # An exact chapter label also matches six other topics at unit level. They
    # belong in the focus list, but cannot contribute to the exact chapter pool.
    for key, t in topics.items():
        for e in t['editions']:
            scope = (t['subject'], e.get('grade', t['grade']), e['name'], e['volume'], e.get('unit'))
            if scope in routes:
                routes[scope].setdefault(key, set())
    if (len(topics) != 1998 or len(plates) != 5 or len(mirrors) != 27
            or counts != {('化学', 0): 449, ('化学', 2): 1436, ('化学', 4): 1, ('地理', 0): 231, ('地理', 2): 896}
            or grades != {('化学', 10): 315, ('化学', 11): 775, ('化学', 12): 347,
                          ('地理', 10): 291, ('地理', 11): 578, ('地理', 12): 27}
            or outside != {('化学', True): 234, ('化学', False): 120, ('地理', True): 712, ('地理', False): 322}
            or Counter(scope[0] for scope in routes) != {'化学': 205, '地理': 682}):
        raise ValueError(f'Unexpected coverage {counts}, {grades}, {outside}')
    return topics, placements, bank, references, plates, routes, mirrors


def indexes(references, plates, mirrors):
    result = {}
    for subject, refs in references.items():
        pages = senior_book_pages(subject)
        junior = read(BOOKS / (SUBJECTS[subject] + '-pages.json'))
        if pages.keys() != refs.keys() or junior.keys() & pages.keys():
            raise ValueError(f'{subject}: outside or mixed-grade links in the index')
        originals = {pos for ref, pos in refs.items() if ref not in mirrors}
        for ref, (uid, leaf) in refs.items():
            page = pages[ref]
            if ref in mirrors:
                scan = page['scan']
                if (not page.get('note') or uid not in scan or not page.get('url')
                        or (uid, page['printed']) != mirrors[ref]
                        or (uid, leaf) not in originals):
                    raise ValueError(f'{ref}: mirror not paired with the original book page')
            if (page['printed'] < 0 or (page['printed'] == 0) != (ref in plates)
                    or page.get('note', '').startswith('卷末独立图版') != (ref in plates)
                    or (page['pdf'], page['url']) not in ((None, None), (leaf, f'{PDF}{uid}#page={leaf}'))
                    or (ref.startswith(PDF) and page['url'] != ref)
                    or (page.get('scan') and not page['scan'].endswith(f'/image/{leaf}.jpg'))):
                raise ValueError(f'{ref}: wrong file page, scan or unnumbered plate')
        result[subject] = junior, pages
    return result


# Later supplements may supply a volume for a scan. The original subject map
# and exact registration used to select the exercise must still match R800.
VOLUMES = {
    ref: dict(printed=printed, pdf=pdf, url=f'{url}#page={pdf}')
    for url, pages in read(BOOKS / 'volume-links.json').items()
    for ref, printed, pdf in pages
}


def verify_topic(api, base, t, indices, books):
    key, subject = t['id'], t['subject']
    field = SUBJECTS[subject] + '_pages'
    detail = api('topics/' + key)
    expected, active = {}, []
    direct = span_choices(t, detail)
    valid = [selection(key, g, t['editions'][i]) for i, g in indices.items()]
    aliases = 0
    for i, e in enumerate(t['editions']):
        grade = e.get('grade', t['grade'])
        page = books[grade >= 10].get(e['reference'])
        if page:
            expected[str(i)] = page
            if e.get('diagnostic_questions'):
                active.append(i)
        elif i in direct:
            active.append(i)
        if grade < 10 or i in indices:
            continue
        code = f'{key}/{i}'
        choice = selection(key, grade, dict(e, reference=e.get('reference') or '',
                                            diagnostic_questions=e.get('diagnostic_questions', [])))
        requested = choice if i not in direct else dict(choice, diagnostic_questions=choice['diagnostic_questions'][::-1])
        reject(api, base, code, page=requested)
        reject(api, base, code, section=choice)
        if page:
            # Some citations are identical to a paired entry except for its question list.
            # The exact paired request is a positive case. Reordered IDs must still fail.
            same = [p for p in valid if all(p[f] == choice[f] for f in ('grade', 'edition', 'volume'))]
            for ids in sorted({tuple(p['diagnostic_questions']) for p in (same or valid[:1])}):
                forged = dict(choice, diagnostic_questions=list(ids))
                if forged in valid:
                    aliases += 1
                    forged['diagnostic_questions'].reverse()
                reject(api, base, code, page=forged)
    volumes = {i: VOLUMES[t['editions'][int(i)]['reference']] for i, page in expected.items()
               if not page.get('pdf') and t['editions'][int(i)]['reference'] in VOLUMES}
    if (detail.get(field, {}) != expected or detail['practice_pages'] != active or detail['practice_sections']
            or detail.get('volume_pages', {}) != volumes
            or any(k.endswith('_pages') and k not in
                   (field, 'practice_pages', 'volume_pages', 'standard_pages') for k in detail)
            or any(detail['topic'][k] != t[k] for k in ('id', 'grade', 'subject', 'editions'))):
        raise ValueError(f'{key}: wrong page map or public selectors')
    return aliases


def verify_chapters(api, base, routes, directory):
    # A published chapter can also be a unit label for another topic. Check the exact
    # saved chapter pools, not a guess from the first topic the service chooses.
    with closing(sqlite3.connect((Path(directory) / 'qa.sqlite').as_uri() + '?mode=ro', uri=True)) as db:
        for (subject, grade, name, volume, chapter), groups in routes.items():
            scope = dict(subject=subject, grade=grade, edition=name, volume=volume, unit=chapter)
            first = api(base, scope=scope, budget=2)
            raw, = db.execute('SELECT body FROM diagnosis WHERE id = ?', (first['id'],)).fetchone()
            expected = {key: sorted(ids) for key, ids in groups.items() if ids}
            item = first['next']
            if (json.loads(raw)['chapter_questions'] != expected or set(first['report']['focus']) != groups.keys()
                    or not item or item['topic'] in expected and item['id'] not in expected[item['topic']]):
                raise ValueError(f'{scope}: outside chapter lost its own question pool')


def exercise(executable, name, topics, placements, bank, books, routes):
    """Exercise all exact selectors, then replay stored sessions and chapter pools."""
    sessions, aliases = {}, 0
    with tempfile.TemporaryDirectory() as directory, patch('check_r689_sessions.tempfile') as storage:
        storage.TemporaryDirectory.side_effect = lambda: nullcontext(directory)
        with serve(executable) as api:
            owner = api('learners', nickname=name)['id']
            base = f'learners/{owner}/diagnoses'
            for key, topic in topics.items():
                junior, senior = books[topic['subject']]
                aliases += verify_topic(api, base, topic, placements[key], (junior, senior))
                for i, grade in placements[key].items():
                    entry = topic['editions'][i]
                    code = f'{key}/{i} grade {grade}'
                    choice = selection(key, grade, entry)
                    page = senior[entry['reference']]
                    for link in {page['url'], page.get('scan'), entry.get('reader')} - {None, entry['reference']}:
                        reject(api, base, code, page=dict(choice, reference=link))
                    ids = choice['diagnostic_questions']
                    if len(ids) == 4:
                        for partial in (ids[:2], ids[2:], ids[::-1]):
                            reject(api, base, code, page=dict(choice, diagnostic_questions=partial))
                    wrong = topic['grade'] if grade != topic['grade'] else 9
                    first = check_entry(api, base, code, 'page', choice, i, entry, wrong)
                    if grade == 12:
                        reject(api, base, code, page=dict(choice, grade=13))
                    sid = first['id']
                    url = base + '/' + sid
                    basic = drawn(code, first, choice, bank, False)
                    reject_answer(api, url, first, bank[ids[1]])
                    paused = submit(api, code, url, first, choice, bank, 0)
                    drawn(code, paused, choice, bank, True)
                    if sid in sessions or paused['id'] != sid:
                        raise ValueError(f'{code}: reused or switched session')
                    sessions[sid] = code, owner, choice, paused, {basic}
        saved(directory, sessions)
        with serve(executable) as api:
            for sid, (code, learner, choice, paused, answers) in sessions.items():
                url = f'learners/{learner}/diagnoses/{sid}'
                final = submit(api, code, url, paused, choice, bank, 1)
                report, key = final['report'], choice['topic']
                if (final['id'] != sid or final['next'] is not None or report['answered'] != 2
                        or report['focus'] != [key] or report['topics'][key] != 'demonstrated'
                        or api(url) != final):
                    raise ValueError(f'{code}: incorrect report after restart')
                answers.add(paused['next']['id'])
            saved(directory, sessions)
            verify_chapters(api, base, routes, directory)
    return len(sessions), aliases


def run(executable):
    topics, placements, bank, refs, plates, routes, mirrors = records()
    books = indexes(refs, plates, mirrors)
    sessions, aliases = exercise(executable, 'R800 高中化学与地理按页选练', topics, placements, bank, books, routes)
    if (sessions, aliases) != (2333, 6):
        raise ValueError(f'Unexpected placement or shared-selector total: {sessions}, {aliases}')
    print(f'R800 OK · 1437 chemistry, 896 geography · {sessions} resumed sessions, '
          f'{2 * sessions} graded answers and {len(routes)} external chapters')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
