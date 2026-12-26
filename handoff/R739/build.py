"""Build the R739 workbook from catalog registrations, keeping other editions separate."""
from collections import Counter, defaultdict
from hashlib import sha256
from pathlib import Path
import json
import runpy

HERE = Path(__file__).resolve().parent
LIB = runpy.run_path(str(HERE.parent / 'R730/build.py'))
CONTENT = LIB['CONTENT']
read, table, valid = (LIB[k] for k in ('read', 'table', 'valid'))
from page_reference import has_page

PACK = HERE / 'Knowhow-R739-handoff.zip'
BASE = '83d401d0731b4622288e83c4b3303f86023cb411'
WEB, OTHER = '本章已有题', '同知识点另选题'


# The original non-verbal listening clips are already distributed in content/audio.
LISTENING = {
    'arts-g67-motif-01.wav': ('42b65acac094d3d2e6f61c19f6430332b7878d3048f5c3c9fc6651cc75054b5a',
                              '无歌词，原创听辨材料。比较前后两句的开头与结尾。'),
    'arts-g67-motif-02.wav': ('3d7b48b3ad9d7cb9fba055df24b62c31dedda281b1d737daeae0897e742baf6d',
                              '无歌词，原创听辨材料。辨别乐句走向。'),
}
ILLUSTRATIONS = {
    'science.plant-root-anchorage.dx-roots-branch-soil': ('roots', '植物与地面剖面示意图'),
    'science.water-downhill-route.dx-wheel-and-channel': ('wheel', '水车、接水槽与储水盒示意图'),
}


def source(name):
    return read(HERE / (name + '.json'))


def catalog(wanted):
    topics, books, bank = {}, {}, {}
    ordinary, neighbors = defaultdict(dict), defaultdict(dict)
    for path in [CONTENT/'curriculum.json', *sorted((CONTENT/'subjects').glob('*.json'))]:
        data = read(path)
        for t in data['topics']:
            k = t['id']
            topics[k] = (t['subject'], t['grade'], t['title'])
            if k in wanted:
                books[k] = t['editions']
        for q in data['questions']:
            if not q.get('preview'):
                bank[q['id']] = q
                if not q.get('textbook_only'):
                    ordinary[q['topic']].setdefault(bool(q.get('transfer')), q['id'])
        for e in data['links']:
            a, b = e['prerequisite'], e['unlocks']
            if a in wanted or b in wanted:
                neighbors[a][b] = neighbors[b][a] = e['reason']
    return topics, books, bank, ordinary, neighbors


def standards(bank):
    direct, sections = defaultdict(set), defaultdict(dict)
    for path in sorted((CONTENT/'standards').glob('*.json')):
        data = read(path)
        if not isinstance(data, dict):
            continue
        for key, entries in data.items():
            if not isinstance(entries, list):
                continue
            for r in entries:
                if not isinstance(r, dict) or 'topics' not in r or 'section' not in r:
                    continue
                topics = set(r['topics'])
                for q in r.get('questions', []):
                    if q in bank and (k := bank[q]['topic']) in topics:
                        direct[q].add(r['section'])
                        sections[k][key, r['section']] = r
    return direct, sections


def verify_pair(key, pair, bank):
    valid(len(pair) == 2 and all(bank[q]['topic'] == key and
          bool(bank[q].get('transfer')) == bool(i) and not bank[q].get('preview')
          for i, q in enumerate(pair)), (key, pair))
    return pair


def review_target(key, same, limit, topics, ordinary, neighbors, new):
    peers = [p for p in neighbors[key] if (topics[p][0] == topics[key][0]) == same
             and 1 <= topics[p][1] <= limit and len(ordinary[p]) == 2 and neighbors[key][p].strip()]
    valid(peers, (key, same, limit))
    return min(peers, key=lambda p: (frozenset((key, p)) not in new, -topics[p][1], p))


def lesson(k, editions, grade, candidates, guidance, preferred, ordinary, bank, sections):
    # One registered chapter takes precedence over questions from a different book.
    web = [e for e in editions if e.get('diagnostic_questions')]
    valid(not any(has_page(e) for e in web), ('Recheck scope', k))
    choices = [e['diagnostic_questions'] for e in web]
    if web:
        pair = next((p for p in [preferred, guidance.get('pair')] if p in choices), choices[0])
        original = next(e for e in web if e['diagnostic_questions'] == pair)
    else:
        original = editions[0]
        pair = preferred or guidance.get('pair') or [ordinary[k][False], ordinary[k][True]]
    verify_pair(k, pair, bank)
    anchor = next((e for e in candidates if e.get('diagnostic_questions') == pair), None)
    evidence = original.get('chapter', '本章') if web else (
        f"另据{anchor['name']}《{anchor['volume']}》{anchor.get('chapter', '')}" if anchor else
        f'采用知识点主年级（{grade} 年级）的独立题组')
    info = guidance.get('note', '')
    entries = []
    for (standard, name), entry in sections[k].items():
        ids = [qid for qid in entry['questions'] if bank.get(qid, {}).get('topic') == k]
        modes = {bool(bank[qid].get('transfer')): qid for qid in ids}
        if len(modes) == 2:
            entries.append((not set(pair).issubset(ids), standard, name, entry.get('outcome', '')))
    valid(entries, ('Missing paired standard', k))
    indirect, source_id, section, outcome = min(entries)
    if indirect:
        section = '同知识点对照，所选两题未共同登记 · ' + section
        evidence += '另见“课标对照题”，这两道题在下列条目中共同登记。'
    return dict(pair=pair, note=WEB if web else OTHER, section=section, outcome=outcome,
                source=source_id, location=original.get('location', ''), reference=original.get('reference', ''),
                evidence=evidence+'。'+info, indirect=indirect,
                selected_source=(original if web else anchor or {}).get('reference', ''))


def build():
    volumes = source('volumes')
    wanted = {k for v in volumes for k in v['missing_practice_topic_ids']}
    valid(len(volumes) == 135 and len(wanted) == 220, 'Volume snapshot')
    topics, books, bank, ordinary, neighbors = catalog(wanted)
    direct, sections = standards(bank)
    new = {frozenset((e['prerequisite'], e['unlocks'])) for e in source('links')}
    guidance, review, aligned = source('guidance'), source('review'), source('aligned')
    preferred = {r['topic']: r['questions'] for name in ('arts', 'politics') for r in source(name)}
    preferred.update({r['topic']: r['pair'] for r in source('pairs')})
    preferred.update({r['topic']: r['ids'] for r in source('science') if r['topic'] not in guidance})
    corrections = {(r['topic'], r['edition'], r['volume']): r for r in source('corrections')}
    geo = {(r['topic'], r['edition'], r['volume']): r for r in source('geography')}
    files, public, teacher, used = {}, [], [], set()
    original, questions, solutions, sheets, keys, media = LIB['question_pack'](
        files, {}, bank, topics, direct, transcripts=LISTENING)
    register = [['组号', '学科', '主年级', '教材起始年级', '教材结束年级', '版本', '册次', '知识点', '编号',
                 '选题状态', '分册定位与勘误', '登记来源', '本课选题', '选题资料', '基础题', '迁移题', '课标来源',
                 '课标条目', '课标目标', '同条款基础题号', '同条款迁移题号', '年级提示']]
    routes = [['组号', '复习类型', '学科', '主年级', '知识点', '编号', '关联理由', '基础题', '迁移题']]
    for v in volumes:
        edition, volume = v['edition'], v['volume']
        for k in v['missing_practice_topic_ids']:
            code = f'V{len(public)+1:03d}'
            subject, grade, title = topics[k]
            valid(subject == v['subject'], code)
            registered = [e for e in books[k] if (e['name'], e['volume']) == (edition, volume)]
            years = [e.get('grade_range', [e.get('grade', grade)]*2) for e in registered]
            year, end = min(a for a, _ in years), max(b for _, b in years)
            valid(set(range(year, end+1)) == {y for a, b in years for y in range(a, b+1)}, code)
            geo_row = geo.get((k, edition, volume), {})
            item = lesson(k, registered, grade, books[k], guidance.get(k, {}),
                          geo_row.get('pair', preferred.get(k)), ordinary, bank, sections)
            if fix := corrections.get((k, edition, volume)):
                valid(item['reference'] in (fix['original'], fix['reference']) and item['note'] == OTHER, code)
                item.update(reference=fix['reference'], location=fix['location'])
            if geo_row:
                item['evidence'] += '地理网页核验方式为' + geo_row['status'] + '。'
            caution = ''
            if grade > end:
                caution = '由教师带领拓展，不作为本册年级达标要求。'
            elif grade > year:
                caution = f'本题建议从 {grade} 年级开始使用。'
            elif grade < year:
                caution = '可作为前序知识复习。'
            lesson_ids = item.pop('pair')
            pair = list(map(original, lesson_ids))
            extra = []
            alternative = lesson_ids
            if item.pop('indirect'):
                alternative = verify_pair(k, aligned[k], bank)
                name = item['section'].split(' · ', 1)[1]
                valid(set(alternative) <= set(sections[k][item['source'], name]['questions']), (code, name))
                extra = list(map(original, alternative))
                if k == 'science.floating-object-shape':
                    caution = '课标对照题选自三年级，二年级请由教师带领拓展。'
            register.append([code, subject, grade, year, end, edition, volume, title, k, item['note'],
                             item['location'], item['reference'], item['evidence'], item.pop('selected_source'),
                             *pair, item['source'], item['section'], item['outcome'], *alternative, caution])
            paths, links = [], []
            for same, label in ((True, '同科'), (False, '跨科')):
                peer = review_target(k, same, min(grade, year), topics, ordinary, neighbors, new)
                used.add(frozenset((k, peer)))
                reason = neighbors[k][peer]
                ids = review.get(peer) or [ordinary[peer][False], ordinary[peer][True]]
                short = list(map(original, verify_pair(peer, ids, bank)))
                name, level, target = topics[peer]
                routes.append([code, label, name, level, target, peer, reason, *short])
                paths.append(dict(first=reason, key=peer))
                links.append(dict(subject=name, grade=level, title=target, pair=short))
            row = dict(id=code, subject=subject, grade=grade, year=year, end=end, edition=edition,
                       volume=volume, title=title, note=item['note'], caution=caution, pair=pair, links=links, aligned=extra)
            public.append(row)
            teacher.append(dict(row, topic=k, paths=paths, **item))
    valid(len(public) == 243 and len(new) == 70 and new <= used, 'Incomplete workbook')
    for sheet in sheets[1:]:
        short, qid = sheet[:2]
        if qid in ILLUSTRATIONS:
            stem, caption = ILLUSTRATIONS[qid]
            path = 'figures/' + stem + '.svg'
            files['student/'+path] = (HERE/path).read_bytes()
            questions[short].update(figure=path, caption=caption)
            sheet[13:15] = [caption, path]
    valid(all('student/figures/'+stem+'.svg' in files for stem, _ in ILLUSTRATIONS.values()), 'Diagrams')
    template = (HERE/'workbook.html.in').read_text()
    files['index.html'] = LIB['render'](template, dict(rows=teacher, questions=questions, solutions=solutions))
    files['student/练习.html'] = LIB['render'](template, dict(rows=public, questions=questions))
    files['student/题目.csv'] = table(sheets)
    files['teacher/分册查证.csv'] = table(register)
    files['teacher/关联练习.csv'] = table(routes)
    files['teacher/答案.csv'] = table(keys)
    if len(media) > 1:
        files['teacher/听力.csv'] = table(media)
    for name in ('arts', 'politics', 'science', 'pairs', 'geography', 'registrations', 'extensions', 'corrections'):
        files['teacher/'+name+'.json'] = (HERE/(name+'.json')).read_bytes()
    files['使用说明.txt'] = (HERE/'使用说明.txt').read_bytes()
    LIB['archive'](files, PACK)
    stats = dict(baseline=BASE, volumes=len(volumes), topics=len(wanted), placements=len(public),
                 subjects=Counter(r['subject'] for r in public), selection=Counter(r['note'] for r in public),
                 registered_pairs=sum(not r['aligned'] for r in teacher),
                 alternate_pairs=sum(bool(r['aligned']) for r in teacher),
                 earlier=sum(r['grade'] < r['year'] for r in teacher), later=sum(r['grade'] > r['end'] for r in teacher),
                 review_routes=len(routes)-1, questions=len(questions), figures=sum(bool(q['figure']) for q in questions.values()),
                 audio=len(media)-1, sha256=sha256(PACK.read_bytes()).hexdigest())
    out = json.dumps(stats, indent=2, ensure_ascii=False)
    (HERE/'state.json').write_text(out+'\n')
    print(out)


if __name__ == '__main__':
    build()
