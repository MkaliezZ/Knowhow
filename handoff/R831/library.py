"""Resolve curriculum entries and original question pairs without changing the catalog."""
from base64 import b64encode
from collections import defaultdict
import json
from pathlib import Path
from runpy import run_path
import sys

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path.insert(0, str(ROOT / 'tests'))
from export_core_practice import figure_svg

previous = run_path(str(HERE.parent / 'R829/build.py'))
check, sheet, dump, read_table = (previous[k] for k in ('check', 'sheet', 'dump', 'read_table'))
SUBJECTS = {'physics': '物理', 'chemistry': '化学', 'biology': '生物'}


def read(name):
    return json.loads((ROOT / 'content' / (name + '.json')).read_bytes())


def encode(obj):
    return json.dumps(obj, ensure_ascii=False, separators=(',', ':')).replace('<', r'\u003c')


def exercise(q):
    out = {k: q[k] for k in ('id', 'prompt', 'feedback')}
    if q['type'] == 'choice':
        out['options'] = q['options']
        i = q['correct']
        out['answer'] = 'ABCDEFGH'[i] + ' · ' + q['options'][i]
    elif q['type'] == 'number':
        value = q['value']
        out['answer'] = (str(int(value)) if int(value) == value else str(value)) + q.get('unit', '')
        if q.get('tolerance') and not (q.get('unit') in ('站', '项') and q['tolerance'] < .001):
            out['answer'] += '（允许误差 ±' + str(q['tolerance']) + '）'
    else:
        check(q['type'] == 'text' and q['accepted'], q['id'])
        out['answer'] = ' / '.join(q['accepted'])
    if q.get('figure'):
        out['image'] = 'data:image/svg+xml;base64,' + b64encode(figure_svg(q['figure'])).decode()
        out['caption'] = q['figure']['caption']
    return out


def catalog():
    main = read('curriculum')
    topics, bank, standards = {}, {}, {}
    books = read('textbooks/standard-pages')
    bio = run_path(str(HERE.parent / 'R801/rules.py'))['FILES']
    for name, subject in SUBJECTS.items():
        part = read('subjects/' + name)
        for data in [main, part]:
            topics.update({t['id']: t for t in data['topics'] if t['subject'] == subject})
            bank.update({q['id']: q for q in data['questions'] if q['topic'] in topics and not q.get('preview')})
        for code, clauses in read('standards/' + name).items():
            for i, c in enumerate(clauses):
                if code in bio:
                    url = c['reference'].split('#')[0]
                    digest = bio[code][2]
                    pages = c['printed_pages']
                else:
                    b = books[code]
                    url, digest = b['url'], b['sha256']
                    pages = b['sections'][c['section']]
                check(pages == list(range(pages[0], pages[-1]+1)), c['section'])
                links = [url + '#page=' + str(p+3) for p in pages]
                if '#page=' in c.get('reference', ''):
                    check(c['reference'] == links[0], c['section'])
                ref = f'{name}/{code}/{i}'
                standards[ref] = dict(c, subject=subject, band='高中' if 'senior' in code else '初中',
                                      pages=pages, urls=links, digest=digest, source=code)
    check(len(standards) == 983 and len(topics) == 6216, 'Subject coverage changed')
    check({t for c in standards.values() for t in c['topics']} == topics.keys(), 'Unindexed task')
    return topics, bank, standards


def cited_pair(tid, pair, clause, bank):
    return tid in clause['topics'] and len(pair) == 2 and all(
        k in clause['questions'] and k in bank and bank[k]['topic'] == tid and
        bool(bank[k].get('transfer')) == bool(i) for i, k in enumerate(pair))


def book_label(t, e):
    grade = e.get('grade', t['grade'])
    return f'{e["name"]} · {e["volume"]}（{grade} 年级）'


def choose(c, topics, bank, seen):
    """Prefer a same-edition pair. Preserve the different scope of topic-only book links."""
    by_task = defaultdict(list)
    for qid in c['questions']:
        if qid in bank:
            by_task[bank[qid]['topic']].append(qid)
    choices = []
    for tid in c['topics']:
        t = topics[tid]
        ids = by_task[tid]
        basic = [q for q in ids if not bank[q].get('transfer')]
        transfer = [q for q in ids if bank[q].get('transfer')]
        if not (basic and transfer):
            continue
        for e in t['editions']:
            if not e.get('reference'):
                continue
            same_year = e.get('grade', t['grade']) == t['grade']
            matched = set(e.get('diagnostic_questions', []))
            a = next((q for q in basic if q in matched), basic[0])
            b = next((q for q in transfer if q in matched), transfer[0])
            same = {a, b} <= matched
            score = (t['band'] == c['band'], same_year, same, tid not in seen,
                     not any(bank[q].get('textbook_only') for q in (a, b)))
            choices.append((score, tid, [a, b], e, same))
    check(choices, c['section'])
    _, tid, pair, e, same = max(choices, key=lambda x: x[0])
    seen.add(tid)
    return tid, pair, e, same


def index(catalog_data):
    topics, bank, standards = catalog_data
    entries, table, originals = [], [], {}
    seen = set()
    for ref, c in standards.items():
        tid, ids, e, same = choose(c, topics, bank, seen)
        t = topics[tid]
        check(cited_pair(tid, ids, c, bank), ref)
        check(t['subject'] == c['subject'] and t['band'] == c['band'], ref)
        scope = '原资料登记含两题' if same else '原资料仅作任务对照'
        entries.append(dict(ref=ref, subject=c['subject'], band=c['band'], section=c['section'],
                            outcome=c['outcome'], pages=c['pages'], urls=c['urls'],
                            task=tid, tasks=c['topics'], pair=[exercise(bank[q]) for q in ids],
                            book=[book_label(t, e), e['reference'], e['location'], scope]))
        table.append([c['subject'], c['band'], ref, c['section'], c['outcome'],
                      '、'.join(map(str, c['pages'])), '、'.join(str(n+3) for n in c['pages']),
                      *[c['urls'][0], ' '.join(c['urls'][1:])], len(c['topics']), tid, t['title'],
                      t['grade'], *ids, book_label(t, e), e['location'], scope, e['reference']])
        originals[c['source']] = [c['source'], c['urls'][0].split('#')[0], c['digest']]
    items = {k: [t['grade'], t['title']] for k, t in topics.items()}
    header = ['学科','学段','登记文件/来源/从零起条号','条款','学习要求','印刷页','PDF页','课标原页',
              '续页','关联任务数','示例任务编号','示例任务','示例主年级','基础题','迁移题','对照资料',
              '资料位置','登记范围','资料链接']
    return dict(entries=entries, tasks=items), sheet([header, *table]), sheet([
        ['课标编号', '原件', 'SHA-256'], *originals.values()])
