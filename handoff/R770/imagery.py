"""R770 teacher activity. External images are referenced, never fetched or bundled."""
from html import escape
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent


def link(url, text):
    return f'<a href="{escape(url)}" target="_blank" rel="noopener noreferrer">{escape(text)} ↗</a>'


def choices(items):
    return '<div class="switch">' + ''.join(
        f'<button type="button" aria-pressed="{str(i == 0).lower()}">{escape(item["label"])}</button>'
        for i, item in enumerate(items)) + '</div>'


def samples(row):
    first, second = row['sources'][1:]
    if (first['width'], first['height']) != (second['width'], second['height']):
        raise ValueError('Different display grids')
    points = row['samples']
    panels = []
    for i, source in enumerate((first, second)):
        panels.append(f'<div><h3>{escape(source["label"])}</h3><p>{escape(source["detail"])}</p>'
                      '<div class="ink"></div><output></output></div>')
    data = escape(json.dumps(points, ensure_ascii=False, separators=(',', ':')))
    return f'''<div data-points="{data}">
        {choices(points)}
        <div class="track"><strong class="position"></strong>
        <span>{first['width']} × {first['height']} 像素 · 左上角为原点</span></div>
        <div class="pair">{''.join(panels)}</div>
        <p class="note" aria-live="polite"></p>
        <p class="muted">每个色块取自原图同一位置的 9 × 9 像素。RGB 依次为红、绿、蓝显示值，范围 0 到 255，不能用作地表反射率。</p>
        <details><summary>怎样复核色样？</summary><p>{escape(row["sampling"])}</p></details></div>'''


def paths(row):
    # The two ground targets are independent examples, not a map of cloud cover.
    figures = []
    for i, title in enumerate(['被动 · 接收反射阳光', '主动 · 自发自收']):
        source = ('<circle cx="42" cy="39" r="19" fill="#f4c36b"/>'
                  '<text x="42" y="81">太阳</text>') if not i else ''
        x = 202 if not i else 133
        incident = 'M60 54L116 137' if not i else 'M109 55Q58 90 116 137'
        returned = 'M136 137L196 56' if not i else 'M145 137Q205 90 156 56'
        figures.append(f'''<div><h3>{title}</h3>
          <svg viewBox="0 0 260 193" role="img" aria-label="{title}">
            <defs><marker id="head{i}" orient="auto" markerWidth="4" markerHeight="4" refX="3" refY="2">
              <path d="M0 0L4 2L0 4Z" fill="#914510"/></marker>
              <marker id="echo{i}" orient="auto" markerWidth="4" markerHeight="4" refX="3" refY="2">
              <path d="M0 0L4 2L0 4Z" fill="#006761"/></marker></defs>
            {source}<rect x="{x-43}" y="15" width="86" height="34" rx="8" fill="#15404d"/>
            <text x="{x}" y="39" fill="white">仪器</text>
            <path d="M0 157Q130 134 260 157V193H0Z" fill="#d4e6d8"/><text x="130" y="179">地表</text>
            <path class="incoming" d="{incident}" stroke="#914510" marker-end="url(#head{i})"/>
            <path class="returning" d="{returned}" stroke="#006761" stroke-dasharray="8 4" marker-end="url(#echo{i})"/>
          </svg></div>''')
    notes = escape(json.dumps([s['note'] for s in row['steps']], ensure_ascii=False))
    return f'''<div data-paths="{notes}">{choices(row["steps"])}
        <div class="pair">{''.join(figures)}</div>
        <p class="muted">实线表示射向地表的能量，虚线表示仪器接收的能量。</p>
        <p class="note" aria-live="polite"></p></div>'''


def exercises(row, bank):
    parts = []
    for i, key in enumerate(row['questions']):
        q = bank[key]
        if (q['topic'], q['type'], bool(q.get('transfer'))) != (row['topic'], 'choice', bool(i)):
            raise ValueError(key)
        options = ''.join('<li>' + escape(o) + '</li>' for o in q['options'])
        # Keep the tabular figure values readable on narrow screens.
        figure = ''
        if q.get('figure'):
            head, body = '', ''
            for y in sorted({m['at'][1] for m in q['figure']['marks'] if m['type'] == 'label'}):
                cells = [escape(m['text']) for m in q['figure']['marks']
                         if m['type'] == 'label' and m['at'][1] == y]
                if not head:
                    head = '<tr><th>' + '</th><th>'.join(cells) + '</th></tr>'
                else:
                    body += '<tr><td>' + '</td><td>'.join(cells) + '</td></tr>'
            figure = f'<table><thead>{head}</thead><tbody>{body}</tbody></table>'
        parts.append(f'<div class="exercise"><h3>{["基础", "迁移"][i]}</h3><p>{escape(q["prompt"])}</p>'
                     f'{figure}<ol type="A">{options}</ol><p class="answer">{chr(65+q["correct"])}　'
                     f'{escape(q["feedback"])}</p></div>')
    return '<details class="tasks"><summary>配套两题与教师讲解</summary>' + ''.join(parts) + '</details>'


def section(row, bank):
    web, *figures = row['sources']
    refs = [link(web['url'], '原文存档' if web['url'] != row['reference'] else '原文')]
    if web['url'] != row['reference']:
        refs.append(link(row['reference'], '原站'))
    refs.extend(link(f['url'], f['label'] + '整图') for f in figures)
    standard = link(row['standard_url'], row['section'] + ' · 课标印刷第26页')
    activity = samples(row) if 'samples' in row else paths(row)
    return f'''<article id="{row['id']}"><h2>{row["id"]}　{escape(row["title"])}</h2>
        <p>{escape(row['guide'])}</p>{activity}<p class="scope">{escape(row['scope'])}</p>
        {exercises(row, bank)}
        <footer><div class="links">{' '.join(refs)}</div>
        <p>{escape(row['credit'])}</p><p>{escape(web['locator'])}。</p>
        <p>{standard}。原网页未标印刷页。</p></footer></article>'''


def documents():
    rows = json.loads((HERE / 'imagery.json').read_bytes())
    if [r['id'] for r in rows] != ['V052', 'V053', 'V054']:
        raise ValueError('Expected three NASA source records')
    data = json.loads((HERE.parents[1] / 'content/subjects/geography.json').read_bytes())
    bank = {q['id']: q for q in data['questions']}
    template = (HERE / 'imagery.template.html').read_text(encoding='utf-8')
    return {'imagery.html': template.replace('<!--PANELS-->', ''.join(section(r, bank) for r in rows)).encode()}
