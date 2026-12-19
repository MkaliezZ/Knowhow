"""Check the R669 source review against the R668 export or local originals."""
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
    '79ff9e95-34e6-4c37-8294-a2a7e1619eb9': (11, 2),
    '15468d18-8f0e-499a-9c36-7fbfe1020c45': (14, 2),
    'fa3baef9-8acc-4ae6-88c0-8dd06eff9f6d': (11, 2),
    'ae0543a7-8dfd-4a07-a35d-cb1a47029e0b': (11, 2),
    'b2041c8b-e20d-48a0-891a-fe164f8a5757': (10, 3),
    'ad4e72e9-625e-4a51-8e7e-3f3839438070': (10, 3),
    '913b98d8-ee64-4b08-bb18-5c09ef22034b': (11, 6),
    '16364a36-7b06-487a-b455-0285f33351eb': (11, 6),
    'a5509537-33e3-4699-abe3-98608b20cc01': (10, 3),
    'de58c9ca-8edf-4a1e-ae7f-0ab39faa4b54': (10, 3),
    '01e365c7-9178-4155-8640-c862c5eff5e6': (11, 4),
    'f156dcad-f112-4937-a4bc-f4fa349beed6': (11, 4),
    '77f52403-bb32-4f2b-b786-a324ea64732a': (10, 3),
    '67602aeb-e6d9-40ee-a3c6-428ef2818da2': (10, 3),
    '5b9ea73f-308c-4157-849d-beaa6bb48a6d': (10, 3),
    '5c7b6d21-643f-43ec-afa2-e6ee007d1c3b': (10, 3),
    '0b5bb159-2176-678c-4723-19799c829011': (10, 3),
    '1bb3e2fe-45a1-2999-e8b4-9fc63d0929bb': (10, 4),
    '331959b8-d722-eac6-5466-4bac34806136': (10, 4),
    '33469df9-57bf-d078-af19-1de3dbfabfe0': (10, 4),
    '7901c4be-a21e-49b4-afe8-793e29be5fad': (10, 4),
    '3e5abc1b-2bc3-7e27-6525-2138ef0b298b': (11, 4),
    '456e85df-63bb-1b8b-928a-a60706d21704': (11, 4),
    '2a2d221f-d407-49e9-bb53-267fde8b0d07': (11, 4),
    '454dfc04-1259-20fe-cfa2-108408618de7': (10, 3),
    'dcba2daf-0832-7ef4-2490-ceb47ff8fa2a': (10, 3),
    'fc01119a-7b2b-d5fb-74c8-415bd8e00f4a': (10, 3),
    '13f39e27-05a6-4f55-aa35-09b29500b015': (10, 3),
    '65a59980-6e5c-7f76-82e8-ab16222baafb': (10, 3),
    '183b9902-f0a9-6f61-748c-26929e5ce40c': (11, 2),
    '4360e8a1-7e94-34ab-eeaa-57819834b24b': (11, 2),
    'adf997ce-573b-ad1e-845e-1adcb1c53768': (11, 2),
    'a0edf423-c4de-7780-672f-010b0c8a6f83': (11, 2),
    '3cb05979-f64e-48f8-8fc3-27e99abf6929': (11, 2),
    '05ca4b0d-230a-42de-974a-0f33464b8301': (10, 5),
    '8a8de067-2f77-4e91-98e3-318239db470e': (10, 4),
    '04d6e76b-40c8-71f6-d94f-7070135e570c': (10, 1),
    '14068cd3-4615-45db-9e21-ecdd28306a3b': (10, 1),
    '3aa28c0b-c2df-4662-b474-055e5e2f7689': (10, 1),
}


def check(rows, inventory, images=None, index=None):
    expected = {r[0]: r[1:6] for r in inventory if r[7] == '0' and
                r[4] == '七年级' and r[1] in ('数学', '英语')}
    if len(rows) != 39 or len(expected) != 39:
        raise ValueError('Expected 39 pending records in the R668 snapshot')
    for row in rows:
        uid = row['book']
        if row['grade'] != 7:
            raise ValueError(f'Incorrect grade {uid}')
        if expected.pop(uid, None) != [row['subject'], row['stage'], row['edition'], '七年级', row['volume']]:
            raise ValueError(f'Unexpected or duplicate book {uid}')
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
    print('R669 OK')
