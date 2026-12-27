"""Build a portable marine-geography reader with separate web and print records."""
import argparse
from html import escape
import json
from pathlib import Path
from runpy import run_path
from string import Template
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

HERE = Path(__file__).resolve().parent
GEO = run_path(str(HERE.parent / 'R777/build.py'))
read, link, sheet = (GEO[k] for k in ('read', 'link', 'sheet'))
PACK = HERE / 'Knowhow-R781-handoff.zip'
TABLES = ('review.csv', 'remaining.csv', 'remaining.json')
READINGS = {
    'V038-web': '2025 年 5 月 4 日，中国外交部网站刊发公告。公告称，外交部亚洲司司长刘劲松就日方民用飞机有关事件向日本驻华使馆首席公使提出严正交涉，并阐明中方立场。',
    'V039-web': '中国地质调查局大事记将两轮试采分列。第二轮在 2020 年 3 月 18 日完成预定目标，连续稳定产气 30 天，累计产气 86.14 万立方米，日均 2.87 万立方米。',
    'V040-web': '中国科学院海洋研究所介绍，团队绘制卡罗琳海山地形图，沿交叉断面调查 22 个站位。“发现”号下潜 15 次。报道另记 41 块岩石和 12 个站位的沉积物样品。'
}


def prepare():
    media = read(HERE / 'marine.json')
    proofs = {p['id']: p for p in media + read(HERE / 'stations.json')}
    articles = {a['id']: a for a in media}
    pages = read(HERE / 'pages.json')
    gaps = read(HERE.parent / 'R780/remaining.json')
    old = {r['id']: r for r in gaps}
    data = read(GEO['CONTENT'] / 'subjects/geography.json')
    bank = {q['id']: q for q in data['questions']}
    topics = {t['id']: t for t in data['topics']}
    standards = read(GEO['CONTENT'] / 'standards/geography.json')
    clauses, groups = {}, []
    for code, proof in articles.items():
        original, gap = proof['original'], old[code]
        if (any(gap[k] != proof[k] for k in ('topic', 'reference'))
                or gap['kind'] != 'web' or original['printed'] or original['pdf']):
            raise ValueError(f'Expected the unpaginated institutional record for {code}')
        gap['reason'] = proof['reason']
        source = {k: original[k] for k in ('url', 'sha256', 'locator', 'printed', 'pdf')}
        if not any(s['url'] == source['url'] and s['sha256'] == source['sha256'] for s in gap['sources']):
            gap['sources'].append(source)
    for p in pages:
        code, base = p['id'], p['original']
        topic, evidence, article = topics[p['topic']], proofs[code], articles[base]
        source = topic['editions'][p['index']]
        if (source['diagnostic_questions'] != p['questions'] or p['reference'] != evidence['primary']
                or any(source[k] != p[k] for k in ('name', 'volume', 'location', 'reference', 'reader', 'chapter'))
                or any(evidence[k] != p[k] for k in ('printed', 'pdf', 'sha256', 'topic'))
                or evidence['counts_as_original_page'] or p['counts_as_original_page']):
            raise ValueError(f'Inconsistent edition for {code}')
        clause, = [s for s in standards[p['standard']] if s['section'] == p['section']
                   and p['topic'] in s['topics'] and s['reference'] == p['standard_reference']]
        def add(anchor, title, note, publication, href, pair, printed=None, leaf=None):
            qs = [bank[k] for k in pair]
            if (not set(pair) <= set(clause['questions']) or any(q['topic'] != p['topic'] for q in qs)
                    or [q.get('transfer', False) for q in qs] != [False, True]):
                raise ValueError(f'Wrong practice or curriculum section for {anchor}')
            for k in pair:
                clauses[k] = [(p['standard'], clause)]
            groups.append(dict(anchor=anchor, base=base, title=title, note=note, publication=publication,
                               href=href, qs=qs, page=p, printed=printed, leaf=leaf))
        add(code, p['chapter'], evidence['tip'], p['name'] + ' · ' + p['volume'], p['reference'],
            p['questions'], p['printed'], p['pdf'])
        if code == base:
            web = article['original']
            anchor = code + '-web'
            add(anchor, web['title'], READINGS[anchor], web['publisher'], article['reference'], article['questions'])
    if len(gaps) != 144 or len(proofs) != 5 or len(groups) != 8 or len(clauses) != 16:
        raise ValueError('Incomplete original and print comparison')
    return groups, clauses, proofs, gaps


def tables(groups, gaps):
    rows = [['题组', '原登记', '来源类型', '出版物或机构', '内容', '印刷页', 'PDF页', '原件', '知识点编号',
             '基础题号', '迁移题号', '课标条款', '课标印刷页', '课标原件']]
    answers = [['题组', '类型', '题号', '答案', '解析']]
    for g in groups:
        p = g['page']
        kind = g.get('kind', '另册印本' if g['printed'] else '原网页')
        rows.append([g['anchor'], g['base'], kind, g['publication'],
                     g['title'], g['printed'], g['leaf'], g['href'], p['topic'], *(q['id'] for q in g['qs']),
                     p['section'], '、'.join(map(str, p['standard_pages'])), p['standard_reference']])
        for q in g['qs']:
            answers.append([g['anchor'], '迁移' if q.get('transfer') else '基础', q['id'],
                            'ABCD'[q['correct']], q['feedback']])
    fields = ('id', 'subject', 'edition', 'volume', 'topic', 'status', 'reason', 'reference')
    return {'review.csv': sheet(rows), 'teacher/answers.csv': sheet(answers),
            'remaining.json': (json.dumps(gaps, indent=2, ensure_ascii=False) + '\n').encode(),
            'remaining.csv': sheet([['登记号', '学科', '版本', '册次', '知识点编号', '原登记状态', '待核理由', '原登记链接'],
                                    *[[r[k] for k in fields] for r in gaps]])}

def render(template, **fields):
    doc = Template((HERE / template).read_text(encoding='utf-8'))
    return doc.substitute(fields).encode()


def workbook(groups, clauses, teacher, *, heading='海山调查与海洋读报', course='高三地理',
             activity='survey.html', activity_title='海山调查', release='R781', student='student/index.html'):
    cards, choices = [], []
    for g in groups:
        key, title = g['anchor'], escape(g['title'])
        label = ('印刷第' + str(g['printed']) + '页' if g['printed'] else
                 'PDF第' + str(g['leaf']) + '页' if g['leaf'] else '原网页')
        choices.append(f'<option value="{key}">{key}　{title}</option>')
        refs = []
        for other in groups:
            dest = other['anchor']
            if other['base'] == g['base'] and key != dest:
                refs.append(f'<a href="#{dest}">{dest} · {escape(other["title"])}</a>')
        if teacher:
            refs.append(f'<a href="sources.html#{g["page"]["id"]}">查原件与课标</a>')
        qs = ''.join(GEO['exercise'](key, q, teacher, clauses) for q in g['qs'])
        related = f'<div class="links"><b>对读</b>{"".join(refs)}</div>' if refs else ''
        cards.append(f'<article id="{key}" hidden><header>{key}　{escape(g["publication"])}　{label}</header>'
                     f'<h2>{title}</h2><p class="note">{escape(g["note"])}</p>{qs}'
                     f'{related}</article>')
    return render('workbook.html.in', cards='\n'.join(cards), choices=''.join(choices),
                  role='教师' if teacher else '学生',
                  heading=escape(heading), course=escape(course), activity=escape(activity),
                  activity_title=escape(activity_title), release=escape(release),
                  links=f'<a href="sources.html">核对原件</a><a href="{escape(student)}">学生卷</a>' if teacher else '',
                  check='<button id="check">核对本组</button>' if teacher else '')


def sources(groups, proofs):
    cards = []
    for g in groups:
        if not g['printed']:
            continue
        code, p = g['anchor'], g['page']
        proof, web = proofs[code], proofs[g['base']]
        intro = [link(g['href'], '查印刷页'), link(web['reference'], '机构原文')]
        if code == 'V038':
            intro.append(link(p['reader'], '报社同题正文'))
        if code in ('V040A', 'V040B'):
            intro.append(link(proof['support']['url'], '核对航次背景'))
        intro.append(link(p['standard_reference'], p['section'] + ' · 课标第19页'))
        desc = proof['reason'] + proof.get('comparison', '')
        cards.append(f'<article id="{code}"><header>{code}　{escape(g["publication"])}</header>'
                     f'<h2>{escape(g["title"])}</h2><p>{escape(p["location"])}</p>'
                     f'<p class="note">{escape(desc)}</p><p>原登记 {g["base"]}　{escape(web["original"]["locator"])}</p>'
                     f'<div class="links">{"".join(intro)}<a href="index.html#{code}">做印本题</a>'
                     f'<a href="index.html#{g["base"]}-web">做网页题</a></div></article>')
    return render('sources.html.in', cards='\n'.join(cards))


def documents():
    groups, clauses, proofs, gaps = prepare()
    files = tables(groups, gaps)
    for path, teacher in [('', True), ('student/', False)]:
        files[path + 'index.html'] = workbook(groups, clauses, teacher)
        files[path + 'survey.html'] = (HERE / 'survey.html').read_bytes()
        files[path + 'reader.css'] = (HERE / 'reader.css').read_bytes()
    files['sources.html'] = sources(groups, proofs)
    for name in ('marine.json', 'stations.json', 'pages.json'):
        files['teacher/' + name] = (HERE / name).read_bytes()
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
            raise ValueError('Workbook differs from current curriculum or evidence')
    if any((HERE / name).read_bytes() != files[name] for name in TABLES):
        raise ValueError('Published tables differ from the workbook')
    print('R781 OK · five printed readings, three institutional pages, 16 questions')


if __name__ == '__main__':
    main()
