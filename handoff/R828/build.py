"""Build the grade 1–9 exercise layer and offline reader from the catalog and the R827 snapshot."""
from argparse import ArgumentParser
from base64 import b64encode
from collections import Counter, defaultdict
from graphlib import TopologicalSorter
from hashlib import sha256
from io import TextIOWrapper
from pathlib import Path
from runpy import run_path
import csv
import sys
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
CONTENT = ROOT / 'content'
SOURCE = HERE.parent / 'R827/Knowhow-R827.zip'
GUIDE = HERE / 'Knowhow-R828-grades-1-9.zip'
DEST = CONTENT / 'practice/grade-concepts.json'
PACKAGE = HERE / 'Knowhow-R828.zip'
sys.path.insert(0, str(ROOT / 'tests'))
sys.path.insert(0, str(HERE.parent / 'R822'))
from export_core_practice import figure_svg

base = run_path(str(HERE.parent / 'R822/build.py'))
read, check, sheet, encode = (base[k] for k in ('read', 'check', 'sheet', 'encode'))
SUBJECTS = {'英语': ('english', 'en-comp-2025'), '数学': ('math', 'moe-math-2025')}
SPEED = 'math.uniform-speed-distance-time-roles'
FASTER = 'english.comparison-adjective-than'


def rows(z, name):
    with TextIOWrapper(z.open(name + '.csv'), encoding='utf-8-sig', newline='') as f:
        yield from csv.reader(f, strict=True)


def guides():
    with ZipFile(GUIDE) as archive:
        for s in SUBJECTS:
            for g in range(1, 10):
                table = rows(archive, f'grade-{g}/{s}/teacher/年级与学段')
                header = next(table)
                for line in table:
                    row = dict(zip(header, line, strict=True))
                    check(int(row['年级']) == g, row['知识点编号'])
                    yield row['知识点编号'], row


def load():
    topics, bank, edges = {}, {}, {}
    files = [CONTENT / 'curriculum.json', *sorted((CONTENT / 'subjects').glob('english-*.json')),
             CONTENT / 'subjects/math.json']
    for path in files:
        part = read(path)
        topics.update({t['id']: t for t in part['topics']
                       if t['subject'] in SUBJECTS and 1 <= t['grade'] <= 9})
        bank.update({q['id']: q for q in part['questions'] if not q.get('preview')})
        edges.update({(e['prerequisite'], e['unlocks']): e['strength'] for e in part['links']})
    return topics, bank, edges


def card_key(card):
    return card['subject'] + '/' + card['title']


def regroup(cards, linked, records, topics, changes):
    """Keep existing examples (even when two now share a grade). Fill newly vacant grade slots."""
    revised, moves, retired = set(), {}, []
    audit = [['学科', '年级', '原任务编号', '原知识点', '现知识点', '调整依据']]
    priority = set()
    for s, data in changes.items():
        priority.update(data.get('prefer', []))
        for title, rule in data['rules'].items():
            key = s + '/' + title
            check(key not in cards and rule.strip(), key)
            cards[key] = dict(subject=s, title=title, rule=rule, examples=[], count=0)
            revised.add(key)
        for tid, title in data['moves'].items():
            old = records[tid][6]
            new = s + '/' + title
            reason = data['why'][tid]
            check(topics[tid]['subject'] == s and old != new and new in cards and reason.strip(), tid)
            if old:
                before = cards[old]
                for ex in before['examples'][:]:
                    if ex[0] == tid:
                        before['examples'].remove(ex)
                        cards[new]['examples'].append(ex)
                revised.add(old)
            revised.add(new)
            moves[tid] = new
            records[tid][5:7] = ['知识点下的任务', new]
            audit.append([s, topics[tid]['grade'], tid, old, new, reason])
    groups = defaultdict(list)
    for tid, row in records.items():
        if row[6]:
            groups[row[6]].append(tid)
    for key in sorted(revised):
        card = cards[key]
        card['count'] = len(groups[key])
        if not groups[key]:
            retired.append(key)
            del cards[key]
            continue
        examples = card['examples']
        slots = {(ex[1], ex[2]) for ex in examples}
        for tid in sorted(groups[key], key=lambda t: (t not in priority, t not in moves, t in linked, t)):
            band, year, title = records[tid][2:5]
            slot = int(year), band
            if slot not in slots:
                check(tid in topics and tid not in linked, (key, slot, tid))
                examples.append([tid, int(year), band, title, None, None, topics[tid]['goal']])
                slots.add(slot)
        examples.sort(key=lambda ex: ex[1])
    for key, card in cards.items():
        check(len(groups[key]) == card['count'] and card['examples'], key)
        check(all(records[x[0]][6] == key for x in card['examples']), key)
    return dict(moves=moves, retired=retired,
                cards=[cards[k] for k in sorted(revised) if k in cards]), audit


def attach_pairs(records, topics, bank, guide):
    """The printed lesson and the general practice list can use different pairs and clauses."""
    outcomes = {}
    for s, (fn, source) in SUBJECTS.items():
        clauses = read(CONTENT / 'standards' / (fn + '.json'))[source]
        by_title = {c['section']: n for n, c in enumerate(clauses)}
        for tid, row in guide.items():
            t = topics[tid]
            if t['subject'] != s:
                continue
            pair = [row['同页基础题'], row['同页迁移题']]
            check(any(e.get('grade') == t['grade'] and e['name'] == row['版本'] and
                      e['volume'] == row['册次'] and e.get('reference') == row['教材原页'] and
                      e['location'] == row['教材位置'] and
                      set(pair) <= set(e.get('diagnostic_questions', [])) for e in t['editions']), tid)
            for mode, qid in enumerate(pair):
                q = bank[qid]
                check(q['topic'] == tid and bool(q.get('transfer')) == bool(mode), qid)
            observed = s == '英语' and t['grade'] <= 2
            check(observed == (row['同页用途'] == '课堂观察'), tid)
            if observed:
                outcomes[tid] = '仅作预备级听说活动参考，不计作课标直接登记的试题。'
                ref = ''
            else:
                n = by_title[row['同页登记条目']]
                clause = clauses[n]
                check(tid in clause['topics'] and set(pair) <= set(clause['questions']), (tid, n))
                outcomes[tid] = t['goal']
                ref = f'{fn}/{source}/{n}'
            rec = records[tid]
            check(rec[1:4] == [s, t['band'], str(t['grade'])], tid)
            rec[4] = t['title']
            rec[7:] = [*pair, '课堂观察' if observed else '同条直引两题', ref]
    check(len(outcomes) == len(records.keys() & topics.keys()) == 9601, 'Grade coverage')
    return outcomes


def exercise(q):
    out = dict(id=q['id'], prompt=q['prompt'], feedback=q['feedback'])
    if q['type'] == 'choice':
        out['options'] = q['options']
        out['answer'] = 'ABCD'[q['correct']] + '．' + q['options'][q['correct']]
    elif q['type'] == 'number':
        out['answer'] = str(q['value']).removesuffix('.0') + q.get('unit', '').replace('百分数', '%')
    else:
        out['answer'] = ' 或 '.join(q['accepted'])
    if q.get('audio'):
        out['audio'] = q['audio']
    if fig := q.get('figure'):
        out['image'] = 'data:image/svg+xml;base64,' + b64encode(figure_svg(fig)).decode()
        out['caption'] = fig['caption']
    return out


def lessons(examples, bank, guide, records, outcomes, practice, listening):
    result, clips = {}, set()
    check(listening.keys() <= practice.keys() <= examples, 'Unreachable exercise')
    for tid in sorted(examples & guide.keys()):
        r = guide[tid]
        pair = [exercise(bank[key]) for key in records[tid][7:9]]
        row = dict(pair=pair, book=[r['版本'] + ' · ' + r['册次'], r['教材位置'], r['教材原页']],
                   usage=r['同页用途'], guidance=r['同页教学建议'], system=r['教材学制说明'],
                   standard=[r['同页登记条目'], r['同页课标原文'], outcomes[tid], records[tid][-1]])
        if tid in practice:
            prompt, answer, feedback = practice[tid]
            row['quiz'] = dict(prompt=prompt, answer=answer, feedback=feedback)
            if tid in listening:
                clip = bank[listening[tid]]
                check(clip['topic'] == tid and clip.get('audio'), tid)
                row['quiz']['audio'] = clip['audio']
                clips.add(clip['audio'])
        result[tid] = row
        clips.update(q['audio'] for q in pair if q.get('audio'))
    check(result[FASTER]['pair'][1]['id'] == FASTER + '.fltrp54-g6-lower-than-transfer', FASTER)
    return result, clips


def recommendations(records, cards, examples, table, links):
    graph = defaultdict(set)
    attached = Counter()
    seen = set()
    for edge in table[1:]:
        a, b = edge[3:5]
        edge[:2] = [records[a][6], records[b][6]]
    additions = []
    for a, b, note in links:
        x, y = records[a][6], records[b][6]
        check(a in examples and b in examples and note.strip(), (a, b))
        check(1 <= int(records[a][3]) <= int(records[b][3]) <= 9, (a, b))
        table.append([x, y, note, a, b, '方法', 'R828'])
        additions.append([x, y, note, a, b, 0])
    for x, y, note, a, b, _, version in table[1:]:
        check(a in examples and b in examples, (a, b))
        u, v = cards[x]['rule'], cards[y]['rule']
        check(u != v and (u, v) not in seen, (x, y, a, b))
        seen.add((u, v))
        graph[u].add(v)
        # A shared rule has one heading, but its links are shown per subject.
        attached.update([x, y])
    list(TopologicalSorter(graph).static_order())
    check(max(attached.values()) <= 4, [(key, val) for key, val in attached.items() if val > 4])
    return additions


def build(write):
    def save(path, data):
        if write:
            path.write_bytes(data)
        check(path.read_bytes() == data, path)
    with ZipFile(SOURCE) as archive:
        files = {name: archive.read(name) for name in archive.namelist() if name != 'index.html'}
        def table(name):
            return list(rows(archive, '核验/' + name))
        header, *lines = table('条目')
        records = {r[0]: r for r in lines}
        edges, links, totals = table('关联'), table('推荐关联'), table('分科')
        tests = table('自测')
    check(len(records) == 43507 and len(edges) == 83516, 'Snapshot inventory')
    topics, bank, strengths = load()
    guide = dict(guides())
    check(topics.keys() == guide.keys(), 'Unexpected grade guide')
    outcomes = attach_pairs(records, topics, bank, guide)
    catalog = read(CONTENT / 'concepts.json')
    supplement = read(CONTENT / 'practice/concept-supplement.json')
    cards = {card_key(c): c for c in catalog['cards'] + supplement['cards']}
    linked = catalog['linked'] | supplement['linked']
    original = {e[0] for c in cards.values() for e in c['examples']} | linked.keys()
    changes = {s: read(HERE / (fn + '.json')) for s, (fn, _) in SUBJECTS.items()}
    data, moves = regroup(cards, linked, records, topics, changes)
    direct = {e[0] for c in cards.values() for e in c['examples']}
    examples = direct | linked.keys()
    check(not direct.intersection(linked) and original <= examples, 'Lost an example')
    practice = read(HERE / 'english-practice.json') | changes['数学']['practice']
    listening = read(HERE / 'listening.json')
    data['lessons'], audio = lessons(examples, bank, guide, records, outcomes, practice, listening)
    new_links = [edge for fn, _ in SUBJECTS.values() for edge in read(HERE / (fn + '-links.json'))]
    data['links'] = recommendations(records, cards, examples, links, new_links)
    data['transferFrom'] = {SPEED: [FASTER]}
    check(any(row[3:5] == [SPEED, FASTER] for row in links), 'Speed comparison')
    for row in edges[1:]:
        a, b = row[:2]
        row[3] = strengths.get((a, b), row[3])
        row[4:6] = [records[a][6], records[b][6]]
        row[7:9] = records[b][7:9]
        if row[6] in ('概念内部', '仅原任务关系', '资料层') and (a in data['moves'] or b in data['moves']):
            row[6] = ('资料层' if not all(row[4:6]) else
                      '概念内部' if cards[row[4]]['rule'] == cards[row[5]]['rule'] else '仅原任务关系')
    for line in totals[1:]:
        s = line[0]
        mapped = sum(r[1] == s and bool(r[6]) for r in lines)
        line[2:5] = [mapped, int(line[1]) - mapped, sum(c['subject'] == s for c in cards.values())]
    for tid, quiz in sorted(practice.items()):
        row = records[tid]
        tests.append([*row[1:4], row[6], tid, *quiz])
    pair_table = [['学科', '主年级', '任务编号', '知识点', '入口', '同页基础题', '同页迁移题', '用途',
                   '课标条目', '登记文件/来源/从零起条号', '课标页', '版本', '册次', '教材位置', '教材原页', '自测录音来源题号']]
    stats = [['学科', '年级', '任务', '同条双题', '课堂观察', '卡内入口', '关联入口', '独立练习', '有录音的练习']]
    for s in SUBJECTS:
        for g in range(1, 10):
            ids = sorted(i for i in guide if topics[i]['grade'] == g and topics[i]['subject'] == s)
            obs = sum(not records[i][-1] for i in ids)
            stats.append([s, g, len(ids), len(ids) - obs, obs, len(direct.intersection(ids)),
                          len(linked.keys() & set(ids)), len(practice.keys() & set(ids)), len(listening.keys() & set(ids))])
            for tid in ids:
                row, r = records[tid], guide[tid]
                position = '卡内' if tid in direct else '关联' if tid in linked else '分年级题包'
                pair_table.append([s, g, tid, row[6], position, *row[7:9], r['同页用途'], r['同页登记条目'],
                                   row[-1], r['同页课标原文'], r['版本'], r['册次'], r['教材位置'], r['教材原页'],
                                   listening.get(tid, '')])
    for name, items in [('分科', totals), ('条目', [header, *lines]), ('关联', edges), ('推荐关联', links),
                        ('自测', tests), ('英数归类', moves), ('英数题对', pair_table), ('英数分年级', stats)]:
        files['核验/' + name + '.csv'] = sheet(items)
    for name, items in [('grades', stats), ('moves', moves)]:
        save(HERE / (name + '.csv'), sheet(items))
    for clip in sorted(audio):
        check(Path(clip).name == clip and clip.endswith('.wav'), clip)
        files['audio/' + clip] = (CONTENT / 'audio' / clip).read_bytes()
    payload = encode(data)
    save(DEST, payload.encode())
    sources = [(CONTENT / name).read_text().strip()
               for name in ['concepts.json', 'practice/concept-supplement.json']]
    page = base['render'](sources[0] + ', false, ' + sources[1] + ', ' + payload)
    page = page.replace('R822 · 离线版'.encode(), 'R828 · 离线版'.encode())
    files = {'index.html': page, **files}
    if write:
        PACKAGE.write_bytes(base['package'](files))
    with ZipFile(PACKAGE) as archive:
        check(archive.namelist() == list(files), 'File list')
        for name, value in files.items():
            check(archive.read(name) == value, name)
    print(len(cards), 'cards', len({c['rule'] for c in cards.values()}), 'rules',
          len(links)-1, 'links', len(data['lessons']), 'pairs', len(practice), 'exercises',
          len(audio), 'clips', len(moves)-1, 'moves', sha256(PACKAGE.read_bytes()).hexdigest())


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    build(parser.parse_args().write)
