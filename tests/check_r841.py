"""Audit the shipped R841 reader, independent of the generator and its output tables."""
import csv
import json
import re
from collections import Counter
from hashlib import sha256
from pathlib import Path
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R841'
BUNDLE = HERE / 'Knowhow-R841.zip'


def table(name):
    with (HERE / (name + '.csv')).open(encoding='utf-8-sig', newline='') as f:
        return list(csv.DictReader(f))


def read(name):
    return json.loads((ROOT / 'content/standards' / (name + '.json')).read_bytes())


def study(archive, name):
    script = archive.read('study/'+name+'.js')
    return json.loads(script[script.index(b'{'):script.rindex(b'}')+1])


def grade_coverage(z):
    # Count each existing 2025 compulsory registration exactly once, even
    # when its example is shared by several grades or sections.
    cards, materials = set(), 0
    for name, count in dict(english=692,math=358,physics=115,chemistry=87,biology=181,science=516).items():
        d = study(z,name)
        tasks = {k:t for k,t in d['tasks'].items() if 1 <= t['grade'] <= 9}
        cards.update(t['card'] for t in tasks.values() if t['card'])
        materials += sum(not t['card'] for t in tasks.values())
        rows = [row for ref,row in d['standards'].items()
                if ref.startswith(name+'/') and '2025/' in ref and 'senior' not in ref]
        assert len(rows)==count
        for _,_,_,ids,selected in rows:
            assert selected and any(t in tasks and tasks[t]['card'] for t in ids)
    assert len(cards)==1069 and materials==85


def science(z):
    tasks = study(z, 'science')['tasks']
    bank = {q['id']:(tid,q['prompt']) for tid,t in tasks.items() for q in t['pair']}
    base = {q['id'] for t in tasks.values() if t['status']=='未见直接登记' for q in t['pair']}
    approved = {q for row in read('r836')['entries'].values() for q in row['questions']}
    approved.update(x['question'] for x in read('r837').values() if x['question'])
    frozen = {q['id'] for q in tasks['science.locate-and-check-a-seat-by-row-and-number']['pair']}
    review = read('r841')['review']
    assert len(base)==336 and len(approved)==261 and review.keys()==base-approved-frozen
    assert {q['原题号'] for q in table('review')}==base-approved
    updates = {k for k,x in review.items() if x['ref']}
    assert len(updates)==33 and not updates & (frozen | approved)
    assert not any('gear-' in q or q.endswith('z-pep-5a-solar-02') for q in updates)
    assert any(q.endswith('z-pep-5a-solar-05') for q in updates)
    cumulative = table('questions')
    assert len(cumulative)==336 and {r['原题号'] for r in cumulative}==base
    direct = set()
    for row in cumulative:
        qid = row['原题号']
        assert bank[qid]==(row['原任务编号'],row['题干'])
        assert (row['课标直接登记']=='是')==bool(row['直引条款编号'])==bool(row['直引原件定位'])
        if row['直引条款编号']:
            direct.add(qid)
        if qid in updates:
            item = review[qid]
            assert row['直引条款编号']==item['ref']
            assert row['直引原件定位'].endswith('#page='+str(item['page']+3))
    assert direct==approved | updates
    for t in tasks.values():
        for _,role in t['refs']:
            for label,q in zip(('基础题','迁移题'),t['pair'],strict=True):
                if role in (label,'两题'):
                    direct.add(q['id'])
    pending = table('pending')
    assert len(bank)==1422 and len(direct)==1322 and len(pending)==100
    assert bank.keys()-direct=={row['原题编号'] for row in pending}
    assert Counter(r['范围'] for r in pending)=={'本轮复核':40,'按要求搁置':2,'原清单外':58}
    grades = table('grades')
    assert tuple(sum(int(row[col]) for row in grades) for col in
                 ('原任务','已登记原任务','原题','直引原题','R841新编题组'))==(13535,13452,27070,26537,16)
    assert len({r['原任务编号'] for r in table('sample')})==238
    assert len(table('practice'))==16 and len(table('sources'))==6
    assert not {'english','math'} & read('r841-practice')['subjects'].keys()


def humanities(z):
    register = {r['条款']:r for r in table('register')}
    original = {r['原任务编号']:r for r in table('humanities')}
    details = read('r841-humanities')
    assert (len(register),len(original),len(table('lessons')))==(561,3699,148)
    for name,n,entries,lessons in [('geography',1251,98,50),('history',1043,183,50),('civics',1405,280,48)]:
        d = study(z,name)
        assert len(d['tasks'])==n and len(d['standards'])==entries and len(d['details'])==lessons
        assert d['details']==details[name]
        source = read(name)
        for k,t in d['tasks'].items():
            r = original[k]
            assert 1<=t['grade']<=9 and [q['id'] for q in t['pair']]==[r['基础题'],r['迁移题']]
            assert t['scope']==r['资料范围']
            if '年级范围内' in t['scope']:
                assert '–' in t['book'][0]
        for ref,(_,url,_,_,chosen) in d['standards'].items():
            _,book,idx = ref.split('/')
            raw = source[book][int(idx)]
            row = register[ref]
            example = d['tasks'].get(chosen) or d['more'][chosen]
            assert example.get('origin',chosen) in raw['topics']
            assert [q['id'] for q in example['pair']]==[row['基础题'],row['迁移题']]
            assert {row['基础题'],row['迁移题']}<=set(raw['questions'])
            assert 'senior' not in book and url==raw['reference']==row['课标原页']
    assert sum(r['资料范围']=='年级范围内资料列两题' for r in original.values())==71


def check():
    assert (HERE/'SHA256SUMS.txt').read_text().split()==[sha256(BUNDLE.read_bytes()).hexdigest(),BUNDLE.name]
    with ZipFile(HERE.parent/'R839/Knowhow-R839.zip') as before, ZipFile(BUNDLE) as z:
        assert len(z.namelist())==len(set(z.namelist()))
        for file in before.namelist():
            if file!='index.html':
                assert before.read(file)==z.read(file), file
        page=z.read('index.html')
        for file in [HERE/'study.js', HERE/'register.js', *(ROOT/'content/standards').glob('r841*.json')]:
            if file.name!='r841-humanities.json':
                assert page.count(file.read_bytes())==1, file
        for file in (HERE/'study').glob('*.js'):
            key='study/'+file.name
            assert file.read_bytes()==z.read(key)
            assert page.count(f'src="{key}"'.encode())==1
            assert f'src="/{key}"' in (ROOT/'ui/index.html').read_text()
            assert 'handoff/R841/'+key in (ROOT/'src/api.rs').read_text()
        assert Counter(sha256(f.read_bytes()).digest() for f in HERE.glob('*.csv'))==Counter(
            sha256(z.read(k)).digest() for k in z.namelist() if k.startswith('核验/R841'))
        grade_coverage(z)
        science(z)
        humanities(z)
    for file in (ROOT/'CHANGELOG.md',ROOT/'CHANGELOG.en.md',HERE/'README.md'):
        text = file.read_text()
        if file.parent==HERE:
            assert 'handoff/R841/Knowhow-R841.zip' in text[:2200]
        else:
            assert 'handoff/R841/README.md' in text
        for url in re.findall(r'\]\(([^)]+)\)',text):
            if '://' not in url and ('R841' in url or file.parent==HERE):
                assert (file.parent / url.split('#')[0]).exists(), url
    print('R841 verified. 294/336 original questions, six subjects, 561 humanities entries, archive and links.')


if __name__=='__main__':
    check()
