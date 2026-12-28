"""Build or verify the R788 offline workbook for the registered web readings."""
import argparse
from pathlib import Path
from runpy import run_path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

HERE = Path(__file__).resolve().parent
PACK = HERE / 'Knowhow-R788-handoff.zip'
TABLES = ('review.csv', 'readings.csv', 'standards.csv')
READER = run_path(str(HERE.parent / 'R784/build.py'))
BASE = READER['BASE']
before_r793 = run_path(str(HERE.parents[1] / 'tests/r761_placements.py'))['before_r793']
read, sheet = BASE['read'], BASE['sheet']
STEMS = {'信息科技': 'information-technology-senior', '化学': 'chemistry', '历史': 'history',
         '地理': 'geography', '思想政治': 'politics', '生物': 'biology'}
PAGE = '网页资料 · 未核印刷页'
# Neutral captions keep the publisher's explanations and source-specific cues off the worksheet.
CAPTIONS = {
    'V016': '移动应用测试', 'V030': '化学研究资料', 'V031': '循环利用率', 'V032': '流程图阅读',
    'V033': '电网储能', 'V034': '历史论文写作', 'V035': '离线地图', 'V036': '积云观察',
    'V037': '北方星空', 'V038': '钓鱼岛相关材料（一）', 'V039': '海洋矿产', 'V040': '海山调查',
    'V041': '我国自然灾害', 'V042': '西南地质灾害', 'V043': '钓鱼岛相关材料（二）',
    'V044': '我国水资源', 'V045': '学校地震应急', 'V046': '冬季大气污染',
    'V047': '污染治理', 'V048': '地表水监测', 'V049': '空气质量', 'V050': '卫星导航',
    'V051': '干旱记录', 'V052': '假彩色影像', 'V053': '图莱里湖', 'V054': '遥感仪器',
    'V056': '连续水质监测', 'V057': '蝗灾调查', 'V058': '沙丘样带', 'V059': '地形剖面',
    'V060': '景观速写', 'V061': '野外实习', 'V062': '《论语》选读', 'V063': '《老子》选读',
    'V066': '古希腊哲学资料（一）', 'V067': '古希腊哲学资料（二）', 'V070': '《孔子世家》选读',
    'V071': '《老子韩非列传》选读（一）', 'V072': '《老子韩非列传》选读（二）',
    'V074': '改革开放大事记', 'V075': '居民消费价格指数', 'V076': '工业企业统计表',
    'V081': '货币与物价', 'V086': '《大学章句》选读', 'V087': '《理想国》选读',
    'V088': '哲学原典阅读', 'V089': '《传习录》选读', 'V100': '债券资料',
    'V101': '投资术语', 'V103': '财政决算', 'V106': '《韩非子》选读',
    'V124': '公共信息发布', 'V125': '公共事件材料', 'V129': '公共卫生统计',
    'V130': '接种登记资料', 'V131': '生物技术词汇', 'V134': '细胞资料库',
    'V135': '野生动物名录', 'V140': '检测报告阅读', 'V141': '医学术语',
    'V142': '筛查数据', 'V143': '细胞术语', 'V145': '生物学术语', 'V146': '史料与名录',
}


def groups(rows):
    """Check the edition and the two registered questions before projecting the readers."""
    gaps = {r['id']: r for r in read(HERE.parent / 'R785/remaining.json')
            if r['kind'] == 'web' and r['subject'] in STEMS}
    if [r['id'] for r in rows] != sorted(gaps) or gaps.keys() != CAPTIONS.keys():
        raise ValueError('网页资料清单缺失、重复或顺序有误')
    # The chemistry registry names the clause but stores the source PDF separately.
    chemistry = {r['section']: r['standard_sources'][0]['url']
                 for revision in ('R751', 'R755') for r in read(HERE.parent / revision / 'alternates.json')
                 if r['subject'] == '化学'}
    result = []
    for subject, stem in STEMS.items():
        topics, bank, rules = BASE['curriculum'](stem)
        for r in rows:
            if r['subject'] != subject:
                continue
            code, key, ids = r['id'], r['topic'], r['questions']
            topic, gap = topics[key], gaps[code]
            ed = before_r793(topic)[r['index']]
            pair = [bank[qid] for qid in ids]
            if (gap['topic'] != key or topic['subject'] != subject
                    or gap['subject'] != subject or (ed['name'], ed['volume']) != (gap['edition'], gap['volume'])
                    or r['reader'].partition('#')[0] != r['url'] or not r['locator'].strip()
                    or ed['reference'] != r['reference'] or ed['reader'] != r['reader']
                    or r['printed'] is not None or r['pdf'] is not None or r['counts_as_original_page'] is not False
                    or r['title'] != topic['title']
                    or ed['grade'] != r['grade'] or ed['chapter'] != r['chapter']
                    or ed['diagnostic_questions'] != ids or [q['transfer'] for q in pair] != [False, True]
                    or any(q['topic'] != key for q in pair)):
                raise ValueError(f'{code} 的原稿、定位或配题与题库不符')
            matches = []
            for source, clauses in rules.items():
                for c in clauses:
                    if key in c['topics'] and set(ids) <= set(c['questions']):
                        url = c.get('reference') or chemistry[c['section']]
                        matches.append(dict(kind='题组', standard=source, section=c['section'], reference=url))
            if not matches:
                raise ValueError(f'{code} 未找到基础和迁移题共同登记的课标')
            reading = dict(chapter=ed['name'], page=PAGE, previous='', scope='direct',
                           reference=r['reader'], note=r['locator'], original=gap['reference'])
            result.append(dict(id=code, subject=subject, topic=key, title=topic['title'], grade=r['grade'],
                               topic_grade=topic['grade'], volume=ed['volume'], chapter=ed['chapter'],
                               page=PAGE, location=ed['location'], reference=ed['reference'],
                               readings=[reading], standards=matches,
                               questions=[BASE['exercise'](q) for q in pair]))
    return sorted(result, key=lambda g: g['id'])


def tables(rows, records):
    files = BASE['tables'](records)
    review = [['题组', '学科', '资料名称', '资料年级', '知识点主年级', '知识点编号', '知识点',
               '配题章节', '配题定位', '配题原件', '基础题', '迁移题', '两题共同对应条款数']]
    readings = [['题组', '学科', '发布方或来源', '资料名称', '登记网址', '原文定位', '定位链接',
                 '核验网址', 'SHA-256', '页码状态']]
    rules = [['题组', '课标编号', '课标关联范围', '课标条款', '课标原件', '基础题', '迁移题']]
    for r, g in zip(rows, records, strict=True):
        source, = g['readings']
        review.append([g['id'], g['subject'], g['volume'], g['grade'], g['topic_grade'], g['topic'],
                       g['title'], g['chapter'], g['location'], g['reference'], *r['questions'], len(g['standards'])])
        readings.append([g['id'], g['subject'], source['chapter'], g['volume'], source['original'],
                         r['locator'], r['reader'], r['url'], r['sha256'], PAGE])
        for rule in g['standards']:
            rules.append([g['id'], rule['standard'], rule['kind'], rule['section'],
                          rule['reference'], *r['questions']])
    files.update(zip(TABLES, map(sheet, (review, readings, rules))))
    return files


def render(records, role):
    if role == 'student':
        records = [dict(g, title=CAPTIONS[g['id']], volume='网页阅读', chapter='基础题与迁移题',
                        readings=[]) for g in records]
    html = READER['render'](records, role).decode()
    controls = """<div class="filters">
      <label>学科<select id="subject"><option value="">全部学科</option></select></label>
      <label>年级<select id="grade"><option value="">全部年级</option></select></label>
    </div>"""
    return (html.replace('初中物理与小学科学原页 · 高中物理课标', '网页资料阅读与练习')
            .replace('R784', 'R788').replace(html[html.index('<label>册别'):html.index('<label>搜索')], controls + '\n    ')
            .replace('印刷页、PDF 页、平台图号、课名或组号', '组号、主题或题干关键词')
            .replace('“印刷第35页”“PDF38”或“第69图”', '“V016”“北极星”或“空气质量”')).encode()


def reader_js():
    """Use the R784 question, navigation, scoring, state and print handlers."""
    script = (HERE.parent / 'R784/reader.js').read_text(encoding='utf-8')
    script = script.replace("book = el('book')", "subject = el('subject'), grade = el('grade')")
    start, end = script.index('  for (const volume'), script.index('  function link(')
    script = script[:start] + """
  const normalized = value => value.normalize('NFKC').toLowerCase().replace(/\\s+/g, '');
  const index = groups.map(row => ({
    row, fields: [row.id,row.subject,row.title,row.volume,row.chapter,
                  ...row.questions.map(q => q.prompt), ...row.readings.flatMap(r => [r.chapter,r.note]),
                  ...(row.standards || []).map(s => s.section)].map(normalized)
  }));
  function match(item, query) {
    return (!subject.value || subject.value === item.row.subject) &&
           (!grade.value || Number(grade.value) === item.row.grade) &&
           item.fields.some(text => text.includes(query));
  }
""" + script[end:]
    start, end = script.index('  function pageBlock'), script.index("    const section = el('standards');")
    script = script[:start] + """
  function showReading(row) {
    const practice = el('practice'), readings = el('readings');
    if (!teacher) {
      practice.replaceChildren(node('h3','作答提示'),node('p','先读题目给出的材料，再分别作答。'));
      readings.replaceChildren(node('p','可以离线完成。打印本组可保留当前作答。','note'));
      return;
    }
    const [source] = row.readings;
    practice.replaceChildren(node('h3','配题定位'),node('p',row.chapter,'chapter'));
    if (!row.location.endsWith(source.note)) practice.append(node('p',row.location,'note'));
    if (source.original !== row.reference) link(practice,'打开配题附件',row.reference);
    readings.replaceChildren(node('h3','原文定位'),node('p',source.chapter,'chapter'),
      node('p',row.page,'page'),node('p',source.note,'note'));
    link(readings,'联网查看正文',source.reference);
    if (source.original !== source.reference) {
      readings.append(document.createTextNode('　'));
      link(readings,'登记网址',source.original);
    }
""" + script[end:]
    return (script.replace("(!book.value || item.row.volume === book.value) && ", '')
            .replace("book.value = '';", "subject.value = grade.value = '';")
            .replace('book.onchange =', 'subject.onchange = grade.onchange =')
            .replace('  function show(i, update = true) {', """
  for (const s of new Set(groups.map(g=>g.subject))) subject.add(new Option(s,s));
  for (const n of Array.from(new Set(groups.map(g=>g.grade))).sort((a,b)=>a-b)) {
    grade.add(new Option(gradeNames[n],String(n)));
  }
  function show(i, update = true) {""")).encode()


def documents():
    rows = read(HERE / 'anchors.json')
    records = groups(rows)
    files = tables(rows, records)
    files['index.html'] = render(records, 'student')
    files['teacher.html'] = render(records, 'teacher')
    files['reader.js'] = reader_js()
    files['reader.css'] = (HERE.parent / 'R783/reader.css').read_bytes() + b"""
@media screen {
 .filters{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.55rem}
 nav{grid-template-columns:minmax(16rem,1fr) minmax(10rem,1.3fr) minmax(17rem,auto)}
 @media(max-width:53rem){
   nav{grid-template-columns:minmax(0,1fr) auto}
   .filters{grid-column:1/-1}
   nav .filters label{grid-column:auto}
   nav>label:nth-child(2){grid-column:1}
   #reset{grid-row:2}
 }
}
"""
    for name in ('anchors.json', 'changes.json', 'editions.json'):
        files['teacher/' + name] = (HERE / name).read_bytes()
    files['teacher/remaining.csv'] = (HERE.parent / 'R785/remaining.csv').read_bytes()
    return files


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    files = documents()
    if parser.parse_args().write:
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
            raise ValueError('练习包与题库或来源记录不符')
    if any((HERE / name).read_bytes() != files[name] for name in TABLES):
        raise ValueError('交接表与练习包不符')
    print(f'R788 · {len(CAPTIONS)} 组网页资料阅读，{2 * len(CAPTIONS)} 道练习，原登记待核清单不变')


if __name__ == '__main__':
    main()
