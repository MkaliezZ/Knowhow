"""Resolve unresolved web and classroom sources without changing their editions or exercises."""
import argparse
import csv
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
CONTENT = HERE.parents[1] / 'content'
DEST = CONTENT / 'textbooks/reference-notes.json'
PEP = 'https://www.pep.com.cn/xw/zt/hd/12/xjcjs/xx/202409/t20240920_1995564.html'
LIST = 'https://edu.sh.gov.cn/cmsres/01/01986684fade49c686fcdda5df80cc19/55ec0fda59666ffb41a32c54c646f01b.pdf'
UNL = 'https://mathbooks.unl.edu/Calculus/'


def load(path):
    return json.loads(path.read_bytes())


def require(ok, detail):
    if not ok:
        raise ValueError(detail)


def link(label, url):
    return dict(label=label, url=url)


def english(row, sample):
    pages = row['对读书影'].split()
    text = row['可示范的步骤'] + row['证据限度']
    if row['主年级'] != '6':
        text += '按六年级活动查证，知识点主年级为七年级。'
    links = []
    if pages:
        numbers = row['对读页'].split('、')
        require(len(numbers) == len(pages), row['组号'])
        for n, url in zip(numbers, pages):
            require(url == sample[f'B{n}']['url'], row['组号'])
            links.append(link(f'部分步骤 · 样本实印第 {n} 页', url))
    else:
        links.append(link('样本 · 仅见部分内容', sample['S0']['url']))
    links += [link('教材目录第 5 页 · 吴欣主编', LIST+'#page=5'),
              link('人教社 · 册次与单元安排', PEP)]
    title = '六下英语 · 整项页码待核'
    return title, '核对已公开样本。' + text, links


def mathematics(code, url):
    if code == 'V109':
        return ('按比分配 · 网页无固定页码',
                '原文按小标题定位。引用时从 Ratio Sharing 打开 Cite This Page，单独打开引用工具可能显示上次查过的文章。',
                [link('分配步骤 · The 3-Step Method', url+'#:~:text=The%203%2DStep%20Method'),
                 link('三项配比 · The Plaster Mix', url+'#:~:text=Example%3A%20The%20Plaster%20Mix')])
    require(code == 'V111' and url == UNL+'sec-6-4-mass.html#sec-6-4-mass-7-7', code)
    return ('连续质量分布的质心 · 同版印刷页待核',
            '书名页日期为 2024 年 10 月 18 日，版权页标明 2019 版。第 6.4.4 节用一阶矩除以总质量。前言提到按需印刷，网页未列此式的印刷页。',
            [link('第 6.4.4 节 · 质心公式', url), link('书名页', UNL+'frontmatter.html'),
             link('版权页 · 2019 版', UNL+'frontmatter-2.html'), link('前言 · 按需印刷', UNL+'frontmatter-4.html')])


def build():
    previous = HERE.parent
    priorities = load(previous / 'R749/priority.json')
    with (previous / 'R814/english.csv').open(encoding='utf-8-sig', newline='') as source:
        rows = {r['组号']: r for r in csv.DictReader(source)}
    math = {m['id']:m for m in load(previous / 'R741/math.json')}
    tasks = priorities['items'] + [math['V111']]
    keys = {item['topic'] for item in tasks}
    bank, questions = {}, set()
    for filename in ('curriculum', 'subjects/english-primary', 'subjects/math'):
        book = load(CONTENT / (filename+'.json'))
        bank.update((t['id'], t) for t in book['topics'] if t['id'] in keys)
        questions.update((q['id'], q['topic'], bool(q.get('transfer')))
                         for q in book['questions'] if q['topic'] in keys and not q.get('preview'))
    notes = {}
    for item in tasks:
        code, tid = item['id'], item['topic']
        topic = bank[tid]
        entries = [(i, e) for i, e in enumerate(topic['editions'])
                   if (e['name'], e['volume']) == (item['edition'], item['volume'])]
        if code in rows:
            r = rows[code]
            require((r['知识点编号'], r['知识点']) == (tid, topic['title']) and not r['整项印刷页'], code)
            pair = item['questions'] if not r['对读基础题'] else [r['对读基础题'], r['对读迁移题']]
            title, note, links = english(r, priorities['sources'])
        else:
            record = math[code]['entries'][0]
            pair = record['questions']
            title, note, links = mathematics(code, record['reference'])
        require(len(pair) == 2 and any(e.get('diagnostic_questions') == pair for _, e in entries)
                and all((qid, tid, bool(n)) in questions for n, qid in enumerate(pair)), code)
        # Some exercises have a separate, unlinked registration. Bind the note to its source.
        candidates = [(i,e) for i,e in entries if e.get('reference')]
        i, e = next(((i,e) for i,e in candidates if e.get('diagnostic_questions') == pair), candidates[0])
        if code not in rows:
            require(e['reference'] == record['reference'], code)
        require(item['printed'] is None and tid not in notes, code)
        notes[tid] = dict(id=code, title=title, note=note, links=links, index=i, previous=e)
    require(len(notes) == 22 and len(rows) == 20 and
            {v['id'] for v in notes.values()} == {'V109', 'V111', *(f'V{i}' for i in range(224,244))},
            '查证范围')
    return notes


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    args = parser.parse_args()
    notes = build()
    output = (json.dumps(notes, ensure_ascii=False, indent=2)+'\n').encode()
    if args.write:
        DEST.write_bytes(output)
    require(DEST.read_bytes() == output, DEST)
    print('R815 · 原 21 项及 V111 的查证说明、登记和题号核对通过。')
