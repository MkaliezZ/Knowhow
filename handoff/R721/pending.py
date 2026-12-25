"""Reproduce the open PEP English placement list in a checkout of R721."""
import argparse
import csv
import io
import json
from pathlib import Path
import re
import sys

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path.insert(0, str(ROOT / 'tests'))
from export_core_practice import safe
from page_reference import page_numbers

BOOK = '人教版 PEP（三年级起点·新教材）'
COLUMNS = ['选练年级', '册次', '印刷页或页段', '单元', '栏目', '知识点编号', '知识点', '主年级',
           '原登记说明', '原页或跨页起点', '阅读器']


def sheet(entry):
    # The national platform serves one image path through multiple hosts.
    return re.sub(r'^https://r[1-3]-ndr[.]ykt[.]cbern[.]com[.]cn/', '/', entry['reference'])


def outstanding(topic):
    """Group by topic, edition, grade and volume. Keep distinct registration notes."""
    active, headings, pages = set(), set(), []
    for e in topic.get('editions', []):
        grade = e.get('grade', topic['grade'])
        if e['name'] != BOOK or 'grade_range' in e or not 3 <= grade <= 6:
            continue
        scope = (grade, e.get('band', '小学'), e['volume'])
        if e.get('diagnostic_questions'):
            if e.get('reference'):
                active.add((scope, sheet(e)))
            headings.update((scope, label) for label in (e.get('unit'), e.get('chapter')) if label)
        elif e.get('chapter') and e.get('reference'):
            pages.append((scope, e))
    for scope, e in pages:
        if (scope, sheet(e)) in active or (scope, e['chapter']) in headings:
            continue
        printed, _ = page_numbers(e)
        if not printed:
            raise ValueError((topic['id'], e['chapter']))
        yield [scope[0], e['volume'], printed, e['unit'], e['chapter'], topic['id'], topic['title'],
               topic['grade'], e['location'], e['reference'], e.get('reader', '')]


def inventory():
    content = ROOT / 'content'
    paths = [content / 'curriculum.json', *sorted((content / 'subjects').glob('english*.json'))]
    found = [r for path in paths for topic in json.loads(path.read_bytes())['topics']
             if topic['subject'] == '英语' for r in outstanding(topic)]
    found.sort(key=lambda r: (r[0], r[1], int(r[2].split('–')[0]), r[3:]))
    stream = io.StringIO(newline='')
    writer = csv.writer(stream, lineterminator='\n')
    writer.writerow(COLUMNS)
    writer.writerows([safe(cell) for cell in r] for r in found)
    return stream.getvalue().encode('utf-8-sig')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--output', type=Path, help='Write to a new file instead of comparing the saved list.')
    args = parser.parse_args()
    data = inventory()
    if args.output:
        with args.output.open('xb') as stream:
            stream.write(data)
    elif data != (HERE / 'pep-pending.csv').read_bytes():
        raise SystemExit('The current graph differs from the R721 PEP review snapshot.')
    print('PEP English entries for review:', len(data.splitlines()) - 1)
