"""Build the same topic layer for the Rust reader and the offline edition."""
import argparse
import csv
import hashlib
import io
import json
import runpy
from collections import Counter, defaultdict
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
BASE = HERE.parent / 'R848'
BUNDLE = HERE / 'Knowhow-R849.zip'
UPSTREAM = 'e875e986bf6d9d9e83f387e0c2de2d62f69fa54df40bbf5b664789189a148e69'
NINE = ('english-primary','english-junior-grade7','english-junior-grade8','english-junior-grade9',
        'math','physics','chemistry','biology','science','history','geography','civics')
SUPPLEMENT = runpy.run_path(str(HERE / 'content/build.py'))
STYLES = ['terrain.css','moon.css','layers.css','lens.css','compare.css','math.css','projects.css','circuit.css','cell.css','coach.css','it.css','atlas.css','art.css','mechanics.css','workshops.css']
SCRIPTS = ['vendor/sortable/Sortable.min.js','terrain.js','moon.js','layers.js','compare.js','math.js','projects.js','circuit.js','cell.js','coach.js','it.js','atlas.js','art.js','mechanics.js','workshops.js','register.js']
ADAPT = {
    'adapt.belong-at-school':'情绪与环境适应',
    'adapt.regular-school-exercise':'动作与身体感受',
    'adapt.school-life-routine':'日常活动中的自主性',
    'adapt.school-self-care':'日常活动中的自主性',
    'adapt.belong-to-class':'共同活动与轮流',
    'adapt.relationships-at-school':'共同活动与轮流',
    'adapt.recognize-and-repair':'共同活动与轮流',
    'adapt.school-learning-interest':'参与学习的习惯',
}


def read(name):
    return json.loads((ROOT / 'content' / (name + '.json')).read_bytes())


def encode(data):
    return (json.dumps(data, ensure_ascii=False, separators=(',',':')).replace('<', r'\u003c')+'\n').encode()


def table(rows):
    stream = io.StringIO()
    csv.writer(stream, lineterminator='\n').writerows(rows)
    return stream.getvalue().encode('utf-8-sig')


def digest(data):
    return hashlib.sha256(data).hexdigest()


def prepare():
    courses = SUPPLEMENT['courses']()
    tasks = {tid: t for c in courses for tid,t in c['tasks'].items()}
    notes, eligible, edges = {}, {}, []
    totals = defaultdict(Counter)
    for name in (*NINE, *SUPPLEMENT['BANKS'].values()):
        bank = read('subjects/'+name)
        for t in bank['topics']:
            if not 1 <= t['grade'] <= 9:
                continue
            tid = t['id']
            assert tid not in eligible and t['explanation'].strip(), tid
            eligible[tid] = (t['subject'],t['grade'])
            totals[t['subject']][t['grade']] += 1
            if name in NINE:
                notes[tid] = t['explanation']
            else:
                assert tasks[tid]['grade']==t['grade'] and tasks[tid]['card'], tid
        if name not in NINE:
            edges += bank['links']
    # Keep the directed evidence and both endpoint IDs. The reader resolves
    # keys after all course registrations, including cross-subject links.
    links=[]
    for e in edges:
        a,b=e['prerequisite'],e['unlocks']
        if a in eligible and b in eligible and eligible[a][1]<=eligible[b][1]:
            links.append([None,None,e['reason'],a,b,int(eligible[a][0]!=eligible[b][0])])
    core = read('concepts')
    supplement = read('practice/concept-supplement')
    old = {e[0]:e for c in core['cards']+supplement['cards'] for e in c['examples'] if e[0] in tasks}
    moved=[]
    for tid,e in old.items():
        if tid in supplement['practice']:
            moved.append(tid)
        else:
            assert e[4][0]==tasks[tid]['pair'][0]['id'], tid
    assert len(moved)==8, moved
    adaptation=[]
    for t in read('subjects/early-learning')['topics']:
        if t['id'] in ADAPT:
            adaptation.append([ADAPT[t['id']],[t['id'],1,t['band'],t['title'],None,
                 t['observations'][0],t['goal']]])
    assert len(adaptation)==8
    extra = json.loads((HERE/'extra-humanities.json').read_bytes())
    output={'courses':courses,'notes':notes,'moved':moved,'links':links,'adaptation':adaptation,'lessons':extra}
    summary=[['原库学科',*[f'{i} 年级' for i in range(1,10)],'主任务总数']]
    for subject,counts in sorted(totals.items()):
        summary.append([subject,*[counts[i] for i in range(1,10)],sum(counts.values())])
    print('Catalog',len(eligible),'tasks,',len(notes),'notes,',len(links),'links.',flush=True)
    return output,table(summary)


def build(write, data_only=False):
    def save(name, data):
        file = HERE/name
        if write:
            file.write_bytes(data)
        if file.read_bytes()!=data:
            raise ValueError('Stale file '+name)
    payload, coverage = prepare()
    data = encode(payload)
    save('data.json', data)
    save('coverage.csv', coverage)
    if data_only:
        return
    source = BASE/'Knowhow-R848.zip'
    assert digest(source.read_bytes())==UPSTREAM
    with ZipFile(source) as z:
        page=z.read('index.html')
        def replace(old,new):
            nonlocal page
            if page.count(old)!=1:
                raise ValueError('Missing or ambiguous anchor '+str(old[:42]))
            page=page.replace(old,new)
        css=b'\n'.join((HERE/p).read_bytes() for p in STYLES)
        license_block=b'/*\n'+(HERE/'vendor/sortable/LICENSE').read_bytes()+b'*/\n'
        js=license_block+b'\n'.join((HERE/p).read_bytes() for p in SCRIPTS)+b'\nconst studyR849='+data+b';'
        assert b'</script' not in js.lower() and b'</style' not in css.lower()
        replace((BASE/'study.js').read_bytes(),(ROOT/'ui/study.js').read_bytes())
        replace((ROOT/'ui/lens.js').read_bytes(),(HERE/'lens.js').read_bytes())
        previous=(ROOT/'ui/academy.css').read_bytes()
        replace(previous, previous+b'\n'+css)
        replace(b'\nstartStudy(',b'\n'+js+b'\nstartStudy(')
        additions={'coach.py':(HERE/'coach.py').read_bytes(),
                   '核验/R849原库主任务年级.csv':coverage,
                   '核验/R849互动覆盖.csv':(HERE/'interaction-coverage.csv').read_bytes(),
                   '核验/SortableJS-LICENSE.txt':(HERE/'vendor/sortable/LICENSE').read_bytes()}
        for example in sorted((HERE/'examples').glob('*.json')):
            additions['examples/'+example.name]=example.read_bytes()
        for c in payload['courses']:
            for group in ['tasks','more']:
                for t in c[group].values():
                    for q in t['pair']:
                        if 'audio' in q:
                            key='audio/'+q['audio']
                            wav=(ROOT/'content'/key).read_bytes()
                            if key in z.namelist():
                                assert z.read(key)==wav
                            else:
                                additions[key]=wav
        print('Supplementary files',len(additions),'index bytes',len(page),flush=True)
        assert not set(z.namelist()) & additions.keys()
        if write:
            with ZipFile(BUNDLE,'w') as out:
                for key in [*z.namelist(), *sorted(additions)]:
                    item=ZipInfo(key,(2026,12,30,0,0,0))
                    body=page if key=='index.html' else additions[key] if key in additions else z.read(key)
                    out.writestr(item,body,compress_type=ZIP_DEFLATED,compresslevel=7)
        with ZipFile(BUNDLE) as final:
            assert final.namelist()==[*z.namelist(),*sorted(additions)]
            for key in final.namelist():
                original=page if key=='index.html' else additions[key] if key in additions else z.read(key)
                if final.read(key)!=original:
                    raise ValueError('Mismatch: '+key)
    assert BUNDLE.stat().st_size<100*1024**2
    save('SHA256SUMS.txt',f'{digest(BUNDLE.read_bytes())}  {BUNDLE.name}\n'.encode())


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write',action='store_true')
    parser.add_argument('--data-only',action='store_true')
    opts=parser.parse_args()
    build(opts.write,opts.data_only)
