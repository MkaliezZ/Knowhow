"""Check native readings against the live catalog and build the R770 offline workbook."""
import argparse
import csv
from html import escape
import json
from pathlib import Path
from runpy import run_path
from string import Template
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

HERE = Path(__file__).resolve().parent
OLD = HERE.parent / 'R769'
CONTENT = HERE.parents[1] / 'content'
PACK = HERE / 'Knowhow-R770-handoff.zip'
TABLES = ('review.csv', 'remaining.csv', 'sources.csv')
STEMS = {'生物': 'biology', '化学': 'chemistry', '科学': 'science',
         '地理': 'geography', '信息科技': 'information-technology-senior'}
RAW = 'https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R770/'
sheet = run_path(str(HERE.parent / 'R745/build.py'))['sheet']
from r761_placements import before_r788


def read(path):
    return json.loads(path.read_bytes())


def link(url, text):
    return f'<a href="{escape(url)}" target="_blank" rel="noopener">{escape(text)}</a>'


def label(numbers):
    return '–'.join(map(str, numbers)) if numbers else ''


def selections():
    pending = {r['id']: r for r in read(OLD / 'remaining.json')}
    pages = read(HERE / 'native.json')
    wanted = [i for i, r in pending.items() if r['subject'] in STEMS and r['kind'] in ('web', 'data')]
    if len(pending) != 154 or len(wanted) != 49 or [r['id'] for r in pages] != wanted:
        raise ValueError('Expected all 48 web placements and the hourly series')
    additions = {r['id']: r for r in read(HERE / 'biology.json')}
    bank = {}
    for subject, stem in STEMS.items():
        pack = read(CONTENT / 'subjects' / (stem + '.json'))
        topics = {t['id']: t for t in pack['topics']}
        questions = {q['id']: q for q in pack['questions']}
        standards = read(CONTENT / 'standards' / (stem + '.json'))
        for p in (p for p in pages if p['subject'] == subject):
            code, src, clause = p['id'], p['source'], p['curriculum']
            old = pending[code]
            t = topics[p['topic']]
            pair = p['questions']
            if (any(p[k] != old[k] for k in ('subject', 'topic', 'reference'))
                    or src['url'] != old['sources'][0]['url'] or src['printed'] is not None or src['pdf'] is not None
                    or t['title'] != p['title'] or t['grade'] != p['grade'] or len(pair) != 2):
                raise ValueError('Unexpected source or placement ' + code)
            # Some chapters use a single URL more than once. Bind by question IDs as well.
            books = [b for b in before_r788(t) if b['name'] == old['edition'] and b['volume'] == old['volume']
                     and b.get('reference') == p['reference'] and b.get('diagnostic_questions') == pair
                     and b['grade'] == p['grade']]
            if not books or (code in additions and books != [additions[code]['after']]):
                raise ValueError('Source-specific pair missing for ' + code)
            rule, = [s for s in standards[clause['standard']] if s['section'] == clause['section']]
            if t['id'] not in rule['topics'] or not set(pair) <= set(rule['questions']):
                raise ValueError('Curriculum mismatch ' + code)
            if 'reference' in rule:
                if rule['reference'] != clause['url'] or rule['printed_pages'] != clause['printed']:
                    raise ValueError('Wrong curriculum reference ' + code)
            elif subject == '化学':
                # These three clauses carry print labels only in the bank.
                batch = 'R755' if code == 'V030' else 'R751'
                entry, = [s for s in read(HERE.parent / batch / 'alternates.json') if s['id'] == code]
                refs = entry['standard_sources']
                if (clause['url'] != refs[0]['url'] or clause['printed'] != [s['printed'] for s in refs]
                        or clause['pdf'] != [s['pdf'] for s in refs] or clause['sha256'] != refs[0]['sha256']):
                    raise ValueError('Chemical curriculum reference mismatch ' + code)
            else:
                raise ValueError('Missing curriculum reference ' + code)
            for j, key in enumerate(pair):
                q = questions[key]
                if (key in bank or q['topic'] != t['id'] or q['type'] != 'choice' or q.get('preview')
                        or q['transfer'] is not bool(j) or not 0 <= q['correct'] < len(q['options'])):
                    raise ValueError('Ineligible question ' + key)
                bank[key] = q
            p.update(new=code in additions, book=old['edition'] + ' · ' + old['volume'],
                     guide=books[0]['location'])
    if len(bank) != 98 or sum(r['new'] for r in pages) != 7:
        raise ValueError('Expected 84 existing and 14 new questions')
    return pages, bank


def tables(pages, bank):
    by_id = {p['id']: p for p in pages}
    review = ['登记号 学科 年级 知识点 知识点编号 类型 原始资料 原登记链接 核对原件 原件定位 检索词 原件SHA256 课标编号 课标条目 课标印刷页 课标PDF页 课标链接 课标SHA256 基础题号 迁移题号 新增题'.split()]
    answers = ['登记号 学科 年级 题型 题号 答案 选项内容 解析'.split()]
    for p in pages:
        src, rule = p['source'], p['curriculum']
        review.append([p['id'], p['subject'], p['grade'], p['title'], p['topic'], src['form'], p['book'],
                       p['reference'], src['url'], src['locator'], ' / '.join(src['markers']), src['sha256'],
                       rule['standard'], rule['section'], label(rule['printed']), label(rule['pdf']), rule['url'],
                       rule['sha256'], *p['questions'], '是' if p['new'] else '否'])
        for key in p['questions']:
            q = bank[key]
            answers.append([p['id'], p['subject'], p['grade'], '迁移' if q['transfer'] else '基础', key,
                            'ABCD'[q['correct']], q['options'][q['correct']], q['feedback']])
    with (OLD / 'sources.csv').open(encoding='utf-8-sig', newline='') as f:
        sources = list(csv.DictReader(f))
    for r in sources:
        code = r['登记号']
        if code in by_id:
            p = by_id[code]
            if (r['知识点编号'], r['原登记链接']) != (p['topic'], p['reference']):
                raise ValueError('Original ledger mismatch ' + code)
            r.update({'原始资料定位': p['source']['locator'], '原件入口': p['source']['url'],
                      '原始资料基础题': p['questions'][0], '原始资料迁移题': p['questions'][1]})
            r['复核资料链接'] = RAW + ('imagery.json' if code in ('V052', 'V053', 'V054') else
                                   'bulletins.json' if code in ('V041', 'V042', 'V044') else 'native.json')
        elif 'V020' <= code <= 'V029':
            r['复核资料链接'] = RAW + 'it.json'
        elif code == 'V055':
            r['复核资料链接'] = RAW + 'journal.json'
    if len(sources) != 92 or {r['登记号'] for r in sources if r['原始资料基础题']} != by_id.keys():
        raise ValueError('Missing science records')
    return {'review.csv': sheet(review), 'teacher/answers.csv': sheet(answers),
            'sources.csv': sheet([list(sources[0]), *(list(r.values()) for r in sources)]),
            'remaining.csv': (OLD / 'remaining.csv').read_bytes()}


def figure(data):
    if not data:
        return ''
    parts = []
    for m in data['marks']:
        if m['type'] == 'line':
            (x, y), (a, b) = m['from'], m['to']
            parts.append(f'<line x1="{x}" y1="{y}" x2="{a}" y2="{b}" stroke="currentColor" stroke-width="1.5"/>')
        elif m['type'] == 'label':
            x, y = m['at']
            parts.append(f'<text x="{x}" y="{y}" fill="currentColor">{escape(m["text"])}</text>')
        elif m['type'] == 'dot':
            x, y = m['at']
            parts.append(f'<circle cx="{x}" cy="{y}" r="3" fill="currentColor"/>')
        else:
            raise ValueError('Unknown figure mark')
    return (f'<figure><svg role="img" aria-label="{escape(data["caption"])}" '
            f'viewBox="0 0 {data["width"]} {data["height"]}">{"".join(parts)}</svg>'
            f'<figcaption>{escape(data["caption"])}</figcaption></figure>')


def question(q, teacher):
    mode = '迁移' if q['transfer'] else '基础'
    options = ''.join(f'<label><input type="radio" name="{escape(q["id"])}" value="{k}">'
                      f'<span>{k}. {escape(opt)}</span></label>' for k, opt in zip('ABCD', q['options']))
    attr = explanation = ''
    if teacher:
        key = 'ABCD'[q['correct']]
        attr = f' data-key="{key}"'
        explanation = (f'<details><summary>答案与解析</summary><div><b>{key}</b>　'
                       f'{escape(q["feedback"])}</div></details>')
    return (f'<fieldset{attr}><legend><b>{mode}</b>　{escape(q["prompt"])}</legend>'
            + figure(q.get('figure')) + options + explanation + '</fieldset>')


def notes(p):
    s, c = p['source'], p['curriculum']
    refs = link(s['url'], '查看' + s['form'])
    if s['url'].split('#')[0] != p['reference'].split('#')[0]:
        refs += ' · ' + link(p['reference'], '原登记网址')
    refs += ' · ' + link(c['url'], '课标第' + label(c['printed']) + '页')
    if p['id'] in ('V052', 'V053', 'V054'):
        refs += ' · ' + link('imagery.html#' + p['id'], '遥感读图')
    extra = ''
    if p['id'] == 'V206':
        old = read(HERE.parent / 'R758/tide.json')['sources'][0]
        extra = ('<p>教师对读　' + link(old['url'], 'V205 图 2.28') +
                 '可看出潮差有变化。图中没有站名和逐时读数，不能从中读出鲗鱼涌某时的水位。网页图片编号 59 也不能确定印刷页。</p>')
    return (f'<aside>{refs}<p>{escape(s["locator"])}</p><p>{escape(c["section"])}</p>'
            f'<details><summary>资料说明与检索词</summary><div>{escape(p["book"])}<br>{escape(p["guide"])}'
            f'<br>查找　{escape(" / ".join(s["markers"]))}{extra}</div></details></aside>')


def workbook(pages, bank, teacher):
    cards = []
    space = '' if teacher else ('<footer>姓名 ____________　班级 ____________　日期 ____________'
                                '<p>圈出题目中支持你判断的条件，写下理由。</p>'
                                '<span></span><span></span></footer>')
    for p in pages:
        code, grade, subject = p['id'], p['grade'], p['subject']
        badge = '<em>新增</em>' if p['new'] else ''
        questions = ''.join(question(bank[k], teacher) for k in p['questions'])
        info = notes(p) if teacher else ''
        cards.append(f'<article id="{code}" data-grade="{grade}" data-subject="{subject}" data-new="{int(p["new"])}">'
                     f'<header>{code}　{subject} · {grade} 年级 {badge}</header>'
                     f'<h2>{escape(p["title"])}</h2>{info}{questions}{space}</article>')
    def options(values):
        return ''.join(f'<option>{v}</option>' for v in sorted(values))
    template = Template((HERE / 'workbook.html.in').read_text(encoding='utf-8'))
    nav = ('<nav><a href="student/index.html">学生卷</a><a href="imagery.html">遥感读图</a>'
           '<a href="review.csv">原件与课标</a><a href="teacher/answers.csv">答案表</a></nav>') if teacher else ''
    score = '<button id="score">核对所选</button><output id="result"></output>' if teacher else ''
    return template.substitute(
        role='教师卷' if teacher else '学生卷', nav=nav, cards='\n'.join(cards), score=score,
        intro='可按组核对答案，打印时附解析。外部原件需联网查看。' if teacher else '每组先做基础题，再做迁移题。打印时只保留筛选出的题组。',
        grades=options({p['grade'] for p in pages}), subjects=options(STEMS)).encode()


def documents():
    pages, bank = selections()
    files = tables(pages, bank)
    files['index.html'] = workbook(pages, bank, True)
    files['student/index.html'] = workbook(pages, bank, False)
    files.update(run_path(str(HERE / 'imagery.py'))['documents']())
    for name in ('native', 'biology', 'imagery', 'it', 'journal', 'bulletins'):
        files['teacher/' + name + '.json'] = (HERE / (name + '.json')).read_bytes()
    return files


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    files = documents()
    if parser.parse_args().write:
        for name in TABLES:
            (HERE / name).write_bytes(files[name])
        with ZipFile(PACK, 'w') as archive:
            for name in sorted(files):
                entry = ZipInfo(name)
                entry.create_system = 3
                entry.external_attr = 0o100644 << 16
                archive.writestr(entry, files[name], compress_type=ZIP_DEFLATED)
    with ZipFile(PACK) as archive:
        if archive.namelist() != sorted(files) or any(archive.read(k) != v for k, v in files.items()):
            raise ValueError('Workbook differs from the current questions or sources')
    if any((HERE / name).read_bytes() != files[name] for name in TABLES):
        raise ValueError('Published CSV files differ from the workbook')
    print('R770 OK · 49 readings paired with 98 questions, 14 new biology questions, 154 open records')


if __name__ == '__main__':
    main()
