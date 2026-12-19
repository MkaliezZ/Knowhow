"""Check the R666 source review against the R665 export or local originals."""
import argparse
import csv
import hashlib
import io
import json
from pathlib import Path
import re
from urllib.parse import urlsplit
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent


def check(rows, inventory, images=None, index=None):
    expected = {r[0]: r[1:6] for r in inventory if r[7] == '0' and
                r[4] == '六年级'}
    if len(rows) != 42 or len(expected) != 42:
        raise ValueError('Expected 42 pending records in the R665 snapshot')
    for row in rows:
        uid = row['book']
        if row['grade'] != 6:
            raise ValueError(f'Incorrect grade {uid}')
        if expected.pop(uid, None) != [row['subject'], row['stage'], row['edition'], '六年级', row['volume']]:
            raise ValueError(f'Unexpected or duplicate book {uid}')
        slide = 11 if row['volume'] == '下册' and row['edition'] in (
            '中华中图版', '配套中图中华地图版', '鲁教版') else 10
        if row['slide'] != slide or not row['observation'].strip():
            raise ValueError(f'Incomplete review {uid}')
        if type(row['printed']) is not int or row['printed'] < 1:
            raise ValueError(f'Invalid printed page {uid}')
        first = 1
        if row['first_slide'] != first:
            raise ValueError(f'Incorrect first preview {uid}')
        for n, key, digest in [(first, 'first', 'first_sha256'), (row['slide'], 'reference', 'sha256')]:
            u = urlsplit(row[key])
            if (u.scheme != 'https' or not re.fullmatch(r'r[123]-ndr\.ykt\.cbern\.com\.cn', u.netloc)
                    or not u.path.endswith(f'/transcode/image/{n}.jpg')
                    or not re.fullmatch('[a-f0-9]{64}', row[digest])):
                raise ValueError(f'Invalid source {uid} / {n}')
            if index is not None and index.get((uid, n)) != row[key]:
                raise ValueError(f'Catalog mismatch {uid} / {n}')
            if images is not None:
                file = images / f'{uid}-{n}.jpg'
                if hashlib.sha256(file.read_bytes()).hexdigest() != row[digest]:
                    raise ValueError(f'Image mismatch {file}')


def verify(archive, images=None):
    with ZipFile(archive) as z:
        with io.TextIOWrapper(z.open('review/smartedu.csv'), encoding='utf-8-sig', newline='') as f:
            check(json.loads((HERE / 'review.json').read_bytes()), csv.reader(f), images)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('archive', type=Path)
    parser.add_argument('--images', type=Path)
    args = parser.parse_args()
    verify(args.archive, args.images)
    print('R666 OK')
