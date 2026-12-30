"""Recheck R844's open questions and extend the three humanities courses."""

import argparse
import json
import runpy
from hashlib import sha256
from pathlib import Path
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
BASE = HERE.parent / 'R844/Knowhow-R844.zip'
BUNDLE = HERE / 'Knowhow-R845.zip'
SHA = 'ecb6abf9f13c6f04e36c826453f9ad17598547e0b8601694aa94903802429ba1'
prior = runpy.run_path(str(HERE.parent / 'R844/build.py'))
audit, check, raw = (prior[k] for k in ('audit', 'check', 'raw'))


def evidence(base, data, originals, *, previous='R844', current='r845', expected=56):
    result = prior['previous']['science'](
        base, data, originals, prior=previous, current=current, expected=expected
    )
    old = json.loads(raw(previous.lower()))['review']
    review = data['review']
    books = prior['books'](base, json.loads(raw('r844'))['review'])
    result['books'] = [books[0], *(r for r in books[1:] if r[0] in review)]
    check({r[0] for r in result['books'][1:]} == review.keys(), 'Textbook coverage')
    # A narrow decision can be checked against all alternatives, without changing the prompt.
    bank = audit.reader(base, 'science')['tasks']
    result['review'][0].extend(['选项A', '选项B', '选项C', '选项D', '核验分类', '直引限于'])
    for r in result['review'][1:]:
        qid = r[4]
        question = next(q for q in bank[r[2]]['pair'] if q['id'] == qid)
        opts = question['options']
        d = review[qid]
        focus = d.get('focus', '')
        check(
            3 <= len(opts) <= 4
            and len(set(opts)) == len(opts)
            and d['boundary'].strip()
            and bool(d['ref']) == bool(focus.strip()) == (d['boundary'] == '限定直引')
            and d['reason'] != old[qid]['reason'],
            qid,
        )
        r.extend([*opts, *[''] * (4 - len(opts)), d['boundary'], focus])
    return result


def build(write, originals):
    def save(name, body):
        file = HERE / name
        if write:
            file.write_bytes(body)
        check(file.read_bytes() == body, name)

    check(sha256(BASE.read_bytes()).hexdigest() == SHA, 'R844 digest')
    with ZipFile(BASE) as base:
        page = base.read('index.html')
        js = (HERE / 'register.js').read_bytes()
        inputs = [raw('r845'), raw('r845-humanities')]
        science, humanities = map(json.loads, inputs)
        earlier = json.loads(raw('r844-humanities'))
        start, call, end = b'\nstartStudy(', b', false, registerR844(', raw('r844-humanities') + b')'
        check(
            all(page.count(t) == 1 for t in (start, call, end))
            and b'</script' not in (js + b''.join(inputs)).lower(),
            'Script boundary',
        )
        page = page.replace(start, b'\n' + js + start).replace(call, b', false, registerR845(registerR844(')
        page = page.replace(end, end + b', ' + b', '.join(inputs) + b')')
        result = evidence(base, science, originals)
        lessons, result['humanities'] = audit.humanities(
            base,
            json.loads(raw('r843-humanities')),
            originals,
            expansion=earlier,
            revisions=[('R845', humanities)],
        )
        prior['authored'](base, earlier, lessons)
        result['practice'] = prior['authored'](base, humanities, lessons, version='R845', earlier=[earlier])
        result['lessons'] = lessons
        prior['package'](base, page, result, write, save, BUNDLE, 'R845')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    parser.add_argument('--originals', type=Path)
    options = parser.parse_args()
    build(options.write, options.originals)
