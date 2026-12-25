"""Run all R717 teaching selections against an isolated local server and resume each answer."""
import argparse
from pathlib import Path

from check_r689_sessions import serve
from check_r692_sessions import ROOT, exercise, read


RECORD = ROOT / 'handoff/R717'


def selections():
    for entry in read(RECORD / 'topics.json'):
        for name in entry['editions'] if 'editions' in entry else [entry['edition']]:
            yield entry, name
    for entry in read(RECORD / 'pairs.json'):
        for name in entry['editions']:
            yield entry, name
    for row in read(RECORD / 'grammar.json')['selected']:
        yield dict(row, subject='英语', diagnostic_questions=row['questions']), row['book']


def records():
    selected = list(selections())
    wanted = {r['topic'] for r, _ in selected}
    questions, topics = {}, {}
    for path in sorted((ROOT / 'content/subjects').glob('*.json')):
        if path.stem != 'math' and not path.stem.startswith('english'):
            continue
        data = read(path)
        topics.update((t['id'], t) for t in data['topics'] if t['id'] in wanted)
        questions.update((q['id'], q) for q in data['questions'] if q['topic'] in wanted)
    groups = []
    for r, name in selected:
        key, pair = r['topic'], r['diagnostic_questions']
        topic = topics[key]
        matches = [e for e in topic['editions'] if e['name'] == name and e['volume'] == r['volume']
                   and e.get('reference') == r['reference'] and e.get('diagnostic_questions') == pair]
        if len(matches) != 1 or matches[0].get('grade', topic['grade']) != r['grade']:
            raise ValueError(f'Wrong grade or placement for {key} / {name}')
        page = matches[0]
        if any(questions[q]['topic'] != key or bool(questions[q].get('transfer')) != bool(n)
               for n, q in enumerate(pair)):
            raise ValueError(f'Wrong exercise order for {key}')
        scope = dict(subject=r['subject'], grade=r['grade'], edition=name, volume=r['volume'],
                     unit=page['chapter'], q=topic['title'])
        groups.append((scope, key, pair))
    if len(groups) != 55 or len({qid for _, _, pair in groups for qid in pair}) != 104:
        raise ValueError('R717 teaching pack selections')
    return groups, questions


def main(executable):
    groups, bank = records()
    with serve(executable) as api:
        book = api('practice/english-primary-fltrp-grade4-lower')
        if book != read(ROOT / 'content/textbooks/english-primary-fltrp-grade4-lower.json'):
            raise ValueError('Mismatch between the public Grade 4 lesson list and local textbook')
        learner = api('learners', nickname='R717 分册诊断')['id']
        for scope, topic, pair in groups:
            exercise(api, learner, scope, {topic: pair}, bank)
        print(f'R717 OK · {len(groups)} textbook selections, {2 * len(groups)} answers and resumptions',
              flush=True)
        # Check the complete book, including the unit and alphabetical listings of shared pairs.
        practice = read(ROOT / 'content/subjects/english-primary.json')
        questions = {q['id']: q for q in practice['questions']}
        entries = book['lessons']
        if len(entries) != 329 or len({q for item in entries for q in item['questions']}) != 436:
            raise ValueError('FLTRP Grade 4 lesson or distinct question count')
        learner = api('learners', nickname='R717 四下英语整册')['id']
        for item in entries:
            scope = dict(grade=4, subject='英语', edition=book['edition'], volume=book['volume'],
                         unit=item['section'])
            exercise(api, learner, scope, {item['topic']: item['questions']}, questions)
        print(f'FLTRP Grade 4 OK · {len(entries)} entries, {2 * len(entries)} answers and resumptions')
        # Confirm that the two indexes of each book open the vocabulary pair, not Grade 9 grammar.
        junior = read(ROOT / 'content/subjects/english-junior-grade7.json')
        invitation = read(RECORD / 'invite.json')
        word, pair = invitation['topic'], invitation['questions']
        questions = {q['id']: q for q in junior['questions'] if q['id'] in pair}
        if len(invitation['books']) != 4:
            raise ValueError('Expected four pairs of invite entries')
        learner = api('learners', nickname='R717 邀请与回应')['id']
        for book in invitation['books']:
            for chapter in ('词项 · invite', '字母表 · invite'):
                scope = dict(grade=book['grade'], subject='英语', edition=book['edition'],
                             volume=book['volume'], unit=chapter)
                exercise(api, learner, scope, {word: pair}, questions)
        print('English invite OK · 8 entries, 16 answers and resumptions')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    main(parser.parse_args().executable.resolve())
