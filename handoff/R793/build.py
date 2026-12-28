"""Build or verify the offline IT reader, preserving every fixed-page placement."""
import argparse
from collections import defaultdict
import csv
import io
import json
from pathlib import Path
import re
from runpy import run_path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo


HERE = Path(__file__).resolve().parent
PACK = HERE / 'Knowhow-R793-handoff.zip'
PAGES = HERE.parents[1] / 'content/textbooks/it-pages.json'
TABLES = ('review.csv', 'readings.csv', 'standards.csv')
SOURCES = ('books.csv', 'folios.csv', 'contents.csv')
PREV = run_path(str(HERE.parent / 'R791/build.py'))
BASE, READER, LOC = PREV['BASE'], PREV['READER'], PREV['PREV']
read, sheet = BASE['read'], BASE['sheet']
TITLE = '信息科技原页选练'


def placement(entry, pages):
    ref = entry['reference']
    image = re.search(r'/transcode/image/(\d+)\.jpg$', ref)
    if image:
        page = pages[ref]
        printed, leaf, url = page['printed'], page['pdf'], page['url']
        if (not printed or bool(leaf) != bool(url)
                or (url and not (url.startswith('https://') and url.endswith(f'#page={leaf}')))):
            raise ValueError(f'书影页码或整册链接不符 {ref}')
        return printed, leaf, int(image[1]), url
    pdf = re.search(r'#page=(\d+)$', ref)
    if not pdf:
        return None  # Catalogues and unpaginated web lessons have no fixed-page selector.
    loc = entry['location']
    leaf = int(pdf[1])
    note = re.search(r'PDF\s*(?:文件)?第\s*(\d+)\s*页', loc)
    folio = re.match(r'印刷第\s*(\d+)\s*页', loc)
    if not note or int(note[1]) != leaf or (not folio and '无印刷页' not in loc):
        raise ValueError(f'PDF 定位不符 {ref}')
    return int(folio[1]) if folio else None, leaf, None, ref


def select(pages):
    aliases = {r['topic']: r['id'] for r in read(HERE.parent / 'R789/remaining.json')
               if r['subject'] == '信息科技'}
    pairs = defaultdict(list)
    bank, rules, seen = {}, {}, set()
    for stem in ('information-technology', 'information-technology-senior'):
        topics, questions, standards = BASE['curriculum'](stem)
        bank.update(questions)
        rules.update(standards)
        for key, topic in topics.items():
            for index, book in enumerate(topic['editions']):
                ids = book.get('diagnostic_questions')
                if not ids or not book.get('chapter') or not book.get('unit'):
                    continue
                where = placement(book, pages)
                if where is None:
                    continue
                printed, pdf, image, url = where
                if image:
                    seen.add(book['reference'])
                if (topic['subject'] != '信息科技' or [bool(bank[q].get('transfer')) for q in ids] != [False, True]
                        or any(bank[q]['topic'] != key for q in ids)):
                    raise ValueError(f'题目归属或次序错误 {key} / {index}')
                grade = book.get('grade', topic['grade'])
                grade, end = book.get('grade_range', (grade, grade))
                comparison = pages.get(book['reference'], {}).get('note', '')
                label = LOC['locator'](printed, pdf, image, None)
                if '未印页码' in comparison:
                    label = label.replace('印刷第', '目录列第')
                row = dict(book, topic=key, index=index, title=topic['title'], topic_grade=topic['grade'],
                           comparison=comparison,
                           grade=grade, end=end, printed=printed, pdf=pdf, image=image, url=url,
                           page=label, alias=aliases.get(key, ''))
                pairs[tuple(ids)].append(row)
    if len(seen) != 427 or len(pairs) != 533 or sum(map(len, pairs.values())) != 872:
        raise ValueError('配题原页登记数量不符')
    return pairs, bank, rules


def order(r):
    return (r['grade'], r['volume'], r['name'], r['printed'] or 0, r['pdf'] or 0, r['topic'],
            -len(r['chapter']), -len(r['location']), r['index'])


def level(r):
    return str(r['grade']) if r['grade'] == r['end'] else f"{r['grade']}–{r['end']}"


def collect():
    pairs, bank, rules = select(read(PAGES))
    groups = []
    rows = [['题组', '是否主入口', '学科', '教材', '册次', '用书年级', '知识点主年级', '知识点编号',
             '知识点', '登记索引', '单元', '章节', '印刷页', 'PDF 页', '国家平台图号', '原页说明',
             '原书影', '整册对应页', '基础题', '迁移题', '同点待核号', '配题原件']]
    ordered = sorted((sorted(entries, key=order) for entries in pairs.values()), key=lambda a: order(a[0]))
    for i, entries in enumerate(ordered, 1):
        code = f'IT{i:03d}'
        first = entries[0]
        ids = first['diagnostic_questions']
        readings, places = [], {}
        for r in entries:
            ref = r['reference']
            rows.append([code, '是' if not readings else '否', '信息科技', r['name'], r['volume'],
                         level(r), r['topic_grade'], r['topic'], r['title'], r['index'], r['unit'], r['chapter'],
                         r['printed'], r['pdf'], r['image'], r['location'], ref if r['image'] else '', r['url'],
                         *ids, r['alias'], ref])
            # A second book may use exactly the same two tasks. Preserve its page and grade.
            site = (r['name'], r['volume'], ref, r['grade'], r['end'])
            places.setdefault(site, dict(volume=r['volume'] + ' · ' + r['name'], page=r['page'],
                                         grade=r['grade'], end=r['end'], unit=r['unit'], chapter=r['chapter'],
                                         pos=len(readings)))
            links = []
            if r['image'] and r['url']:
                links.append(dict(label=f"整册 PDF 第 {r['pdf']} 页", url=r['url']))
            if r.get('reader') and r['reader'] not in (ref, r['url']):
                links.append(dict(label='阅读入口', url=r['reader']))
            readings.append(dict(chapter=r['unit'], heading=r['chapter'], page=r['page'], previous='',
                                 index=r['index'], scope='direct',
                                 note=r['location'], reason=r['comparison'], reference=ref,
                                 kind='原页说明', links=links))
        primary = next(iter(places.values()))
        groups.append(dict(id=code, subject='信息科技', topic=first['topic'], title=first['title'],
                           topic_grade=first['topic_grade'], index=first['index'], reference=first['reference'],
                           alias=first['alias'], readings=readings, places=list(places.values()), **primary,
                           standards=LOC['align'](rules, first['topic'], ids),
                           questions=[BASE['exercise'](bank[key]) for key in ids]))
    return groups, rows


def tables(groups, readings):
    files = LOC['tables'](groups, readings)
    # Report the complete grade interval and distinguish unmapped tasks from mappings.
    for file in ('review.csv', 'standards.csv'):
        rows = list(csv.reader(io.StringIO(files[file].decode('utf-8-sig'))))
        if file == 'review.csv':
            for row, group in zip(rows[1:], groups, strict=True):
                row[3] = level(group)
                row.append(group['alias'])
            rows[0].append('同点待核号')
        else:
            for row in rows[1:]:
                if not row[1]:
                    row[-2:] = ['', '']
        files[file] = sheet(rows)
    return files


def render(groups, role):
    if role == 'student':
        public = []
        for g in groups:
            places = [dict(volume=p['volume'], grade=p['grade'], end=p['end'], page=p['page'],
                           chapter=p['chapter'].split(' · ')[0], unit=p['unit'].split(' · ')[0])
                      for p in g['places']]
            public.append(dict(id=g['id'], subject=g['subject'], topic_grade=g['topic_grade'],
                               title=places[0]['chapter'], alias=g['alias'], places=places, **places[0],
                               readings=[], questions=[{k: q[k] for k in ('prompt', 'options', 'unit', 'type',
                                                                         'figureHtml') if k in q}
                                                       for q in g['questions']]))
        groups = public
    payload = json.dumps(groups, ensure_ascii=False, separators=(',', ':')).replace('<', r'\u003c')
    template = (READER['HERE'] / 'reader.html.in').read_text(encoding='utf-8')
    return (template.replace('初中物理与小学科学原页 · 高中物理课标', TITLE)
            .replace('R784', 'R793')
            .replace('印刷页、PDF 页、平台图号、课名或组号', '题干、课名、印刷页、PDF 页、图号或 V 编号')
            .replace('“印刷第35页”“PDF38”或“第69图”', '“印刷第20页”“PDF28”“第69图”或“V020”')
            .replace('<label>册别', '<label>用书年级<select id="grade"><option value="">全部年级</option></select></label>\n    <label>册别')
            .replace('<h2 id="topic"></h2>', '<h2 id="topic"></h2><p id="origin" class="note"></p><div id="switch"></div>')
            .replace('{{ROLE}}', role).replace('{{DATA}}', payload)).encode()


def reader_js():
    # Keep the existing keyboard, answer, print and reset behaviour.
    source = PREV['reader_js']().decode()
    a = source.index('  for (const volume')
    b = source.index('  function match(', a)
    js = source[:a] + r"""
  const grade = el('grade');
  const normalized = value => value.normalize('NFKC').toLowerCase().replace(/\s+/g, '');
  const index = groups.flatMap(g => g.places.map((p, i) => {
    const row = {...g, ...p, code:g.id, id:i ? g.id+'-'+(i+1) : g.id};
    if (teacher) row.reference = g.readings[p.pos].reference;
    else { row.title = p.chapter; row.chapter = p.unit; }
    const fields = [g.id, row.id, row.alias, row.volume, row.title, p.unit, p.chapter,
      ...g.questions.map(q=>q.prompt)];
    if (teacher) fields.push(...g.questions.map(q=>q.id),
      ...g.readings.filter(r=>r.reference===row.reference).map(r=>r.heading));
    const pages = Array.from(normalized(row.page).matchAll(/(印刷|目录列|pdf|国家平台)第(\d+)(页|图)/g),
      ([,kind,n,suffix]) => ({kind, n:Number(n), suffix}));
    return {row, fields:fields.map(normalized), pages};
  }));
  for (const volume of new Set(index.map(item=>item.row.volume))) book.add(new Option(volume,volume));

""" + source[b:]
    a = js.index('  function filter(')
    b = js.index("  el('reset').onclick", a)
    js = js[:a] + r"""
  gradeNames.forEach((name,n)=>{if(n) grade.add(new Option(name,n))});
  function filter(id, update = true) {
    const query = normalized(search.value).replace(/^#/, '');
    const selected = new Map();
    for (const item of index) {
      const r = item.row, n = Number(grade.value);
      if ((book.value && r.volume!==book.value) || (n && (n<r.grade || n>r.end))) continue;
      const year=gradeNames.indexOf(query);
      if (year>0 ? (year<r.grade || year>r.end) : !match(item,query)) continue;
      if (!selected.has(r.code) || r.id===id) selected.set(r.code,r);
    }
    visible = Array.from(selected.values());
    picker.replaceChildren(...visible.map(row=>new Option(row.code+'　'+row.title+' · '+row.page.split(' · ')[0],row.id)));
    const i = visible.findIndex(row=>row.id===id);
    show(i<0 ? 0 : i, update);
  }
  function reset() {
    search.value = book.value = grade.value = '';
  }
  function navigate() {
    const id=location.hash.slice(1).toUpperCase();
    if (!visible.some(row=>row.id===id)) reset();
    if (/^V\d{3}$/.test(id)) search.value=id;
    filter(id,false);
  }
  grade.onchange = book.onchange = search.oninput = () => filter();
""" + js[b:]
    return (js.replace("query === '科学'", "query === '信息科技'")
            .replace('^(印刷|pdf|书影', '^(印刷|目录列|pdf|书影')
            .replace('const query = normalized(search.value)', "const query = normalized(search.value).replace(/^#?目录(?:列)?/, '目录列')")
            .replace("const item = row.readings[0];", "const item = row.readings[row.pos];")
            .replace("'打开平台书影'", "row.page.includes('平台') ? '打开平台书影' : '打开 PDF 原页'")
            .replace("el('code').textContent = row.id;", "el('code').textContent = row.code;")
            .replace("gradeNames[row.grade] +", "gradeNames[row.grade] + (row.end>row.grade?'至'+gradeNames[row.end]:'') +")
            .replace('    showReading(row);', """
    const notes=[];
    if (row.alias) notes.push(row.alias+' 同知识点选练。原登记仍待核，本组页码只适用于所列资料。');
    if (row.topic_grade>row.end) notes.push('知识点主年级高于用书年级，建议在'+gradeNames[row.topic_grade]+'复习。');
    el('origin').textContent = notes.join(' ');
    const toggle=el('switch');
    toggle.replaceChildren();
    if (row.places.length>1) row.places.forEach((p,i)=>{
      const target=i ? row.code+'-'+(i+1) : row.code;
      if (target===row.id) return;
      const button=node('button','同题另见 '+p.volume+' · '+p.page.split(' · ')[0]);
      button.onclick=()=>{reset();filter(target);};
      toggle.append(button);
    });
    showReading(row);""")
            .replace('states.has(row.id)', 'states.has(row.code)').replace('states.set(row.id', 'states.set(row.code')
            .replace('states.get(row.id)', 'states.get(row.code)').replace('states.delete(current.id)', 'states.delete(current.code)')).encode()


def documents():
    groups, readings = collect()
    files = tables(groups, readings)
    files['index.html'] = render(groups, 'student')
    files['teacher.html'] = render(groups, 'teacher')
    files['reader.js'] = reader_js()
    files['reader.css'] = (BASE['HERE'] / 'reader.css').read_bytes() + b"""
.paper {display:none}
#switch button {max-width:100%;margin-top:.5rem;white-space:normal;text-align:left;font-size:.9rem}
#origin:empty {display:none}
@media (min-width:53.01rem) {
  nav {grid-template-columns:minmax(7rem,.6fr) minmax(9rem,1.1fr) minmax(13rem,2fr) auto}
  .picker {grid-column:1/3}
  .step {grid-column:3/5}
}
@media (max-width:53rem) {
  nav label:nth-child(3) {grid-column:1/-1}
}
@media print {
  #switch {display:none}
  .paper {display:inline}
  .option {padding-block:.33mm}
  aside p.note {font-size:9pt}
  figure svg {max-height:30mm}
  #standards {font-size:9pt}
  #standards .entry:nth-of-type(n+4) {display:none}
}
"""
    for file in SOURCES:
        files['teacher/' + file] = (HERE / file).read_bytes()
    return files


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true', help='更新交接表和离线练习包')
    args = parser.parse_args()
    files = documents()
    if args.write:
        for name in TABLES:
            (HERE / name).write_bytes(files[name])
        with ZipFile(PACK, 'w') as archive:
            for name, data in sorted(files.items()):
                entry = ZipInfo(name)
                entry.create_system = 3
                entry.external_attr = 0o100644 << 16
                archive.writestr(entry, data, compress_type=ZIP_DEFLATED)
    with ZipFile(PACK) as archive:
        if archive.namelist() != sorted(files) or any(archive.read(k) != v for k, v in files.items()):
            raise ValueError('离线练习包与现有信息科技题组不符')
    if any((HERE / name).read_bytes() != files[name] for name in TABLES):
        raise ValueError('交接表与练习包不一致')
    print('R793 · 已复核 872 条配题登记与 533 组信息科技原页练习')


if __name__ == '__main__':
    main()
