"""Verify senior math and English preview evidence against the R681 catalog."""
import argparse
import csv
import hashlib
import io
import json
from pathlib import Path
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
# Snapshot 493379552. Each digest binds the two exact URLs and their image hashes
# to a book and a printed page, including previews without a book ID in the URL.
PINS = {
    'adb974b6-7312-4ad5-9adc-6e8d135eddbc': 'd9c21160572d7a70f64cddac9060ecc71453e07a3e26d04a330986af93442199',
    'b1c260b8-c917-4751-b095-9863f69c8f77': '2860e2e872ec3bfedca7f18c8a618d0d5a0434216d11f24c76c2723acc335c86',
    '02011dad-8881-4a85-8476-8aeb69e6eb54': 'ba81c616be71bac5c3f5e599dd2d0edaa2e1c662761068ed54a55bad2f60bb0d',
    '350da632-7888-42fb-afc5-a022adaa28ac': 'a7663fc3be0738d983d625ec76d17c4bd8e0326c0b5496a90f1fdbe0e9b345e5',
    '47306eac-960e-4799-b600-1c23212779a8': 'dfd70a9116aa7e128434f59c254dff35c1b16e750238231c54ebd63caf5fddc4',
    '92c2948c-2c0c-410b-bae0-22e9d592759b': 'be5b0ebeee529304e18f2334668102efd5a7c5490aa710f19f1b70f09e6c2836',
    '89dcdee0-a094-433f-ba9f-f7a5a2dd7c24': 'cd1ee705aa5350c1fc73bb38e4619bb9cac1f010ce8466880fcfe7a52eb5874a',
    '6fd52efc-6395-4a42-b810-8810064d075e': '4cdf45a89081e01d97f5464323e2e32ef4a3d7991e8b46a5d7d51149d805a246',
    '2767a985-949c-416c-83b6-cce0bca67b03': '96a5e4d25b97b72fd6a24231bb2b855d23a47cceb9e7fe1c10d447aac9c45fa9',
    '24ca7cd7-8add-4661-85ac-5823dadf28e1': 'ab631c261706bd042db8ff06fa5abc2d78ff904fd3d149e3a89b530639a5e8bd',
    '561c947a-b8b7-7b91-11d5-98dbb04e2e82': 'cbc53834dba658161eb5aec45cbecbd3161b318a2c1d05cfe925a909e58e44f4',
    'a939d024-348c-4137-8aab-80d8db0e0b5c': 'a66c7c562882c0bf875a8429382eadcb78b92697b6718bd06df2d5141b605e63',
    '16daab2a-2bcc-454d-9f1d-26e04556d969': 'e160e8fdceeb1e619efb92fc6882bd260d92383e1a0ac3cc43c10aa4dd7c5778',
    '75d71a33-a32d-48c8-bc79-2fb7dd679a42': '7f1bf4b17aa1770249de397a7173cd24ed08b56fcd68431d30bb5ba4584da879',
    'f7f22402-4ee2-4bc0-82f5-100f9201c6a6': '55c06fc75ad72b9fb0d71dd6c31222135b123a230cec1800e20cfdc135fe483d',
    '5136d0eb-69b1-43cb-81e2-9f5f52ed06ca': '763f566dc8d5f6d01fcb830af8419c857f8915d6cdedef2d8048d13312b56431',
    '066ef32a-2360-49b1-a862-680b40b0ab2a': '2e080d69a1879425d75916825e147a9274c3701b40110f12749f04c8268f2a6b',
    '55265e13-60fd-4b6e-8eb3-c4ce84dfdbe7': '8fd974932076c0361785fb2fcf68d386f1b4adbfadaf0fd8d9a21e83cb00493f',
    '833cae74-4d4d-4472-8f56-a99fa306af96': 'bd9bfc6527e31bac2286f762e51e1e463e840f9b26b09e908ca48a6fe9df6c61',
    '1cc53b27-108b-4d61-8948-ff135daadf77': 'dd420c727fe9a3aedbbae214109c37e9513d58e19ead24dade55174a9f56819d',
    '9ce0ef2b-139f-496a-8e55-02a599826648': 'fc1da40fcd36039918b92b3ec7be30d39a5ff672795f266b5f8a8da3cc7f44a6',
    '807d9aac-53ac-4b3e-b254-e37f5298be6e': '3d44301e539875eb4aa92c0d836639dcbddf579460c37314d39455481321ac28',
    '59292625-06b0-4cfd-a6af-4f3039e6ad80': 'aaff4ded840a2408fd628ff60ad79136bd31152f2d99d6d0feb9ac6f924ca08e',
    '745e8f68-1a78-4f83-b0f5-e22df893c390': '4e1c052be1ea01f1c7d3fbf3c94d5bffa2b96e95f27e75f3a5e52584bb323a80',
    '5d704eba-eb45-4cae-9f13-07a943d25b9d': 'bb00365cca1b6b61cabbf6cd360fea43354b37e205ea98a0eefec2a9e4ecbbd5',
    'fa94efb7-3958-48d2-b4e3-0092464a97eb': 'ab320d5bef06788f7ee41f9b128b91414757ebae89fc36374f8830df45b7fede',
    'b5e3de75-30a9-43e3-84e7-3d434be4fc26': 'ed3c8c8559f89a0cdfe48b9e3e537b6ebc29c5800091db52fd7f88eca4452fa8',
    '03f1440b-972d-4200-95d9-be54c5a45291': '2431c7087c9f9e98d250d4ba9bf6735f41e7f8d831458c42dcdf5e42b30939d7',
    '7937d429-6eb5-488a-bb34-012a18e2dff9': 'ed809c6835a9a3e50ca02ed33688970c707b2cf19a65649f87a77f8bebaae4dd',
    '896fab67-95a4-4dea-8352-674712beae14': '6ded30c1a4745274317acb9d6dc3eed0402726c51d314bdd87db6ad98806741a',
    '3027e9a6-73f4-4d2d-a183-26db604d37b8': 'd4fd0d4f3cf615a13e22f1c2e6fb73fa1e5f6897b5b27734dd47e84c85d5c05f',
    'bfb3f0ef-ef21-460a-81dc-aef708da1976': 'eb27d79538facfb3ecb851f39ba24305dfdcd1a6aa691070368f6b3850f832ec',
    '0d275d16-4907-4596-8a98-345322326a74': 'b36055096161d4ddb75bd96dd15ed2bf6a3478bd46b66c69f3c8efadd58c1ae0',
    'e37af837-2671-4018-af45-c82356546822': 'e0f2acc07ffacabf7bd67eab5995b83f0bffe5cfa96bb8ad2c63de8fdfc6dcf9',
    '1e2e7507-0db6-4505-af12-87baac887bc1': 'f03bde2f0d6f28e282f6b88a23c185cc0ffbf64b244103b97f8a5f25b3c49dab',
    'f875a73c-bc44-4759-914c-6ee190f37360': 'eb168cb5117ca5a9c585da1c5c4c10f41e20015439e265859a33a5250d66ee8e',
    'e6a806b5-71b8-41f3-9ea6-ac31d07b23bd': '932883226f904dfa4d9df1bc92dec70b3ed62111eb225554e566075775f387a2',
    '1cf7d948-dffd-4707-bef6-d044c63797ee': '3000cf613c786b1653259aee9ad12f580905b71c7d31dff07ec6d23781180cf2',
    'c8ffa10a-2847-477b-9cbb-31b1cac42a20': '2beef760f3c97161ac34169da4593d529a9b0a6e20c9c8f493b24375a68ef15f',
    '1dd3661a-77ff-49cc-acff-bc608fcdd9cf': 'b888fe4033f6529508d54f9beb15d14c7e385bcbff30df8be0ec7af5ccd2a177',
    '9d185c8c-7411-4966-b02f-906b712d1c73': '5bffa0cde465b871fd9bb0e674b8f12f164a86307fdd5e66a3bf0b30f6d5aa48',
    '57f5a752-fa5f-44ad-aa8e-c5ae558a5502': '49ff0a539d305e8acee5b613122e0360fd4465f2dbde430df42368c36bc9c6b4',
    '895724af-5bd3-4725-b731-5c488844ebdd': 'd5e8d48438739b201c6c7b3b0cdf8846043abd5360fd1daebf7333b5cfc0c9c4',
    '458394bd-4a13-4d5f-8441-4be3217b8ba5': 'f7fb7c240603b95147911e0e4720e9690339dfb078dba55daed824de84b0d49f',
    '7b50fabf-45ad-4389-bcb4-17b788554fb6': '4cbeca6390fca825e898425d8670ccad3390cd71818a791d5b27e50bd2fc3a43',
    'd438086a-ae1c-4cff-ac74-bba45d4e0caa': 'bddf36c14e38487bc19d03ab7692b0bf75bb83d2d00307cb23f5131edfffc430',
    '307302c5-ca49-4be1-9b45-6ffe702c3cc5': '37c0e94438d1bbcc434c48ffc1d91cadd05028313a7b8c56ba3051357a4227dc',
    'e5a7d2a5-12fa-425a-87e0-2678ea9bbe33': '1c46ccd9a510ee208b8e5539b6ab71da89f86946e09d6f554b8f602904c58e6d',
    '3d4ef8c1-f511-4723-9358-db926373495c': 'ed6b61693c65b9fba359843aa377f631bb5342271b0d713bbf8da3dc4fad16ab',
    'a7e5c3d3-10f3-43b9-af25-40866cfe2eca': 'b3e9774918da3686eb514493d34abc72ae2c285860edbea9c7e9acb7142509f0',
    '601a9768-27ca-4630-9d33-ecb1abd7977e': '1219216cd4a70fda5e0c3ca4397341e56a285344b8278136c7626916e36810c2',
    'fbd6f377-5c21-4ff4-905a-90e3fdddfe3b': '5079b141c2e3f852a75c6d47e8d8716c9f3bd49b5bc1a8b5d7b3505a2cb29c02',
    '9b69b588-9343-48b5-91de-1bb5a89afd9d': '545c905498f79f4c1ddaac1bc25e1020d79a26e3e23551126815edf857894518',
    'cd1feeb4-b1db-4a44-9694-9d8c35ab02f5': '29d81ed81047812c379a5abd6b6dcc1fcb7298b680aeee037274b014e5f51a73',
    '35590078-42c3-4778-aa6b-5330fe4b8b5c': '363d496fa2e49b6b733f451b693c292eb7272d1fd34bf2f9c8b3d6482ba9aadd',
    '0cbeba0b-b97b-4289-9b4e-f3a96f1e5b85': 'f6fc1f7a98f853e509acdd47fe7dbe05c91f4e04944bdae044220eef5c460142',
    '2c7b457b-b325-4fe5-8a98-777bc9a43a3b': '3031f8956261ff90939acf599403ea8cb2c4dbd080e6f1fc86a657372c0a6e4f',
    'd6da38b7-c9c4-49c9-8a30-53339903376a': '79d3325e56147e7b6c9798a0b6fcb09416edc876f14a0407fe413dfd56dff1c7',
    'f5cf58a2-7084-4961-9b85-188262aee41b': '8e488ef1f0e8cfe5cdb491d030df102bdaf6a8f586711669598878b1afea84c4',
    '1a758899-7438-4f8b-9c2a-eb19ffb71b11': '62f139c317efdf49f9c4e95b7eb6a9a2e7b302ea07136d019632f97756c14f17',
    '2242421b-b3c6-4539-80f4-1c97547c77bf': 'fc2286186c331050ecb4cb266d57f9fb6635a774dbb3722016ed0dc51b3b1df6',
    '7d9dda0a-fe3f-43d8-ab01-eb5e32b268b3': 'ac53ec43e889bd6c12d94aa02ecb239039c3496c46c9d3d1e6e946b8fdf3c442',
    '706b6a73-a09b-41f3-a8da-e78a5c0c10d1': 'ca8240e5d8d87c07e4529f121a1a3b61211ce8cb99cccf3b44f5a0b224b0d135',
    'b5e7a127-e926-4527-8d36-aedf32e720bc': '681b94fd6d3a2d6e660abbad6e500fdf767c0c0db367d5e422988615668760b4',
    'df61a71e-a0cf-4280-9939-d96457babdc6': '9c52c1b4bb9decc495c01a2b8aa5d3b26e07704ae144a341dade705a04334668',
    '4e2589f7-d5c8-4c4f-a5e3-9f7c9c98dc2b': '256ccabaac6e24c15c8ec9293b2c712844ca714433a2cb69ecc8d0cd3be281d3',
    '508e4bfd-eb17-4fd1-b558-d983701c85de': 'ffabd9da03b570ec9bdd41087890c09b31167a86b363cffe794f9d5dd3d8d6d5',
}


def fingerprint(row):
    values = [row[k] for k in ('book', 'first_slide', 'first', 'first_sha256',
                                'slide', 'printed', 'reference', 'sha256', 'observation')]
    raw = json.dumps(values, ensure_ascii=False, separators=(',', ':')).encode()
    return hashlib.sha256(raw).hexdigest()


def check(rows, inventory, images=None, index=None):
    expected = {r[0]: r[1:6] for r in inventory if r[7] == '0' and r[4] == '高中年级'
                and r[1] in ('数学', '英语')}
    if set(expected) != set(PINS) or len(rows) != 67:
        raise ValueError('Expected the 67 pending senior math and English books')
    for row in rows:
        uid = row['book']
        metadata = [row[k] for k in ('subject', 'stage', 'edition', 'catalog_grade', 'volume')]
        if expected.pop(uid, None) != metadata:
            raise ValueError(f'Wrong or duplicate catalog record: {uid}')
        if row['grade'] is not None:
            raise ValueError(f'Catalog does not specify a numeric grade: {uid}')
        if fingerprint(row) != PINS[uid]:
            raise ValueError(f'Changed page evidence: {uid}')
        for n, key, digest in [(1, 'first', 'first_sha256'), (row['slide'], 'reference', 'sha256')]:
            if index is not None and index.get((uid, n)) != row[key]:
                raise ValueError(f'Catalog mismatch: {uid} / {n}')
            if images is not None:
                source = images / f'{uid}-{n}.jpg'
                if hashlib.sha256(source.read_bytes()).hexdigest() != row[digest]:
                    raise ValueError(f'Image mismatch: {source}')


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
    print('R682 OK')
