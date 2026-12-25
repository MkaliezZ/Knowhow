"""Check R724's amended interview questions and the first-grade diagram description."""
import argparse
from pathlib import Path
from urllib.parse import urlencode

from check_r689_sessions import serve
from check_r692_sessions import ROOT, exercise, read
from check_r718_sessions import exclude


BATCH = ROOT / 'handoff/R724'
CONTENT = ROOT / 'content'


def records():
    history = read(CONTENT / 'question-history.json')
    cases, bank = [], {}
    for code, source, file, standard, subject, main, grade, stage, volume, image in (
            ('E0217', 'english', 'english-junior-grade7', 'en-comp-2025', '英语', 7, 6, '初中', '六年级上册', '63.jpg'),
            ('M0061', 'math', 'math', 'moe-math-2025', '数学', 2, 1, '小学', '一年级下册', '7.jpg')):
        rec, = [r for r in read(BATCH / f'{source}.json') if code in r['groups']]
        key, pair = rec['topic'], rec['questions']
        rules = read(CONTENT / f'standards/{source}.json')[standard]
        if not any(r['section'] == rec['section'] and key in r['topics']
                   and set(pair) <= set(r['questions']) for r in rules):
            raise ValueError(f'Missing common curriculum entry for {code}')
        data = read(CONTENT / f'subjects/{file}.json')
        topic, = [t for t in data['topics'] if t['id'] == key]
        bank.update((q['id'], q) for q in data['questions'] if q['id'] in pair)
        page, = [e for e in topic['editions'] if e['volume'] == volume and e.get('diagnostic_questions') == pair]
        if ((topic['subject'], topic['grade'], page['grade'], page['band']) != (subject, main, grade, stage)
                or not page['reference'].endswith('/' + image) or len(set(pair)) != 2 or len(pair) != 2
                or any(bank[q]['topic'] != key or bank[q].get('preview')
                       or bool(bank[q].get('transfer')) != bool(i) for i, q in enumerate(pair))):
            raise ValueError(f'Wrong grade, source or question order for {code}')
        if code == 'E0217':
            if '五四' not in page['name'] or '第 58 页' not in page['location']:
                raise ValueError('Wrong interview source')
            for qid, clue in zip(pair, ('女生 Lin', '一位男生'), strict=True):
                old, current = history[qid][-1], bank[qid]
                if (clue not in current['prompt'] or old['prompt'] == current['prompt']
                        or old['hint'] == current['hint']
                        or current != dict(old, prompt=current['prompt'], hint=current['hint'])):
                    raise ValueError(f'Expected only a clarified speaker and hint for {qid}')
        elif not all(text in page['location'] for text in ('第 2 页', '涂色图例', '绿色平行四边形', '钉板上仿摆')):
            raise ValueError('Expected the colour key and the separate pegboard activity')
        cases.append((code, topic, page))
    return cases, bank


def main(executable):
    cases, bank = records()
    with serve(executable) as api:
        learner = api('learners', nickname='R724 教材选练核验')['id']
        for code, topic, page in cases:
            key = topic['id']
            public = api('topics/' + key)['topic']
            if (public['grade'] != topic['grade'] or public['subject'] != topic['subject']
                    or public['editions'].count(page) != 1):
                raise ValueError(f'Outdated public textbook entry for {code}')
            # Use the explicit textbook stage. Grade 6 here belongs to a five-four junior book.
            scope = dict(subject=topic['subject'], grade=page['grade'], band=page['band'],
                         edition=page['name'], volume=page['volume'], unit=page['chapter'])
            facets = api('facets?' + urlencode(scope))
            if any(scope[f] not in facets[f] for f in ('edition', 'volume', 'unit')):
                raise ValueError(f'Textbook selection missing from facets for {code}')
            exercise(api, learner, scope, {key: page['diagnostic_questions']}, bank)
            exclude(api, {k: v for k, v in scope.items() if k != 'band'}, grade=topic['grade'])
            exclude(api, scope, band='小学' if page['band'] == '初中' else '初中')
    print('R724 OK · E0217 and M0061 textbook entries, 4 answers and resumptions, 4 exclusions')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    main(parser.parse_args().executable.resolve())
