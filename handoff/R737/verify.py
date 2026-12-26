"""Verify the distributed ZIPs and, optionally, a local cache of original textbooks and page images."""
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
        path = folder/f'Knowhow-R737-{name}.zip'
        require(digest(path) == state[checksum], f'Wrong ZIP digest for {path}')
        with ZipFile(path) as z:
            require(len(set(z.namelist())) == len(z.namelist()) and z.testzip() is None, path)
            if name == 'handoff':
                manifest = json.loads(z.read('sha256.json'))
                require(set(z.namelist()) == set(manifest) | {'sha256.json'}, 'Missing or unlisted ZIP entries')
                for file, value in manifest.items():
                    require(sha256(z.read(file)).hexdigest() == value, file)
                for internal, local in [('teacher/原件索引.json', 'sources.json'),
                                        ('teacher/分年级核对.csv', 'grades.csv'),
                                        ('使用说明.txt', '使用说明.txt')]:
                    require(z.read(internal) == (HERE/local).read_bytes(), internal)
        print(path.name, state[checksum])
    if originals:
        pages = json.loads((HERE/'sources.json').read_bytes())
        images = {s['sha256'] for s in pages.values() if 'image' in s}
        books = {s['sha256'] for s in pages.values() if 'pdf' in s}
        require(len(pages) == 65 and len(images) == 61 and len(books) == 2, 'Unexpected source list')
        for expected, suffix in [(images, '*.jpg'), (books, '*.pdf')]:
            for folder in originals:
                for file in folder.rglob(suffix):
                    expected.discard(digest(file))
                    if not expected:
                        break
                if not expected:
                    break
            require(not expected, ('Missing originals', sorted(expected)))
        print('Matched 61 English page images and both math textbooks by SHA-256.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--folder', type=Path, default=HERE, help='Directory with the two downloaded ZIPs')
    parser.add_argument('--originals', type=Path, nargs='+', help='Directories with the original JPEGs and PDFs')
    args = parser.parse_args()
    verify(args.folder, args.originals)
