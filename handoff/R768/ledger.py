"""Keep the original 92 registrations separate from classroom and web readings."""
import csv
from io import StringIO
from pathlib import Path

HERE = Path(__file__).resolve().parent


def table(raw):
    return list(csv.DictReader(StringIO(raw.decode('utf-8-sig'), newline='')))


def documents(base, pending, grade_sheet):
    old = table((HERE.parent / 'R766/sources.csv').read_bytes())
    grades = {r['登记号']: r for r in table(grade_sheet)}
    web = {r['登记号']: r for r in table((HERE.parent / 'R767/originals.csv').read_bytes())}
    files = {'V055': 'geography', 'V205': 'tide', 'V141': 'biology', 'V142': 'biology'}
    for book in base['read'](HERE / 'exclusions.json')['excluded']:
        files.update(dict.fromkeys(book['ids'], 'exclusions'))
    subjects = {'信息科技', '地理', '生物', '化学', '科学'}
    original = [r for r in pending if r['subject'] in subjects]
    keys = ('id', 'subject', 'topic', 'edition', 'volume', 'status', 'reference')
    extra = ['登记年级', '原始资料定位', '原件入口', '原始资料基础题', '原始资料迁移题', '本轮复核文件']
    data = [list(old[0]) + extra]
    groups = set()
    for row, src in zip(old, original, strict=True):
        code = src['id']
        if list(row.values())[:7] != [src[k] for k in keys]:
            raise ValueError('Changed original source ' + code)
        grade = ''
        if code in grades:
            g = grades[code]
            if g['科学知识点'] != src['topic'] or src['kind'] != 'standard':
                raise ValueError('Unrelated science exercise for ' + code)
            grade = g['登记年级']
            row.update({'另册来源': g['练习包'], '另册版本': g['版本'], '另册册次': g['册次'],
                        '另册页码': '印刷第' + g['教材印刷页'] + '页',
                        '另册链接': ' '.join([g['教材原页'], *g['其余页链接'].split()]),
                        '基础题号': g['基础题号'], '迁移题号': g['迁移题号']})
            files[code] = 'audit'
        pair = row['基础题号'], row['迁移题号']
        if not all(q.startswith(src['topic'] + '.') for q in pair) or row['原登记链接'] == row['另册链接']:
            raise ValueError('Unmatched classroom reading ' + code)
        groups.add(pair)
        lesson = web.get(code, {})
        if lesson and lesson['知识点编号'] != src['topic']:
            raise ValueError('Unmatched web lesson ' + code)
        note = files[code] + '.json' if code in files else ''
        cols = [lesson.get(k, '') for k in ('原始资料定位', '原件入口', '基础题号', '迁移题号')]
        data.append([*row.values(), grade, *cols, note])
    if (len(data) != 93 or len(groups) != 88 or len(files) != 45
            or not (files.keys() | web.keys()) <= {r['id'] for r in original}):
        raise ValueError('Incomplete science source list')
    return {'sources.csv': base['sheet'](data)}
