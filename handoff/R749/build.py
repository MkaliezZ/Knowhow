"""Assemble R749 from the live question bank and the archived R748 source ledger."""
import argparse
from html import escape
from pathlib import Path
from runpy import run_path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

HERE = Path(__file__).resolve().parent
CONTENT = HERE.parents[1] / 'content'
PACK = HERE / 'Knowhow-R749-handoff.zip'
PREV = HERE.parent / 'R748'
WEB = run_path(str(PREV / 'build.py'))
read, sheet = WEB['read'], WEB['sheet']
from page_reference import pack_stem
tables = run_path(str(HERE / 'tables.py'))['tables']


def load(stem):
    return read(HERE / f'{stem}.json')


def selections(*, originals=None, alternatives=None, paths=None):
    originals = load('pages') if originals is None else originals
    alternatives = load('alternates') if alternatives is None else alternatives
    paths = load('routes') if paths is None else paths
    pages = sorted(originals + alternatives, key=lambda p: (p['grade'], p['id']))
    routes = {r['id']: r for r in paths}
    ids = {key for p in pages for key in p['questions']}
    bank, topics, standards = {}, {}, {}
    for subject in sorted({pack_stem(p['topic']) for p in pages}):
        data = read(CONTENT / 'subjects' / f'{subject}.json')
        topics.update({t['id']: t for t in data['topics']})
        bank.update({q['id']: q for q in data['questions'] if q['id'] in ids})
        standards.update(read(CONTENT / 'standards' / f'{subject}.json'))
    if len(bank) != 2 * len(pages) or len(routes) != len(pages):
        raise ValueError('Shared or missing question or group')
    for p in pages:
        p['role'] = ('专题阅读' if p in originals else '另册教材' if p['subject'] == '科学'
                     else '另册科普读物' if p['subject'] == '地理' else '另版专题阅读')
        t = topics[p['topic']]
        # The same questions can be registered against an abstract and its journal page.
        books = t['editions']
        if p['id'] == 'V156' and p['topic'] == 'science.water-dissolving-versus-settling-in-small-samples':
            # R786 links the whole lesson to the opening page already used by the R756 activity.
            from r761_placements import before_r786
            books = before_r786(t)
        placement, = [e for e in books if e.get('diagnostic_questions') == p['questions']
                      and e.get('reference') == p['reference']]
        clause, = [s for s in standards[p['standard']] if s['section'] == p['section']]
        if (t['grade'] != p['topic_grade'] or t['title'] != p['title']
                or any(placement[k] != p[k] for k in ('name', 'volume', 'grade', 'chapter', 'reference', 'reader'))
                or p['topic'] not in clause['topics'] or not set(p['questions']) <= set(clause['questions'])):
            raise ValueError('Placement or curriculum mismatch for ' + p['id'])
        for transfer, key in enumerate(p['questions']):
            q = bank[key]
            if q['topic'] != p['topic'] or q['transfer'] != bool(transfer) or q['type'] != 'choice':
                raise ValueError('Question mismatch for ' + key)
        p['routes'] = []
        for field, label in (('same', '同科'), ('cross', '跨科')):
            r = routes[p['id']][field]
            if r:
                direction = '先学' if r['link']['prerequisite'] == r['topic'] else '后续'
                p['routes'].append((label, direction, r))
    return pages, bank


def teacher_files(pages, bank, *, comparisons=None):
    answers = WEB['BASE']['answer_rows'](pages, bank)
    answers[0].insert(5, '建议复习年级')
    answers[0].extend(['登记类型', '课标出处'])
    index = {p['id']: p for p in pages}
    for row in answers[1:]:
        p = index[row[0]]
        row.insert(5, max(row[2], row[4]))
        row.extend([p['role'], ' '.join(s['url'] for s in p['standard_sources'])])
    review = ['组号 学科 登记类型 知识点 教材年级 主年级 建议复习年级 版本 册次 章节 印刷页 文件页或图号 原页 依据与限制 两题共同课标 课标核查 课标原件 基础题号 迁移题号'.split()]
    sources = ['组号 资料用途 定位 资料印刷页 PDF页 平台图号 链接 SHA-256'.split()]

    def record(code, role, evidence):
        for s in evidence:
            sources.append([code, s.get('source_role', role), s['locator'], s.get('printed'), s.get('pdf'),
                            s.get('image'), s['url'], s['sha256']])

    for p in pages:
        review.append([p['id'], p['subject'], p['role'], p['title'], p['grade'], p['topic_grade'],
                       max(p['topic_grade'], p['grade']), p['name'], p['volume'], p['chapter'],
                       p['printed'], p['format'] + str(p['leaf']), p['reference'], p['location'],
                       p['section'], p['standard_note'], ' '.join(s['url'] for s in p['standard_sources']),
                       *p['questions']])
        record(p['id'], p['role'], p['sources'])
        record(p['id'], '版本', p.get('cover_sources', []))
        record(p['id'], '课标', p['standard_sources'])
    reading = ['组号 原资料 知识点 核对结论 另版对照 另版页码 另版原页 使用限制 课堂提问 教师参考'.split()]
    for p in load('geography') if comparisons is None else comparisons:
        record(p['id'], '地理对读', p['sources'])
        record(p['id'], '地理对读课标', p['standard_sources'])
        c = p.get('comparison', {})
        if c:
            record(p['id'], '另版对照', [c])
        reading.append([p['id'], p['volume'], p['title'], p['reason'], c.get('title'),
                        c.get('printed'), c.get('url'), c.get('scope', p.get('scope')),
                        c.get('prompt'), c.get('answer')])
    files = {'review.csv': sheet(review), 'teacher/answers.csv': sheet(answers),
             'teacher/sources.csv': sheet(sources)}
    if len(reading) > 1:
        files['teacher/reading.csv'] = sheet(reading)
    return files


def readings():
    """Keep oral discussion separate from the graded, chapter-specific exercises."""
    template = (HERE / 'reading.html.in').read_text(encoding='utf-8')
    groups = load('tides') + load('biology') + load('chemistry')
    pending = {r['id']: r for r in load('remaining')}
    articles, nav = [], []
    ledger = ['组号 学科 资料 定位 印刷页 PDF页 原件 SHA-256'.split()]
    link = WEB['link']
    for p in groups:
        code, subject = p['id'], p['subject']
        old = pending[code]
        if (p['counts_as_target_page'] or old['topic'] != p['topic']
                or old['reference'] != p['original']['reference'] or len(p['items']) != 2):
            raise ValueError('Unverified comparison for ' + code)
        nav.append(f'<a href="#{code}">{code} · {subject}</a>')
        steps = []
        for label, q in zip(('先读资料', '再换情境'), p['items'], strict=True):
            steps.append(f"""<section><h3>{label}</h3><p>{escape(q['prompt'])}</p>
<p><b>教师参考　</b>{escape(q['answer'])}</p></section>""")
        evidence = []
        for r in p['sources'] + p.get('monthly_sources', []):
            ledger.append([code, subject, p['volume'], r['locator'], r.get('printed'),
                           r.get('pdf'), r['url'], r['sha256']])
            if r['url'] == old['reference']:
                continue
            page = f"印刷第{r['printed']}页" if r.get('printed') else ''
            if r.get('pdf'):
                page += f"（PDF 第{r['pdf']}页）"
            evidence.append(f"<li>{link(r['url'], page or '来源')}　{escape(r['locator'])}</li>")
        clauses = ' '.join(link(r['reference'], r['section']) for r in p['standards'])
        credit = ''
        if 'credit' in p:
            credit = f"<small>{escape(p['credit'])}　{link(p['terms'], '使用说明')}</small>"
        articles.append(f"""<article id="{code}">
<small>R749　/　{code}　/　{subject} · 主年级 {p['topic_grade']}　/　教师对读</small>
<h2>{escape(p['title'])}</h2>
<h3>{escape(p['name'])} · {escape(p['volume'])}</h3>
<p>{escape(p['version'])}</p><p>{escape(p['reason'])}</p>
{''.join(steps)}
<p><b>使用范围　</b>{escape(p['boundary'])}</p>
<ol>{''.join(evidence)}</ol>
<footer>{link(old['reference'], '原登记 · ' + old['volume'])} {clauses}{credit}</footer></article>""")
    page = template.replace('<!--NAV-->', ''.join(nav)).replace('<!--ROWS-->', '\n'.join(articles))
    return {'reading.html': page.encode(), 'teacher/comparisons.csv': sheet(ledger)}


def documents():
    pages, bank = selections()
    files = {key: value.encode() for key, value in tables().items()}
    files.update(teacher_files(pages, bank))
    files.update(readings())
    template = (PREV / 'teacher.html.in').read_text(encoding='utf-8')
    rows = [WEB['article'](p, [bank[q] for q in p['questions']]) for p in pages]
    files['index.html'] = (template.replace('R748', 'R749').replace('科学、物理与生物', '科学、地理与思想政治')
                           .replace('<!--INTRO-->', '另册题保留原登记。专题阅读用于练习已有知识点，资料页码与教材页码分列。')
                           .replace('<!--NAV-->', '<a href="student/index.html">打开学生卷</a>　'
                                    '<a href="reading.html">教师对读</a>　'
                                    '<a href="teacher/reading.csv" download>地理对读表</a>　'
                                    '<a href="teacher/originals.csv" download>原册核查表</a>')
                           .replace('<!--ROWS-->', '\n'.join(rows)).encode())
    files['student/index.html'] = WEB['student'](pages, bank).replace('R746', 'R749').encode()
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
            raise ValueError('Stale or incomplete R749 workbook')
    if (HERE / 'review.csv').read_bytes() != files['review.csv']:
        raise ValueError('Public review table is stale')
    print('R749 OK ·', len(WEB['csv_rows'](files['review.csv'])) - 1, 'pairs')


if __name__ == '__main__':
    main()
