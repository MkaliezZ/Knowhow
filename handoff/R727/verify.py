"""Verify the downloaded R727 archives with their manifests and the Python standard library."""
import argparse
from collections import Counter
import csv
from hashlib import sha256
import io
import json
from pathlib import Path
import re
import wave
import xml.etree.ElementTree as ET
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
NAME = 'Knowhow-R727-handoff.zip'


def check(condition, value):
    if not condition:
        raise ValueError(value)


def rows(z, name, width):
    with z.open(name + '.csv') as stream:
        reader = csv.reader(io.TextIOWrapper(stream, encoding='utf-8-sig', newline=''), strict=True)
        header = next(reader)
        check(len(header) == len(set(header)) == width, (name, header))
        for row in reader:
            check(len(row) == width, (name, reader.line_num))
            yield row


def table(z, name, width, key=0):
    result = {}
    for row in rows(z, name, width):
        check(row[key] and row[key] not in result, (name, row[key]))
        result[row[key]] = row
    return result


def safe(text):
    return "'" + text if text.lstrip().startswith(('=', '+', '-', '@')) else text


def verify(root=HERE):
    state = json.loads((root/'state.json').read_bytes())
    check(state['revision'] == 'R727' and state['archives'] == {NAME: sha256((root/NAME).read_bytes()).hexdigest()},
          'Archive SHA-256')
    with ZipFile(root/NAME) as z:
        hashes = json.loads(z.read('sha256.json'))
        check(len(z.namelist()) == len(hashes)+1 and set(z.namelist()) == hashes.keys() | {'sha256.json'},
              'Archive members')
        for name, expected in hashes.items():
            check(sha256(z.read(name)).hexdigest() == expected, name)
        pages = table(z, 'teacher/教材', 27)
        standards = table(z, 'teacher/课标', 13)
        tasks = table(z, 'student/课堂题', 8, 1)
        answers = table(z, 'teacher/课堂答案', 4, 1)
        review = table(z, 'student/复习题', 17)
        keys = table(z, 'teacher/复习答案', 11)
        check(pages.keys() == standards.keys() and len(pages) == state['groups'] == 163, 'Scope')
        check(Counter(c[0] for c in pages) == {'M': 46, 'P': 79, 'J': 38}, 'Editions')
        check(tasks.keys() == answers.keys() and len(tasks) == state['classroom'] == 326, 'Classroom tasks')
        check(review.keys() == keys.keys() and len(review) == state['bank'] == 324, 'Review tasks')
        check(len({t[6] for t in tasks.values()}) == 326 and len({r[1] for r in review.values()}) == 324,
              'Duplicate task or bank ID')

        page = z.read('student/练习.html').decode()
        data = json.loads(page.split('<script id="data" type="application/json">')[1].split('</script>')[0])
        cards = {r['id']: r for r in data['rows']}
        qs = data['questions']
        check(cards.keys() == pages.keys() and len(data['rows']) == len(cards), 'Card list')
        check(qs.keys() == tasks.keys() | review.keys(), 'Task list')
        used = set()
        for code, p in pages.items():
            card = cards[code]
            ref = standards[code]
            check(ref[0:3] == p[:3] and all(ref) and ref[6].endswith(f'#page={int(ref[5])+3}'), code)
            check(1 <= int(p[2]) <= 9 and all(p[9:14]) and p[17] and p[19] and p[24] and p[25], code)
            check([card[k] for k in ('subject', 'grade', 'edition', 'volume', 'unit', 'chapter')] ==
                  [p[1], int(p[2]), *p[3:7]], code)
            check([card[k] for k in ('title', 'printed', 'reviewTitle', 'reviewUnit', 'review')] ==
                  [p[9], p[14], *p[20:23]], code)
            if p[13] == '正文待核':
                check(not any(p[14:17]) and p[4] == '六年级下册' and 'PEP' in p[3], code)
            else:
                check(p[15].startswith('https://') and re.fullmatch(r'[0-9a-f]{64}', p[16]), code)
                check(bool(p[14]) == (p[13] != '网页拓展'), code)
            check(card['questions'] == ['N'+code+'A', 'N'+code+'B'], code)
            for qid, mode in zip(card['questions'], ('基础', '迁移')):
                task, a = tasks[qid], answers[qid]
                check(task[:6] == [code, qid, p[2], p[1], p[9], mode] and not task[7], qid)
                check(qs[qid]['mode'] == mode and task[6] == safe(qs[qid]['prompt']), qid)
                check(a[:2] == task[:2] and all(a) and not {'answer', 'feedback'} & qs[qid].keys(), qid)
            for index, mode in enumerate(('基础', '迁移')):
                part = [review[q] for q in card['bank'] if review[q][5] == mode]
                check([r[1] for r in part] == p[24+index].split('、') and all(r[2] == p[19] for r in part), code)
            used.update(card['bank'])
        check(used == review.keys(), 'Unreferenced bank items')
        check(Counter(r[13] for r in pages.values()) == state['references'], 'Source types')
        check(len({r[16] for r in pages.values() if r[16]}) == state['originals'], 'Source files')
        check(len({r[10] for r in pages.values()}) == state['topics'], 'Topics')
        check(sum(r[10] != r[19] for r in pages.values()) == state['changed_topic'], 'Topic changes')
        check(len({r[3] for r in standards.values()}) == state['sections'], 'Standards')
        check(sum(r[3] != r[9] for r in standards.values()) == state['distinct_section'], 'Reference changes')

        paths, kinds = Counter(), Counter()
        for r in rows(z, 'teacher/关联', 13):
            code, root_key, kind, subject, grade, peer = r[:6]
            p = pages[code]
            check(root_key == p[10] and peer != root_key and 1 <= int(grade) <= int(p[2]), code)
            check((kind == '同科') == (subject == p[1]) and all((r[6], r[9], r[11], r[12])), code)
            check(bool(r[7]) == bool(r[8]) == bool(r[10]) and (not r[7] or kind == '跨科'), code)
            kinds[code, kind] += 1
            if kind == '跨科':
                paths['经同科' if r[7] else '直接跨科'] += 1
        check(kinds == Counter((k, t) for k in pages for t in ('同科', '跨科')) and paths == state['paths'],
              'Review paths')

        media = set()
        for code, r in review.items():
            q, a = qs[code], keys[code]
            check(r[:3] == a[:3] and a[5] and a[10] and r[7] == safe(q['prompt']), code)
            check([safe(s) for s in q['options']] == [s for s in r[8:12] if s], code)
            if q['options']:
                check(a[4] in 'ABCD' and q['options']['ABCD'.index(a[4])] == a[5], code)
            check(r[12:16] == [safe(q[k]) for k in ('unit', 'caption', 'figure', 'audio')], code)
            if q['audio']:
                name = 'student/' + q['audio']
                media.add(name)
                with wave.open(io.BytesIO(z.read(name))) as sound:
                    check(sound.getnframes() > 0, code)
            if q['figure']:
                name = 'student/' + q['figure']
                media.add(name)
                check(ET.fromstring(z.read(name)).findtext('{*}title') == q['caption'], code)
        check(sum(m.endswith('.wav') for m in media) == state['audio'] and
              len(media) == state['figures'] + state['audio'], 'Media')
        check(hashes.keys() == media | {'使用说明.txt', 'student/课堂题.csv', 'student/复习题.csv',
                                       'student/练习.html', 'teacher/课堂答案.csv', 'teacher/复习答案.csv',
                                       'teacher/课标.csv', 'teacher/教材.csv', 'teacher/关联.csv'}, 'Contents')
    print('R727 OK · 163 selections, 326 classroom tasks, 324 bank questions, 326 review paths and 35 media files')


def verify_pages(root=HERE):
    state = json.loads((root/'pages-state.json').read_bytes())
    archive = root / 'Knowhow-R727-pages.zip'
    check(state['revision'] == 'R727' and state['sha256'] == sha256(archive.read_bytes()).hexdigest(),
          'Page finder SHA-256')
    topics, questions, modes, paths = set(), set(), Counter(), Counter()
    headings = set()
    sheets = {f'{prefix}-{year}.html': (subject, year)
              for prefix, subject in (('math', '数学'), ('english', '英语')) for year in range(1, 10)}
    with ZipFile(archive) as z:
        hashes = json.loads(z.read('sha256.json'))
        check(hashes.keys() == sheets.keys() | {'index.html'} and len(z.namelist()) == len(sheets)+2,
              'Page finder contents')
        index = z.read('index.html')
        check(sha256(index).hexdigest() == hashes['index.html'], 'index.html')
        for name, (subject, year) in sheets.items():
            page = z.read(name)
            check(sha256(page).hexdigest() == hashes[name] and f'href="{name}"'.encode() in index, name)
            data = json.loads(page.split(b'<script id="data" type="application/json">')[1].split(b'</script>')[0])
            check((data['subject'], data['grade']) == (subject, year), name)
            check(len(data['rows']) == state['totals'][subject][year-1], name)
            for number, row in enumerate(data['rows'], 1):
                code = ('M' if subject == '数学' else 'E') + f'{year}-{number:04d}'
                check(code == row['id'] and 1 <= row['main'] <= 9 and row['topic'] and row['title'], code)
                check(row['reference'].startswith('https://') and all(row[k] for k in
                      ('edition', 'volume', 'unit', 'chapter', 'location', 'basic', 'transfer', 'note')), code)
                check(not set(row['basic']).intersection(row['transfer']), code)
                check(bool(row['section']) == bool(row['standardUrl']) == (row['status'] == '同条登记'), code)
                for peer in (row['same'], row['cross'], *([row['via']] if row['via'] else [])):
                    key, title, grade = peer
                    check(key and title and key != row['topic'] and 1 <= grade <= year, code)
                for group, unit, chapter in row.get('headings', []):
                    check(group not in headings and re.fullmatch(r'[MPJ][0-9]{4}', group), code)
                    headings.add(group)
                modes[row['status']] += 1
                paths['经同科' if row['via'] else '直接跨科'] += 1
                questions.update(row['basic'] + row['transfer'])
                topics.add(row['topic'])
    check(len(headings) == state['headings'] == 1218, 'Original same-page headings')
    check(len(topics) == state['topics'] == 9555 and len(questions) == state['questions'] == 61957,
          'Page finder topics and questions')
    check(sum(modes.values()) == 61178 and modes == state['standards'] and paths == state['paths'],
          'Page finder standards and paths')
    print('R727 OK · 18 indexes, 61,178 practice records, 9,555 topics, 61,957 question IDs')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--pages', action='store_true', help='check the page finder instead of the workbook')
    if parser.parse_args().pages:
        verify_pages()
    else:
        verify()
