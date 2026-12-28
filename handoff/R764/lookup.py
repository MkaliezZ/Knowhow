"""Render the science supplement register with self-contained teacher previews."""
from html import escape
from pathlib import Path
from runpy import run_path

HERE = Path(__file__).resolve().parent


def documents(base):
    rows = run_path(str(HERE / 'grade_index.py'))['rows']()
    subject = base['read'](HERE.parents[1] / 'content/subjects/science.json')
    title = {t['id']: t['title'] for t in subject['topics']}
    restore = run_path(str(HERE.parents[1] / 'tests/r761_placements.py'))['before_r792_bank']
    questions = restore({q['id']: q for q in subject['questions']})
    cards = []
    headers = list(rows[0])
    results = [headers]
    link = base['WEB']['link']
    for row in rows:
        results.append([row[k] for k in headers])
        code, grade, year = row['组号'], row['登记年级'], row['教材年级']
        urls = [row['教材原页'], *row['其余页链接'].split()]
        printed = row['教材印刷页'].split('、')
        if len(printed) != len(urls):
            raise ValueError(f'{code} lacks a page link')
        pages = '　'.join(link(u, '第' + number + '页') for u, number in zip(urls, printed))
        section = link(row['课标书影'], '原课标登记')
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
        cards.append(f'<article data-id="{code}" data-reg="{grade}" data-year="{year}">'
                     f'<small>{code}　{row["练习包"]}　登记 {grade} 年级　用书 {year} 年级</small>'
                     f'<h2>{escape(label)}</h2><p>{escape(book)}　{pages}</p>'
                     f'<p>{section}　{rules}　{escape(row["配题课标条款"])}</p>'
                     f'<details><summary>查看两题与讲解</summary><section>{"".join(details)}</section></details>'
                     '</article>')
    template = (HERE / 'grades.template.html').read_text(encoding='utf-8')
    return {'grades.csv': base['sheet'](results),
            'grades.html': template.replace('<!--CARDS-->', '\n'.join(cards)).encode()}
