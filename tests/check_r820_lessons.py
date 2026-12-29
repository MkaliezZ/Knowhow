"""Verify R820 lesson links and the original exercise permissions with an optional live server."""
import argparse
from collections import Counter
from pathlib import Path

from check_r689_sessions import ROOT, serve
from check_r692_sessions import read
from check_r727_sessions import selection
from check_r728_sessions import submit
from check_r729_sessions import reject
from page_reference import has_page

BOOKS = ROOT / 'content/textbooks'
HERE = ROOT / 'handoff/R820'


def check(ok, label):
    if not ok:
        raise ValueError(label)


def practice_index(topics, shared):
    """Reconstruct the existing page permissions without consulting either lesson index."""
    pages = {name: read(BOOKS / (name + '-pages.json'))
             for stem in ('biology', 'chemistry', 'physics', 'geography')
             for name in (stem, stem + '-senior')}
    core = read(BOOKS / 'core-pages.json')
    science = read(BOOKS / 'science-pages.json')
    checked = set()
    for name in ('book-spans', 'open-readings', 'field-readings', 'geography-electives'):
        for tid, group in read(BOOKS / (name + '.json')).items():
            if tid in topics:
                for key, row in group.items():
                    check(row['previous'] == topics[tid]['editions'][int(key)], (tid, key))
                    checked.add((tid, int(key)))
    result = {}
    for tid, topic in topics.items():
        stem = tid.split('.')[0]
        result[tid] = []
        for i, e in enumerate(topic['editions']):
            if not (e.get('unit') and e.get('chapter') and e.get('diagnostic_questions')):
                continue
            ref = e.get('reference')
            grade = e.get('grade', topic['grade'])
            if stem == 'science':
                eligible = ((tid, i) in checked or (tid in shared and ref in core['science'])
                            or (has_page(e) and (ref in science or e['name'] == 'Knowhow 义教科学课标补充')))
            else:
                book = pages[stem + ('-senior' if grade >= 10 else '')]
                if stem == 'physics' and tid in shared and grade < 10:
                    book = core['physics']
                eligible = has_page(e) and (ref in book or (tid, i) in checked)
            if eligible:
                result[tid].append(i)
    return result


def records():
    ranges = read(BOOKS / 'reading-ranges.json')
    prior = read(BOOKS / 'lesson-notes.json')
    companions = {(r['topic'], r['index']): r for r in read(HERE / 'companions.json')}
    practice = {(r['topic'], r['index']): r for r in read(HERE / 'practice.json')}
    check(len(companions) == 8, 'Expected eight physics and chemistry companion readings')
    check(len(practice) == 15, 'Expected fifteen physics and chemistry exercise registrations')
    topics, bank, shared = {}, {}, set()
    for stem in ('curriculum', 'subjects/biology', 'subjects/physics', 'subjects/chemistry',
                 'subjects/geography', 'subjects/science'):
        data = read(ROOT / 'content' / (stem + '.json'))
        for topic in data['topics']:
            key = topic['id']
            if key in ranges:
                check(key not in topics, key)
                topics[key] = topic
                if stem == 'curriculum':
                    shared.add(key)
        bank.update((q['id'], q) for q in data['questions']
                    if q['topic'] in ranges and not q.get('preview'))
    check(topics.keys() == ranges.keys(), 'Unknown topic in reading-ranges.json')
    # Two science platform readers and one scan were already verified. Three
    # other pairs cite cross-subject PDFs without a page-practice registration.
    active = practice_index(topics, shared)
    counts, pairs, siblings = Counter(), Counter(), 0
    for tid, group in ranges.items():
        topic = topics[tid]
        check(group and not group.keys() & prior.get(tid, {}).keys(), tid)
        editions = topic['editions']
        for key, item in group.items():
            i = int(key)
            label = f'{tid}/{key}'
            check(0 <= i < len(editions) and str(i) == key, label)
            entry = editions[i]
            check(entry == item['previous'] and item['title'].strip(), label)
            links = item['links']
            check(len({r['url'] for r in links}) == len(links) >= 2 and
                  all(r['url'].startswith('https://') and r['label'].strip() for r in links), label)
            ids = entry.get('diagnostic_questions', [])
            counts[topic['subject'] if ids else '只读'] += 1
            if (tid, i) in companions or (tid, i) in practice:
                extra = (practice if ids else companions)[tid, i]
                check(topic['subject'] in ('物理', '化学') and item['note'] == extra['note'], label)
                check([s['url'] for s in links] == [p['url'] for p in extra['pages']], label)
                if ids:
                    first = extra['pages'][0]
                    check(i in active[tid] and ids == extra['questions'] and entry['volume'] == extra['volume']
                          and entry['reference'] in (first['url'], first['scan']), label)
            if ids:
                check(len(ids) == 2, label)
                for step, qid in enumerate(ids):
                    q = bank[qid]
                    check(q['topic'] == tid and bool(q.get('transfer')) == bool(step), qid)
                if topic['subject'] == '科学':
                    pairs[i in active[tid]] += 1
            siblings += sum(j != i and editions[j].get('reference') == entry['reference'] for j in active[tid])
    check(all(str(i) in ranges.get(tid, {}) for tid, i in companions.keys() | practice.keys()), 'Missing reading')
    check(counts == {'只读': 1068, '科学': 6, '物理': 10, '化学': 5}, counts)
    check(pairs == {True: 3, False: 3} and siblings > 0, (pairs, siblings))
    print(f'R820 review OK · {len(topics)} topics · {sum(counts.values())} readings · '
          f'{siblings} same-reference exercise registrations')
    return ranges, prior, topics, bank, active, companions


def companion_sessions(api, base):
    """The print counterpart must not turn a web citation into an exercise page."""
    index = read(BOOKS / 'companion-pages.json')
    station = 'geography.field-station-id-map-position-photo-and-field-book-link'
    for tid, group in index.items():
        result = api('topics/' + tid)
        topic = result['topic']
        expected = {i: {k: v for k, v in row.items() if k != 'previous'}
                    for i, row in group.items()}
        check(result.get('lesson_readings') == expected, tid)
        check(result['practice_pages'] == ([1] if tid == station else []), tid)
        check(result['practice_sections'] == [], tid)
        for key, row in group.items():
            entry = topic['editions'][int(key)]
            check(entry == row['previous'], (tid, key))
            if not entry.get('diagnostic_questions'):
                ids = next(e['diagnostic_questions'] for e in topic['editions']
                           if e.get('diagnostic_questions'))
                entry = dict(entry, diagnostic_questions=ids)
            request = selection(tid, entry.get('grade', topic['grade']), entry)
            reject(api, base, tid, section=request)
            reject(api, base, tid, page=request)
            for link in row['links']:
                reject(api, base, tid, page=dict(request, reference=link['url']))
    print('R821 live OK · 5 registrations · 7 reading links cannot create page sessions')


def live(executable, ranges, prior, topics, bank, active, companions):
    with serve(executable) as api:
        owner = api('learners', nickname='R820 跨页阅读')['id']
        base = f'learners/{owner}/diagnoses'
        companion_sessions(api, base)
        for tid, group in ranges.items():
            detail = api('topics/' + tid)
            expected = {k: {f: row[f] for f in ('title', 'note', 'links')}
                        for k, row in (prior.get(tid, {}) | group).items()}
            # Equality checks all labels and URLs in order and forbids leaking
            # previous or copying a lesson to another entry with the same URL.
            check(detail.get('lesson_readings') == expected, tid)
            check(detail['practice_sections'] == [], tid)
            topic = topics[tid]
            check(detail['practice_pages'] == active[tid], (tid, detail['practice_pages'], active[tid]))
            for i in active[tid]:
                check(detail['topic']['editions'][i] == topic['editions'][i], (tid, i))
            for key, row in group.items():
                i, e = int(key), row['previous']
                label = f'{tid}/{i}'
                check(detail['topic']['editions'][i] == e, label)
                if (tid, i) in companions:
                    # A valid pair from another chapter cannot be attached to the reading.
                    sibling = topic['editions'][active[tid][0]]
                    e = dict(e, diagnostic_questions=sibling['diagnostic_questions'])
                elif topic['subject'] != '科学' or not e.get('diagnostic_questions'):
                    continue
                choice = selection(tid, e.get('grade', topic['grade']), e)
                reject(api, base, label, section=choice)
                if i not in active[tid]:
                    reject(api, base, label, page=choice)
                    continue
                session = api(base, budget=2, page=choice)
                url = base + '/' + session['id']
                for step, qid in enumerate(choice['diagnostic_questions']):
                    check(session['next']['id'] == qid, label)
                    session = submit(api, label, url, session, choice, bank, step)
                check(session['next'] is None and session['report']['answered'] == 2, label)
    print('R820 live OK · 15 physics/chemistry pairs retained · 3 science pairs graded · '
          '3 PDF and 8 companion selections rejected')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', nargs='?', type=Path)
    args = parser.parse_args()
    reviewed = records()
    if args.executable:
        live(args.executable.resolve(), *reviewed)
