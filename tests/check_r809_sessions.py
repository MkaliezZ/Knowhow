"""Check historical geography scans and resume every elective page, including V205."""
import argparse
from collections import Counter
from contextlib import nullcontext
from pathlib import Path
import re
import tempfile
from unittest.mock import patch

from check_r689_sessions import serve
from check_r692_sessions import ROOT, read
from check_r727_sessions import selection
from check_r728_sessions import submit
from check_r729_sessions import reject
from check_r731_sessions import saved

V205 = 'science.ephemeral-tide-repeat-record'
REGISTER = ROOT / 'content/textbooks/geography-electives.json'
ARCHIVE = ROOT / 'handoff/R789'


def inputs():
    """Derive the full selection from the subject files and the original image lists."""
    topics, bank, expected = {}, {}, {}
    books = {b['book']: b for b in read(ARCHIVE / 'originals.json')}
    changes = {(r['topic'], r['index']): r for r in read(ARCHIVE / 'changes.json')}
    pages = {(b, p['image']): {k: p[k] for k in ('image', 'url', 'printed', 'pdf', 'contents_page')}
             for b, book in books.items() for p in book['folios']}
    anchors, seen, questions, paired, readings = set(), set(), set(), Counter(), Counter()
    for stem in ('geography', 'science'):
        pack = read(ROOT / 'content/subjects' / (stem + '.json'))
        for t in pack['topics']:
            tid = t['id']
            for i, entry in enumerate(t['editions']):
                ref = entry.get('reference', '')
                if not ref.startswith(('https://geo.imnu.edu.cn/', 'https://www.dljs.net/uploads/allimg/rjxx')):
                    continue
                label = f'{tid}/{i}'
                changed = changes.pop((tid, i), None)
                before = changed['previous'] if changed else entry
                if changed and (changed['current'] != entry or changed['subject'] != t['subject']):
                    raise ValueError(f'{label}: placement changed since R789')
                if (topics.setdefault(tid, t) is not t or entry.get('grade') != 12 or entry.get('grade_range')
                        or (t['subject'] == '科学') != (tid == V205) or (tid == V205 and t['grade'] != 6)):
                    raise ValueError(f'{label}: wrong subject or grade')
                b = int(re.search(r'选修([1-7]) ', entry['volume'])[1])
                # V205 names an earlier, superseded image 60 in the prose, not a second reading.
                images = ([59] if tid == V205 else
                          list(map(int, re.search(r'电子书影第([0-9、]+)页', before['location'])[1].split('、'))))
                order = [pages[b, n] for n in images]
                first = order[0]
                url = books[b]['url'] + '#page=' + str(first['pdf']) if first['pdf'] else first['url']
                if before['reference'] != first['url'] or ref != url:
                    raise ValueError(f'{label}: wrong original or practice URL')
                anchors.add((b, images[0]))
                seen.update((b, n) for n in images)
                expected.setdefault(tid, {})[str(i)] = dict(
                    previous=entry, subject=t['subject'], book=b, catalog=books[b]['catalog'], pages=order)
                ids = entry.get('diagnostic_questions', [])
                if len(ids) not in (0, 2) or len(set(ids)) != len(ids):
                    raise ValueError(f'{label}: invalid question pair')
                questions.update(ids)
                (paired if ids else readings)[b] += 1
        for q in pack['questions']:
            if q['id'] in questions and not q.get('preview'):
                if q['id'] in bank:
                    raise ValueError(q['id'])
                bank[q['id']] = q
    if (changes or len(topics) != 191 or len(anchors) != 205 or seen != pages.keys() or len(seen) != 258
            or len(questions) != 407 or questions != bank.keys()
            or paired != dict(enumerate((31, 44, 43, 28, 20, 21, 18), 1))
            or readings != dict(enumerate((25, 26, 26, 24, 13, 7, 10), 1))):
        raise ValueError(f'Incomplete elective coverage: {paired}, {readings}')
    for tid, group in expected.items():
        for row in group.values():
            ids = row['previous'].get('diagnostic_questions', [])
            if ids and [(bank[q]['topic'], bool(bank[q].get('transfer'))) for q in ids] != [(tid, False), (tid, True)]:
                raise ValueError(f'{tid}: mixed topics or wrong question order')
    if read(REGISTER) != expected:
        raise ValueError('Index differs from the original image lists and current editions')
    return topics, bank, expected


def run(executable):
    topics, bank, index = inputs()
    sessions, counts = {}, Counter()
    with tempfile.TemporaryDirectory() as directory, patch('check_r689_sessions.tempfile') as storage:
        storage.TemporaryDirectory.side_effect = lambda: nullcontext(directory)
        with serve(executable) as api:
            owner = api('learners', nickname='R809 地理选修书影')['id']
            base = f'learners/{owner}/diagnoses'
            for tid, t in topics.items():
                detail = api('topics/' + tid)
                public = {i: {k: row[k] for k in ('book', 'catalog', 'pages')} for i, row in index[tid].items()}
                if detail.get('elective_scans') != public or detail['topic']['grade'] != t['grade']:
                    raise ValueError(f'{tid}: changed grade or public scans')
                for j, scan in public.items():
                    i, label = int(j), f'{tid}/{j}'
                    e = t['editions'][i]
                    ids = e.get('diagnostic_questions', [])
                    if (detail['topic']['editions'][i] != e or i in detail['practice_sections']
                            or detail['practice_pages'].count(i) != int(bool(ids))):
                        raise ValueError(f'{label}: changed registration or selector')
                    choice = selection(tid, e['grade'], dict(e, diagnostic_questions=ids))
                    if not ids:
                        reject(api, base, label, page=choice)
                        # Even a pair from the same topic cannot activate a reading-only citation.
                        other = next(x['diagnostic_questions'] for x in t['editions'] if x.get('diagnostic_questions'))
                        reject(api, base, label, page=dict(choice, diagnostic_questions=other))
                        counts['reading'] += 1
                        continue
                    reject(api, base, label, section=choice)
                    reject(api, base, label, page=dict(choice, diagnostic_questions=ids[::-1]))
                    wrong = t['grade'] if t['grade'] != e['grade'] else 11
                    reject(api, base, label, page=dict(choice, grade=wrong))
                    for ref in {scan['catalog'], scan['pages'][0]['url'], e['reader']} - {e['reference']}:
                        reject(api, base, label, page=dict(choice, reference=ref))
                    first = api(base, budget=2, page=choice)
                    sid = first['id']
                    if sid in sessions or first['next']['id'] != ids[0]:
                        raise ValueError(label)
                    paused = submit(api, label, base + '/' + sid, first, choice, bank, 0)
                    if paused['id'] != sid or paused['next']['id'] != ids[1]:
                        raise ValueError(label)
                    sessions[sid] = label, owner, choice, paused, {ids[0]}
                    counts[t['subject']] += 1
        saved(directory, sessions)
        with serve(executable) as api:
            for sid, (label, owner, choice, paused, answers) in sessions.items():
                path = f'learners/{owner}/diagnoses/{sid}'
                final = submit(api, label, path, paused, choice, bank, 1)
                report = final['report']
                if (final['id'] != sid or final['next'] is not None or report['answered'] != 2
                        or report['focus'] != [choice['topic']] or api(path) != final
                        or report['topics'][choice['topic']] != 'demonstrated'):
                    raise ValueError(label)
                answers.add(paused['next']['id'])
        saved(directory, sessions)
    if counts != {'地理': 204, '科学': 1, 'reading': 131}:
        raise ValueError(counts)
    print(f'R809 OK · {len(topics)} topics, {counts["reading"]} readings, '
          f'{len(sessions)} resumed sessions, {2 * len(sessions)} answers')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
