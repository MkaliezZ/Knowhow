"""Index existing practice pairs without replacing their original registrations."""
import csv
import json
from pathlib import Path

HANDOFF = Path(__file__).resolve().parents[1]
SUBJECTS = {'科学', '地理', '化学', '生物', '信息科技'}
COLUMNS = ('登记号 学科 知识点编号 登记版本 登记册次 原登记状态 原登记链接 '
           '另册来源 另册版本 另册册次 另册页码 另册链接 基础题号 迁移题号').split()
ORIGINAL = ('id', 'subject', 'topic', 'edition', 'volume', 'status', 'reference')
UNPAIRED = {'V134', 'V143'}


def _read(path):
    return json.loads((HANDOFF / path).read_bytes())


def _practice(release, page):
    number = page['printed']
    label = f'第{number:02d}版' if page['id'] in {'V039', 'V146'} else f'印刷第{number}页'
    return (release, page['name'], page['volume'], label, page['reference'], *page['questions'])


def rows() -> list[dict]:
    # Later archives take precedence for the same topic, including V015/V029 and V205/V206.
    latest = {}
    for number in range(745, 766):
        release = f'R{number}'
        path = HANDOFF / release / 'alternates.json'
        if path.is_file():
            for page in _read(path):
                if page['subject'] in SUBJECTS:
                    latest[page['topic']] = _practice(release, page)

    paper = _read('R758/geography.json')[0]['shared_reading']
    issue = paper['print']
    latest[paper['topic']] = ('R758', paper['edition'], paper['title'],
                              f"《人民日报海外版》第{issue['printed']:02d}版", issue['url'], *paper['questions'])
    glossary, = [p for p in _read('R754/pages.json') if p['id'] == 'V137']
    latest[glossary['topic']] = _practice('R754', glossary)

    with (HANDOFF / 'R764/grades.csv').open(encoding='utf-8-sig', newline='') as stream:
        science = {r['登记号']: r for r in csv.DictReader(stream) if r['组号'] == r['登记号']}
    result = []
    for record in _read('R764/remaining.json'):
        if record['subject'] not in SUBJECTS:
            continue
        code, key = record['id'], record['topic']
        if code in UNPAIRED:
            pair = ('',) * 7
        elif code in science:
            r = science[code]
            if r['科学知识点'] != key or r['配题知识点'] != key:
                raise ValueError('Mismatched science registration ' + code)
            pair = (r['练习包'], r['版本'], r['册次'], f"印刷第{r['教材印刷页']}页",
                    r['教材原页'], r['基础题号'], r['迁移题号'])
        else:
            pair = latest[key]
        values = [record[k] for k in ORIGINAL] + list(pair)
        if not all(isinstance(v, str) for v in values) or (code not in UNPAIRED and not all(pair)):
            raise ValueError('Incomplete registration ' + code)
        result.append(dict(zip(COLUMNS, values, strict=True)))
    if (len(science) != 31 or len(result) != 92 or len({r['登记号'] for r in result}) != 92
            or {r['登记号'] for r in result if not r['另册来源']} != UNPAIRED):
        raise ValueError('Expected 92 records and 90 alternate readings')
    return result
