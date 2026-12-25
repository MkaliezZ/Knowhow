"""Check R718 textbook scopes, grading and resumptions using a temporary local database."""
import argparse
from collections import Counter
from pathlib import Path
from urllib.parse import urlencode

from check_r689_sessions import serve
from check_r692_sessions import ROOT, exercise, read


RECORD = ROOT / 'handoff/R718'


def selection(topic, page, bank):
    pair = page['diagnostic_questions']
    if len(pair) != 2 or any(bank[q]['topic'] != topic['id'] or bank[q].get('preview')
                             or bool(bank[q].get('transfer')) != bool(i) for i, q in enumerate(pair)):
        raise ValueError(f'Wrong basic/transfer pair: {pair}')
    grade = page.get('grade', topic['grade'])
    scope = dict(subject=topic['subject'], grade=grade, edition=page['name'],
                 volume=page['volume'], unit=page['chapter'])
    if scope['subject'] == '数学':
        scope['q'] = topic['title']
    else:
        # A five-four Grade 6 volume can include reviews of primary topics.
        scope['band'] = '初中'
    return scope, topic['id'], pair


def records():
    math, pairs, english = [read(RECORD / name) for name in ('math.json', 'pairs.json', 'english.json')]
    words = read(RECORD / 'words.json')
    entries, verb = words['entries'], words['prior_topic']
    pages = math + pairs + english
    wanted = {r['topic'] for r in pages + entries} | {verb}
    topics, bank = {}, {}
    for name in ('math', 'english-primary', 'english-junior-grade7', 'english-junior-grade8'):
        data = read(ROOT / f'content/subjects/{name}.json')
        topics.update((t['id'], t) for t in data['topics'] if t['id'] in wanted)
        bank.update((q['id'], q) for q in data['questions'] if q['topic'] in wanted)
    if (len(math), len(pairs), len(english), len(entries)) != (4, 6, 8, 74) or topics.keys() != wanted:
        raise ValueError('Missing R718 entries or topics')

    lessons, vocabulary, main_grade, verbs = [], [], [], []
    for row in pages:
        topic = topics[row['topic']]
        if (topic['grade'], topic['subject']) != (row.get('topic_grade', row['grade']), row['subject']):
            raise ValueError(row['topic'])
        for name in row['editions'] if 'editions' in row else [row['edition']]:
            fields = ('volume', 'chapter', 'reference', 'diagnostic_questions')
            page, = [e for e in topic['editions'] if e['name'] == name
                     and all(e.get(field) == row[field] for field in fields)]
            if page.get('grade', topic['grade']) != row['grade']:
                raise ValueError(f'Wrong placement grade for {row["chapter"]}')
            lessons.append(selection(topic, page, bank))
    # Retain a main-grade textbook exercise for each of the six math topics.
    # Some previous questions are only ordinary practice, without their own page pair.
    for row in pairs:
        topic = topics[row['topic']]
        candidates = [e for e in topic['editions'] if e.get('grade', topic['grade']) == topic['grade']
                      and e.get('chapter') and e.get('diagnostic_questions')]
        page = min(candidates, key=lambda e: e['diagnostic_questions'] != row['previous'])
        if topic['grade'] <= row['grade'] or page['diagnostic_questions'] == row['diagnostic_questions']:
            raise ValueError(f'Missing independent main-grade exercise for {row["topic"]}')
        main_grade.append(selection(topic, page, bank))

    for row in entries:
        topic, page = topics[row['topic']], row['edition']
        if (topic['grade'] != row['topic_grade'] or topic['editions'].count(page) != 1
                or any(bank[q]['topic'] != verb for q in row['prior_questions'])):
            raise ValueError(f'Wrong vocabulary placement for {row["word"]}')
        vocabulary.append(selection(topic, page, bank))
    # Use the actual irregular-verb appendix, one chapter per word, at Grade 8.
    for word in sorted({r['word'] for r in entries}):
        page, = [e for e in topics[verb]['editions'] if e['name'] == '外研版初中英语（新教材）'
                 and e['volume'] == '八年级下册' and e.get('chapter') == '动词 · ' + word]
        if page['grade'] != 8 or page['unit'] != '附录不规则动词':
            raise ValueError(word)
        verbs.append(selection(topics[verb], page, bank))
    if (len(lessons) != 20 or len({q for _, _, pair in lessons for q in pair}) != 36
            or len(verbs) != 26 or len({tuple(s.items()) for s, _, _ in vocabulary}) != 74
            or Counter(s['grade'] for s, _, _ in vocabulary) != {6: 26, 7: 48}
            or len({q for _, _, pair in vocabulary for q in pair}) != 56):
        raise ValueError('Unexpected R718 chapter or question counts')
    return [('teaching', lessons), ('vocabulary', vocabulary), ('math controls', main_grade),
            ('Grade 8 verbs', verbs)], bank


def exclude(api, scope, **change):
    wrong = dict(scope, **change)
    result = api('topics?' + urlencode(wrong))
    if result['total'] or result['items']:
        raise ValueError(f'Unexpected textbook selection: {wrong}')


def main(executable):
    groups, bank = records()
    with serve(executable) as api:
        for label, rows in groups:
            learner = api('learners', nickname='R718 ' + label)['id']
            excluded = 0
            for scope, key, pair in rows:
                exercise(api, learner, scope, {key: pair}, bank)
                if scope['subject'] == '英语':
                    exclude(api, scope, grade=7 if scope['grade'] == 8 else 8)
                    excluded += 1
                    if scope['grade'] == 6:
                        exclude(api, scope, band='小学')
                        excluded += 1
                elif label == 'teaching':
                    grade = api('topics/' + key)['topic']['grade']
                    if grade != scope['grade']:
                        exclude(api, scope, grade=grade)
                        excluded += 1
            print(f'R718 {label} OK · {len(rows)} selections, {len(rows) * 2} answers and resumptions, '
                  f'{excluded} exclusions', flush=True)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    main(parser.parse_args().executable.resolve())
