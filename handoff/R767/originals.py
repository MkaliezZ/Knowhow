"""Pair unpaginated lessons with their own exercises, without inventing a folio."""
from html import escape
import json
from pathlib import Path


HERE = Path(__file__).resolve().parent
CONTENT = HERE.parents[1] / 'content'


def documents(base, pending):
    read, link = base['read'], base['WEB']['link']
    mobile, tide = (read(HERE / (stem + '.json')) for stem in ('mobile', 'tide'))
    previous = {r['id']: r for r in pending}
    labels = ('登记号 学科 年级 知识点 知识点编号 原始资料 原始资料定位 原件入口 原始文件 核对资料 核对资料定位 '
              '核对文件 课标条目 基础题号 迁移题号 本轮新增挂接')
    rows = [labels.split()]
    cards = []
    for stem, group in [('science', [tide]), ('information-technology-senior', mobile['checks'])]:
        bank = read(CONTENT / 'subjects' / (stem + '.json'))
        standards = read(CONTENT / 'standards' / (stem + '.json'))
        topics = {t['id']: t for t in bank['topics']}
        questions = {q['id']: q for q in bank['questions']}
        for item in group:
            code = item['id']
            old, t = previous[code], topics[item['topic']]
            entry, = [e for e in t['editions'] if e['name'] == old['edition'] and e['volume'] == old['volume']
                      and e['reference'] == old['reference']]
            if code == 'V206':
                pair = [t['id'] + '.quarry-bay-hourly-0' + i for i in '12']
                original = tide['sources'][1]
                related = tide['sources'][0]
                locator = '鲗鱼涌 329B · 2023年6月1日 · UTC 00–12时'
                peer = '年度原档'
                pointer = 'i329b23.dat 第304行及第305行第1个读数'
                section, = [r for r in standards['moe-science-2025'] if t['id'] in r['topics']]
                scope = tide['boundary']
                source_url, other_url = original['url'], related['url']
            else:
                pair = item['questions']
                original, related = item['original'], item['teacher']
                locator = original['chapter'] + ' · ' + original['locator']
                peer, pointer = '教师版', related['locator']
                source_url, other_url = original['source_link'], related['source_link']
                scope = item['scope']
                section, = [r for r in standards[item['standard']] if r['section'] == item['section']]
            if (entry['diagnostic_questions'] != pair or t['id'] != old['topic']
                    or len(pair) != 2 or old['reference'] != original['url']
                    or any(s['printed'] is not None or s['pdf'] is not None for s in (original, related))
                    or t['id'] not in section['topics'] or not set(pair) <= set(section['questions'])):
                raise ValueError('Incorrect original or standard for ' + code)
            rendered = []
            for i, qid in enumerate(pair):
                q = questions[qid]
                if q['topic'] != t['id'] or q.get('preview') or bool(q.get('transfer')) != bool(i):
                    raise ValueError('Wrong question ' + qid)
                rendered.append(base['WEB']['question'](dict(transfer=False) | q))
            new = code in {'V014', 'V015', 'V206'}
            rows.append([code, t['subject'], entry['grade'], t['title'], t['id'], old['volume'], locator,
                         old['reference'], source_url, peer, pointer, other_url, section['section'],
                         *pair, '是' if new else '否'])
            badge = ' · 本轮挂接' if new else ''
            cards.append(f"""<article id="{code}"><small>{code} · {t['subject']} · {entry['grade']} 年级{badge}</small>
<h2>{escape(t['title'])}</h2><p>{link(old['reference'], '原始资料')}　{escape(locator)}</p>
<p>{link(source_url, '查看原始文件')}　{link(other_url, peer)}　{escape(pointer)}</p>
<p>{escape(scope)}</p><small>{escape(section['section'])}</small>
<details><summary>查看两道原题和答案</summary><div class="pair">{''.join(rendered)}</div></details></article>""")
    if [r[0] for r in rows[1:]] != ['V206', 'V012', 'V013', 'V014', 'V015', 'V016']:
        raise ValueError('Incomplete original sources')
    template = (HERE / 'originals.template.html').read_text(encoding='utf-8')
    values = [[v['utc'][11:16], v['hkt'][-5:], v['mm'], v['line'], v['slot']] for v in tide['comparison']]
    if len(values) != 13 or any(ln != 304 + i // 12 or pos != i % 12 + 1
                                for i, (_, _, _, ln, pos) in enumerate(values)):
        raise ValueError('Wrong station or annual offsets')
    for key, text in [('VALUES', json.dumps(values)), ('CARDS', '\n'.join(cards)),
                      ('CREDIT', escape(tide['credit'])), ('MOBILE', escape(mobile['scope']))]:
        template = template.replace('<!--' + key + '-->', text)
    return {'originals.csv': base['sheet'](rows), 'originals.html': template.encode()}
