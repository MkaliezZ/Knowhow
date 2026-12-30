"""Reproduce the R835 study reader, grade-by-card index and separate practice/answer sheets."""
import argparse
import csv
import io
import json
from collections import Counter, defaultdict
from graphlib import TopologicalSorter
from hashlib import sha256
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

HERE = Path(__file__).resolve().parent
SOURCE = HERE.parents[1] / 'content/standards'
BASE = HERE.parent / 'R834/Knowhow-R834.zip'
BUNDLE = HERE / 'Knowhow-R835.zip'
GROUPS = ('physics', 'chemistry', 'biology', 'science', 'science-legacy')
START = b'\nfor (const [name, rows] of Object.entries({physics:'
TABLES = {'subjects': '分科', 'grades': '年级', 'details': '新增要点', 'catalogue': '知识卡',
          'standards': '课标对照', 'links': '学段内关联', 'coverage': '分年级配题',
          'exercises': '学生练习', 'answers': '参考答案'}


def check(ok, label):
    if not ok:
        raise ValueError(label)


def join(values):
    return '；'.join(v for v in values if v)


def rows(base, name):
    text = base.read('核验/' + name + '.csv').decode('utf-8-sig')
    return list(csv.DictReader(io.StringIO(text), strict=True))


def recommendations(base, topics, gaps, data):
    old = rows(base, '推荐关联')
    graph = defaultdict(set)
    degree = Counter()
    seen = set()

    def add(a, b):
        edge = frozenset((a, b))
        check(len(edge) == 2 and edge not in seen, ('Repeated recommendation', a, b))
        seen.add(edge)
        degree.update((a, b))
        graph[b].add(a)

    for r in old:
        add(r['起点'], r['终点'])
    previous = rows(base, 'R834学段内关联')
    table = [list(previous[0])] + [list(r.values()) for r in previous]
    targets = defaultdict(set)
    for r in previous:
        targets[r['起点']].add(r['终点'])
    for left, right, why in data:
        start, end = topics[left], topics[right]
        a, b = start['card'], end['card']
        check(a and b and 1 <= start['grade'] <= end['grade'] <= 9 and why.strip(), (left, right))
        add(a, b)
        gaps.difference_update((a, b))
        targets[a].add(b)
        kind = '同科' if a.split('/')[0] == b.split('/')[0] else '跨科'
        table.append([a, start['grade'], b, end['grade'], kind, why, left, right, 'R835'])
    check(not gaps and max(degree.values()) <= 4, ('Recommendation coverage', gaps, degree.most_common(3)))
    check(len(seen) == 1384 and len(table) == 383, (len(seen), len(table)))
    tuple(TopologicalSorter(graph).static_order())
    return table, targets


def update(base):
    page = base.read('index.html')
    check(page.count(START) == 1, 'Reader entry point')
    raw = {k: (SOURCE / f'r835-{k}.json').read_bytes() for k in GROUPS}
    routes = (HERE / 'links.json').read_bytes()
    payload = b','.join((k if '-' not in k else json.dumps(k)).encode() + b':' + v for k, v in raw.items())
    insert = (b'\n' + (HERE / 'register.js').read_bytes() + b'\nregisterR835({' + payload + b'},' + routes + b');')
    check(b'</script' not in insert.lower(), 'Inline data')
    tables = {
        'details': [['学科', '主年级', '知识卡', '新编要点', '规律与条件', '对应理由', '登记编号',
                     '条款', '学习要求', '课标原件', '题组编号', '基础题', '迁移题', '原例编号',
                     '该条原登记列出原例任务', '原例资料适用范围', '原例资料', '原例位置', '原例链接']],
        'exercises': [['学科', '主年级', '要点', '类型', '题号', '题干', 'A', 'B', 'C']],
        'answers': [['学科', '主年级', '要点', '类型', '题号', '答案', '选项内容', '提示', '解析', '登记编号']],
        'catalogue': [['学科', '知识卡', '核心规律', '题组主年级', '原题组', '新增题组', '原有要点',
                       '新增要点', '原库同条双题课标', '新编题组', '同科推荐（出向）', '跨科推荐（出向）',
                       '关联回顾（入向）']],
        'coverage': [['学科', '主年级', '知识卡', '配题来源', '登记编号', '示例题组', '基础题', '迁移题',
                      '原例资料范围', '本年级新编要点', '本年级新编题组']],
        'subjects': [['学科', '知识卡', '原题组', '现有题组', '原有要点', '新增要点', '现有要点', '本次涉及卡',
                      '新编题目', '原库同条双题卡', '补足卡', '在库课标', '原库同条双题登记', '补足登记',
                      '卡与年级组合', '补足组合']],
        'grades': [['学科', '主年级', '知识卡', '原题组', '现有题组', '原有要点', '新增要点', '现有要点',
                    '本次涉及卡', '新编题目', '原库同条双题卡', '补足组合']],
    }
    topics, docs = {}, {}
    direct, by_year, by_card, by_ref = (defaultdict(list) for _ in range(4))
    for group, buf in raw.items():
        name = group.split('-')[0]
        if name not in docs:
            js = base.read('study/' + name + '.js')
            d = docs[name] = json.loads(js.split(b'.push(', 1)[1][:-3])
            for key, item in (d['tasks'] | d['more']).items():
                if 1 <= item['grade'] <= 9 and item['card']:
                    topics[key] = item
                    pairs = direct[item['card'], item['grade']]
                    # The R829 shadow exercise has a grade 1 task but grade 4 evidence.
                    pairs.extend((key, code) for code, role in item['refs']
                                 if role == '两题' and code != 'r829/science-2017/0')
        d = docs[name]
        for n, item in enumerate(json.loads(buf), 1):
            uid = name + ('.r835-old.' if group.endswith('-legacy') else '.r835.') + f'{n:03d}'
            source = topics[item['origin']]
            card, grade, ref = source['card'], item['grade'], item['ref']
            section, url, outcome, tasks, selected = d['standards'][ref]
            check(grade == source['grade'] and uid not in topics and (card, grade) in direct, uid)
            check(bool(selected) != group.endswith('-legacy'), ref)
            by_year[card, grade].append(uid)
            by_card[card].append(uid)
            by_ref[ref].append(uid)
            ids = [uid + '.basic', uid + '.transfer']
            topics[uid] = dict(item, card=card, pair=[{'id': k} for k in ids])
            who = [d['subject'], grade, item['title']]
            for tag, qid, q in zip(('基础题', '迁移题'), ids, item['pair'], strict=True):
                base_info = [*who, tag, qid]
                i = q['answer']
                tables['exercises'].append([*base_info, q['prompt'], *q['options']])
                tables['answers'].append([*base_info, 'ABC'[i], q['options'][i], q['hint'], q['feedback'], ref])
            scope = '同年级' if source['scope'].startswith('同年级') else '跨年级或学段对照'
            tables['details'].append([who[0], grade, card, item['title'], item['rule'], item['why'], ref,
                                      section, outcome, url, uid, *ids, item['origin'],
                                      '是' if item['origin'] in tasks else '否', scope, *source['book']])

    def titles(keys):
        return join(topics[k]['title'] for k in keys)

    cards = rows(base, 'R834知识卡')
    gaps = {r['学科'] + '/' + r['知识卡'] for r in cards if not r['同条双题课标']}
    check(len(gaps) == 17, gaps)
    tables['links'], targets = recommendations(base, topics, gaps, json.loads(routes))
    reverse = defaultdict(list)
    for start, _, end, *_ in tables['links'][1:]:
        reverse[end].append(start)
    for r in cards:
        subject = r['学科']
        card = subject + '/' + r['知识卡']
        keys = by_card.get(card, [])
        check(r['同条双题课标'] or keys, card)
        recommendations_here = sorted(targets[card])
        tables['catalogue'].append([
            subject, r['知识卡'], r['核心规律'], r['题组主年级'], r['题组数'], len(keys),
            join((r['原有要点'], r['新增要点'])), titles(keys), r['同条双题课标'], join(keys),
            join(k for k in recommendations_here if k.startswith(subject + '/')),
            join(k for k in recommendations_here if not k.startswith(subject + '/')), join(sorted(reverse[card]))])

    clauses = rows(base, 'R834课标对照')
    tables['standards'] = [[*list(clauses[0])[:5], '原库关联知识卡', '原库同条双题主例', '原主例题号',
                            'R834直引要点', 'R835新编关联知识卡', 'R835新编要点', 'R835新编题组', '条款主例来源']]
    for r in clauses:
        ref = r['登记编号']
        keys = by_ref.get(ref, [])
        check(r['同条双题主例'] or keys, ref)
        source = '原库同条双题' if r['同条双题主例'] else 'R835新编补足'
        new_cards = join(dict.fromkeys(topics[k]['card'] for k in keys))
        tables['standards'].append([*r.values(), new_cards, titles(keys), join(keys), source])

    for r in rows(base, 'R834年级'):
        subject, grade = r['学科'], int(r['主年级'])
        block = sorted(k for k in direct if k[0].startswith(subject + '/') and k[1] == grade)
        check(len(block) == int(r['知识卡']), (subject, grade))
        for k in block:
            keys = by_year.get(k, [])
            check(direct[k] or keys, k)
            if direct[k]:
                uid, ref = max(direct[k], key=lambda p: (topics[p[0]]['scope'] == '同年级资料列两题',
                                                         topics[p[0]]['scope'].startswith('同年级')))
                scope = topics[uid]['scope']
            else:
                uid = keys[0]
                ref = topics[uid]['ref']
                scope = topics[topics[uid]['origin']]['scope'].split('资料')[0] + '原例供对照'
            origin = '原库同条双题' if direct[k] else 'R835新编补足'
            tables['coverage'].append([subject, grade, k[0], origin, ref, uid,
                                       *(q['id'] for q in topics[uid]['pair']), scope, titles(keys), join(keys)])
        old = int(r['原有要点']) + int(r['新增要点'])
        new = sum(len(by_year.get(k, [])) for k in block)
        complete = sum(bool(direct[k]) for k in block)
        tables['grades'].append([subject, grade, len(block), r['题组'], int(r['题组']) + new, old,
                                 new, old + new, sum(k in by_year for k in block), 2 * new, complete,
                                 len(block) - complete])
    for r in rows(base, 'R834分科'):
        s = r['学科']
        old = int(r['现有要点'])
        grades = [v for v in tables['grades'][1:] if v[0] == s]
        new = sum(v[6] for v in grades)
        touched = sum(k.startswith(s + '/') for k in by_card)
        missing = sum(v['学科'] == s and not v['同条双题课标'] for v in cards)
        registered = int(r['有同条题组的课标'])
        summary = [s, r['知识卡'], r['题组'], int(r['题组']) + new, old, new, old + new, touched,
                   2 * new, int(r['知识卡']) - missing, missing, r['在库课标'], registered,
                   int(r['在库课标']) - registered, sum(v[2] for v in grades), sum(v[-1] for v in grades)]
        tables['subjects'].append(summary)
        print(*summary)
    check((len(cards), len(clauses), len(direct)) == (620, 949, 990), 'Scope')
    check(len(tables['details']) == 248 and len(tables['answers']) == 495, 'Practice inventory')
    check(sum(not v for v in direct.values()) == 115, 'Original grade and card coverage')
    return page.replace(START, insert + START), tables


def build(write):
    def save(name, content):
        path = HERE / name
        if write and (not path.exists() or path.read_bytes() != content):
            path.write_bytes(content)
        check(path.read_bytes() == content, path)

    check(sha256(BASE.read_bytes()).hexdigest() ==
          'd8ce05e97cd8d07e9f54cf720923ebad4273e0eef76225ff6c1793c96c5da18b', BASE)
    with ZipFile(BASE) as base:
        page, tables = update(base)
        reports = {}
        for name, rows in tables.items():
            buffer = io.StringIO(newline='')
            csv.writer(buffer, lineterminator='\n').writerows(rows)
            raw = buffer.getvalue().encode('utf-8-sig')
            save(name + '.csv', raw)
            reports['核验/R835' + TABLES[name] + '.csv'] = raw

        def members():
            for name in base.namelist():
                yield name, page if name == 'index.html' else base.read(name)
            yield from reports.items()

        if write:
            with ZipFile(BUNDLE, 'w') as archive:
                for name, content in members():
                    info = ZipInfo(name)
                    info.create_system = 3
                    info.external_attr = 0o100644 << 16
                    archive.writestr(info, content, compress_type=ZIP_DEFLATED, compresslevel=7)
        with ZipFile(BUNDLE) as archive:
            check(archive.namelist() == base.namelist() + list(reports), 'Archive inventory')
            for name, content in members():
                check(archive.read(name) == content, name)
    digest = sha256(BUNDLE.read_bytes()).hexdigest()
    save('SHA256SUMS.txt', f'{digest}  {BUNDLE.name}\n'.encode())
    print(digest, BUNDLE.stat().st_size)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true', help='Regenerate CSV tables and offline ZIP')
    build(parser.parse_args().write)
