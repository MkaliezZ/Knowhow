"""Audit new grade 1–9 exercises against the bank, original clauses and R834 scope.

Run python3.13 tests/check_r835.py. Only original question IDs count as direct
citations. The new authored pairs are a separate layer, including the 31 older
science entries for which the original registry lacks a complete pair.
"""
import argparse
import csv
import json
import re
from collections import Counter, defaultdict
from unicodedata import normalize

from check_r833 import (
    FILES,
    ROOT,
    bank,
    check_book,
    check_question,
    check_refs,
    clauses,
    payload,
    read,
    require,
    unique,
)

SUBJECTS = ('physics', 'chemistry', 'biology', 'science')
STAGES = {'第一学段': (1, 2), '第二学段': (3, 4), '第三学段': (5, 6), '第四学段': (7, 9)}
DETAIL = {'ref', 'origin', 'grade', 'title', 'rule', 'why', 'pair'}
CHOICE = {'prompt', 'options', 'answer', 'hint', 'feedback'}


def table(name):
    with (ROOT / 'handoff/R834' / (name + '.csv')).open(encoding='utf-8-sig', newline='') as file:
        return list(csv.DictReader(file, strict=True))


def text(value):
    return isinstance(value, str) and value and value.strip() == value and '</script' not in value.lower()


def key(value):
    # Preserve case (e.g. m and M) while catching half/full-width copies.
    return ''.join(normalize('NFKC', value).split())


def check_stage(ref, section, grade):
    if ref.startswith('science/moe-science-2025/'):
        lower, upper = STAGES[section.split(' · ', 1)[0]]
    elif ref.startswith(('r824/', 'r829/')):
        section = section.translate(str.maketrans('一二三四五六', '123456'))
        match = re.search(r'([1-6])[至—]([1-6])年级', section)
        require(match, ('Unknown legacy stage', ref, section))
        lower, upper = map(int, match.groups())
    else:
        lower, upper = 7, 9
    require(lower <= grade <= upper, ('Clause stage', ref, section, grade))


def exercise(question, prompts, tag):
    require(isinstance(question, dict) and question.keys() == CHOICE, ('Question fields', tag))
    require(all(text(question[k]) for k in ('prompt', 'hint', 'feedback')), ('Question content', tag))
    options, answer = question['options'], question['answer']
    require(isinstance(options, list) and len(options) == 3 and all(map(text, options))
            and len(set(map(key, options))) == 3, ('Options', tag))
    require(type(answer) is int and 0 <= answer < len(options), ('Answer index', tag))
    prompt = key(question['prompt'])
    require(prompt not in prompts, ('Repeated prompt', tag, prompt))
    prompts.add(prompt)


def baseline(name, main, catalogue, registers):
    data = payload(name)
    topics, questions = bank(name, main)
    evidence = clauses(name, questions, main['sources'])
    subject = FILES[name]
    require(topics.keys() == data['tasks'].keys() and evidence.keys() == data['standards'].keys(),
            ('R833 task or clause inventory', subject))
    tasks = data['tasks'] | data['more']
    roster = {uid: item for uid, item in tasks.items() if 1 <= item['grade'] <= 9}
    cards = {row['学科'] + '/' + row['知识卡'] for row in catalogue if row['学科'] == subject}
    require(cards == {item['card'] for item in roster.values()} - {''}, ('Card inventory', subject))
    refs = unique((row for row in registers if row['学科'] == subject), '登记编号')
    require(refs.keys() == {ref for ref, (source, _) in evidence.items() if roster.keys() & set(source[3])},
            ('Clause inventory', subject))

    available = defaultdict(set)
    for ref, (source, _) in evidence.items():
        for origin in source[3]:
            available[origin].add(ref)
    direct_cards, direct_refs = set(), set()
    for uid, task in roster.items():
        origin = task.get('origin', uid)
        topic = topics[origin]
        require(all(topic[k] == task[k] for k in ('grade', 'band', 'title', 'goal'))
                and task['band'] == ('小学' if task['grade'] <= 6 else '初中'), ('Original task', uid))
        require(len(task['pair']) == 2, ('Original pair', uid))
        ids = [q['id'] for q in task['pair']]
        for i, q in enumerate(task['pair']):
            check_question(questions[q['id']], q, origin, i, set())
        check_book(topic, task, ids)
        check_refs(task, origin, ids, available, evidence, False)
        for ref, role in task['refs']:
            if role == '两题' and task['card']:
                require(ref in refs, ('Cross-stage pair', uid, ref))
                direct_cards.add(task['card'])
                direct_refs.add(ref)

    for ref, row in refs.items():
        source, _ = evidence[ref]
        item = data['standards'][ref]
        require(item[:4] == source and source[:3] == [row['条款'], row['课标原件'], row['学习要求']],
                ('Clause source', ref))
        selected = item[4]
        require((selected or '') == row['同条双题主例'] and bool(selected) == (ref in direct_refs),
                ('Original paired clause', ref))
        if selected:
            task = roster[selected]
            require(task['card'] and [ref, '两题'] in task['refs']
                    and row['主例题号'].split('；') == [q['id'] for q in task['pair']], ('Selected pair', ref))
            # R829 explicitly restricts the earlier shadow example to the grade 4 edition.
            year = read('standards/r829')['science-2017'][0]['grade'] if ref == 'r829/science-2017/0' else task['grade']
            check_stage(ref, source[0], year)

    require(data['details'] == read(f'standards/r833-{name}-details'), ('R833 details', subject))
    titles = {key(t['card'].split('/', 1)[1]) for t in tasks.values() if t['card']}
    titles.update(key(d['title']) for d in data['details'] + read(f'standards/r834-{name}-details'))
    prompts = {key(q['prompt']) for q in questions.values()}
    return roster, refs, cards - direct_cards, refs.keys() - direct_refs, titles, prompts, evidence


def verify():
    main = read('curriculum')
    catalogue, registers = table('catalogue'), table('standards')
    require(len(catalogue) == 620 and len(registers) == 949, 'R834 grade 1–9 scope')
    totals = Counter()
    for name in SUBJECTS:
        tasks, refs, missing_cards, missing_refs, titles, prompts, evidence = baseline(name, main, catalogue, registers)
        subject = FILES[name]
        combinations = {(t['card'], t['grade']) for t in tasks.values() if t['card']}
        covered = set()
        for task in tasks.values():
            if not task['card']:
                continue
            for ref, role in task['refs']:
                # The grade 1 shadow task's R829 evidence is for grade 4.
                if role != '两题' or ref == 'r829/science-2017/0':
                    continue
                check_stage(ref, refs[ref]['条款'], task['grade'])
                covered.add((task['card'], task['grade']))
        initial = len(combinations - covered)
        totals.update(combinations=len(combinations), missing_years=initial)
        if name == 'science':
            require(len(missing_refs) == 31 and all(ref.startswith('r824/') for ref in missing_refs),
                    ('Historical science gaps', missing_refs))
        else:
            require(not missing_refs, (subject, missing_refs))
        totals.update(cards=len({v['card'] for v in tasks.values()} - {''}), refs=len(refs),
                      missing_cards=len(missing_cards), missing_refs=len(missing_refs))
        filled, new_links, pairs = set(), 0, 0
        for suffix in (('', '-legacy') if name == 'science' else ('',)):
            rows = read(f'standards/r835-{name}{suffix}')
            require(isinstance(rows, list) and rows, ('Missing additions', name, suffix))
            if suffix:
                require(Counter(r['ref'] for r in rows) == Counter(missing_refs),
                        'Expected exactly one new pair for each uncovered historical clause')
            for row in rows:
                require(isinstance(row, dict) and row.keys() == DETAIL
                        and all(text(row[k]) for k in DETAIL - {'grade', 'pair'}), ('Entry fields', row))
                origin, ref, grade = row['origin'], row['ref'], row['grade']
                title = key(row['title'])
                require(title not in titles, ('Repeated concept', subject, title))
                titles.add(title)
                require(origin in tasks and 'origin' not in tasks[origin]
                        and tasks[origin]['card'].startswith(subject + '/'), ('Card assignment', title, origin))
                require(type(grade) is int and tasks[origin]['grade'] == grade, ('Original grade', title, grade))
                require(ref in refs and (bool(suffix) or ref.startswith(f'{name}/moe-{name}-2025/')),
                        ('Unrelated clause', title, ref))
                source, _ = evidence[ref]
                check_stage(ref, source[0], grade)
                # A new mapping must give a rationale. It never changes the original registry.
                require(row['why'] not in (row['rule'], row['title'], source[0], source[2]),
                        ('Missing independent rationale', title, ref))
                if origin not in source[3]:
                    require(not suffix, ('Wrong historical task', origin, ref))
                    new_links += 1
                require(isinstance(row['pair'], list) and len(row['pair']) == 2, ('Two steps required', title))
                for step, question in enumerate(row['pair']):
                    exercise(question, prompts, (title, step))
                filled.add(tasks[origin]['card'])
                covered.add((tasks[origin]['card'], grade))
                pairs += 1
        require(missing_cards <= filled, ('Uncovered cards', missing_cards - filled))
        require(covered == combinations, ('Uncovered card and grade', combinations - covered))
        totals.update(pairs=pairs)
        print(f'{subject} 新编 {pairs} 组，补齐 {len(missing_cards)} 张卡、{len(missing_refs)} 条旧登记，'
              f'补足 {initial} 个卡与年级组合，新挂接原任务 {new_links} 组')
    require((totals['cards'], totals['refs'], totals['missing_cards'], totals['missing_refs']) ==
            (620, 949, 17, 31), ('Coverage totals', totals))
    require((totals['combinations'], totals['missing_years'], totals['pairs']) == (990, 115, 247),
            ('Grade-specific coverage', totals))
    print(f"R835 来源核验通过，{totals['pairs']} 个要点、{2 * totals['pairs']} 道原创选择题。"
          '原双题或另配双题覆盖 620 张卡和 949 条义教登记。')


def reader_index():
    """Export the CSV routes for the browser check without rebuilding any expected IDs."""
    def report(name):
        with (ROOT / 'handoff/R835' / (name + '.csv')).open(encoding='utf-8-sig', newline='') as source:
            yield from csv.DictReader(source, strict=True)

    cards = [[r['知识卡'], int(r['主年级']), r['示例题组'], r['登记编号'], r['基础题'], r['迁移题']]
             for r in report('coverage')]
    entries = [[r['登记编号'], r['原库同条双题主例'] or r['R835新编题组'], r['课标原件']]
               for r in report('standards')]
    require(len(cards) == 990 and len(entries) == 949, 'Reader index')
    print(json.dumps([cards, entries]))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--reader-index', action='store_true', help='Pass CSV routes to the browser test')
    if parser.parse_args().reader_index:
        reader_index()
    else:
        verify()
