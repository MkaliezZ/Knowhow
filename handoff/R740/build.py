"""Build the print-page workbook and the grade-level math and English export together."""
from collections import Counter
from hashlib import sha256
from pathlib import Path
from zipfile import ZipFile
import csv
import io
import json
import runpy

HERE = Path(__file__).resolve().parent
PRIOR = runpy.run_path(str(HERE.parent/'R739/build.py'))
RECENT = runpy.run_path(str(HERE.parent/'R738/build.py'))
LIB, REVIEW = RECENT['LIB'], RECENT['REVIEW']
read, table, valid = (LIB[key] for key in ('read', 'table', 'valid'))
from grade_nine_routes import CORE

BASE = '5a493e622fcb6bddb2891537921ae5392701e0a3'
PACK = HERE/'Knowhow-R740-handoff.zip'
GRADES = HERE/'Knowhow-R740-grades-1-9.zip'


def previous_reviews():
    """Keep the two review lessons chosen for the original volume, including their exact pairs."""
    archive = PRIOR['PACK']
    valid(sha256(archive.read_bytes()).hexdigest() == read(archive.parent/'state.json')['sha256'], archive)
    with ZipFile(archive) as z:
        data = LIB['payload'](z, 'index.html')
    choices = {}
    for row in data['rows']:
        token = row['topic'], row['edition'], row['volume']
        valid(token not in choices, token)
        choices[token] = [(p['key'], [data['solutions'][q]['bankId'] for q in link['pair']])
                          for p, link in zip(row['paths'], row['links'], strict=True)]
    return choices, data


def volume_selections(previous, bank, clauses):
    """Pair each unresolved placement with a standard without assuming a printed source."""
    choices = read(HERE/'selection.json')
    rows = [['组号', '学科', '教材起始年级', '教材结束年级', '主年级', '版本', '册次', '知识点编号', '知识点',
             'R739选题方式', '原基础题', '原迁移题', '课标来源', '课标条目', '课标目标', '选练基础题',
             '选练迁移题', '选练说明', '年级提示', '待核原因', '资料定位']]
    for item in read(HERE/'remaining.json'):
        code, key = item['id'], item['topic']
        old = previous['rows'][int(code[1:])-1]
        valid(old['id'] == code and all(old[k] == item[k] for k in ('topic', 'subject', 'edition', 'volume')), code)
        refs = previous['solutions']
        original = [refs[q]['bankId'] for q in old['pair']]
        source, section = old['source'], old['section']
        pair, reason = original, '原选两题已共同登记。'
        if old['aligned']:
            section = section.removeprefix('同知识点对照，所选两题未共同登记 · ')
            pair = [refs[q]['bankId'] for q in old['aligned']]
            reason = '原选两题未共同登记，另列同一知识点的课标题。'
        if selected := choices.pop(code, None):
            pair, reason = selected['pair'], selected['reason']
            source, section = selected['source'], selected['section']
        PRIOR['verify_pair'](key, pair, bank)
        entry = clauses[key][source, section]
        valid(set(pair) <= set(entry['questions']) and key in entry['topics'], code)
        rows.append([code, old['subject'], old['year'], old['end'], old['grade'], old['edition'], old['volume'],
                     key, old['title'], old['note'], *original, source, section, entry['outcome'], *pair,
                     reason, old['caution'], item['reason'], item['reference']])
    valid(not choices and len(rows) == 228, '分册课标选练')
    return table(rows)


def workbook():
    data = LIB['collect']()
    topics, _, bank, ordinary, neighbors = data
    rows = REVIEW['index'](GRADES, data, LIB['prior']['common_sections'](bank), LIB['curriculum_entries']())
    grade_rows = {row['key']: row for row in rows}
    direct, clauses = PRIOR['standards'](bank)
    previous, earlier = previous_reviews()
    preferred = read(HERE/'review.json')
    activities = read(HERE/'activities.json')
    files, public, cards, main = {}, [], [], set()
    original, questions, solutions, sheets, keys, media = LIB['question_pack'](
        files, {}, bank, topics, direct, transcripts=PRIOR['LISTENING'])
    catalog = [['组号', '学科', '教材起始年级', '教材结束年级', '主年级', '版本', '册次', '章节', '印刷页',
                '教材定位', '教材原页', '知识点编号', '知识点', '课标来源', '课标条目', '目标',
                '教学依据', '课堂提示', '基础题', '迁移题']]
    routes = [['组号', '复习类型', '学科', '主年级', '知识点', '编号', '关联理由', '基础题', '迁移题']]
    additions, pages = read(HERE/'topics.json'), read(HERE/'pages.json')
    for record in additions + pages:
        code = f'P{len(public)+1:03d}'
        if 'edition' in record:
            key, book = record['topic'], record['edition']
            old = record['previous_edition']
            peers = previous[key, old['name'], old['volume']]
            evidence = record['book_evidence'] + record.get('standard_status', '')
            activity = record['classroom_observation'] + record['grade_note']
            printed = record['printed']
        else:
            key = record['topic']['id']
            book, = record['topic']['editions']
            entry = grade_rows[key]
            entry['code'] = code
            valid(entry['ids'] == book['diagnostic_questions'] and entry['section'] == record['section']
                  and entry['source'] == book['reference'] and len(entry['route']) == 1, key)
            peers = []
            for edge in record['links']:
                peer = edge['prerequisite']
                if topics[peer][0] in CORE:
                    pair = preferred.get(peer) or [ordinary[peer][False], ordinary[peer][True]]
                    peers.append((peer, pair))
            valid([p for p, _ in peers] == [entry['same']['key'], entry['route'][0]['key']], key)
            printed = record['originals'][0]['printed']
            evidence, activity = record['evidence'], activities.pop(key)
        subject, year, title = topics[key]
        grade, end = book.get('grade_range') or [book['grade']]*2
        pair = PRIOR['verify_pair'](key, book['diagnostic_questions'], bank)
        main.update(pair)
        section, source = record['section'], record['standard']
        clause = clauses[key][source, section]
        valid(set(pair) <= set(clause['questions']) and clause['outcome'] == record['outcome'], code)
        row = dict(id=code, title=title, subject=subject, grade=grade, end=end, edition=book['name'],
                   volume=book['volume'], chapter=book['chapter'], printed=str(printed),
                   pair=list(map(original, pair)), links=[])
        paths = []
        for (peer, ids), label in zip(peers, ['同科', '跨科'], strict=True):
            name, level, target = topics[peer]
            valid(1 <= level <= min(year, grade) and (name == subject) == (label == '同科'), (key, peer))
            reason = neighbors[key][peer]
            short = list(map(original, PRIOR['verify_pair'](peer, ids, bank)))
            routes.append([code, label, name, level, target, peer, reason, *short])
            paths.append(dict(first=reason, key=peer))
            row['links'].append(dict(subject=name, grade=level, title=target, pair=short))
        public.append(row)
        cards.append(dict(row, topic=key, paths=paths, location=book['location'], reference=book['reference'],
                          evidence=evidence, activity=activity, source=source, section=section, outcome=clause['outcome']))
        catalog.append([code, subject, grade, end, year, book['name'], book['volume'], book['chapter'], printed,
                        book['location'], book['reference'], key, title, source, section, clause['outcome'],
                        evidence, activity, *row['pair']])
    valid(not activities and len(cards) == 26 and len(main) == 52, '练习组')
    template = (HERE/'workbook.html.in').read_text('utf-8')
    files['index.html'] = LIB['render'](template, dict(rows=cards, questions=questions, solutions=solutions))
    files['student/练习.html'] = LIB['render'](template, dict(rows=public, questions=questions))
    for name, grid in [('student/题目', sheets), ('teacher/答案解析', keys), ('teacher/录音', media),
                       ('teacher/教材与课标', catalog), ('teacher/关联练习', routes)]:
        files[name+'.csv'] = table(grid)
    for name in ('topics.json', 'pages.json', 'remaining.json'):
        files['teacher/'+name] = (HERE/name).read_bytes()
    files['teacher/分册课标选练.csv'] = volume_selections(earlier, bank, clauses)
    files['使用说明.txt'] = (HERE/'使用说明.txt').read_bytes()
    summary, detail = REVIEW['tables'](rows)
    files['teacher/全年级复习.html'] = LIB['render']((HERE/'review.html.in').read_text('utf-8'), dict(rows=rows))
    files['teacher/全年级复习题号.csv'] = table([['选练组号', *detail[0]], *(
        [row.get('code', ''), *line] for row, line in zip(rows, detail[1:], strict=True))])
    files['teacher/分年级核对.csv'] = table(summary).replace(b'\r\n', b'\n')
    (HERE/'grades.csv').write_bytes(files['teacher/分年级核对.csv'])
    LIB['archive'](files, PACK)
    return dict(groups=len(cards), main=len(main), review=len(questions)-len(main), questions=len(questions),
                paths=len(routes)-1, sections=len({(r['source'], r['section']) for r in cards}),
                images=sum(k.endswith('.svg') for k in files), recordings=sum(k.endswith('.wav') for k in files),
                direct_routes=sum(r[-2] for r in summary[1:]), via_routes=sum(r[-1] for r in summary[1:]),
                by_subject=Counter(row['subject'] for row in cards))


def build():
    temp = GRADES.with_suffix('.tmp')
    temp.unlink(missing_ok=True)
    LIB['build_grades'](temp, BASE, include_pages=True)
    temp.replace(GRADES)
    counts = workbook()
    with ZipFile(GRADES) as z:
        groups = list(csv.reader(io.StringIO(z.read('summary.csv').decode('utf-8-sig'))))[1:]
        def answer_ids(filename):
            return [r[0] for name in z.namelist() if name.endswith('/teacher/' + filename)
                    for r in LIB['rows'](z, name)]
        main = answer_ids('答案.csv')
        supplementary = answer_ids('分册补充答案.csv')
        total = len(set(main) | set(supplementary))
        valid(len(main) == sum(int(r[3]) for r in groups) and total == len(main) + len(supplementary),
              '主表与补充题号重复或缺失')
    state = dict(revision='R740', baseline=BASE, sha256=sha256(PACK.read_bytes()).hexdigest(),
                 grades_sha256=sha256(GRADES.read_bytes()).hexdigest(), **counts,
                 grade_topics=sum(int(r[2]) for r in groups), grade_questions=len(main),
                 grade_supplementary=len(supplementary), grade_total=total)
    (HERE / 'state.json').write_text(json.dumps(state, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
    print(state)


if __name__ == '__main__':
    build()
