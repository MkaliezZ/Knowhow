"""Build or verify R831 from the R830 reader, the three subject catalogs and six standards."""
from argparse import ArgumentParser
from collections import Counter
from decimal import Decimal
from hashlib import sha256
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

from library import (HERE, ROOT, SUBJECTS, book_label, catalog, check, cited_pair, dump,
                     encode, exercise, index, read, read_table, sheet)

BASE = HERE.parent / 'R830/Knowhow-R830.zip'
OUT = HERE / 'Knowhow-R831.zip'
REF = '登记文件/来源/从零起条号'
UI = ROOT / 'ui'


def lesson(t, e, c, entry, bank, ref):
    ids = entry['pair']
    check(cited_pair(t['id'], ids, c, bank), ref)
    check(t['band'] == c['band'] and c['subject'] == t['subject'], ref)
    check(e.get('grade', t['grade']) == t['grade'] and e.get('reference'), t['id'])
    check(set(ids) <= set(e.get('diagnostic_questions', [])), (t['id'], 'book pair'))
    pair = [exercise(bank[i]) for i in ids]
    for q, value in zip(pair, entry.get('display', [None, None]), strict=True):
        if value is not None:
            original = bank[q['id']]
            raw = value.removesuffix(original.get('unit', ''))
            check(original['type'] == 'number' and Decimal(raw) == Decimal(str(original['value'])), value)
            q['answer'] = value
    return dict(pair=pair, book=['教材原页 · '+e['location'], book_label(t, e), e['reference']],
                standard=[c['section'], c['urls'][0], c['outcome'], ref],
                usage='教材选练', guidance=entry['guidance'], system=t['goal'])


def additions(files, db):
    topics, bank, standards = db
    core, supplement = read('concepts'), read('practice/concept-supplement')
    cards = {c['subject']+'/'+c['title']: c for c in core['cards'] + supplement['cards']}
    shown = {e[0] for c in cards.values() for e in c['examples']} | set(core['linked']) | set(supplement['linked'])
    totals, tasks, links = (read_table(files, n) for n in ('分科', '条目', '推荐关联'))
    rows = {t['原编号']: t for t in tasks}
    degrees = Counter(k for edge in links for k in (edge['起点'], edge['终点']))
    result = dict(cards=[], lessons={}, links=[])
    table = [['学科', '主年级', '知识点', '核心规律', '原任务编号', '原任务', '基础题', '迁移题',
              REF, '课标条目', '课标原页', '教材', '教材位置', '教材原页', '选练说明', '原归类', '相关知识点', '关联理由']]
    for name, subject in SUBJECTS.items():
        for entry in read('standards/r831-' + name):
            tid, title = entry['topic'], entry['title']
            t, row = topics[tid], rows[tid]
            grade = t['grade']
            check(t['subject'] == subject and tid not in shown and tid not in result['lessons'], tid)
            key = subject + '/' + title
            check(key not in cards and all(c['rule'] != entry['rule'] for c in cards.values()), key)
            ref = f"{name}/{entry['source']}/{entry['index']}"
            c, e = standards[ref], t['editions'][entry['edition']]
            result['lessons'][tid] = lesson(t, e, c, entry, bank, ref)
            old = row['知识点']
            row.update({'处理': '知识点下的任务', '知识点': key, '基础题': entry['pair'][0],
                        '迁移题': entry['pair'][1], REF: ref, '课标匹配': '同条直引两题'})
            example = [tid, grade, t['band'], t['title'], None, None, t['goal']]
            card = dict(subject=subject, title=title, rule=entry['rule'], count=1, examples=[example])
            cards[key] = card
            result['cards'].append(card)
            related, why = entry.get('related', ''), entry.get('why', '')
            if related:
                dest = subject + '/' + related
                source = cards[dest]
                near = min(source['examples'], key=lambda ex: (ex[2] != t['band'], abs(ex[1]-grade)))
                start, end, a, b = dest, key, near[0], tid
                if near[1] > grade:
                    start, end, a, b = end, start, b, a
                degrees.update([dest, key])
                check(why and degrees[dest] <= 4 and dest != key, (dest, degrees[dest]))
                result['links'].append([start, end, why, a, b, 0])
                links.append(dict(zip(links[0], [start, end, why, a, b, '方法', 'R831'], strict=True)))
            table.append([subject, grade, title, entry['rule'], tid, t['title'], *entry['pair'], ref,
                          c['section'], c['urls'][0], book_label(t, e), e['location'], e['reference'],
                          entry['guidance'], old, related, why])
    counts = Counter(t['知识点'] for t in tasks)
    for key, card in cards.items():
        if card['subject'] in SUBJECTS.values() and card['count'] != counts[key]:
            check(counts[key] > 0, key)
            result['cards'].append({**card, 'count': counts[key]})
    for r in totals:
        if r['学科'] in SUBJECTS.values():
            mapped = sum(t['学科'] == r['学科'] and bool(t['知识点']) for t in tasks)
            r.update({'归入知识点': mapped, '仅留资料': int(r['核验条目'])-mapped,
                      '精简知识点': sum(c['subject'] == r['学科'] for c in cards.values())})
    # Update task labels for the three sciences, retaining all original links and strengths.
    edges = read_table(files, '关联')
    for edge in edges:
        a, b = edge['起点'], edge['终点']
        if a not in result['lessons'] and b not in result['lessons']:
            continue
        if {rows[a]['学科'], rows[b]['学科']} & {'英语', '数学'}:
            continue
        source, dest = rows[a]['知识点'], rows[b]['知识点']
        edge.update({'起点知识': source, '终点知识': dest, '目标基础题': rows[b]['基础题'],
                     '目标迁移题': rows[b]['迁移题']})
        if edge['处理'] in ('资料层', '概念内部', '仅原任务关系'):
            edge['处理'] = '仅原任务关系' if source and dest else '资料层'
    for name, values in [('条目', tasks), ('分科', totals), ('推荐关联', links), ('关联', edges)]:
        files['核验/'+name+'.csv'] = dump(values)
    return result, sheet(table), dump([r for r in totals if r['学科'] in SUBJECTS.values()])


def build(write):
    def save(name, raw):
        path = HERE / name
        if write:
            path.write_bytes(raw)
        check(path.read_bytes() == raw, path)
        return raw

    check(sha256(BASE.read_bytes()).hexdigest() ==
          'f6739adfc421387c078ce5a26328f9ad91353c4642241d65dc2ac1deedf91210', BASE)
    with ZipFile(BASE) as archive:
        files = {n: archive.read(n) for n in archive.namelist()}
    db = catalog()
    lookup, records, originals = index(db)
    payload = save('standards.json', (encode(lookup)+'\n').encode())
    files['science-index.html'] = (UI / 'science-index.html').read_bytes() + payload + b');</script></html>\n'
    data, report, totals = additions(files, db)
    extra = save('cards.json', (encode(data)+'\n').encode())
    before, call, args = files['index.html'].partition(b'\nmountReviewedConcepts(')
    check(call and before.endswith((UI / 'recheck.js').read_bytes()), 'Reader changed')
    before = before.replace('R830 · 离线版'.encode(), 'R831 · 离线版'.encode())
    files['index.html'] = (before + b'\n' + (UI / 'sciences.js').read_bytes() +
                           b'\nmountScienceConcepts(' + extra + b', ' + args)
    for label, name, raw in [('理化生课标索引', 'standards', records), ('理化生课标原件','originals',originals),
                             ('理化生知识点','cards',report), ('理化生分科','subjects',totals)]:
        files['核验/'+label+'.csv'] = save(name+'.csv', raw)
    files['核验/理化生教材原件.csv'] = (HERE / 'books.csv').read_bytes()
    files['核验/五项再次核对.csv'] = (HERE / 'recheck.csv').read_bytes()
    if write:
        with ZipFile(OUT, 'w') as archive:
            for name, raw in files.items():
                info = ZipInfo(name)
                info.create_system = 3
                info.external_attr = 0o100644 << 16
                archive.writestr(info, raw, compress_type=ZIP_DEFLATED, compresslevel=8)
    with ZipFile(OUT) as archive:
        check(archive.namelist() == list(files), 'ZIP contents')
        for name, raw in files.items():
            check(archive.read(name) == raw, name)
    digest = sha256(OUT.read_bytes()).hexdigest()
    save('SHA256SUMS.txt', f'{digest}  {OUT.name}\n'.encode())
    print(OUT.name, len(data['lessons']), 'pairs', len(data['links']), 'links', digest)


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    build(parser.parse_args().write)
