"""Generate direct, grade-limited review pairs from R748. Run in the repository root."""
import argparse
from collections import defaultdict
import json
from pathlib import Path
import re
import sys

sys.dont_write_bytecode = True
HERE = Path(__file__).resolve().parent
REPO = HERE.parents[1]
sys.path.insert(0, str(REPO / 'tests'))
from page_reference import page_numbers, has_page

cli = argparse.ArgumentParser(description=__doc__)
cli.add_argument('--check', action='store_true', help='compare without writing')
cli.add_argument('--output', type=Path, default=HERE / 'routes.json')
args = cli.parse_args()

ROOT = REPO / 'content'
BATCH = HERE
rows = [r for f in ['physics/mappings', 'pages', 'alternates']
        for r in json.loads((BATCH / (f + '.json')).read_bytes())]
targets = {r['topic'] for r in rows}
edges = defaultdict(dict)
topics, bank, standards, urls = {}, {}, defaultdict(list), {}


# Use two passes so a link in a later pack can point back into an earlier one.
# Drop each pack after selecting relevant records to cap memory use.
files = [ROOT / 'curriculum.json'] + [
    p for p in sorted((ROOT / 'subjects').glob('*.json'))
    if not p.stem.startswith(('english', 'math'))
]
for f in files:
    for e in json.loads(f.read_bytes()).get('links', []):
        a, b = e['prerequisite'], e['unlocks']
        for key, peer in ((a, b), (b, a)):
            if key in targets and peer != key and e['reason'].strip():
                edges[key][peer] = e

needed = targets | {k for table in edges.values() for k in table}
for f in files:
    data = json.loads(f.read_bytes())
    topics.update({t['id']: t for t in data.get('topics', []) if t['id'] in needed})
    bank.update({q['id']: q for q in data.get('questions', []) if q['topic'] in needed})
    urls.update({k: v['url'] for k, v in data.get('sources', {}).items() if v.get('url')})
    del data

missing = [k for k in needed if k not in topics and not k.startswith(('english.', 'math.'))]
if missing:
    raise ValueError(f'Unresolved neighbours: {missing}')

for f in files[1:]:
    path = ROOT/'standards'/f.name
    if not path.exists():
        continue
    for source, entries in json.loads(path.read_bytes()).items():
        if not source.endswith('-2025'):
            continue
        for s in entries:
            for k in needed.intersection(s.get('topics', [])):
                if s.get('questions') and not s.get('preparation_only'):
                    standards[k].append((source, s))


# Reviewed priority among eligible neighbours only. An X suffix denotes a cross-subject pick.
preferred={
  "PH001X": "chinese.trace-a-poems-sound-image-from-the-first-action-to-an-unexpected-change",
  "PH002": "physics.sk8u-erhu-report",
  "PH003": "physics.eight-upper-sound-separate-two-parallel-paths-before-discarding-a-medium",
  "PH004": "physics.sk8u-air-speed",
  "PH005": "physics.sk8u-erhu-report",
  "PH006": "physics.sk8u-circular-wall",
  "PH007": "physics.sk8u-comb-frequency",
  "PH008": "physics.jiaoke8-upper-ultra",
  "PH009": "physics.jiaoke8-upper-hearing",
  "PH011": "physics.sk8u-drum-loudness",
  "PH012": "physics.sk8u-noise-context",
  "PH014": "physics.eight-upper-sound-distinguish-a-noise-display-from-an-intervention-that-reduces-the-noise",
  "PH015": "physics.sound-reflection-delay",
  "PH019": "physics.self-light-test",
  "PH020": "physics.sk8u-curved-light",
  "PH022": "physics.reverse-a-single-reflection-path-without-moving-the-mirror-or-normal",
  "PH024": "physics.sk8u-rough-paper",
  "PH026": "physics.locate-a-plane-mirror-image-experimentally-with-a-matching-object-behind-clear-glass",
  "PH026X": "chinese.interpret-a-poetic-reflection-by-checking-which-thing-appears-in-the-water",
  "PH028X": "chinese.interpret-a-poetic-reflection-by-checking-which-thing-appears-in-the-water",
  "PH029": "physics.jiaoke8-upper-locate",
  "PH034": "physics.jiaoke8-upper-depth",
  "PH036": "physics.sk8u-rainbow-strip",
  "PH037": "physics.jiaoke8-upper-rgb",
  "PH039": "physics.distinguish-surface-reflection-from-refraction-of-submerged-object-in-one-view",
  "PH039X": "chinese.interpret-a-poetic-reflection-by-checking-which-thing-appears-in-the-water",
  "PH040": "physics.jiaoke8-upper-profile",
  "PH041": "physics.sk8u-ray-bundle",
  "PH042": "physics.virtual-ray-extension",
  "PH044": "physics.sk8u-rail-variables",
  "PH049": "physics.jiaoke8-upper-focus-change",
  "PH051": "physics.sk8u-visual-angle",
  "PH052X": "chinese.dots-on-a-spring-sky",
  "PH054": "physics.jiaoke8-upper-accommodation",
  "PH055": "physics.sk8u-fixed-retina",
  "PH057": "physics.infer-the-effect-of-an-added-lens-from-the-screen-shift-at-restored-focus",
  "PH058": "physics.sk8u-train-window",
  "PH059": "physics.sk8u-joined-modules",
  "PH060": "physics.compare-orders-of-length-on-a-shared-metre-scale",
  "PH062": "physics.jiaoke8-upper-range",
  "PH064": "physics.sk8u-repeat-length",
  "PH066": "physics.subtract-departure-from-arrival-in-a-matching-railway-segment",
  "PH069": "physics.compare-reported-rates-only-after-matching-the-counting-unit-and-time-unit",
  "PH070": "physics.sk8u-sign-speed",
  "PH071": "physics.jiaoke8-upper-uniform",
  "PH072": "physics.compare-motion-graph-steepness-only-on-the-same-distance-and-time-scales",
  "PH074": "physics.pool-distance-and-time-when-the-same-motion-trial-is-divided-into-segments",
  "PH078": "physics.pool-distance-and-time-when-the-same-motion-trial-is-divided-into-segments",
  "PH079": "physics.pool-distance-and-time-when-the-same-motion-trial-is-divided-into-segments",
  "PH080": "physics.pool-distance-and-time-when-the-same-motion-trial-is-divided-into-segments",
  "V179X": "chinese.five-four-one-lower-pond-traces",
  "V192": "science.same-size-picture-scale-clue"
}

def stage(grade):
    return min(4, (grade + 1) // 2) if grade < 10 else 5


def choices(row, cross):
    key = row['topic']
    limit = max(row['grade'], row['topic_grade'])
    # Other subjects' questions here check the sound source, uniform features, or
    # a position word, not timbre, waterproofing, or downhill flow respectively.
    if cross and row['id'] in ('PH010', 'V183', 'V187'):
        return
    for peer, edge in edges[key].items():
        t = topics.get(peer)
        if (not t or t['subject'] in ('数学', '英语') or t['grade'] > limit
                or (topics[key]['subject'] != t['subject']) != cross):
            continue
        for e in t['editions']:
            lo, hi = e.get('grade_range', (e.get('grade'),) * 2)
            if (not lo or hi > limit or not has_page(e) or not e.get('diagnostic_questions')
                    or e['name'].startswith(('义务教育', 'Knowhow', '普通高中'))
                    or not ('版' in e['name'] or e['name'].startswith('统编'))):
                continue
            try:
                printed, image = page_numbers(dict(e, location=re.sub(r'^(学生书|学生用书|教师用书|\d{4} 年审核通过 · )', '', e.get('location',''))))
            except ValueError:
                continue
            if not printed.isdigit():
                continue
            for sid, s in standards[peer]:
                stage_no = s.get('stage')
                match = re.search(r'第([一二三四])学段', s['section'])
                if not stage_no and match:
                    stage_no = '一二三四'.index(match[1]) + 1
                ref = s.get('reference') or urls.get(sid)
                if (not ref or (stage_no and (stage_no != stage(t['grade']) or stage_no > stage(limit)))
                        or ('senior' in sid) != (t['grade'] >= 10)):
                    continue
                pick = {}
                for qid in e['diagnostic_questions']:
                    q = bank.get(qid)
                    if (q and q['topic'] == peer and not q.get('preview')
                            and qid in s['questions'] and not q.get('audio')):
                        pick.setdefault(bool(q.get('transfer')), qid)
                if len(pick) < 2:
                    continue
                ids = [pick[False], pick[True]]
                rank = (peer != preferred.get(row['id'] + ('X' if cross else '')), sum(bool(bank[n].get('figure')) for n in ids), '教师用书' in e['name'], edge['unlocks'] != key, edge.get('strength') != 'required',
                        e['name'] != row.get('name', row.get('textbook_source', {}).get('name')),
                        abs(t['grade'] - hi), -t['grade'], '五四' in e['name'], len(e['diagnostic_questions']) != 2,
                        '学业要求' in s['section'], peer, e.get('chapter', ''), s['section'])
                yield rank, dict(topic=peer,title=t['title'],subject=t['subject'],topic_grade=t['grade'],
                    grade=lo,end_grade=hi,name=e['name'],volume=e['volume'],chapter=e.get('chapter'),
                    reference=e['reference'],location=e['location'],printed=int(printed),standard=sid,
                    section=s['section'],standard_reference=ref,questions=ids,link=edge,
                    figures=[n for n in ids if bank[n].get('figure')])


result = []
for r in rows:
    data = dict(id=r['id'],topic=r['topic'],questions=r['questions'],review_grade=max(r['grade'],r['topic_grade']))
    for k in ('same','cross'):
        ranked = sorted(choices(r,k=='cross'),key=lambda pair:pair[0])
        data[k] = ranked[0][1] if ranked else None
    result.append(data)


assert len(result) == 99 and len({d['id'] for d in result}) == 99
for d in result:
    for side in ('same','cross'):
        x = d[side]
        if x is None:
            continue
        assert max(x['grade'], x['end_grade'], x['topic_grade']) <= d['review_grade']
        assert {d['topic'], x['topic']} == {x['link']['prerequisite'], x['link']['unlocks']}
        assert (topics[d['topic']]['subject'] == x['subject']) == (side == 'same')
        assert all(bank[q]['topic'] == x['topic'] for q in x['questions'])
        assert [bool(bank[q].get('transfer')) for q in x['questions']] == [False,True]
        assert x['subject'] not in {'数学','英语'} and set(d['questions']).isdisjoint(x['questions'])
        assert x['printed'] > 0
        assert any(set(x['questions']).issubset(s['questions']) and s['section'] == x['section']
                   for source,s in standards[x['topic']] if source == x['standard'])
totals = [sum(d[k] is not None for d in result) for k in ('same','cross')]
pairs = {tuple(d[k]['questions']) for d in result for k in ('same','cross') if d[k]}
if totals != [95, 33] or len(pairs) != 100:
    raise ValueError(f'Unexpected R748 counts: {totals} / {len(pairs)} pairs')
expected = (json.dumps(result, ensure_ascii=False, indent=2) + '\n').encode()
if args.check:
    if args.output.read_bytes() != expected:
        raise SystemExit(f'Route mismatch in {args.output}')
else:
    args.output.write_bytes(expected)
print(f'{len(result)} groups, {totals[0]} same-subject, {totals[1]} cross-subject, {len(pairs)} distinct pairs')
