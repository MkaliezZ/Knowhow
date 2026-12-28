"""Export Grade 1–9 review pairs, listening exercises and separately labelled alternative editions."""
from collections import Counter
from hashlib import file_digest
import argparse
import csv
import io
import json
from pathlib import Path
import runpy
from urllib.parse import quote
from zipfile import ZipFile


HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
BASE = 'b602b898660e121a6785e5098ff6b8033709ca99'
GRADES = HERE / 'Knowhow-R744-grades-1-9.zip'
PACK = HERE / 'Knowhow-R744-handoff.zip'
PREVIOUS = runpy.run_path(str(HERE.parent / 'R743/build.py'))
LIB, REVIEW = PREVIOUS['LIB'], PREVIOUS['REVIEW']
read, valid, table = (LIB[k] for k in ('read', 'valid', 'table'))
AUDIO = runpy.run_path(str(HERE / 'audio.py'))


def published_text(bank, links, *, worksheet=False):
    """Restore the historical wording only when rebuilding the R744 release."""
    erratum = json.loads((HERE / 'errata.json').read_bytes())
    question = bank[erratum['question']]
    old, current = erratum['published'], erratum['corrected']
    for field in ('prompt','feedback'):
        valid(question[field] == current[field], (erratum['question'],field))
        question[field] = old[field]
    a, b = erratum['from'], erratum['to']
    if worksheet:
        key = frozenset((a,b))
        valid(links[key] == current['reason'], key)
        links[key] = old['reason']
    else:
        valid(links[a][b] == links[b][a] == current['reason'], (a,b))
        links[a][b] = links[b][a] = old['reason']


def restore_worksheet(bank, links):
    published_text(bank, links, worksheet=True)


def grade_archive(path, commit=BASE):
    tmp = path.with_suffix('.tmp')
    tmp.unlink(missing_ok=True)
    LIB['build_grades'](tmp, commit, include_pages=True, prepare_archive=restore_worksheet)
    tmp.replace(path)


def grade_records(z):
    for year in range(1, 10):
        for subject in ('数学', '英语'):
            folder = f'grade-{year}/{subject}'
            for row in REVIEW['read_rows'](z, folder, '年级与学段'):
                yield row['知识点编号'], row


def catalogue(data, direct, sections, grades):
    """Every math/English review uses the target's own book pair, even for mixed-stage lessons."""
    topics, _, bank, ordinary, links = data
    rows = REVIEW['index'](grades, data, direct, sections)
    with ZipFile(grades) as z:
        guide = dict(grade_records(z))
        observations = {s['知识点编号']: s for year in (1, 2)
                        for s in REVIEW['read_rows'](z, f'grade-{year}/英语', '预备级观察记录')}
    other = runpy.run_path(str(HERE / 'peers.py'))
    entries, paths = {}, {}
    changes = [['入口', '复习类型', '原复习点', '本版复习点', '原基础题', '原迁移题', '本版基础题', '本版迁移题']]
    for row in rows:
        key, grade = row['key'], row['grade']
        valid(len(row['route']) == 1, key)
        g = guide[key]
        section = row['section']
        main = {k: row[k] for k in ('ids', 'source', 'book', 'location', 'section', 'standardUrl')}
        main.update(year=grade, use=g['同页用途'], advice=g['同页教学建议'], system=g['教材学制说明'],
                    goal=sections[row['subject'], section][0])
        if key in observations:
            o = observations[key]
            main['observe'] = [o[k] for k in ('课堂任务', '首次用语与准备', '首次观察要点', '再次观察', '再次观察要点')]
        entries[key] = main
        paths[key] = [row['same']['key'], row['route'][0]['key']]
    missing = sorted({k for path in paths.values() for k in path} - entries.keys())
    valid(all(topics[k][0] not in ('数学', '英语') for k in missing), '数英同页题缺失')
    extra = other['load_peers'](missing)
    valid(set(missing) == extra.keys(), '跨科目标')
    entries.update((k, extra[k]) for k in missing)
    for key, rec in entries.items():
        valid(len(rec['ids']) == 2 and (rec['year'] is None or 1 <= rec['year'] <= topics[key][1]), key)
        for i, qid in enumerate(rec['ids']):
            q = bank[qid]
            valid(q['topic'] == key and bool(q.get('transfer')) == bool(i), (key, qid))
    for row in rows:
        key = row['key']
        for i, old in enumerate((row['same'], row['route'][0])):
            dest = paths[key][i]
            valid(dest != key and links[key].get(dest) and 1 <= topics[dest][1] <= row['grade']
                  and (topics[dest][0] == row['subject']) == (i == 0), (key, dest))
            ids = entries[dest]['ids']
            if old['ids'] != ids:
                changes.append([key, ('同科', '跨科')[i], old['key'], dest, *old['ids'], *ids])
    valid(len(paths) == 9601 and len(observations) == 82, '年级范围')
    return entries, paths, changes


def js(name, obj):
    data = json.dumps(obj, ensure_ascii=False, separators=(',', ':')).replace('<', r'\u003c')
    return f'window.{name}={data};\n'.encode()


def questions(bank, ids, clips, files):
    prompts, answers, codes = {}, {}, {}
    for i, qid in enumerate(sorted(ids), 1):
        q = bank[qid]
        num = codes[qid] = f'Q{i:05}'
        task = dict(mode='迁移' if q.get('transfer') else '基础', prompt=q['prompt'])
        if q['type'] == 'choice':
            task['options'] = q['options']
            index = q['correct']
            answer = 'ABCD'[index] + ' · ' + q['options'][index]
        elif q['type'] == 'number':
            task['unit'] = q.get('unit', '')
            answer = f"{q['value']} {task['unit']}".strip()
            if q['tolerance']:
                answer += f"（允许绝对误差 {q['tolerance']}）"
        else:
            valid(q['type'] == 'text', qid)
            answer = ' 或 '.join(q['accepted'])
            if q.get('case_sensitive'):
                answer += '（区分大小写）'
        if q.get('figure'):
            task['figure'] = 'figures/' + num + '.svg'
            task['caption'] = q['figure']['caption']
            files['student/' + task['figure']] = LIB['figure_svg'](q['figure'])
        solution = dict(id=qid, answer=answer, feedback=q['feedback'], hint=q['hint'])
        if q.get('audio'):
            clip = clips[qid]
            valid(q['audio'] == clip['name'], qid)
            task['audio'] = 'audio/' + clip['sha256'][:16] + '.wav'
            solution['transcript'] = clip['text']
        prompts[num], answers[num] = task, solution
    return prompts, answers, codes


def media(files, clips, offline):
    unique = {clip['sha256'][:16]: clip for clip in clips.values()}
    valid(len(unique) == 787, '英语和语文录音文件')
    link = f'https://raw.githubusercontent.com/MkaliezZ/Knowhow/{BASE}/content/audio/'
    urls = {}
    for short, clip in unique.items():
        path = f'audio/{short}.wav'
        if offline:
            files['student/' + path] = (LIB['CONTENT']/'audio'/clip['name']).read_bytes()
        else:
            urls[path] = link + quote(clip['name'])
    files['student/media.js'] = js('MEDIA', urls)
    key = 'teacher/听力对照.csv'
    raw = AUDIO['teacher_files']({q: c for q, c in clips.items() if q.startswith('english.')})[key]
    if urls:
        sheet = list(csv.reader(io.StringIO(raw.decode('utf-8-sig'), newline='')))
        for row in sheet[1:]:
            row[5] = urls[row[5].removeprefix('../student/')]
        raw = table(sheet)
    files[key] = raw


def workbook(grades=GRADES):
    clips = AUDIO['load_audio'](grades)
    data = LIB['collect']()
    topics, _, bank, _, links = data
    published_text(bank, links)
    direct = LIB['prior']['common_sections'](bank)
    entries, paths, changes = catalogue(data, direct, LIB['curriculum_entries'](), grades)
    alt = runpy.run_path(str(HERE / 'alternates.py'))
    editions = alt['load_alternates']()
    privacy = read(HERE/'privacy.json')
    for q in privacy['questions']:
        valid(q['id'] not in bank, q['id'])
        bank[q['id']] = q
    files = {'teacher/异版选练.csv': alt['teacher_table'](editions),
             'teacher/复习题调整.csv': table(changes),
             'teacher/听力修订.json': (HERE/'listening.json').read_bytes(),
             'teacher/V241.json': (HERE/'privacy.json').read_bytes()}
    main = {q for key in paths for q in entries[key]['ids']}
    review = {q for path in paths.values() for key in path for q in entries[key]['ids']}
    variants = {q for row in editions.values() for q in row['ids']} | set(privacy['comparison'])
    selected = main | review | variants | set(clips)
    valid(len(main) == 19202 and len(editions) == 21, '主课与异版题')
    sounds = clips.copy()
    for qid in sorted(selected - clips.keys()):
        q = bank[qid]
        name = q.get('audio')
        if not name:
            continue
        text = q['feedback'].partition('录音原文：')[2]
        valid(name in ('chinese-instruction-01.wav', 'chinese-instruction-03.wav') and text, qid)
        sha, seconds = AUDIO['read_clip'](LIB['CONTENT']/'audio'/name)
        sounds[qid] = dict(name=name, sha256=sha, seconds=seconds, text=text)
    prompts, answers, codes = questions(bank, selected, sounds, files)
    cards, info, labels = {}, {}, {}
    counts = Counter()
    sources = [['组号', '学科', '主年级', '知识点编号', '知识点', '教材年级', '版本或资料', '位置',
                '原文', '课标条目或参照', '课标原文', '适用范围', '教学建议', '基础题', '迁移题']]
    route_table = [['本课', '学科', '年级', '知识点', '同科组号', '同科知识点', '同科理由',
                    '跨科组号', '跨科学科', '跨科知识点', '跨科理由']]
    for key, rec in entries.items():
        subject, grade, title = topics[key]
        prefix = ('M' if subject == '数学' else 'E') if key in paths else 'X'
        counts[prefix, grade] += 1
        code = labels[key] = f'{prefix}{grade}-{counts[prefix,grade]:04}'
        cards[code] = dict(subject=subject, grade=grade, pair=[codes[q] for q in rec['ids']])
        info[code] = dict(rec, title=title, key=key)
        sources.append([code, subject, grade, key, title, rec['year'] or '', rec['book'], rec['location'],
                        rec['source'], rec['section'], rec['standardUrl'], rec['use'], rec.get('advice', ''), *rec['ids']])
    for key, (same, cross) in paths.items():
        code = labels[key]
        cards[code]['peers'] = [labels[same], labels[cross]]
        info[code]['reasons'] = [links[key][same], links[key][cross]]
        subject, grade, title = topics[key]
        route_table.append([code, subject, grade, title, labels[same], topics[same][2], links[key][same],
                            labels[cross], topics[cross][0], topics[cross][2], links[key][cross]])
    activities = [['组号', '知识点编号', '知识点', '关联追问', '参考答案与依据', '复习引用次数']]
    uses = Counter(code for card in cards.values() for code in card.get('peers', []))
    for batch in ('math', 'early', 'late'):
        for code, task in read(HERE / f'bridge-{batch}.json').items():
            valid(info[code]['key'] == task['topic'] and 'activity' not in cards[code] and uses[code], code)
            cards[code]['activity'] = task['prompt']
            info[code]['rubric'] = task['answer']
            activities.append([code, task['topic'], info[code]['title'], task['prompt'], task['answer'], uses[code]])
    valid(len(activities) == 99 and sum(r[-1] for r in activities[1:]) == 632, '关联追问')
    files['teacher/关联追问.csv'] = table(activities)
    for i, qid in enumerate(clips, 1):
        code = f'L{i:04}'
        key = bank[qid]['topic']
        subject, grade, title = topics[key]
        cards[code] = dict(subject=subject, grade=grade, pair=[codes[qid]])
        info[code] = dict(title=title, key=key, target=labels[key], sourceNote=clips[qid]['source'])
    for code, rec in sorted(editions.items()):
        key = rec['topic']
        subject, grade, title = topics[key]
        valid(rec['grade'] == grade and rec['year'] == 6 and key in paths, code)
        cards[code] = dict(subject=subject, grade=6, pair=[codes[q] for q in rec['ids']])
        info[code] = dict(rec, title=title, key=key, target=labels[key])
        if code == 'V241':
            cards[code]['compare'] = [codes[q] for q in privacy['comparison']]
            info[code]['comparison'] = privacy['comparison_source']
            info[code]['advice'] = privacy['basis']
    files['student/data.js'] = js('PRACTICE', dict(cards=cards, questions=prompts))
    files['teacher/guide.js'] = js('GUIDE', dict(info=info, solutions=answers))
    files['teacher/出处.csv'] = table(sources)
    files['teacher/复习.csv'] = table(route_table)
    summary = [['年级', '学科', '本课组数', '同条登记', '课堂观察', '同科复习', '跨科复习', '跨科按学段或年级范围查阅', '听力题']]
    for year in range(1, 10):
        for subject in ('数学', '英语'):
            keys = [k for k in paths if topics[k][:2] == (subject, year)]
            observe = sum('observe' in entries[k] for k in keys)
            listening = sum(topics[bank[q]['topic']][:2] == (subject, year) for q in clips)
            limited = sum(entries[paths[k][1]]['year'] is None for k in keys)
            summary.append([year, subject, len(keys), len(keys)-observe, observe, len(keys), len(keys), limited, listening])
    files['teacher/分年级核对.csv'] = table(summary).replace(b'\r\n', b'\n')
    stats = dict(groups=len(paths), main_questions=len(main), paths=2*len(paths),
                 other_subject_targets=len(entries)-len(paths),
                 topic_only=sum(rec.get('shared') is False for rec in entries.values()), range_targets=sum(r['year'] is None for r in entries.values()),
                 range_uses=sum(r[-2] for r in summary[1:]), changed_uses=len(changes)-1,
                 changed_targets=len({r[3] for r in changes[1:]}),
                 changed_math_english=len({r[3] for r in changes[1:]} & paths.keys()),
                 added_review_questions=len(review-main), activities=len(activities)-1,
                 activity_uses=sum(r[-1] for r in activities[1:]), listening=len(clips),
                 corrections=len(read(HERE/'listening.json')), recordings=len({c['name'] for c in clips.values()}),
                 other_recordings=len(sounds)-len(clips), alternatives=len(editions), questions=len(selected), images=sum(k.endswith('.svg') for k in files),
                 by_use=Counter(entries[key]['use'] for key in paths))
    return files, sounds, stats


def package(files, clips, dest, offline):
    files = dict(files)
    media(files, clips, offline)
    template = (HERE/'workbook.html.in').read_text('utf-8')
    for teacher in (True, False):
        mode = '教师' if teacher else '学生'
        name = 'index.html' if teacher else 'student/练习.html'
        html = template.replace('<!--mode-->', mode).replace('STUDENT/', 'student/' if teacher else '')
        html = html.replace('<!--teacher-->', '<script src="teacher/guide.js"></script>' if teacher else '')
        files[name] = html.encode()
    for name in ('practice.js', 'practice.css'):
        files['student/' + name] = (HERE/name).read_bytes()
    files['使用说明.txt'] = (HERE/'使用说明.txt').read_bytes()
    LIB['archive'](files, dest)


def digest(path):
    with path.open('rb') as stream:
        return file_digest(stream, 'sha256').hexdigest()


def build(reuse_grades=False, offline_dir=None):
    if not reuse_grades:
        grade_archive(GRADES)
    files, clips, stats = workbook()
    package(files, clips, PACK, False)
    if offline_dir:
        offline_dir.mkdir(parents=True, exist_ok=True)
        package(files, clips, offline_dir/'Knowhow-R744-handoff-offline.zip', True)
        grade_archive(offline_dir/'Knowhow-R744-grades-1-9-offline.zip', commit=None)
    with ZipFile(GRADES) as z:
        ids = [[r[0] for name in z.namelist() if name.endswith('/teacher/' + filename)
                for r in LIB['rows'](z, name)] for filename in ('答案.csv', '分册补充答案.csv')]
    total = len(set(ids[0]) | set(ids[1]))
    valid(total == len(ids[0]) + len(ids[1]) == 24413, '分册补充与主表')
    state = dict(revision='R744', baseline=BASE, sha256=digest(PACK), grades_sha256=digest(GRADES),
                 grade_questions=len(ids[0]), grade_supplementary=len(ids[1]), grade_total=total, **stats)
    (HERE/'grades.csv').write_bytes(files['teacher/分年级核对.csv'])
    (HERE/'state.json').write_text(json.dumps(state, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
    print(state)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--reuse-grades', action='store_true', help='use the current R744 worksheet ZIP')
    parser.add_argument('--offline-dir', type=Path, help='also write a standalone workbook with WAV files')
    args = parser.parse_args()
    build(args.reuse_grades, args.offline_dir)
