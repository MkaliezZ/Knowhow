"""Start exact page sessions, including homonyms, grade ranges and stale requests."""
import argparse
from collections import Counter
from pathlib import Path
from urllib.error import HTTPError

from check_r689_sessions import serve
from check_r692_sessions import ROOT, answer, read


def selection(key, grade, entry):
    return dict(topic=key, grade=grade, edition=entry['name'],
                **{field: entry[field] for field in ('volume', 'unit', 'chapter',
                                                     'reference', 'diagnostic_questions')})


def examples():
    books = ROOT / 'content/subjects'
    keys = {
        'math.compare-historical-measures-by-the-standard-behind-the-unit':
            ('冀教版（2022课标）', '四年级上册', {7, 14}),
        'english.attribute-an-online-review-to-its-writer-and-separate-it-from-the-page-rating':
            ('人教版 PEP（三年级起点·新教材）', '六年级上册', {13, 14}),
    }
    bank, groups, pairs, spans = {}, {}, {}, {}
    mirrors = {}
    for row in read(ROOT / 'handoff/R726/math.json'):
        book = row['current']
        if book['name'] == '人教版（2011课标）':
            for name in (book['name'], '人教版（旧版）'):
                mirrors[row['target'], name] = dict(book, name=name)
    if len(mirrors) != 6:
        raise ValueError('Expected three reprints under both catalog names')
    reprints = []
    for path in [ROOT / 'content/curriculum.json', books / 'math.json', *sorted(books.glob('english*.json'))]:
        data = read(path)
        bank.update((q['id'], q) for q in data['questions'] if not q.get('preview'))
        for t in data['topics']:
            subject, key = t['subject'], t['id']
            if subject not in ('数学', '英语') or not 1 <= t['grade'] <= 9:
                continue
            for index, entry in enumerate(t['editions']):
                ref = entry.get('reference', '')
                if not entry.get('diagnostic_questions') or not ('/image/' in ref or '#page=' in ref):
                    continue
                grade = entry.get('grade', t['grade'])
                low, high = entry.get('grade_range', (grade, grade))
                for year in range(low, min(9, high) + 1):
                    record = index, selection(key, year, entry)
                    groups.setdefault((subject, year), record)
                    if low < high <= 9 and not spans:
                        spans[low] = index, selection(key, low, entry)
                        spans[high] = index, selection(key, high, entry)
                    signature = key, entry['name']
                    if mirrors.get(signature) == entry:
                        reprints.append(record)
                        del mirrors[signature]
                    if key in keys:
                        edition, volume, images = keys[key]
                        if entry['name'] == edition and entry['volume'] == volume:
                            for number in images:
                                if ref.endswith(f'/image/{number}.jpg'):
                                    pairs.setdefault((key, number), record)
                    if '五四' in entry['name'] and year == 6 and entry.get('band') == '初中':
                        groups.setdefault((subject, '五四'), record)
    if len(groups) < 19 or len(pairs) != 4 or len(spans) != 2:
        raise ValueError((len(groups), len(pairs), len(spans)))
    if mirrors:
        raise ValueError(f'Missing reprints: {list(mirrors)}')
    return bank, [*groups.values(), *pairs.values(), *spans.values(), *reprints], pairs


def run(executable):
    bank, records, homonyms = examples()
    rejected = 0
    modes = Counter()
    with serve(executable) as api:
        learner = api('learners', nickname='R727 选页')['id']
        base = f'learners/{learner}/diagnoses'
        for n, (index, page) in enumerate(records):
            key = page['topic']
            detail = api('topics/' + key)
            if (index not in detail['practice_pages']
                    or selection(key, page['grade'], detail['topic']['editions'][index]) != page):
                raise ValueError(f'Wrong page offered for {key} at {index}')
            session = api(base, page=page, budget=2)
            url = base + '/' + session['id']
            for step in range(2):
                item = session['next']
                if (api(url) != session or not item or item['id'] not in page['diagnostic_questions']
                        or session['report']['focus'] != [key] or item['topic'] != key):
                    raise ValueError(f'Page selection changed for {key}')
                q = bank[item['id']]
                if bool(q.get('transfer')) != bool(step) or item['prompt'] != q['prompt']:
                    raise ValueError(f'Wrong question at step {step} for {key}')
                # Wrong answers must not release the page lock or start a prerequisite.
                correct = n % 2 == 0
                if correct:
                    value = answer(q)
                elif q['type'] == 'choice':
                    value = q['options'][(q['correct'] + 1) % len(q['options'])]
                elif q['type'] == 'number':
                    value = str(q['value'] + q.get('tolerance', 0) + 1)
                else:
                    value = '无关答案'
                response = api(url + '/answer', question=item['id'], answer=value)
                if (response['correction']['correct'] != correct
                        or response['correction']['feedback'] != q['feedback']):
                    raise ValueError(f'Unexpected correction for {item["id"]}')
                modes[correct, step] += 1
                session = response['session']
            if session['next'] or api(url) != session or session['report']['answered'] != 2:
                raise ValueError(f'Incorrect completion for {key}')

        for (key, number), (_, page) in homonyms.items():
            sibling, = [p for (topic, image), (_, p) in homonyms.items() if topic == key and image != number]
            for invalid in (
                {'page': page, 'scope': {}}, {'page': page, 'topic': key},
                {'page': dict(page, edition='旧版')}, {'page': dict(page, topic='invalid')},
                {'page': dict(page, volume='另册')}, {'page': dict(page, unit='另单元')},
                {'page': dict(page, chapter='另栏')}, {'page': dict(page, grade=page['grade'] + 1)},
                {'page': dict(page, grade=0)}, {'page': dict(page, grade=10)},
                {'page': dict(page, reference=sibling['reference'])},
                {'page': dict(page, diagnostic_questions=sibling['diagnostic_questions'])},
                {'page': dict(page, diagnostic_questions=[])},
                {'page': dict(page, diagnostic_questions=page['diagnostic_questions'][:1])},
            ):
                try:
                    api(base, budget=2, **invalid)
                except HTTPError as error:
                    if error.code != 400:
                        raise
                    rejected += 1
                else:
                    raise ValueError(f'Invalid page accepted for {key}: {invalid}')
    if len(modes) != 4:
        raise ValueError(modes)
    print(f'R727 OK · {len(records)} placements, {sum(modes.values())} answers and resumptions, {rejected} exclusions')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
