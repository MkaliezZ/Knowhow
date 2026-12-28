"""Resolve non-math, non-English review pairs against the registered page and clause."""
import csv
import io
import json
import runpy
from collections import defaultdict
from itertools import product
from pathlib import Path
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[2]
CONTENT = ROOT / 'content'
has_page = runpy.run_path(str(ROOT / 'tests/page_reference.py'))['has_page']
SUBJECTS = {
    '语文': ('chinese', 'zh-comp-2025'),
    '物理': ('physics', 'moe-physics-2025'),
    '地理': ('geography', 'moe-junior-geography-2025'),
    '生物': ('biology', 'moe-biology-2025'),
    '历史': ('history', 'moe-junior-history-2025'),
    '化学': ('chemistry', 'moe-chemistry-2025'),
    '道德与法治': ('civics', 'moe-civics-2025'),
}


def _defaults():
    archive = ROOT / 'handoff/R743/Knowhow-R743-handoff.zip'
    with ZipFile(archive) as z, z.open('teacher/全年级复习题号.csv') as f:
        rows = csv.reader(io.TextIOWrapper(f, encoding='utf-8-sig', newline=''))
        next(rows)
        return {r[29] for r in rows if r[27] in SUBJECTS}


def _read(path):
    return json.loads(path.read_bytes())


def _physics_before_r748(sections):
    # Recreate the clause memberships used to rank the original review pairs.
    # The live graph now has more shared pairs, including five earlier book choices.
    by_section = {r['section']: r for r in sections}
    for change in _read(ROOT / 'handoff/R748/physics/mappings.json'):
        row = by_section[change['section']]
        for q in change['add']:
            row['questions'].remove(q)
        if change['add_topic']:
            row['topics'].remove(change['topic'])
        for prior in change['remove']:
            by_section[prior['section']]['questions'].extend(prior['questions'])


def _resolve(topic, bank, ordinary, sections, index, by_topic, full_url):
    key, grade = topic['id'], topic['grade']
    stage = min(4, (grade + 1) // 2)
    choices = []
    for order, page in enumerate(topic.get('editions', [])):
        name = page['name']
        if not has_page(page) or page.get('band') == '高中' or '高中' in name:
            continue
        low, high = page.get('grade_range', (None, None))
        year = page.get('grade') or (low if low == high else None)
        if name.startswith('义务教育语文课程标准') and low <= grade <= high:
            kind = 2
        elif not (name.startswith(('统编语文', '统编历史')) or '版' in name):
            continue
        elif '版科学' in name or '版数学' in name:
            continue
        elif year is not None and year <= grade:
            kind = 0
        elif year is None and low and high <= grade and '五四' in name:
            kind = 1
        else:
            continue
        pool = [q for q in page.get('diagnostic_questions', []) if q in bank and bank[q][0] == key]
        for a, b in product(*([q for q in pool if bank[q][1] == transfer] for transfer in (False, True))):
            common = index[a] & index[b]
            candidates = [i for i in sorted(common) if sections[i].get('stage', stage) == stage]
            if kind == 2:
                candidates = [i for i in candidates if sections[i]['section'] == page['chapter']]
                if not candidates:
                    continue
            ix = min(candidates, default=None, key=lambda i: (
                sections[i]['section'] != page.get('chapter'), bool(sections[i].get('preparation_only'))))
            clause = sections[ix] if ix is not None else {}
            rank = (kind, not clause, year != grade, '五四' in name,
                    [a, b] != ordinary, bank[a][2] or bank[b][2], order)
            choices.append((rank, page, year, [a, b], clause))
    if not choices:
        raise ValueError(('缺少适龄同页题对', key))
    rank, page, year, ids, clause = min(choices, key=lambda x: x[0])
    if rank[0] == 2:
        use = ['按语文课标学段原页复习，尚缺适龄教材同页证据']
    elif rank[0] == 1:
        low, high = page['grade_range']
        use = [f'五四学制教材登记为{low}至{high}年级，未细分到单一年级']
    else:
        use = ['五四学制教材同页，按本校进度选用' if '五四' in page['name'] else '教材同页复习']
        if year < grade:
            use.append(f'回顾{year}年级内容')
    shared = bool(clause)
    if not shared:
        # A topic reference is not evidence for either question. Prefer the most
        # closely related clause, but never promote it to a shared registration.
        refs = [r for r in by_topic[key] if r.get('stage', stage) == stage]
        if not refs:
            raise ValueError(('缺少适龄知识点课标', key))
        clause = min(refs, key=lambda r: (
            -len(set(ids).intersection(r['questions'])),
            -len(set(ordinary).intersection(r['questions'])),
            bool(r.get('preparation_only'))))
        use.append('仅按知识点对照课标，两题未同条登记')
    if clause.get('preparation_only'):
        use.append('仅供备课与课堂观察')
    if not clause.get('reference'):
        use.append('按条目查课标全文')
    standard = clause.get('reference') or full_url
    if not standard:
        raise ValueError(('缺少课标出处', key, clause['section']))
    return dict(ids=ids, book=page['name'] + ' · ' + page['volume'], location=page['location'],
                source=page['reference'], section=clause['section'], standardUrl=standard,
                use='。'.join(use) + '。', year=year, shared=shared)


def load_peers(keys=None):
    """Map requested non-core topic IDs to a pair and its evidence. Defaults to R743 targets."""
    keys = _defaults() if keys is None else set(keys)
    topics, bank, urls = {}, {}, {}
    ordinary = defaultdict(dict)
    paths = [CONTENT / 'curriculum.json'] + [CONTENT / 'subjects' / (n + '.json') for n, _ in SUBJECTS.values()]
    for path in paths:
        data = _read(path)
        urls.update((key, item['url']) for key, item in data.get('sources', {}).items() if item.get('url'))
        for t in data['topics']:
            if t['id'] in keys:
                topics[t['id']] = t
        for q in data['questions']:
            key = q['topic']
            if key in keys and not q.get('preview'):
                transfer, special = bool(q.get('transfer')), bool(q.get('textbook_only'))
                bank[q['id']] = (key, transfer, special)
                if not special:
                    ordinary[key].setdefault(transfer, q['id'])
        del data
    result = {}
    for subject, (name, source) in SUBJECTS.items():
        sections = _read(CONTENT / 'standards' / (name + '.json'))[source]
        if source == 'moe-physics-2025':
            _physics_before_r748(sections)
        elif source == 'moe-junior-geography-2025':
            # R777 added four junior citations, including both questions on
            # X7-0366. Undo the additions before ranking the frozen pairs.
            by_section = {row['section']: row for row in sections}
            for change in _read(ROOT / 'handoff/R777/alignments.json'):
                if change['standard'] == source:
                    by_section[change['section']]['questions'].remove(change['id'])
            # R744 linked to the whole book and labelled it accordingly.
            # Page links for these geography peers arrived in R759.
            for row in sections:
                row.pop('reference', None)
        index, by_topic = defaultdict(set), defaultdict(list)
        for number, row in enumerate(sections):
            registered = set(row['topics'])
            for key in registered & keys:
                by_topic[key].append(row)
            for q in row['questions']:
                if q in bank and bank[q][0] in registered:
                    index[q].add(number)
        for key, t in topics.items():
            if t['subject'] == subject:
                pair = [ordinary[key].get(tf) for tf in (False, True)]
                result[key] = _resolve(t, bank, pair, sections, index, by_topic, urls.get(source, ''))
    if keys != result.keys():
        raise ValueError(('未知复习点或非七科目标', sorted(keys - result.keys())))
    return result
