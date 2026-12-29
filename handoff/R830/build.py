"""Build or verify the five R830 evidence records and the offline reader."""
import argparse
from base64 import b64encode
from hashlib import sha256
from html import escape
import json
from pathlib import Path
from runpy import run_path
from string import Template
import xml.etree.ElementTree as ET
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
previous = run_path(str(HERE.parent / 'R829/build.py'))
BASE = previous['OUT']
check, dump, read_table = (previous[k] for k in ('check', 'dump', 'read_table'))
OUT = HERE / 'Knowhow-R830.zip'
CHAPTER = 'review-r830.html'
TITLES = {'alphabet': '字母次序', 'gear': '自行车传动', 'hello': '问候与姓名',
          'objects': '物品与颜色', 'doors': '图书馆门牌'}


def chapter(data, records):
    links, articles = [], []
    for tid, entry in data['review'].items():
        slug = entry['slug']
        title = TITLES[slug]
        links.append(f'<a href="#{slug}">{title}</a>')
        record = records[tid]
        activity = entry['activity']
        image = ''
        if 'image' in entry:
            svg = (HERE / entry['image']).read_bytes()
            alt = ET.fromstring(svg).findtext('{http://www.w3.org/2000/svg}desc')
            image = f'<img src="data:image/svg+xml;base64,{b64encode(svg).decode()}" alt="{escape(alt)}">'
        refs = []
        for page in record['pages']:
            ref = escape(page['原件链接'])
            refs.append(f'<li>{escape(page["核对结果"])}<br><a href="{ref}">{escape(page["原页"])}</a></li>')
        history = ''
        if 'historical' in entry:
            old = data['ru-2011'][0]
            history = f'<p><strong>旧版部分目标</strong>　{escape(old["outcome"])}仅供{escape(old["edition"])}使用。</p>'
        questions = []
        for q in record['questions']:
            options = '　'.join(k + '. ' + q[k] for k in 'ABCD' if q[k])
            questions.append(f'<li>{escape(q["题干"])}<br>{escape(options)}'
                             f'<p><strong>{q["正确选项"]}</strong>　{escape(q["判断依据"])}</p></li>')
        articles.append(f'''<article id="{slug}">
<small>原任务 · {record["学科"]} · {record["主年级"]} 年级 · 暂缓登记</small>
<h2>{title}</h2>
<p>{escape(entry["reason"])}</p>{history}
<aside><strong>另编练习 · {escape(activity["level"])}</strong>
<p>{escape(activity["prompt"])}</p>{image}
<details><summary>参考答案</summary><p>{escape(activity["answer"])}</p></details></aside>
<details><summary>原题与判断依据</summary><ol>{"".join(questions)}</ol></details>
<details><summary>查阅原页</summary><ol>{"".join(refs)}</ol></details>
<a href="#top">返回目录</a>
</article>''')
    page = Template((HERE / 'page.html').read_text(encoding='utf-8'))
    return page.substitute(links='\n'.join(links), articles='\n'.join(articles)).encode()


def reports(files, data):
    review = data['review']
    pending = read_table(files, '暂缓')
    scope = {r['原任务编号'] for r in pending if r['类型'] == '依据不足'}
    check(scope == review.keys() and len(scope) == 5, 'R830 scope')
    records = {}
    decisions, questions, pages, historical = [], [], [], []
    for r in pending:
        tid = r['原任务编号']
        if tid not in scope:
            continue
        e = review[tid]
        r['暂缓原因'] = e['reason']
        row = {k: r[k] for k in ('学科', '主年级', '原任务编号', '原任务')}
        evidence = []
        for code in e['checks']:
            key, printed, pdf, note = data['_checks'][code]
            source = data['_sources'][key]
            label = f'第{printed}页' if isinstance(printed, int) else printed
            evidence.append({**row, '原页': f'{source["label"]} · {label}（PDF第{pdf}页）',
                             '核对结果': note, '原件链接': f'{source["url"]}#page={pdf}',
                             'SHA-256': source['sha256']})
        pages.extend(evidence)
        records[tid] = {**row, 'pages': evidence, 'questions': []}
        if 'historical' in e:
            _, key, n = e['historical'].split('/')
            old = data[key][int(n)]
            check(old['topics'] == [tid] and not old['questions'], 'Historical scope')
            historical.append({**row, '旧版对照编号': e['historical'], '仅适用教材': old['edition'],
                               '课标': data['_sources'][key]['label'], '条目': old['section'],
                               '部分目标': old['outcome'], '原题登记数': 0,
                               '原页': data['_sources'][key]['url'] + '#page=' + old['pdf_pages']})
    for r in read_table(files, '六项复核'):
        tid = r['原任务编号']
        if tid in scope:
            e = review[tid]
            a, b = e['judgements']
            decisions.append({**r, '适用范围与限制': e['reason'], '基础题核对': a, '迁移题核对': b,
                              '另编练习适用范围': e['activity']['level'], '离线页': CHAPTER+'#'+e['slug']})
    for r in read_table(files, '六项逐题'):
        tid = r['原任务编号']
        if tid in scope:
            e = review[tid]
            r['适用范围与限制'] = e['reason']
            r['判断依据'] = e['judgements'][int(r['题型'] == '迁移题')]
            records[tid]['questions'].append(r)
            questions.append(r)
    check(len(decisions) == 5 and len(questions) == 10 and len(historical) == 1, 'Report size')
    files[CHAPTER] = chapter(data, records)
    return {'review': ('五项复核', decisions), 'questions': ('五项逐题', questions),
            'sources': ('五项补充原页', pages), 'historical': ('旧版目标对照', historical),
            'pending': ('暂缓', pending)}


def reader(page, data):
    def literal(obj):
        return json.dumps(obj, ensure_ascii=False, separators=(',', ':')).replace('<', r'\u003c').encode()

    marker = b'\nmountReviewedConcepts('
    before, call, args = page.partition(marker)
    old = literal(json.loads(previous['AUDIT'].read_bytes()))
    check(call and args.count(old) == 1 and before.endswith((ROOT / 'ui/review.js').read_bytes()),
          'Unexpected R829 reader')
    version = 'R829 · 离线版'.encode()
    check(before.count(version) == 1, 'Reader version')
    header = f'R830 · 离线版　<a href="{CHAPTER}" target="_blank" rel="noopener">五项复核与练习</a>'
    return (before.replace(version, header.encode()) + b'\n' + (ROOT / 'ui/recheck.js').read_bytes() +
            call + args.replace(old, b'withRecheck(' + old + b', ' + literal(data) + b')'))


def build(write):
    def save(name, raw):
        path = HERE / name
        if write:
            path.write_bytes(raw)
        check(path.read_bytes() == raw, name)

    check(sha256(BASE.read_bytes()).hexdigest() ==
          '252004af3f9bf182c4b801e1fb6ba01cd1c942032f1878cb2e49e25f6a17fae5', BASE)
    data = json.loads((ROOT / 'content/standards/r830.json').read_bytes())
    with ZipFile(BASE) as archive:
        files = {n: archive.read(n) for n in archive.namelist()}
    files['index.html'] = reader(files['index.html'], data)
    for name, (label, rows) in reports(files, data).items():
        raw = dump(rows)
        save(name + '.csv', raw)
        files['核验/' + label + '.csv'] = raw
    save(CHAPTER, files[CHAPTER])
    if write:
        with ZipFile(OUT, 'w') as archive:
            for name, raw in files.items():
                info = ZipInfo(name)
                info.create_system = 3
                info.external_attr = 0o100644 << 16
                archive.writestr(info, raw, compress_type=ZIP_DEFLATED, compresslevel=8)
    with ZipFile(OUT) as archive:
        check(list(files) == archive.namelist(), 'ZIP members')
        for name, raw in files.items():
            check(archive.read(name) == raw, name)
    digest = sha256(OUT.read_bytes()).hexdigest()
    save('SHA256SUMS.txt', f'{digest}  {OUT.name}\n'.encode())
    print(OUT.name, len(files), 'files', digest)


if __name__ == '__main__':
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('--write', action='store_true')
    build(cli.parse_args().write)
