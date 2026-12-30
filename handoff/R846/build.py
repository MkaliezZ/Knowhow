"""Replay the open science decisions and the humanities supplement against R845."""

import argparse
import json
import runpy
from hashlib import sha256
from pathlib import Path
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
BASE = HERE.parent / 'R845/Knowhow-R845.zip'
BUNDLE = HERE / 'Knowhow-R846.zip'
SHA = 'd91fdf4bf4e8e8a81d5418e2e2024ee517d8263a8b2f94ab76c74aa29a6dce7a'
previous = runpy.run_path(str(HERE.parent / 'R845/build.py'))
audit, check, raw, prior = (previous[k] for k in ('audit', 'check', 'raw', 'prior'))


def evidence(base, data, originals, *, source='R845', current='r846', expected=53):
    result = previous['evidence'](base, data, originals, previous=source, current=current, expected=expected)
    # A similar question is useful for comparison only. Its reference must
    # already exist and has no effect on the counts for the reviewed item.
    indexed = {r['原题号']: r for r in prior['previous']['old'](base, 'questions', source)}
    result['review'][0].extend(['同学段对照题号', '对照题干', '对照题已登记条款'])
    for row in result['review'][1:]:
        qid = row[4]
        item = data['review'][qid]
        peer = item.get('peer')
        if peer:
            other = indexed[peer]
            check(
                other['直引条款编号']
                and peer != qid
                and min(3, (int(other['主年级']) - 1) // 2) == min(3, (row[1] - 1) // 2),
                qid,
            )
            row.extend([peer, other['题干'], other['直引条款编号']])
        else:
            row.extend(['', '', ''])
    return result


def build(write, originals):
    def save(name, body):
        file = HERE / name
        if write:
            file.write_bytes(body)
        check(file.read_bytes() == body, name)

    check(sha256(BASE.read_bytes()).hexdigest() == SHA, 'R845 digest')
    with ZipFile(BASE) as base:
        page = base.read('index.html')
        js = (HERE / 'register.js').read_bytes()
        inputs = [raw('r846'), raw('r846-humanities')]
        science = json.loads(inputs[0])
        layers = [(v, json.loads(raw(v.lower() + '-humanities'))) for v in ('R844', 'R845', 'R846')]
        start, call, end = b'\nstartStudy(', b', false, registerR845(', raw('r845-humanities') + b')'
        check(
            all(page.count(t) == 1 for t in (start, call, end))
            and b'</script' not in (js + b''.join(inputs)).lower(),
            'Script boundary',
        )
        page = page.replace(start, b'\n' + js + start).replace(call, b', false, registerR846(registerR845(')
        page = page.replace(end, end + b', ' + b', '.join(inputs) + b')')
        result = evidence(base, science, originals)
        lessons, result['humanities'] = audit.humanities(
            base, json.loads(raw('r843-humanities')), originals, expansion=layers[0][1], revisions=layers[1:]
        )
        earlier = []
        for version, content in layers:
            result['practice'] = prior['authored'](base, content, lessons, version=version, earlier=earlier)
            earlier.append(content)
        result['lessons'] = lessons
        prior['package'](base, page, result, write, save, BUNDLE, 'R846')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    parser.add_argument('--originals', type=Path)
    options = parser.parse_args()
    build(options.write, options.originals)
