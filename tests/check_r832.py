"""Independently check the R832 study groups, evidence, task decisions and R831 baseline."""
import csv
import json
import re
from argparse import ArgumentParser
from base64 import b64decode
from collections import Counter
from decimal import Decimal
from hashlib import sha256
from pathlib import Path
from urllib.parse import urlsplit
from zipfile import ZipFile

from check_r829_freeze import ROOT, require, rows
from export_core_practice import figure_svg

HERE = ROOT / 'handoff/R832'
OLD = HERE.parent / 'R831'
BASE = OLD / 'Knowhow-R831.zip'
ARCHIVE = HERE / 'Knowhow-R832.zip'
SUBJECTS = {'physics': '物理', 'chemistry': '化学', 'biology': '生物'}
UNMAPPED = {'物理': 1589, '化学': 1166, '生物': 1443}
REF = '登记文件/来源/从零起条号'
REPORTS = {'cards': '知识点与题组', 'review': '任务归类', 'subjects': '分科', 'books': '教材核验'}


def digest(path):
    h = sha256()
    with path.open('rb') as f:
        for chunk in iter(lambda: f.read(1024 * 1024), b''):
            h.update(chunk)
    return h.hexdigest()


def read(name):
    return json.loads((ROOT / 'content' / (name + '.json')).read_bytes())


def table(name):
    with (HERE / f'{name}.csv').open(encoding='utf-8-sig', newline='') as f:
        return list(csv.DictReader(f, strict=True))


def keyed(items, key):
    result = {}
    for item in items:
        k = item[key]
        require(k and k not in result, f'Duplicate or empty {key}: {k}')
        result[k] = item
    return result


def card_id(card):
    return card['subject'] + '/' + card['title']


def check_archive(old, new):
    require(digest(BASE) == '400749ff61aafe14497801df63e1c7964a80695aa3b077c47ef1c875343675a8',
            'R831 baseline checksum')
    require((HERE / 'SHA256SUMS.txt').read_text().split() == [digest(ARCHIVE), ARCHIVE.name], 'R832 checksum')
    names = set(old.namelist())
    added = {f'核验/R832{v}.csv' for v in REPORTS.values()}
    require(len(new.namelist()) == len(set(new.namelist())) and set(new.namelist()) == names | added, 'ZIP members')
    require(sum(k.startswith('audio/') for k in names) == 114, 'Audio baseline')
    for name in names - {'index.html', *(f'核验/{x}.csv' for x in ('分科', '条目', '关联', '推荐关联'))}:
        require(old.read(name) == new.read(name), name)
    for key, title in REPORTS.items():
        require(new.read(f'核验/R832{title}.csv') == (HERE / f'{key}.csv').read_bytes(), key)
    require(Counter(r['类型'] for r in rows(new, '暂缓')) == {'缺课标原件': 9, '依据不足': 5}, 'Deferrals')
    # Both old and new study payloads must be present in the actual offline bootstrap call.
    prior = old.read('index.html').split(b'\nmountScienceConcepts(')
    page = new.read('index.html').split(b'\nstartStudy(')
    require(len(prior) == len(page) == 2 and page[1] == (HERE / 'cards.json').read_bytes() + b', ' + prior[1],
            'Embedded study or frozen R831 data changed')


def check_sources(books, sources):
    hashes = {}
    for r in books.values():
        page, checked, sha = r['教材登记页'], r['核对原件'], r['SHA-256']
        require(page.startswith('https://') and re.fullmatch('[a-f0-9]{64}', sha), page)
        if page != checked:
            pdf, image = urlsplit(page), urlsplit(checked)
            asset = pdf.path.split('/')[-1]
            require(re.fullmatch(r'page=[1-9][0-9]*', pdf.fragment) and image.scheme == 'https'
                    and image.hostname in {f'r{i}-ndr.ykt.cbern.com.cn' for i in range(1, 4)}
                    and f'/{asset}.t/' in image.path and image.path.endswith('/image/' + pdf.fragment[5:] + '.jpg'),
                    f'Different book or page: {page}')
        url = checked.split('#')[0]
        require(hashes.setdefault(url, sha) == sha, f'Conflicting hashes for {url}')
    if sources:
        missing = {(sha, 'jpg' if urlsplit(url).path.lower().endswith(('.jpg', '.jpeg')) else 'pdf')
                   for url, sha in hashes.items()}
        for path in sources.rglob('*'):
            if path.suffix.lower() not in {'.jpg', '.jpeg', '.pdf'} or not path.is_file():
                continue
            with path.open('rb') as f:
                signature = f.read(5)
            if signature.startswith((b'%PDF-', b'\xff\xd8')):
                missing.discard((digest(path), 'pdf' if signature == b'%PDF-' else 'jpg'))
            if not missing:
                break
        require(not missing, f'Missing textbook originals: {sorted(missing)}')


def check_question(source, out, override):
    qid = source['id']
    require(all(out[k] == source[k] for k in ('id', 'prompt', 'feedback'))
            and out.get('options') == source.get('options'), qid)
    if source['type'] == 'choice':
        i = source['correct']
        require(0 <= i < len(source['options']) and out['answer'] == chr(65+i) + ' · ' + source['options'][i], qid)
    elif source['type'] == 'number':
        unit = source.get('unit', '')
        value = out['answer'].split('（允许误差')[0]
        require(value.endswith(unit) and Decimal(value.removesuffix(unit).removesuffix(' × ')) ==
                Decimal(str(source['value'])), qid)
        if override:
            require(out['answer'] == override, qid)
        else:
            tolerance = source.get('tolerance')
            require(out['answer'] == value + (f'（允许误差 ±{tolerance}）' if tolerance else ''), qid)
        if unit.startswith('10'):
            require(' × ' in value, f'Ambiguous power of ten: {qid}')
    else:
        require(source['type'] == 'text' and out['answer'] == ' / '.join(source['accepted']), qid)
    require(bool(source.get('figure')) == bool(out.get('image')), qid)
    if source.get('figure'):
        require(out['caption'] == source['figure']['caption'] and out['image'].startswith('data:image/svg+xml;base64,')
                and b64decode(out['image'].split(',')[1], validate=True) == figure_svg(source['figure']), qid)


def check_pair(entry, row, lesson, proof, topic, bank, clauses, index):
    tid, grade, subject = topic['id'], topic['grade'], topic['subject']
    ids = entry['pair']
    ref = row[REF]
    clause, standard = clauses[ref], index[ref]
    book = topic['editions'][entry['edition']]
    require(entry['edition'] >= 0 and tid in clause['topics'] and len(ids) == 2 and set(ids) <= set(clause['questions'])
            and set(ids) <= set(book['diagnostic_questions']) and ids == [row['基础题'], row['迁移题']], tid)
    require(topic['band'] == standard['band'] == book.get('band', topic['band']) and subject == standard['subject']
            and grade == book.get('grade', grade) == int(row['主年级'])
            and topic['band'] == ('高中' if grade >= 10 else '初中'), tid)
    require(row['课标条目'] == standard['section'] == clause['section'] and row['课标原页'] == standard['urls'][0]
            and lesson['standard'] == [clause['section'], row['课标原页'], clause['outcome'], ref], ref)
    label = f"{book['name']} · {book['volume']}（{grade} 年级）"
    require([proof['学科'], proof['题组'], proof['教材登记页']] == [subject, entry['title'], book['reference']]
            and row['教材'] == label and row['教材位置'] == book['location'] and row['教材原页'] == book['reference']
            and lesson['book'] == ['教材原页 · ' + book['location'], label, book['reference']], tid)
    require(lesson['usage'] == '教材选练' and lesson['guidance'] == row['选练说明'] == entry['guidance']
            and lesson['system'] == topic['goal'], tid)
    for n, (qid, published, override) in enumerate(zip(ids, lesson['pair'], entry.get('display', [None, None]), strict=True)):
        q = bank[qid]
        require(q['topic'] == tid and not q.get('preview') and bool(q.get('transfer')) == bool(n), qid)
        check_question(q, published, override)


def check_links(old, new, payload, cards, eligible):
    before = list(rows(old, '推荐关联'))
    after = list(rows(new, '推荐关联'))
    require(len(before) == 630 and after[:len(before)] == before, 'Frozen recommendations')
    added = after[len(before):]
    require(len(added) == len(eligible) == len(payload['links']), 'Recommendation count')
    used = {frozenset((r['起点'], r['终点'])) for r in before}
    for r, edge in zip(added, payload['links'], strict=True):
        a, b, why, i, j, strength = edge
        pair = frozenset([a, b])
        require(a != b and pair not in used and why == eligible.pop(pair) and strength == 0, edge)
        require([r[k] for k in ('起点','终点','说明','依据起点','依据终点','范围','版本')] ==
                [a, b, why, i, j, '方法', 'R832'], edge)
        ends = [{ex[0]:ex[1] for ex in cards[k]['examples']} for k in (a,b)]
        require(ends[0][i] <= ends[1][j] and cards[a]['subject'] == cards[b]['subject'], edge)
        used.add(pair)
    require(not eligible and max(Counter(r[k] for r in after for k in ('起点','终点')).values()) <= 4, 'Degree cap')


def verify(sources):
    payload = json.loads((HERE / 'cards.json').read_bytes())
    folds = json.loads((HERE / 'groups.json').read_bytes())
    reports = keyed(table('cards'), '原任务编号')
    proofs = keyed(table('books'), '原任务编号')
    review = keyed(table('review'), '原编号')
    require(set(reports) == set(proofs) == set(payload['lessons']), 'Lesson evidence')
    index = keyed(json.loads((OLD / 'standards.json').read_bytes())['entries'], 'ref')
    base = [read('concepts'), read('practice/concept-supplement'), json.loads((OLD / 'cards.json').read_bytes())]
    cards = {card_id(c): c for part in base for c in part['cards'] if c['subject'] in UNMAPPED}
    shown = {ex[0] for c in cards.values() for ex in c['examples']} | set(base[0]['linked']) | set(base[1]['linked'])
    require(len(cards) == 264, 'R831 cards')
    main = read('curriculum')
    with ZipFile(BASE) as old, ZipFile(ARCHIVE) as new:
        check_archive(old, new)
        original = keyed(rows(old,'条目'), '原编号')
        current = keyed(rows(new,'条目'), '原编号')
        require(len(original) == 43507 and original.keys() == current.keys(), 'Original tasks')
        unmapped = {k for k,r in original.items() if r['学科'] in UNMAPPED and not r['知识点']}
        require(len(unmapped) == 4198 and Counter(original[t]['学科'] for t in unmapped) == UNMAPPED, 'R831 coverage')
        require(review.keys() == unmapped | set(reports), 'Incomplete review')
        initial = Counter(r[k] for r in rows(old, '推荐关联') for k in ('起点','终点'))
        decisions, added, eligible, seen_q = {}, set(), {}, set()
        changed = set()
        for name, subject in SUBJECTS.items():
            data = read('subjects/'+name)
            topics = {t['id']:t for part in (main, data) for t in part['topics'] if t['subject'] == subject}
            bank = {q['id']:q for part in (main, data) for q in part['questions'] if q['topic'] in topics}
            clauses = {f'{name}/{code}/{i}':clause for code, items in read('standards/'+name).items()
                       for i,clause in enumerate(items)}
            entries = read('standards/r832-'+name)
            group = folds[name]
            titles = {a['title'] for a in entries}
            require(entries and len(titles) == len(entries) and set(group) <= titles
                    and set(group).isdisjoint(group.values()), name)
            prefix = subject+'/'
            for a in entries:
                tid, title = a['topic'], a['title']
                t, row, lesson = topics[tid], reports[tid], payload['lessons'][tid]
                target = prefix + group.get(title,title)
                require(tid not in decisions and tid not in shown and not seen_q.intersection(a['pair']), tid)
                seen_q.update(a['pair'])
                verdict = '并入题组' if title in group else '新增独立卡'
                decisions[tid] = (target, verdict, a['rule'])
                require([row[k] for k in ('学科','原任务','原归类','处理','知识点','题组','题组规律',REF)] ==
                        [subject,t['title'],original[tid]['知识点'],verdict,target.split('/',1)[1],title,a['rule'],
                         f"{name}/{a['source']}/{a['index']}"], tid)
                check_pair(a, row, lesson, proofs[tid], t, bank, clauses, index)
                if title not in group:
                    require(target not in cards and 'focus' not in lesson and 'subrule' not in lesson, tid)
                    added.add(target)
                    cards[target] = {'subject': subject, 'title': title, 'rule': a['rule'], 'examples': []}
                else:
                    require(lesson['focus'] == title and lesson['subrule'] == a['rule'], tid)
                other = a.get('related')
                if (title not in group and other and other not in group and initial[target] < 4
                        and initial[prefix+other] < 4):
                    key = frozenset((target, prefix+other))
                    require(key not in eligible and a['why'].strip(), title)
                    eligible[key] = a['why']
                    initial.update(key)
                    require((row['相关知识点'],row['关联理由']) == (other,a['why']), tid)
                else:
                    require(not row['相关知识点'] and not row['关联理由'], tid)
            for a in entries:
                tid = a['topic']
                t = topics[tid]
                cards[decisions[tid][0]]['examples'].append([tid,t['grade'],t['band'],t['title'],None,None,t['goal']])
            for title, items in read('standards/r832-'+name+'-merge').items():
                target = prefix+group.get(title,title)
                for tid, why in items.items():
                    require(tid in topics and tid in unmapped and tid not in shown and tid not in decisions
                            and target in cards and why.strip(), tid)
                    decisions[tid] = (target, '同类归并', why)
        require(len(seen_q) == 2*len(reports) and len(payload['updates']) == len(added)
                and set(payload['updates']) == added, 'New cards or pairs')
        for tid, oldrow in original.items():
            expected = oldrow.copy()
            if tid in decisions:
                target, verdict, why = decisions[tid]
                changed.update({target,oldrow['知识点']} - {''})
                expected.update(处理='知识点下的任务',知识点=target)
                if tid in reports:
                    for col in ('基础题','迁移题',REF):
                        expected[col] = reports[tid][col]
                    expected['课标匹配'] = '同条直引两题'
            if tid in review:
                row = review[tid]
                target, verdict, why = decisions.get(tid, ('', oldrow['处理'], ''))
                require([row[k] for k in ('学科','主年级','原任务','原处理','原归类','本次处理','当前知识点','归入依据')] ==
                        [oldrow['学科'], oldrow['主年级'], oldrow['原任务'], oldrow['处理'], oldrow['知识点'],
                         verdict, target, why], tid)
            require(current[tid] == expected, tid)
        counts = Counter(r['知识点'] for r in current.values())
        require(len(payload['cards']) == len(changed) and {card_id(c) for c in payload['cards']} == changed, 'Changed cards')
        for c in payload['cards']:
            key = card_id(c)
            require(c == dict(cards[key],count=counts[key]) and counts[key] >= len(c['examples']) > 0, key)
        summary = keyed(table('subjects'),'学科')
        require(summary.keys() == UNMAPPED.keys(), 'Subject coverage')
        for a,b in zip(rows(old,'分科'),rows(new,'分科'),strict=True):
            s = a['学科']
            if s not in UNMAPPED:
                require(a == b, s)
                continue
            mapped = sum(1 for r in current.values() if r['学科']==s and r['知识点'])
            require(summary[s] == b == dict(a, 归入知识点=str(mapped), 仅留资料=str(int(a['核验条目'])-mapped),
                    精简知识点=str(sum(c['subject']==s for c in cards.values()))), s)
        for a,b in zip(rows(old,'关联'),rows(new,'关联'),strict=True):
            x,y = a['起点'],a['终点']
            if {x,y}.isdisjoint(decisions) or {current[x]['学科'],current[y]['学科']} & {'英语','数学'}:
                require(a == b, (x,y))
            else:
                start,end = current[x]['知识点'], current[y]['知识点']
                expected = dict(a, 起点知识=start,终点知识=end,目标基础题=current[y]['基础题'],目标迁移题=current[y]['迁移题'])
                if a['处理'] in {'资料层','概念内部','仅原任务关系'}:
                    expected['处理'] = '资料层' if not start or not end else ('概念内部' if start == end else '仅原任务关系')
                require(expected == b, (x,y))
        check_links(old,new,payload,cards,eligible)
    check_sources(proofs,sources)
    print(f"R832 verified 4198 prior unassigned tasks, {len(added)} new cards, {len(reports)} pairs, "
          f"{len(decisions)-len(reports)} merges and {len(payload['links'])} recommendations")


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('--sources',type=Path,help='Folder containing original textbook PDFs and page images')
    verify(parser.parse_args().sources)
