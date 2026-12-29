"""Check the published R822 files against the catalog without importing the builder."""
from collections import Counter, defaultdict
import csv
from graphlib import TopologicalSorter
from io import TextIOWrapper
import json
from pathlib import Path
import re
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
CONTENT = ROOT / 'content'
OUT = ROOT / 'handoff/R822'


def check(condition, detail):
    if not condition:
        raise AssertionError(detail)


def rows(stream):
    with TextIOWrapper(stream, encoding='utf-8-sig', newline='') as text:
        for row in csv.DictReader(text, strict=True):
            check(None not in row and None not in row.values(), row)
            yield row


def sources(shown):
    topics, questions, edges = {}, {}, {}
    for path in [CONTENT / 'curriculum.json', *sorted((CONTENT / 'subjects').glob('*.json'))]:
        book = json.loads(path.read_bytes())
        for t in book['topics']:
            key = t['id']
            check(key not in topics, key)
            topics[key] = (t['subject'], t['grade'], t['band'], t['title'], t['goal'],
                           next(iter(t.get('observations', [])), None), t['explanation'])
        for q in book['questions']:
            if q.get('preview'):
                continue
            key = q['id']
            check(key not in questions, key)
            questions[key] = (q['topic'], bool(q.get('transfer')))
            if key in shown:
                item = shown.pop(key)
                answer = (q['options'][q['correct']] if q['type'] == 'choice' else
                          str(q['value']) + q.get('unit', '') if 'value' in q else q['accepted'][0])
                check(not q.get('audio') and not q.get('figure'), key)
                check(item[1:] == [q['prompt'], q.get('options', []), answer, q['feedback']], key)
        for edge in book['links']:
            key = edge['prerequisite'], edge['unlocks']
            check(key not in edges and edge['reason'].strip(), key)
            edges[key] = edge['strength']
    check(not shown, 'Missing original question')
    check((len(topics), len(edges)) == (43507, 83515), 'Unexpected R822 source inventory')
    return topics, questions, edges


def check_tasks(package, topics, questions):
    groups, exercises = {}, {}
    for row in rows(package.open('核验/条目.csv')):
        key = row['原编号']
        check(key in topics and key not in groups, key)
        subject, grade, band, title, _, observation, _ = topics[key]
        check((row['学科'], row['主年级'], row['学段'], row['原任务']) ==
              (subject, str(grade), band, title), key)
        group = row['知识点']
        check(bool(group) == (row['处理'] in {'知识点下的任务', '已核代表题'}), key)
        check(not group or group.startswith(subject + '/'), key)
        groups[key] = group
        pair = exercises[key] = row['基础题'], row['迁移题']
        if not any(pair):
            check(observation and row['课标匹配'] == '日常观察', key)
        else:
            for transfer, qid in enumerate(pair):
                check(questions.get(qid) == (key, bool(transfer)), (key, qid))
        check(bool(row['登记文件/来源/从零起条号']) ==
              (row['课标匹配'] not in {'日常观察', '未见直接登记'}), key)
    check(groups.keys() == topics.keys(), 'Task inventory mismatch')
    # Sentinels for a rectangle proved using triangles, and sounds vs. articles.
    for key, group in {
        'math.prove-and-use-equal-rectangle-diagonals-and-their-four-equal-half-lengths':
            '数学/平行四边形及特殊情形',
        'math.prob-recover-a-marginal-from-independent-overlap': '数学/条件概率与独立性',
        'english.short-vowel-decoding': '英语/短元音和不发音的 e',
        'english.indefinite-article-first-sound': '英语/冠词与特指',
    }.items():
        check(groups[key] == group, (key, groups[key]))
    return groups, exercises


def check_cards(package, index, topics, groups, exercises):
    cards = index['cards']
    excluded = set(json.loads((OUT / 'no-example.json').read_bytes()))
    counts = Counter(filter(None, groups.values()))
    grades = defaultdict(set)
    for tid, group in groups.items():
        if group:
            grades[group].add(topics[tid][1:3])

    def check_entry(row):
        tid, grade, band, title, item, observation, goal = row
        source = topics[tid]
        check(source[1:4] == (grade, band, title), tid)
        fallback = source[4] if source[4].rstrip('。') != title else source[6]
        check(goal == ('' if item or observation else fallback), tid)
        check(observation == (None if any(exercises[tid]) else source[5]), tid)
        if item:
            qid = item[0]
            check(qid == exercises[tid][0] and qid not in excluded, tid)

    rules, titles = {}, {}
    displayed = set()
    for card in cards:
        name = card['subject'] + '/' + card['title']
        rule = card['rule']
        check(name not in rules and counts[name] == card['count'] > 0, name)
        check(card['title'].strip() and rule.strip() == rule and len(rule) >= 10, name)
        check(titles.setdefault(rule, card['title']) == card['title'], name)
        if card['subject'] == '数学':
            check(not re.search(r'[\u3400-\u9fff]\|[\u3400-\u9fff]', rule), name)
        rules[name] = rule
        seen = set()
        for entry in card['examples']:
            check_entry(entry)
            tid = entry[0]
            slot = tuple(entry[1:3])
            check(groups[tid] == name and slot not in seen, (name, tid))
            seen.add(slot)
            displayed.add(tid)
        check(seen == grades[name], ('Missing representative grade', name))
    # A link may target another exercise in a slot that already has a representative.
    endpoints = {tid for link in index['links'] for tid in link[3:5]}
    check(index['linked'].keys() == endpoints - displayed, 'Missing or orphaned link targets')
    for key, entry in index['linked'].items():
        check(key == entry[0], key)
        check_entry(entry)
    check(counts.keys() == rules.keys(), 'Orphan card or missing concept')
    totals = Counter(t[0] for t in topics.values())
    mapped = Counter(topics[t][0] for t, group in groups.items() if group)
    by_subject = Counter(c['subject'] for c in cards)
    remaining = set(totals)
    for row in rows(package.open('核验/分科.csv')):
        s = row['学科']
        remaining.remove(s)
        check(tuple(int(row[k]) for k in ('核验条目', '归入知识点', '仅留资料', '精简知识点')) ==
              (totals[s], mapped[s], totals[s] - mapped[s], by_subject[s]), s)
    check(not remaining and totals.keys() == by_subject.keys(), remaining)
    return rules


def check_published_strength(pair, archived, current):
    """R822 and R823 predate the R828 review of initial-sound discrimination."""
    if pair == ('english.alphabet-match-upper-and-lower', 'english.first-sound-letter-not-letter-name'):
        check((archived, current) == ('required', 'helpful'), pair)
    else:
        check(archived == current, pair)


def check_links(package, links, topics, edges, groups, exercises, rules):
    review = {}
    for row in rows((OUT / 'review.csv').open('rb')):
        pair = row['起点任务'], row['终点任务']
        check(pair in edges and pair not in review, pair)
        review[pair] = row
    rejected = {(r['起点'], r['终点']) for r in rows((OUT.parent / 'R821/relations.csv').open('rb'))
                if r['本题用途'] == '存疑'}
    check(len(rejected) == 6, 'R821 boundary cases changed')
    decisions = {}
    for row in rows(package.open('核验/关联.csv')):
        a, b = pair = row['起点'], row['终点']
        check(pair in edges and pair not in decisions, pair)
        scope = '同科' if topics[a][0] == topics[b][0] else '跨科'
        check_published_strength(pair, row['原强度'], edges[pair])
        check((row['范围'], row['起点知识'], row['终点知识']) ==
              (scope, groups[a], groups[b]), pair)
        check((row['目标基础题'], row['目标迁移题']) == exercises[b], pair)
        check(row['处理'].strip(), pair)
        decisions[pair] = row['处理']
    check(decisions.keys() == edges.keys(), 'Missing edge decisions')
    selected = set()
    degree = Counter()
    graph = {rule: set() for rule in rules.values()}
    scopes = Counter()
    published = []
    for x, y, note, a, b, scoped in links:
        pair = a, b
        check(pair not in rejected and pair not in selected, pair)
        selected.add(pair)
        check(scoped in (0, 1, 2) and decisions[pair] == ('概念联系', '例题联系', '观察联系')[scoped], pair)
        check(topics[a][1] <= topics[b][1], pair)
        if scoped == 2:
            check(all(topics[k][5] and not any(exercises[k]) for k in pair), pair)
        else:
            check(all(exercises[a] + exercises[b]), pair)
        review_row = review[pair]
        check(review_row['判断'] in {'保留', '改写'} and note.strip(), pair)
        check((x, y) == (groups[a], groups[b]) == (review_row['起点知识'], review_row['终点知识']), pair)
        if review_row['说明']:
            check(note == review_row['说明'], pair)
        start, end = rules[x], rules[y]
        check(start != end and start not in graph[end], (x, y))
        graph[end].add(start)
        degree.update((start, end))
        scopes[topics[a][0] != topics[b][0]] += 1
        published.append((x, y, note, a, b, ('方法', '例题', '观察')[scoped]))
    check(selected == {k for k, v in decisions.items() if v in {'概念联系', '例题联系', '观察联系'}}, 'Unlisted links')
    check(scopes[True] and scopes[False] and max(degree.values()) <= 4, degree.most_common(4))
    # All subject aliases for one definition share the same graph vertex.
    check(len(tuple(TopologicalSorter(graph).static_order())) == len(set(rules.values())), 'Bad graph')
    check(published == [tuple(r.values()) for r in rows(package.open('核验/推荐关联.csv'))], 'Recommended links')
    return scopes


def main():
    raw = (CONTENT / 'concepts.json').read_bytes()
    index = json.loads(raw)
    entries = [e for c in index['cards'] for e in c['examples']]
    examples = [e[4] for e in [*entries, *index['linked'].values()] if e[4]]
    shown = {item[0]: item for item in examples}
    check(len(shown) == len(examples), 'Duplicate displayed exercise')
    topics, questions, edges = sources(shown)
    with ZipFile(OUT / 'Knowhow-R822.zip') as package:
        files = {'index.html', '核验/分科.csv', '核验/条目.csv', '核验/关联.csv', '核验/推荐关联.csv'}
        check(set(package.namelist()) == files and len(package.namelist()) == len(files), 'ZIP members')
        check(b'mountConcepts(' + raw + b');' in package.read('index.html'), 'Offline data differs')
        for name, file in [('分科', 'subjects'), ('推荐关联', 'links')]:
            check(package.read(f'核验/{name}.csv') == (OUT / (file + '.csv')).read_bytes(), name)
        groups, exercises = check_tasks(package, topics, questions)
        rules = check_cards(package, index, topics, groups, exercises)
        scopes = check_links(package, index['links'], topics, edges, groups, exercises, rules)
    print(f'R822 checked {len(groups)} tasks, {len(edges)} edges, {len(rules)} subject cards, '
          f'{len(set(rules.values()))} unique rules, {scopes[False]} same-subject and {scopes[True]} cross-subject links')


if __name__ == '__main__':
    main()
