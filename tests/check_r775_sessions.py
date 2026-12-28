"""Check four R775 chapters, including two independent TinyDB pairs in lesson 3.9."""
import argparse
from collections import Counter
from contextlib import closing, nullcontext
from hashlib import sha256
import json
from pathlib import Path
import sqlite3
import tempfile
from unittest.mock import patch
from urllib.parse import urlencode

from check_r689_sessions import serve
from check_r692_sessions import ROOT, answer, chapters, read
from check_r718_sessions import exclude
from check_r727_sessions import selection
from check_r729_sessions import reject
from check_r739_sessions import reject_answer
from check_r745_sessions import check_coverage, page_records, partition_books
from page_reference import has_page
from r761_placements import R775_BOOKS, before_r775, before_r788


HERE = ROOT / 'handoff/R775'
SUBJECTS = {'信息科技': 'information-technology-senior', '地理': 'geography'}
PRINTED = {'V012': 7, 'V013': None, 'V014': None, 'V015': 6, 'V036': 39}
# Document, PDF leaf, section, answers and SHA-256 of all R774 editions for this topic.
DETAILS = {
    'V012': ('tinydb', 7, '2.6', (1, 2), '9b58937bd9e61e01aafd9cdeb6127a42d9c154cf892bbd0ec47f06a7408f4bc7'),
    'V013': ('clicker', 7, '2.7', (0, 1), 'b02e40c7cf97f069322f221c5c15815b6512564b5b66b98916dc0cd721a0347a'),
    'V014': ('data', 9, '2.7', (2, 0), '2695cbfeca24e499d39ba8a3c193d4b8f067e9e7ff1a94e8dbb78ef558a99fb8'),
    'V015': ('tinydb', 6, '2.6', (1, 2), '58b029d4defe0542e962ecef9ec3c264363841c86431a2d3592da79eebefee58'),
    'V036': ('book', 58, '9.8', (0, 1), '3ab30e5858f3d3b7b91a99e8124296ab7c105eca3499c7957c7a0cf2e685bab7'),
}


def records():
    prior, pages, other, remaining = partition_books('R775', read(HERE.parent / 'R774/remaining.json'))
    if (len(remaining) != 146 or len({r['topic'] for r in remaining}) != 139
            or len({(r['subject'], r['edition'], r['volume']) for r in remaining}) != 81):
        raise ValueError('Incorrect R775 gap, topic or volume count')
    books = prior.copy()
    name, volume = R775_BOOKS['V036']
    books['V036'] = dict(prior['V036'], edition=name, volume=volume)
    cases, bank = page_records(pages + other, books, PRINTED, SUBJECTS, set(), 5)
    mobile, cloud = read(HERE / 'mobile.json'), read(HERE / 'cloud.json')
    lessons = {r['id']: r for r in mobile['checks'] if r['direct_lesson']}
    if lessons.keys() != {r['id'] for r in pages} or cloud['counts_as_original_page'] is not False:
        raise ValueError('Only the four direct student tutorials can close original placements')
    for subject, stem in SUBJECTS.items():
        rows = [r for r in pages + other if r['subject'] == subject]
        pack = read(ROOT / f'content/subjects/{stem}.json')
        topics = {t['id']: t for t in pack['topics']}
        standard = 'moe-senior-information-technology-2025' if subject == '信息科技' else 'moe-senior-geography-2025'
        rules = read(ROOT / f'content/standards/{stem}.json')[standard]
        ids = Counter(k for r in rows for k in r['questions'])
        added = Counter(q['id'] for q in pack['questions'] if '.r775-' in q['id'])
        links = Counter(k for t in topics.values() for b in t['editions']
                        for k in b.get('diagnostic_questions', []) if '.r775-' in k)
        mapped = Counter(k for rule in rules for k in rule['questions'] if '.r775-' in k)
        if not ids == added == links == mapped:
            raise ValueError(f'{subject}: missing or duplicated question, chapter or curriculum mapping')
        for row in rows:
            code, key = row['id'], row['topic']
            doc, leaf, clause, answers, digest = DETAILS[code]
            topic, gap = topics[key], prior[code]
            before = before_r775(code, topic)
            snapshot = json.dumps(before, ensure_ascii=False, sort_keys=True, separators=(',', ':'))
            if (len(before) != row['index'] or before != before_r788(topic)[:row['index']]
                    or sha256(snapshot.encode()).hexdigest() != digest
                    or not any(b['reference'] == gap['reference'] and not has_page(b)
                               and b.get('diagnostic_questions') for b in before)):
                raise ValueError(f'{code}: original web page, readers or older exercises changed')
            if code == 'V036':
                source, old = cloud[doc], cloud['current']['url']
                section, folio = f'高中选修9 · 地理野外实习 · {clause}', 27
                if source['edition'] != volume or cloud['topic'] != key:
                    raise ValueError('Expected the 1956 WMO supplement')
            else:
                lesson = lessons[code]
                source, old = mobile['documents'][doc], lesson['original']
                section, folio = f'选修模块 2 移动应用设计 · 内容要求 {clause} · 印刷第35页', 35
                if lesson['topic'] != key or lesson['document'] != doc:
                    raise ValueError(f'{code}: incorrect lesson link')
            evidence, = row['sources']
            url = source['url'] + f'#page={leaf}'
            if (old != gap['reference'] or row['format'] != 'PDF' or row['reference'] != url
                    or row['leaf'] != leaf or evidence['url'] != url or evidence['sha256'] != source['sha256']
                    or (evidence['printed'], evidence['pdf']) != (PRINTED[code], leaf)
                    or (row['printed'] is None and not row['location'].startswith(f'PDF文件第{leaf}页（原件无印刷页号）'))):
                raise ValueError(f'{code}: wrong source, printed folio or PDF leaf')
            rule, = [r for r in rules if r['section'] == section]
            proof, = row['standard_sources']
            if ((topic['source'], row['standard'], row['section']) != (standard, standard, section)
                    or rule['printed_pages'] != [folio] or rule['reference'] != proof['url']
                    or (proof['printed'], proof['pdf']) != (folio, folio + 3)
                    or not proof['url'].endswith(f'#page={folio + 3}')):
                raise ValueError(f'{code}: wrong curriculum page or section')
            for i, qid in enumerate(row['questions']):
                q = bank[qid]
                if (q['type'] != 'choice' or q.get('textbook_only') is not True or q['transfer'] is not bool(i)
                        or type(q['correct']) is not int or q['correct'] != answers[i]
                        or len(q['options']) != 3 or len({s.strip() for s in q['options']}) != 3
                        or not all(s.strip() for s in (*q['options'], q['prompt'], q['hint'], q['feedback']))):
                    raise ValueError(f'{qid}: invalid lesson exercise')
    if any((grade, wrong, r['topic_grade']) != (12, 11, 12) for r, grade, wrong in cases):
        raise ValueError('Expected five senior grade 12 placements')
    return cases, bank


def saved(directory, owner, sessions):
    db = Path(directory) / 'qa.sqlite'
    with closing(sqlite3.connect(db.as_uri() + '?mode=ro', uri=True)) as conn:
        rows = conn.execute('SELECT id, learner_id, body FROM diagnosis').fetchall()
    if {r[0] for r in rows} != sessions.keys():
        raise ValueError('Unexpected stored diagnoses after rejected scopes')
    for sid, learner, raw in rows:
        _, pairs, answered = sessions[sid]
        body = json.loads(raw)
        if (learner != owner or set(body['focus']) != pairs.keys() or body['budget'] != 2 * len(pairs)
                or body['chapter_questions'] != {key: sorted(pair) for key, pair in pairs.items()}
                or set(body['answers']) != answered or not all(c['correct'] for c in body['answers'].values())):
            raise ValueError(f'{sid}: changed learner, question pools or answers')


def submit(api, base, session, pairs, answered, bank):
    url = base + '/' + session['id']
    item, report = session['next'], session['report']
    if (api(url) != session or not item or report['answered'] != len(answered)
            or report['budget'] != 2 * len(pairs) or set(report['focus']) != pairs.keys()):
        raise ValueError(f'{url}: inconsistent saved progress')
    basic, transfer = pairs[item['topic']]
    qid = transfer if basic in answered else basic
    q = bank[qid]
    if (item['id'] != qid or qid in answered
            or any(item.get(k) != q.get(k) for k in ('prompt', 'hint', 'type', 'options'))):
        raise ValueError(f'{url}: wrong topic, question order or content')
    if qid == basic:
        reject_answer(api, url, session, bank[transfer])
    result = api(url + '/answer', question=qid, answer=answer(q))
    correction = result['correction']
    if (result['session']['id'] != session['id'] or correction['question'] != qid
            or not correction['correct'] or correction['feedback'] != q['feedback']):
        raise ValueError(f'{qid}: incorrect grading or feedback')
    answered.add(qid)
    return result['session']


def run(executable):
    cases, bank = records()
    gaps = check_coverage(executable)
    sessions = {}
    with tempfile.TemporaryDirectory() as directory, patch('check_r689_sessions.tempfile') as storage:
        storage.TemporaryDirectory.side_effect = lambda: nullcontext(directory)
        with serve(executable) as api:
            owner = api('learners', nickname='R775 高三按课复习')['id']
            base = f'learners/{owner}/diagnoses'
            groups = chapters(api, [r for r, _, _ in cases], bank)
            shared = {r['topic'] for r, _, _ in cases if r['id'] in ('V012', 'V015')}
            if len(groups) != 4 or [set(p) for p in groups.values() if len(p) > 1] != [shared]:
                raise ValueError('Mobile CSP 3.9 must group exactly V012 and V015')
            for row, grade, wrong in cases:
                choice = selection(row['topic'], grade, row['edition'])
                detail = api('topics/' + row['topic'])
                exact = row['subject'] == '信息科技'
                if (row['index'] in detail['practice_pages']) != exact or detail['practice_sections']:
                    raise ValueError(f"{row['id']}: wrong page or section selector")
                reject(api, base, row['id'], section=choice)
                reject(api, base, row['id'], page=dict(choice, grade=wrong) if exact else choice)
            for (subject, grade, name, volume, chapter), pairs in groups.items():
                scope = dict(subject=subject, grade=grade, edition=name, volume=volume, unit=chapter)
                result = api('topics?' + urlencode(scope))
                if result['total'] != len(pairs) or {t['id'] for t in result['items']} != pairs.keys():
                    raise ValueError(f'{chapter}: wrong lesson membership')
                exclude(api, scope, grade=11)
                reject(api, base, chapter, scope=dict(scope, grade=11))
                reject(api, base, chapter, scope=scope, topic=next(iter(pairs)))
                for field in ('unit', 'edition', 'volume'):
                    reject(api, base, chapter, scope=dict(scope, **{field: scope[field] + ' · stale'}))
                first = api(base, scope=scope, budget=2 * len(pairs))
                answered = set()
                paused = submit(api, base, first, pairs, answered, bank)
                sessions[first['id']] = paused, pairs, answered
        saved(directory, owner, sessions)
        with serve(executable) as api:
            for sid, (session, pairs, answered) in sessions.items():
                for _ in range(1, 2 * len(pairs)):
                    session = submit(api, base, session, pairs, answered, bank)
                report = session['report']
                if (api(base + '/' + sid) != session or session['next'] is not None
                        or report['answered'] != 2 * len(pairs) or set(report['focus']) != pairs.keys()
                        or any(report['topics'][key] != 'demonstrated' for key in pairs)):
                    raise ValueError(f'{sid}: incomplete report after restart')
        saved(directory, owner, sessions)
    if len(sessions) != 4 or set().union(*(s[2] for s in sessions.values())) != bank.keys():
        raise ValueError('Expected four chapters and ten distinct answers')
    print(f'R775 OK · {gaps} volume gaps, 5 placements, 4 chapters resumed, 10 graded answers')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
