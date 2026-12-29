"""Rebuild the learner index and the complete topic/edge decision tables from the catalog."""
import argparse
from collections import Counter, defaultdict
import csv
import io
import json
from pathlib import Path
import re
from runpy import run_path
import unicodedata
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

import humanities
import languages
import mathematics
import stem

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
CONTENT = ROOT / 'content'
INDEX = CONTENT / 'concepts.json'
PACKAGE = HERE / 'Knowhow-R822.zip'
PRIOR = run_path(str(HERE.parent / 'R810/audit.py'))
read, check = PRIOR['read'], PRIOR['check']
ORDER = '数学 英语 语文 科学 物理 化学 生物 地理 信息科技 技术与工程 历史 道德与法治 思想政治 艺术 体育与健康 劳动 综合实践活动 学前发展与幼小衔接 日语 俄语 德语 法语 西班牙语'.split()
MODULES = [mathematics, languages, stem, humanities]
RANK = {s: i for i, s in enumerate(ORDER)}


def dispatch(subject):
    if subject == '数学':
        return mathematics
    if subject in languages.LANGUAGES:
        return languages
    if subject in humanities.BOOKS:
        return humanities
    return stem


def encode(value):
    return json.dumps(value, ensure_ascii=False, separators=(',', ':')).replace('<', r'\u003c')


def terms(text):
    text = unicodedata.normalize('NFKC', text.lower())
    words = set(re.findall(r'[a-zа-яё]{3,}', text))
    for word in re.findall(r'[\u3400-\u9fff]{2,}', text):
        words.update(word[i:i+2] for i in range(len(word)-1))
    return words.difference(('可以', '根据', '说明', '选择', '记录', '比较', '判断', '信息',
                             '问题', '不同', '材料', '变化', '情况', '相同', '一个', '表达',
                             '通过', '需要', '两个', '使用', 'the', 'and', 'for', 'with'))


def load(source_labels=None):
    topics, questions, links = {}, {}, []
    by_task = defaultdict(lambda: [[], []])
    for path in [CONTENT / 'curriculum.json', *sorted((CONTENT / 'subjects').glob('*.json'))]:
        book = read(path)
        if source_labels is not None:
            for code, source in book['sources'].items():
                source_labels[code] = source['label']
        for topic in book['topics']:
            key = topic['id']
            check(key not in topics and topic['subject'] in RANK, key)
            check(all(topic[k].strip() for k in ('title', 'goal', 'explanation')), key)
            topics[key] = topic
        links.extend(book['links'])
        for q in book['questions']:
            if q.get('preview'):
                continue
            key = q['id']
            check(key not in questions, key)
            questions[key] = q
            by_task[q['topic']][int(bool(q.get('transfer')))].append(key)
    check(set(by_task) <= topics.keys(), 'Unknown question topic')
    modes = {}
    for key, t in topics.items():
        basic, transfer = by_task[key]
        check(bool(basic and transfer) or (not basic and not transfer and t.get('observations')), key)
        for e in t.get('editions', []):
            ids = e.get('diagnostic_questions', [])
            if ids:
                check(len(ids) == len(set(ids)) and set(ids) <= set(basic + transfer), (key, ids))
        if basic:
            modes[key] = {False, True}
    groups = PRIOR['graph'](topics, links, modes)
    check(all(not g['backwards'] for g in groups.values()), 'Grade inversion')
    PRIOR['check_review'](topics, links)
    check(set(t['subject'] for t in topics.values()) == set(ORDER), 'Subject inventory')
    return topics, by_task, questions, links


def standards(topics, questions):
    """Index only explicit clause references. A shared chapter is not an aligned exercise."""
    listed, cited = defaultdict(set), defaultdict(set)
    for path in sorted((CONTENT / 'standards').glob('*.json')):
        data = read(path)
        if not isinstance(data, dict):
            continue
        for source, clauses in data.items():
            if not isinstance(clauses, list):
                continue
            for index, c in enumerate(clauses):
                if not isinstance(c, dict) or not c.get('outcome'):
                    continue
                ref = (path.stem, source, index)
                for key in c.get('topics', []):
                    if isinstance(key, str) and key in topics:
                        listed[key].add(ref)
                for qid in c.get('questions', []):
                    if isinstance(qid, str) and qid in questions:
                        cited[qid].add(ref)
    return listed, cited


def anchor(key, topic, modes, listed, cited, reviewed):
    basic, transfer = modes
    if not basic:
        return ('', '', '日常观察', '')
    if key in reviewed:
        q = reviewed[key]
        pair = q['basic'], q['transfer']
        check(pair[0] in basic and pair[1] in transfer, key)
    else:
        pairs = [tuple(e['diagnostic_questions']) for e in topic.get('editions', [])
                 if len(e.get('diagnostic_questions', [])) == 2
                 and e['diagnostic_questions'][0] in basic and e['diagnostic_questions'][1] in transfer
                 and e.get('grade', topic['grade']) == topic['grade']]
        pairs.append((basic[0], transfer[0]))
        pair = max(pairs, key=lambda p: bool(cited[p[0]] & cited[p[1]]))
    a, b = pair
    common = cited[a] & cited[b]
    kind = ('同条直引两题' if common else '分条直引' if cited[a] and cited[b] else
            '单题直引' if cited[a] or cited[b] else '仅条目' if listed[key] else '未见直接登记')
    refs = common or cited[a] | cited[b] or listed[key]
    return (a, b, kind, ' '.join(f'{f}/{s}/{i}' for f, s, i in sorted(refs)))


def snapshot():
    # Explicitly reviewed examples are a fallback when a narrow rule does not fire.
    anchors = {}
    for f in sorted((CONTENT / 'essentials').glob('*.json')):
        if f.name == 'relations.json':
            continue
        for c in read(f):
            for key in c['topics']:
                check(key not in anchors, key)
                anchors[key] = c['title'], c['rule']
    return anchors


def resource(t):
    if t.get('observations'):
        return '观察材料'
    if t['subject'] in languages.LANGUAGES and (
            t['unit'] in {'词汇', '主题词表'} or t['title'].startswith('词汇「')):
        return '词表与用例'
    if re.search('逐页|按页|原页|研读|原书|课文|课后|精读', t['unit']):
        return '教材例题与阅读'
    return '保留原任务'


def classify(topics, questions, by_task, reviewed):
    listed, cited = standards(topics, questions)
    anchors = snapshot()
    members, rules = defaultdict(list), {}
    where, evidence, scores, roles = {}, {}, {}, {}
    for key, t in topics.items():
        item = anchor(key, t, by_task[key], listed, cited, reviewed['tasks'])
        evidence[key] = item
        matched = dispatch(t['subject']).classify(t)
        if not matched and key not in anchors:
            roles[key] = resource(t)
            continue
        title, rule = matched or anchors[key]
        group = t['subject'] + '/' + title
        if group in rules and rules[group] != rule and not matched:
            roles[key] = resource(t)
            continue
        check(not matched or group not in rules or rules[group] == rule, ('conflicting rules', group))
        check(title.strip() and rule.strip() and len(rule) > 9, group)
        rules[group] = rule
        where[key] = group
        roles[key] = '知识点下的任务' if matched else '已核代表题'
        members[group].append(key)
        words = terms(title)
        detail = terms(t['title'] + ' ' + t['goal'])
        prompt = terms(' '.join(questions[q]['prompt'] + ' ' + questions[q]['feedback']
                                for q in item[:2] if q))
        # Rank concrete worked examples; a text overlap does not create a knowledge link.
        # R824 documents the already selected examples. Do not feed those decisions
        # back into selection and displace the examples that were actually reviewed.
        prior_pair = item[2] == '同条直引两题' and not item[3].startswith('r824/')
        scores[key] = (4 * bool(key in anchors) + 3 * len(words & detail) + 2 * len(words & prompt)
                       + min(4, len(terms(rule) & prompt)) + prior_pair)
    return members, rules, where, evidence, scores, roles


def reviewed_pairs(reviewed):
    """Use targeted reviews as a source of examples, never as a blanket prerequisite."""
    pairs = {(r['from'], r['to']): r['reason'] for r in reviewed['links']}
    for source in ('R810/cross-review.csv', 'R819/relations.csv', 'R820/relations.csv', 'R821/relations.csv'):
        with (HERE.parent / source).open(encoding='utf-8-sig', newline='') as stream:
            for row in csv.DictReader(stream):
                if row.get('本题用途') not in (None, '辅助', '必要'):
                    continue
                pairs[row['起点'], row['终点']] = row['复核依据']
    return pairs


def endpoints(e):
    return e['prerequisite'], e['unlocks']


def review_graph(edges, where, evidence, scores, topics, reviewed, definitions):
    prior = reviewed_pairs(reviewed)
    names = defaultdict(set)
    for group in set(where.values()):
        subject, title = group.split('/', 1)
        names[title].add(group)
        names[group].add(group)
    rules = {}
    for module in MODULES:
        for start, end, note in module.LINKS:
            for a in sorted(names[start]):
                for b in sorted(names[end]):
                    if a == b or ('/' not in start and '/' not in end
                                  and a.split('/')[0] != b.split('/')[0] and
                                  (len(names[start]) > 1 or len(names[end]) > 1)):
                        continue
                    rules[a, b] = note
    uses = Counter(PRIOR['normalized'](e['reason']) for e in edges)
    # A change to either concept assignment requires a new teaching decision.
    with (HERE / 'review.csv').open(encoding='utf-8-sig', newline='') as source:
        decisions = {(r['起点任务'], r['终点任务']): r for r in csv.DictReader(source)}
    required = defaultdict(set)
    for edge in edges:
        a, b = endpoints(edge)
        if edge['strength'] == 'required':
            required[a].add(b)
    # Remove a shortcut only when another all-required route goes through a third task.
    cases, candidates = {}, defaultdict(list)
    for e in edges:
        a, b = endpoints(e)
        x, y = where.get(a), where.get(b)
        review = decisions.get((a, b))
        if review and review['判断'] == '不推荐':
            status = '复核未选'
        elif not x or not y:
            status = '资料层'
        elif definitions[x] == definitions[y]:
            status = '概念内部'
        elif (not evidence[a][0] or not evidence[b][0]) and not (
                review and all(topics[k].get('observations') and not evidence[k][0] for k in (a, b))):
            status = '观察活动'
        elif any(b in required[mid] for mid in required[a]):
            status = '已有两步先修'
        elif review and (x, y) == (review['起点知识'], review['终点知识']):
            source = rules.get((x, y))
            note = review['说明'] or source or prior.get((a, b))
            check(note and review['判断'] in ('保留', '改写'), (a, b))
            status = '同一概念对'
            candidates[x, y].append((a, b, note, bool(source)))
        elif uses[PRIOR['normalized'](e['reason'])] > 1:
            status = '理由复用'
        else:
            status = '仅原任务关系'
        cases[a, b] = status

    proposals = []
    for (x, y), group in candidates.items():
        def rank(c):
            a, b, _, authored = c
            return (authored, (a, b) in prior, min(scores[a], scores[b]), scores[a] + scores[b])
        a, b, note, authored = max(group, key=rank)
        proposals.append((rank((a, b, note, authored)), x, y, a, b, note, authored))
    kept = []
    adjacent, degree = defaultdict(set), Counter()

    def reaches(start, target):
        todo, seen = [start], set()
        while todo:
            cur = todo.pop()
            if cur == target:
                return True
            if cur not in seen:
                seen.add(cur)
                todo.extend(adjacent[cur])
        return False

    for _, x, y, a, b, note, authored in sorted(proposals, reverse=True):
        first, second = definitions[x], definitions[y]
        if reaches(second, first) or reaches(first, second):
            cases[a, b] = '已有路径或反向'
            continue
        if max(degree[first], degree[second]) >= 4:
            cases[a, b] = '保留较少联系'
            continue
        check(note.strip() and topics[a]['grade'] <= topics[b]['grade'], (a, b))
        adjacent[first].add(second)
        degree.update((first, second))
        # Paired observations have no quiz evidence and never imply a scored prerequisite.
        scope = 2 if not evidence[a][0] else int(not authored)
        cases[a, b] = ('概念联系', '例题联系', '观察联系')[scope]
        kept.append([x, y, note, a, b, scope])
    check(len(cases) == len(edges), 'Unaccounted edge')
    check(decisions.keys() <= cases.keys(), 'Review points to an unknown task pair')
    for (a, b), row in decisions.items():
        check(row['判断'] in {'保留', '改写', '不推荐'}, row)
        check(row['判断'] == '保留' or row['说明'].strip(), row)
        if row['判断'] != '不推荐':
            check((where.get(a), where.get(b)) == (row['起点知识'], row['终点知识']), row)
    return cases, sorted(kept)


def sheet(rows):
    stream = io.StringIO(newline='')
    writer = csv.writer(stream, lineterminator='\n')
    for row in rows:
        writer.writerow(row)
    return stream.getvalue().encode('utf-8-sig')


def example(q):
    if (q.get('audio') or q.get('figure') or len(q['prompt']) > 240 or
            re.search(r'如图|下图|如表|下表|图示|图中|根据图|图\s*\d|表\s*\d|原文|第\s*\d+\s*页|'
                      r'听录音|听音|播放|据课文|根据视频|见课文|[Ll]isten (and|to)|[Ll]ook at the (picture|map)',
                      q['prompt'])):
        return None
    if q['type'] == 'choice':
        answer = q['options'][q['correct']]
    elif 'value' in q:
        answer = str(q['value']) + q.get('unit', '')
    elif q.get('accepted'):
        answer = q['accepted'][0]
    else:
        return None
    return [q['id'], q['prompt'], q.get('options', []), answer, q['feedback']]


def cards(members, rules, scores, topics, evidence, questions, linked):
    skip = set(read(HERE / 'no-example.json'))
    check(skip <= questions.keys(), 'Unknown exercise exclusion')
    result = []
    extra = {}

    def priority(tid):
        basic = evidence[tid][0]
        unavailable = bool(basic and (basic in skip or example(questions[basic]) is None))
        return unavailable, basic in skip, not basic and tid not in linked, -scores[tid], topics[tid]['grade'], tid

    for key in members:
        subject, title = key.split('/', 1)
        ids = sorted(members[key], key=priority)
        reps = []
        grades = set()
        for tid in ids:
            t = topics[tid]
            grade = t['grade']
            slot = t['band'], grade
            if slot in grades and tid not in linked:
                continue
            basic = evidence[tid][0]
            item = example(questions[basic]) if basic and basic not in skip else None
            observation = t['observations'][0] if not basic else None
            goal = ''
            if not item and not observation:
                goal = t['goal'] if t['goal'].rstrip('。') != t['title'] else t['explanation']
            row = [tid, grade, t['band'], t['title'], item, observation, goal]
            if slot in grades:
                extra[tid] = row
            else:
                grades.add(slot)
                reps.append(row)
        result.append(dict(subject=subject, title=title, rule=rules[key], examples=reps,
                           count=len(ids)))
    result.sort(key=lambda r: (RANK[r['subject']], min(x[1] for x in r['examples']),
                               -r['count'], r['title']))
    return result, extra


def render(index):
    ui = ROOT / 'ui'
    html = (ui / 'concepts.html').read_text()
    style = (ui / 'style.css').read_text() + '\n' + (ui / 'concepts.css').read_text()
    code = (ui / 'concepts.js').read_text()
    return html.replace('@@STYLE@@', style).replace('@@CODE@@', code).replace('@@DATA@@', index).encode()


def package(files):
    stream = io.BytesIO()
    with ZipFile(stream, 'w') as z:
        for name, value in files.items():
            info = ZipInfo(name)
            info.create_system = 3
            info.external_attr = 0o100644 << 16
            z.writestr(info, value, compress_type=ZIP_DEFLATED, compresslevel=8)
    return stream.getvalue()


def build(write=False):
    topics, by_task, questions, links = load()
    reviewed = read(CONTENT / 'textbooks/essential-links.json')
    members, rules, where, evidence, scores, roles = classify(topics, questions, by_task, reviewed)
    cases, kept = review_graph(links, where, evidence, scores, topics, reviewed, rules)
    linked = {tid for edge in kept for tid in edge[3:5]}
    data, extra = cards(members, rules, scores, topics, evidence, questions, linked)
    check({c['subject'] for c in data} == set(ORDER), 'Missing subject')
    totals = Counter(t['subject'] for t in topics.values())
    mapped = Counter(topics[key]['subject'] for key in where)
    counts = Counter(c['subject'] for c in data)
    unique = len(set(rules.values()))
    check(unique == len(set((c['title'], c['rule']) for c in data)), 'Ambiguous rule')
    print('Distinct knowledge points', unique)
    print('Tasks', len(topics), len(where), len(topics) - len(where), 'concepts', len(data),
          'questions', len(questions), 'original links', len(links))
    print('Decision counts', dict(Counter(roles.values())), dict(Counter(cases.values())))
    print('Concept links', len(kept), 'cross subject',
          sum(topics[k[3]]['subject'] != topics[k[4]]['subject'] for k in kept))
    index = encode({'cards': data, 'links': kept, 'linked': extra}) + '\n'
    summary = sheet([['学科', '核验条目', '归入知识点', '仅留资料', '精简知识点']] +
                    [[s, totals[s], mapped[s], totals[s] - mapped[s], counts[s]] for s in ORDER])
    # Keep exhaustive traceability in teacher tables, away from the short learner cards.
    def task_rows():
        yield ['原编号', '学科', '学段', '主年级', '原任务', '处理', '知识点', '基础题', '迁移题',
               '课标匹配', '登记文件/来源/从零起条号']
        for key, t in sorted(topics.items()):
            yield [key, t['subject'], t['band'], t['grade'], t['title'], roles[key], where.get(key, ''),
                   *evidence[key]]

    def link_rows():
        yield ['起点', '终点', '范围', '原强度', '起点知识', '终点知识', '处理', '目标基础题', '目标迁移题']
        for e in links:
            a, b = endpoints(e)
            scope = '同科' if topics[a]['subject'] == topics[b]['subject'] else '跨科'
            yield [a, b, scope, e['strength'], where.get(a, ''), where.get(b, ''), cases[a, b],
                   *evidence[b][:2]]

    kept_csv = sheet([['起点', '终点', '说明', '依据起点', '依据终点', '范围']] +
                     [[x, y, why, a, b, ('方法', '例题', '观察')[scope]] for x, y, why, a, b, scope in kept])
    tables = {HERE / 'subjects.csv': summary, HERE / 'links.csv': kept_csv, INDEX: index.encode()}
    files = {'index.html': render(index), '核验/分科.csv': summary, '核验/推荐关联.csv': kept_csv,
             '核验/条目.csv': sheet(task_rows()), '核验/关联.csv': sheet(link_rows())}
    if write:
        for file, raw in tables.items():
            file.write_bytes(raw)
        PACKAGE.write_bytes(package(files))
    for file, raw in tables.items():
        check(file.read_bytes() == raw, file)
    with ZipFile(PACKAGE) as archive:
        check(archive.namelist() == list(files), PACKAGE)
        for name, raw in files.items():
            check(archive.read(name) == raw, name)
    print('Checked', PACKAGE.name, len(files), 'files')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    build(parser.parse_args().write)
