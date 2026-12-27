"""Build or verify R765 against the live bank and the R764 source register."""
import argparse
from html import escape
from pathlib import Path
from runpy import run_path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

HERE = Path(__file__).resolve().parent
PACK = HERE / 'Knowhow-R765-handoff.zip'
BASE = run_path(str(HERE.parent / 'R757/build.py'))
read, sheet = BASE['read'], BASE['sheet']
TABLES = ('review.csv', 'sources.csv')


def index():
    rows = run_path(str(HERE / 'ledger.py'))['rows']()
    expected = [r for r in read(HERE.parent / 'R764/remaining.json')
                if r['subject'] in {'地理', '科学', '化学', '生物', '信息科技'}]
    if len(rows) != 92 or [r['登记号'] for r in rows] != [r['id'] for r in expected]:
        raise ValueError('Wrong set or order of original records')
    cards = []
    columns = list(rows[0])
    data = [columns]
    for r, ref in zip(rows, expected):
        if (r['知识点编号'], r['学科'], r['原登记链接']) != (ref['topic'], ref['subject'], ref['reference']):
            raise ValueError('Registration changed for ' + ref['id'])
        data.append([r[k] for k in columns])
        code = ref['id']
        has_pair = bool(r['另册链接'])
        if has_pair != (code not in ('V134', 'V143')) or (has_pair and
                (not r['另册页码'] or not r['基础题号'] or not r['迁移题号'] or r['另册链接'] == ref['reference'])):
            raise ValueError('Unexpected alternate page ' + code)
        link = BASE['WEB']['link']
        other = '<p>暂未列入有印刷页或报纸版次的对读材料。</p>'
        if has_pair:
            label = r['另册版本'] + ' · ' + r['另册册次'] + ' · ' + r['另册页码']
            other = ('<p><b>另册参考</b>　' + link(r['另册链接'], label) + '</p>'
                     '<details><summary>查看两道题的编号</summary><code>' +
                     escape(r['基础题号']) + '</code><code>' + escape(r['迁移题号']) + '</code></details>')
        cards.append(f'<article id="{code}" data-subject="{ref["subject"]}" data-pair="{int(has_pair)}">'
                     f'<small>{code}　{ref["subject"]}　{escape(ref["status"])}</small>'
                     f'<h2>{escape(ref["volume"])}</h2><p><b>原登记</b>　'
                     + link(ref['reference'], ref['edition']) + '</p><p>' + escape(ref['reason'])
                     + '</p>' + other + '</article>')
    template = (HERE / 'sources.template.html').read_text(encoding='utf-8')
    return {'sources.csv': sheet(data), 'sources.html': template.replace('<!--CARDS-->', '\n'.join(cards)).encode()}


def documents():
    files = index()
    p, = read(HERE / 'alternates.json')
    def load(stem):
        return read(HERE.parents[1] / 'content' / stem / 'information-technology-senior.json')
    pack = load('subjects')
    topic, = [t for t in pack['topics'] if t['id'] == p['topic']]
    book = topic['editions'][p['index']]
    clause, = [c for c in load('standards')[p['standard']] if c['section'] == p['section']]
    bank = {q['id']: q for q in pack['questions'] if q['id'] in p['questions']}
    if (p['id'] != 'V026' or len(bank) != 2 or p['questions'] != book['diagnostic_questions']
            or any(book[k] != p[k] for k in ('volume', 'name', 'unit', 'chapter', 'reference', 'location', 'grade'))
            or clause['printed_pages'] != [33] or clause['reference'] != p['standard_sources'][0]['url']
            or topic['id'] not in clause['topics'] or not bank.keys() <= set(clause['questions'])
            or any(q['topic'] != p['topic'] or q.get('transfer', False) != bool(i)
                   for i, q in enumerate(bank[key] for key in p['questions']))):
        raise ValueError('V026 book, pair or curriculum mismatch')
    p.update(role='另册选练', version=p['chapter'])
    rule = p['standard_sources'][0]
    source = p['sources'][0]
    files['review.csv'] = sheet([
        '组号 学科 教材年级 建议复习年级 版本 册次 印刷页 平台图号 原件 备用链接 原件SHA256 课标条目 课标印刷页 课标PDF页 课标链接 课标SHA256 基础题号 迁移题号'.split(),
        [p['id'], p['subject'], p['grade'], max(p['grade'], p['topic_grade']), p['name'], p['volume'],
         p['printed'], p['leaf'], p['reference'], source['mirror'], source['sha256'], p['section'],
         rule['printed'], rule['pdf'], rule['url'], rule['sha256'], *p['questions']]])
    nav = ('<a href="tree.html">逐步还原二叉树</a>　<a href="student/index.html">学生卷</a>　'
           '<a href="teacher/answers.csv">教师答案</a>　<a href="review.csv">教材对照表</a>　'
           '<a href="sources.html">理科原件索引</a>')
    intro = '先按后序写下编码，再从空位标记恢复树形。印刷第 90 页出自选择性必修 1，供高三复习选修 1 时使用。'
    title = '二叉树的空位和次序'
    teacher, student = BASE['render']([p], bank, {}, title, nav, intro, '')
    backup = BASE['WEB']['link'](source['mirror'], '同页备用链接')
    text = teacher.decode().replace('JPEG97', '平台第97图').replace('</details>', '<p>' + backup + '</p></details>')
    pupil = student.decode().replace(f'<h1>{title}</h1><p></p>', f'<h1>{title}</h1>')
    files.update({'index.html': text.replace('R757', 'R765').encode(),
                  'student/index.html': pupil.replace('R757', 'R765').encode(),
                  'teacher/answers.csv': sheet(BASE['WEB']['BASE']['answer_rows']([p], bank)),
                  'tree.html': (HERE / 'tree.html').read_bytes()})
    for stem in ('geography', 'tide', 'alternates'):
        files['teacher/' + stem + '.json'] = (HERE / (stem + '.json')).read_bytes()
    return files


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    files = documents()
    if parser.parse_args().write:
        for name in TABLES:
            (HERE / name).write_bytes(files[name])
        with ZipFile(PACK, 'w') as z:
            for name in sorted(files):
                info = ZipInfo(name)
                info.create_system = 3
                info.external_attr = 0o100644 << 16
                z.writestr(info, files[name], compress_type=ZIP_DEFLATED)
    with ZipFile(PACK) as z:
        if z.namelist() != sorted(files) or any(z.read(k) != v for k, v in files.items()):
            raise ValueError('R765 ZIP differs from current sources')
    if any((HERE / name).read_bytes() != files[name] for name in TABLES):
        raise ValueError('Published CSV differs from workbook')
    print('R765 OK · 92 open STEM records, 90 linked readings, 1 new pair')


if __name__ == '__main__':
    main()
