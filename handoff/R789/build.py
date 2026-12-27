"""Build or verify the R789 offline workbook and the seven-volume locator table."""
import argparse
import csv
from pathlib import Path
from runpy import run_path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

HERE = Path(__file__).resolve().parent
PACK = HERE / 'Knowhow-R789-handoff.zip'
TITLE = '七册地理选修原页与理科练习'
TABLES = ('review.csv', 'readings.csv', 'standards.csv')
PROOFS = ('pages.json', 'changes.json', 'originals.json', 'folios.csv', 'tour.json', 'it.json',
          'remaining.json', 'remaining.csv')
READER = run_path(str(HERE.parent / 'R784/build.py'))
BASE = READER['BASE']
read, sheet = BASE['read'], BASE['sheet']
STEMS = {'科学': 'science', '生物': 'biology', '地理': 'geography'}
LABELS = {'V051': '干旱记录', 'V135': '植物保护调查', 'V205': '潮位记录'}
SCAN_NOTES = {
    (3, 76): '原书影没有可见页脚，所核 PDF 未收此页。目录页码仅作线索。',
    (5, 63): '原书影可见印刷页脚 63。保留原图，未给这处登记指定 PDF 页。',
}
BOOKS = ('宇宙与地球', '海洋地理', '旅游地理', '城乡规划', '自然灾害与防治', '环境保护', '地理信息技术应用')


def previous():
    """Identify paired and unpaired placements in the order used by R780."""
    scans = read(HERE.parent / 'R777/scans.json')
    placements = {(s['book'], s['image']): list(s['placements']) for s in scans}
    for added in read(HERE.parent / 'R780/pages.json'):
        if added['id'].startswith('G'):
            key = added['book'], added['image']
            placements.setdefault(key, []).append(added)
    with (HERE.parent / 'R780/review.csv').open(encoding='utf-8-sig', newline='') as f:
        history = list(csv.DictReader(f))
    ordered = [(k, p) for k in sorted(placements) for p in placements[k]]
    output = {}
    for ((book, image), item), old in zip(ordered, history, strict=True):
        key = item['topic'], item['index']
        if (int(old['选修册']), int(old['书影编号']), old['知识点编号']) != (book, image, key[0]):
            raise ValueError(f'R780 题组顺序不符 {key}')
        output[key] = old
    if len(output) != 336 or len(placements) != 205:
        raise ValueError('七册原书影登记有遗漏或重复')
    return output


def locator(printed, pdf, slide, image):
    labels = []
    if printed:
        labels.append(f'印刷第 {printed} 页')
    if pdf:
        labels.append(f'PDF 第 {pdf} 页')
    if slide:
        labels.append(f'国家平台第 {slide} 图')
    if image:
        labels.append(f'书影第 {image} 图')
    return ' · '.join(labels)


def align(rules, topic, ids):
    matched = []
    for source, entries in rules.items():
        for rule in entries:
            if topic not in rule['topics']:
                continue
            basic, transfer = (q in rule['questions'] for q in ids)
            kind = ('题组' if basic and transfer else '仅基础题' if basic else
                    '仅迁移题' if transfer else '知识点')
            matched.append(dict(kind=kind, standard=source, section=rule['section'],
                                printed='、'.join(map(str, rule.get('printed_pages', []))),
                                reference=rule.get('reference', '')))
    direct = [r for r in matched if r['kind'] != '知识点']
    if direct and not any(r['kind'] == '题组' for r in direct):
        for label in ('基础题', '迁移题'):
            if not any(r['kind'] == '仅' + label for r in direct):
                direct.append(dict(kind=label, standard='', section='暂无逐题登记', printed='', reference=''))
    return direct or matched


def collect():
    history = previous()
    changes = read(HERE / 'changes.json')
    pages = read(HERE / 'pages.json')
    revised = {(x['topic'], x['index']): x for x in changes}
    added = {(x['topic'], x['index']): x for x in pages}
    overlap = {added[k]['id'] for k in history.keys() & added.keys()}
    if (len(revised) != len(changes) or not revised.keys() <= history.keys()
            or len(added) != len(pages) or overlap != {'V205'}):
        raise ValueError('原登记与新题组不匹配')
    readings = [['题组', '学科', '选修册', '书影编号', '资料名称', '册次', '用书年级', '知识点主年级',
                 '知识点编号', '知识点', '登记索引', '章节', '印刷页', 'PDF 页', '国家平台图号', '定位说明',
                 '配题或阅读原件', '原书影', '定位依据', '使用说明']]
    # Load each subject once and keep the two independent placements on a page distinct.
    groups = []
    registry = {s: BASE['curriculum'](stem) for s, stem in STEMS.items()}
    for key in [*history, *(k for k in added if k not in history)]:
        old, change, page = history.get(key), revised.get(key), added.get(key)
        subject = old['学科'] if old else page['subject']
        topics, bank, rules = registry[subject]
        topic = topics[key[0]]
        ed = topic['editions'][key[1]]
        code = page['id'] if page else old['题组']
        ids = ed.get('diagnostic_questions', [])
        if topic['subject'] != subject or bool(code) != bool(ids):
            raise ValueError(f'配题登记不符 {key}')
        book = int(old['选修册']) if old else None
        image = int(old['书影编号']) if old else None
        scan = old['原书影'] if old else ''
        if change:
            if (ed != change['current'] or change['subject'] != subject or
                    (book, image, scan) != (change['book'], change['image'], change['previous']['reference'])):
                raise ValueError(f'原书影与现有定位不符 {key}')
        elif old and ed['reference'] != scan:
            raise ValueError(f'缺少定位更正记录 {key}')
        if page:
            if (any(page[k] != ed[k] for k in ('name', 'volume', 'grade', 'chapter', 'reference'))
                    or page['topic_grade'] != topic['grade'] or ids != page['questions']
                    or page['counts_as_original_page'] != (code == 'V205')):
                raise ValueError(f'新题与原件登记不符 {code}')
        source = change or page
        printed = source['printed'] if source else int(old['纸本页']) if old['纸本页'].isdigit() else None
        pdf = source['pdf'] if source else None
        slide = page.get('slide') if page else None
        if (pdf and not ed['reference'].endswith(f'#page={pdf}')) or (
                slide and not ed['reference'].endswith(f'/{slide}.jpg')):
            raise ValueError(f'文件页或国家平台图号不符 {key}')
        label = locator(printed, pdf, slide, image)
        note = ed['location']
        reason = page['reason'] if page else SCAN_NOTES.get((book, image), '')
        kind = ('原登记补页' if code == 'V205' else '另册选练' if page else
                '原书对照' if change else '沿用书影')
        readings.append([code, subject, book, image, ed['name'], ed['volume'], ed['grade'], topic['grade'],
                         topic['id'], topic['title'], key[1], ed['chapter'], printed, pdf, slide,
                         ed['location'], ed['reference'], scan, kind, reason])
        if not code:
            continue
        pair = [bank[qid] for qid in ids]
        if ([q.get('transfer', False) for q in pair] != [False, True]
                or any(q['topic'] != topic['id'] for q in pair)):
            raise ValueError(f'基础题或迁移题不匹配 {code}')
        standards = align(rules, topic['id'], ids)
        if page and not any(rule['standard'] == page['standard'] and rule['kind'] == '题组'
                            and rule['section'] == page['section'] for rule in standards):
            raise ValueError(f'未核到新题共同课标 {code}')
        if book:
            volume = f'选修{book} · {BOOKS[book-1]}'
        elif code == 'V051':
            volume = '高三地理 · 干旱专题'
        else:
            volume = ed['volume'] + ' · ' + ed['name'].split('（')[0]
        links = []
        if scan and ed['reference'] != scan:
            links.append(dict(label='对读原书影', url=scan))
        if page:
            for item in page['sources'][1:]:
                if item['url'] in (scan, ed['reference'], ed.get('reader')):
                    continue
                text = f"另见印刷第 {item['printed']} 页" if item.get('printed') else '辅助资料'
                links.append(dict(label=text, url=item['url']))
        if ed.get('reader') and ed['reader'] not in (scan, ed['reference']):
            links.append(dict(label='阅读入口', url=ed['reader']))
        reading = dict(chapter=ed['name'], page=label, previous='', scope='direct', note=note,
                       reason=reason,
                       reference=ed['reference'], kind=kind, links=links)
        groups.append(dict(id=code, subject=subject, volume=volume, grade=ed['grade'],
                           topic_grade=topic['grade'], topic=topic['id'], title=topic['title'],
                           chapter=ed['chapter'], page=label, reference=ed['reference'],
                           readings=[reading], standards=standards, unit=ed['unit'],
                           questions=[BASE['exercise'](q) for q in pair]))
    if len(groups) != len(pages) + 204 or len({g['id'] for g in groups}) != len(groups):
        raise ValueError('原有地理题组缺漏或编号重复')
    groups.sort(key=lambda g: (0, g['id']) if g['id'].startswith('V') else (1,))
    return groups, readings


def tables(records, readings):
    files = BASE['tables'](records)
    files['readings.csv'] = sheet(readings)
    rows = [['题组', '课标编号', '课标关联范围', '课标条款', '课标印刷页', '课标原件', '基础题', '迁移题']]
    for group in records:
        one, two = [q['id'] for q in group['questions']]
        for rule in group['standards']:
            kind = rule['kind']
            rows.append([group['id'], rule['standard'], kind, rule['section'], rule['printed'],
                         rule['reference'], one if kind in ('题组', '仅基础题', '基础题') else '',
                         two if kind in ('题组', '仅迁移题', '迁移题') else ''])
        if not group['standards']:
            rows.append([group['id'], '', '暂无直接登记', '', '', '', '', ''])
    files['standards.csv'] = sheet(rows)
    return files


def render(records, role):
    if role == 'student':
        # Only general headings, the location and the two tasks belong on a worksheet.
        public = []
        for g in records:
            if g['id'].startswith('G'):
                title = g['unit']
            else:
                title = LABELS.get(g['id'], '科学观察与记录')
            public.append(dict(g, title=title, chapter=g['subject'] + ' · 基础与迁移', readings=[]))
        records = public
    text = READER['render'](records, role).decode()
    return (text.replace('初中物理与小学科学原页 · 高中物理课标', TITLE)
            .replace('R784', 'R789')
            .replace('印刷页、PDF 页、平台图号、课名或组号', '选修册、组号、印刷页、PDF 页或书影')
            .replace('“印刷第35页”“PDF38”或“第69图”', '“选修2”“G1-04-1”“印刷120”“PDF15”或“书影59”')).encode()


def reader_js():
    # Preserve the shared scoring, per-group state, hash navigation and print lifecycle.
    js = (HERE.parent / 'R784/reader.js').read_text(encoding='utf-8')
    start = js.index('  // Keep book folios')
    end = js.index('  function link(', start)
    js = js[:start] + r"""
  const index = groups.map(row => {
    const fields = [row.id, row.volume, row.title, row.chapter, ...row.questions.map(q => q.prompt)];
    const pages = Array.from(normalized(row.page).matchAll(/(印刷|pdf|国家平台|书影)第(\d+)(页|图)/g),
      ([,kind,n,suffix]) => ({kind, n:Number(n), suffix}));
    return {row, fields:fields.map(normalized), pages};
  });

  function match(item, query) {
    if (['地理','科学','生物'].includes(query)) return item.row.subject === query;
    const volume = /^(?:选修|册号?)([1-7])册?$/.exec(query) || /^第([1-7])册$/.exec(query);
    if (volume) return item.row.volume.startsWith('选修' + volume[1] + ' ');
    const page = /^(印刷|pdf|书影|(?:国家)?平台|图)?第?(\d+)(页|图)?$/.exec(query);
    if (!page) return item.fields.some(text => text.includes(query));
    const [, prefix, digits, suffix] = page;
    return item.pages.some(p => p.n === Number(digits) && (!suffix || suffix === p.suffix) &&
      (!prefix || prefix === p.kind || (prefix === '图' && p.suffix === '图') ||
       (prefix === '平台' && p.kind === '国家平台')));
  }
""" + js[end:]
    start = js.index('  function pageBlock(')
    end = js.index("    const section = el('standards');", start)
    js = js[:start] + """
  function showReading(row) {
    const practice = el('practice'), readings = el('readings');
    practice.replaceChildren(node('h3','配题定位'),node('p', row.chapter,'chapter'),node('p',row.page,'page'));
    if (!teacher) {
      readings.replaceChildren(node('h3','作答提示'),
        node('p','请根据题目和配图作答。印刷页、PDF 页和图号分别编号。','note'));
      return;
    }
    const item = row.readings[0];
    link(practice,item.kind === '沿用书影' ? '打开原书影' : '打开原件',row.reference);
    readings.replaceChildren(node('h3',item.kind), node('p',item.chapter,'chapter'),node('p',item.note,'note'));
    if (item.reason && item.reason !== item.note) readings.append(node('p',item.reason,'note'));
    for (const other of item.links) {
      link(readings,other.label,other.url);
      readings.append(document.createTextNode('　'));
    }
""" + js[end:]
    return (js.replace("node('p', standard.section)",
                       "node('p', standard.section + (standard.printed && !standard.section.includes('第') ? ' · 课标第' + standard.printed + '页' : ''))")
            .replace("'知识点主年级 · ' + gradeNames[row.topic_grade]",
                     "'用书 · ' + gradeNames[row.grade] + '　知识点 · ' + gradeNames[row.topic_grade]")).encode()


def documents():
    records, readings = collect()
    files = tables(records, readings)
    files['index.html'] = render(records, 'student')
    files['teacher.html'] = render(records, 'teacher')
    files['reader.js'] = reader_js()
    files['reader.css'] = (HERE.parent / 'R783/reader.css').read_bytes() + b"""
@media print {
  .option {padding-block:.35mm}
  aside p.note {font-size:9pt}
  figure svg {max-height:31mm}
  #standards {font-size:9pt}
}
"""
    for name in PROOFS:
        files['teacher/' + name] = (HERE / name).read_bytes()
    return files


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true', help='写出交接表和离线包')
    args = parser.parse_args()
    files = documents()
    if args.write:
        for name in TABLES:
            (HERE / name).write_bytes(files[name])
        with ZipFile(PACK, 'w') as archive:
            for name, content in sorted(files.items()):
                entry = ZipInfo(name)
                entry.create_system = 3
                entry.external_attr = 0o100644 << 16
                archive.writestr(entry, content, compress_type=ZIP_DEFLATED)
    with ZipFile(PACK) as archive:
        if archive.namelist() != sorted(files) or any(archive.read(k) != v for k, v in files.items()):
            raise ValueError('练习包与现有课程登记不符')
    if any((HERE / name).read_bytes() != files[name] for name in TABLES):
        raise ValueError('交接表与练习包不一致')
    print(f"R789 · 7 册选修，204 组地理旧题与 {len(read(HERE / 'pages.json'))} 组新题")


if __name__ == '__main__':
    main()
