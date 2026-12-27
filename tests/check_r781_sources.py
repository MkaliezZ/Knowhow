"""Download the public R781 references into a temporary directory and replay the source checks."""
from concurrent.futures import ThreadPoolExecutor
from hashlib import sha256
import json
import os
import re
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory
from urllib.parse import urldefrag

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R781'


def index_digest(raw):
    # The site increments a visible read count on each visit. Preserve every
    # other byte, including the tags themselves and all panel/article links.
    pattern = "(?<=閱讀：<span class='kuan-num'>)[0-9]+(?=</span>)".encode()
    normalized, fields = re.subn(pattern, b'', raw)
    return sha256(normalized).hexdigest() if fields == 10 else None


def sources():
    for manifest, folder in [('marine', 'marine'), ('stations', 'plate')]:
        for r in json.loads((HERE / (manifest + '.json')).read_bytes()):
            yield folder, r['file'], r['primary'], r
            for key in ('original', 'index', 'report'):
                if key in r:
                    x = r[key]
                    yield folder, x['file'], x['url'], x


def verify(cache):
    jobs = list(sources())
    if len(jobs) != 10 or len({(folder, name) for folder, name, _, _ in jobs}) != len(jobs):
        raise ValueError('Expected ten distinct evidence files')
    for folder in ('marine', 'plate'):
        (cache / folder).mkdir()

    def fetch(row):
        folder, name, url, entry = row
        if folder not in ('marine', 'plate') or Path(name).name != name or name in ('', '.', '..'):
            raise ValueError('Invalid evidence path')
        target = cache / folder / name
        # Fetch each publication once, including when several PDF pages are cited.
        result = subprocess.run(['curl', '-q', '--proto', '=https', '--proto-redir', '=https',
                                 '--fail', '--silent', '--show-error', '--location', '--http1.1',
                                 '--max-filesize', '32000000', '--connect-timeout', '10',
                                 '--max-time', '45', '--retry', '1', '--output', str(target),
                                 '--url', urldefrag(url).url])
        if result.returncode:
            print(f'{name}: unavailable (curl {result.returncode})', flush=True)
            return False
        with target.open('rb') as stream:
            current = sha256()
            while block := stream.read(1024 * 1024):
                current.update(block)
        if name == 'macau0505.html' and index_digest(target.read_bytes()) == entry['stable_sha256']:
            print(f'{name}: matched excluding read counters', flush=True)
            return True
        if current.hexdigest() != entry['sha256']:
            print(f'{name}: bytes changed, review source before updating its digest', flush=True)
            return False
        print(f'{name}: matched', flush=True)
        return True

    with ThreadPoolExecutor(max_workers=3) as pool:
        results = list(pool.map(fetch, jobs))
    if not all(results):
        raise SystemExit(f'{sum(results)}/{len(results)} sources matched. No evidence was replaced.')


if __name__ == '__main__':
    with TemporaryDirectory(prefix='knowhow-r781-') as tmp:
        verify(Path(tmp))
        subprocess.run([sys.executable, '-B', '-m', 'unittest', 'test_r781_marine', 'test_r781_stations'],
                       cwd=ROOT / 'tests', env=dict(os.environ, R781_EVIDENCE=tmp), check=True)
