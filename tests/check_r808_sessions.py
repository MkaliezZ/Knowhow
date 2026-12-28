"""Open every R808 task, persist its first answer, restart and finish it."""
import argparse
from collections import Counter
from contextlib import nullcontext
from pathlib import Path
import tempfile
from unittest.mock import patch

from check_r689_sessions import serve
from check_r692_sessions import ROOT, read
from check_r727_sessions import selection
from check_r728_sessions import submit
from check_r729_sessions import reject
from check_r731_sessions import saved
from verified_spans import SPANS, span_choices


def inputs():
    topics, bank = {}, {}
    for stem in ('science','chemistry','biology','information-technology-senior'):
        pack = read(ROOT / 'content/subjects' / (stem + '.json'))
        topics.update((t['id'],t) for t in pack['topics'] if t['id'] in SPANS)
        bank.update((q['id'],q) for q in pack['questions'] if not q.get('preview'))
    if topics.keys() != SPANS.keys() or len(topics) != 703:
        raise ValueError('Missing topic in page register')
    return topics, bank


def run(executable):
    topics, bank = inputs()
    sessions, counts = {}, Counter()
    with tempfile.TemporaryDirectory() as directory, patch('check_r689_sessions.tempfile') as storage:
        storage.TemporaryDirectory.side_effect = lambda: nullcontext(directory)
        with serve(executable) as api:
            owner = api('learners', nickname='R808 教材页码')['id']
            base = f'learners/{owner}/diagnoses'
            for tid,t in topics.items():
                detail = api('topics/'+tid)
                paired = span_choices(t,detail)
                public = detail['practice_pages']
                for j,span in SPANS[tid].items():
                    i = int(j)
                    entry = t['editions'][i]
                    label = f'{tid}/{i}'
                    if (detail['topic']['editions'][i] != entry or i in detail['practice_sections']
                            or public.count(i) != int(i in paired)):
                        raise ValueError(label)
                    if i not in paired:
                        counts['reading'] += 1
                        continue
                    low,high = entry.get('grade_range',[entry.get('grade')]*2)
                    for grade in range(low,high+1):
                        choice = selection(tid,grade,entry)
                        ids = choice['diagnostic_questions']
                        reject(api,base,label,page=dict(choice,diagnostic_questions=ids[::-1]))
                        reject(api,base,label,section=choice)
                        # A different link can itself be an independently registered edition.
                        for _,n in span['pages']:
                            url = span['base']+'#page='+str(n)
                            if any(e.get('reference')==url for e in t['editions']):
                                continue
                            reject(api,base,label,page=dict(choice,reference=url))
                        first = api(base,budget=2,page=choice)
                        sid = first['id']
                        if sid in sessions or first['next']['id'] != ids[0]:
                            raise ValueError(label)
                        paused = submit(api,label,base+'/'+sid,first,choice,bank,0)
                        if paused['id'] != sid or paused['next']['id'] != ids[1]:
                            raise ValueError(label)
                        sessions[sid] = label,owner,choice,paused,{ids[0]}
                        counts[t['subject']] += 1
        saved(directory,sessions)
        with serve(executable) as api:
            for sid,(label,owner,choice,paused,answers) in sessions.items():
                url = f'learners/{owner}/diagnoses/{sid}'
                final = submit(api,label,url,paused,choice,bank,1)
                report = final['report']
                if (final['id'] != sid or final['next'] is not None or report['answered'] != 2
                        or report['focus'] != [choice['topic']] or api(url) != final
                        or report['topics'][choice['topic']] != 'demonstrated'):
                    raise ValueError(label)
                answers.add(paused['next']['id'])
        saved(directory,sessions)
    if counts != {'reading':625,'科学':1258,'生物':6,'化学':57,'信息科技':21}:
        raise ValueError(counts)
    print(f'R808 OK · {len(topics)} topics, {counts["reading"]} reading entries, '
          f'{len(sessions)} resumptions, {2*len(sessions)} graded answers')


if __name__=='__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable',type=Path)
    run(parser.parse_args().executable.resolve())
