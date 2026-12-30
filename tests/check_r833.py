"""Check the six R833 subject files against the source bank and the R832 release.

Run with --tables before packaging. The default also verifies the offline delivery.
The checks deliberately do not import the R833 builder or its catalogue.
"""
import argparse
import csv
import json
import re
from base64 import b64decode
from collections import Counter, defaultdict
from graphlib import TopologicalSorter
from hashlib import sha256
from itertools import zip_longest
from pathlib import Path
from zipfile import ZipFile

from check_r829_freeze import ROOT, require, rows
from export_core_practice import figure_svg

HERE = ROOT / 'handoff/R833'
BASE = HERE.parent / 'R832/Knowhow-R832.zip'
ARCHIVE = HERE / 'Knowhow-R833.zip'
FILES = {'english': '英语', 'math': '数学', 'physics': '物理',
         'chemistry': '化学', 'biology': '生物', 'science': '科学'}
REPORTS = {'cards': '知识卡', 'subjects': '分科', 'review': '任务复核', 'standards': '课标覆盖', 'audio': '录音', 'pairs': '补充题组'}
REF = '登记文件/来源/从零起条号'
PAIR = ('基础题', '迁移题')
PREFIX = b'window.studyData=window.studyData||[];window.studyData.push('


def read(name):
    return json.loads((ROOT / 'content' / (name + '.json')).read_bytes())


def table(name):
    with (HERE / (name + '.csv')).open(encoding='utf-8-sig', newline='') as f:
        return list(csv.DictReader(f, strict=True))


def unique(records, field):
    result = {}
    for row in records:
        k = row[field]
        require(k and k not in result and None not in row and None not in row.values(), f'Invalid {field} {k}')
        result[k] = row
    return result


def digest(path):
    with path.open('rb') as src:
        h = sha256()
        for block in iter(lambda: src.read(1024 * 1024), b''):
            h.update(block)
    return h.hexdigest()


def payload(name):
    raw = (HERE / 'study' / (name + '.js')).read_bytes()
    require(raw.startswith(PREFIX) and raw.endswith(b');\n') and b'</script' not in raw.lower(), name)
    data = json.loads(raw[len(PREFIX):-3])
    require(data['name'] == name and data['subject'] == FILES[name], name)
    return data


def bank(name, main):
    topics, questions = {}, {}
    for path in [None, *sorted((ROOT / 'content/subjects').glob(name + '*.json'))]:
        data = main if path is None else json.loads(path.read_bytes())
        for topic in data['topics']:
            if topic['subject'] == FILES[name]:
                k = topic['id']
                require(k not in topics, 'Duplicate task ' + k)
                topics[k] = topic
        for q in data['questions']:
            if q['topic'] in topics:
                require(q['id'] not in questions, 'Duplicate question ' + q['id'])
                questions[q['id']] = q
    return topics, questions


def clauses(name, questions, sources):
    books = read('textbooks/standard-pages')
    roots = {'moe-senior-math-2025': 'https://qn1-next.xuetangonline.com/17853001792031.pdf',
             'moe-math-2025': sources['moe-math-2025']['url'],
             'en-comp-2025': read('standards/english-inventory')['en-comp-2025']['reference']}
    lookup = {}
    files = [name] if name != 'science' else [name, 'r824', 'r829']
    legacy = {}
    for file in files:
        source = read('standards/' + file)
        if file != name:
            legacy.update(source['_sources'])
        for code, items in source.items():
            if code == 'moe-math-2022' or (file != name and code not in ('science-2017', 'science-2022', 'stm-science')):
                continue
            for number, record in enumerate(items):
                ref = f'{file}/{code}/{number}'
                ids = set(record.get('questions', []))
                tids = record.get('topics')
                if tids is None:
                    tids = sorted({questions[q]['topic'] for q in ids})
                if file != name:
                    pdf = str(record['pdf_pages']).split('–')[0]
                    url = legacy[code]['url'] + '#page=' + pdf
                elif code in books:
                    b = books[code]
                    first = b['sections'][record['section']][0]
                    url = b['url'] + '#page=' + str(first + 3)
                elif record.get('reference'):
                    url = record['reference']
                else:
                    page = int(re.search(r'第\s*(\d+)[^页]*页', record['section'])[1])
                    url = roots[code] + '#page=' + str(page + 3)
                require(url.startswith(('https://', 'http://')) and len(tids) == len(set(tids)), ref)
                lookup[ref] = ([record['section'], url, record['outcome'], tids], ids)
    return lookup


def check_question(q, item, tid, index, audio):
    key = q['id']
    require(q['topic'] == tid and bool(q.get('transfer')) == bool(index) and not q.get('preview'), key)
    for field in ('id', 'prompt', 'feedback', 'hint'):
        require(item[field] == q[field] and item[field].strip(), (key, field))
    require(item.get('audio') == q.get('audio') and item.get('options') == q.get('options'), key)
    if item.get('audio'):
        clip = item['audio']
        require(Path(clip).name == clip and (ROOT / 'content/audio' / clip).is_file(), clip)
        audio.add(clip)
    require(bool(q.get('figure')) == bool(item.get('image')), key)
    if q.get('figure'):
        image = item['image']
        require(item['caption'] == q['figure']['caption'] and image.startswith('data:image/svg+xml;base64,')
                and b64decode(image.split(',', 1)[1], validate=True) == figure_svg(q['figure']), key)
    if q['type'] == 'choice':
        i = q['correct']
        choices = q['options']
        require(0 <= i < len(choices) and len(choices) == len(set(choices)) >= 2, key)
        answer = chr(65+i) + ' · ' + choices[i]
    elif q['type'] == 'number':
        unit = q.get('unit', '')
        if unit == '百分数':
            unit = '%'
        if unit[:1].isdigit():
            unit = ' × ' + unit
        require(item['value'] == q['value'] and item['unit'] == unit
                and item['tolerance'] == q.get('tolerance', 0) >= 0, key)
        answer = str(q['value']).removesuffix('.0') + unit
    else:
        require(q['type'] == 'text' and q['accepted'], key)
        answer = ' / '.join(q['accepted'])
    require(item['answer'] == answer and answer.strip(), key)


def check_book(t, item, qids):
    # Match a real edition, including the page URL. Do not accept a weaker scope
    # when the same grade has a registration for both questions.
    matches = defaultdict(set)
    for e in t['editions']:
        if not e.get('reference'):
            continue
        grade = e.get('grade', t['grade'])
        same = grade == t['grade'] and e.get('band', t['band']) == t['band']
        pair = set(qids).issubset(e.get('diagnostic_questions', []))
        label = f"{e['name']} · {e['volume']}（资料 {grade} 年级）"
        matches[(same, pair)].add((label, e.get('location', ''), e['reference']))
    same, pair = max(matches)
    scope = ('同年级资料' if same else '跨年级或学段资料') + ('列两题' if pair else '作对照')
    require(item['scope'] == scope and tuple(item['book']) in matches[same, pair], (t['id'], item['book']))


def check_refs(item, tid, qids, available, evidence, observed):
    refs = item['refs']
    first, last = set(), set()
    for ref in available[tid]:
        ids = evidence[ref][1]
        if qids[0] in ids:
            first.add(ref)
        if qids[1] in ids:
            last.add(ref)
    both = first & last
    if observed:
        status, labels = '课堂观察', set()
    elif both:
        status, labels = '同条直引两题', {(k, '两题') for k in both}
        labels.update((k, '基础题') for k in first - both)
        labels.update((k, '迁移题') for k in last - both)
    elif first or last:
        status = '分条直引' if first and last else '单题直引'
        labels = {(k, '基础题') for k in first} | {(k, '迁移题') for k in last}
    elif available[tid]:
        status, labels = '仅条目', {(k, '仅任务') for k in available[tid]}
    else:
        status, labels = '未见直接登记', set()
    require(item['status'] == status and len(refs) == len(labels) and set(map(tuple, refs)) == labels,
            (tid, qids, status, refs, labels))


def report_refs(task):
    # The CSV identifies the clauses supporting its status. The reader also shows single-question links.
    return ' '.join(k for k, role in task['refs'] if task['status'] != '同条直引两题' or role == '两题')


def plan(original):
    cards = {t['知识点'] for t in original.values() if t['知识点']}
    require(len(cards) == 1319, 'R832 card count')
    added, notes, assigned = {}, {}, {}
    for name, subject in FILES.items():
        for g in read('standards/r833-' + name):
            k = subject + '/' + g['title']
            if 'rule' in g:
                require(k not in cards and k not in added and g['rule'].strip() and g['primary'] in g['tasks'], k)
                added[k] = g
            else:
                require(k in cards, k)
            require(g['tasks'], k)
            for tid in g['tasks']:
                row = original[tid]
                require(row['学科'] == subject and not row['知识点'] and tid not in assigned, tid)
                assigned[tid] = k
                if g.get('note'):
                    notes[tid] = g['note']
        if name in ('english', 'math'):
            for tid, (title, reason) in read('standards/r833-' + name + '-moves').items():
                k = subject + '/' + title
                require(original[tid]['学科'] == subject and original[tid]['知识点'] and reason.strip()
                        and tid not in assigned and (k in cards or k in added), tid)
                notes[tid] = reason
                assigned[tid] = k
    focus = {}
    for f in read('standards/r833-english-focus'):
        uid = f['topic'] + '@' + f['ref']
        if uid in focus:
            uid += '#' + '+'.join(f['pair'])
        k = '英语/' + f['title']
        require(uid not in focus, uid)
        if 'rule' in f:
            require(k not in cards and k not in added and f['rule'].strip(), k)
            added[k] = dict(f, primary=uid)
        require(k in cards or k in added, k)
        focus[uid] = f
    return cards, added, assigned, notes, focus


def compare_rows(previous, archive, name):
    for left, right in zip_longest(previous, rows(archive, name)):
        require(left is not None and right is not None, name + ' row count changed')
        yield left, right


def check_links(old, original, current, added, supplement, links, archive):
    old_links = list(rows(old, '推荐关联'))
    require(len(old_links) == 744, 'R832 recommendations')
    limits = Counter()
    pairs = set()
    graph = TopologicalSorter()
    declared = json.loads((HERE / 'cross.json').read_bytes())
    for key, group in added.items():
        if group.get('related'):
            title, why = group['related']
            declared.append([key, key.split('/', 1)[0] + '/' + title, why])
    expected = {}
    for row in old_links:
        src, dst = row['起点'], row['终点']
        require(current[row['依据起点']]['知识点'] == src and current[row['依据终点']]['知识点'] == dst, row)
        pairs.add(frozenset((src, dst)))
        limits.update((src, dst))
        graph.add(dst, src)
    require(len(pairs) == len(old_links), 'R832 duplicate recommendation')
    for src, dst, why in declared:
        pair = frozenset((src, dst))
        if pair not in pairs and limits[src] < 4 and limits[dst] < 4:
            expected[pair] = why
            pairs.add(pair)
            limits.update(pair)
    require(max(limits.values()) <= 4, 'Overloaded recommendations')
    actual = set()
    for subject, edge in links:
        src, dst, why, first, last, kind = edge
        pair = frozenset((src, dst))
        require(len(pair) == 2 and why.strip() and expected.pop(pair, None) == why and kind == 0, edge)
        grades = []
        for key, uid in ((src, first), (dst, last)):
            if uid in supplement:
                task = supplement[uid]
                require(key == task['card'], (uid, edge))
                grades.append(task['grade'])
            else:
                require(key == current[uid]['知识点'], (uid, edge))
                grades.append(int(current[uid]['主年级']))
            require(key.split('/', 1)[0] in FILES.values(), key)
        require(grades[0] <= grades[1] and src.startswith(subject + '/'), (grades, edge))
        graph.add(dst, src)
        actual.add((src, dst, why, first, last, '方法', 'R833'))
    require(not expected, f'Missing links {list(expected)[:3]}')
    graph.prepare()  # Raises CycleError for a loop of any length, including across subjects.
    if not archive:
        return
    now = list(rows(archive, '推荐关联'))
    require(now[:len(old_links)] == old_links and len(now) == len(pairs), 'Recommendations changed')
    require({tuple(r.values()) for r in now[len(old_links):]} == actual, 'Unpublished recommendations')
    # The original relationship graph has task endpoints, distinct from the card recommendations.
    changed = {tid for tid in current if current[tid] != original[tid]}
    count = 0
    for prev, record in compare_rows(rows(old, '关联'), archive, '关联'):
        count += 1
        a, b = prev['起点'], prev['终点']
        if changed.intersection((a, b)):
            src, dst = current[a]['知识点'], current[b]['知识点']
            prev['起点知识'], prev['终点知识'] = src, dst
            prev['目标基础题'], prev['目标迁移题'] = (current[b][k] for k in PAIR)
            if prev['处理'] in ('资料层', '仅原任务关系', '概念内部'):
                prev['处理'] = '资料层' if not (src and dst) else '概念内部' if src == dst else '仅原任务关系'
        require(prev == record, ('Changed task relation', a, b))
    require(count == 83515, 'R832 relationship count')


def check_zip(old, archive, clips):
    require((HERE / 'SHA256SUMS.txt').read_text().split() == [digest(ARCHIVE), ARCHIVE.name], 'R833 checksum')
    files = set(old.namelist())
    for key, title in REPORTS.items():
        member = '核验/R833' + title + '.csv'
        require(archive.read(member) == (HERE / (key + '.csv')).read_bytes(), member)
        files.add(member)
    changed = {'index.html', *(f'核验/{k}.csv' for k in ('分科', '条目', '关联', '推荐关联'))}
    for member in set(old.namelist()) - changed:
        require(archive.read(member) == old.read(member), 'Frozen member changed ' + member)
    require(Counter(r['类型'] for r in rows(archive, '暂缓')) == {'缺课标原件': 9, '依据不足': 5}, 'Deferred tasks')
    page = archive.read('index.html')
    before = old.read('index.html').split(b'\nstartStudy(')
    after = page.split(b'\nstartStudy(')
    require(len(before) == len(after) == 2 and before[1] == after[1], 'Original reader payload changed')
    for name in FILES:
        member = 'study/' + name + '.js'
        require(archive.read(member) == (HERE / member).read_bytes(), member)
        require(page.count(f'<script src="{member}"></script>'.encode()) == 1, 'Script load ' + member)
        files.add(member)
    # R839 updated the live selector. Check the archived R833 selector against its own bytes.
    start = page.index(b'// A lesson is assembled from the registered card')
    stop = page.index(b'\n// The drawing and the written result', start)
    require(sha256(page[start:stop]).hexdigest() ==
            '783b76d794b07ca8deaecbb040de928df3b98d2f2bbdf16fadef1dc4d0668a44', 'R833 academy')
    start = page.index(b'// Both the service and the self-contained download')
    stop = page.index(b'\n// Apply the six source checks', start)
    require(sha256(page[start:stop]).hexdigest() ==
            '642f17f167b05b9b8062e3b37886f2d8a123063841d3081ae9534d5310140682', 'R833 study')
    for js in ('study-art', 'lens', 'math-labs', 'english-labs', 'physics-labs',
               'biology-labs', 'chemistry-labs', 'review', 'recheck'):
        require((ROOT / 'ui' / (js + '.js')).read_bytes() in page, 'Stale script ' + js)
    require((ROOT / 'ui/academy.css').read_bytes() in page, 'Stale reader CSS')
    recorded = unique(table('audio'), '原录音')
    require(recorded.keys() == clips, 'Audio inventory')
    converted, targets = set(), set()
    for clip, row in recorded.items():
        target = clip if 'audio/' + clip in old.namelist() else Path(clip).stem + '.mp3'
        require(row['离线文件'] == target and target not in targets, (clip, target))
        targets.add(target)
        body = archive.read('audio/' + target)
        require(row['原录音 SHA-256'] == digest(ROOT / 'content/audio' / clip) and
                row['离线 SHA-256'] == sha256(body).hexdigest() and len(body) > 100, clip)
        if clip != target:
            require(body.startswith(b'ID3') or (body[0] == 255 and body[1] & 224 == 224), target)
            converted.add(clip)
        else:
            require(row['原录音 SHA-256'] == row['离线 SHA-256'], clip)
        files.add('audio/' + target)
    declaration = re.findall(rb'const offlineClips = new Set\((\[.*?\])\);', page)
    require(len(declaration) == 1 and sorted(json.loads(declaration[0])) == sorted(converted), 'Audio mapping')
    inventory = archive.namelist()
    require(len(files) == len(inventory) and set(inventory) == files, ('ZIP inventory', set(inventory) ^ files))


def report_row(record, values):
    require(list(record.values()) == list(map(str, values)), (record, values))


def check_subject(name, main, original, current, added, notes, corrections, focus, reports, clips, extra, links):
    d = payload(name)
    sub = FILES[name]
    topics, questions = bank(name, main)
    expected = {tid for tid, t in original.items() if t['学科'] == sub}
    require(expected == topics.keys() == d['tasks'].keys(), name + ' task coverage')
    evidence = clauses(name, questions, main['sources'])
    require(d['standards'].keys() == evidence.keys(), name + ' standards coverage')
    available = defaultdict(set)
    for ref, (source, _) in evidence.items():
        require(d['standards'][ref][:4] == source, ref)
        for tid in source[3]:
            require(tid in topics, (tid, ref))
            available[tid].add(ref)
    counts = Counter(item['card'] for item in d['tasks'].values())
    used = set()
    supplements = d['more']
    examples = d['tasks'] | supplements
    details = read('standards/r833-' + name + '-details')
    require(details and d['details'] == details, name + ' lesson details')
    for item in details:
        uid = item['topic']
        require(set(item) == {'title', 'rule', 'topic'} and item['title'].strip() and item['rule'].strip()
                and uid in examples and examples[uid]['card'].startswith(sub + '/'), (name, item))
    for uid, task in examples.items():
        tid = task['origin'] if uid in supplements else uid
        t, before, after = topics[tid], original[tid], current[tid]
        require((t['subject'], t['grade'], t['band']) == (sub, int(after['主年级']), after['学段'])
                and all(task[k] == t[k] for k in ('grade', 'band', 'goal', 'title')), tid)
        ids = tuple(x['id'] for x in task['pair'])
        require(len(ids) == 2 and ids not in used, (uid, ids))
        used.add(ids)
        for i, q in enumerate(task['pair']):
            check_question(questions[q['id']], q, tid, i, clips)
        check_book(t, task, ids)
        check_refs(task, tid, ids, available, evidence, before['课标匹配'] == '课堂观察')
        if uid in supplements:
            ref = task['ref']
            require(uid not in current and uid not in extra and [ref, '两题'] in task['refs']
                    and task['focus'] == evidence[ref][0][0], uid)
            require(task['status'] == '同条直引两题', uid)
            if uid in focus:
                f = focus[uid]
                require(task['card'] == '英语/' + f['title'] and f['pair'] == list(ids)
                        and f['topic'] == tid and f['ref'] == ref, uid)
            else:
                require(uid == tid + '@' + ref and task['card'] == after['知识点'], uid)
            report_row(reports['pairs'].pop(uid), [sub, uid, tid, task['card'], ref, *ids,
                       task['scope'], *task['book']])
            extra[uid] = task
            continue
        if tid in corrections:
            a, b, why = corrections[tid]
            require(sub == '英语' and task['status'] == '同条直引两题' and why.strip(), tid)
            after.update({'基础题': a, '迁移题': b, '课标匹配': task['status'], REF: report_refs(task)})
        require(ids == tuple(after[k] for k in PAIR) and task['card'] == after['知识点']
                and task.get('note') == notes.get(tid), tid)
        if before != after or not before['知识点']:
            target = after['知识点']
            step = ('资料保留' if not target else '已有任务订正' if before['知识点'] else
                    '新卡主例' if added.get(target, {}).get('primary') == tid else '同类归并')
            reason = corrections[tid][2] if tid in corrections else notes.get(tid, '')
            report_row(reports['review'].pop(tid), [sub, t['grade'], tid, t['title'], before['知识点'], target, step,
                       before['基础题'], before['迁移题'], *ids, task['status'], task['scope'], reason])
    require(len(used) == len(expected) + len(supplements), name + ' pair count')
    expected_cards = {k: g for k, g in added.items() if k.startswith(sub + '/')}
    require(len(d['cards']) == len(expected_cards), sub + ' new card count')
    for card in d['cards']:
        k = sub + '/' + card['title']
        group = expected_cards.pop(k)
        uid = card['primary']
        require(card == {field: group[field] for field in ('title', 'rule', 'primary')}, k)
        task = d['tasks'].get(uid) or supplements[uid]
        require(task['card'] == k, (k, uid))
        report_row(reports['cards'].pop(uid), [sub, task['grade'], card['title'], card['rule'], uid,
                   *(q['id'] for q in task['pair']), task['status'], report_refs(task),
                   task['scope'], *task['book'], counts[k]])
    covered = direct = 0
    for ref, (source, qids) in evidence.items():
        section, url, goal, tids = source
        assigned = [current[i]['知识点'] for i in tids if current[i]['知识点']]
        rec = d['standards'][ref]
        require(len(rec) == 5, ref)
        eligible = [questions[q] for q in qids if not questions[q].get('preview')
                    and questions[q]['topic'] in tids and original[questions[q]['topic']]['课标匹配'] != '课堂观察']
        basics = {q['topic'] for q in eligible if not q.get('transfer')}
        transfers = {q['topic'] for q in eligible if q.get('transfer')}
        uid = rec[4]
        require(bool(basics & transfers) == (uid is not None), ('Clause pair availability', ref, uid))
        target, pair = '', ['', '']
        if uid is not None:
            selected = d['tasks'].get(uid) or supplements[uid]
            require([ref, '两题'] in selected['refs'] and all(q['id'] in qids for q in selected['pair']), ref)
            require(selected.get('origin', uid) in basics & transfers, ref)
            target, pair = selected['card'], [q['id'] for q in selected['pair']]
            direct += 1
        keys = set(assigned) | ({target} if target else set())
        covered += bool(keys)
        report_row(reports['standards'].pop(ref), [sub, ref, section, goal, url, len(tids), len(assigned),
                   '；'.join(sorted(keys)), uid or '', target, *pair])
    prior = {original[tid]['知识点'] for tid in expected} - {''}
    unmapped = sum(not original[tid]['知识点'] for tid in expected)
    cards = prior | {sub + '/' + c['title'] for c in d['cards']}
    require(cards == ((set(counts) | {task['card'] for task in supplements.values()}) - {''}), sub + ' unpopulated cards')
    report_row(reports['subjects'].pop(sub), [sub, len(prior), len(d['cards']), len(cards), unmapped,
               unmapped-counts[''], counts[''], len(expected),
               sum(x['status'] == '同条直引两题' for x in d['tasks'].values()),
               sum(x['scope'] == '同年级资料列两题' for x in d['tasks'].values()), len(evidence), covered])
    links.extend((sub, edge) for edge in d['links'])
    print(name, len(expected), 'tasks,', len(supplements), 'supplemental pairs,', len(details), 'details,', len(cards),
          'cards,', len(evidence), 'clauses,', direct, 'direct pairs', flush=True)


def verify(old, archive):
    require(digest(BASE) == '8dbab9006facd8b74752169a6d396997845a8d56f06fcb70c0436ea19c0fd3ab', 'R832 baseline')
    original = unique(rows(old, '条目'), '原编号')
    require(len(original) == 43507 and sum(r['学科'] in FILES.values() for r in original.values()) == 19594,
            'Original task count')
    require(sum(r['学科'] in FILES.values() and not r['知识点'] for r in original.values()) == 8419,
            'Original reference tasks')
    prior, added, assigned, notes, focus = plan(original)
    corrections = read('standards/r833-english-pairs')
    require(corrections.keys() <= original.keys(), 'Corrections must reference original questions')
    current = {tid: r.copy() for tid, r in original.items()}
    for tid, k in assigned.items():
        current[tid].update({'知识点': k, '处理': '知识点下的任务'})
    reports = {k: unique(table(k), field) for k, field in [('review', '原任务编号'), ('cards', '主例编号'),
               ('subjects', '学科'), ('standards', REF), ('pairs', '题组编号')]}
    clips, extra, links = set(), {}, []
    main = read('curriculum')
    for name in FILES:
        check_subject(name, main, original, current, added, notes, corrections, focus, reports, clips, extra, links)
    for k, records in reports.items():
        require(not records, f'{k}: unexpected rows {list(records)[:3]}')
    require(focus.keys() <= extra.keys(), 'Missing English focus pairs')
    check_links(old, original, current, added, extra, links, archive)
    if archive:
        check_zip(old, archive, clips)
        for expected, actual in compare_rows(current.values(), archive, '条目'):
            require(expected == actual, ('Changed task classification', expected['原编号']))
        for r, after in compare_rows(rows(old, '分科'), archive, '分科'):
            sub = r['学科']
            if sub in FILES.values():
                records = [t for t in current.values() if t['学科'] == sub]
                left = sum(not t['知识点'] for t in records)
                count = sum(k.startswith(sub + '/') for k in prior | added.keys())
                r.update({'精简知识点': str(count), '归入知识点': str(len(records)-left), '仅留资料': str(left)})
            require(r == after, ('Subject totals or frozen rows changed', sub))
    print(f'R833 verified: {len(added)} new cards, {len(extra)} extra pairs, {len(clips)} audio, '
          f'{len(links)} new links, ZIP {"verified" if archive else "skipped (--tables)"}')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--tables', action='store_true', help='Only check unpacked content and reports')
    args = parser.parse_args()
    with ZipFile(BASE) as old:
        if args.tables:
            verify(old, None)
        else:
            with ZipFile(ARCHIVE) as archive:
                verify(old, archive)
