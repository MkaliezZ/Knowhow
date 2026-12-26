"""Render teacher and learner versions of the Grade 1 spoken practice cards."""
import csv
from hashlib import sha256
from html import escape
import io
import json
from pathlib import Path
from zipfile import ZipFile


HERE = Path(__file__).resolve().parent
DEST = HERE / 'Knowhow-R741-grade-1-oral.zip'
FIELDS = ['组号', '知识点编号', '基础题', '基础参考', '迁移题', '迁移参考', '教师观察点']


def render(pairs, teacher):
    options = sorted({row['版本与册次'] for row, _ in pairs})
    choices = ''.join(f'<option>{escape(s)}</option>' for s in options)
    items = []
    for source, exercise in pairs:
        code, _, first, answer, second, transfer, cue = map(escape, exercise)
        row = {key: escape(value) for key, value in source.items()}
        book = row['版本与册次']
        page = row['教材位置'].partition('页')[0] + '页'
        head = row['知识点'] if teacher else page
        prompts = f'<p><b>想一想</b>{first}</p><p><b>再试试</b>{second}</p>'
        note = ''
        if teacher:
            note = f"""<details>
<summary>参考答案与观察点</summary>
<p><b>基础</b>{answer}</p><p><b>迁移</b>{transfer}</p>
<p><b>留意</b>{cue}</p></details>
<footer><a href="{row['教材原页']}">{row['教材位置']}</a>
<a href="{row['课标原文']}">{row['对应条目']}</a>
<p>复习顺序　数学 · {row['中间知识点']} → {row['跨科学科']} · {row['跨科知识点']}</p></footer>"""
        items.append(f"""<article id="{code}" data-book="{book}">
<div class="meta"><strong>{code}</strong>{book}</div>
<h2>{head}</h2>{prompts}{note}</article>""")
    mode = '教师用' if teacher else '学生用'
    intro = ('请逐题读给孩子听，先听答案，再请孩子说说怎么想。按需展开参考答案后打印。'
             '下方链接指向配套题的教材和课标。口头题由项目另编。' if teacher else
             '请大人把题目读给你听。可以用小棒摆一摆，也可以画一画，再把你的想法说出来。')
    toggle = '<button id="explain">展开答案</button>' if teacher else ''
    tmpl = (HERE / 'oral.html.in').read_text(encoding='utf-8')
    for key, value in [('MODE', mode), ('INTRO', intro), ('OPTIONS', choices),
                       ('ANSWERS', toggle), ('CARDS', '\n'.join(items))]:
        tmpl = tmpl.replace('@@' + key + '@@', value)
    return tmpl.encode('utf-8')


def export(pack, lib):
    with ZipFile(pack) as z, io.TextIOWrapper(
            z.open('teacher/全年级复习题号.csv'), encoding='utf-8-sig') as stream:
        records = [row for row in csv.DictReader(stream) if row['学科'] == '数学'
                   and row['年级'] == '1' and row['中间编号']]
    with (HERE / 'oral.csv').open(encoding='utf-8-sig', newline='') as f:
        fields, *cards = csv.reader(f)
    if fields != FIELDS or len(cards) != 66 or len(records) != 66:
        raise ValueError('一年级口头题列名或题组数量有误')
    # Keep the catalog's question IDs and the printed source. Clarify the direction
    # of reading and distinguish the textbook activity from the spoken extension.
    sources = lib['read'](HERE / 'oral-sources.json')
    for row in records:
        page = sources[row['教材原页']]
        if page.get('pageNote'):
            row['教材位置'] = (f"印刷第 {page['printed']} 页（国家平台第 {page['image']} 图）。"
                           + page['pageNote'])
    pairs = list(zip(records, cards, strict=True))
    for number, (row, card) in enumerate(pairs, 1):
        if (card[:2] != [f'A{number:03}', row['知识点编号']] or len(card) != len(fields)
                or not all(s.strip() for s in card) or row['中间年级'] != '1' or row['跨科年级'] != '1'
                or any(not row[k].startswith('https://') for k in ('教材原页', '课标原文'))):
            raise ValueError(f'第 {number} 组缺少题目、答案或原页依据')
    files = {
        'index.html': render(pairs, True),
        'student/口头练习.html': render(pairs, False),
        'teacher/口头练习.csv': lib['table']([fields, *cards]),
        'teacher/课标与复习题号.csv': lib['table']([
            ['组号', *list(records[0])[1:]],
            *([card[0], *list(row.values())[1:]] for row, card in pairs)]),
        '使用说明.txt': ('完整解压后，教师打开 index.html。学生只需 student 目录。按册次和组号选题，'
                     '逐题读给孩子听，可用小棒或纸笔。教师可展开答案后再打印。\n'
                     '口头练习为原创活动，另附的同页题号、课标和复习路径取自 R741 全年级查询表。'
                     '配套题可查一至九年级分年级题包。查阅教材和课标原件需联网。\n').encode('utf-8'),
    }
    lib['archive'](files, DEST)
    return dict(groups=len(pairs), prompts=len(pairs) * 2,
                sources=len({row['教材原页'] for row in records}),
                sections=len({row['对应条目'] for row in records}),
                sha256=sha256(DEST.read_bytes()).hexdigest())


if __name__ == '__main__':
    import runpy
    build = runpy.run_path(str(HERE / 'build.py'))
    state = build['read'](HERE / 'state.json')
    if state['sha256'] != sha256(build['PACK'].read_bytes()).hexdigest():
        raise ValueError('请先重建六年级练习包和全年级查询表')
    state['oral'] = export(build['PACK'], build['LIB'])
    (HERE / 'state.json').write_text(json.dumps(state, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(state['oral'])
