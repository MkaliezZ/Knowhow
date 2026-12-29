"""Check R823 against the English and maths data in R822, also in source archives."""
from hashlib import sha256
import json
from pathlib import Path
import re
from shutil import which
import subprocess

ROOT = Path(__file__).resolve().parents[1]
BASE = 'aea3dcb0103ee964397c7012695a1a036f7406bc'
FROZEN = ('数学', '英语')
IDS = ('math.', 'english.')
NAMES = ('数学/', '英语/')
SOURCE = re.compile(r'(?:^|-)(?:math|english)(?:-|$)|^en-(?:comp|senior)-')
# Fingerprints of the protected records at BASE. Mixed files keep only relevant rows.
EXPECTED = {
    'catalog': 'e85fac876c1a99599e6cc1322d60583665916f7ff32a3a23182fdb5699daf81a',
    'standards': 'df0f828e45ddc23c2fea76dd72023aa7d50f31f757a59193d80d1418ed2a6ac2',
    'concepts': '5849e9871fe72f5cc62eb80a0802c9b7a4181716551319939370abd74f2fc494',
}


def require(ok, message):
    if not ok:
        raise AssertionError(message)


def encode(value):
    return json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(',', ':')).encode()


def frozen(name):
    return name.startswith(IDS + NAMES)


def projection(path, raw):
    if path.stem.split('-')[0] in ('math', 'english'):
        return raw.replace(b'\r\n', b'\n')
    if path.parent.name == 'standards':
        # Includes the shared nine-year review and any cross-subject clause citations.
        return raw.replace(b'\r\n', b'\n') if b'"math.' in raw or b'"english.' in raw else b''
    data = json.loads(raw)
    if path.name == 'concepts.json':
        return encode({
            'cards': [c for c in data['cards'] if c['subject'] in FROZEN
                      or any(frozen(e[0]) for e in c['examples'])],
            'links': [e for e in data['links'] if any(map(frozen, e[:2] + e[3:5]))],
            'linked': {k: v for k, v in data['linked'].items() if frozen(k) or frozen(v[0])},
        })
    if path.parent.name == 'essentials':
        if path.stem == 'relations':
            return encode([e for e in data if any(map(frozen, e[:2]))])
        rows = [c for c in data if any(map(frozen, c['topics']))]
        return encode(rows) if rows else b''
    # Shared curriculum and other subjects can own either direction of a cross-subject edge.
    rows = {
        'topics': [t for t in data['topics'] if t['subject'] in FROZEN or frozen(t['id'])],
        'questions': [q for q in data['questions'] if frozen(q['topic']) or frozen(q['id'])],
        'links': [e for e in data['links'] if frozen(e['prerequisite']) or frozen(e['unlocks'])],
        'sources': {k: v for k, v in data['sources'].items() if SOURCE.search(k)},
    }
    return encode(rows) if any(rows.values()) else b''


def files():
    content = ROOT / 'content'
    yield 'catalog', content / 'curriculum.json'
    yield 'concepts', content / 'concepts.json'
    for folder, group in [('subjects', 'catalog'), ('standards', 'standards'),
                          ('essentials', 'concepts')]:
        for path in sorted((content / folder).glob('*.json')):
            yield group, path


def git_changes():
    if not (ROOT / '.git').exists() or not which('git'):
        return None
    if subprocess.run(['git', 'cat-file', '-e', BASE + '^{commit}'], cwd=ROOT,
                      stderr=subprocess.DEVNULL).returncode:
        return None
    result = subprocess.check_output(
        ['git', 'diff', '--name-only', '--no-renames', '-z', BASE, '--', 'content'], cwd=ROOT)
    return set(result.decode().split('\0')) - {''}


def fingerprints(changed):
    digests = {group: sha256() for group in EXPECTED}
    for group, path in files():
        name = path.relative_to(ROOT).as_posix()
        now = projection(path, path.read_bytes())
        if changed is not None and name in changed:
            prior = subprocess.run(['git', 'show', f'{BASE}:{name}'], cwd=ROOT,
                                   stdout=subprocess.PIPE, stderr=subprocess.PIPE)
            old = b'' if prior.returncode else projection(path, prior.stdout)
            require(now == old, f'R822 frozen records changed in {name}')
        if now:
            digests[group].update(name.encode() + b'\0' + sha256(now).digest())
    return {k: v.hexdigest() for k, v in digests.items()}


def check_supplement(extra):
    def check_task(tid):
        require(not frozen(tid), f'R823 touches frozen task {tid}')

    def check_entry(row):
        check_task(row[0])
        if row[4]:
            check_task(row[4][0])

    for card in extra['cards']:
        require(card['subject'] not in FROZEN, card['title'])
        for row in card['examples']:
            check_entry(row)
    for x, y, _, a, b, *_ in extra['links']:
        for key in (x, y, a, b):
            check_task(key)
    for key, row in extra['linked'].items():
        check_task(key)
        check_entry(row)
    for field in ('practice', 'evidence'):
        for key in extra[field]:
            check_task(key)
    for source, *_ in extra.get('clauses', []):
        require(not frozen(source) and not any(SOURCE.search(x) for x in source.split('/')), source)


def main():
    changed = git_changes()
    for group, digest in fingerprints(changed).items():
        require(digest == EXPECTED[group], f'{group} differs from R822 frozen snapshot')
    extra = json.loads((ROOT / 'content/practice/concept-supplement.json').read_bytes())
    check_supplement(extra)
    mode = 'Git + static' if changed is not None else 'static'
    print(f'R823 English and maths freeze OK ({mode}, {BASE[:8]})')


if __name__ == '__main__':
    main()
