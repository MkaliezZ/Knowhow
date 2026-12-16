"""Export the nine core subjects. Run with repository root and output ZIP path."""
import collections, json, pathlib
P = pathlib.Path
import sys, csv, io, zipfile
root = P(sys.argv[1]) / 'content'
names = '语文 数学 英语 物理 化学 生物 历史 地理 道德与法治'.split()
t = {}
q = collections.Counter()
links = []
for f in [root / 'curriculum.json', *sorted((root / 'subjects').glob('*.json'))]:
    d = json.loads(f.read_bytes())
    for x in d.get('topics', []):
        if x['subject'] in names:
            t[x['id']] = x
    q.update((x['topic'] for x in d.get('questions', [])))
    links.extend(d.get('links', []))
same = collections.defaultdict(set)
cross = collections.defaultdict(set)
for e in links:
    a, b = (e['prerequisite'], e['unlocks'])
    if a in t and b in t:
        g = same if t[a]['subject'] == t[b]['subject'] else cross
        g[a].add(b)
        g[b].add(a)
dist = dict.fromkeys(cross, 0)
queue = list(dist)
parent = {}
for a in queue:
    for b in sorted(same[a]):
        if b not in dist:
            parent[b] = a
            dist[b] = dist[a] + 1
            queue.append(b)
print(len(t), sum((q[a] for a in t)), sum(map(len, same.values())) // 2, sum(map(len, cross.values())) // 2, collections.Counter((dist.get(a) for a in t)), sum((not same[a] for a in t)), sum((not q[a] for a in t)))
assert set(t) == set(dist) and all((same[a] and q[a] for a in t))
out = P(sys.argv[2])
edges = {}
for e in links:
    a, b = (e['prerequisite'], e['unlocks'])
    if a in t and b in t:
        assert e['reason'].strip()
        edges[a, b] = e['reason']
with zipfile.ZipFile(out, 'w', compression=zipfile.ZIP_DEFLATED) as z:

    def table(name, rows):
        buf = io.StringIO(newline='')
        csv.writer(buf).writerows(rows)
        z.writestr(name, buf.getvalue().encode('utf-8-sig'))
    table('topics.csv', [['编号', '学科', '年级', '知识点', '学习目标', '题数', '同科邻点', '跨科邻点']] + [[a, x['subject'], x['grade'], x['title'], x['goal'], q[a], len(same[a]), len(cross[a])] for a, x in t.items()])
    table('relations.csv', [['先修编号', '后续编号', '先修学科', '后续学科', '先修知识点', '后续知识点', '关系理由']] + [[a, b, t[a]['subject'], t[b]['subject'], t[a]['title'], t[b]['title'], why] for (a, b), why in edges.items()])
    paths = [['起点编号', '步序', '从', '到', '查阅方向', '出发知识点', '到达知识点', '到达学科', '原先修关系理由']]
    for start in t:
        a = start
        for i in range(dist[start] + 1):
            b = parent[a] if a in parent else min(cross[a], key=lambda k: ((a, k) not in edges, abs(t[k]['grade'] - t[a]['grade']), k))
            forward = (a, b) in edges
            paths.append([start, i + 1, a, b, '顺向' if forward else '逆向回溯', t[a]['title'], t[b]['title'], t[b]['subject'], edges[a, b] if forward else edges[b, a]])
            a = b
        assert t[a]['subject'] != t[start]['subject']
    table('paths.csv', paths)
    z.writestr('README.txt', '九科知识图谱。按 topics.csv 的编号筛选 paths.csv 起点编号，按步序查阅。逆向回溯表示查找先修内容，理由仍按原先修方向描述。relations.csv 保留原始方向。路径用于探索关联，不代表推荐授课顺序。题数按题库记录统计。'.encode('utf-8-sig'))
with zipfile.ZipFile(out) as z:
    assert z.testzip() is None
    assert len(list(csv.reader(io.StringIO(z.read('topics.csv').decode('utf-8-sig'))))) == len(t) + 1
print(len(edges), len(paths) - 1)
