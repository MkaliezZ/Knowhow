"""Build or verify the R758 source guide and its independent student worksheet."""
import argparse
from html import escape
from pathlib import Path
from runpy import run_path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED


HERE = Path(__file__).resolve().parent
CONTENT = HERE.parents[1] / 'content'
PACK = HERE / 'Knowhow-R758-handoff.zip'
BASE = run_path(str(HERE.parent / 'R757/build.py'))
read, sheet, link = BASE['read'], BASE['sheet'], BASE['WEB']['link']
EVIDENCE = ('science', 'information-technology', 'tide', 'geography', 'marine')


def load(stem):
    return read(HERE / (stem + '.json'))


def review():
    """Retain all 29 original records even where two share a practice pair."""
    gaps = {row['id']: row for row in read(HERE.parent / 'R754/remaining.json')}
    rows = {}

    def put(row, label, sources, scope, limit, code=None):
        key = row['id']
        gap = gaps[key]
        if gap['topic'] != row['topic'] or key in rows:
            raise ValueError(key)
        rows[key] = dict(gap, label=label, sources=sources, scope=scope, limit=limit, code=code or key)

    for r in load('science'):
        book = r['after']
        put(r, book['unit'] + ' · ' + book['chapter'], r['sources'], r['scope'], r['limit'],
            'V199' if r['id'] == 'V182' else None)
        rows[r['id']]['teaching_design'] = r.get('teaching_design')
    for b in load('information-technology')['books']:
        for r in b['projects']:
            put(r, r['unit'] + ' · ' + r['project'] + ' · ' + r['description'], [b['source']],
                '出版社书目和目录 · ISBN ' + b['isbn'] + '。目录起页仅供索书。', r['request'])
    tide = load('tide')
    put(tide, '图2.28 · 潮汐变化', tide['sources'][:1], tide['sources'][0]['observed'], tide['reason'])
    for r in load('geography'):
        put(r, r['title'], [r['original']], r['reason'], '保留网页原件。练习另据下列资料，未取得原网页的同版印刷页。')
    return rows


def geography(topics):
    m = load('marine')
    paper = load('geography')[0]['shared_reading']
    for code, key, source, section in (
        ('V038', paper['topic'], paper['print'], '2.11'),
        ('V040', m['exploration']['topic'], m['exploration']['sources'][0], '2.6'),
        ('V043', paper['topic'], m['sources'][2], '2.11'),
        ('G01', next(k for k in m['topics'] if k != paper['topic']), m['sources'][2], '2.11'),
    ):
        t = topics[key]
        e, = [e for e in t['editions'] if e['reference'] == source['url'] and e.get('diagnostic_questions')]
        if code in ('V043', 'G01'):
            # R779 verified image 84's mobile reader. R758 linked to the section start.
            scan, = [s for s in read(HERE.parent / 'R779/scans.json') if s['reference'] == e['reference']]
            if (scan['book'], scan['image'], scan['reader']) != (2, 84, e['reader']):
                raise ValueError('Unexpected R779 marine reading for ' + code)
            e = dict(e, reader=m['reader_sources'][1]['url'])
        label = '高中选修2 · 海洋地理 · ' + section
        standard = dict(paper['standard'], section=label, locator=label + ' · 印刷第19页（PDF第22页）')
        reader = m['exploration']['reader_sources'][1] if code == 'V040' else m['reader_sources'][1]
        yield dict(e, id=code, subject='地理', title=t['title'], topic=key, topic_grade=t['grade'],
                   end_grade=e['grade'], role='报刊原版' if code == 'V038' else '电子书影',
                   printed=source['printed'], format='PDF页' if code == 'V038' else '书影编号',
                   leaf=source['pdf'] or (8 if code == 'V040' else 84), new=code == 'V040',
                   reader=e.get('reader') or reader['url'], sources=[source],
                   standard=t['source'], section=label,
                   standard_sources=[standard], questions=e['diagnostic_questions'],
                   standard_note=('海洋技术的用途与调查范围。' if section == '2.6' else '区分教材资料与外交文件中的主张。'),
                   reason=paper['scope'] if code == 'V038' else '书影编号只用于定位。图中未见印刷页脚。')


def selections(rows):
    topics, bank, standards = {}, {}, {}
    for stem in ('science', 'information-technology-senior', 'geography'):
        data = read(CONTENT / 'subjects' / (stem + '.json'))
        topics.update({t['id']: t for t in data['topics']})
        bank.update({q['id']: dict(transfer=False) | q for q in data['questions']})
        standards.update(read(CONTENT / 'standards' / (stem + '.json')))
    before_r789 = run_path(str(HERE.parents[1] / 'tests/r761_placements.py'))['before_r789']
    for topic in topics.values():
        if topic['subject'] == '地理':
            topic['editions'] = before_r789(topic)
    pages = {p['id']: p for p in geography(topics)}
    for batch in (748, 749, 753, 754, 755, 757):
        for p in read(HERE.parent / f'R{batch}/alternates.json'):
            code = 'V029' if p['id'] == 'V015' else p['id']
            if code in rows and code not in ('V182', 'V040'):
                if code in pages:
                    raise ValueError(code)
                pages[code] = dict(p, id=code, role='另册练习', new=False)
    for r in rows.values():
        if pages[r['code']]['topic'] != r['topic']:
            raise ValueError('Unrelated practice for ' + r['id'])
    for code, p in pages.items():
        t = topics[p['topic']]
        placement, = [e for e in t['editions'] if e.get('diagnostic_questions') == p['questions']
                      and e.get('reference') == p['reference']]
        c, = [s for s in standards[p['standard']] if s['section'] == p['section']]
        if (t['grade'] != p['topic_grade'] or p['topic'] not in c['topics']
                or not set(p['questions']) <= set(c['questions'])
                or any(p[k] != placement[k] for k in ('name', 'volume', 'grade'))):
            raise ValueError('Mismatched practice or curriculum for ' + code)
    if len(rows) != 29 or len(pages) != 29 or len({k for p in pages.values() for k in p['questions']}) != 58:
        raise ValueError('Expected 29 records, 29 pairs and 58 unique question IDs')
    return pages, bank


def documents():
    rows = review()
    pages, bank = selections(rows)
    ordered = sorted(pages.values(), key=lambda p: (p['grade'], p['subject'], p['id']))
    answers = BASE['WEB']['BASE']['answer_rows'](ordered, bank)
    for row in answers[1:]:
        if row[12].endswith('.marine-84-basic'):
            row[17] = '据书影修订'
    table = ['编号 学科 知识点编号 登记版本 登记册次 核查对象 正文印刷页 正文PDF页 证据入口 资料用途 待核内容 练习组号 练习来源 练习印刷页 练习入口 基础题号 迁移题号'.split()]
    nav = '<a href="student/index.html">打开学生卷</a>　<a href="review.csv">原件核查表</a>　<a href="teacher/answers.csv">教师答案</a>'
    intro = ('先看原登记材料能说明什么，再看配题来源。筛选按实际练习册次。V182 和 V199 共用 V199 组，'
             'G01 是南沙群岛文字对读。书影编号、目录起页和项目号均不当作印刷页。')
    teacher, pupil = BASE['render'](ordered, bank, {}, '科学、信息科技与地理', nav, intro, '')
    teacher = teacher.decode().replace('R757', 'R758')
    for code, r in sorted(rows.items()):
        p, sources = pages[r['code']], r['sources']
        def numbers(field):
            return '、'.join(str(s[field]) for s in sources if s.get(field))
        table.append([code, r['subject'], r['topic'], r['edition'], r['volume'], r['label'],
                      numbers('printed'), numbers('pdf'), sources[0]['url'], r['scope'], r['limit'],
                      p['id'], p['name'] + ' · ' + p['volume'], p['printed'], p['reference'], *p['questions']])
        anchors = [link(s['url'], f"印刷 {s['printed']} · PDF {s['pdf']}" if s.get('printed') else '查原件')
                   for s in sources]
        if r.get('teaching_design'):
            anchors.append(link(r['teaching_design']['url'], '教师用教学设计'))
        title = ' · '.join((code, r['edition'], r['volume'], r['label']))
        block = (f'<aside><h3>原登记材料　{escape(title)}</h3><p>{"　".join(anchors)}</p>'
                 f'<p>{escape(r["scope"])}{escape(r["limit"])}</p></aside>')
        start = teacher.index(f'<article id="{p["id"]}"')
        pos = teacher.index('<div class="sources">', start)
        teacher = teacher[:pos] + block + teacher[pos:]
    files = {'index.html': teacher.encode(), 'student/index.html': pupil.replace(b'R757', b'R758'),
             'teacher/answers.csv': sheet(answers), 'review.csv': sheet(table)}
    for stem in EVIDENCE:
        files[f'teacher/{stem}.json'] = (HERE / (stem + '.json')).read_bytes()
    return files


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    args = parser.parse_args()
    files = documents()
    if args.write:
        (HERE / 'review.csv').write_bytes(files['review.csv'])
        with ZipFile(PACK, 'w') as archive:
            for name in sorted(files):
                info = ZipInfo(name)
                info.create_system = 3
                info.external_attr = 0o100644 << 16
                archive.writestr(info, files[name], compress_type=ZIP_DEFLATED)
    with ZipFile(PACK) as archive:
        if archive.namelist() != sorted(files) or any(archive.read(k) != v for k, v in files.items()):
            raise ValueError('Stale or incomplete R758 archive')
    if (HERE / 'review.csv').read_bytes() != files['review.csv']:
        raise ValueError('Stale R758 guide')
    print('R758 OK · 29 records, 29 pairs, 58 distinct questions')


if __name__ == '__main__':
    main()
