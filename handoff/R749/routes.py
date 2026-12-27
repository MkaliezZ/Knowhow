"""Rebuild R749's reviewed one-hop pairs from local content or compare with --check."""
import argparse
from collections import defaultdict
import json
from pathlib import Path
import re
import sys

HERE = Path(__file__).resolve().parent
CONTENT = HERE.parents[1] / 'content'
sys.dont_write_bytecode = True
sys.path.insert(0, str(CONTENT.parent / 'tests'))
from page_reference import has_page, pack_stem, page_numbers
from r761_placements import before_r777


# Reviewed neighbours only. Select a specific page, shared clause and both question
# suffixes. Other valid editions of the same topic cannot silently replace a pick.
# V194 and V195 have no matching same-page pair with a shared clause. Their
# cross-links cover unrelated reading tasks or lessons above the review grade.
# V180's literacy questions ask about 丁, not the root of a plant.
PICKS = {
    ('V052', 'same'): ('geography.image-interpretation-tone-shape-texture-and-spatial-context', 38,
        '高中选修8 · 地理信息技术应用 · 8.8', 'q1', 'q3'),
    ('V052', 'cross'): ('biology.cell-photosynthetic-pigment-absorption-and-action-spectra', 99,
        '必修1 分子与细胞 · 内容要求2.2.3（第 14 页）', 'q1', 'q3'),
    ('V054', 'same'): ('geography.geospatial-information-chain-data-position-analysis-and-validation', 84,
        '高中选修8 · 地理信息技术应用 · 8.1', 'q1', 'q3'),
    ('V054', 'cross'): ('physics.infer-electromagnetic-wave-transfer-from-emitter-receiver-controls-without-a-material-link', 120,
        '必修3 · 3.3.4 电磁波的实验证据及电磁场（印刷第19页）', 'q1', 'q3'),
    ('V064', 'same'): ('politics.check-development-outcomes-in-comparable-units', 32,
        '必修2 经济与社会 · 内容要求 2.1', 'course-b2-2-1-basic', 'course-b2-2-1-transfer'),
    ('V069', 'same'): ('politics.read-policy-leadership-and-legal-authority', 31,
        '必修3 政治与法治 · 内容要求 1.3', 'course-b3-1-3-basic', 'course-b3-1-3-transfer'),
    ('V069', 'cross'): ('civics.constitution-level-and-specific-laws', 15,
        '第三学段（5–6年级） · 课程内容 · 法治教育 · 学段顺序13（印刷第29页）', 'q1', 'q2'),
    ('V084', 'same'): ('politics.judge-reasoning-hears-contested-evidence', 99,
        '选修2 法官与律师 · 内容要求 1.3', 'course-o2-1-3-basic', 'course-o2-1-3-transfer'),
    ('V084', 'cross'): ('civics.check-opportunity-and-procedure-for-fairness', 68,
        '第四学段（7–9年级） · 课程总目标（3）规则、宪法和权利义务（印刷第9页）', 'jr8a-8-basic', 'jr8a-8-transfer'),
    ('V085', 'same'): ('politics.identify-judicial-recusal-and-improper-contact', 89,
        '选修2 法官与律师 · 内容要求 1.2', 'course-o2-1-2-basic', 'course-o2-1-2-transfer'),
    ('V085', 'cross'): ('civics.answer-the-reason-in-a-public-issue-debate', 117,
        '第四学段（7–9年级） · 学段目标 · 健全人格 · 学段顺序20（印刷第15页）', 'eight-lower-117-action-basic', 'eight-lower-117-action-transfer'),
    ('V180', 'same'): ('science.soil-as-home-with-observed-use', 12,
        '第一学段 · 印刷第79页 · 地球系统：结合作物扎根和小动物洞穴活动的记录', 'z-2025-01', 'z-2025-02'),
    ('V189', 'same'): ('science.rock-formation-process-evidence', 21,
        '第三学段 · 印刷第79页 · 地球系统：用颗粒、可见层次和刻划证据比较岩石或矿物样品', 'q1', 'q2'),
    ('V189', 'cross'): ('chinese.read-relative-route-order-in-an-invention-text-without-adding-missing-dates', 48,
        '第二学段 · 表达与交流第4项', 'pep54-3l-r288-p48-basic', 'pep54-3l-r288-p48-transfer'),
    ('V191', 'same'): ('science.reflect-light-route-mirrors', 78,
        '第三学段 · 印刷第36页 · 物质的运动与相互作用：预测镜面改变朝向后光斑去向', 'q1', 'q2'),
    ('V199', 'same'): ('science.digestion-path-sequence-model', 66,
        '第三学段 · 印刷第57页 · 生物体的稳态与调节：沿消化道追踪食物', 'q1', 'q2'),
}


def read(path):
    return json.loads(path.read_bytes())


def load_bank(rows):
    """Read only the relevant subject packs, one at a time."""
    peers = {v[0] for v in PICKS.values()}
    needed = peers | {r['topic'] for r in rows}
    packs = sorted({pack_stem(key) for key in needed})
    if {'math', 'english'} & set(packs):
        raise ValueError('Mathematics and English are outside R749 review routes')
    topics, questions, links, urls = {}, {}, {}, {}
    standards = defaultdict(list)
    for path in [CONTENT/'curriculum.json', *(CONTENT/'subjects'/f'{p}.json' for p in packs)]:
        pack = read(path)
        topics.update((t['id'], t) for t in pack.get('topics', []) if t['id'] in needed)
        questions.update((q['id'], q) for q in pack.get('questions', []) if q['topic'] in peers)
        urls.update((key, s['url']) for key, s in pack.get('sources', {}).items() if s.get('url'))
        for edge in pack.get('links', []):
            a, b = edge['prerequisite'], edge['unlocks']
            if a != b and a in needed and b in needed and edge['reason'].strip():
                links[a, b] = edge
        del pack
    # R749–R757 stored the old scan captions. Restore only those geography
    # entries in this private review bank, before R750 pins a specific edition.
    for peer in peers:
        if peer.startswith('geography.'):
            topic = topics[peer]
            for i, book in enumerate(before_r777(topic)):
                if book['reference'].startswith('https://www.dljs.net/uploads/allimg/rjxx'):
                    topic['editions'][i] = book
    for p in packs:
        for sid, clauses in read(CONTENT/'standards'/f'{p}.json').items():
            if sid.endswith('-2025'):
                for clause in clauses:
                    if clause.get('questions') and not clause.get('preparation_only'):
                        for peer in peers.intersection(clause.get('topics', [])):
                            standards[peer].append((sid, clause))
    return topics, questions, links, standards, urls


def select(group, side, topics, questions, links, standards, urls):
    pick = PICKS.get((group['id'], side))
    if pick is None:
        return None
    peer, page, section, basic, transfer = pick
    key, topic = group['topic'], topics[peer]
    ids = [f'{peer}.{basic}', f'{peer}.{transfer}']
    limit = max(group['grade'], group['topic_grade'])
    # Preserve the direction of the existing graph even for forward extensions.
    edge = links.get((peer, key)) or links.get((key, peer))
    if not edge or (topics[key]['subject'] == topic['subject']) != (side == 'same'):
        raise ValueError(f'{key} / {peer}: missing or misclassified direct edge')
    grade = topic['grade']
    if grade > limit or topic['subject'] in ('数学', '英语'):
        raise ValueError(f'{peer}: invalid subject or topic grade')
    for n, qid in enumerate(ids):
        q = questions[qid]
        if (q['topic'] != peer or q.get('preview') or q.get('audio')
                or bool(q.get('transfer')) != bool(n) or qid in group['questions']):
            raise ValueError(f'Invalid review question {qid}')
    books = []
    for e in topic['editions']:
        lo, hi = e.get('grade_range', (e.get('grade'),) * 2)
        guide = e['name'] == '义务教育信息科技教学指南（国家平台）'
        if (not lo or not lo <= hi <= limit or not set(ids) <= set(e.get('diagnostic_questions', []))
                or not has_page(e) or (not guide and '版' not in e['name'] and not e['name'].startswith('统编'))):
            continue
        loc = re.sub(r'^(学生书|学生用书|教师用书|教学指南|\d{4} 年审核通过 · )', '', e['location'])
        if page_numbers(dict(e, location=loc))[0] == str(page):
            books.append((e, lo, hi))
    # A shorter lesson filter can register the same pair on the same page.
    if len({(b['name'], b['volume'], b['reference'], a, z) for b, a, z in books}) != 1:
        raise ValueError(f'{peer}: missing or ambiguous printed page {page}')
    book, lo, hi = max(books, key=lambda x: len(x[0]['chapter']))
    (sid, clause), = [(s, c) for s, c in standards[peer]
                      if c['section'] == section and set(ids) <= set(c['questions'])]
    stage = clause.get('stage')
    if not stage and (match := re.search(r'第([一二三四])学段', section)):
        stage = '一二三四'.index(match[1]) + 1
    ref = clause.get('reference') or urls.get(sid)
    # R749–R757 share this exporter. Keep their whole-book links for
    # clauses that only acquired a page link in R759.
    if (sid == 'moe-junior-geography-2025'
            or sid == 'moe-senior-geography-2025' and not section.startswith(
                ('高中选修2 ·', '高中选修3 ·', '高中选修8 ·'))
            or sid == 'moe-senior-information-technology-2025'
            and section.startswith('选择性必修模块 1 数据与数据结构 ·')):
        ref = urls.get(sid)
    if (not ref or ('senior' in sid) != (grade >= 10)
            or stage and stage != (min(4, (grade + 1) // 2) if grade < 10 else 5)):
        raise ValueError(f'{peer}: standard URL or stage mismatch')
    return dict(topic=peer, title=topic['title'], subject=topic['subject'], topic_grade=grade,
                grade=lo, end_grade=hi, name=book['name'], volume=book['volume'], chapter=book['chapter'],
                reference=book['reference'], location=book['location'], printed=page, standard=sid,
                section=section, standard_reference=ref, questions=ids, link=edge,
                figures=[qid for qid in ids if questions[qid].get('figure')])


def build(rows, *, unpaired=('V194', 'V195')):
    expected = {group for group, _ in PICKS} | set(unpaired)
    if len(rows) != len(expected) or {r['id'] for r in rows} != expected:
        raise ValueError('Unexpected R749 groups')
    bank = load_bank(rows)
    result = []
    for row in rows:
        topic = bank[0][row['topic']]
        if (row['topic_grade'], row['subject']) != (topic['grade'], topic['subject']):
            raise ValueError(f"Incorrect main grade or subject in {row['id']}")
        result.append(dict(id=row['id'], topic=row['topic'], questions=row['questions'],
                           review_grade=max(row['grade'], row['topic_grade']),
                           same=select(row, 'same', *bank), cross=select(row, 'cross', *bank)))
    main_ids = {qid for row in rows for qid in row['questions']}
    review_ids = {qid for row in result for side in ('same', 'cross') if row[side]
                  for qid in row[side]['questions']}
    if len(review_ids) != 2 * len(PICKS) or not review_ids.isdisjoint(main_ids):
        raise ValueError('Repeated or missing R749 review questions')
    return result


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('--output', type=Path, default=HERE/'routes.json')
    cli.add_argument('--check', action='store_true', help='compare without writing')
    args = cli.parse_args()
    rows = read(HERE/'pages.json') + read(HERE/'alternates.json')
    result = build(rows)
    data = (json.dumps(result, ensure_ascii=False, indent=2) + '\n').encode()
    if args.check:
        if args.output.read_bytes() != data:
            raise SystemExit(f'Route mismatch in {args.output}')
    else:
        args.output.write_bytes(data)
    same, cross = (sum(bool(r[k]) for r in result) for k in ('same', 'cross'))
    print(f'{len(result)} groups, {same} same-subject, {cross} cross-subject')


if __name__ == '__main__':
    main()
