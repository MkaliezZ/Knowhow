"""Check the R747 science concordance and rebuild its offline teacher workbook."""
import argparse
import csv
from html import escape as esc
import io
import json
from pathlib import Path
import re
import runpy
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
OLD = HERE.parent / 'R745/science'
PACK = HERE / 'Knowhow-R747-handoff.zip'
RENDER = runpy.run_path(str(OLD / 'build.py'))
link, question = RENDER['link'], RENDER['question']


def read(name):
    return json.loads((HERE / name).read_bytes())


def index(name):
    rows = read(name + '.json')
    result = {r['id']: r for r in rows}
    if len(rows) != len(result):
        raise ValueError(f'Duplicate key in {name}')
    return result


def records():
    archive = runpy.run_path(str(ROOT / 'tests/r761_placements.py'))
    before_r792 = archive['before_r792']
    data = read(ROOT / 'content/subjects/science.json')
    topics = {t['id']: t for t in data['topics']}
    bank = archive['before_r792_bank']({q['id']: q for q in data['questions']})
    live = read(ROOT / 'content/standards/science.json')
    old = index('../R745/science/alternates')
    edits, changes = index('placements'), index('mappings')
    books, clauses, standards = index('books'), index('clauses'), index('standards')
    expected = [f'V{i}' for i in range(147, 178)]
    if not all(list(d) == expected for d in (old, books, clauses, standards)):
        raise ValueError('Expected exactly V147–V177 in order')
    for code, selection in old.items():
        book, pair, original = books[code], clauses[code], standards[code]
        key = selection['topic']
        topic = topics[key]
        entry = selection['edition'].copy()
        ids = entry['diagnostic_questions']
        if code in edits:
            edit = edits[code]
            if edit['topic'] != key or edit['questions'] != ids or not edit['before'].items() <= entry.items():
                raise ValueError(f'{code} original placement changed')
            entry.update(edit['after'])
        source, = [e for e in before_r792(topic) if (e['name'], e['volume']) ==
                   (original['edition'], original['volume'])]
        target = changes.get(code, selection)
        clause, = [c for c in live[pair['standard']] if c['section'] == pair['section']]
        questions = [bank[q] for q in ids]
        if not (original['topic'] == pair['topic'] == key
                and original['topic_grade'] == topic['grade'] == pair['topic_grade']
                and source['grade'] == original['grade'] and source['reference'] == original['url']
                and f"印刷第{original['printed']}页" in source['location']
                and not source.get('diagnostic_questions')
                and topic['editions'].count(entry) == 1
                and (book['edition'], book['volume'], book['grade']) ==
                    (entry['name'], entry['volume'], entry['grade'])
                and book['grade'] == pair['grade']
                and entry['reference'] == book.get('original_reference', book['url'])
                and re.search(rf"印刷第\s*{book['printed']}(?!\d)", entry['location'])
                and (code not in edits or entry['location'].startswith(f"印刷第{book['printed']}页"))
                and target['section'] == pair['section'] and target['standard'] == pair['standard']
                and key in clause['topics'] and pair['url'] == clause['reference']
                and ids == pair['questions'] and set(ids) <= set(clause['questions'])
                and all(q['topic'] == key for q in questions)
                and [q['transfer'] for q in questions] == [False, True]):
            raise ValueError(f'{code} source, placement or question mismatch')
        yield topic, entry, book, pair, original, questions


def page(p):
    return f"第{p['printed']}页"


def file_page(p):
    return f"PDF 第{p['pdf']}页" if 'pdf' in p else f"平台第{p['image']}图"


def book_link(p):
    return link(p['url'], page(p)) + '（' + file_page(p) + '）'


def html_row(topic, entry, book, pair, standard, qs):
    code = book['id']
    main = topic['grade']
    grade = book['grade']
    added = ''.join(f'<p>另见 {book_link(p)}　{esc(p["seen"])}</p>' for p in book.get('support', []))
    previous = ' · '.join(book_link(v) for v in standard['previous'])
    further = ''.join(f'<p>{link(v["url"], page(v))}　{esc(v["locator"])}。{esc(v["summary"])}</p>'
                      for v in standard.get('additional', []))
    versions = ' · '.join(link(v['url'], f"平台第{v['image']}图") for v in book.get('front', []))
    note = {
        'V170': '迁移题按资料卡的三条文字线索判断。图例内容已写在题中，基础题的 A、B 示意图仅用于基础题。',
        'V172': '配套资料卡（据教材整理）　按体积估算，氮气约占空气的 78%，氧气约占 21%，其余气体合计约占 1%。'
    }.get(code, '')
    return f'''<article id="{code}" data-year="{grade}" data-main="{main}">
<header><a href="#{code}">{code}</a><h2>{esc(topic['title'])}</h2>
<span>教材 {grade} 年级　主年级 {main}　建议复习 {max(main, grade)} 年级</span></header>
<div class="sources"><section><h3>教材原页</h3>
<b>{esc(entry['name'])} · {esc(entry['volume'])}</b>
<p>{book_link(book)}　{link(entry['reader'], '整册入口')}</p><p>{esc(book['seen'])}</p>{added}</section>
<section><h3>两题共同对应的课标</h3>
{link(pair['url'], pair['locator'])}
<p>{esc(pair['summary'])}</p><p>{esc(pair['boundary'])}</p></section>
<section><h3>原课标入口 · {standard['grade']} 年级登记</h3>
{link(standard['url'], standard['locator'])}
<p>{esc(standard['summary'])}</p><small>2022 年版对照　{previous}</small>
<small>{esc(standard['difference'])}</small></section></div>
<details><summary>查看基础题、迁移题与原页依据</summary>
<p>{esc(entry['chapter'])}</p><small>{esc(book['cover'])} {versions}</small>
{further}{f'<p class="note">{note}</p>' if note else ''}
<div class="pair">{''.join(f'<div>{question(q)}<p class="scope">考查范围　{esc(pair[k])}</p></div>' for q,k in zip(qs, ('basic','transfer')))}</div>
</details></article>'''


def moon_lesson(template):
    """Keep the separate Grade 5 activity out of the 31-pair table and count."""
    note = read('moon.json')
    source, original = note['textbook_source'], note['original']
    bank = {q['id']: q for q in read(ROOT / 'content/subjects/science.json')['questions']}
    basic, transfer = (bank[q] for q in note['questions'])
    if basic['transfer'] or not transfer['transfer'] or not all(
            q['topic'] == note['topic'] for q in (basic, transfer)):
        raise ValueError('V188 classroom analogy changed')
    style = template[template.index('<style>'):template.index('</style>') + len('</style>')]
    return f'''<!doctype html>
<html lang="zh-CN"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{esc(note['title'])} · 教师补充选练</title>
{style}
<main><a href="index.html">返回 31 组科学对照</a>
<h1>{esc(note['title'])}</h1>
<p class="note">{esc(note['use'])}</p>
<p><b>二下</b>　{book_link(original)}　{esc(original['locator'])}</p>
<p><b>五上</b>　{book_link(source)}　{esc(source['locator'])}</p>
<small>{esc(source['name'])}　{esc(source['boundary'])}</small>
<p>{link(note['standard_source']['url'], note['section'])}</p>
<p>{esc(note['activity'])}</p>
<div class="pair">{question(basic)}{question(transfer)}</div>
<p class="scope">{esc(note['registration_note'])}</p>
</main></html>'''.encode()


def documents():
    out = io.StringIO(newline='')
    writer = csv.writer(out, lineterminator='\n')
    writer.writerow(['组号','知识点','教材年级','主年级','建议复习年级','教材版本','册次','教材印刷页','文件位置',
                     '原页','原页所见','补充印刷页','补充文件位置','补充原页','补充依据','版本核查','两题共同课标',
                     '共同课标书影','考查范围','基础题号','基础题依据','迁移题号','迁移题依据','原入口登记年级',
                     '原入口课标','原入口书影','2022年版印刷页','2022年版文件页','2022年版原件','修订对照','知识点ID'])
    rows = []
    for item in records():
        t, e, b, p, s, qs = item
        rows.append(html_row(*item))
        extra, prior = b.get('support', []), s['previous']
        writer.writerow([b['id'],t['title'],b['grade'],t['grade'],max(b['grade'],t['grade']),b['edition'],
                         b['volume'],b['printed'],file_page(b),b['url'],b['seen'],
                         '、'.join(str(v['printed']) for v in extra),'、'.join(map(file_page,extra)),
                         '\n'.join(v['url'] for v in extra),'\n'.join(v['seen'] for v in extra),b['cover'],
                         p['locator'],p['url'],p['boundary'],qs[0]['id'],p['basic'],qs[1]['id'],p['transfer'],
                         s['grade'],s['locator'],s['url'],'、'.join(str(v['printed']) for v in prior),
                         '、'.join(str(v['pdf']) for v in prior),'\n'.join(v['url'] for v in prior),s['difference'],t['id']])
    template = (HERE / 'teacher.html.in').read_text(encoding='utf-8')
    if template.count('<!--ROWS-->') != 1:
        raise ValueError('Expected one placeholder')
    return {'index.html': template.replace('<!--ROWS-->', '\n'.join(rows)).encode(),
            'review.csv': out.getvalue().encode('utf-8-sig'),
            'moon.html': moon_lesson(template),
            **{name+'.json': (HERE / (name+'.json')).read_bytes()
               for name in ('books', 'clauses', 'standards', 'placements', 'mappings', 'corrections', 'moon')}}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    files = documents()
    if parser.parse_args().write:
        (HERE / 'review.csv').write_bytes(files['review.csv'])
        with ZipFile(PACK, 'w') as z:
            for name in sorted(files):
                member = ZipInfo(name)
                member.create_system = 3
                member.external_attr = 0o100644 << 16
                z.writestr(member, files[name], compress_type=ZIP_DEFLATED)
    with ZipFile(PACK) as z:
        if z.namelist() != sorted(files) or any(z.read(n) != f for n, f in files.items()):
            raise ValueError('Workbook content is stale')
    if (HERE / 'review.csv').read_bytes() != files['review.csv']:
        raise ValueError('Public table is stale')
    print('R747 OK · 31 science pairs, 62 questions, textbook and standards references')


if __name__ == '__main__':
    main()
