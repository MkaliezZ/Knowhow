"""Exercise both sides of every R802 source comparison against two real serve processes."""
import argparse
from contextlib import nullcontext
from pathlib import Path
from runpy import run_path
import tempfile
from unittest.mock import patch
from urllib.error import HTTPError

from check_r689_sessions import serve
from check_r692_sessions import ROOT, read
from check_r727_sessions import selection
from check_r728_sessions import submit
from check_r729_sessions import reject
from check_r731_sessions import saved
from check_r739_sessions import reject_answer
from check_r793_sessions import verify_item


SIDES = ('registered', 'parallel')


def records():
    """Bind each public code to the original edition, not its secondary reading URL."""
    batch = ROOT / 'handoff/R797'
    gaps, topics, bank = run_path(str(batch / 'verify.py'))['registry']()
    proof = {p['id']: p for p in read(batch / 'proof.json')}
    public = read(ROOT / 'content/textbooks/source-pairs.json')
    if public.keys() != topics.keys() or proof.keys() != gaps.keys():
        raise ValueError('Comparison topics or original registrations changed')
    choices, codes = {}, set()
    for key, pairs in public.items():
        for pair in pairs:
            code = pair['id']
            if (code in codes or gaps[code]['topic'] != key or gaps[code]['status'] != pair['status']
                    or pair['registered']['index'] == pair['parallel']['index']):
                raise ValueError(f'{code}: duplicate or wrong source pair')
            codes.add(code)
            for side in SIDES:
                link = pair[side]
                index = link['index']
                entry = topics[key]['editions'][index]
                original = proof[code][side]
                if (entry != link.pop('previous') or index != (original['index'] if original else 1)
                        or not link['url'] or not link['locator']):
                    raise ValueError(f'{code}/{side}: stale placement')
                ids = entry.get('diagnostic_questions', [])
                if (code, side) == ('V065', 'registered'):
                    if ids or original or entry['reference'] != gaps[code]['reference']:
                        raise ValueError('V065 must remain a read-only registration')
                elif (not original or any(bank[q]['topic'] != key or bank[q]['type'] != 'choice' for q in ids)
                      or [bool(bank[q].get('transfer')) for q in ids] != [False, True]):
                    raise ValueError(f'{code}/{side}: wrong questions or order')
                choices[code, side] = dict(topic=key, code=code, side=side, index=index,
                                           reference=entry['reference'], diagnostic_questions=ids)
    active = [c for c in choices.values() if c['diagnostic_questions']]
    groups = {tuple(c['diagnostic_questions']) for c in active}
    totals = (len(topics), len(codes), len(active), len({(c['topic'], c['index']) for c in active}),
              len(groups), len({q for pair in groups for q in pair}))
    if codes != proof.keys() or totals != (70, 76, 151, 145, 144, 288):
        raise ValueError(f'Unexpected comparison coverage: {totals}')
    return topics, public, choices, bank


def check_invalid(api, base, choice, other, link, topic):
    label = choice['code'] + '/' + choice['side']
    ids = choice['diagnostic_questions']
    if not ids:
        reject(api, base, label, reading=choice)
        reject(api, base, label, reading=dict(choice, diagnostic_questions=other['diagnostic_questions']))
        return
    # Wrong side and wrong index must fail independently, including aliases on shared topics.
    bad = [dict(code='V999'), dict(side=other['side']), dict(index=other['index']),
           dict(reference=choice['reference'] + '#stale'), dict(diagnostic_questions=ids[::-1]),
           dict(diagnostic_questions=ids[:1])]
    # V053 intentionally uses the very same pair on the two different sources.
    if other['diagnostic_questions'] != ids:
        bad.append(dict(diagnostic_questions=other['diagnostic_questions']))
    else:
        bad.append(dict(index=other['index'], reference=other['reference']))
    if link['url'] != choice['reference']:
        bad.append(dict(reference=link['url']))
    for difference in bad:
        reject(api, base, label, reading=dict(choice, **difference))
    if label != 'V016/registered':
        return
    # Reject mixed modes even if both sub-requests have all their required fields.
    entry = topic['editions'][choice['index']]
    page = selection(topic['id'], entry['grade'], entry)
    for mixed in (dict(topic=topic['id']), dict(scope={'subject': topic['subject']}),
                  dict(page=page), dict(section=page)):
        reject(api, base, label, reading=choice, **mixed)
    for invalid in (dict(side='other'), dict(unexpected=True)):
        try:
            api(base, budget=2, reading=dict(choice, **invalid))
        except HTTPError as exc:
            if exc.code not in (400, 422):
                raise
            exc.close()
        else:
            raise ValueError(f'{label}: malformed selector accepted')


def run(executable):
    topics, public, choices, bank = records()
    sessions = {}
    with tempfile.TemporaryDirectory() as directory, patch('check_r689_sessions.tempfile') as storage:
        storage.TemporaryDirectory.side_effect = lambda: nullcontext(directory)
        with serve(executable) as api:
            owner = api('learners', nickname='R802 原件与另册对读')['id']
            base = f'learners/{owner}/diagnoses'
            for key, pairs in public.items():
                detail = api('topics/' + key)
                if detail['topic']['id'] != key or detail.get('source_pairs') != pairs:
                    raise ValueError(f'{key}: missing, extra or stale comparison fields')
                for pair in pairs:
                    code = pair['id']
                    if key not in {item['id'] for item in api('topics?q=' + code)['items']}:
                        raise ValueError(f'{code}: expected topic missing from search')
                    if code == 'V053' and key not in {item['id'] for item in api('topics?q=v053')['items']}:
                        raise ValueError('Lowercase V053 search did not find the same topic')
                    for side, opposite in (SIDES, SIDES[::-1]):
                        choice = choices[code, side]
                        label = code + '/' + side
                        index = choice['index']
                        if detail['topic']['editions'][index] != topics[key]['editions'][index]:
                            raise ValueError(f'{label}: public edition changed')
                        check_invalid(api, base, choice, choices[code, opposite], pair[side], topics[key])
                        if not choice['diagnostic_questions']:
                            continue
                        basic, transfer = choice['diagnostic_questions']
                        first = api(base, reading=choice, budget=2)
                        sid = first['id']
                        url = base + '/' + sid
                        verify_item(label, first, bank[basic])
                        reject_answer(api, url, first, bank[transfer])
                        paused = submit(api, label, url, first, choice, bank, 0)
                        verify_item(label, paused, bank[transfer])
                        if sid in sessions or paused['id'] != sid:
                            raise ValueError(f'{label}: reused or switched session')
                        sessions[sid] = label, owner, choice, paused, {basic}
            for forged in (dict(code='V043'), dict(topic=choices['V053', 'parallel']['topic'])):
                reject(api, base, 'V038', reading=dict(choices['V038', 'registered'], **forged))
        saved(directory, sessions)
        with serve(executable) as api:
            for sid, (label, owner, choice, paused, answers) in sessions.items():
                url = f'learners/{owner}/diagnoses/{sid}'
                final = submit(api, label, url, paused, choice, bank, 1)
                report, key = final['report'], choice['topic']
                if (final['id'] != sid or final['next'] is not None or report['answered'] != 2
                        or report['focus'] != [key] or report['topics'][key] != 'demonstrated'
                        or api(url) != final):
                    raise ValueError(f'{label}: incorrect report after restart')
                answers.add(paused['next']['id'])
        saved(directory, sessions)
    if len(sessions) != 151:
        raise ValueError('Missing reading sessions')
    print('R802 OK · 70 topics · 76 searchable source pairs · 1 read-only original · '
          '151 resumed sessions · 302 graded answers · 288 unique questions')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
