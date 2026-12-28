"""Build one grade-matched reading for each of the 31 science registrations."""
from html import escape
from pathlib import Path
import re
from runpy import run_path

HERE = Path(__file__).resolve().parent
COURSES = {'V157': '物理', 'V158': '物理', 'V167': '道德与法治'}


def rows(read):
    # Retain the registration and original topic even when the reading changes subject.
    archive = run_path(str(HERE.parent / 'R764/grade_index.py'))['rows']()
    selected = {r['登记号']: r for r in archive if r['组号'] not in {'V161', 'V164B', 'V166'}}
    for p in read(HERE / 'alternates.json'):
        code = p['id']
        row = selected[code]
        src, = p['sources']
        rule, = p['standard_sources']
        if (p['registration_source']['url'] != row['课标书影'] or p['topic'] != row['科学知识点']
                or row['知识点主年级'] != str(p['topic_grade']) or row['配题学科'] != p['subject']
                or p['section'] != row['配题课标条款'] or rule['url'] != row['配题课标原页']):
            raise ValueError('Changed registration or curriculum link for ' + code)
        row.update({
            '类型': '科学跨科对读', '教材年级': str(p['grade']), '版本': p['name'], '册次': p['volume'],
            '教材印刷页': str(p['printed']), '文件页或平台图': '平台原图' + str(p['leaf']),
            '教材原页': src['url'], '其余页链接': '', '教材原件SHA256': src['sha256'],
            '基础题号': p['questions'][0], '迁移题号': p['questions'][1], '练习包': 'R768',
        })
    manifest = read(HERE / 'audit.json')
    evidence = {s['url']: s['sha256'] for s in manifest}
    pages = {s['url']: s.get('pages', []) for s in manifest}
    urls, questions = set(), set()
    for code, row in sorted(selected.items()):
        row['来源学科'] = COURSES.get(code, '科学')
        key = row['教材原页'].split('#')[0]
        other = [url.split('#')[0] for url in row['其余页链接'].split()]
        if (evidence[key] != row['教材原件SHA256'] or any(url != key for url in other)
                or row['登记年级'] != row['教材年级'] or row['科学知识点'] != row['配题知识点']):
            raise ValueError('Unmatched book or grade for ' + code)
        notes = [p for p in pages[key] if p['id'] == code]
        if ([p['printed'] for p in notes] != list(map(int, row['教材印刷页'].split('、')))
                or [p['leaf'] for p in notes] != list(map(int, re.findall(r'\d+', row['文件页或平台图'])))):
            raise ValueError('Unmatched page landmarks for ' + code)
        row['教材原页定位'] = ' '.join(f"第{p['printed']}页　{p['locator']}" for p in notes)
        row['登记课标SHA256'] = evidence[row['课标书影']]
        row['配题课标SHA256'] = evidence[row['配题课标原页']]
        urls.update((key, row['课标书影'], row['配题课标原页']))
        questions.update((row['基础题号'], row['迁移题号']))
    if (set(selected) != {f'V{i}' for i in range(147, 178)}
            or len(questions) != 62 or urls != evidence.keys()):
        raise ValueError('Incomplete science index or unused source')
    return [selected[code] for code in sorted(selected)]


def documents(base):
    records = rows(base['read'])
    subject = base['read'](HERE.parents[1] / 'content/subjects/science.json')
    title = {t['id']: t['title'] for t in subject['topics']}
    restore = run_path(str(HERE.parents[1] / 'tests/r761_placements.py'))['before_r792_bank']
    questions = restore({q['id']: q for q in subject['questions']})
    cards = []
    headers = list(records[0])
    results = [headers]
    link = base['WEB']['link']
    for row in records:
        results.append([row[k] for k in headers])
        code, grade, course = row['登记号'], row['登记年级'], row['来源学科']
        urls = [row['教材原页'], *row['其余页链接'].split()]
        printed = row['教材印刷页'].split('、')
        if len(printed) != len(urls):
            raise ValueError(f'{code} lacks a page link')
        pages = '　'.join(link(u, '第' + number + '页') for u, number in zip(urls, printed))
        section = link(row['课标书影'], row['补充材料定位'])
        rules = '　'.join(link(url, '配题课标' + (str(i) if i > 1 else ''))
                         for i, url in enumerate(row['配题课标原页'].split(), 1))
        details = []
        for mode in ('基础', '迁移'):
            q = questions[row[mode + '题号']]
            figure = base['REVIEW']['figure_svg'](q['figure']).decode() if q.get('figure') else ''
            opts = ''.join('<li>' + escape(option) + '</li>' for option in q['options'])
            answer = chr(ord('A') + q['correct'])
            details.append(f'<div><h3>{mode}题</h3><p>{escape(q["prompt"])}</p>{figure}'
                           f'<ol type="A">{opts}</ol><p class="answer">{answer}　{escape(q["feedback"])}</p></div>')
        label = title[row['科学知识点']]
        book = row['版本'] + ' · ' + row['册次']
        origin = row['练习包'] + (' · ' + row['组号'] if code != row['组号'] else '')
        cards.append(f'<article data-id="{code}" data-year="{grade}" data-course="{course}">'
                     f'<small>{code}　{course} · {grade} 年级　科学主年级 {row["知识点主年级"]}　{origin}</small>'
                     f'<h2>{escape(label)}</h2><p>{escape(book)}　{pages}</p>'
                     f'<p class="locator">{escape(row["教材原页定位"])}</p>'
                     f'<p>{section}</p><p>{rules}　{escape(row["配题课标条款"])}</p>'
                     f'<details><summary>查看两题与讲解</summary><section>{"".join(details)}</section></details>'
                     '</article>')
    template = (HERE / 'grades.template.html').read_text(encoding='utf-8')
    return {'grades.csv': base['sheet'](results),
            'grades.html': template.replace('<!--CARDS-->', '\n'.join(cards)).encode()}
