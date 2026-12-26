"""Compare the original project or web questions with separately sourced page pairs."""
from hashlib import sha256
from pathlib import Path
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent


def append(files, lib, data, direct, notes):
    read, valid, table = (lib[k] for k in ('read', 'valid', 'table'))
    topics, books, bank, _, _ = data
    source = HERE.parent/'R739/Knowhow-R739-handoff.zip'
    valid(sha256(source.read_bytes()).hexdigest() == read(source.parent/'state.json')['sha256'], source)
    with ZipFile(source) as z:
        previous = lib['payload'](z, 'index.html')
    original = {r['id']: r for r in previous['rows']}
    sources = read(HERE/'alternate-sources.json')
    choices = read(HERE/'english.json')
    math = read(HERE/'V109.json')
    choices.insert(0, dict(id='V109', topic=math['topic'], peer=math['topic'], index=math['index'],
                           questions=math['questions'], book=math['edition'], printed=str(math['printed']),
                           pair=['math.ratio-allocation.q3', 'math.ratio-allocation.q4'], section=math['section'],
                           grade_note='两组题均供六年级选用。先找出实际参与分配的总量。', reason=math['reason']))
    ids = {q for choice in choices for field in ('pair', 'questions') for q in choice[field]}
    codes = {q: f'VQ{i:03d}' for i, q in enumerate(sorted(ids), 1)}
    short, questions, solutions, tasks, keys, clips = lib['question_pack'](
        files, codes, bank, topics, direct, transcripts=notes)
    sections = lib['curriculum_entries']()
    teacher, student = [], []
    catalog = [['组号', '科目', '选练年级', '原知识点', '原版本', '原册次', '原登记网址', '原基础题', '原迁移题',
                '选练知识点', '主年级', '选练版本', '选练册次', '印刷页', '选练位置', '选练原页', '选练基础题',
                '选练迁移题', '选练课标', '课标目标', '课标原页', '年级提示', '选练说明']]
    for r in choices:
        code, key, peer = r['id'], r['topic'], r['peer']
        prev, book = original[code], r['book']
        valid(prev['topic'] == key and prev['year'] <= 6 <= prev['end'] and
              [previous['solutions'][q]['bankId'] for q in prev['pair']] == r['pair'], code)
        valid(book == books[peer][r['index']] and book.get('grade', topics[peer][1]) == 6 and
              book['diagnostic_questions'] == r['questions'] and (key != peer) == (code == 'V241'), code)
        for target, pair in [(key, r['pair']), (peer, r['questions'])]:
            valid(len(pair) == 2 and all(bank[q]['topic'] == target and bool(bank[q].get('transfer')) == bool(i)
                                         for i, q in enumerate(pair)), (code, pair))
        ref, name = book['reference'], r['section']
        valid(code in sources[ref]['codes'] and str(sources[ref]['printed']) == r['printed'].split('–')[0], code)
        valid(all(name in direct[q] for q in r['questions']), (code, name))
        subject, grade, title = topics[peer]
        outcome, _, url = sections[subject, name]
        row = dict(id=code, subject=subject, grade=6, edition=prev['edition'], volume=prev['volume'],
                   title=prev['title'], peerTitle=title, peerGrade=grade, peerEdition=book['name'],
                   peerVolume=book['volume'], printed=r['printed'], sameTopic=key == peer,
                   pair=list(map(short, r['pair'])), other=list(map(short, r['questions'])), gradeNote=r['grade_note'])
        student.append(row)
        teacher.append(dict(row, topic=key, peer=peer, section=name, outcome=outcome, reference=ref,
                            location=book['location'], reason=r['reason'], originalReference=prev['reference']))
        catalog.append([code, subject, 6, key, prev['edition'], prev['volume'], prev['reference'], *r['pair'], peer,
                        grade, book['name'], book['volume'], r['printed'], book['location'], ref, *r['questions'],
                        name, outcome, url, r['grade_note'], r['reason']])
    valid(len(teacher) == 21 and len(questions) == len(ids) == 84, '分册选练题号')
    tmpl = (HERE/'volume.html.in').read_text('utf-8')
    files['teacher/分册选练.html'] = lib['render'](tmpl, dict(rows=teacher, questions=questions, solutions=solutions))
    files['student/分册选练.html'] = lib['render'](tmpl, dict(rows=student, questions=questions))
    for filename, grid in [('student/分册题目', tasks), ('teacher/分册答案', keys),
                           ('teacher/分册对照', catalog), ('teacher/分册录音', clips)]:
        files[filename+'.csv'] = table(grid)
    files['teacher/分册原件.json'] = (HERE/'alternate-sources.json').read_bytes()
    return dict(groups=len(teacher), questions=len(questions), sources=len(sources),
                same_topic=sum(r['sameTopic'] for r in student))
