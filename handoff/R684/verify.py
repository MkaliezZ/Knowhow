"""Verify remaining senior preview evidence against the R683 catalog."""
import argparse
import csv
import hashlib
import io
import json
from pathlib import Path
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
# Snapshot 493379552. Each digest binds the two exact URLs and their image hashes
# to a book and a preview position, including previews without a book ID in the URL.
PINS = {
    'b9b62fbb-f770-4294-906f-12d5aa5d9705': 'b7356fd1d9acdc98f735fa7c12e82ece3a93876661f9e52ac0aa372c05c83f57',
    '700a0ee7-8d29-ec53-0434-8a353554d633': '8b7ac9acab2966cbf99689cfeda49e731a88e168cd300e5af5ee914f48c70fa0',
    '62835cb6-fd7b-410b-bbe5-a3aebc09fff3': 'd0f27404f238ff0550ed877e4cb4f9a2327f8d1cc1f2c9ef097c8c7dcf2a2d75',
    '0c70ed75-dbf3-48d3-9aef-b1dd40dc3151': 'dad549dae7de5055f0af09cb1c436518b09af85d0896b6d8f304af090a4503bd',
    'b0be47bc-e545-c754-fb69-7d1bbb916996': '38db56e5e2be3333d062d2066cdaf996ba8e22e6fa8165ec6781101cc22ed453',
    '81d864da-a6ea-464e-bde6-8e8e948b94d8': '6660cb223d8738a4410e42ebf3eca2f56a6f18e22a3a6a7d64269ab63ca5fd9b',
    '49504557-319c-4a33-a584-7482aafb6cd8': 'f862aba69eddf1976f742a7335c2731a68f0c2e19d194e718885338d5005efb0',
    'b2774427-227a-496b-805e-59b510c87ebe': '28c6eb0aa19fa469756206e164017aa9b9bf5d72a7f413eb11c3dd5f6650dbff',
    '640f2aea-c9c5-4a2d-9e90-a56a9690f3ef': '33966f4a9acb8f0c246302ab76c73bf529ff21ea12ce5d9fdc593534b2b112ed',
    '2c518b19-968d-4083-8d1b-ac989c031d3d': 'a15f640fd4c45c148b231a163ff916bb99f98c2c1cd322e897a79dba5e719f36',
    '846df0ee-4951-4746-82f8-75a285e699f6': '79311242b21ab9efc678c531c290af971ed9b481efd30b37afae723e03dd15d1',
    '75a175ee-981b-40e3-9c28-456843e588ff': '00e19026303b79c31e974bf3b96e8e6ad30df7730a6a91b6d694a1225d0625ff',
    '74c7acb1-7d10-4091-9290-f91bfdac0deb': 'bb9bc23470b165f9f5812a55af7724b590675e34e356fcb2d37dd2529b1eaa39',
    'dc7e256d-80e5-42bd-90d2-4cecc8bafe51': 'ea9dd63ca7766e7d43a989f721ab5899581f62fb3af4eae1494284eae67ed0a3',
    '737efb83-7597-4199-903d-a0d2c2a42725': '9d461e75291a964c4c8c6a1c796f2aa3db405ca08262abfcc407c94e7e91171a',
    'b319a84d-10f1-4ba0-8530-9a459f978eff': 'cb01a6b214982bfa490b70524b589b103ecf7042622e4606e3871a136b91658c',
    '04a1fb1f-56b2-423b-91d0-22786c474490': '43f5ba6b3a4a446875e4d6347bdd6c5056eec1a612f1e70a7300d62c20899ac2',
    '8260ffe3-5065-4f32-bdc3-dd048f75ff7e': 'b42e2ce61f3a667c75bb849f9dcef7ff00726123ce8ab39b73256630dab7f826',
    '660e00ae-3219-4460-b505-b436f1bde772': '27ac3661bbae43e1d2161f6f4d0a5347cb6f6b9f1d1d5f76787e964fa24d9547',
    '5843dc73-d545-4766-8d1e-8476cde67e12': 'c5df766913e6727f981ce8298562704f5caf45af8e838315e07c96cd32e47a8e',
    '927bd70c-f2b3-401e-937b-047691bfa8e7': 'f2e6cfc82f0340dde477d74884b14ac986b77d28bc7da523bd03995ffd30fac6',
    '49910438-fdab-4f61-a972-558818436b24': '2fbbb4abea5fae0c73be82175c85415790a86506aa044a30cc71a559ea59abf5',
    '2627e1d1-bacc-47a7-83f8-f6f7bc57f3a9': '4d7d3b7f078faa1e6a75bf840226fbd706e3598555b52c26a5b102f5dae6f13b',
    '1982834a-3522-49d2-91b4-367ba2d9e5d0': '8cfff5d3767ab44ca7bfd98142b7930878ab8412b0023e17bc8b7ff1d3d46b2b',
    'e4b37691-459d-46c2-8807-dd36b3199348': '5cdd242ccb3b6cc7a4fe25994a66e9305797501e908210ef43cf9876ae1de5cb',
    '31313b43-2159-469c-9ee8-142b29ca1b7d': 'b45bd5be835eba7ff99f37ab49527e86e25784ee6c00f670e4764e8ed190846c',
    'a630b839-ed1d-40cb-99a0-aabfab26ab20': '5538e4feb450dad8bbf30c6f76a61e8064fee35739665d03b2a3c6e77a1fb935',
    '208b49ab-747d-4742-80a5-9e15c3e62241': '9dd18f6a5748be96012d3da7bf8012100180fc22126203365a4256082c93391d',
    '404be997-70ad-41c4-94cc-4230de60ab36': 'fc2cfd1a9be190df6f62d4a2863f8c6d5e4a747dfd963f41f1cd93eb371e22eb',
    'ea2d167f-30e3-4c4b-9376-aa1c7be5929c': 'ca0ce1907be59a850f8d07a5448b5934ed940f28a12bf1dcee1582b2e4f3cdf5',
    '9c979989-5bdc-43ef-87f9-3b0007924996': 'dc0d8090fab00e5968dfd344006b99e850dcf45e0f020fa1ef7914cf6488cedb',
    '97ac34e8-e154-44b3-9188-301d40a70501': '065f945f817a25d60e8ad443096cf1e60c9f4bcffc66b1beb686367cbbd07ca8',
    '1b48154c-67c1-4f48-9388-1f3178352a91': 'f302345e0451b24d83808935637781f9af7f56fbeb07f3bfc5610992747a3554',
    'dff90ad3-175f-4c7d-acd4-1a7edb8becf7': 'c2a8666f3102a09442ca50434301b32852304893b80013a0b631ec9c5ae985b3',
    '449c3aba-0d7e-4620-81b0-82fb1d893bd3': '95e9c6c197f5b4f4507c0ff69feaf3a9369cf598896a2ce978f0198edceef1f4',
    '3a133cab-78f3-4359-83e8-72aaf9dba364': 'e05dcc3c34c0068886a9cead23cc6eed91ef8e67f3a0ea6d174652895b619772',
    'adc5c83a-40bb-41b1-8c90-aaafa49d5234': 'e5a4e90883e980fda603254d99956341790c2b527fe9997bd5cd89dffa343426',
    '17df4d83-2991-4963-a827-f531089b5ecc': '69a0198d6689a647c0e8e9a6f1368ee1444d12c4a8891baf0c791ae34091732a',
    '72db80ff-063e-4afc-a027-f2e0d9ecc26d': '1b547c096fb58f09813ba03e19afe6961277540c8c28f0504f23ed7179635c7e',
    '19ee712d-9ef8-4d67-9c1f-d08f8e8efef8': 'fc200186bc82adbc5605795d62546b0fba2af151ac4f7f0414065ce594346dac',
    '01aa24ab-b4c7-4c08-ba80-e9d318653b85': '148d606c909dbc0fc25a08c8a99172f6c6d5cfd14c7a958ef1d2f4af58870ce5',
    'fd607dd9-ef23-488b-bbc8-f39ad6b1c231': '5e9e3e1cc25cb2143868267eb26d1cebc93e0b9ef0bb0b3a4466cb1434e1d867',
    '1da14332-cb18-4ca3-8d7a-44bdc776a645': '3a78b5e5fbb066804d60fb2300a80a01466e9a1d4a0a32687c89394bc815902c',
    '29046737-201f-4558-a10a-054af70f849e': '4e41e72e6b68125738c5c89ad83abf20ba6a3bbac49ebcca79a82defdcb55c92',
    'c2d7f565-f856-4e4c-9bdc-de4bd89e827c': 'e064dbf2a5e06d6863d605325629480f71c614d70361baff9a12bf613b770797',
    'ec55a812-315c-4301-b0d9-08baaa88f381': '690f80f8d2a642453e4aa5f235b27bae942a14ab302c0d5ef4adcf1c7ec13920',
    '4c47b88f-6049-4c7a-a201-c540188f7bbb': 'f1cfb84eadc3bfe81d4b6f600a92ba8c18575f4c0c52f73c8acf4b4d910df48a',
    'f772c954-440d-4a1f-b134-5718c02abc86': 'ab5ecfcdd579dcb8f1793189a20e2a281b6833c3f3261400e6d9a2ceef480a3c',
    '3a58cbac-f52d-4daa-a569-1889db49ab67': '70713c5fd334f403c71d1b868b678d55fde07edf5a28e31c6453c86fe39fd26a',
    'edb20fce-5f09-4bcc-988d-664d09bb4e96': 'c4f7852e7cd5c07ea316574de0b90ec1992433e190663cc4553c3141c5cb4ae1',
    '7ea582cb-5cf9-45d2-97f5-a3d1c0827323': '39616e32bd1e0046ffe95a13ccf8e2eebd3e00c801f50c150b19c8cc291a9287',
    '7571ad8f-6735-46f8-ab07-a365be6c805d': 'e4056f957d7ba6ae0900f018d7e2dccd554f09d59e7813b0c4b71cbfa8de4b88',
    '7a8797ab-dcee-4bb8-88f8-c6b67f0ac667': '8dc4ebd382110ccc610f867ed41d33ea32e8571598fc7acdd3fc807dc3f25662',
    '4561f44a-dd77-4f82-8c10-b280522e80b1': '89c1cb6d56faed0ec1afa148a7cd309da76e6ef46fb8f135a0fba8859b095c94',
    '416cedfa-fac4-439e-a69c-e74404cf92f2': 'b2b21eeb42ffa73cc85569c9b0485b4903aad18d0d9921770c9acc6dd194f061',
    'a4180ebe-60bd-4693-9e7c-0d59d772017f': '157d5f1ee979d0a48edc879642687ca7ad671a1fd666cfbb91bfe550fc5a42a6',
    'ab77f3bd-5fb6-4061-a8f3-8d843ebd4d55': '022f3d17720187ce668e8007206730ce6ce4c608b0e0cf183c276c344094e870',
    '52e14ba5-4e60-4be6-b9ad-bd310b6c80d8': '3d9e30b7db11d958f06016373cd19d7fa1df5a147b3219665ef937b13a12bcbb',
    'd68ab621-05bc-446b-a298-8b255d8e7fef': '235ca043cc20306d8395d09761aa7145746b0220b4fbf9b84031248d054c76d2',
    '19e3274b-7671-43e6-8f0b-10881e8733ef': '493e688a92555748d3a5b130fe872e13efcfe5287ac577717a4fe124178a9e22',
    '79529883-0f83-41ff-879e-57c2420f8020': 'f0d71a3f1ac540cf56a28c4de16888ee49642bf723e9f2fcea7414095c811231',
    '46b09a84-1e5d-41d9-8a3a-d2e8647fa3a7': '69d72018cc631c4cf1333d4fbf3455dbd034ff7397f732ee068d6c1b32595587',
    '96c46317-16ee-4a5d-bf24-41033203dc29': '7ac4a120746aa15e402d3df684a63ceb32e9e86c838e10e4a6306c1e3532c52a',
    '8fdae729-505e-47b2-b351-fc9bb3bd02a4': '684f28282bcd76084bd61e0aba7dd923e96717b647a484c23714c9e256df197b',
    'd5e54b3b-af1e-48d0-ad6e-a274c9cc3117': '4c60a5cad9757c60c5c9a3bec514b8fd9bc7b6c260bb8e3747fa46245f613cc3',
    '4883514d-585b-45fa-8d59-60edc1606847': 'f768429233ab7bf217a9fbb6979a7ded9f8c791a34ec0c9f8f86137158b2078d',
    '7a1e6be9-a4b6-4d5f-8039-a226b21b0040': '1217c28e2d220100710fcb85c1da0565675eb8d4dcfb44ed86d5563573561292',
    '78746eeb-8487-4504-b10c-7e1385ad08a1': '57ec72f87394b1f8520d312e378634bd4e0d8af75b788b629830855c175c5f25',
    '9779b1cb-e27f-4c9d-b5ae-25b65d747e09': '17a3d7594802b91bb4fe3c637d745e75101a1b6f6884da65d214389e9089ec3f',
    '66dcb89a-f1ee-46c1-b022-bef71b2b97fd': 'e1844b682bdcd2ea88fd4667491afd011a05d3dc4473f3912b7a7e465c0af0d5',
    '76399e76-d2f2-4f72-bff2-cf26ef7b8e8f': 'ad4d81793f563e639384ca49090ce6eab39388ce2cb63c023e396f160601cd55',
    '5c4b3a0e-a154-4d1d-9fa7-9e6d0be3ebe2': 'e0482c62a4106f3a50319e8729df97d157f44816a6f44314eca1e2412cedf92a',
    'eaf90d3b-7a81-4e4f-ac1a-8b3f591f6218': 'ae43ba94ac581d15ad1a0b6e0e78ae5a75d0e105fd4273b5f69e9a2631bca552',
    '1f30bcf5-87de-4875-bc3f-b26a39dd42cd': 'f008774b1fbb9afe2958fbe8d1a7ce9a013ef83e5f2103fca4bcaaf5a4f39f98',
    '737da01b-7e31-441d-befb-26ae010600ed': 'fd1abdbc9326bb2a118da5dde9d1ffa979247363bf0f99010d212fdfaca1c33f',
    'f3d72573-96e9-4451-be3f-e026ca35684b': 'b976acb1934842bdb6700ac2c7ab6a68e7b73aa3e994aabcf9e7851ecc49330c',
    '1eddb455-be81-468b-a35f-2f8041e11614': '658428f11696203ee3f1db6405ed1db79d85615e409f60f26bfa62a4ee5ee84d',
    'c4a420be-3e22-4b5f-8f79-ef2c7a5c3c69': '51c0b0316e2a0e4f873539059459235c3df3f29303e73d4490ce00a1a7b0ff97',
    '23094e58-73b9-4f6f-b42f-cf9bb0a53eca': 'dd73ce0c3746edaf3e9a76e4ca466cc2331a6a33182837facc9e37732f70a1f6',
    '9098cb0a-0cd8-4d27-982b-d189d4e0ec6b': 'eab3c2ff7b0ffaad26e9ccba04ea454a8cd5b84e37cac2c23647fbc25f5fb4e2',
    'da944a29-9de3-4277-b29a-b1316c43270d': 'e2c310899d16ca27eb710743ddc962f1b64aa9c15d4ad4efbc5587abfd587790',
    '88d7cf7a-f066-4a7a-b4d2-80bb9d802a56': '6cf16aad058dbd38daa20adaef15712de0fbe91dc482ff1cf336d596bd88f3a9',
    '664359b6-7f26-466e-bb00-7d6e11324dfb': '21445b93a008f14f1c97f2b3d04c7166549132f2ea66f34ba14fe92cd8a1d05e',
    '01cef873-7362-4ed4-9583-faf5f5d43502': '421eef2eedc47ff896a8e48e163aad036ad177c906e634b61c5b3242f2ea1d6d',
    'd9c29723-e6a9-4c39-b6d6-577f9dec11b9': '5df08fed9cd2466177e73f025ab2d47b958a236318a1c1af2d4ca1a06fe12c05',
    '4954f64e-8a2f-4f4b-82d7-fbf35f201db1': '8f3af69e98be117163359014efbb39e6f931f67ad203e4abb2955161094e6409',
    '8333775d-90b7-4ca2-ad93-93e2f23fe02c': '6abb82849a807d77e146207eb5e670cb97a53074305fb96e5419a549725ae0cd',
    '56a3b3f2-f5aa-4d98-ab31-c71d2e75cea4': '697adf247b941d1b4bf2805841a1c2a909b7f74230de83383348a51a129e3baa',
    '0a8cc816-f32a-48f0-96e5-06103f0f30fd': '46f6cbaa700571dbfea8e8e3f29757cbdf4fbbeffbe169a3fa3509ebde0dfa2d',
    '9bea0763-c2b5-493d-8b47-d915a581429b': 'd5fa4c46fc429027017eb031b6380873224bc90a5a7252d054c51d43bcd727e1',
    '3809366b-8cda-4e08-9f01-cec45606f08e': '1e87a34cc24977838b90971e3a9f66814e9a0fad2c73c61f0c65555fc5d006ab',
    'a5b1f2b8-2b48-45be-8907-230037f8074f': '68d432db71c97b8c1cab4107787ccab463a1c6e82951576cdba08d36fc9a3c0a',
}


def fingerprint(row):
    values = [row[k] for k in ('book', 'first_slide', 'first', 'first_sha256',
                                'slide', 'printed', 'reference', 'sha256', 'observation')]
    raw = json.dumps(values, ensure_ascii=False, separators=(',', ':')).encode()
    return hashlib.sha256(raw).hexdigest()


def check(rows, inventory, images=None, index=None):
    expected = {r[0]: r[1:6] for r in inventory if r[7] == '0'}
    if set(expected) != set(PINS) or len(rows) != 92:
        raise ValueError('Expected the 67 pending remaining senior books')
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
    print('R684 OK')
