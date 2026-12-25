"""Export math and English evidence and review paths for Grades 1–9 or senior high school."""
import argparse
from collections import Counter, defaultdict, deque
import csv
import io
import json
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo
from pathlib import Path

CONTENT = Path(__file__).resolve().parents[1] / 'content'
CORE = set('语文 数学 英语 物理 化学 生物 历史 地理 道德与法治'.split())
SOURCES = {'数学': ('math', 'moe-math-2025'), '英语': ('english', 'en-comp-2025')}
SENIOR = {'数学': ('math', 'moe-senior-math-2025'), '英语': ('english', 'en-senior-2025')}
HEADER = ['学科', '年级', '知识点编号', '知识点', '对应方式', '课标条目', '基础题', '迁移题',
          '同科编号', '跨科查阅路径', '目标学科', '普通基础题', '普通迁移题']


def read(path):
    return json.loads((CONTENT / path).read_bytes())


def review_paths(eligible, same, cross):
    """Traverse links in either direction for review, never as a prerequisite sequence."""
    paths = {}
    for key in sorted(eligible):
        peers = cross[key] & eligible
        if peers:
            paths[key] = (key, min(peers))
    queue = deque(paths)
    while queue:
        key = queue.popleft()
        for peer in sorted(same[key] & eligible):
            if peer not in paths:
                paths[peer] = (peer, *paths[key])
                queue.append(peer)
    return paths


def early_evidence():
    """These question/section combinations explain earlier placements only."""
    return {(qid, section) for section, ids in read('practice/early-question-sections.json').items()
            for qid in ids}


def edition_evidence():
    """Additional references within a volume do not select the main grade pair."""
    return early_evidence() | {
        (qid, section) for section, ids in read('practice/edition-question-sections.json').items()
        for qid in ids
    }


def evidence(questions, topics, *, senior=False):
    result = {}
    # Keep earlier-grade and explicitly supplementary pairs out of the main route.
    supplements = set() if senior else edition_evidence()
    if not senior:
        for item in read('practice/volume-pairs.json'):
            if item['topic'] in topics and (item.get('supplement_only')
                                            or item['grade'] < topics[item['topic']]['grade']):
                supplements.update((qid, item['section']) for qid in item['diagnostic_questions'])
    sources = SENIOR if senior else SOURCES
    for name, (file, source) in sources.items():
        for row in read(f'standards/{file}.json')[source]:
            # Appendix 4 teaching cases register question IDs directly.
            if source == 'en-senior-2025' and row['section'].startswith('附录 4 · ') and 'topics' not in row:
                listed = {questions[q][0] for q in row['questions']}
            else:
                listed = set(row['topics'])
            pairs = defaultdict(dict)
            for qid in row['questions']:
                if qid not in questions or (qid, row['section']) in supplements:
                    continue
                key, mode, scoped = questions[qid]
                if key in listed and key in topics and topics[key]['subject'] == name:
                    pair = pairs[key]
                    if mode not in pair or scoped < pair[mode][0]:
                        pair[mode] = scoped, qid
            for key, pair in pairs.items():
                if len(pair) != 2:
                    continue
                bound = sum(scoped for scoped, _ in pair.values())
                if key not in result or bound < result[key][0]:
                    result[key] = (bound, '含教材专项题' if bound else '普通题组', row['section'],
                                   pair[False][1], pair[True][1])
    if senior:
        return result
    prep = read('standards/english-inventory.json')['en-comp-2025']['items']
    sections = {r['section'] for r in prep if r['section'].startswith('预备级 表21 ')}
    for row in read('practice/english-preparatory-topics.json'):
        key = row['topic']
        if (key in result or topics[key]['subject'] != '英语' or topics[key]['grade'] > 2
                or row['section'] not in sections or not row['observable'].strip()):
            raise ValueError(f'Invalid classroom reference: {key}')
        for mode, field in enumerate(('basic', 'transfer')):
            if questions[row[field]][:2] != (key, bool(mode)):
                raise ValueError(f'Wrong preparation question: {key}')
        result[key] = (0, '课堂观察及课前题', row['section'], row['basic'], row['transfer'])
    return result


def collect(*, senior=False):
    grades = range(10, 13) if senior else range(1, 10)
    topics, questions, links = {}, {}, []
    ordinary = defaultdict(dict)
    for path in [CONTENT / 'curriculum.json', *sorted((CONTENT / 'subjects').glob('*.json'))]:
        data = read(path)
        for t in data['topics']:
            if t['subject'] in CORE and 1 <= t['grade'] <= grades[-1]:
                topics[t['id']] = t
        for q in data['questions']:
            if q.get('preview'):
                continue
            mode, scoped = q.get('transfer', False), q.get('textbook_only', False)
            questions[q['id']] = q['topic'], mode, scoped
            if not scoped:
                ordinary[q['topic']].setdefault(mode, q['id'])
        links.extend((e['prerequisite'], e['unlocks']) for e in data['links'] if e['reason'].strip())
    same, cross = defaultdict(set), defaultdict(set)
    for a, b in links:
        if a == b or a not in topics or b not in topics:
            continue
        group = same if topics[a]['subject'] == topics[b]['subject'] else cross
        group[a].add(b)
        group[b].add(a)
    mapped = evidence(questions, topics, senior=senior)
    for grade in grades:
        eligible = {k for k, t in topics.items() if t['grade'] <= grade and len(ordinary[k]) == 2}
        paths = review_paths(eligible, same, cross)
        for key, t in sorted(topics.items()):
            if t['grade'] != grade or t['subject'] not in SOURCES:
                continue
            local = same[key] & eligible
            if key not in mapped or key not in paths or not local:
                raise ValueError(f'Missing evidence, ordinary pair or review path: {key}')
            path = paths[key]
            yield [t['subject'], grade, key, t['title'], *mapped[key][1:],
                   min(local), ' → '.join(path), topics[path[-1]]['subject'],
                   ordinary[key][False], ordinary[key][True]]


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--senior', action='store_true', help='Export Grades 10–12 instead of Grades 1–9')
    parser.add_argument('output', type=Path)
    args = parser.parse_args()
    rows = list(collect(senior=args.senior))
    buffer = io.StringIO(newline='')
    writer = csv.writer(buffer)
    writer.writerow(HEADER)
    writer.writerows(rows)
    with ZipFile(args.output, 'x') as archive:
        archive.writestr(ZipInfo('grade-routes.csv'), buffer.getvalue().encode('utf-8-sig'),
                         compress_type=ZIP_DEFLATED)
    print(Counter((r[0], r[4]) for r in rows))
