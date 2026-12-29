"""Rebuild the senior chemistry and geography worksheets from the two page indexes."""
import argparse
from collections import Counter, defaultdict
from pathlib import Path
import re
from runpy import run_path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

HERE = Path(__file__).resolve().parent
CONTENT = HERE.parents[1] / 'content'
PACK = HERE / 'Knowhow-R800-handoff.zip'
TITLE = '高中化学与地理原页选练'
PREV = run_path(str(HERE.parent / 'R799/build.py'))
READER, BASE, LOC, TABLES = (PREV[key] for key in ('READER', 'BASE', 'LOC', 'TABLES'))
read, sheet = BASE['read'], BASE['sheet']
SUBJECTS = {'化学': ('chemistry', 'C'), '地理': ('geography', 'G')}
PROOFS = ('books.csv', 'folios.csv', 'geo-books.csv', 'geo-folios.csv', 'printings.csv')


def locate(t, i, e, grade, page):
    ref = e['reference']
    leaf = int(re.search(r'(?:/image/|#page=)(\d+)', ref)[1])
    pdf, url, printed = page['pdf'], page['url'], page['printed']
    scan = ref if '/image/' in ref else page.get('scan')
    image = int(re.search(r'/image/(\d+)\.jpg$', scan)[1]) if scan else None
    note = page.get('note') or ''
    if (not (image or pdf) or image and image != leaf or bool(pdf) != bool(url)
            or pdf and (pdf != leaf or not url.endswith(f'#page={pdf}'))):
        raise ValueError(f'教材登记与原页不符 {ref}')
    kind = '印刷'
    if printed == 0:
        if t['subject'] != '化学' or not note.startswith('卷末独立图版'):
            raise ValueError(f'图版依据不符 {ref}')
        kind = '卷末独立图版'
    elif '未印页码' in note or '图面上不可辨' in note:
        kind = '目录与邻页定位' if '目录' in note else '相邻定位'
        if t['subject'] == '地理':
            e = dict(e, location=re.sub(r'^(学生书|教材)?印刷第', r'\1书中页序第', e['location']))
    label = LOC['locator'](printed, pdf, image, None)
    label = label.replace('印刷第', kind + '第', 1) if printed else kind + ' · 未印页码 · ' + label
    return dict(e, subject=t['subject'], topic=t['id'], title=t['title'], topic_grade=t['grade'],
                index=i, grade=grade, printed=printed or '', pdf=pdf, url=url, scan=scan, image=image,
                extra_scan=page.get('scan') if page.get('scan') != scan else None,
                kind=kind, comparison=note, page=label, leaf=leaf)


def select():
    pairs, reading, bank, rules = defaultdict(list), [], {}, {}
    for subject, (stem, _) in SUBJECTS.items():
        pages = read(CONTENT / 'textbooks' / (stem + '-senior-pages.json'))
        rules[subject] = read(CONTENT / 'standards' / (stem + '.json'))
        seen = set()
        for path in (CONTENT / 'curriculum.json', CONTENT / 'subjects' / (stem + '.json')):
            data = read(path)
            for t in data['topics']:
                if t['subject'] != subject:
                    continue
                for i, e in enumerate(t.get('editions', [])):
                    grade = e.get('grade', t['grade'])
                    ref = e.get('reference')
                    if grade < 10 or ref not in pages:
                        continue
                    seen.add(ref)
                    r = locate(t, i, e, grade, pages[ref])
                    ids = e.get('diagnostic_questions', [])
                    if not ids:
                        reading.append(r)
                        continue
                    if len(ids) not in (2, 4) or len(set(ids)) != len(ids):
                        raise ValueError(f'题组不完整 {t["id"]} / {i}')
                    for start in range(0, len(ids), 2):
                        pair = tuple(ids[start:start+2])
                        pairs[pair].append(dict(r, part=start // 2 + 1))
            bank.update((q['id'], q) for q in data['questions'] if not q.get('preview'))
        if seen != pages.keys():
            raise ValueError('缺少已登记的' + subject + '原页')
    for pair, entries in pairs.items():
        for r in entries:
            if any(bank[q]['topic'] != r['topic'] or bool(bank[q].get('transfer')) != bool(i)
                   for i, q in enumerate(pair)):
                raise ValueError(f'知识点或基础迁移顺序错误 {pair}')
    if (len(reading), sum(map(len, pairs.values())), len(pairs),
            len({q for pair in pairs for q in pair})) != (680, 2334, 2208, 4371):
        raise ValueError('阅读登记、配题入口、题组或题数不符')
    return pairs, reading, bank, rules


def routes(reading, exercises):
    rows = [['学科', '知识点编号', '登记索引', '知识点', '教材', '册次', '用书年级', '知识点主年级',
             '单元', '章节', '书中页序', 'PDF 页', '国家平台图号', '原登记', '原页说明', '定位依据',
             '核对说明', '同页题组', '异页题组', '同册选练', '整册对应页', '补充书影']]
    for r in sorted(reading, key=lambda x: (x['subject'], PREV['order'](x))):
        same, other, options = [], [], []
        for code, q in exercises[PREV['book'](r)].items():
            equal = r['leaf'] == q['leaf']
            (same if equal else other).append(code)
            options.append(f"{code} · {'同页' if equal else '异页'} · {q['page']}")
        rows.append([r['subject'], r['topic'], r['index'], r['title'], r['name'], r['volume'], r['grade'],
                     r['topic_grade'], r['unit'], r['chapter'], r['printed'], r['pdf'], r['image'],
                     r['reference'], r['location'], r['kind'], r['comparison'], '、'.join(same),
                     '、'.join(other), '；'.join(options) or '仅阅读，同年级同册未登记配题', r['url'],
                     r['extra_scan'] if r['reference'] == r['scan'] else r['scan']])
    return rows


def exercise(q):
    if q['type'] != 'text':
        return BASE['exercise'](q)
    return {k: q[k] for k in ('id', 'type', 'prompt', 'accepted', 'case_sensitive', 'feedback')}


def collect():
    pairs, reading, bank, rules = select()
    rows = [['题组', '是否主入口', '学科', '教材', '册次', '用书年级', '知识点主年级', '知识点编号',
             '知识点', '登记索引', '单元', '章节', '书中页序', 'PDF 页', '国家平台图号', '原页说明',
             '书影', '整册对应页', '基础题', '迁移题', '配题原件', '定位依据', '核对说明', '更新书影',
             '登记内题对序号', '原登记题号']]
    groups, exercises, counts = [], defaultdict(dict), Counter()
    for entries in pairs.values():
        entries.sort(key=PREV['order'])
    def sort_key(item):
        r = item[1][0]
        return SUBJECTS[r['subject']][1], PREV['order'](r), r['part']
    for ids, entries in sorted(pairs.items(), key=sort_key):
        first = entries[0]
        subject = first['subject']
        counts[subject] += 1
        code = f"{SUBJECTS[subject][1]}{counts[subject]:04d}"
        readings, places = [], {}
        for r in entries:
            ref, grade = r['reference'], r['grade']
            rows.append([code, '是' if not readings else '否', subject, r['name'], r['volume'], grade,
                         r['topic_grade'], r['topic'], r['title'], r['index'], r['unit'], r['chapter'],
                         r['printed'], r['pdf'], r['image'], r['location'], r['scan'], r['url'],
                         *ids, ref, r['kind'], r['comparison'], r['extra_scan'], r['part'],
                         ' | '.join(r['diagnostic_questions'])])
            book = PREV['book'](r)
            if (book, ref) not in places:
                places[book, ref] = dict(volume=r['volume'] + ' · ' + r['name'], page=r['page'], grade=grade,
                                          end=grade, unit=r['unit'], chapter=r['chapter'], pos=len(readings))
                target = code if len(places) == 1 else f'{code}-{len(places)}'
                exercises[book][target] = r
            readings.append(dict(chapter=r['unit'], heading=r['chapter'], page=r['page'], previous='',
                index=r['index'], scope='direct', note=r['location'], reason=r['comparison'],
                reference=ref, kind='原页说明', links=list(PREV['links'](r))))
        groups.append(dict(id=code, subject=subject, topic=first['topic'], title=first['title'],
            topic_grade=first['topic_grade'], index=first['index'], reference=first['reference'],
            alias='', readings=readings, places=list(places.values()), **next(iter(places.values())),
            standards=LOC['align'](rules[subject], first['topic'], ids),
            questions=[exercise(bank[q]) for q in ids]))
    return groups, rows, routes(reading, exercises)


def tables(groups, readings, mapping):
    review = [['题组', '学科', '用书', '用书年级', '知识点主年级', '知识点编号', '知识点', '配题课名', '配题页',
               '配题原件', '基础题', '迁移题', '阅读入口数', '两题共同对应条款数']]
    rules = [['题组', '课标编号', '课标关联范围', '课标条款', '课标印刷页', '课标原件', '基础题', '迁移题']]
    answers = [['题组', '题号', '题型', '答案', '解析']]
    for g in groups:
        ids = [q['id'] for q in g['questions']]
        review.append([g['id'], g['subject'], g['volume'], g['grade'], g['topic_grade'], g['topic'],
                       g['title'], g['chapter'], g['page'], g['reference'], *ids, len(g['readings']),
                       sum(s['kind'] == '题组' for s in g['standards'])])
        for s in g['standards']:
            basic = s['standard'] and s['kind'] in ('题组', '仅基础题')
            transfer = s['standard'] and s['kind'] in ('题组', '仅迁移题')
            rules.append([g['id'], s['standard'], s['kind'], s['section'], s['printed'], s['reference'],
                          ids[0] if basic else '', ids[1] if transfer else ''])
        if not g['standards']:
            rules.append([g['id'], '', '暂无直接登记', '', '', '', '', ''])
        for label, q in zip(('基础', '迁移'), g['questions'], strict=True):
            if q['type'] == 'text':
                answer = ' / '.join(q['accepted'])
            elif q['type'] == 'number':
                answer = f"{q['value']} {q['unit']}"
            else:
                answer = chr(65 + q['correct'])
            answers.append([g['id'], q['id'], label, answer, q['feedback']])
    return {name: sheet(rows) for name, rows in [('review.csv', review), ('readings.csv', readings),
            ('standards.csv', rules), ('teacher/routes.csv', mapping), ('teacher/answers.csv', answers)]}


def render(groups, role):
    html = READER['render'](groups, role).decode()
    if role == 'teacher':
        html = html.replace('<div id="actions">', '<div id="actions"><a href="teacher/routes.csv" download>同册选练表</a>', 1)
    return (html.replace(READER['TITLE'], TITLE, 2).replace('R794', 'R800', 2)
            .replace('<label>用书年级', '<div class="levels"><label>学科<select id="subject"><option value="">全部</option>'
                     '<option>化学</option><option>地理</option></select></label><label>用书年级', 1)
            .replace('全部年级</option></select></label>', '全部年级</option></select></label></div>', 1)
            .replace('题干、课名、印刷页、PDF 页、图号或题组编号', '题干、页码、图号或题组编号', 1)
            .replace('“P0001”', '“卷末”“C0001”或“G0001”', 1)).encode()


def reader_js():
    # Reuse the shared worksheet navigation, selection, local state and print lifecycle.
    js = READER['reader_js']().decode()
    changes = [
        ("const grade = el('grade');", "const grade = el('grade'), subject = el('subject');"),
        ("const fields = [g.id,", "const fields = [row.page, g.id,"),
        ("if (query === '物理') return true;", "if (['化学','地理'].includes(query)) return item.row.subject === query;"),
        ("if(n===8 || n===9)", "if(n>=10 && n<=12)"),
        ("if ((book.value", "if ((subject.value && subject.value!==r.subject) || (book.value"),
        ("search.value = book.value = grade.value = '';", "search.value = book.value = grade.value = subject.value = ''; updateBooks();"),
        ("  for (const volume of new Set(index.map(item=>item.row.volume))) book.add(new Option(volume,volume));",
         """  function updateBooks() {
    const old = book.value;
    const volumes = new Set(index.filter(x => (!subject.value || x.row.subject===subject.value) &&
      (!grade.value || x.row.grade===Number(grade.value))).map(x=>x.row.volume));
    book.replaceChildren(new Option('全部册别',''));
    for (const volume of volumes) book.add(new Option(volume,volume));
    if (volumes.has(old)) book.value=old;
  }
  updateBooks();"""),
        ("  grade.onchange = book.onchange", "  subject.onchange = grade.onchange = () => { updateBooks(); filter(); };\n  book.onchange"),
        ("    if (row.topic_grade>row.end)", "    if (row.topic_grade<10) notes.push('初高中衔接。本组用高中教材复习初中知识点。');\n    if (row.topic_grade>row.end)"),
        ("    link(practice,row.reference.includes('/image/') ? '打开平台书影' : '打开 PDF 原页',row.reference);",
         """    const fallback = row.reference.includes('/pdf.pdf#page=') && item.links.find(a => a.url.includes('#page='));
    const primary = fallback ? fallback.url : row.reference;
    link(practice, primary.includes('/image/') ? '打开平台书影' : '打开 PDF 原页', primary);"""),
        ("    for (const other of item.links) {", """    if (fallback) {
      link(readings, '平台原登记（可能受限）', row.reference);
      readings.append(document.createTextNode('　'));
    }
    for (const other of item.links) {
      if (other.url === primary) continue;"""),
        ("if (question.type === 'number') {", "if (question.type !== 'choice') {"),
        ("node('label', '填写数字', 'number')", "node('label', question.type==='text' ? '填写符号' : '填写数字', 'number')"),
        ("input.autocomplete = 'off';", """input.autocomplete = 'off';
      input.autocapitalize = 'none';
      input.spellcheck = false;
      input.maxLength = 150;"""),
        ("const answer = question.type === 'number' ?", "const answer = question.type === 'text' ? question.accepted.join(' / ') : question.type === 'number' ?"),
    ]
    for old, new in changes:
        if js.count(old) != 1:
            raise ValueError(f'共用阅读器接口变更 {old}')
        js = js.replace(old, new)
    # Match normalize_short_text without folding case or normalizing element symbols to NFKC.
    start = js.index("      const numeric = q.type")
    end = js.index("      let state;", start)
    return (js[:start] + r"""      const input = field.querySelector(q.type === 'choice' ? 'input:checked' : 'input');
      const raw = input ? input.value : '';
      const text = v => {
        const clean = v.replace(/\p{White_Space}+/gu,' ').replace(/^ | $/g,'').replace(/’/g,"'");
        return q.case_sensitive ? clean : clean.toLowerCase();
      };
      const value = q.type === 'text' ? text(raw) : raw.normalize('NFKC').replace(/\s/g,'').replaceAll('−','-');
      const score = q.type === 'text' ? q.accepted.some(form => text(form) === value) :
        q.type === 'number' ? /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(value) &&
          Number.isFinite(Number(value)) && Math.abs(Number(value) - q.value) <= q.tolerance :
        Number(value) === q.correct;
""" + js[end:]).encode()


def documents():
    groups, readings, mapping = collect()
    files = tables(groups, readings, mapping)
    files['index.html'] = render(groups, 'student')
    files['teacher.html'] = render(groups, 'teacher')
    files['reader.js'] = reader_js()
    with ZipFile(READER['PACK']) as archive:
        files['reader.css'] = archive.read('reader.css') + b"""
.levels {display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.35fr);gap:.6rem}
@media(min-width:53.01rem){nav{grid-template-columns:minmax(14rem,1fr) minmax(9rem,1fr) minmax(14rem,1.65fr) auto}}
@media(max-width:53rem){.levels{grid-column:1/-1}.levels label:nth-child(2){grid-column:auto}
 #reset{grid-row:2}nav>label:nth-child(2){grid-column:1/2}}
"""
    for name in PROOFS:
        files['teacher/' + name] = (HERE / name).read_bytes()
    return files


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true', help='更新交接表和离线练习包')
    args = parser.parse_args()
    files = documents()
    for name in TABLES:
        path = HERE / name
        data = files['teacher/routes.csv' if name == 'routes.csv' else name]
        if args.write:
            path.write_bytes(data)
        elif path.read_bytes() != data:
            raise ValueError(f'{name} 与原件不符')
    if args.write:
        with ZipFile(PACK, 'w') as archive:
            for name, data in sorted(files.items()):
                entry = ZipInfo(name)
                entry.create_system = 3
                entry.external_attr = 0o100644 << 16
                archive.writestr(entry, data, compress_type=ZIP_DEFLATED)
    with ZipFile(PACK) as archive:
        if archive.namelist() != sorted(files) or any(archive.read(k) != v for k, v in files.items()):
            raise ValueError('离线包与现有高中化学、地理登记不符')
    print('R800 · 680 处阅读登记、2333 处配题登记、2208 组练习、4371 道不同题目')


if __name__ == '__main__':
    main()
