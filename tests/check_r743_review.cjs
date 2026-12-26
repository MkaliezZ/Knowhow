'use strict';
// node tests/check_r743_review.cjs
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const {readFileSync} = require('node:fs');
const path = require('node:path');
const {JSDOM} = require('jsdom');

const cwd = path.resolve(__dirname, '../handoff/R743');

const state=JSON.parse(readFileSync(path.join(cwd,'state.json'),'utf8'));
const {rows:cards,solutions}=JSON.parse(execFileSync('python3.13',['-B','-c',`
import sys,zipfile
with zipfile.ZipFile('Knowhow-R743-handoff.zip') as z:
    raw=z.read('index.html').split(b'<script id="data" type="application/json">')[1]
    sys.stdout.buffer.write(raw.split(b'</script>')[0])
`],{cwd,encoding:'utf8',maxBuffer:64*1024*1024}));
const ids=[['M',1039],['N',10],['E',189]].flatMap(([prefix,n])=>
  Array.from({length:n},(_,j)=>prefix+String(j+1).padStart(4,'0')));
assert.equal(cards.length,1238);
assert.deepEqual(new Set(cards.map(r=>r.id)),new Set(ids));
const byCode=new Map(cards.map(r=>[r.id,r]));
const destinations=new Set();

function review() {
  const html = execFileSync('python3.13',['-B','-c',`
import csv,io,json,sys,zipfile
# Every route that required a same-subject step in R742 must be present
# as a direct route in R743, with the original page, grade and two questions.
previous={}
with zipfile.ZipFile('../R742/Knowhow-R742-handoff.zip') as z:
    with io.TextIOWrapper(z.open('teacher/全年级复习题号.csv'),encoding='utf-8-sig',newline='') as f:
        old=[r for r in csv.DictReader(f) if r['中间编号']]
    assert len(old)==1228
    for subject,letter,total in [('数学','M',1039),('英语','E',189)]:
        group=[r for r in old if r['学科']==subject]
        assert len(group)==total
        for i,record in enumerate(group,1):
            previous[letter+str(i).zfill(4)]=record
with open('topics.json',encoding='utf8') as f:
    additions={r['code']:r for r in json.load(f)}
assert len(additions)==10
with zipfile.ZipFile('Knowhow-R743-handoff.zip') as z:
    assert 'index.html' in z.namelist()
    html = z.read('teacher/全年级复习.html')
    raw = html.split(b'<script id="data" type="application/json">')[1].split(b'</script>')[0]
    records = json.loads(raw)['rows']
    with io.TextIOWrapper(z.open('teacher/全年级复习题号.csv'),encoding='utf-8-sig',newline='') as f:
        table = csv.DictReader(f)
        for row,entry in zip(records,table,strict=True):
            assert row.get('code','')==entry['选练组号'],row['key']
            for k,col in [('key','知识点编号'),('title','知识点'),('grade','年级'),('subject','学科'),
                          ('source','教材原页'),('location','教材位置'),('book','版本与册次'),
                          ('section','对应条目'),('standardUrl','课标原文')]:
                assert str(row[k]) == entry[col], (row['key'],col)
            assert row['ids']==[entry['同页基础题'],entry['同页迁移题']]
            if code:=entry['选练组号']:
                assert entry['跨科路径']=='直接'
                if code.startswith('N'):
                    item=additions.pop(code)
                    topic=item['topic']
                    book,=topic['editions']
                    assert [row[k] for k in ('key','grade','title','subject','section')]==[
                        topic['id'],topic['grade'],topic['title'],topic['subject'],item['section']]
                    assert row['ids']==book['diagnostic_questions']
                    assert row['source']==book['reference'] and row['location']==book['location']
                else:
                    before=previous.pop(code)
                    for field in ('学科','年级','知识点编号','知识点','教材原页','教材位置','版本与册次',
                                  '课标原文','对应条目','同页基础题','同页迁移题'):
                        assert before[field]==entry[field], (row['code'],field)
            route = row['route']
            assert len(route)==1 and entry['跨科路径']=='直接'
            for label,step in [('同科',row['same']),('中间',None),('跨科',route[0])]:
                values = [entry[label+s] for s in ('学科','年级','编号','知识点','关联理由','基础题','迁移题')]
                if step is None:
                    assert not any(values), row['key']
                else:
                    assert values==[step['subject'],str(step['grade']),step['key'],step['title'],step['reason'],*step['ids']],row['key']
    assert not previous and not additions
    sys.stdout.buffer.write(html)
`],{cwd,encoding:'utf8',maxBuffer:128*1024*1024});

  const [head,tail]=readFileSync(path.join(cwd,'review.html.in'),'utf8').split('<!--data-->');
  assert(html.startsWith(head) && html.endsWith(tail));
  const raw=html.slice(head.length,-tail.length);
  assert(!raw.includes('<'));
  const {rows}=JSON.parse(raw);
  const prep=r=>r.subject==='英语' && r.grade<=2;
  assert.equal(rows.length,9601);
  assert.equal(new Set(rows.map(r=>r.key)).size,rows.length);
  assert.deepEqual([state.direct_routes,state.via_routes],[9601,0]);
  assert.deepEqual(rows.filter(r=>r.code).map(r=>r.code).sort(),[...ids].sort());
  assert.equal(rows.filter(prep).length,82);
  for(const r of rows){
    assert.match(r.source,/^https?:\/\//);
    assert.match(r.standardUrl,/^https?:\/\//);
    assert(r.section && r.book && r.location);
    assert.equal(r.same.subject,r.subject);
    assert.equal(r.route.length,1,r.key);
    assert.notEqual(r.route[0].subject,r.subject);
    assert.equal(new Set([r.key,r.same.key,r.route[0].key]).size,3);
    assert.equal(r.section.startsWith('预备级 '),prep(r),r.key);
    for(const p of [r,r.same,...r.route]){
      assert(p.title && p.key && p.grade>=1 && p.grade<=r.grade);
      assert(p===r || p.reason.trim());
      assert(p.ids.every(Boolean) && p.ids.length===2 && p.ids[0]!==p.ids[1]);
    }
  }

  // The JSON block is validated above. Insert its exact text without tokenizing
  // tens of megabytes as HTML in jsdom.
  const dom=new JSDOM(head+tail,{url:'file:///R743/teacher/全年级复习.html',runScripts:'outside-only'});
  const w=dom.window, doc=w.document, get=id=>doc.getElementById(id);
  const all=selector=>Array.from(doc.querySelectorAll(selector));
  const errors=[];
  w.addEventListener('error',e=>errors.push(e.error));
  get('data').textContent=raw;
  w.eval(doc.querySelector('script:not([type])').textContent);
  assert.equal(get('back').getAttribute('href'),'../index.html');
  assert.equal(get('csv').getAttribute('href'),'全年级复习题号.csv');
  assert.deepEqual(all('#grade option').map(n=>n.value),['','1','2','3','4','5','6','7','8','9']);
  assert.deepEqual(all('#subject option').map(n=>n.value).sort(),['','数学','英语']);
  const targets=[...new Set(rows.map(r=>r.route[0].subject))].sort();
  assert.deepEqual(all('#route option').map(o=>o.value).sort(),['',...targets]);
  const size=30, panel=get('card'), list=get('list');
  const within=selector=>Array.from(panel.querySelectorAll(selector));

  function input(id,value){
    const node=get(id);
    node.value=String(value);
    assert.equal(node.value,String(value));
    node.dispatchEvent(new w.Event(id==='search'?'input':'change'));
  }
  function checkList(items,start=0){
    assert.deepEqual(errors,[]);
    const pages=Math.ceil(items.length/size);
    assert.equal(get('count').textContent,'匹配 '+items.length+' / '+rows.length+' 个知识点');
    assert.equal(get('page').textContent,(items.length?start+1:0)+' / '+pages+' 页');
    assert.equal(get('prev').disabled,start===0);
    assert.equal(get('next').disabled,start+1>=pages);
    assert.deepEqual(all('#list button').map(n=>n.dataset.key),
                     items.slice(start*size,(start+1)*size).map(r=>r.key));
  }
  function matches(r,query){
    const values=[r.code||'',r.key,r.title,r.book,r.location,r.section,...r.ids,
      ...[r.same,...r.route].flatMap(p=>[p.key,p.title,...p.ids])];
    return values.some(value=>value.toLowerCase().includes(query.toLowerCase()));
  }
  function checkCard(r){
    assert.deepEqual(errors,[]);
    const [current,...others]=list.querySelectorAll('[aria-current=true]');
    assert.equal(others.length,0);
    assert.equal(current.dataset.key,r.key);
    assert.equal(get('heading').textContent,r.title);
    assert.equal(panel.querySelector('.book').textContent,r.book);
    const text=panel.textContent;
    assert(text.includes(r.location));
    assert(text.includes(r.section));
    assert.equal(panel.querySelector(':scope > h3').textContent.includes('课堂观察'),prep(r));
    assert.match(text,/启动 Knowhow 服务/);
    assert.match(text,/按整页选题，可能与离线两题不同/);
    const paths=within('.source a').map(a=>a.getAttribute('href'));
    assert.deepEqual(paths.slice(-2),[r.source,r.standardUrl]);
    if(r.code){
      const card=byCode.get(r.code);
      assert.deepEqual([r.grade,r.subject,r.title,r.key,r.source,r.location,r.section,r.standardUrl,r.ids],
                       [card.year,card.subject,card.title,card.topic,card.reference,card.location,card.section,card.url,
                        card.pair.map(id=>solutions[id].bankId)]);
      assert.deepEqual(paths.slice(0,-2),[0,3].map(mode=>'../index.html#'+r.code+'/'+mode));
      assert.deepEqual(within('.source a').slice(0,2).map(a=>a.textContent),
                       [r.code+' 本页练习 ↗','跨科追问 ↗']);
      assert(current.textContent.includes(r.code));
      for(const [i,peer] of [r.same,r.route[0]].entries()){
        const link=card.paths[i];
        assert.deepEqual([peer.key,peer.subject,peer.grade,peer.title,peer.ids,peer.reason],
                         [link.key,link.subject,link.grade,link.name,link.pair,link.first]);
        assert(!link.via && !link.second);
      }
      destinations.add(r.code);
    }else assert.equal(paths.length,2);
    const peers=[r.same,r.route[0]];
    assert.deepEqual(within('section h3').map(n=>n.textContent),peers.map(p=>p.title));
    assert.deepEqual(within('.reason').map(n=>n.textContent),peers.map(p=>p.reason));
    const targets=[r,...peers];
    assert.deepEqual(within('code').map(n=>n.textContent),targets.flatMap(p=>p.ids));
    assert.deepEqual(within('.local').map(a=>{
      assert.equal(a.origin,'http://127.0.0.1:8799');
      return new URLSearchParams(a.hash.slice(1)).get('topic');
    }),targets.map(p=>p.key));
    assert.deepEqual(within('section .kind').map(n=>n.textContent),['同科复习','跨科复习']);
    assert.doesNotMatch(text,/跨科第 [12] 步/);
  }

  checkList(rows);
  checkCard(rows[0]);
  get('next').click();
  checkList(rows,1);
  checkCard(rows[size]);
  get('prev').click();
  checkList(rows);

  // Paginate each grade and subject exactly once. Check every record on screen
  // without performing 9,601 separate searches through the entire catalogue.
  const counts={
    1:{数学:[163,0],英语:[17,0]},2:{数学:[274,0],英语:[65,0]},
    3:{数学:[374,118],英语:[324,22]},4:{数学:[549,205],英语:[411,20]},
    5:{数学:[382,114],英语:[687,28]},6:{数学:[370,0],英语:[744,0]},
    7:{数学:[637,215],英语:[977,47]},8:{数学:[943,392],英语:[1257,77]},
    9:{数学:[618,0],英语:[809,0]}
  };
  const visited=new Set();
  for(let g=1;g<=9;g++){
    input('grade',g);
    for(const subject of ['数学','英语']){
      input('subject',subject);
      const group=rows.filter(r=>r.grade===g&&r.subject===subject);
      assert.deepEqual([group.length,group.filter(r=>r.code).length],counts[g][subject]);
      for(let i=0;i*size<group.length;i++){
        if(i)get('next').click();
        checkList(group,i);
        Array.from(list.children).forEach((button,j)=>{
          const r=group[i*size+j];
          if(j)button.click();
          checkCard(r);
          visited.add(r.key);
        });
      }
    }
  }
  assert.equal(visited.size,9601);
  assert.deepEqual(destinations,new Set(ids));
  get('reset').click();
  for(const code of ['M0001','M1039','N0001','N0010','E0001','E0189']){
    input('search',' '+code.toLowerCase()+' ');
    const found=rows.filter(r=>matches(r,code));
    checkList(found);
    assert(found.some(r=>r.code===code));
    Array.from(list.children).find(b=>b.dataset.key===byCode.get(code).topic).click();
    checkCard(found.find(r=>r.code===code));
  }
  get('reset').click();
  for(const target of targets){
    input('route',target);
    const group=rows.filter(r=>r.route[0].subject===target);
    checkList(group);
    checkCard(group[0]);
  }
  input('search','no-such-item-r743');
  checkList([]);
  assert.match(panel.textContent,/没有匹配/);
  assert.equal(within('a,code').length,0);
  for(const r of [rows.find(prep),rows.find(r=>r.code==='M0076'),rows.find(r=>r.code==='N0010')]){
    get('reset').click();
    const target=r.route[0].subject;
    input('grade',r.grade);input('subject',r.subject);input('route',target);
    for(const q of [r.ids[0],r.route[0].ids[1],r.title]){
      input('search',' '+q.toUpperCase()+' ');
      const found=rows.filter(z=>z.subject===r.subject&&z.grade===r.grade&&
        z.route[0].subject===target&&matches(z,q));
      checkList(found);checkCard(found[0]);
    }
    input('search',r.ids[0]);
    Array.from(list.children).find(b=>b.dataset.key===r.key).click();
    checkCard(r);
  }
  get('reset').click();checkList(rows);checkCard(rows[0]);
  assert.deepEqual(errors,[]);
  w.close();
}


review();
console.log('R743 review UI OK — 9,601 records, all direct, 1,238 groups linked');
