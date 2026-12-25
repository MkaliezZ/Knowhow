"""Build grade-by-subject offline lookups for the records accepted by the page picker."""
from collections import Counter, defaultdict
import csv
from hashlib import sha256
import io
import json
from pathlib import Path
import runpy
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
PREV = HERE.parent / 'R726'
NAME = 'Knowhow-R727-pages.zip'
previous = runpy.run_path(str(PREV / 'build.py'))
from export_core_practice import safe
from export_grade_practice import curriculum_entries, entry
from grade_nine_routes import CONTENT, read
from grade_stage import edition_note
from page_reference import has_page

alignment, valid = previous['alignment'], previous['valid']
COUNTS = {'数学': [314, 526, 586, 1091, 784, 776, 1068, 1209, 1113],
          '英语': [17, 65, 3904, 3500, 4013, 7091, 10377, 12892, 11852]}


def filename(subject, year):
    return ('math' if subject == '数学' else 'english') + f'-{year}.html'


def catalog():
    """Track each published placement once, including explicit five-four school stages."""
    pointers, titles, skipped = defaultdict(list), {}, Counter()
    for path in [CONTENT/'curriculum.json', *sorted((CONTENT/'subjects').glob('*.json'))]:
        data = read(path)
        for t in data['topics']:
            key, grade = t['id'], t['grade']
            titles[key] = [key, t['title'], grade]
            if t['subject'] not in COUNTS:
                continue
            for book in t['editions']:
                for year in previous['grades'](book, grade):
                    if grade > 9:
                        skipped['高中拓展'] += 1
                    elif not book.get('diagnostic_questions'):
                        skipped['未单列题号'] += 1
                    elif not has_page(book):
                        skipped['无固定页定位'] += 1
                    else:
                        sig = (key, year, book['name'], book['volume'], book['unit'], book['chapter'],
                               book['reference'], frozenset(book['diagnostic_questions']))
                        pointers[sig].append(book.get('band', '小学' if year <= 6 else '初中'))
    return pointers, titles, skipped


def with_reprints(rows):
    """The R726 snapshot predates three matching entries under the other book name."""
    missing = {'M0411', 'M0431', 'M0446'}
    for row in rows:
        yield row
        if row[14] == '校正栏目' and row[13] in missing:
            valid(row[2] == '人教版（2011课标）', row[13])
            missing.remove(row[13])
            yield [*row[:2], '人教版（旧版）', *row[3:]]
    valid(not missing, missing)


def headings(archive, name):
    """Follow only R726 references to the same physical page and full question pair."""
    by_record = defaultdict(list)
    with io.TextIOWrapper(archive.open(name), encoding='utf-8-sig', newline='') as stream:
        for r in csv.reader(stream):
            if r[14] in ('同页参照', '同页同栏'):
                valid(previous['same_leaf'](dict(reference=r[8]), dict(reference=r[17])), r[13])
                key = (*r[:4], r[10], *r[15:20])
                by_record[key].append([r[13], r[4], r[5]])
    return by_record


def lookup():
    pointers, titles, skipped = catalog()
    outcomes = curriculum_entries()
    index = PREV / 'Knowhow-R726-index.zip'
    valid(sha256(index.read_bytes()).hexdigest() == read(PREV/'state.json')['archives'][index.name],
          'Unexpected R726 index')
    result = defaultdict(list)
    with ZipFile(index) as z:
        for name in ('math.csv', 'english-1-6.csv', 'english-7-9.csv'):
            aliases = headings(z, name)
            with io.TextIOWrapper(z.open(name), encoding='utf-8-sig', newline='') as raw:
                rows = csv.reader(raw)
                next(rows)
                for r in (with_reprints(rows) if name == 'math.csv' else rows):
                    if r[14] not in ('原题组', '校正栏目') or int(r[12]) > 9:
                        continue
                    if not has_page(dict(reference=r[8], location=r[7])):
                        continue
                    subject, grade, key, section = r[0], int(r[1]), r[10], r[21]
                    basic, transfer = r[18].split('、'), r[19].split('、')
                    sig = (key, grade, *r[2:6], r[8], frozenset(basic + transfer))
                    valid(pointers.get(sig) and safe(titles[key][1]) == r[11], sig)
                    band = pointers[sig].pop()
                    if section:
                        _, label, hint = alignment(subject, grade, section)
                        note = label + '。' + hint
                        link = outcomes[subject, section][2]
                    else:
                        note = ('一、二年级英语使用预备级课堂活动，保留观察记录。' if grade <= 2 and subject == '英语'
                                else '整组未共同登记在一个条目下。请按题号查阅分年级包或分册表中的备课提示。')
                        link = ''
                    if '五四' in r[2]:
                        note += ' ' + edition_note(subject, grade, r[2])
                    bucket = result[subject, grade]
                    code = ('M' if subject == '数学' else 'E') + f'{grade}-{len(bucket)+1:04d}'
                    bucket.append(dict(id=code, topic=key, title=titles[key][1], main=int(r[12]),
                                       band=band, edition=r[2], volume=r[3], unit=r[4], chapter=r[5],
                                       printed=r[6], location=r[7], reference=r[8], basic=basic, transfer=transfer,
                                       status=r[20], section=section, note=note, standardUrl=link,
                                       same=titles[r[22]], via=titles[r[23]] if r[23] else None, cross=titles[r[24]]))
                    names = aliases.pop((*r[:4], key, *r[4:6], r[8], *r[18:20]), None)
                    if names:
                        bucket[-1]['headings'] = names
            valid(not aliases, list(aliases.values())[:2])
    valid(not any(pointers.values()), 'Missing page placements')
    valid({(s, g): len(records) for (s, g), records in result.items()} ==
          {(s, g): n for s, years in COUNTS.items() for g, n in enumerate(years, 1)}, 'Unexpected totals')
    return result, skipped


def build():
    records, skipped = lookup()
    aliases = 0
    names, topics, modes, paths, questions = {}, set(), Counter(), Counter(), set()
    template = (HERE/'pages.html.in').read_text(encoding='utf-8')
    valid(template.count('<!--data-->') == 1, 'Page data marker')
    dest = HERE/NAME
    tmp = dest.with_suffix('.tmp')
    with ZipFile(tmp, 'w') as z:
        def add(name, data):
            names[name] = sha256(data).hexdigest()
            z.writestr(entry(name), data)

        grades = []
        for year, label in enumerate('一二三四五六七八九', 1):
            choices = ''.join(
                f'<a href="{filename(s, year)}">{s}<span>{len(records[s, year]):,} 条　→</span></a>'
                for s in COUNTS
            )
            grades.append(f'<section><h2>{label}年级</h2>{choices}</section>')
        index = (HERE/'index.html.in').read_text(encoding='utf-8')
        add('index.html', index.replace('<!--grades-->', '\n'.join(grades)).encode())
        for (subject, grade), rows in sorted(records.items()):
            for row in rows:
                aliases += len(row.get('headings', []))
                topics.add(row['topic'])
                modes[row['status']] += 1
                paths['经同科' if row['via'] else '直接跨科'] += 1
                questions.update(row['basic'] + row['transfer'])
            data = json.dumps(dict(subject=subject, grade=grade, rows=rows), ensure_ascii=False, separators=(',', ':'))
            add(filename(subject, grade), template.replace('<!--data-->', data.replace('<', r'\u003c')).encode())
        z.writestr(entry('sha256.json'), (json.dumps(names, indent=2)+'\n').encode())
    tmp.replace(dest)
    info = dict(revision='R727', totals=COUNTS, topics=len(topics), questions=len(questions),
                standards=modes, paths=paths, headings=aliases, excluded=skipped, sha256=sha256(dest.read_bytes()).hexdigest())
    (HERE/'pages-state.json').write_text(json.dumps(info, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
    print(info)


if __name__ == '__main__':
    build()
