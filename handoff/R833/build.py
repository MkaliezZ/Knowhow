"""Build the six-subject study space and its auditable R832 delta."""
import argparse
import json
import subprocess
from collections import Counter, defaultdict
from concurrent.futures import ThreadPoolExecutor
from hashlib import sha256
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

from catalogue import HERE, REF, ROOT, SUBJECTS, check, lessons, read
from library import dump, encode, read_table, sheet

BASE = HERE.parent / 'R832/Knowhow-R832.zip'
ZIP = HERE / 'Knowhow-R833.zip'
UI = ROOT / 'ui'
CLIPS = ROOT / 'content/audio'
PREFIX = b'window.studyData=window.studyData||[];window.studyData.push('


def previous_cards():
    cards = {}
    for group in (read('concepts'), read('practice/concept-supplement'), read('practice/grade-concepts'),
                  json.loads((HERE.parent/'R831/cards.json').read_bytes()),
                  json.loads((HERE.parent/'R832/cards.json').read_bytes())):
        for c in group['cards']:
            cards[c['subject']+'/'+c['title']] = c
        for k in group.get('retired', []):
            del cards[k]
    check(len(cards) == 1319, 'R832 cards')
    return cards


def assign(rows, cards):
    selected, notes, new = {}, {}, {}
    for name, subject in SUBJECTS.items():
        for group in read('standards/r833-'+name):
            key = subject+'/'+group['title']
            if 'rule' in group:
                check(key not in cards and key not in new and group['primary'] in group['tasks'], key)
                check(group['rule'].strip(), key)
                new[key] = group
            else:
                check(key in cards, key)
            for tid in group['tasks']:
                r = rows[tid]
                check(r['学科'] == subject and not r['知识点'] and tid not in selected, (key, tid, r['知识点']))
                selected[tid] = key
                if group.get('note'):
                    notes[tid] = group['note']
        if name in ('english', 'math'):
            for tid, (title, why) in read('standards/r833-'+name+'-moves').items():
                key = subject+'/'+title
                check(rows[tid]['知识点'] and rows[tid]['学科'] == subject and (key in new or key in cards), tid)
                selected[tid] = key
                notes[tid] = why
    for tid, key in selected.items():
        rows[tid].update({'处理': '知识点下的任务', '知识点': key})
    focus = {}
    for f in read('standards/r833-english-focus'):
        key = '英语/'+f['title']
        uid = f['topic']+'@'+f['ref']
        if uid in focus:
            uid += '#' + '+'.join(f['pair'])
        check(uid not in focus, uid)
        focus[uid] = f
        if 'rule' in f:
            check(key not in cards and key not in new, key)
            new[key] = dict(f, primary=uid)
        check(key in new or key in cards, key)
    return new, notes, focus


def recommendations(links, rows, new, data):
    degrees = Counter(k for r in links for k in (r['起点'], r['终点']))
    edges = {frozenset((r['起点'], r['终点'])) for r in links}
    groups = defaultdict(list)
    for tid, r in rows.items():
        if r['知识点']:
            groups[r['知识点']].append(tid)
    records = dict(rows)
    for d in data.values():
        for uid, t in d['more'].items():
            if t['card']:
                groups[t['card']].append(uid)
                records[uid] = rows[t['origin']]

    def grade(tid):
        return int(records[tid]['主年级'])

    def add(src, dst, why):
        check(src in groups and dst in groups and why.strip() and src != dst, (src, dst))
        pair = frozenset([src, dst])
        if pair in edges or degrees[src] >= 4 or degrees[dst] >= 4:
            return
        a = new[src]['primary'] if src in new else groups[src][0]
        b = new[dst]['primary'] if dst in new else min(groups[dst], key=lambda tid: (
            records[tid]['学段'] != records[a]['学段'], abs(grade(tid)-grade(a)), records[tid]['课标匹配'] != '同条直引两题'))
        if grade(a) > grade(b) or (grade(a) == grade(b) and src in new and dst not in new):
            a, b, src, dst = b, a, dst, src
        links.append(dict(zip(links[0], [src, dst, why, a, b, '方法', 'R833'], strict=True)))
        data[records[a]['学科']]['links'].append([src, dst, why, a, b, 0])
        edges.add(pair)
        degrees.update(pair)

    for src, dst, why in json.loads((HERE/'cross.json').read_bytes()):
        add(src, dst, why)
    for src, g in new.items():
        if g.get('related'):
            title, why = g['related']
            add(src, src.split('/')[0]+'/'+title, why)


def update(files, save):
    cards = previous_cards()
    tasks, totals, links = (read_table(files, k) for k in ['条目', '分科', '推荐关联'])
    all_rows = {t['原编号']: t for t in tasks}
    rows = {tid: t for tid, t in all_rows.items() if t['学科'] in SUBJECTS.values()}
    before = {k: t.copy() for k, t in rows.items()}
    check(sum(not r['知识点'] for r in before.values()) == 8419, 'R832 reference tasks')
    new, notes, focus = assign(rows, cards)
    corrections = read('standards/r833-english-pairs')
    data = lessons(rows, notes, corrections, focus)
    counts = Counter(r['知识点'] for r in rows.values())
    for sub, d in data.items():
        d.update(cards=[], links=[])
        for key, g in new.items():
            if key.startswith(sub+'/'):
                d['cards'].append({'title': g['title'], 'rule': g['rule'], 'primary': g['primary']})
    recommendations(links, rows, new, data)
    more = {v['card'] for d in data.values() for v in d['more'].values() if v['card']}
    check({k for k in counts if k} | more == {k for k in cards if k.split('/')[0] in data} | new.keys(), 'Card coverage')
    edges = read_table(files, '关联')
    changes = {tid for tid in rows if rows[tid] != before[tid]}
    for edge in edges:
        a, b = edge['起点'], edge['终点']
        if not (a in changes or b in changes):
            continue
        src, dst = all_rows[a]['知识点'], all_rows[b]['知识点']
        edge.update({'起点知识': src, '终点知识': dst, '目标基础题': all_rows[b]['基础题'],
                     '目标迁移题': all_rows[b]['迁移题']})
        if edge['处理'] in ('资料层', '仅原任务关系', '概念内部'):
            edge['处理'] = ('概念内部' if src == dst else '仅原任务关系') if src and dst else '资料层'
    report = [['学科','主年级','知识点','核心规律','主例编号','基础题','迁移题','课标范围',REF,'教材登记范围',
               '教材版本','教材位置','教材页','归类任务数']]
    stats = [['学科','原卡','新增知识卡','现有卡','原未归类','新增归类','资料任务','任务总数','同条直引两题',
              '同年级资料列两题','课标条目','有知识卡的条目']]
    review = [['学科','主年级','原任务编号','原任务','原知识点','本次归类','处理','原基础题','原迁移题',
               '当前基础题','当前迁移题','课标范围','资料范围','备注']]
    standards = [['学科', REF, '条款','学习要求','原件','关联任务','已归卡任务','知识点','题组编号','主例知识点','基础题','迁移题']]
    pairs = [['学科','题组编号','原任务编号','知识点',REF,'基础题','迁移题','教材范围','教材版本','教材位置','教材页']]
    for sub, d in data.items():
        name = d['name']
        record = next(r for r in totals if r['学科'] == sub)
        old = int(record['精简知识点'])
        unmapped = int(record['仅留资料'])
        extra = len(d['cards'])
        mapped = sum(bool(task['card']) for task in d['tasks'].values())
        left = len(d['tasks']) - mapped
        has_card = 0
        examples = d['tasks'] | d['more']
        d['details'] = read('standards/r833-'+name+'-details')
        for item in d['details']:
            check(examples[item['topic']]['card'] and item['title'].strip() and item['rule'].strip(), item)
        for uid, t in d['more'].items():
            pairs.append([sub, uid, t['origin'], t['card'], t['ref'], *(q['id'] for q in t['pair']), t['scope'], *t['book']])
        for ref, (section, url, outcome, ids, selected) in d['standards'].items():
            assigned = [d['tasks'][i]['card'] for i in ids if d['tasks'][i]['card']]
            picked = examples.get(selected)
            keys = set(assigned)
            if picked and picked['card']:
                keys.add(picked['card'])
            has_card += int(bool(keys))
            standards.append([sub, ref, section, outcome, url, len(ids), len(assigned), '；'.join(sorted(keys)),
                              selected, picked['card'] if picked else '', *([q['id'] for q in picked['pair']] if picked else ['',''])])
        stats.append([sub, old, extra, old+extra, unmapped, unmapped-left, left, len(d['tasks']),
                      sum(v['status']=='同条直引两题' for v in d['tasks'].values()),
                      sum(v['scope']=='同年级资料列两题' for v in d['tasks'].values()),
                      len(d['standards']), has_card])
        record.update({'精简知识点': old+extra, '归入知识点': mapped, '仅留资料': left})
        for card in d['cards']:
            tid = card['primary']
            task = examples[tid]
            report.append([sub, task['grade'], card['title'], card['rule'], tid, *(q['id'] for q in task['pair']),
                           task['status'], ' '.join(k for k, role in task['refs']
                                                   if task['status'] != '同条直引两题' or role == '两题'),
                           task['scope'], *task['book'],
                           counts[task['card']]])
        for tid, t in d['tasks'].items():
            r, orig = rows[tid], before[tid]
            if tid not in changes and orig['知识点']:
                continue
            decision = '资料保留' if not t['card'] else '已有任务订正' if orig['知识点'] else (
                '新卡主例' if new.get(t['card'], {}).get('primary') == tid else '同类归并')
            review.append([sub, t['grade'], tid, t['title'], orig['知识点'], t['card'], decision,
                           orig['基础题'], orig['迁移题'], r['基础题'], r['迁移题'], t['status'], t['scope'],
                           corrections[tid][2] if tid in corrections else notes.get(tid, '')])
        blob = PREFIX + encode(d).encode() + b');\n'
        files['study/'+name+'.js'] = save('study/'+name+'.js', blob)
        print(*stats[-1], flush=True)
    for name, table in [('条目', tasks), ('分科', totals), ('推荐关联', links), ('关联', edges)]:
        files['核验/'+name+'.csv'] = dump(table)
    for name, label, table in [('cards','知识卡',report), ('subjects','分科',stats),
                               ('review','任务复核',review), ('standards','课标覆盖',standards), ('pairs','补充题组',pairs)]:
        files['核验/R833'+label+'.csv'] = save(name+'.csv', sheet(table))
    print(len(new), 'new cards,', len(changes), 'changes,', sum(len(d['links']) for d in data.values()), 'links')
    return {q['audio'] for d in data.values() for v in (d['tasks'] | d['more']).values() for q in v['pair'] if 'audio' in q}


def offline_audio(files, names, cache, save):
    def convert(clip):
        path = CLIPS/clip
        original = path.read_bytes()
        if 'audio/'+clip in files:
            check(original == files['audio/'+clip], clip)
            return clip, original, clip, original
        target = path.stem+'.mp3'
        if cache:
            cache.mkdir(exist_ok=True, parents=True)
            cached = cache/target
            if not cached.exists():
                import imageio_ffmpeg
                subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(), '-v', 'error', '-i', str(path),
                                '-map_metadata', '-1', '-ac', '1', '-ar', '24000', '-codec:a',
                                'libmp3lame', '-b:a', '48k', '-f', 'mp3', str(cached)], check=True)
            compressed = cached.read_bytes()
        else:
            with ZipFile(ZIP) as archive:
                compressed = archive.read('audio/'+target)
        check(len(compressed) > 100, clip)
        return clip, original, target, compressed

    table = [['原录音', '原录音 SHA-256', '离线文件', '离线 SHA-256']]
    converted = []
    with ThreadPoolExecutor(max_workers=4) as pool:
        for clip, original, target, compressed in pool.map(convert, sorted(names)):
            table.append([clip, sha256(original).hexdigest(), target, sha256(compressed).hexdigest()])
            files['audio/'+target] = compressed
            if target != clip:
                converted.append(clip)
    files['核验/R833录音.csv'] = save('audio.csv', sheet(table))
    return converted


def html(page, converted):
    old, sep, args = page.partition(b'\nstartStudy(')
    check(sep, 'Missing R832 entry point')
    head = old.split(b'<script>')[0]
    css = (UI/'academy.css').read_bytes()
    head = head.replace(b'</style>', b'\n'+css+b'</style>')
    head += b''.join(f'<script src="study/{s}.js"></script>'.encode() for s in SUBJECTS)
    parts = ['study-art', 'lens', 'academy', 'math-labs', 'english-labs', 'physics-labs',
             'biology-labs', 'chemistry-labs', 'study', 'review', 'recheck']
    scripts = b'\n'.join((UI/(f+'.js')).read_bytes() for f in parts)
    return head + b'<script>\nconst offlineClips = new Set('+encode(converted).encode()+b');\n'+scripts+b'\nstartStudy('+args


def build(write, tables):
    def save(name, raw):
        path = HERE/name
        if write and (not path.exists() or path.read_bytes() != raw):
            path.parent.mkdir(exist_ok=True, parents=True)
            path.write_bytes(raw)
        check(path.read_bytes() == raw, name)
        return raw

    check(sha256(BASE.read_bytes()).hexdigest() ==
          '8dbab9006facd8b74752169a6d396997845a8d56f06fcb70c0436ea19c0fd3ab', BASE)
    with ZipFile(BASE) as archive:
        files = {name: archive.read(name) for name in archive.namelist()}
    needed = update(files, save)
    if tables:
        return
    converted = offline_audio(files, needed, ROOT/'target/R833/main/audio' if write else None, save)
    files['index.html'] = html(files['index.html'], converted)
    if write:
        with ZipFile(ZIP, 'w') as archive:
            for name, body in files.items():
                info = ZipInfo(name)
                info.create_system = 3
                info.external_attr = 0o100644 << 16
                archive.writestr(info, body, compress_type=ZIP_DEFLATED, compresslevel=7)
    with ZipFile(ZIP) as archive:
        check(list(files) == archive.namelist(), 'Archive inventory')
        for name, raw in files.items():
            check(archive.read(name) == raw, name)
    digest = sha256(ZIP.read_bytes()).hexdigest()
    save('SHA256SUMS.txt', f'{digest}  {ZIP.name}\n'.encode())
    print(digest, ZIP.stat().st_size)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    parser.add_argument('--tables', action='store_true')
    args = parser.parse_args()
    build(args.write, args.tables)
