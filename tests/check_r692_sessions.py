"""Exercise the R692 PE, English and math textbook selections against a temporary API database."""
import argparse
from collections import Counter, defaultdict
import json
from pathlib import Path
from urllib.parse import urlencode

from check_r689_sessions import serve

ROOT = Path(__file__).resolve().parents[1]
BATCH = ROOT / 'handoff/R692'


def read(path):
    return json.loads(path.read_bytes())


def selections():
    pe = read(BATCH / 'pages.json')
    english = read(BATCH / 'english.json')['pages']
    routes = read(BATCH / 'routes.json')
    if not pe or not english or not routes:
        raise ValueError('Missing R692 selections')
    yield from pe
    for page in english:
        # The book grade can differ from the first grade in which the topic is taught.
        yield dict(page, subject='英语')
    for route in routes:
        page = route['textbook']
        if route['subject'] != '数学' or page['topic'] != route['topic']:
            raise ValueError(route['topic'])
        yield dict(page, subject='数学', grade=route['grade'], topic_grade=route['grade'])


def question_bank(pages):
    wanted = {qid for page in pages for qid in page['questions']}
    questions = {}
    for file in ('curriculum', 'subjects/math', 'subjects/english-primary',
                 'subjects/physical-education', 'subjects/physical-education-senior'):
        for q in read(ROOT / f'content/{file}.json')['questions']:
            if q['id'] in wanted:
                if q['id'] in questions or q.get('preview'):
                    raise ValueError(q['id'])
                questions[q['id']] = q
    if wanted != questions.keys():
        raise ValueError(f'Missing questions: {sorted(wanted - questions.keys())}')
    return questions


def chapters(api, pages, bank):
    groups = defaultdict(dict)
    for p in pages:
        key = p['topic']
        topic = api('topics/' + key)['topic']
        if (topic['id'], topic['subject'], topic['grade']) != (key, p['subject'], p['topic_grade']):
            raise ValueError(f'Wrong topic or grade for {key}')
        fields = ('name', 'volume', 'unit', 'chapter', 'reference', 'location')
        matches = [e for e in topic['editions'] if all(e.get(f) == p[f] for f in fields)
                   and e.get('diagnostic_questions') == p['questions']]
        if len(matches) != 1 or len(p['questions']) != 2:
            raise ValueError(f'Expected one textbook pair for {key} / {p["chapter"]}')
        edition = matches[0]
        grade = edition.get('grade', topic['grade'])
        span = p.get('grade_range', [p['grade'], p['grade']])
        if edition.get('grade_range', [grade, grade]) != span or span[0] > span[1]:
            raise ValueError(f'Wrong textbook grade for {key}')
        for i, qid in enumerate(p['questions']):
            q = bank[qid]
            if q['topic'] != key or q.get('transfer', False) != bool(i):
                raise ValueError(f'Wrong topic or basic/transfer order for {qid}')
            if 'audio' in p and (q.get('audio') or '') != p['audio'][i]:
                raise ValueError(f'Audio mismatch for {qid}')
        for g in range(span[0], span[1] + 1):
            scope = (p['subject'], g, p['name'], p['volume'], p['chapter'])
            if key in groups[scope]:
                raise ValueError(f'Ambiguous pair for {key} in {scope}')
            groups[scope][key] = p['questions']
    return groups


def answer(q):
    if q['type'] == 'choice':
        return q['options'][q['correct']]
    if q['type'] == 'number':
        return str(q['value'])
    if q['type'] == 'text':
        return q['accepted'][0]
    raise ValueError(q['id'])


def exercise(api, learner, scope, pairs, bank):
    # A chapter may contain several topics. Require both questions of every pair
    # in basic/transfer order, without assuming which topic will be served first.
    count = 2 * len(pairs)
    result = api('topics?' + urlencode(scope, doseq=True) + '&limit=200')
    if result['total'] != len(pairs) or {t['id'] for t in result['items']} != pairs.keys():
        raise ValueError(f'Unexpected chapter membership in {scope}')
    base = f'learners/{learner}/diagnoses'
    session = api(base, scope=scope, budget=max(8, count))
    url = base + '/' + session['id']
    seen = Counter()
    for n in range(count):
        item = session['next']
        if not item or api(url) != session or session['report']['answered'] != n:
            raise ValueError(f'Expected question {n + 1} before and after resuming {scope}')
        key, qid = item['topic'], item['id']
        if key not in pairs or seen[key] >= 2 or qid != pairs[key][seen[key]]:
            raise ValueError(f'Unexpected question {qid} in {scope}')
        q = bank[qid]
        if any(item.get(k) != q.get(k) for k in ('prompt', 'hint', 'type', 'options', 'unit', 'audio')):
            raise ValueError(f'Question content mismatch for {qid}')
        result = api(url + '/answer', question=qid, answer=answer(q))
        correction = result['correction']
        if (correction['question'] != qid or not correction['correct']
                or not correction['feedback'] or correction['feedback'] != q['feedback']):
            raise ValueError(f'Incorrect grading or feedback for {qid}')
        session = result['session']
        seen[key] += 1
    report = session['report']
    if (session['next'] is not None or report['answered'] != count or set(report['focus']) != pairs.keys()
            or any(seen[k] != 2 or report['topics'][k] != 'demonstrated' for k in pairs)
            or api(url) != session):
        raise ValueError(f'Incomplete or extra questions in {scope}')


def main(executable):
    pages = list(selections())
    bank = question_bank(pages)
    counts = Counter()
    with serve(executable) as api:
        learner = api('learners', nickname='R692 选练核验')['id']
        for (subject, grade, name, volume, chapter), pairs in chapters(api, pages, bank).items():
            scope = dict(subject=subject, grade=grade, edition=name, volume=volume, unit=chapter)
            exercise(api, learner, scope, pairs, bank)
            counts[subject] += len(pairs)
    total = sum(counts.values())
    print(f'R692 OK: {total} selections {dict(counts)}, {total * 2} answers and resumptions')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    main(parser.parse_args().executable.resolve())
