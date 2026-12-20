"""Check the R679 source review against the R678 export or local originals."""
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
    'f7ccb251-568c-4fe5-8242-3f59766478b2': (10, 5),
    '2a1bc249-b83e-4e51-919e-53e6d0e2be2e': (10, 6),
    '71a82bac-0c70-4d53-9e8f-22be536415f0': (11, 2),
    'a5dccbc8-37c5-4183-9180-2e833e37ccd1': (10, 3),
    'fafe7c85-616a-4932-94d3-d6287b346e6b': (10, 5),
    '5f7531c8-7330-4e66-9634-e0a2c57ed74a': (11, 2),
    '61d015f5-5998-45fa-b114-73aff2e0ed68': (10, 3),
    '5fa8b6e0-1828-40e8-8fe2-c54570d091aa': (10, 3),
    'cb01fcab-f57d-472f-aa22-e7d126dc4dda': (10, 5),
    'd1b3cecc-ba9f-4f84-aa97-a00135861540': (10, 8),
    'f2abe914-2b4d-4e58-a5d2-e2e07db9ec2b': (10, 7),
    '5a35ea46-f828-44f6-aafb-571cf9a81faa': (10, 3),
    '72ac1a9f-f1ee-4a50-b83d-facd15b8088a': (10, 3),
    'bd633723-cfca-47c7-bea3-7496e1648a91': (11, 4),
    '33f1be2a-c063-4669-ba44-341c2b17a091': (11, 6),
    '5812b053-8927-4be0-a10c-124697c0f921': (10, 3),
    'e9e556bb-62d6-4a3e-a5cb-71ff81c4d126': (10, 5),
    'e44ca345-a4f5-48b7-b5c5-28e4e740afc0': (10, 3),
    'ecae8feb-5133-4e90-844a-99b0148e4e80': (10, 3),
    '4fda3b14-5955-0c46-3bc7-1990ba4d0fc3': (10, 3),
    'aa6c165a-3d8e-40d7-aaf2-4c1b3af36c89': (11, 4),
    'e7788a04-22eb-46ee-b16e-c0cf356c8a49': (10, 5),
    '521b01ef-4e76-466e-b50e-a20508a9b893': (11, 2),
    '1bf8014a-678a-46b5-a7c5-f0248b1bdab3': (13, 2),
    '6710272b-c226-4cbd-8e50-d9bb1a343961': (10, 5),
    '6fa50d26-2769-8258-bbf4-6f4c28f89461': (11, 2),
    'e1cffe42-452f-4b12-9b48-11ac0b983068': (10, 5),
    '1d56e86c-4bb1-49a2-9df8-a8ac934f0ba5': (10, 4),
    'db713444-7126-4f63-ae46-026c63a7dc9e': (10, 3),
    '34d65287-2672-d365-e99a-95cbf487de5a': (10, 3),
    '2d14b2f0-5a5c-48e7-8c1b-9928e63fd975': (10, 3),
    '86f78b0e-a02c-4230-9638-2e913512cbd7': (10, 5),
    '861080ae-1bb2-42a8-9725-b5a11b6ae2e9': (10, 5),
    '91c824ab-4983-62fd-c264-3b2fe8a5881f': (10, 5),
    '8937fb8a-2f52-4d02-9341-65c3797a1e45': (10, 3),
    '9de79cbd-e8e0-454d-a318-a5db99f2dcbe': (10, 3),
    '7885d781-1fae-4142-9beb-2ad67aa9fd38': (10, 3),
    'ea8574c1-8b6a-4879-91ab-3fbdbd398beb': (10, 3),
    '41eed83e-130d-4580-93ad-8c122eb27bd7': (10, 3),
    '0f455d8d-f1dd-455d-a1b9-6f83d75a5ad4': (10, 3),
    '1e64b651-1eb5-42f9-9156-b92ba1d1b2cc': (10, 5),
    'e631b16a-511c-141e-d712-dbb39be61c2c': (10, 3),
    '032996c5-8ba6-4690-8172-7db84f860310': (10, 5),
}


def check(rows, inventory, images=None, index=None):
    expected = {r[0]: r[1:6] for r in inventory if r[7] == '0' and
                r[4] == '九年级'}
    if len(rows) != 43 or len(expected) != 43:
        raise ValueError('Expected 43 pending records in the R678 snapshot')
    for row in rows:
        uid = row['book']
        if row['grade'] != 9:
            raise ValueError(f'Incorrect grade {uid}')
        if expected.pop(uid, None) != [row['subject'], row['stage'], row['edition'], '九年级', row['volume']]:
            raise ValueError(f'Unexpected or duplicate book {uid}')
        if uid not in PAGES:
            raise ValueError(f'No page review for {uid}')
        slide, printed = PAGES[uid]
        if row['printed'] != printed:
            raise ValueError(f'Wrong printed page {uid}')
        if type(row['slide']) is not int or row['slide'] != slide or not row['observation'].strip():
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
            # The Yan Jinduo edition uses a shared asset name in catalog 493379552.
            if uid == '1d56e86c-4bb1-49a2-9df8-a8ac934f0ba5':
                exact = ('https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/'
                         f'assets_document.t/zh-CN/1725005785017/transcode/image/{n}.jpg')
                if row[key] != exact:
                    raise ValueError(f'Wrong asset for {uid} / {n}')
            elif f'/{uid}.' not in u.path:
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
    print('R679 OK')
