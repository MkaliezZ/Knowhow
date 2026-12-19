"""Check the R672 source review against the R671 export or local originals."""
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


# Platform slide and printed page by catalog ID.
PAGES = {
    '2c9959eb-df07-4263-9a9d-65125cffef82': (10, 4),
    '08935c2e-1b5d-4838-9ebf-56ef94a119df': (10, 3),
    'b211ef02-c737-449f-a951-067ae36dfc2b': (10, 5),
    '84d7d931-06e4-4569-988a-5f287166f234': (10, 5),
    'b242b637-8393-4bf4-af95-eacbf4cdfd51': (10, 6),
    '629da2f8-31ff-4523-8d59-31888d3a7b9b': (10, 6),
    '10518785-a03c-49be-a6c6-335fc96ed4b3': (10, 6),
    'e5f8eafc-2e3d-4271-8afb-474b9edbc0de': (10, 6),
    '68e5cd23-7427-4bed-bfb7-45618b97daf6': (10, 6),
    '61c1149a-6738-4331-a818-c4d9ef686534': (11, 7),
    '306d3456-5368-415a-91e4-60269afa94dd': (10, 6),
    '503c6936-203e-4e89-b0d3-ceedff0beeb3': (11, 7),
    '1a365ec1-8757-4350-950f-ba4dc681fe20': (10, 6),
    '0b3c7b99-ec86-4d74-983b-44819b8fa37e': (11, 7),
    '1f268a48-b06d-4a1e-ab77-851ccf0e86d0': (10, 6),
    'ede2e91b-aac6-43a7-a6bc-b9525f4b77d5': (11, 7),
    '14648649-237b-42fa-82c3-c1cba28856a1': (10, 6),
    'e589c535-d91d-43c3-8753-bbec288b928e': (11, 7),
    'd71ec9cc-a61f-4e5e-9133-6b0804a3df89': (10, 6),
    'cbd1e906-73d1-4bc3-8a51-4fda289e22fb': (11, 7),
    '3ba5cfa9-084a-e8bc-cff5-524095dd0fec': (10, 6),
    'c2c0ad26-d3e5-e4a1-316f-6e461294f957': (10, 6),
    '06aeb432-8312-4966-bd00-a09f05f894ce': (10, 3),
    '60add6f1-e920-4c03-993d-cb18eceee02e': (10, 3),
    '7d59abaf-9182-4a91-adc3-7a003deac8b1': (10, 3),
    'c909e650-e732-4b6b-b741-7711d97b032f': (12, 3),
    'f00cc135-870e-4331-9909-645e1ac39388': (12, 3),
    'd3af85b8-5cf2-41d7-a6ad-3a622f04cb67': (11, 4),
    'f0c9a086-931f-48d2-9f8f-a3b0e1c81e77': (11, 4),
    'a2696c5a-4dd1-49dc-8248-6bf3c5789cba': (10, 3),
    '76bbe6b4-1e7f-4a77-a143-efc8a8c2a8b3': (10, 5),
    '3c2b99bf-fd7d-449c-aa04-83057544e9ee': (10, 5),
}


def check(rows, inventory, images=None, index=None):
    expected = {r[0]: r[1:6] for r in inventory if r[7] == '0' and
                r[4] == '七年级' and r[1] in ('地理', '地理图册', '生物学')}
    if len(rows) != 32 or len(expected) != 32:
        raise ValueError('Expected 32 pending records in the R671 snapshot')
    for row in rows:
        uid = row['book']
        if row['grade'] != 7:
            raise ValueError(f'Incorrect grade {uid}')
        if expected.pop(uid, None) != [row['subject'], row['stage'], row['edition'], '七年级', row['volume']]:
            raise ValueError(f'Unexpected or duplicate book {uid}')
        if uid not in PAGES:
            raise ValueError(f'No page review for {uid}')
        slide, printed = PAGES[uid]
        if row['printed'] != printed:
            raise ValueError(f'Wrong printed page {uid}')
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
            if f'/{uid}.' not in u.path:
                raise ValueError(f'Wrong asset for {uid} / {n}')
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
    print('R672 OK')
