"""Check R744's offline workbook against the online ZIP, grade worksheets and repository WAVs."""
import argparse
import csv
from hashlib import file_digest, sha256
import io
import json
from pathlib import Path
import re
from urllib.parse import quote, unquote
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R744'
ONLINE = HERE / 'Knowhow-R744-handoff.zip'
GRADES = HERE / 'Knowhow-R744-grades-1-9.zip'
MEDIA = 'student/media.js'
KEY = 'teacher/听力对照.csv'
MANIFEST = 'sha256.json'
BASE = 'b602b898660e121a6785e5098ff6b8033709ca99'
# Name-to-SHA256 map checked against all 787 Git blobs at BASE. No network or Git needed at runtime.
RECORDINGS = '187ce70d16dd231bd84b98038ca882785fb0aab977dd92207bcc28117458aeef'
CHINESE = {f'chinese.listen-what-where-action.z-stage-{n}': f'chinese-instruction-{n}.wav'
           for n in ('01', '03')}


def check(ok, detail):
    if not ok:
        raise ValueError(f'R744 离线包核对失败 · {detail}')


def unique(pairs):
    result = {}
    for name, value in pairs:
        check(name not in result, f'重复键 {name}')
        result[name] = value
    return result


def manifest(archive):
    files = json.loads(archive.read(MANIFEST), object_pairs_hook=unique)
    names = archive.namelist()
    check(len(names) == len(files) + 1 and set(names) == files.keys() | {MANIFEST}
          and MANIFEST not in files, f'{archive.filename} 文件清单')
    return files


def js(archive, filename, key):
    data = archive.read(filename)
    start = f'window.{key}='.encode()
    check(data.startswith(start) and data.endswith(b';\n'), filename)
    return json.loads(data[len(start):-2], object_pairs_hook=unique if key == 'MEDIA' else None)


def rows(archive, path):
    with io.TextIOWrapper(archive.open(path), encoding='utf-8-sig', newline='') as stream:
        yield from csv.DictReader(stream)


def worksheet_urls():
    with ZipFile(GRADES) as z:
        pairs = [(r['题号'], r['录音']) for grade in range(1, 10)
                 for r in rows(z, f'grade-{grade}/英语/student/题目.csv') if r['录音']]
    check(len(pairs) == 793 and len({url for _, url in pairs}) == 785, '分年级听力范围')
    return unique(pairs)


def audio_links(z):
    data = js(z, 'student/data.js', 'PRACTICE')
    questions = {k: q['audio'] for k, q in data['questions'].items() if 'audio' in q}
    cards = [c['pair'] for key, c in data['cards'].items() if key.startswith('L')]
    check(len(questions) == 795 and len(cards) == 793 and all(len(pair) == 1 for pair in cards),
          '英语听力卡与语文复习录音')
    english = {pair[0] for pair in cards}
    check(len(english) == 793 and english <= questions.keys(), '听力卡与题号')
    del data
    solutions = js(z, 'teacher/guide.js', 'GUIDE')['solutions']
    check({solutions[k]['id'] for k in questions.keys() - english} == CHINESE.keys(), '语文复习题号')
    return unique((solutions[k]['id'], path) for k, path in questions.items())


def compare_files(online, offline, remote, local, paths):
    audio = {'student/' + path for path in paths}
    check(not any(k.endswith('.wav') for k in remote) and local.keys() == remote.keys() | audio,
          '离线包只能增加 787 个 student/audio 文件')
    for name in remote:
        if name in (MEDIA, KEY):
            for archive, hashes in ((online, remote), (offline, local)):
                check(sha256(archive.read(name)).hexdigest() == hashes[name], name)
            continue
        digest = sha256()
        with online.open(name) as a, offline.open(name) as b:
            while block := a.read(262144):
                check(block == b.read(len(block)), f'文件内容 {name}')
                digest.update(block)
            check(not b.read(1), f'额外数据 {name}')
        check(digest.hexdigest() == remote[name] == local[name], f'文件摘要 {name}')


def check_workbook(path):
    state = json.loads((HERE / 'state.json').read_bytes())
    for source, field in ((ONLINE, 'sha256'), (GRADES, 'grades_sha256')):
        with source.open('rb') as f:
            check(file_digest(f, 'sha256').hexdigest() == state[field], source.name)
    check(state['baseline'] == BASE, '录音版本')
    prefix = f'https://raw.githubusercontent.com/MkaliezZ/Knowhow/{BASE}/content/audio/'
    english = worksheet_urls()
    expected = english | {qid: prefix + name for qid, name in CHINESE.items()}
    with ZipFile(ONLINE) as online, ZipFile(path) as offline:
        remote, local = manifest(online), manifest(offline)
        media = js(online, MEDIA, 'MEDIA')
        check(js(offline, MEDIA, 'MEDIA') == {} and len(media) == 787, '录音映射数量')
        links = audio_links(online)
        check(set(links.values()) == media.keys() and
              {qid: media[path] for qid, path in links.items()} == expected, '听力录音覆盖范围')
        compare_files(online, offline, remote, local, media)
        recordings = {}
        for rel, url in media.items():
            name = unquote(url.removeprefix(prefix))
            check(re.fullmatch(r'(english|chinese)-[\w.-]+\.wav', name) and url == prefix + quote(name), name)
            data = (ROOT / 'content/audio' / name).read_bytes()
            digest = sha256(data).hexdigest()
            recordings[name] = digest
            check(rel == f'audio/{digest[:16]}.wav' and local['student/' + rel] == digest, name)
            check(offline.read('student/' + rel) == data, f'录音内容 {name}')
        pinned = json.dumps(recordings, sort_keys=True, separators=(',', ':')).encode()
        check(sha256(pinned).hexdigest() == RECORDINGS, f'录音文件与版本 {BASE} 不符')
        seen = set()
        sheet = list(rows(online, KEY))
        for a in sheet:
            qid = a['题号']
            check(qid not in seen and qid in english, qid)
            seen.add(qid)
            name, digest = a['原文件名'], a['SHA-256']
            check(re.fullmatch(r'english-[\w.-]+\.wav', name), name)
            url = prefix + quote(name)
            rel = f'audio/{digest[:16]}.wav'
            check(links[qid] == rel and expected[qid] == media[rel] == a['录音'] == url, qid)
            check(digest == local['student/' + rel], f'录音摘要 {qid}')
            a['录音'] = '../student/' + rel
        check(seen == english.keys(), '教师表覆盖范围')
        out = io.StringIO(newline='')
        writer = csv.DictWriter(out, fieldnames=list(sheet[0]))
        writer.writeheader()
        writer.writerows(sheet)
        check(out.getvalue().encode('utf-8-sig') == offline.read(KEY), '离线教师表只应改写录音列')
    print(f'R744 通过 · {len(seen)} 道英语听力题、2 道语文复习题 · {len(media)} 个原始 WAV · '
          f'{len(remote) - 2} 个相同文件 · 两份媒体映射、教师表与 SHA-256 清单')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('offline', type=Path, help='Knowhow-R744-handoff-offline.zip')
    check_workbook(parser.parse_args().offline)
