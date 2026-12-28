"""Build and verify the offline science reader, keeping the two sources of practice distinct."""
import argparse
import csv
from pathlib import Path
from runpy import run_path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

HERE = Path(__file__).resolve().parent
PACK = HERE / 'Knowhow-R792-handoff.zip'
TITLE = '科学课标与学生用书对读'
APP = run_path(str(HERE.parent / 'R790/build.py'))
BASE, TABLES = APP['BASE'], APP['TABLES']
BOOKS = HERE.parent / 'R791/grade-pages.csv'
CODES = [f'V{i}' for i in range(147, 178)]
# Neutral headings for the standards exercises. The books retain R790's pupil-facing titles.
HEADINGS = dict(zip(CODES, """
物品的材料 午后的天气 铅笔架和纸牌 展台上的磁铁 两夜的月亮 小雨的观察任务 感官体验卡 大家的生活空间 花坛里的发现 搅拌后再观察
升降台和舞台布景 暗箱上的两个小孔 影子展示课 保护区的动物 人体图和科普板 花苗的生长 轨道模型和社区交通 小车和展示台上的物品 阅读区的声音 校园用水记录
校园回收点 矿石和铜线 卡纸和黏土 水道和山谷 成长记录 空气成分卡 发明图上的线索 潜望镜光路图 近海利用图 山谷小站的能源 航天任务卡
""".split(), strict=True))


def table(path):
    with path.open(encoding='utf-8-sig', newline='') as f:
        return list(csv.DictReader(f))


def reading(row, book, edition):
    if not book:
        return dict(kind='课标', volume='课标 · ' + row['volume'],
                    chapter=row['chapter'], page=f"课标印刷第 {row['printed']} 页",
                    reference=row['reference'], note=row['anchor'], reason=row['reason'], pdf='', image='',
                    printed=str(row['printed']), platform='', sha256=row['sha256'])
    pages = '、'.join(f'第 {n} 页' for n in book['印刷页'].split('、'))
    pdf = '、'.join(f'PDF 第 {n} 页' for n in book['PDF页'].split('、'))
    page = f"教材印刷{pages} · {pdf}"
    if book['平台图号']:
        page += f" · 国家平台第 {book['平台图号']} 图"
    return dict(kind='教材', volume='教材 · ' + book['册次'] + ' · ' + book['教材'],
                chapter=book['教材'] + ' · ' + book['册次'] + ' · ' + book['章节'].split(' · ')[0],
                page=page, reference=book['整册对应页'], note=edition['location'], reason='',
                pdf=book['PDF页'], image=book['平台图号'], printed=book['印刷页'],
                platform=book['平台书影'], sha256=book['整册SHA-256'])


def groups():
    rows = BASE['read'](HERE / 'pages.json')
    books = table(BOOKS)
    grades = table(HERE.parent / 'R790/grades.csv')
    topics, bank, curriculum = BASE['curriculum']('science')
    rules = {c['section']: c for c in curriculum['moe-science-2025']}
    records = []
    for code, row, book, old in zip(CODES, rows, books, grades, strict=True):
        topic = topics[row['topic']]
        src = topic['editions'][row['index']]
        text = topic['editions'][int(old['index'])]
        a, b = row['questions'], [book['基础题'], book['迁移题']]
        if (code != row['id'] or code != book['题组'] or code != old['id']
                or topic['id'] != old['topic'] or topic['title'] != row['title']
                or topic['grade'] != row['topic_grade'] or row['standard'] != 'moe-science-2025'
                or row['direct'] != (code not in ('V157', 'V158'))
                or src != dict(row['previous'], chapter=row['chapter'], diagnostic_questions=a)
                or any(src[k] != row[k] for k in ('name', 'volume', 'grade', 'unit', 'reference', 'location'))
                or not text['grade'] == topic['grade'] == int(book['年级'])
                or (text['name'], text['volume'], text['chapter']) != (book['教材'], book['册次'], book['章节'])
                or text['reference'] != (book['平台书影'] or book['整册对应页'])
                or not book['整册对应页'].endswith('#page=' + book['PDF页'].split('、')[0])
                or book['印刷页'] != old['printed'] or text['diagnostic_questions'] != b):
            raise ValueError(f'{code} 的课标或教材入口不符')
        main_rule = rules[row['section']]
        book_rule = rules[book['课标条款']]
        if (main_rule['printed_pages'] != [row['printed']] or main_rule['reference'] != row['reference']
                or main_rule['outcome'] != row['outcome'] or book_rule['reference'] != book['课标原件']
                or book_rule['printed_pages'] != [int(book['配题课标印刷页'])]):
            raise ValueError(f'{code} 的课标原页不符')

        # Preserve each source even when it leads to the same pair. A shared pair is practised once.
        shared = a == b
        for is_book in ([False] if shared else [False, True]):
            group = code + ('B' if is_book else '')
            ids = b if is_book else a
            pair = [bank[q] for q in ids]
            if any(q['topic'] != topic['id'] for q in pair) or [q.get('transfer', False) for q in pair] != [False, True]:
                raise ValueError(f'{group} 的题组不符')
            readings, clauses = [], []
            if not is_book:
                readings.append(reading(row, None, src))
                clauses.append(('课标题组' if row['direct'] else '教学参照', main_rule))
                clauses.extend(('同页另条', rules[s]) for s in row['also_registered'])
            if is_book or shared:
                readings.append(reading(row, book, text))
                if shared and main_rule == book_rule:
                    clauses[0] = ('两处共用', main_rule)
                else:
                    clauses.append(('教材题组', book_rule))
            standards = []
            for kind, rule in clauses:
                if kind == '教学参照':
                    if (set(ids).intersection(rule['questions']) or row['link']['unlocks'] not in rule['topics']
                            or row['link']['prerequisite'] != topic['id']):
                        raise ValueError(f'{group} 仅用于第四学段教学参照')
                elif topic['id'] not in rule['topics'] or not set(ids) <= set(rule['questions']):
                    raise ValueError(f'{group} 缺少两题共同条款')
                standards.append(dict(kind=kind, section=rule['section'], reference=rule['reference'],
                                      pages=rule['printed_pages'], sources=[dict(url=rule['reference'])]))
            volume = ' ／ '.join(p['volume'] for p in readings)
            first = readings[0]
            records.append(dict(id=group, original=code, grade=text['grade'] if is_book else row['grade'],
                                topic_grade=topic['grade'], topic=topic['id'], subject='科学', volume=volume,
                                title=topic['title'], chapter=first['chapter'], page=first['page'],
                                reference=first['reference'], readings=readings, standards=standards,
                                questions=[BASE['exercise'](q) for q in pair],
                                student_title=old['title'] if is_book else HEADINGS[code]))
    if len(records) != 57 or len({q['id'] for g in records for q in g['questions']}) != 113:
        raise ValueError('核对相同题组及 V152 两个入口共用的迁移题')
    return records


def tables(records):
    review = [['题组', '原登记号', '入口', '练习年级', '知识点主年级', '知识点编号', '知识点',
               '基础题', '迁移题', '对读题组', '共用说明']]
    pages = [['题组', '原登记号', '入口', '章节', '印刷页', 'PDF页', '平台图号', '原件', '平台书影',
              '原件SHA-256', '原页依据', '题设范围']]
    standards = [['题组', '课标关联范围', '课标编号', '课标条款', '课标印刷页', '课标原件', '基础题', '迁移题']]
    for g in records:
        code, root = g['id'], g['original']
        shared = len(g['readings']) == 2
        peer = '' if shared else (root if code.endswith('B') else code + 'B')
        reuse = '两处共用同一组题' if shared else '与对读题组共用迁移题' if root == 'V152' else ''
        ids = [q['id'] for q in g['questions']]
        review.append([code, root, '、'.join(p['kind'] for p in g['readings']), g['grade'],
                       g['topic_grade'], g['topic'], g['title'], *ids, peer, reuse])
        for p in g['readings']:
            pages.append([code, root, p['kind'], p['chapter'], p['printed'], p['pdf'], p['image'],
                          p['reference'], p['platform'], p['sha256'], p['note'], p['reason']])
        for s in g['standards']:
            standards.append([code, s['kind'], 'moe-science-2025', s['section'], s['pages'][0], s['reference'],
                              *(['', ''] if s['kind'] == '教学参照' else ids)])
    sheet = BASE['sheet']
    answers = BASE['tables']([dict(g, readings=[]) for g in records])['teacher/answers.csv']
    return {'review.csv': sheet(review), 'readings.csv': sheet(pages), 'standards.csv': sheet(standards),
            'teacher/answers.csv': answers}


def render(records, role):
    if role == 'student':
        records = [dict(g, title=g['student_title'], chapter='科学练习',
                        readings=[dict(chapter=p['volume'], previous='', scope='direct', page=p['page'])
                                  for p in g['readings']]) for g in records]
    html = APP['READER']['render'](records, role).decode()
    return (html.replace('初中物理与小学科学原页 · 高中物理课标', TITLE).replace('R784', 'R792')
            .replace('印刷页、PDF 页、平台图号、课名或组号', '题组号、年级、课标页、教材页或 PDF 页')
            .replace('“印刷第35页”“PDF38”或“第69图”', '“课标44”“教材63”“六年级”或“V157B”')
            .replace('<label>册别', '''<div class="filters">
    <label>练习入口<select id="source"><option value="">全部入口</option>
      <option value="standard">课标练习</option><option value="book">教材练习</option></select></label>
    <label>册别''').replace('全部册别</option></select></label>', '全部册别</option></select></label></div>')).encode()


def reader_js(records):
    # Use the R790 navigator, peer links, parser, scoring and print lifecycle. Index each reading once.
    script = APP['reader_js']([dict(g, end_grade=g['grade']) for g in records]).decode()
    start = script.index("    practice.replaceChildren(")
    end = script.index("    const section = el('standards');", start)
    script = script[:start] + """
    practice.replaceChildren();
    readings.replaceChildren();
    for (const item of row.readings) {
      const isBook = item.page.startsWith('教材');
      const parent = isBook && row.readings.length > 1 ? readings : practice;
      parent.append(node('h3', isBook ? '学生用书' : '课标阅读'));
      parent.append(node('p',item.chapter,'chapter'));
      parent.append(node('p',item.page,'page'));
      link(parent,isBook ? '打开整册对应页' : '查看课标书影',item.reference);
      if (teacher && item.platform) {
        parent.append(document.createTextNode('　'));
        link(parent,'查看平台书影',item.platform);
      }
      if (teacher) {
        parent.append(node('p',item.note,'note'));
        if (item.reason) parent.append(node('p',item.reason,'note'));
      }
    }
    const tip = row.readings.length === 2 ? '两处共用同一组题，只需答一次。'
      : row.id.startsWith('V152') ? '两组共用迁移题，作答和清空会同步。'
      : row.grade === 8 ? '八年级拓展。第四学段条款仅作教学参照。'
      : row.id.endsWith('B') ? '按知识点主年级选用学生用书。'
      : '课标页说明学习要求。请按题目给出的条件作答。';
    readings.append(node('p',tip,'note'));
    if (!teacher) return;
""" + script[end:]
    start = script.index("    const standard = /^课标")
    end = script.index('    if (subjects.has(query))', start)
    script = script[:start] + r"""
    const grade = /^([一二三四五六八1-68])年级$/.exec(query);
    if (grade) return item.row.grade === (Number(grade[1]) || '一二三四五六七八'.indexOf(grade[1])+1);
    const bookPage = /^教材(?:印刷)?第?(\d+)页?$/.exec(query);
    if (bookPage) return item.pages.some(p=>p.kind==='印刷' && p.number===Number(bookPage[1]));
""" + script[end:]
    # Shared pairs must be discoverable under *both* their curriculum volume and textbook.
    start = script.index("  for (const volume of new Set(")
    end = script.index("  const normalized", start)
    script = script[:start] + """
  const source = el('source');
  const volumes = row => row.volume.split(' ／ ').filter(v =>
    !source.value || v.startsWith(source.value === 'standard' ? '课标' : '教材'));
  function bookOptions() {
    const previous = book.value;
    book.replaceChildren(new Option('全部册别', ''));
    for (const volume of new Set(groups.flatMap(volumes))) book.add(new Option(volume, volume));
    book.value = Array.from(book.options).some(o => o.value === previous) ? previous : '';
  }
  bookOptions();
""" + script[end:]
    return (script.replace("const entries = [row, ...row.readings];", "const entries = row.readings;")
            .replace("item.row.volume === book.value", "volumes(item.row).includes(book.value)")
            .replace("    if (codes.has(query))", """    const source = el('source').value;
    if (source && !item.row.readings.some(r => r.page.startsWith(source==='standard'?'课标':'教材'))) return false;
    if (codes.has(query))""")
            .replace("    book.value = '';", "    book.value = source.value = ''; bookOptions();")
            .replace("  book.onchange =", "  source.onchange = () => {bookOptions(); filter()};\n  book.onchange =")
            .replace("'用书 · '", "'练习 · '")
            .replace("    if (!states.has(row.id))", """    if (row.id.startsWith('V152')) {
      const otherState = states.get(other);
      if (!states.has(row.id)) states.set(row.id, []);
      states.get(row.id)[1] = otherState?.[1] ?? states.get(row.id)[1];
    }
    if (!states.has(row.id))""")
            .replace("saved[i] = j; resetResult();", """saved[i] = j;
          if (i === 1 && current.id.startsWith('V152') && states.has(peers[current.id]))
            states.get(peers[current.id])[1] = j;
          resetResult();""")
            .replace('    states.delete(current.id);', """    states.delete(current.id);
    if (current.id.startsWith('V152') && states.has(peers[current.id]))
      delete states.get(peers[current.id])[1];""")).encode()


def documents():
    records = groups()
    files = tables(records)
    for name in ('pages.json', 'tide.md', 'tide.json', 'water.md', 'water.json'):
        files['teacher/' + name] = (HERE / name).read_bytes()
    files['teacher/grade-pages.csv'] = BOOKS.read_bytes()
    files['index.html'] = render(records, 'student')
    files['teacher.html'] = render(records, 'teacher')
    files['reader.js'] = reader_js(records)
    files['reader.css'] = (BASE['HERE'] / 'reader.css').read_bytes() + b"""
.filters{display:grid;grid-template-columns:1fr 1.35fr;gap:.65rem;min-width:0}
#peer{display:block;color:var(--teal);margin-top:.75rem}
@media screen and (min-width:53.01rem){nav{grid-template-columns:minmax(16rem,1.55fr) minmax(10rem,1fr) auto}}
@media screen and (max-width:53rem){.filters{grid-column:1/-1}#reset{grid-row:2}nav label:nth-child(2){grid-column:auto}}
@media print{#peer{display:none}aside p.note{font-size:9pt}.option{padding-block:.45mm}figure svg{max-height:30mm}}
"""
    return files


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true', help='生成三份对照表和练习包')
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
            raise ValueError('练习包与题库或阅读依据不符')
    if any((HERE / name).read_bytes() != files[name] for name in TABLES):
        raise ValueError('练习包与对照表不符')
    print('R792 · 课标与教材各 31 个入口，57 组练习，114 个题位，113 道不同题')


if __name__ == '__main__':
    main()
