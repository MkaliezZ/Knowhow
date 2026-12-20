"""Check the R675 source review against the R674 export or local originals."""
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
    '68bd7681-6c8c-41e3-bd68-3e9ed36ccb46': (10, 5),
    'ea03ff0f-904e-478f-9b08-9a978a2eaa6e': (10, 5),
    '039f3930-10a9-4501-bb89-1000dc26348c': (11, 2),
    'f97de89a-6d58-4781-8dee-2ea6c2ddeeed': (10, 3),
    'c6ebaaca-f73a-461e-9fbc-4aa449551207': (11, 2),
    '5a20b663-4ceb-4f3e-94c0-ae3c1e22ea8a': (11, 2),
    '863bca53-39ee-48e3-b28e-34d081352343': (10, 3),
    '1593eff5-060a-4299-b1e8-9c218fada1bd': (10, 3),
    'cfbb9d5d-d4b8-4f8b-8ca6-ea19f9506139': (10, 6),
    '9214db36-d263-435c-8ae4-8417830fb993': (11, 6),
    '1671f52e-7a07-4637-8446-cac71b930857': (10, 3),
    '47a94c3e-5369-4dac-a4e4-8d192d784c89': (10, 3),
    '898de31a-e932-43ea-96af-83df3300020b': (11, 4),
    'e2eb2248-6d8e-44fc-a1ef-a1eaead72992': (11, 4),
    'a5e2a48c-e861-4c97-b99a-8c407fb1ef99': (10, 3),
    '1784b949-fbff-41aa-b6bc-e0bb0799d37f': (10, 3),
    'bdbfa861-90e9-4206-93ce-93d3b6e13c68': (10, 3),
    'cfcad318-999c-4332-bccc-b2bde9cf9861': (10, 3),
    '9620efee-9ef4-4601-9ff4-c677e64d7a44': (10, 4),
    'f5985d26-222c-933d-50b2-0109cdc4e339': (10, 3),
    '6bec9b00-149b-41cd-a378-81f76c3f20cc': (11, 4),
    'ce303c14-ba79-a2f5-7819-1ef12fb74479': (11, 4),
    'fadfbe3b-03d5-4b80-b5d8-3910ecf70ec6': (10, 4),
    '01fb75fc-776a-43cc-a974-b03d61679125': (10, 3),
    '90442b57-1067-ae52-9aa6-92fdcc4b8589': (10, 3),
    'c00290fc-3c5c-9221-1be3-77e4fed67197': (11, 2),
    'b40da2ba-8292-4cb0-986e-cc7da87f7855': (11, 2),
    '9bfa9181-ca0d-4fa2-b185-e8951a5f05cf': (10, 4),
    'a5cd58b0-f965-44fa-8858-eacd8f15fe23': (10, 5),
    '4e9dbc63-e230-4aea-84e4-b8a295079303': (14, 3),
    '29506744-bc5b-4bc0-2670-d8140ff6d0ad': (12, 3),
    '8b054c65-f7a3-90a5-d246-9f9f0c4743ac': (10, 3),
    'd64fa52e-4eb4-4ebf-8387-924faa20e7e0': (11, 2),
    'b9f89ff3-d8b6-63a8-e592-6a92756cdacc': (10, 3),
    '3bd13b9e-89fd-4bd1-b718-ac501dae2f59': (10, 5),
    '3702d886-3f57-47ec-9f2d-c963ccb901ac': (10, 3),
    'ee731f50-1aea-cfe4-cfa1-df95c7b4fab0': (10, 3),
    'f21039d7-8d9e-4fd8-9c47-d420c3017231': (10, 3),
    '57a4e3a2-eb2b-4eea-bd7d-04f541842b8e': (10, 3),
    '3fcba359-3c86-4f86-89a0-9294fd348bfa': (10, 3),
    'a6f48c49-5655-4938-b905-299c7f26ecc4': (10, 6),
    '3349a703-9e17-4331-83d0-6d8e73b8dd1f': (12, 3),
    '419f1199-3dfc-48fd-816f-76c465725d09': (12, 3),
    '3bf1f5ed-152e-4f5e-9ca9-e08562b94f21': (10, 3),
    'b6278637-eb86-47c0-a715-0fa19962aa86': (10, 3),
    'd6640bd0-cc2c-4deb-a2c5-5203dd72e04d': (10, 3),
    '27333a96-6aa9-a8e4-a83a-898590909941': (11, 4),
    'c16a6b6d-3566-4d66-8b28-6fe72a0a6fc8': (10, 5),
    'e2e8e6a0-5cfc-4875-90fe-fcba87540f0c': (11, 6),
    'e3a54154-50f1-43d6-8783-94302f453175': (10, 6),
    '18e6796c-fd83-4da5-b1c3-29f0d6f721df': (10, 6),
    '0f612d26-b797-4ac4-8de3-0f9eaf8ef27e': (10, 6),
    '96effd81-fc72-4521-888f-07ea6866a4c9': (10, 6),
    'a510889e-f30a-4bf3-86e3-47811454a3d8': (10, 4),
    '1a27180c-f282-4d45-b3ce-138c72905df4': (10, 3),
    '394b0611-f41e-46ef-b414-bae26371d158': (10, 3),
    'e5567b13-64a5-438a-b76f-62ee587d107b': (10, 5),
    '41ed6167-1e98-4ee5-bffc-a15630760749': (11, 6),
    '0529f557-d803-43f2-9464-c7b5bae4c81d': (10, 6),
    'a4bea2ce-bfd5-42d0-92a3-e066850809ab': (10, 6),
    'bfd4cd69-f17f-414e-a374-475f1122e18b': (10, 6),
    '3c45a0c6-419a-4c2a-bf33-7dfc7f468821': (11, 7),
    '989565fb-e481-437f-8f35-8a08b23bd785': (10, 6),
    '60936e40-35d0-457c-8787-291c97b4d0e6': (10, 6),
    '0cde163c-b90f-4a22-9dc0-d7ad65cac7d4': (10, 6),
    '9487460d-bb58-475a-8a2b-c02881d5aefd': (11, 7),
    '10979b9f-96ea-452d-8bda-e070c8a23105': (10, 6),
    'b6ecee11-59f3-4c08-b2d5-a8b014b178fd': (11, 7),
    'a8b3d0aa-8d44-4d81-b5d5-e4d6cd85e33e': (10, 6),
    '6f944bbd-8d12-42db-918e-73bf2dc326dc': (11, 7),
    '60964ecd-38df-4d86-9181-90bd21621c5e': (10, 5),
    'ccc8ebc4-f6c1-4209-a14f-3d41f1586c18': (11, 7),
    '387abac6-f873-4bcc-9179-29c3961aaacf': (10, 6),
    '00c06417-f829-4d09-9ff1-2a0e87ab07c5': (10, 6),
}


def check(rows, inventory, images=None, index=None):
    expected = {r[0]: r[1:6] for r in inventory if r[7] == '0' and
                r[4] == '八年级'}
    if len(rows) != 74 or len(expected) != 74:
        raise ValueError('Expected 74 pending records in the R674 snapshot')
    for row in rows:
        uid = row['book']
        if row['grade'] != 8:
            raise ValueError(f'Incorrect grade {uid}')
        if expected.pop(uid, None) != [row['subject'], row['stage'], row['edition'], '八年级', row['volume']]:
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
    print('R675 OK')
