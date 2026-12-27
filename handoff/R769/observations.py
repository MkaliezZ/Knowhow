"""Compare two daily plots from one site and trace source-specific geography claims."""
import csv
from html import escape
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
RAW = 'https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/'


def ledger(base, pending, pages, sources):
    with (HERE.parent / 'R768/sources.csv').open(encoding='utf-8-sig', newline='') as f:
        old = list(csv.DictReader(f))
    current = {r['id']: r for r in pending}
    readings = {r['id']: r for r in pages if r['subject'] == '地理'}
    data = [list(old[0])[:-1] + ['复核资料链接']]
    for row in old:
        code = row['登记号']
        r = current[code]
        if list(row.values())[:7] != [r[k] for k in ('id', 'subject', 'topic', 'edition', 'volume',
                                                    'status', 'reference')]:
            raise ValueError('Stale source registration ' + code)
        file = row.pop('本轮复核文件')
        report = RAW + 'R768/' + file if file else ''
        if code in readings:
            p = readings[code]
            if row['知识点编号'] != p['topic'] or p['reference'] == row['原登记链接']:
                raise ValueError('Missing distinct reading for ' + code)
            row.update({'另册来源': 'R769', '另册版本': p['name'], '另册册次': p['volume'],
                        '另册页码': '印刷第' + '、'.join(str(s['printed']) for s in p['sources']) + '页',
                        '另册链接': ' '.join(s['url'] for s in p['sources']),
                        '基础题号': p['questions'][0], '迁移题号': p['questions'][1]})
        if code in sources:
            item = sources[code]
            if item['reference'] != r['reference'] or item['topic'] != r['topic']:
                raise ValueError('Unmatched original ' + code)
            row.update({'原始资料定位': item['sources'][0]['locator'], '原件入口': r['reference'],
                        '原始资料基础题': item['questions'][0], '原始资料迁移题': item['questions'][1]})
            report = RAW + 'R769/' + ('water.json' if code == 'V056' else 'reports.json')
        data.append([*row.values(), report])
    if len(data) != 93 or len({r[0] for r in data}) != 93:
        raise ValueError('Expected 92 distinct registrations')
    return base['sheet'](data)


def documents(base, pending, pages):
    read = base['read']
    water = read(HERE / 'water.json')
    reports = read(HERE / 'reports.json')
    sources = {r['id']: r for r in [*reports, water]}
    if set(sources) != {'V039', 'V040', 'V056'} or any(
            r['counts_as_original_page'] or r['printed'] is not None for r in sources.values()):
        raise ValueError('Printed references must stay with their own publications')
    link = base['WEB']['link']
    data = ['站号 日期 图上时刻（24为次日零时） 溶解氧估读（mg/L） 饱和度估读（%） 图号 印刷页 PDF页 原图'.split()]
    figures = {r['printed']: r['url'] for r in water['sources'] if r['printed']}
    refs = []
    for d in water['days']:
        url = figures[d['printed']]
        refs.append(link(url, f"图 {d['figure']} · 第 {d['printed']} 页"))
        for i, p in enumerate(d['points']):
            if p['hour'] != i or d['station'] != '01391500':
                raise ValueError('Wrong station or time')
            data.append([d['station'], d['date'], p['hour'], f"{p['mg_l']:.1f}", p['saturation'],
                         d['figure'], d['printed'], d['pdf'], url])
    if len(data) != 51:
        raise ValueError('Expected 25 time marks for each day')
    comparisons = []
    for s in water['stations']:
        dates = '、'.join(str(v) for v in s['web_june_starts'])
        links = [link(figures[f['printed']], '图 ' + str(f['figure'])) for f in s['figures']]
        comparisons.append(f"<tr><th>{s['station']}</th><td>{dates} 日</td><td>{'、'.join(links)}</td></tr>")
    entries = []
    items = read(HERE.parents[1] / 'content/subjects/geography.json')
    bank = {q['id']: q for q in items['questions']}
    titles = {'V039': '试采年表少了哪几条记录？', 'V040': '下水作业、返港和见报各是哪一天？',
              'V056': '浓度与饱和度如何区分？'}
    for code, item in sources.items():
        notes = []
        if code != 'V056':
            for i, source in enumerate(item['sources'], 1):
                notes.append('<li>' + link(source['url'], '资料 ' + str(i)) + '　'
                             + escape(source['locator']) + '</li>')
        exercises = []
        for key in item['questions']:
            q = bank[key]
            if q['topic'] != item['topic']:
                raise ValueError('Different topic for ' + key)
            opts = ''.join('<li>' + escape(o) + '</li>' for o in q['options'])
            exercises.append('<p>' + escape(q['prompt']) + '</p><ol type="A">' + opts
                             + '</ol><p class="answer">' + chr(65 + q['correct']) + '　'
                             + escape(q['feedback']) + '</p>')
        entries.append(f'<details id="{code}"><summary>{code}　{titles[code]}</summary>'
                       + ('<ul>' + ''.join(notes) + '</ul>' if notes else '')
                       + '<p>' + escape(item.get('reason', water['scope'])) + '</p>'
                       + '<h3>原网页配题与讲解</h3>' + ''.join(exercises) + '</details>')
    template = (HERE / 'water.template.html').read_text(encoding='utf-8')
    parts = {'POINTS': json.dumps([d['points'] for d in water['days']], separators=(',', ':')),
             'CREDIT': escape(water['credit']), 'READING': escape(water['reading']),
             'LINKS': '　'.join(refs), 'STATIONS': ''.join(comparisons), 'REPORTS': ''.join(entries),
             'WEB': link(water['reference'], '三站网页记录'), 'NOTE': escape(water['comparison'])}
    for k, value in parts.items():
        template = template.replace('<!--' + k + '-->', value)
    return {'water.csv': base['sheet'](data), 'water.html': template.encode(),
            'sources.csv': ledger(base, pending, pages, sources)}
