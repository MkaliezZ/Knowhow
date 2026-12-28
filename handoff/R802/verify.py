"""Replay source files and verify the actual targets behind each reading link."""
import argparse
from collections import Counter
import csv
import gzip
from hashlib import file_digest, sha256
from html import unescape
from html.parser import HTMLParser
import io
import json
from pathlib import Path
import re
from runpy import run_path
from urllib.parse import unquote, urlsplit

HERE = Path(__file__).resolve().parent
B = run_path(str(HERE / 'build.py'))
BASE, V, read = B['BASE'], B['V'], B['read']
# These are project numbers and search terms in the publisher's contents tab.
# The optional last value is a project start, never the location of the concept.
PROJECTS = {
    'V020': [('十二', '时间复杂度', None), ('十三', '空间复杂度', None)],
    'V021': [('七', '贪心算法', None)], 'V022': [('八', '分治算法', None)],
    'V023': [('三', '秦九韶', None)], 'V024': [('九', '动态规划', None)],
    'V025': [('十', '四皇后', None)], 'V026': [('五', '二叉树的遍历', None)],
    'V027': [('七', '信息安全风险与防控', 106)], 'V028': [('一', '体验移动生活', 2)],
    'V029': [('六', '数据存取', 81)],
}


class Targets(HTMLParser):
    def __init__(self):
        super().__init__()
        self.anchors = set()

    def handle_starttag(self, tag, attrs):
        for key, value in attrs:
            if key == 'id' or (tag == 'a' and key == 'name'):
                self.anchors.add(value)


def check_contents(code, text):
    isbn, count = ('978-7-5428-7825-0', 14) if code <= 'V026' else ('978-7-5428-7141-1', 7)
    if isbn not in text or '郑骏' not in text:
        raise ValueError('书号或主编不符 ' + code)
    panel = text.split('id="profile">', 1)[1].split('</div>', 1)[0]
    lines = [re.sub(r'\s+', '', unescape(re.sub('<[^>]+>', '', p)))
             for p in re.findall(r'<p\b[^>]*>(.*?)</p>', panel, re.S)]
    projects = [line for line in lines if line.startswith('项目')]
    if len(projects) != count:
        raise ValueError('项目总数变化 ' + code)
    for number, keyword, start in PROJECTS[code]:
        line, = (s for s in projects if re.match('项目' + number + '[^一二三四五六七八九十]', s))
        digits = re.search(r'(\d+)$', line)
        if keyword not in line or (int(digits[1]) if digits else None) != start:
            raise ValueError('项目或目录起页有变 ' + code)


def check_target(code, link, raw):
    if code == 'V143':
        term = json.loads(raw)
        if str(term['termId']) != '556412' or term['termName'] != 'cell culture' or term['language'] != 'en':
            raise ValueError('词条版本不符')
        return '词条'
    if code == 'V206':
        rows = list(csv.reader(io.StringIO(raw.decode())))
        if (rows[:2] != [['time', 'sea_level', 'station_name', 'record_id'], ['UTC', 'millimeters', '', '']]
                or len(rows) != 15 or any(t != f'2023-06-01T{i:02d}:00:00Z' or not value.isdigit()
                    or station != 'Quarry Bay' or uid != '3292'
                    for i, (t, value, station, uid) in enumerate(rows[2:]))):
            raise ValueError('站号、时间或单位有变')
        return '观测'
    try:
        text = raw.decode()
    except UnicodeDecodeError:
        text = raw.decode('gb18030')
    if code in PROJECTS:
        check_contents(code, text)
        return '目录'
    anchor = unquote(urlsplit(link).fragment)
    if ':~:text=' in anchor:
        body = V['Text']()
        body.feed(text)
        needle = anchor.split(':~:text=', 1)[1]
        if not needle or V['normalize'](needle) not in V['normalize'](' '.join(body.data)):
            raise ValueError('原文定位词缺失 ' + code)
        return '文字'
    parser = Targets()
    parser.feed(text)
    if not anchor or anchor not in parser.anchors:
        raise ValueError('原文锚点缺失 ' + code)
    return '锚点'


def replay(folder):
    items = read(BASE / 'proof.json')
    changed = read(HERE / 'html.json')
    if len(changed) != 18 or not all(name.endswith('.html') for name in changed):
        raise ValueError('仅登记新版网页的解压摘要')
    checked, counts = {}, Counter()
    for item, gap, topic, first, _, _ in V['verified'](items):
        for record in V['files'](item):
            name = record['file']
            f = folder / name
            if name not in checked:
                with f.open('rb') as stream:
                    checked[name] = file_digest(stream, 'sha256').hexdigest()
            if name not in changed and checked[name] != record['sha256']:
                raise ValueError('原件字节变化 ' + name)
        source = item['registered']
        if not source:
            continue
        name = source['file']
        raw = (folder / name).read_bytes()
        if raw.startswith(b'\x1f\x8b'):
            raw = gzip.decompress(raw)
        if name in changed:
            if sha256(raw).hexdigest() != changed[name]:
                raise ValueError('网页解压摘要变化 ' + name)
            # The older replay accepts a raw-file digest. Only substitute it
            # after verifying the new decompressed content against the manifest.
            source['sha256'] = checked[name]
        counts[check_target(item['id'], first[2], raw)] += 1
    if (len(checked) != 126 or not changed.keys() <= checked.keys()
            or counts != {'目录': 10, '锚点': 39, '文字': 24, '词条': 1, '观测': 1}):
        raise ValueError(counts)
    # Also check R797's independent content markers and render the parallel pages.
    V['replay'](items, folder)
    mobile = (folder / 'mobile.rst').read_bytes()
    wire = read(BASE / 'chronicle.json')['wire']
    if (sha256(mobile).hexdigest() != 'b12e73db5e8f5d90c03d09d621119cf7527502b94d64e26da0eb73ba05ea046c'
            or b'Running the App on the Emulator' not in mobile.splitlines()[91]
            or sha256((folder / 'wire.html').read_bytes()).hexdigest() != wire['sha256']):
        raise ValueError('补充阅读原稿变化')
    print('已核 126 份对读文件及 2 份补充原稿。原登记定位', dict(counts))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--sources', type=Path, required=True)
    replay(parser.parse_args().sources)
