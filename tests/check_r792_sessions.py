"""Exercise both routes to the 31 original science curriculum pages on a live database."""
import argparse
from contextlib import nullcontext
from pathlib import Path
import tempfile
from unittest.mock import patch

from check_r689_sessions import serve
from check_r718_sessions import exclude
from check_r727_sessions import selection
from check_r728_sessions import submit
from check_r729_sessions import check_entry, reject
from check_r731_sessions import saved
from check_r739_sessions import reject_answer, start
from check_r745_sessions import ROOT, check_coverage, read


def run(executable):
    rows = read(ROOT / 'handoff/R792/pages.json')
    if [row['id'] for row in rows] != [f'V{i}' for i in range(147, 178)]:
        raise ValueError('Incomplete curriculum register')
    open_entries = check_coverage(executable)
    data = read(ROOT / 'content/subjects/science.json')
    bank = {q['id']: q for q in data['questions'] if not q.get('preview')}
    topics = {t['id']: t for t in data['topics']}
    sessions = {}
    with tempfile.TemporaryDirectory() as directory, patch('check_r689_sessions.tempfile') as storage:
        storage.TemporaryDirectory.side_effect = lambda: nullcontext(directory)
        with serve(executable) as api:
            owner = api('learners', nickname='R792 科学课标')['id']
            base = f'learners/{owner}/diagnoses'
            for i, row in enumerate(rows):
                code, key, index, grade = row['id'], row['topic'], row['index'], row['grade']
                book = topics[key]['editions'][index]
                basic, transfer = row['questions']
                if book != dict(row['previous'], chapter=row['chapter'], diagnostic_questions=row['questions']):
                    raise ValueError(f'{code}: unexpected change to source or grade')
                detail = api('topics/' + key)
                if book['reference'] in detail.get('science_pages', {}):
                    raise ValueError(f'{code}: a curriculum image was presented as a student book')
                scope = dict(subject='科学', grade=grade, edition=book['name'],
                             volume=book['volume'], unit=book['chapter'])
                wrong = row['topic_grade'] if not row['direct'] else grade + 1
                exclude(api, scope, grade=wrong)
                choice = selection(key, grade, book)
                other = rows[i-1]['questions'][0]
                chapter = start(api, owner, scope, choice, index, book, other, bank)
                reject(api, base, code, page=dict(choice, reference=book['reader']))
                reject(api, base, code, page=dict(choice, diagnostic_questions=rows[i-1]['questions']))
                first = check_entry(api, base, code, 'page', choice, index, book, wrong)
                url = base + '/' + first['id']
                if first['next']['id'] != basic:
                    raise ValueError(f'{code}: wrong basic question')
                reject_answer(api, url, first, bank[transfer])
                page = submit(api, code, url, first, choice, bank, 0)
                for route, paused in [('chapter', chapter), ('page', page)]:
                    sid = paused['id']
                    if sid in sessions or paused['next']['id'] != transfer:
                        raise ValueError(f'{code}: repeated session or wrong transfer question')
                    sessions[sid] = f'{code}/{route}', owner, choice, paused, {basic}
        saved(directory, sessions)
        with serve(executable) as api:
            for sid, (code, learner, choice, paused, answers) in sessions.items():
                url = f'learners/{learner}/diagnoses/{sid}'
                final = submit(api, code, url, paused, choice, bank, 1)
                report, key = final['report'], choice['topic']
                if (final['id'] != sid or final['next'] is not None or report['answered'] != 2
                        or report['focus'] != [key] or report['topics'][key] != 'demonstrated'
                        or api(url) != final):
                    raise ValueError(f'{code}: incorrect result after restart')
                answers.add(paused['next']['id'])
        saved(directory, sessions)
    print(f'R792 OK · {open_entries} open, {len(rows)} sources, '
          f'{len(sessions)} resumptions, {2 * len(sessions)} graded answers')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
