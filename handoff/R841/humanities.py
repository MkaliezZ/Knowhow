"""Make the three compulsory humanities registers searchable by the original question IDs."""
import csv
import io
import json
import sys
from collections import defaultdict
from hashlib import sha256
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path.insert(0, str(HERE.parent / 'R833'))
from catalogue import check, question, read

EDITIONS = {
    'geography': ('地理', 'moe-junior-geography-2025', 98,
                  'ae4f7c34ee636745d8dec515b38d4d96037bf174f77c96cb584e0f55e5d27d7e'),
    'history': ('历史', 'moe-junior-history-2025', 183,
                '5f789273dff251e25f9797db0d9510742137dd460c6ce06d8b1ff626d9ee5708'),
    'civics': ('道德与法治', 'moe-civics-2025', 280,
               '7faffd52862ee391b3754ab86cd340e9ad44a60d6a2afa87e61ef9b0a8ff9128'),
}


def choose_book(task, ids):
    # Five-four volumes can span two grades. Prefer an explicit single grade
    # where it supports the same pair, and show ranges without narrowing them.
    def score(e):
        grade = task['grade']
        span = e.get('grade_range')
        same_band = e.get('band', task['band']) == task['band']
        exact = same_band and not span and e.get('grade') == grade
        within = same_band and span is not None and span[0] <= grade <= span[1]
        pair = set(ids) <= set(e.get('diagnostic_questions', []))
        return (exact and pair, within and pair, exact, within, pair, bool(e.get('location')))

    e = max((e for e in task['editions'] if e.get('reference')), key=score)
    _, _, exact, within, pair, _ = score(e)
    span = e.get('grade_range')
    year = '–'.join(map(str, span)) if span else str(e.get('grade', ''))
    label = e['name'] + ' · ' + e['volume'] + ('（资料适用 ' + year + ' 年级）' if year else '')
    scope = '同年级' if exact else '年级范围内' if within else '跨年级或学段' if year else '年级未注明'
    return [label, e.get('location', ''), e['reference']], scope + ('资料列两题' if pair else '资料作对照')


def original_bank(main, name, subject):
    topics, bank = {}, {}
    for data in (main, read('subjects/' + name)):
        for t in data['topics']:
            if t['subject'] == subject and 1 <= t['grade'] <= 9:
                check(t['id'] not in topics, t['id'])
                topics[t['id']] = t
        for q in data['questions']:
            if q['topic'] in topics:
                check(q['id'] not in bank, q['id'])
                bank[q['id']] = q
    return topics, bank


def collect(base, originals=None):
    with base.open('核验/条目.csv') as f:
        rows = {r['原编号']: r for r in csv.DictReader(io.TextIOWrapper(f, encoding='utf-8-sig'))
                if 1 <= int(r['主年级']) <= 9}
    main = read('curriculum')
    details = read('standards/r841-humanities')
    assets = {}
    reports = {
        'humanities': [['学科','主年级','原任务编号','原任务','知识卡','基础题','迁移题','课标范围','条款与题型','资料范围','资料','位置','链接']],
        'lessons': [['学科','主年级','知识卡','主题','讲解','原任务编号','基础题','迁移题','条款','印刷页','课标原页']],
        'register': [['学科','条款','章节','目标','印刷页','课标原页','原件SHA-256','关联原任务数','同条直引两题的示例','基础题','迁移题']]
    }
    for name, (subject, edition, total, digest) in EDITIONS.items():
        if originals:
            check(sha256((originals / (name+'.pdf')).read_bytes()).hexdigest() == digest, edition)
        topics, bank = original_bank(main, name, subject)
        check(topics.keys() == {k for k,v in rows.items() if v['学科'] == subject}, subject)
        tasks, more, standards = {}, {}, {}
        clauses = {f'{name}/{edition}/{i}': c for i,c in enumerate(read('standards/'+name)[edition])}
        check(len(clauses) == total, name)
        index, cited = defaultdict(list), defaultdict(set)
        for ref, c in clauses.items():
            check(c['reference'].endswith('#page='+str(c['printed_pages'][0]+3)), ref)
            for tid in c['topics']:
                check(tid in topics, tid)
                index[tid].append(ref)
            for qid in c['questions']:
                check(bank[qid]['topic'] in c['topics'] and not bank[qid].get('preview'), qid)
                cited[qid].add(ref)
        cards = {rows[k]['知识点'] for k in topics if rows[k]['知识点']}
        moves = {x['topic']:x['card'] for x in details[name] if x.get('card')}
        check(set(moves.values()) <= cards, name)
        pairs = defaultdict(list)

        def lesson(tid, ids):
            t = topics[tid]
            a,b = ids
            for i,qid in enumerate(ids):
                q = bank[qid]
                check(q['topic'] == tid and bool(q.get('transfer')) == bool(i)
                      and not q.get('preview') and not q.get('audio'), qid)
            refs = []
            for ref in index[tid]:
                roles = [label for qid,label in zip(ids, ('基础题','迁移题')) if ref in cited[qid]]
                refs.append([ref, '两题' if len(roles) == 2 else ''.join(roles) or '仅任务'])
            status = ('同条直引两题' if cited[a] & cited[b] else '分条直引' if cited[a] and cited[b]
                      else '单题直引' if cited[a] or cited[b] else '仅条目' if refs else '未见直接登记')
            book,scope = choose_book(t, ids)
            return dict(title=t['title'], grade=t['grade'], band=t['band'], goal=t['goal'],
                        card=moves.get(tid,rows[tid]['知识点']), book=book, scope=scope,
                        status=status, refs=refs, pair=[question(bank[x]) for x in ids])

        for tid in sorted(topics):
            r = rows[tid]
            ids = (r['基础题'],r['迁移题'])
            t = tasks[tid] = lesson(tid, ids)
            check(t['grade'] == int(r['主年级']) and t['title'] == r['原任务'], tid)
            for ref,role in t['refs']:
                if role == '两题':
                    pairs[ref].append(tid)
            labels = ' '.join(code+'（'+role+'）' for code,role in t['refs'])
            reports['humanities'].append([subject,t['grade'],tid,t['title'],t['card'],*ids,
                                         t['status'],labels,t['scope'],*t['book']])

        for ref,c in clauses.items():
            # Keep the original selection. If needed, show a separate pair from this same
            # clause, task and question bank. Do not infer coverage from a related task.
            if not pairs[ref]:
                grouped = defaultdict(lambda: [[],[]])
                for qid in c['questions']:
                    q = bank[qid]
                    grouped[q['topic']][bool(q.get('transfer'))].append(qid)
                candidates = [(bool(tasks[k]['card']),k,[a[0],b[0]]) for k,(a,b) in grouped.items() if a and b]
                if candidates:
                    _, origin, ids = max(candidates)
                    uid = origin + '@' + ref
                    t = more[uid] = lesson(origin, ids)
                    t.update(origin=origin, ref=ref, note='本条课标下重新选配的原题，可能与默认题组重合。')
                    pairs[ref].append(uid)

            def priority(k):
                t = tasks.get(k) or more[k]
                return bool(t['card']), t['scope']=='同年级资料列两题', t['scope'].startswith('同年级')
            chosen = max(pairs[ref], key=priority, default=None)
            options = list(c['topics']) + [k for k in pairs[ref] if k in more]
            check(options, ref)
            standards[ref] = [c['section'],c['reference'],c['outcome'],options,chosen]
            example = tasks.get(chosen) or more.get(chosen)
            ids = [q['id'] for q in example['pair']] if example else ['','']
            reports['register'].append([subject,ref,c['section'],c['outcome'],c['printed_pages'][0],
                                        c['reference'],digest,len(c['topics']),chosen or '',*ids])

        seen = set()
        for x in details[name]:
            tid,ref,page = x['topic'],x['ref'],x['page']
            t = tasks[tid]
            check(tid not in seen and t['card'] and x['title'].strip() and x['rule'].strip(), tid)
            check([ref,'两题'] in t['refs'] and page in clauses[ref]['printed_pages'], (tid,ref,page))
            seen.add(tid)
            url = clauses[ref]['reference'].split('#')[0] + '#page=' + str(page+3)
            reports['lessons'].append([subject,t['grade'],t['card'],x['title'],x['rule'],tid,
                                       *(q['id'] for q in t['pair']),ref,page,url])
        data = dict(name=name,subject=subject,tasks=tasks,more=more,standards=standards,details=details[name])
        body = json.dumps(data, ensure_ascii=False,separators=(',',':'))
        assets['study/'+name+'.js'] = ('window.humanities=window.humanities||[];window.humanities.push('+body+');\n').encode()
    return assets, reports
