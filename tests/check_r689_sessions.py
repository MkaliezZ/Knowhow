"""Exercise every R689 grade, chapter, answer and resumption against a temporary database."""
import argparse
from contextlib import contextmanager
import csv
import hashlib
import io
import json
from pathlib import Path
import socket
import subprocess
import tempfile
import time
from urllib.parse import urlencode
from urllib.request import Request, urlopen
from zipfile import ZipFile

from export_core_practice import safe

ROOT = Path(__file__).resolve().parents[1]
BATCH = ROOT / 'handoff/R689'
V169 = 'science.shape-change-material-evidence'


def current_pages(pages):
    """Check the immutable R689 guide before using the corrected R747 science activity."""
    digest = hashlib.sha256((BATCH / 'pages.json').read_bytes()).hexdigest()
    if digest != '1d7639a65a48c11997e3ec52ff2c6fabf099398aad1045b42219478b06d7f764':
        raise ValueError('R689 pages.json changed')
    edits = json.loads((ROOT / 'handoff/R747/placements.json').read_bytes())
    edit, = [r for r in edits if r['id'] == 'V169']
    old, = [p for p in pages if p['topic'] == V169]
    before = {k: old[k] for k in ('chapter', 'location', 'reference')}
    after = edit['after']
    if (edit['before'] != before or edit['edition'] != old['name']
            or any(edit[k] != old[k] for k in ('topic', 'volume', 'chapter', 'questions'))
            or set(after) != set(before) or (old['printed'], old['slide']) != (30, 35)
            or after['chapter'] != old['chapter'].replace('第30页', '第31页')
            or after['reference'] != old['reference'].replace('/35.jpg', '/36.jpg')
            or not after['location'].startswith('印刷第31页（教材平台第36图）活动④')):
        raise ValueError('Unexpected R747 V169 correction')
    # Keep the image hash and observation attached only to the archived page.
    current = dict(old, **after, printed=31, slide=36, observation=after['location'])
    del current['sha256']
    return [current if p is old else p for p in pages]


@contextmanager
def serve(executable):
    with socket.socket() as s:
        s.bind(('127.0.0.1', 0))
        port = s.getsockname()[1]

    def api(path, **fields):
        body = json.dumps(fields).encode() if fields else None
        request = Request(f'http://127.0.0.1:{port}/api/{path}', body,
                          {'Content-Type': 'application/json'})
        with urlopen(request, timeout=30) as response:
            return json.load(response)

    with tempfile.TemporaryDirectory() as tmp:
        process = subprocess.Popen([executable, 'serve', Path(tmp) / 'qa.sqlite', str(port)])
        try:
            deadline = time.monotonic() + 240
            while time.monotonic() < deadline and process.poll() is None:
                try:
                    with socket.create_connection(('127.0.0.1', port), timeout=1):
                        break
                except OSError:
                    time.sleep(0.5)
            else:
                raise RuntimeError(f'Server did not start, exit code {process.poll()}')
            yield api
        finally:
            process.terminate()
            process.wait(timeout=15)


def exercise(api, learner, page, grade, answers):
    key = page['topic']
    scope = dict(subject=page['subject'], grade=grade, edition=page['name'],
                 volume=page['volume'], unit=page['chapter'])
    topics = api('topics?' + urlencode(scope))['items']
    if not any(t['id'] == key for t in topics):
        raise ValueError(f'{key} not found in {scope}')
    base = f"learners/{learner}/diagnoses"
    session = api(base, scope=scope, budget=8)
    url = base + '/' + session['id']
    for qid in page['questions']:
        item = session['next']
        if not item or item['id'] != qid or api(url)['next'] != item:
            raise ValueError(f'Expected {qid} before and after resuming {scope}')
        answer = answers[qid]
        if item.get('options'):
            answer, = [option for option in item['options'] if safe(option) == answer]
        result = api(url + '/answer', question=qid, answer=answer)
        if not result['correction']['correct'] or not result['correction']['feedback']:
            raise ValueError(qid)
        session = result['session']
    if session['next'] is not None or session['report']['answered'] != 2:
        raise ValueError(f'Expected exactly two questions for {scope}')


def main(executable):
    web = json.loads((BATCH / 'math-web.json').read_bytes())
    pages = current_pages(json.loads((BATCH / 'pages.json').read_bytes()))
    answers = {}
    with ZipFile(BATCH / 'Knowhow-R689-handoff.zip') as z:
        sheets = {p['subject'] for p in pages} | {f"数学拓展-{p['grade']}年级" for p in web}
        for subject in sheets:
            with io.TextIOWrapper(z.open(f'teacher/{subject}.csv'), encoding='utf-8-sig', newline='') as f:
                answers.update({r['题号']: r['参考答案'] for r in csv.DictReader(f)})
    count = 0
    with serve(executable) as api:
        learner = api('learners', nickname='R689 选练核验')['id']
        for p in [*(dict(r, subject='数学') for r in web), *pages]:
            topic = api('topics/' + p['topic'])['topic']
            if not any(e.get('reference') == p['reference'] and e.get('chapter') == p['chapter']
                       and (p['topic'] != V169 or e.get('location') == p['location'])
                       and e.get('diagnostic_questions') == p['questions'] for e in topic['editions']):
                raise ValueError(p['topic'])
            lo, hi = p.get('grade_range', [p['grade'], p['grade']])
            for grade in range(lo, hi + 1):
                exercise(api, learner, p, grade, answers)
                count += 1
    print(f'R689 OK: {count} selections, {count * 2} answers and resumptions')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    main(parser.parse_args().executable.resolve())
