"""Check the scoped Grade 4 mapping, original questions, totals and primary sources."""
import argparse
from collections import Counter
from hashlib import sha256
import json
from pathlib import Path
from zipfile import ZipFile

from check_r829_freeze import R828, R829, ROOT, SHADOW, require, rows


REF = 'r829/science-2017/0'
CODE = '登记文件/来源/从零起条号'
KEYS = {
    SHADOW: 'AA',
    'science.gear-drive-speed-count-mesh': 'AC',
    'ru.pep7a-review-follow-order-of-the-russian-alphabet': 'AB',
    'es.use-spanish-greeting-and-self-introduction': 'AC',
    'es.match-colour-word-to-a-labelled-object': 'CB',
    'es.follow-spanish-pictorial-signs-for-place': 'AC',
}


def read(name):
    return json.loads((ROOT / 'content' / (name + '.json')).read_bytes())


def verify(folder):
    audit = read('standards/r829')
    supplement = read('practice/concept-supplement')
    clause, = audit['science-2017']
    require(clause['topics'] == [SHADOW] and clause['questions'] == [SHADOW+'.q1', SHADOW+'.q2']
            and clause['grade'] == 4 and clause['section'].startswith('6.2.2') and
            (clause['printed_pages'], clause['pdf_pages']) == ('26', '29'), 'Shadow citation')
    bank = {}
    for subject in ('science', 'russian', 'spanish'):
        data = read('subjects/' + subject)
        bank.update({q['id']:q for q in data['questions'] if q['topic'] in KEYS})
        if subject == 'science':
            topic = next(t for t in data['topics'] if t['id'] == SHADOW)
            require(topic['grade'] == 1 and topic['editions'] and all(
                e['grade'] == 4 and e['volume'] == '四年级下册' and e['reference'].endswith('#page=53')
                and set(clause['questions']) <= set(e['diagnostic_questions']) for e in topic['editions']),
                'Original grade and both textbook records')

    checksum = (R829.parent/'SHA256SUMS.txt').read_text().split()
    require(checksum == [sha256(R829.read_bytes()).hexdigest(), R829.name], 'Package checksum')
    with ZipFile(R828) as old, ZipFile(R829) as new:
        require(new.testzip() is None, 'Archive integrity')
        for table, file in [('六项复核','review'), ('六项逐题','questions'), ('六项补充原页','sources'),
                            ('暂缓','pending'), ('课标统计','subjects')]:
            require(new.read('核验/'+table+'.csv') == (R829.parent/(file+'.csv')).read_bytes(), file)
        ids = {r['原任务编号'] for r in rows(old,'暂缓') if r['类型']=='依据不足'}
        require(ids == KEYS.keys() == audit['review'].keys(), 'Six open entries')
        pending = {r['原任务编号'] for r in rows(new,'暂缓') if r['类型']=='依据不足'}
        require(pending == ids - {SHADOW}, 'Defer all other items')
        tasks = {r['原编号']:r for r in rows(new,'条目') if r['原编号'] in ids}
        questions = list(rows(new,'六项逐题'))
        decisions = list(rows(new,'六项复核'))
        require(len(questions) == 12 and len(decisions) == 6, 'Review coverage')
        for tid in ids:
            row, = [r for r in decisions if r['原任务编号']==tid]
            entry = audit['review'][tid]
            pair = [r for r in questions if r['原任务编号']==tid]
            ref, grade = (REF, '4') if tid == SHADOW else ('','')
            require(tasks[tid][CODE] == row['登记编号'] == entry.get('ref','') == ref and
                    row['登记适用年级'] == grade and row['主年级'] == tasks[tid]['主年级'] and
                    row['适用范围与限制'] == entry['reason'], tid)
            for i, kind in enumerate(('基础题','迁移题')):
                qid = tasks[tid][kind]
                actual = pair[i]
                q = bank[qid]
                require(q['topic'] == tid and bool(q.get('transfer')) == bool(i) and
                        actual['核对题号'] == qid and actual['登记适用年级'] == grade and
                        actual['直接登记编号'] == ref and row['登记'+kind+'号'] == (qid if ref else '') and
                        actual['判断依据'] == row[kind+'核对'] == entry['judgements'][i], qid)
                require(entry['pair'][i] == {k:q[k] for k in ('id','prompt','options','correct','feedback')}
                        and actual['题干'] == q['prompt'] and actual['解析'] == q['feedback']
                        and [actual[k] for k in 'ABCD' if actual[k]] == q['options']
                        and actual['正确选项'] == KEYS[tid][i] == 'ABCD'[q['correct']]
                        and actual['参考答案'] == q['options'][q['correct']], qid)
                if ref:
                    require(actual['课标原页'] == supplement['originals']['science-2017']['url']+'#page=29'
                            and actual['条目'] == clause['section'], qid)
        for name, index in [('原任务依据',CODE), ('九项复核','登记编号'), ('逐项复核','直接登记编号'),
                            ('逐题定位','直接登记编号'), ('新增登记',CODE)]:
            found = [r['原任务编号'] for r in rows(new,name) if r[index] == REF]
            require(found == [SHADOW] * (2 if name == '逐题定位' else 1), name)
        registered = list(rows(new,'新增登记'))
        require(len({r['原任务编号'] for r in registered}) == len(registered) == 652 and
                sum(bool(r[f]) for r in registered for f in ('登记基础题号','登记迁移题号')) == 1046,
                'Cumulative registration counts')
        for name, counts in [('课标统计',[666,652,444,102,56,50,9,5,14]), ('本轮分科',[37,32,5,12,2,13,0,5,5])]:
            table = list(rows(new,name))
            columns = list(table[-1])[1:]
            require([int(table[-1][k]) for k in columns] == counts ==
                    [sum(int(r[k]) for r in table[:-1]) for k in columns], name)
        pages = list(rows(new,'六项补充原页'))
        require(len(pages)==25 and len({r['原页链接'] for r in pages})==16, 'Supplemental pages')
        expected = []
        sources = supplement['originals'] | audit['_sources']
        for tid, item in audit['review'].items():
            for key in item['checks']:
                code, printed, pdf, note = audit['_checks'][key]
                source = sources[code]
                expected.append((tid, source['url'] + (f'#page={pdf}' if pdf else ''), source['sha256'], note))
        require(Counter(expected) == Counter((r['原任务编号'],r['原页链接'],r['SHA-256'],r['核对结果'])
                                               for r in pages), 'Source table')
    digests = {r[2] for r in expected}
    for tid in ids:
        item = supplement['review'][tid]
        digests.update(r[2] for r in item['checks'])
        if 'book' in item:
            digests.add(item['book'][2])
    require(len(digests)==13, 'Source file inventory')
    if folder:
        for file in folder.rglob('*'):
            if file.is_file() and file.suffix.lower() in ('.pdf','.jpg','.jpeg'):
                digests.discard(sha256(file.read_bytes()).hexdigest())
        require(not digests, ('Missing source files',digests))
        print('All 13 original files match SHA-256')
    print('R829 OK: 6 tasks, 12 original questions, 2 mapped only for Grade 4, 5 deferrals')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--sources', type=Path, help='Local copies of the original PDFs and textbook images')
    verify(parser.parse_args().sources)
