"""Package the supplementary readings and verify the checked-in R790 workbook."""
import argparse
import csv
import io
import json
from pathlib import Path
from runpy import run_path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo


HERE = Path(__file__).resolve().parent
PACK = HERE / 'Knowhow-R790-handoff.zip'
TITLE = '原页对读与跨册练习'
SUPPLEMENT = run_path(str(HERE.parent / 'R787/build.py'))
BASE, READER = SUPPLEMENT['BASE'], SUPPLEMENT['READER']
read, sheet, TABLES = BASE['read'], BASE['sheet'], SUPPLEMENT['TABLES']
STEMS = {'信息科技': 'information-technology-senior', '科学': 'science', '地理': 'geography'}


def page_label(r):
    """The image number never substitutes for a PDF page or a printed folio."""
    label = f"印刷第 {r['printed']} 页"
    if r['format'] == 'image':
        if r['pdf'] is not None or r['leaf'] != r.get('slide', r['leaf']):
            raise ValueError(f"平台图号有误 {r['id']}")
        return label + f" · 国家平台第 {r['leaf']} 图"
    if not r['pdf'] or r['leaf'] != r['pdf'] or not r['reference'].endswith(f"#page={r['pdf']}"):
        raise ValueError(f"PDF 页有误 {r['id']}")
    return label + f" · PDF 第 {r['pdf']} 页"


def references(r):
    seen = {r['reference']}
    for entry in r['sources'][1:]:
        if entry['url'] in seen:
            continue
        seen.add(entry['url'])
        label = (f"另见印刷第 {entry['printed']} 页" if entry.get('printed') else
                 f"另见 PDF 第 {entry['pdf']} 页" if entry.get('pdf') else '补充材料')
        yield dict(label=label, url=entry['url'])
    if r.get('reader') and r['reader'] not in seen:
        yield dict(label='阅读入口', url=r['reader'])


def groups(rows):
    if not rows or len({r['id'] for r in rows}) != len(rows):
        raise ValueError('练习组为空或编号重复')
    pending = {r['id']: r for r in read(HERE.parent / 'R789/remaining.json')}
    registry = {s: BASE['curriculum'](STEMS[s]) for s in {r['subject'] for r in rows}}
    result = []
    for r in rows:
        code, subject, key = r['id'], r['subject'], r['topic']
        gap = pending[r['original']]
        topics, bank, rules = registry[subject]
        topic = topics[key]
        book = topic['editions'][r['index']]
        clause, = [c for c in rules[r['standard']] if c['section'] == r['section']]
        pair = [bank[q] for q in r['questions']]
        if (r['counts_as_original_page'] is not False or gap['topic'] != key
                or (r['name'], r['volume']) == (gap['edition'], gap['volume'])
                or any(book.get(k) != r.get(k) for k in ('name', 'volume', 'chapter', 'location',
                                                          'reader', 'unit', 'reference'))
                or (topic['title'], topic['grade'], topic['subject']) != (r['title'], r['topic_grade'], subject)
                or book.get('grade_range', [book.get('grade')] * 2) != [r['grade'], r['end_grade']]
                or book['diagnostic_questions'] != r['questions']
                or [q['transfer'] for q in pair] != [False, True]
                or any(q['topic'] != key or q['type'] != 'choice' for q in pair)
                or key not in clause['topics'] or not set(r['questions']) <= set(clause['questions'])
                or clause['reference'] != r['standard_reference']):
            raise ValueError(f'{code} 的配题、册别或课标登记不符')
        label = page_label(r)
        reading = dict(chapter=r['name'], page=label, previous=gap['volume'], scope='context',
                       reference=r['reference'], note=r['sources'][0]['locator'], reason=r['reason'],
                       links=list(references(r)))
        rule = dict(kind='题组', section=r['section'], reference=r['standard_reference'],
                    pages=r['standard_pages'], sources=r['standard_sources'])
        result.append(dict(id=code, subject=subject, topic=key, title=r['title'], grade=r['grade'],
                           topic_grade=r['topic_grade'], volume=r['volume'] + ' · ' + r['name'],
                           chapter=r['chapter'], page=label, reference=r['reference'],
                           readings=[reading], standards=[rule], questions=[BASE['exercise'](q) for q in pair]))
    return result


def tables(rows, records):
    files = BASE['tables'](records)
    # Preserve the original numeric starting-grade column and its position.
    review = list(csv.reader(io.StringIO(files['review.csv'].decode('utf-8-sig'))))
    review[0].append('用书结束年级')
    for line, row in zip(review[1:], rows, strict=True):
        line.append(row['end_grade'])
    files['review.csv'] = sheet(review)
    readings = [['题组', '原登记号', '学科', '资料名称', '册次', '用书年级', '用书结束年级', '知识点主年级',
                 '知识点', '章节', '印刷页', 'PDF 页', '国家平台图号', '原件', '原页线索', '使用说明',
                 '其他相关页', '计入原登记页']]
    standards = [['题组', '课标关联范围', '课标编号', '课标条款', '课标原件', '印刷页', '课标其他页',
                  '基础题', '迁移题']]
    for r in rows:
        readings.append([r['id'], r['original'], r['subject'], r['name'], r['volume'], r['grade'],
                         r['end_grade'], r['topic_grade'], r['title'], r['chapter'], r['printed'], r['pdf'],
                         r['leaf'] if r['format'] == 'image' else '', r['reference'], r['sources'][0]['locator'],
                         r['reason'], '　'.join(s['url'] for s in r['sources'][1:]), '否'])
        standards.append([r['id'], '题组', r['standard'], r['section'], r['standard_reference'],
                          '、'.join(map(str, r['standard_pages'])),
                          '　'.join(s['url'] for s in r['standard_sources'][1:]), *r['questions']])
    files['readings.csv'] = sheet(readings)
    files['standards.csv'] = sheet(standards)
    return files


def render(rows, records, role):
    if role == 'student':
        # Then R784 projects an allowlist of fields, discarding IDs, links, answers and comments.
        records = [dict(group, title=r['student_title'], chapter=r['subject'] + ' · 基础与迁移', readings=[])
                   for r, group in zip(rows, records, strict=True)]
    html = READER['render'](records, role).decode()
    return (html.replace('初中物理与小学科学原页 · 高中物理课标', TITLE).replace('R784', 'R790')
            .replace('印刷页、PDF 页、平台图号、课名或组号', '学科、组号、主题、印刷页或 PDF 页')
            .replace('“印刷第35页”“PDF38”或“第69图”', '“印刷第20页”“PDF28”或题组编号')).encode()


def reader_js(rows):
    # Share the R787 reader's scoring, group state, page filters and print lifecycle.
    script = SUPPLEMENT['reader_js']().decode()
    ends = {r['id']: r['end_grade'] for r in rows if r['end_grade'] != r['grade']}
    peers = {r['id']: other['id'] for r in rows for other in rows
             if r['original'] == other['original'] and r['id'] != other['id']}
    script = script.replace('  const gradeNames =',
                            f'  const ends = {json.dumps(ends)}, peers = {json.dumps(peers)};\n  const gradeNames =')
    return (script.replace("query === '科学' || query === '信息科技'", "subjects.has(query)")
            .replace("  function match(item, query) {", """  const subjects = new Set(groups.map(g => g.subject));
  const codes = new Set(groups.map(g => normalized(g.id)));
  function match(item, query) {
    if (codes.has(query)) return normalized(item.row.id) === query;
    const standard = /^课标(?:印刷)?第?(\\d+)页?$/.exec(query);
    if (standard) return teacher && item.row.standards.some(s => s.pages.includes(Number(standard[1])));""")
            .replace("'知识点主年级 · ' + gradeNames[row.topic_grade]",
                     "'用书 · ' + gradeNames[row.grade] + (ends[row.id] ? '至' + gradeNames[ends[row.id]] : '')"
                     " + '　知识点 · ' + gradeNames[row.topic_grade]")
            .replace("    showReading(row);", """    showReading(row);
    const other = peers[row.id];
    if (other) {
      const button = node('button', '同点对读 · ' + other);
      button.id = 'peer';
      button.type = 'button';
      button.onclick = () => {
        if (!visible.some(g => g.id === other)) reset();
        filter(other);
        el('peer').focus({preventScroll:true});
      };
      el('readings').append(button);
    }""")
            .replace("'查看课标', standard.reference", "'课标第' + standard.pages[0] + '页', standard.reference")
            .replace("      section.append(block);", """      const links = node('span');
      links.append(block.lastElementChild);
      for (const other of standard.sources.slice(1)) {
        links.append(document.createTextNode('　'));
        link(links, '课标第' + other.printed + '页', other.url);
      }
      block.append(links);
      section.append(block);""")).encode()


def documents():
    rows = read(HERE / 'pages.json')
    records = groups(rows)
    files = tables(rows, records)
    files['index.html'] = render(rows, records, 'student')
    files['teacher.html'] = render(rows, records, 'teacher')
    files['reader.js'] = reader_js(rows)
    files['reader.css'] = (HERE.parent / 'R783/reader.css').read_bytes() + b"""
#peer {display:block;color:var(--teal);margin-top:.75rem}
@media print {#peer {display:none}}
"""
    files['teacher/remaining.csv'] = (HERE.parent / 'R789/remaining.csv').read_bytes()
    for path in HERE.glob('*.json'):
        files['teacher/' + path.name] = path.read_bytes()
    return files


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true', help='写出三份交接表和练习包')
    args = parser.parse_args()
    files = documents()
    if args.write:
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
            raise ValueError('离线包和本地题证不一致')
    if any((HERE / name).read_bytes() != files[name] for name in TABLES):
        raise ValueError('交接表与练习包不一致')
    count = len(read(HERE / 'pages.json'))
    print(f'R790 · {count} 组补充阅读，{count * 2} 道练习')


if __name__ == '__main__':
    main()
