"""Join checked pages to clause evidence. Rebuild the two offline views deterministically."""
import argparse
import csv
from hashlib import sha256
import io
import json
from pathlib import Path
import re
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
CONTENT = ROOT / 'content'
SOURCES = {'physics': '物理', 'chemistry': '化学', 'information-technology': '信息科技', 'science': '科学'}
PACK = HERE / 'Knowhow-R803-handoff.zip'
PAGE = re.compile(r'（(?:印刷)?第 *[0-9–—-]+ *页）$| · 印刷第[0-9–—-]+页')


def read(path):
    return json.loads(path.read_text(encoding='utf-8'))


def check(valid, problem):
    if not valid:
        raise ValueError(problem)


def csv_bytes(rows):
    output = io.StringIO(newline='')
    csv.writer(output, lineterminator='\n').writerows(rows)
    return output.getvalue().encode('utf-8-sig')


def script(variable, obj):
    return ('const ' + variable + '=' + json.dumps(obj, ensure_ascii=False, separators=(',', ':')) + ';\n').encode()


def evidence(cache):
    """Expose original file paths, links and byte digests without bundling the publications."""
    sources = []
    for code, book in read(CONTENT / 'textbooks/standard-pages.json').items():
        subject = code.removeprefix('moe-').removeprefix('senior-').removesuffix('-2025')
        name = 'senior.pdf' if 'senior' in code else 'junior.pdf'
        sources.append((book['title'], f'{subject}/{name}', book))
    for page in read(HERE / 'science.json')['pages']:
        number = page['printed']
        sources.append((f'科学课标印刷第 {number} 页', f'science/{number}.webp', page))
    for key in ('mobile', 'cloud', 'tide'):
        record = read(HERE / f'{key}.json')
        originals = record['sources']
        if isinstance(originals, dict):
            originals = originals.values()
        sources.extend((record['id'], s['file'], s) for s in originals)
    lines = [['课标或登记号', '相对路径', '原件地址', 'SHA-256']]
    seen = set()
    for label, name, src in sources:
        valid = not Path(name).is_absolute() and '..' not in Path(name).parts and name not in seen
        check(valid and src['url'].startswith('https://') and re.fullmatch('[0-9a-f]{64}', src['sha256']), name)
        if cache:
            check(sha256((cache / name).read_bytes()).hexdigest() == src['sha256'], name)
        seen.add(name)
        lines.append([label, name, src['url'], src['sha256']])
    check(len(seen) == 105, '原件清单不全')
    return csv_bytes(lines)


def clauses():
    books = read(CONTENT / 'textbooks/standard-pages.json')
    for stem, subject in SOURCES.items():
        mapping = read(CONTENT / f'standards/{stem}.json')
        for code, rows in mapping.items():
            book = books.pop(code)
            url = book['url']
            check(url.startswith('https://') and url.endswith('.pdf'), code)
            sections = book['sections'].copy()
            for row in rows:
                section = row['section']
                printed = sections.pop(section)
                check(printed and printed == list(range(printed[0], printed[-1]+1)), section)
                check(0 < printed[0] <= printed[-1] <= book['leaves']-3, section)
                label, = PAGE.findall(section)
                baseline = list(map(int, re.findall('[0-9]+', label)))
                check(row.get('printed_pages', baseline) == baseline, section)
                if baseline != printed:
                    check(code == 'moe-senior-chemistry-2025' and section == '必修 · 内容要求2.7 学生必做实验（第 15 页）'
                          and printed == [15, 16], section)
                links = [url + '#page=' + str(n+3) for n in printed]
                if '#page=' in row.get('reference', ''):
                    check(links[0] == row['reference'], section)
                yield subject, code, book, row, printed, links
            check(not sections, code)
    check(not books, '有未使用的课标文件')


def data():
    topics, questions = {}, {}
    for path in [CONTENT / 'curriculum.json', *(CONTENT / f'subjects/{s}.json' for s in SOURCES)]:
        registry = read(path)
        for key, items in [('topics', topics), ('questions', questions)]:
            for item in registry[key]:
                check(item['id'] not in items, item['id'])
                items[item['id']] = item
    refs = [['学科', '课标编号', '课标', '原登记条款', '课标印刷页', 'PDF 文件页', '首页链接', '续页链接',
             '学习要求', '知识点数', '直引题数']]
    crosswalk = [['课标编号', '原登记条款', '知识点', '知识点年级', '知识点名称', '基础题', '迁移题']]
    books, rules, lessons, tasks, solutions = {}, [], {}, {}, {}
    for subject, code, book, row, printed, links in clauses():
        books[code] = {k: book[k] for k in ('url', 'title', 'sha256')}
        group = {k: [] for k in row['topics']}
        for key in row['questions']:
            q = questions[key]
            topic = q['topic']
            check(topic in group and key not in group[topic], key)
            group[topic].append(key)
            if key not in tasks:
                tasks[key] = {k: q[k] for k in ('prompt', 'type', 'transfer', 'options', 'unit', 'figure', 'hint') if k in q}
                solutions[key] = {k: q[k] for k in ('correct', 'value', 'tolerance', 'accepted', 'case_sensitive', 'feedback') if k in q}
        for topic, ids in group.items():
            t = topics[topic]
            check(t['subject'] == subject and ids, topic)
            ids.sort(key=lambda k: (tasks[k].get('transfer', False), k))
            crosswalk.append([code, row['section'], topic, t['grade'], t['title'],
                              *[' '.join(k for k in ids if tasks[k].get('transfer', False) == kind)
                                for kind in [False, True]]])
            if topic not in lessons:
                lessons[topic] = {'title': t['title'], 'grade': t['grade'], 'books': []}
        label = PAGE.sub('', row['section'])
        rules.append(dict(code=code, subject=subject, title=label, pages=printed, outcome=row['outcome'], groups=group))
        refs.append([subject, code, book['title'], row['section'], '、'.join(map(str, printed)),
                     '、'.join(str(p+3) for p in printed), links[0], ' '.join(links[1:]),
                     row['outcome'], len(group), len(row['questions'])])
    for key, lesson in lessons.items():
        for entry in topics[key].get('editions', []):
            # Re-use only the edition's own evidence, at that edition's original location.
            ids = [i for i in entry.get('diagnostic_questions', []) if i in tasks]
            if ids:
                check(all(questions[i]['topic'] == key for i in ids), key)
                url = entry['reference']
                check(url.startswith(('https://', 'http://')), url)
                lesson['books'].append(dict(ids=ids, url=url, name=entry['name'], volume=entry['volume'],
                                            grade=entry.get('grade', lesson['grade']), location=entry['location']))
    return dict(books=books, rules=rules, lessons=lessons, tasks=tasks), solutions, csv_bytes(refs), csv_bytes(crosswalk)


def files(cache=None):
    catalog, solutions, refs, crosswalk = data()
    base = (HERE / 'reader.html').read_text(encoding='utf-8')
    parts = {
        'index.html': base.replace('<!--keys-->', '').replace('@@view@@', '学生').encode(),
        'teacher.html': base.replace('<!--keys-->', '<script src="keys.js"></script>').replace('@@view@@', '教师').encode(),
        'reader.css': (HERE / 'reader.css').read_bytes(),
        'reader.js': (HERE / 'reader.js').read_bytes(),
        'data.js': script('catalog', catalog),
        'keys.js': script('solutions', solutions),
        'rules.csv': refs,
        'teacher/questions.csv': crosswalk,
    }
    buffer = io.BytesIO()
    with ZipFile(buffer, 'w') as archive:
        for name, blob in parts.items():
            item = ZipInfo(name)
            item.create_system = 3
            item.external_attr = 0o100644 << 16
            archive.writestr(item, blob, compress_type=ZIP_DEFLATED, compresslevel=9)
    return {HERE / 'rules.csv': refs, HERE / 'originals.csv': evidence(cache), PACK: buffer.getvalue()}


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--write', action='store_true')
    parser.add_argument('--sources', type=Path, help='local directory matching originals.csv')
    args = parser.parse_args()
    for path, blob in files(args.sources).items():
        if args.write:
            path.write_bytes(blob)
        elif path == PACK:
            # Compression can differ between zlib builds. Check every member and
            # report the digest of the actual archive distributed to readers.
            with ZipFile(path) as actual, ZipFile(io.BytesIO(blob)) as expected:
                check(actual.namelist() == expected.namelist(), '离线包文件清单不符')
                for name in expected.namelist():
                    check(actual.read(name) == expected.read(name), name)
        else:
            check(path.read_bytes() == blob, f'请重建 {path.name}')
        saved = path.read_bytes()
        print(path.name, len(saved), sha256(saved).hexdigest())
