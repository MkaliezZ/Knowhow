"""Extend the paired workbook with grade and locator filters and five source exercises."""
from pathlib import Path
from runpy import run_path
from urllib.parse import unquote, urlsplit
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo
import argparse
import json

HERE = Path(__file__).resolve().parent
CHECK = run_path(str(HERE / 'verify.py'))
BASE = run_path(str(HERE.parent / 'R797/build.py'))
PACK = HERE / 'Knowhow-R802-handoff.zip'
PROJECTS = CHECK['PROJECTS']
EXTRA = ('atlas', 'chemistry', 'air')


def activity(code):
    air = 'https://www.hjgcjsxb.org.cn/cn/article/pdf/preview/10.12153/j.issn.1674-991X.20200087.pdf'
    tasks = {
        'V030': (
            '两个网址能算两份独立证据吗？',
            [('图书馆清单', 'https://content.library.utoronto.ca/copyright/PredatoryPublishersChecklist2024_0.pdf'),
             ('研究处清单', 'https://research.utoronto.ca/media/1164/download')],
            '两份下载的 181,441 个字节逐一相同。两个入口共用一份清单，不能据此声称做过两次独立测量。'),
        'V046': (
            '读北京一行，比较两个指标在哪一天达到峰值。',
            [('图 2(a) · 印刷第 520 页', air + '#page=4'), ('正文 · 印刷第 528 页', air + '#page=12')],
            '2 月 11–13 日，北京的日均 PM₂.₅ 浓度在 12 日最高，AQI 在 13 日最高。两项都不能单独检验区域白天的预报。'),
        'V047': (
            '交通量变化能直接推算监测浓度的变化吗？',
            [('图 2(a) · 印刷第 520 页', air + '#page=4'), ('图 3 · 印刷第 521 页', air + '#page=5')],
            '分别标注交通量、污染物排放量和监测浓度。图 2(a) 按日统计，图 3 取每日 08 时，时间范围不同。'),
        'V051': (
            '按脚注 84 回查五类干旱，分类次序能否当作发生次序？',
            [('表 4-22 · 印刷 4-17 · PDF 第 99 页',
              'https://onondaga.gov/planning/wp-content/uploads/sites/260/2026/05/Onondaga-County-HMP-Volume-1_new.pdf#page=99')],
            '表格按类别列定义，沿用原网页的次序并改写措辞。分类表没有给出每次事件的发生顺序。'),
        'V053': (
            '图注写左右，图却排成上下。如何核定两幅图的日期？',
            [('图 4-3 · PDF 第 184 页',
              'https://www.waterboards.ca.gov/water_issues/programs/sgma/docs/tulare-lake/202403-tulare-lake-pbh-final-staff-report.pdf#page=184')],
            '以湖区边界和水面形状匹配 NASA 原图。上图为 2023 年 2 月 1 日，下图为 4 月 30 日。报告本页未印页码。'),
    }
    if code in tasks:
        task, links, note = tasks[code]
        return dict(task=task, links=links, guide=note)


def locator(code, url):
    if code in PROJECTS:
        items = []
        for number, keyword, start in PROJECTS[code]:
            place = '项目' + number + '“' + keyword + '”'
            items.append(place + (f'，目录列从第 {start} 页起' if start else ''))
        return '出版社目录', '打开“图书目录”，找' + '、'.join(items) + '。项目目录不能证明知识点在正文哪一页。'
    if code == 'V065':
        return '通稿对照', '原站未取到正文。通过新华社通稿核对日期，另册版号只适用于报纸。'
    if code == 'V143':
        return '词条编号', '在词典数据中查 termId 556412，核对语言和词名。'
    if code == 'V206':
        return '观测记录', '选择 record_id 为 3292 的 13 个整点。时间列用 UTC，水位列用毫米。'
    anchor = unquote(urlsplit(url).fragment)
    if not anchor:
        raise ValueError('缺少原稿定位 ' + code)
    if ':~:text=' in anchor:
        return '原文检索', '如果没有自动定位，在页内查找“' + anchor.split(':~:text=', 1)[1] + '”。'
    return '网页锚点', '定位到 #' + anchor + '。若阅读器停在页首，按上方的栏目说明查找。'


def script():
    text = (BASE['HERE'] / 'reader.js').read_text()
    edits = [
        ('  const searchable =', (HERE / 'finder.js').read_text() + '\n  const searchable =', 1),
        ('row.title, row.discussion,', 'row.title, row.discussion, row.tip, row.activity?.task,', 1),
        ("    const expanded = panel.querySelector('details')?.open;",
         """    const expanded = panel.querySelector(':scope > details')?.open;
    const activityOpen = panel.dataset.code === current.id && panel.querySelector('.activity')?.open;
    panel.dataset.code = current.id;""", 1),
        ('    panel.replaceChildren(source(side, item));',
         """    panel.replaceChildren(source(side, item));
    const activity = panel.querySelector('.activity');
    if (activity) activity.open = Boolean(activityOpen);""", 1),
        ('    return header;', '    if (first) addGuide(header, current);\n    return header;', 1),
        ('visible = rows.filter((r, i) => (', 'visible = rows.filter((r, i) => fits(r) && (', 1),
        ("subject.value = search.value = '';", 'resetFilters();', 2),
        ("['课标表', 'standards.csv']", """['课标表', 'standards.csv'],
        ['干旱与湖泊', 'teacher/atlas.md'], ['空气质量', 'teacher/air.md'], ['来源核对', 'teacher/chemistry.md']""", 1),
    ]
    for old, new, expected in edits:
        if text.count(old) != expected:
            raise ValueError('阅读器界面已变 ' + old)
        text = text.replace(old, new)
    return text.encode()


def documents():
    rows, files = BASE['collect']()
    template = (BASE['HERE'] / 'reader.html.in').read_text().replace('R797', 'R802')
    template = template.replace('  <div id="empty"', '''  <div class="finders">
    <label>定位方式<select id="method"><option value="">全部方式</option></select></label>
    <label>任一侧用书年级<select id="year"><option value="">全部年级</option></select></label>
  </div>
  <div id="empty"''')
    for teacher, name in ((False, 'index.html'), (True, 'teacher.html')):
        public = []
        for row in rows:
            code = row['id']
            group = dict(row) if teacher else BASE['student'](row)
            group['method'], group['tip'] = locator(code, group['registered']['url'])
            if code == 'V016':
                group['registered']['extra'] = dict(title='课程源稿第 92–106 行',
                    url='https://github.com/MobileCSP/MobileCSP/blob/a2a17347b9619df8728594b17bb83af2a78a7d1e/'
                        '_sources/Unit1-Getting-Started/App-Inventor-Setup.rst#L92-L106')
            task = activity(code)
            if task:
                if not teacher:
                    del task['guide']
                group['activity'] = task
            public.append(group)
        data = json.dumps(dict(teacher=teacher, rows=public), ensure_ascii=False, separators=(',', ':'))
        files[name] = template.replace('@@DATA@@', data.replace('<', r'\u003c')).encode()
    files['reader.js'] = script()
    files['reader.css'] = (BASE['HERE'] / 'reader.css').read_bytes() + (HERE / 'finder.css').read_bytes()
    files['teacher/sources.csv'] = (HERE / 'sources.csv').read_bytes()
    for name in BASE['PROOFS']:
        files['teacher/' + name] = (BASE['HERE'] / name).read_bytes()
    for stem in EXTRA:
        for suffix in ('.json', '.md'):
            name = stem + suffix
            files['teacher/' + name] = (HERE / name).read_bytes()
    return files


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    files = documents()
    if parser.parse_args().write:
        with ZipFile(PACK, 'w') as out:
            for name, data in sorted(files.items()):
                item = ZipInfo(name)
                item.create_system = 3
                item.external_attr = 0o100644 << 16
                out.writestr(item, data, compress_type=ZIP_DEFLATED)
    with ZipFile(PACK) as archive:
        if archive.namelist() != sorted(files) or any(archive.read(k) != data for k, data in files.items()):
            raise ValueError('离线包与来源或题库不符')
    print('R802 · 原件对读离线包通过复核')
