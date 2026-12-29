"""Check the corrected senior physics captions against R799 and the question bank."""
import argparse
import csv
import hashlib
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
CONTENT = HERE.parents[1] / 'content'
PREV = HERE.parent / 'R799'


def require(condition, detail):
    if not condition:
        raise ValueError(detail)


def rows(path):
    with path.open(encoding='utf-8-sig', newline='') as stream:
        yield from csv.DictReader(stream)


def key(row):
    return row['知识点编号'], int(row['登记索引'])


def verify(originals=None):
    data = json.loads((CONTENT / 'subjects/physics.json').read_bytes())
    topics = {t['id']: t for t in data['topics']}
    bank = {q['id']: q for q in data['questions'] if not q.get('preview')}
    pages = json.loads((CONTENT / 'textbooks/physics-senior-pages.json').read_bytes())
    books = {r['教材编号']: r for r in rows(PREV / 'books.csv')}
    folios = {r['原登记']: r for r in rows(PREV / 'folios.csv')}
    entries = {key(r): r for name in ('routes.csv', 'readings.csv') for r in rows(PREV / name)}
    seen, sources, leaves, groups, questions = set(), set(), set(), set(), set()
    printed, chapters = set(), set()
    for row in rows(HERE / 'physics.csv'):
        tid, index = k = key(row)
        require(k not in seen and 0 <= index < len(topics[tid]['editions']), k)
        seen.add(k)
        entry = topics[tid]['editions'][index]
        old = entries[k]
        ref = entry['reference']
        page, folio = pages[ref], folios[ref]
        uid = folio['教材编号']
        book = books[uid]
        sources.add(uid)
        leaf, number = page['pdf'], page['printed']
        leaves.add((uid, leaf))
        require(row['册次'] == old['册次'] == entry['volume'] == book['册次']
                and row['章节'] == old['章节'] == entry['chapter']
                and row['原页说明'] == old['原页说明'] == entry['location']
                and ref == old.get('配题原件', old.get('原登记')), k)
        require(0 < leaf <= int(book['文件页数'])
                and row['PDF页'] == old['PDF 页'] == folio['文件页或图号'] == str(leaf)
                and row['书中页序'] == old['书中页序'] == folio['书中页'] == str(number)
                and row['整册对应页'] == folio['整册对应页'] == page['url']
                == f"{book['整册地址']}#page={leaf}", k)

        # A page inferred from its neighbours must have an empty printed-page cell.
        inferred = folio['页码核查'] == '相邻页'
        if inferred:
            require(not row['印刷页'] and old['定位依据'] == '相邻定位'
                    and entry['location'].startswith(f'书中页序第{number}页'), k)
        else:
            require(folio['页码核查'] == 'PDF页边' and old['定位依据'] == '印刷'
                    and row['印刷页'] == str(number)
                    and entry['location'].startswith(f'印刷第{number}页'), k)
            printed.add((uid, leaf))

        ids = entry.get('diagnostic_questions', [])
        require(row['题组'] == old.get('题组', '只读'), k)
        if ids:
            require(ids == [old['基础题'], old['迁移题']]
                    and all(bank[q]['topic'] == tid for q in ids)
                    and [bool(bank[q].get('transfer')) for q in ids] == [False, True], k)
            groups.add(row['题组'])
            questions.update(ids)
        else:
            require(row['题组'] == '只读', k)

        correction = '页序'
        if row['册次'] == '选择性必修第一册' and not ids:
            if number in (7, 13, 19, 22, 23, 24):
                require(entry['chapter'] == '第一章 动量守恒定律', k)
                chapters.add(number)
                correction = '页序和章节' if inferred else '章节'
            elif number == 49:
                # The clock reading and the period formula are on consecutive leaves.
                formula = f"{book['整册地址']}#page=53"
                require('实印第48页' in entry['location'] and '原子钟' in entry['location']
                        and pages[formula]['printed'] == 48 and folios[formula]['页码核查'] == 'PDF页边'
                        and any(e['reference'] == formula and e.get('diagnostic_questions')
                                for e in topics[tid]['editions']), k)
                correction = '页序和公式出处'
        require(row['订正'] == correction, k)

    require((len(seen), len({t for t, _ in seen}), len(sources), len(leaves), len(printed),
             len(groups), len(questions), len(chapters)) == (44, 36, 6, 32, 5, 33, 66, 6), '物理核查范围')
    if originals is not None:
        for uid in sorted(sources):
            with (originals / (uid + '.pdf')).open('rb') as stream:
                require(hashlib.file_digest(stream, 'sha256').hexdigest() == books[uid]['整册SHA-256'], uid)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--originals', type=Path, help='存放六册原件的目录，按 R799 教材编号命名为 <编号>.pdf')
    args = parser.parse_args()
    verify(args.originals)
    print('R814 高中物理 · 6 册 32 页，44 条登记，33 组 66 题' +
          ('，整册摘要相符' if args.originals else ''))
