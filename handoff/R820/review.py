"""Reconcile teaching decisions with both endpoint topics and keyed questions."""
from collections import Counter
from ranges import HERE, CONTENT, BRAZIL, DAM, check, read, rows


def verify():
    focus = {BRAZIL, DAM}
    reviewed = list(rows(HERE / 'relations.csv'))
    choices = list(rows(HERE / 'questions.csv'))
    ids = {r['目标题号'] for r in reviewed}
    links, questions = {}, {}
    for stem in ('geography', 'english-links', 'english-junior-grade7', 'english-junior-grade9',
                 'english-senior'):
        book = read(CONTENT / 'subjects' / (stem + '.json'))
        for q in book.get('questions', []):
            if (q['id'] in ids or q['topic'] in focus) and not q.get('preview'):
                questions[q['id']] = q
        for edge in book.get('links', []):
            key = edge['prerequisite'], edge['unlocks']
            if focus.intersection(key):
                check(key not in links, key)
                links[key] = edge
    check(len(reviewed) == len(links) == 14, 'Review coverage')
    changes = Counter()
    for r in reviewed:
        key = r['起点'], r['终点']
        edge = links.pop(key)
        check(edge['strength'] == r['复核强度'] and r['复核依据'].strip(), key)
        check(questions[r['目标题号']]['topic'] == key[1], r)
        changes[r['原强度'], r['复核强度']] += 1
    check(changes == {('required', 'helpful'): 2, ('helpful', 'helpful'): 12}, changes)
    check(len(choices) == 10 and {q['题号'] for q in choices} ==
          {k for k, q in questions.items() if q['topic'] in focus}, 'Questions')
    check(all(r['复核依据'].strip() for r in choices), 'Explanations')
    print('R820 geography · 14 links · 2 downgraded · 10 questions')


if __name__ == '__main__':
    verify()
