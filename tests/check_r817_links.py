"""Read the reviewed links from a freshly built server in each visible direction."""
import csv
from pathlib import Path
import sys

from check_r689_sessions import ROOT, serve


def rows(name):
    path = ROOT / 'handoff/R817' / (name + '.csv')
    with path.open(encoding='utf-8-sig', newline='') as stream:
        return list(csv.DictReader(stream))


def main(executable):
    entries = rows('pages') + rows('geography')
    focus = {r['知识点编号'] for r in entries}
    reviewed = {(r['起点'], r['终点']): r for r in rows('relations')}
    seen = set()
    with serve(executable) as api:
        for key in sorted(focus):
            base = 'topics/' + key
            graph = api(base + '/graph?before=1&after=1')
            edges = {(v['prerequisite'], v['unlocks']): v for v in graph['links']}
            for pair, row in reviewed.items():
                if key not in pair:
                    continue
                link = edges[pair]
                if (link['strength'] != row['现关系'] or
                        (link['strength'] == 'helpful' and link['reason'] != row['复核依据'])):
                    raise ValueError(pair)
                seen.add(pair)
            detail = api(base)
            for r in entries:
                if r['知识点编号'] != key:
                    continue
                i = int(r['登记下标'])
                edition = detail['topic']['editions'][i]
                if bool(edition.get('diagnostic_questions')) != (i in detail.get('practice_pages', [])):
                    raise ValueError((key, i))
    if seen != set(reviewed) or (len(focus), len(entries), len(seen)) != (39, 49, 82):
        raise ValueError(set(reviewed) - seen)
    print('R817 app OK · 39 topics, 49 reading or practice entries, 82 reviewed links')


if __name__ == '__main__':
    main(Path(sys.argv[1]).resolve())
