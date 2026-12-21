"""Verify the Grade 6 classroom supplement, with optional full worksheets and original files."""
import argparse
import csv
import hashlib
import io
import json
from pathlib import Path
from zipfile import ZipFile


ROOT = Path(__file__).resolve().parent
BASE = '5e6f3453d3c8807f4aea1bcca81010d27a41d7a5'
PRIOR_AUDIO = '7034dbc7dcfe07d7150bfd1c5c330f6de06d0347'
SHEETS = {f'grade-6/{subject}/{name}.csv' for subject in ('英语', '数学')
          for name in ('student/跨版选练', 'teacher/跨版选练参考')}


def check(condition, message):
    if not condition:
        raise ValueError(message)


def digest(path):
    with path.open('rb') as stream:
        return hashlib.file_digest(stream, 'sha256').hexdigest()


def records(z, name):
    with io.TextIOWrapper(z.open(name), encoding='utf-8-sig', newline='') as stream:
        return list(csv.reader(stream))[1:]


def verify_cards(z, cards, sources):
    check(len(cards) == len({c['topic'] for c in cards}) == 21, 'unique topics')
    check(len(sources) == 9 and len({s['url'] for s in sources}) == 9, 'source inventory')
    prompts = set()
    for subject, prefix, count in [('英语', 'EN', 20), ('数学', 'MA', 1)]:
        folder = f'grade-6/{subject}/'
        tasks = records(z, folder + 'student/跨版选练.csv')
        keys = records(z, folder + 'teacher/跨版选练参考.csv')
        selected = [c for c in cards if c['id'].startswith(prefix)]
        check(len(tasks) == count, subject)
        for i, (task, key, c) in enumerate(zip(tasks, keys, selected, strict=True), 1):
            code = f'{prefix}6X-{i:02d}'
            page = c['page']
            check(c['id'] == code and task == [code, c['basic'], '', c['transfer'], ''], code)
            prompts.update(task[1:4:2])
            check(len(key) == 30 and key[:5] == [code, c['basic_model'], c['transfer_model'],
                                                c['rubric'], c['topic']], code)
            grade = {'EN6X-15': 7, 'EN6X-18': 5}.get(code, 6)
            check(c['topic_grade'] == grade and c['grade'] == 6, code)
            check(key[6:14] == [str(grade), '6', page['edition'], page['volume'], str(page['printed']),
                                page['reference'], page['reader'], c['observation']], code)
            check(key[14:17] == [c.get('review_reference', ''), c.get('web_reference', ''), c['section']], code)
            check((key[14] == sources[-1]['url'] + '#page=11' if code == 'EN6X-18' else not key[14])
                  and (key[15] == sources[5]['url'] if prefix == 'MA' else not key[15]), code)
            standard = sources[6 if prefix == 'EN' else 7]['url']
            check(key[19] == f'{standard}#page={int(key[18]) + 3}', code)
            check(key[20] == subject != key[25] and key[22] == c['same'] and key[27] == c['cross']
                  and 1 <= int(key[21]) <= 6 and 1 <= int(key[26]) <= 6, code)
            check(all(key[:14] + key[16:]), code)
    check(len(prompts) == 42 and all(prompts), 'classroom prompts')


def verify(bundle, grades=None, previous=None, sources=None):
    with ZipFile(bundle) as z:
        check(z.testzip() is None, 'handoff CRC')
        metadata = {'README.md', 'verify.py', 'cards.json', 'sources.json', 'state.json'}
        check(sorted(z.namelist()) == sorted(SHEETS | metadata), 'handoff inventory')
        for name in metadata:
            check(z.read(name) == (ROOT / name).read_bytes(), name)
        state = json.loads(z.read('state.json'))
        cards = json.loads(z.read('cards.json'))
        evidence = json.loads(z.read('sources.json'))
        check(state['baseline'] == BASE and state['pending_textbook_references'] == 21, 'baseline')
        for name in SHEETS | {'cards.json', 'sources.json'}:
            check(hashlib.sha256(z.read(name)).hexdigest() == state['sha256'][name], name)
        verify_cards(z, cards, evidence)
        if sources:
            hashes = {s['sha256'] for s in evidence} | {c['page']['sha256'] for c in cards}
            check(len(hashes) == 30, 'source hashes')
            for sha in hashes:
                check(digest(sources / sha) == sha, sha)
        if previous and not grades:
            raise ValueError('Supply --grades with --previous')
        if grades:
            with ZipFile(grades) as full:
                check(full.testzip() is None and len(full.namelist()) == len(set(full.namelist())), 'grade ZIP')
                for name in SHEETS:
                    check(full.read(name) == z.read(name), name)
                students = [n for n in full.namelist() if n.endswith('/student/题目.csv')]
                questions = [r[0] for n in students for r in records(full, n)]
                # The CLI adds page-specific questions only with --page-pairs.
                guides = [n for n in full.namelist() if n.endswith('/teacher/同页选练.csv')]
                check(len(guides) in (0, 18), 'incomplete page guides')
                if guides:
                    size = 23127
                    expected = 'cef5d007ab598d7a9a8b38a7ab5541738429e95c7515406d9813eafabe1015f9'
                else:
                    size = 22567
                    expected = '41aaf9cd1938d27dec2ffdfd3be58b1f7ee90c5533ac02f1dd3a8d659c7262ab'
                check(len(students) == 18 and len(questions) == len(set(questions)) == size, 'bank')
                check(hashlib.sha256('\n'.join(sorted(questions)).encode()).hexdigest() == expected, 'question IDs')
                if previous:
                    with ZipFile(previous) as old:
                        check(sorted(full.namelist()) == sorted(old.namelist() + list(SHEETS)), 'added sheets')
                        for name in old.namelist():
                            if name == 'README.txt':
                                continue
                            data = full.read(name)
                            if name in students:
                                data = data.replace(BASE.encode(), PRIOR_AUDIO.encode())
                            check(data == old.read(name), name)
    print('R714 OK · 21 pairs, 42 classroom questions')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('bundle', type=Path)
    for label in ('grades', 'previous', 'sources'):
        parser.add_argument('--' + label, type=Path)
    verify(**vars(parser.parse_args()))
