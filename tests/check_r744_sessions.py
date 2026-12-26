"""Exercise all twenty R744 listening edits through real local diagnoses and audio responses."""
import argparse
from collections import defaultdict
import csv
from hashlib import sha256
import io
import json
from pathlib import Path
from unittest.mock import patch
from urllib.parse import urljoin
from urllib.request import Request, urlopen
from zipfile import ZipFile

from check_r689_sessions import serve
from check_r727_sessions import selection

HERE = Path(__file__).resolve().parents[1] / 'handoff/R744'
GRADES = HERE / 'Knowhow-R744-grades-1-9.zip'
# These four ordinary items have no textbook selector. The largest pool has
# 97 possible transfer questions. Bound resampling and fail on any missing item.
ORDINARY = {
    'english.adjective-links-property-to-the-right-noun.pep4-lower-farm-feature-match-basic',
    'english.weather-forecast-versus-weather-report.pep4-upper-forecast-or-observation-transfer',
    'english.use-a-past-form-or-did-to-talk-about-completed-events.festival-past-yes-basic',
    'english.use-a-past-form-or-did-to-talk-about-completed-events.festival-past-transfer',
}


def check(valid, detail):
    if not valid:
        raise ValueError(f'R744 diagnosis mismatch: {detail}')


def records():
    """Use the shipped questions as the oracle, independently of the live bank."""
    changes = json.loads((HERE / 'listening.json').read_bytes())
    cases = defaultdict(dict)
    with ZipFile(GRADES) as z:
        for grade in range(3, 10):
            def table(path):
                name = f'grade-{grade}/英语/{path}.csv'
                with io.TextIOWrapper(z.open(name), encoding='utf-8-sig', newline='') as f:
                    return {r['题号']: r for r in csv.DictReader(f) if r['题号'] in changes}

            tasks, answers = table('student/题目'), table('teacher/答案')
            check(tasks.keys() == answers.keys(), grade)
            for qid, q in tasks.items():
                a = answers[qid]
                change = changes.pop(qid)
                topic = q['知识点编号']
                opts = [q[k] for k in 'ABCD' if q[k]]
                check(change['grade'] == grade and q['主年级'] == str(grade) and q['题型'] == '单选'
                      and a['知识点编号'] == topic and q[a['正确选项']] == a['参考答案']
                      and q['录音'].endswith('/' + change['audio']), qid)
                fields = dict(prompt=q['题干'], options=opts, hint=a['提示'], feedback=a['解析'])
                check(all(fields[k] == v for k, v in change['after'].items()), qid)
                item = dict(id=qid, topic=topic, type='choice', audio=Path(change['audio']).name,
                            prompt=q['题干'], hint=a['提示'], options=opts, unit=None, figure=None)
                cases[topic][qid] = dict(item=item, grade=grade, digest=change['sha256'],
                                         step=('基础', '迁移').index(q['任务']),
                                         answer=a['参考答案'], feedback=a['解析'])
    ids = {k for group in cases.values() for k in group}
    check(not changes and len(ids) == 20 and len(cases) == 19 and ORDINARY <= ids, 'edited questions')
    return cases


def check_wave(origin, case):
    name = case['item']['audio']
    url = urljoin(origin, '/audio/' + name)
    with urlopen(url, timeout=30) as response:
        data = response.read()
        check(response.status == 200 and response.headers.get_content_type() == 'audio/wav'
              and sha256(data).hexdigest() == case['digest'], name)
    with urlopen(Request(url, headers={'Range': 'bytes=0-43'}), timeout=30) as response:
        check(response.status == 206 and response.headers.get('Content-Range') == f'bytes 0-43/{len(data)}'
              and response.read() == data[:44], name + ' range')


def selector(detail, topic, targets):
    """Use exact two-question pages wherever one exists. Never forge a pool for ordinary draws."""
    grade = detail['topic']['grade']
    check(detail['topic']['id'] == topic and detail['topic']['subject'] == '英语'
          and all(c['grade'] == grade for c in targets.values()), topic)
    for idx in detail['practice_pages']:
        book = detail['topic']['editions'][idx]
        pool = book['diagnostic_questions']
        low, high = book.get('grade_range', [book.get('grade', grade)] * 2)
        if low <= grade <= high and len(pool) == 2 and targets.keys() <= set(pool):
            check(not targets.keys() & ORDINARY, topic)
            return dict(page=selection(topic, grade, book))
    check(targets.keys() <= ORDINARY and all(
        targets.keys().isdisjoint(b.get('diagnostic_questions', [])) for b in detail['topic']['editions']
    ), topic)
    return dict(topic=topic)


def exercise(api, base, topic, targets, request):
    """Require both a correct and an incorrect response to each edited question."""
    todo = {qid: [True, False] for qid in targets}
    page = request.get('page')
    for _ in range(2 if page else 4096):
        session = api(base, budget=2, **request)
        url = base + '/' + session['id']
        for step in range(2):
            item = session['next']
            check(item and item['topic'] == topic and session['report']['focus'] == [topic]
                  and session['report']['answered'] == step, topic)
            qid = item['id']
            if page:
                check(qid in page['diagnostic_questions'], qid)
            # A topic diagnosis always presents a basic question first. When
            # seeking a transfer, submit a valid choice even on a non-target draw.
            if qid not in todo:
                if step or not any(targets[k]['step'] == 1 for k in todo):
                    break
                response = item['options'][0] if item.get('options') else '0'
                session = api(url + '/answer', question=qid, answer=response)['session']
                continue
            case = targets[qid]
            check(step == case['step'] and item == case['item'] and api(url) == session, qid)
            correct = todo[qid].pop(0)
            response = case['answer'] if correct else next(x for x in item['options'] if x != case['answer'])
            result = api(url + '/answer', question=qid, answer=response)
            check(result['correction'] == dict(question=qid, correct=correct, feedback=case['feedback']), qid)
            session = result['session']
            check(session['report']['answered'] == step + 1 and api(url) == session
                  and (session['next'] is None) == bool(step), qid)
            if not todo[qid]:
                del todo[qid]
            if not todo:
                return
    raise ValueError(f'R744 questions still missing after bounded draws: {todo}')


def run(executable):
    cases = records()
    with serve(executable) as api:
        # Observe the real request once to discover the ephemeral loopback port
        # used by the existing server helper. All responses come from the binary.
        with patch('check_r689_sessions.urlopen', wraps=urlopen) as first:
            owner = api('learners', nickname='R744 听力核验')['id']
            origin = first.call_args.args[0].full_url
        base = f'learners/{owner}/diagnoses'
        for topic, targets in cases.items():
            request = selector(api('topics/' + topic), topic, targets)
            for case in targets.values():
                check_wave(origin, case)
            exercise(api, base, topic, targets, request)
    print('R744 OK · 16 page selections, 4 ordinary draws, 20 WAVs and byte ranges, '
          '20 correct and 20 incorrect answers with feedback')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
