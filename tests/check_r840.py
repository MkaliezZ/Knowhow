"""Verify the R840 evidence tables against R839 and the original Grade 1 science bank."""
import argparse
import csv
import re
from pathlib import Path
from urllib.parse import unquote

from check_r833 import (
    ROOT,
    bank,
    check_book,
    check_question,
    digest,
    payload,
    read,
    require,
)
from check_r838 import SEAT
from check_r839 import verify as verify_r839

HERE = ROOT / 'handoff/R840'
PREVIOUS = HERE.parent / 'R839'
POINT = 'science.point-relative-to-reference'
MIRROR = 'https://raw.githubusercontent.com/TapXWorld/ChinaTextbook/e2b3f62213c77bb8c33c5be355f97625ea1b8b61'
IMAGES = 'https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/5343f071-29c6-49af-96a4-cb3627be38b9.t/zh-CN/1750745059890/transcode/image'
IMAGE_HASHES = {
    7: '873c92b1b4f211720a5fbd6396bf2626576a55f65a4b3045e2da0fe950e287ff',
    8: '0f520c9c9eaa82b12ed7085483dba686fc367cae663a89e2a9fb7f81b2ebbc6a',
}
BOOKS = {
    'ji-g2': ('冀人版', '9c8ff14c5ee2e060de7fae6c55e84c3c34fff401f94b8d03247d03f9d5f93fca'),
    'yue-g2': ('粤教粤科版', '534a521382db305e1b8055322a9c66d6dcd641084e04cef70b382e62be6c6f77'),
}
PAGES = {
    'seat': (5, [3, 4, 15]),
    'stm-science': (3, [9, 19, 23, 35, 38, 77, 78, 112, 113]),
    'science-2022': (7, [35, 38]),
    'directory': (3, [8]),
    'ji-g2': (3, [25]),
    'yue-g2': (5, [30, 31]),
}


def table(folder, name):
    with (folder / f'{name}.csv').open(encoding='utf-8-sig', newline='') as f:
        return list(csv.reader(f, strict=True))


def check_sources(sources, originals):
    expected = {}
    for key, (edition, sha) in BOOKS.items():
        url = f'{MIRROR}/小学/科学/{edition}/义务教育教科书·科学二年级下册.pdf'
        sources[key] = {'label': edition, 'url': url, 'sha256': sha}
    for key, (offset, pages) in PAGES.items():
        src = sources[key]
        if originals:
            path = originals / (key + '.pdf')
            require(digest(path) == src['sha256'], ('Original digest', path))
        for printed in pages:
            page = str(printed + offset)
            expected[src['url'] + '#page=' + page] = (src['label'], page, src['sha256'], printed)
    for image, sha in IMAGE_HASHES.items():
        if originals:
            path = originals / f'yue-g1-{image}.jpg'
            require(digest(path) == sha, ('Original digest', path))
        expected[f'{IMAGES}/{image}.jpg'] = ('粤教科技版《科学》一年级下册（2024年审核，国家平台原图）', '', sha, image - 5)
    header, *rows = table(HERE, 'sources')
    require(header == table(PREVIOUS, 'sources')[0] and len(rows) == len(expected) == 20, 'Source inventory')
    for topic, use, location, label, page, url, sha in rows:
        url = unquote(url)
        require(topic == SEAT and use.startswith('对照 · ') and url in expected, ('Source', url))
        printed = re.search(r'第\s*(\d+)\s*页', location)
        title, pdf_page, digest_hex, book_page = expected.pop(url)
        require(title in label if url.startswith(MIRROR) else title == label, ('Source label', label))
        require(printed and (page, sha, int(printed[1])) == (pdf_page, digest_hex, book_page), ('Page', location))


def verify(originals=None):
    verify_r839()
    data = payload('science')
    tasks = data['tasks']
    prior, latest = read('standards/r838'), read('standards/r839')
    remaining = {k for k, task in tasks.items() if not task['refs']}
    for entry in read('standards/r836')['entries'].values():
        remaining.difference_update(entry['topics'])
    for review in (read('standards/r837'), prior['review'], latest['review']):
        remaining.difference_update(k for k, row in review.items() if row['ref'])
    require(len(tasks) == 711 and remaining == {SEAT}, 'Only the seat task remains unregistered')

    topics, questions = bank('science', read('curriculum'))
    pair = [f'{SEAT}.pep-science-g1-lower-p4-{part}' for part in ('basic', 'transfer')]
    extras = {f'{SEAT}.z-pep-1b-ext-{i:02}' for i in range(1, 5)}
    seat_ids = {k for k, q in questions.items() if q['topic'] == SEAT}
    require(seat_ids == set(pair) | extras, 'Seat inventory')
    require({k for k in seat_ids if questions[k].get('textbook_only') is True} == set(pair), 'Textbook pair')
    require([questions[k]['correct'] for k in pair] == [0, 1], 'Expected A and B')
    pending = table(PREVIOUS, 'pending')
    require(len(pending) == 2 and pending[1][1] == SEAT and pending[1][-2:] == pair, 'R839 pending pair')

    # The same textbook lesson also has two directly registered direction questions.
    points = [POINT + '.q1', POINT + '.q2']
    for topic, ids, page in ((SEAT, pair, 9), (POINT, points, 7)):
        task = tasks[topic]
        require(task['grade'] == 1 and task['book'][2] == latest['sources']['seat']['url'] + f'#page={page}', topic)
        check_book(topics[topic], task, ids)
        for i, (key, item) in enumerate(zip(ids, task['pair'], strict=True)):
            check_question(questions[key], item, topic, i, set())
    standards = read('standards/science')['moe-science-2025']
    for index, printed in ((20, 35), (209, 38)):
        ref = f'science/moe-science-2025/{index}'
        row = standards[index]
        require(row['printed_pages'] == [printed] and POINT in row['topics'] and SEAT not in row['topics']
                and [ref, '两题'] in tasks[POINT]['refs'] and set(points) <= set(row['questions'])
                and not seat_ids.intersection(row['questions']), ref)

    header, *rows = table(HERE, 'questions')
    old = table(PREVIOUS, 'questions')
    require(header == old[0] and len(rows) == 2, 'Question inventory')
    for i, row in enumerate(rows):
        require(row[:-1] == old[i + 1][:-1] and row[1] == SEAT and row[3] == pair[i]
                and row[-1].startswith('AB'[i] + '。')
                and row[4] == questions[pair[i]]['prompt'] and row[5:9] == ['否', '', '', '暂缓'], pair[i])
    check_sources(prior['sources'] | latest['sources'], originals)
    print('R840 科学座位编号任务仍暂缓，2 道教材选练题无直引，已核对 7 份资料的 20 个页码')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--originals', type=Path, help='Directory containing the six PDFs and two textbook images listed in the R840 handoff')
    verify(parser.parse_args().originals)
