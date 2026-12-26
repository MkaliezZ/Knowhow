"""Verify the distributed ZIPs and, optionally, a local cache of original page images."""
from hashlib import sha256
from pathlib import Path
from zipfile import ZipFile
import argparse
import json

HERE = Path(__file__).resolve().parent


def digest(path):
    return sha256(path.read_bytes()).hexdigest()


def require(condition, error):
    if not condition:
        raise ValueError(error)


def verify(folder, originals):
    state = json.loads((HERE/'state.json').read_bytes())
    for name, checksum in [('grades-1-9', 'grades_sha256'), ('handoff', 'sha256')]:
        path = folder/f'Knowhow-R736-{name}.zip'
        require(digest(path) == state[checksum], f'Wrong ZIP digest for {path}')
        with ZipFile(path) as z:
            require(len(set(z.namelist())) == len(z.namelist()) and z.testzip() is None, path)
            if name == 'handoff':
                manifest = json.loads(z.read('sha256.json'))
                require(set(z.namelist()) == set(manifest) | {'sha256.json'}, 'Missing or unlisted ZIP entries')
                for file, value in manifest.items():
                    require(sha256(z.read(file)).hexdigest() == value, file)
                for internal, local in [('teacher/原件索引.json', 'sources.json'),
                                        ('teacher/英语原件索引.json', 'english-sources.json'),
                                        ('使用说明.txt', '使用说明.txt')]:
                    require(z.read(internal) == (HERE/local).read_bytes(), internal)
        print(path.name, state[checksum])
    if originals:
        math = json.loads((HERE/'sources.json').read_bytes())
        english = json.loads((HERE/'english-sources.json').read_bytes())
        expected = {s['sha256'] for s in [*math.values(), *english.values()]}
        require(len(math) == 156 and len(english) == 30 and len(expected) == 186, 'Unexpected source list')
        missing = expected - {digest(p) for p in originals.rglob('*.jpg')}
        require(not missing, ('Missing originals', sorted(missing)))
        print('Matched the 156 math and 30 English page images by SHA-256.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--folder', type=Path, default=HERE, help='Directory with the two downloaded ZIPs')
    parser.add_argument('--originals', type=Path, help='Optional directory with the unmodified original JPEGs')
    args = parser.parse_args()
    verify(args.folder, args.originals)
