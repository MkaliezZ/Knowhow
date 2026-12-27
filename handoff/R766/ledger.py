"""Fill the two open readings in R765 without changing any original registration."""
import csv
from html import escape
from pathlib import Path


HERE = Path(__file__).resolve().parent
SUBJECTS = {'科学', '地理', '化学', '生物', '信息科技'}
ORIGINAL = ('id', 'subject', 'topic', 'edition', 'volume', 'status', 'reference')
COLUMNS = ('登记号 学科 知识点编号 登记版本 登记册次 原登记状态 原登记链接 '
           '另册来源 另册版本 另册册次 另册页码 另册链接 基础题号 迁移题号').split()


def documents(BASE):
    read = BASE['read']
    with (HERE.parent / 'R765/sources.csv').open(encoding='utf-8-sig', newline='') as stream:
        columns, *rows = csv.reader(stream)
    originals = [r for r in read(HERE / 'remaining.json') if r['subject'] in SUBJECTS]
    supplement, = read(HERE / 'alternates.json')
    added = (supplement['id'], *supplement['also'])
    if (columns != COLUMNS or len(rows) != 92 or len({r[0] for r in rows}) != 92
            or added != ('V134', 'V143') or supplement['subject'] != '生物'
            or (supplement['printed'], supplement['leaf']) != (4, 4)
            or [r[0] for r in rows if not any(r[7:])] != list(added)):
        raise ValueError('Expected the R765 register with only V134 and V143 awaiting a reading')

    groups = {}
    for row, src in zip(rows, originals, strict=True):
        if len(row) != len(columns) or row[:7] != [src[k] for k in ORIGINAL]:
            raise ValueError('Changed original registration ' + src['id'])
        if src['id'] in added:
            if (src['topic'], src['subject']) != (supplement['topic'], supplement['subject']):
                raise ValueError('The shared reading must match both registrations')
            row[7:] = ['R766', supplement['name'], supplement['volume'],
                       f"印刷第{supplement['printed']}页", supplement['reference'], *supplement['questions']]
        if (not all(row) or row[6] == row[11] or row[-1] == row[-2]
                or not all(q.startswith(src['topic'] + '.') for q in row[-2:])):
            raise ValueError('Incomplete or unrelated reading ' + src['id'])
        groups.setdefault(tuple(row[-2:]), []).append(src['id'])
    if (len(groups) != 88 or len({q for pair in groups for q in pair}) != 176
            or groups[tuple(supplement['questions'])] != list(added)):
        raise ValueError('Expected 88 distinct pairs for 92 original registrations')

    cards = []
    link = BASE['WEB']['link']
    for row, src in zip(rows, originals, strict=True):
        code = src['id']
        edition, volume, page, url, basic, transfer = row[8:]
        group = groups[basic, transfer]
        shared = ''
        if len(group) > 1:
            peer, = [key for key in group if key != code]
            shared = f'<p>与 <a href="#{peer}">{peer}</a> 共用同一知识点的两道题。</p>'
        badge = '　<b>本轮补入</b>' if code in added else ''
        other = link(url, ' · '.join((edition, volume, page)))
        cards.append(
            f'<article id="{code}" data-subject="{src["subject"]}" data-release="{row[7]}" '
            f'data-pair="{escape(basic)}" data-shared="{int(len(group) > 1)}">'
            f'<small>{code}　{src["subject"]}　{escape(src["status"])}</small>{badge}'
            f'<h2>{escape(src["volume"])}</h2>'
            f'<p><b>原登记</b>　{link(src["reference"], src["edition"])}</p>'
            f'<p>{escape(src["reason"])}</p>'
            f'<p><b>另册参考 · {row[7]}</b>　{other}</p>{shared}'
            f'<details><summary>查看基础题与迁移题编号</summary>'
            f'<code>{escape(basic)}</code><code>{escape(transfer)}</code></details></article>')
    template = (HERE / 'sources.template.html').read_text(encoding='utf-8')
    return {'sources.csv': BASE['sheet']([columns, *rows]),
            'sources.html': template.replace('<!--CARDS-->', '\n'.join(cards)).encode('utf-8')}
