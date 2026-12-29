"""Build the offline teacher guide from checked registrations, examples and sources."""
import argparse
from collections import Counter, defaultdict
from hashlib import sha256
import json
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

import english
import physics
from field import CONTENT, HERE, read, require, rows, validate
from review import reviewed


def math_card(originals, links):
    audit = read(HERE.parent / 'R754/ratio.json')
    url = audit['sources'][0]['url']
    require(audit['id'] == 'V109' and audit['printed'] is None and audit['pdf'] is None
            and not audit['counts_as_original_page'] and len(audit['sources']) == 4, audit['id'])
    if originals:
        for i, source in enumerate(audit['sources']):
            raw = (originals / f'ratio{i}.html').read_bytes()
            require(sha256(raw).hexdigest() == source['sha256'], source['url'])
            if i == 0:
                graph = json.loads(raw.split(b'<script type="application/ld+json">')[1]
                                   .split(b'</script>')[0])['@graph']
                require(graph[0]['url'] == url and 'WebPage' in graph[0]['@type']
                        and all('pagination' not in item for item in graph)
                        and b'<h3>The 3-Step Method</h3>' in raw
                        and b'<h3>Example: The Plaster Mix</h3>' in raw, 'V109 原站')
    data = read(CONTENT / 'subjects/math.json')
    key = 'math.ratio-allocation'
    topic = next(t for t in data['topics'] if t['id'] == key)
    pair = [key + '.q3', key + '.q4']
    entries = {i:e.get('diagnostic_questions', []) for i,e in enumerate(topic['editions'])
               if e['reference'] == url}
    require(entries == {1:[], 7:pair, 8:pair} and topic['grade'] == 6, entries)
    bank = {q['id']:q for q in data['questions'] if q['topic'] == key and not q.get('preview')}
    base, transfer = (bank[q] for q in pair)
    require(not base.get('transfer') and base['value'] == 45 / (2+3+4) * 3
            and transfer['transfer'] and transfer['options'][transfer['correct']]
            == '先用 72÷(5＋4)×5 求分得票数，再加 2', pair)
    return dict(id='V109', subject='数学', grade=6, title=topic['title'], status='网页无固定页码',
                summary='同一篇读物登记三次，两处选练共用一组题。原站按小标题定位。',
                pages=[
                    dict(label='Ratio Sharing · The 3-Step Method',
                         url=url+'#:~:text=The%203%2DStep%20Method',
                         note='加总份数，再求每份量。45 张标记卡按 2∶3∶4 分，蓝卡占 3 份，共 15 张。'),
                    dict(label='Ratio Sharing · Example: The Plaster Mix',
                         url=url+'#:~:text=Example%3A%20The%20Plaster%20Mix',
                         note='原文给出三项配比。迁移题改用入场券，先分 72 张，队员组分到 40 张，再加另送的 2 张。')
                ], links=links['V109'])


def english_cards(links):
    for row in rows('english.csv'):
        pages = []
        if row['对读页']:
            for n, url in zip(row['对读页'].split('、'), row['对读书影'].split(), strict=True):
                pages.append(dict(label=f'人教 PEP 六年级下册 · 部分步骤 · 印刷第{n}页',
                                  url=url, note='仅用于对读，整项活动尚未定位。'))
        if row['初始目录登记']:
            pages.append(dict(label='目录汇编 · '+row['初始目录定位'],
                              url='https://www.yeyulingfeng.com/a/1496274.html',
                              note='目录只能定位单元，不能据此填写活动页码。'))
        for i, url in enumerate(row['试教项目登记'].split(), 1):
            pages.append(dict(label=f'试教配套登记 {i}', url=url, note='项目登记可查题号，尚缺同版教材正文。'))
        if not row['对读页']:
            pages.append(dict(label='六年级下册 · 版本样本', url='https://www.yeyulingfeng.com/a/1392731.html',
                              note='用于辨认版本，样本未展示完整活动。'))
        summary = row['可示范的步骤'] + row['证据限度']
        if row['主年级'] != '6':
            summary += f"此处按六年级活动查找，主库知识点列在{row['主年级']}年级。"
        yield dict(id=row['组号'], subject='英语', grade=6, title=row['知识点'], summary=summary,
                   status='整项待核', pages=pages, links=links[row['组号']])


def stem_pages():
    docs = read(HERE / 'documents.json')
    leaves = {(r['文件'], r['PDF页']):r for r in rows('pages.csv')}
    groups = defaultdict(dict)
    numbered = set()
    for row in rows('physics.csv'):
        tid, url = row['知识点编号'], row['整册对应页']
        book = '人教版物理'+row['册次']
        if row['订正'] == '页序和公式出处':
            formula = url.partition('#')[0] + '#page=53'
            groups[tid][formula] = dict(label=book+' · 单摆公式 · 印刷第48页（PDF 第53页）',
                                        url=formula, note='图2.4-4下方给出小角度条件下的单摆周期公式。')
            numbered.add(tid)
        if row['印刷页']:
            numbered.add(tid)
            loc = '印刷第'+row['印刷页']+'页'
        else:
            loc = '书中页序第'+row['书中页序']+'页'
        groups[tid][url] = dict(label=f"{book} · {loc}（PDF 第{row['PDF页']}页）",
                                url=url, note=row['原页说明'])
    for entry in rows('entries.csv'):
        tid, key = entry['知识点编号'], entry['文件']
        for n in entry['文件页序'].split():
            row = leaves[key,n]
            url = docs[key]['url']+'#page='+n
            if row['印刷页']:
                numbered.add(tid)
                loc = '印刷第'+row['印刷页']+'页' if key != 'd31' else '报纸第02版'
            else:
                loc = '未见印刷页码'
            label = f"{docs[key]['title']} · {row['标签']} · {loc}（PDF 第{n}页）"
            groups[tid][url] = dict(label=label, url=url, note=row['核对依据'])
    return groups, numbered


def build(originals):
    english.check()
    physics.verify()
    topics, links = reviewed(validate())
    groups, numbered = stem_pages()
    first = 'physics.check-small-angle-pendulum-conditions-and-compare-period-by-length-and-gravity'
    cards = []
    require(set(groups) == topics.keys(), '条目与原页')
    for i, tid in enumerate(sorted(groups, key=lambda k:(k != first, k)), 1):
        t = topics[tid]
        status = '按书中页序' if t['subject'] == '物理' else '按文件定位'
        cards.append(dict(id=f'K{i:03}', subject=t['subject'], title=t['title'], grade=t['grade'],
                          summary=t['goal'], status='有印刷页' if tid in numbered else status,
                          pages=list(groups[tid].values()), links=links[tid]))
    cards.append(math_card(originals, links))
    cards.extend(english_cards(links))
    require(len(cards) == len({c['id'] for c in cards}) == 107, '查证条目')
    for c in cards:
        require(c['pages'] and len(c['pages']) == len({p['url'] for p in c['pages']})
                and all(p['url'].startswith('https://') and p['note'] for p in c['pages']), c['id'])
    print(dict(Counter(c['status'] for c in cards)))
    template = (HERE / 'reader.html').read_text(encoding='utf-8')
    require(template.count('@@DATA@@') == 1, '查证页模板')
    data = json.dumps(cards, ensure_ascii=False, separators=(',', ':')).replace('<', r'\u003c')
    return template.replace('@@DATA@@', data).encode()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--ratio-originals', type=Path)
    parser.add_argument('--write', action='store_true')
    args = parser.parse_args()
    html = build(args.ratio_originals)
    output = HERE / 'Knowhow-R814.zip'
    if args.write:
        with ZipFile(output, 'w') as archive:
            page = ZipInfo('index.html')
            page.create_system = 3
            page.external_attr = 0o100644 << 16
            archive.writestr(page, html, compress_type=ZIP_DEFLATED, compresslevel=9)
    with ZipFile(output) as archive:
        require(archive.namelist() == ['index.html'] and archive.read('index.html') == html, output)
    print(output.name, sha256(output.read_bytes()).hexdigest())
