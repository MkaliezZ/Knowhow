"""Exercise R725's seven revised grade-nine prompts and a first-grade shopping lesson."""
import argparse
from pathlib import Path
from urllib.parse import urlencode

from check_r689_sessions import serve
from check_r692_sessions import ROOT, exercise, read
from check_r718_sessions import exclude
from check_r722_sessions import selected


BATCH = ROOT / 'handoff/R725'
CONTENT = ROOT / 'content'
RELATIVE = 'english.relative-pronoun-role-and-omission-in-defining-clause'
PARTICIPLE = 'english.nonfinite-ing-ed-recognize-role-in-context'
PAYMENT = 'math.build-an-exact-payment-using-a-finite-wallet'

# Edition indexes and image numbers in the source, not printed page numbers.
ENGLISH = (
    (RELATIVE, 35, 'appendix-grammar-6-1', 171, '签名'),
    (PARTICIPLE, 24, 'appendix-notes-5-5', 162, '叶片'),
    (PARTICIPLE, 29, 'appendix-grammar-4-2', 170, '风扇'),
    (PARTICIPLE, 26, 'appendix-notes-7-7', 164, '港口'),
    (PARTICIPLE, 27, 'appendix-notes-8-1', 164, '等待'),
    (PARTICIPLE, 31, 'workbook-u4-a2-1', 135, '测量'),
    (PARTICIPLE, 33, 'workbook-u4-a3-1', 136, '沙砾'),
)
MATH = ((PAYMENT, 2, 'chapter-review-p78', 83, '不能找零'),)


def records():
    history = read(CONTENT / 'question-history.json')
    cases, bank = [], {}
    for source, file, standard, subject, grade, stage, edition, volume, prefix, targets in (
            ('english', 'english-junior-grade9', 'en-comp-2025', '英语', 9, '初中',
             '译林版初中英语（新教材）', '九年级上册', 'yilin9-upper', ENGLISH),
            ('math', 'math', 'moe-math-2025', '数学', 1, '小学',
             '人教版（2022课标）', '一年级下册', 'pep-one-lower', MATH)):
        rows = read(BATCH / f'{source}.json')
        rules = read(CONTENT / f'standards/{source}.json')[standard]
        data = read(CONTENT / f'subjects/{file}.json')
        topics = {t['id']: t for t in data['topics']}
        questions = {q['id']: q for q in data['questions']}
        for key, n, suffix, image, cue in targets:
            pair = [f'{key}.{prefix}-{suffix}-{kind}' for kind in ('basic', 'transfer')]
            row, = [r for r in rows if r['topic'] == key and r['questions'] == pair]
            topic = topics[key]
            page = topic['editions'][n]
            if ([grade, n] not in row['records'] or page.get('diagnostic_questions') != pair
                    or (page['grade'], page['band'], page['name'], page['volume']) != (grade, stage, edition, volume)
                    or not page['reference'].endswith(f'/{image}.jpg')):
                raise ValueError(f'Wrong textbook source for {suffix}')
            bank.update((qid, questions[qid]) for qid in pair)
            transfer = bank[pair[1]]
            if transfer['type'] != 'choice' or cue not in transfer['prompt']:
                raise ValueError(f'Unexpected transfer task for {suffix}')
            if source == 'english':
                old = history[pair[1]][-1]
                if old['prompt'] == transfer['prompt'] or transfer != dict(old, prompt=transfer['prompt']):
                    raise ValueError(f'Expected a prompt-only revision for {suffix}')
            # Workbook A3 also requires a written form. Do not classify that pair
            # as comprehension-only just because the transfer is a choice.
            if suffix == 'workbook-u4-a3-1':
                if row['section'] or bank[pair[0]]['type'] != 'text':
                    raise ValueError('Expected separate curriculum lookup for Workbook A3')
            elif not any(r['section'] == row['section'] and key in r['topics']
                         and set(pair) <= set(r['questions']) for r in rules):
                raise ValueError(f'Missing shared curriculum entry for {suffix}')
            anchor = dict(page, topic=key, subject=subject, title=topic['title'],
                          topic_grade=grade, edition=edition)
            scope, _, allowed, other = selected(anchor, topic, bank)
            if allowed != set(pair):
                raise ValueError(f'Unexpected question pool for {scope}: {allowed}')
            cases.append((topic, page, scope, other))
    return cases, bank


def main(executable):
    cases, bank = records()
    with serve(executable) as api:
        learner = api('learners', nickname='R725 教材选练核验')['id']
        for topic, page, scope, other in cases:
            key = topic['id']
            public = api('topics/' + key)['topic']
            if (public['grade'] != topic['grade'] or public['subject'] != topic['subject']
                    or public['editions'].count(page) != 1):
                raise ValueError(f'Outdated public textbook entry for {scope}')
            facets = api('facets?' + urlencode(scope))
            if any(scope[f] not in facets[f] for f in ('edition', 'volume', 'unit')):
                raise ValueError(f'Missing textbook selector for {scope}')
            exercise(api, learner, scope, {key: page['diagnostic_questions']}, bank)
            exclude(api, {k: v for k, v in scope.items() if k != 'band'}, grade=other)
            exclude(api, scope, band='小学' if page['band'] == '初中' else '初中')
    print(f'R725 OK · {len(cases)} textbook entries, {len(bank)} answers and resumptions, '
          f'{2 * len(cases)} exclusions')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    main(parser.parse_args().executable.resolve())
