"""Check both source links and exact-page selection for every indexed science entry."""
import argparse
from contextlib import nullcontext
from pathlib import Path
import tempfile
from unittest.mock import patch

from check_r689_sessions import serve
from verified_spans import span_choices
from check_r692_sessions import ROOT, read
from check_r727_sessions import selection
from check_r728_sessions import submit
from check_r729_sessions import check_entry, reject
from check_r731_sessions import saved
from check_r739_sessions import reject_answer
from r761_placements import before_r792


def verify_topic(api, topic, pages):
    key = topic['id']
    detail = api('topics/' + key)
    mapped, selectors, registered = {}, [], list(span_choices(topic, detail))
    previous = before_r792(topic)
    for index, entry in enumerate(topic['editions']):
        ref = entry.get('reference')
        if entry != previous[index]:
            # R792's curriculum sources belong in the live picker only.
            registered.append(index)
        elif ref not in pages:
            continue
        else:
            if entry['reader'] != pages[ref]['url']:
                mapped[ref] = pages[ref]
            if entry.get('diagnostic_questions'):
                selectors.append(index)
        if detail['topic']['editions'][index] != entry:
            raise ValueError(f'{key}: book or image changed at {index}')
    if (detail.get('science_pages', {}) != mapped or detail['practice_pages'] != sorted(selectors + registered)
            or detail['practice_sections'] or ('science_pages' in detail) != bool(mapped)):
        raise ValueError(f'{key}: wrong page links or selectors')
    return selectors


def run(executable):
    pages = read(ROOT / 'content/textbooks/science-pages.json')
    data = read(ROOT / 'content/subjects/science.json')
    bank = {q['id']: q for q in data['questions'] if not q.get('preview')}
    sessions, pairs, refs = {}, set(), set()
    with tempfile.TemporaryDirectory() as directory, patch('check_r689_sessions.tempfile') as storage:
        storage.TemporaryDirectory.side_effect = lambda: nullcontext(directory)
        with serve(executable) as api:
            owner = api('learners', nickname='R791 科学教材原页')['id']
            base = f'learners/{owner}/diagnoses'
            for topic in data['topics']:
                key = topic['id']
                indices = verify_topic(api, topic, pages)
                refs.update(e['reference'] for e in topic['editions'] if e.get('reference') in pages)
                for index in indices:
                    book = topic['editions'][index]
                    grade = book['grade']
                    code = f'{key} / {index}'
                    choice = selection(key, grade, book)
                    basic, transfer = book['diagnostic_questions']
                    pair = (basic, transfer)
                    if any(bank[q]['topic'] != key for q in pair):
                        raise ValueError(f'{code}: questions belong to another topic')
                    pairs.add(pair)
                    # A new PDF is an additional reading link, never a substitute selection key.
                    reject(api, base, code, page=dict(choice, reference=pages[book['reference']]['url']))
                    first = check_entry(api, base, code, 'page', choice, index, book, grade % 9 + 1)
                    sid = first['id']
                    if sid in sessions or first['next']['id'] != basic:
                        raise ValueError(f'{code}: duplicate session or wrong first question')
                    url = base + '/' + sid
                    reject_answer(api, url, first, bank[transfer])
                    paused = submit(api, code, url, first, choice, bank, 0)
                    if paused['id'] != sid or paused['next']['id'] != transfer:
                        raise ValueError(f'{code}: wrong second question')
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
                    raise ValueError(f'{code}: incorrect saved result after restart')
                answers.add(paused['next']['id'])
        saved(directory, sessions)
    if refs != pages.keys() or (len(sessions), len(pairs)) != (580, 355):
        raise ValueError('Unused sources or missing science sessions')
    print(f'R791 OK · {len(refs)} image links, {len(pairs)} distinct pairs, '
          f'{len(sessions)} resumptions, {2 * len(sessions)} graded answers')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
