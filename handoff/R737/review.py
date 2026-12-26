"""Verify every grade worksheet against the graph and resolve both review question IDs."""
import csv
import io
from zipfile import ZipFile


def read_rows(z, folder, name):
    with io.TextIOWrapper(z.open(folder + '/teacher/' + name + '.csv'), encoding='utf-8-sig', newline='') as f:
        return list(csv.DictReader(f))


def index(archive, data, direct, entries):
    topics, books, bank, ordinary, links = data
    result = []
    # Only math and English are entry points. A review can lead to a different subject.
    expected = {key for key, (subject, grade, _) in topics.items()
                if subject in ('数学', '英语') and 1 <= grade <= 9}
    seen = set()
    with ZipFile(archive) as z:
        for year in range(1, 10):
            for subject in ('数学', '英语'):
                folder = f'grade-{year}/{subject}'
                guide = {r['知识点编号']: r for r in read_rows(z, folder, '年级与学段')}
                choices = read_rows(z, folder, '选练')
                if len(guide) != len(choices):
                    raise ValueError(folder)
                for row in choices:
                    key = row['知识点编号']
                    if key in seen or topics[key] != (subject, year, row['知识点']):
                        raise ValueError((folder, key))
                    seen.add(key)
                    g = guide[key]
                    ids = [g['同页基础题'], g['同页迁移题']]
                    section = g['同页登记条目']
                    official = entries[subject, section][2]
                    if g['同页课标原文'] != official:
                        raise ValueError((key, section))
                    if not any(e.get('grade', year) == year and e.get('reference') == g['教材原页']
                               and e['location'] == g['教材位置'] and e['name'] == g['版本']
                               and e['volume'] == g['册次'] and set(ids) <= set(e.get('diagnostic_questions', []))
                               for e in books[key]):
                        raise ValueError(('教材页', key))
                    for i, qid in enumerate(ids):
                        q = bank[qid]
                        if q['topic'] != key or bool(q.get('transfer')) != bool(i):
                            raise ValueError((key, qid))
                        if section not in direct[qid] and g['同页用途'] != '课堂观察':
                            raise ValueError((key, qid, section))
                    chain = row['跨科查阅路径'].split(' → ')
                    if chain[0] != key or len(chain) not in (2, 3) or len(set(chain)) != len(chain):
                        raise ValueError(chain)

                    def peer(start, end, same):
                        target, grade, title = topics[end]
                        if (target == subject) != same or not 1 <= grade <= year:
                            raise ValueError((start, end, target, grade))
                        reason = links[start].get(end)
                        pair = [ordinary[end][mode] for mode in (False, True)]
                        if not reason or not reason.strip():
                            raise ValueError(('缺少关联说明', start, end))
                        for mode, qid in enumerate(pair):
                            item = bank[qid]
                            if (item['topic'] != end or bool(item.get('transfer')) != bool(mode)
                                    or item.get('textbook_only') or item.get('preview')):
                                raise ValueError((key, end, qid))
                        return dict(key=end, title=title, subject=target, grade=grade, ids=pair, reason=reason)

                    same = peer(key, row['同科编号'], True)
                    route = [peer(start, end, end != chain[-1]) for start, end in zip(chain, chain[1:])]
                    if route[-1]['subject'] != row['目标学科']:
                        raise ValueError((key, route))
                    result.append(dict(key=key, title=topics[key][2], subject=subject, grade=year, section=section,
                                       source=g['教材原页'], book=g['版本']+' · '+g['册次'], location=g['教材位置'],
                                       standardUrl=official, ids=ids, same=same, route=route))
    if seen != expected:
        raise ValueError(('年级表与本次课程范围不符', len(expected - seen), len(seen - expected)))
    return result


def tables(rows):
    detail = [['学科', '年级', '知识点编号', '知识点', '版本与册次', '教材位置', '教材原页', '对应条目', '课标原文',
               '同页基础题', '同页迁移题', '跨科路径']]
    for label in ['同科', '中间', '跨科']:
        detail[0].extend(label + field for field in ['学科', '年级', '编号', '知识点', '关联理由', '基础题', '迁移题'])
    for row in rows:
        route = row['route']
        cells = [row[k] for k in ('subject', 'grade', 'key', 'title', 'book', 'location', 'source', 'section', 'standardUrl')]
        cells.extend([*row['ids'], '直接' if len(route) == 1 else '先复习同科'])
        for p in (row['same'], route[0] if len(route) == 2 else None, route[-1]):
            cells.extend([p['subject'], p['grade'], p['key'], p['title'], p['reason'], *p['ids']] if p else [''] * 7)
        detail.append(cells)
    summary = [['年级', '学科', '知识点', '同页两题同条登记', '预备级观察', '直接跨科', '先复习同科再跨科']]
    for year in range(1, 10):
        for subject in ('数学', '英语'):
            group = [r for r in rows if r['grade'] == year and r['subject'] == subject]
            count = len(group)
            early = sum(r['section'].startswith('预备级 ') for r in group)
            direct = sum(len(r['route']) == 1 for r in group)
            summary.append([year, subject, count, count - early, early, direct, count - direct])
    return summary, detail
