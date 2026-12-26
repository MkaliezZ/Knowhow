'use strict';
// NODE_PATH="$PWD/target/R727/main/check-ui/node_modules" node tests/check_r737_review.cjs
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const {readFileSync} = require('node:fs');
const path = require('node:path');
const {JSDOM} = require('jsdom');

const cwd = path.resolve(__dirname,'../handoff/R737');
const html = execFileSync('python3.13',['-B','-c',`
import csv,io,json,sys,zipfile
with zipfile.ZipFile('Knowhow-R737-handoff.zip') as z:
    assert 'index.html' in z.namelist()
    html = z.read('teacher/全年级复习.html')
    raw = html.split(b'<script id="data" type="application/json">')[1].split(b'</script>')[0]
    records = json.loads(raw)['rows']
    with io.TextIOWrapper(z.open('teacher/全年级复习题号.csv'),encoding='utf-8-sig',newline='') as f:
        table = csv.DictReader(f)
        for row,entry in zip(records,table,strict=True):
            for k,col in [('key','知识点编号'),('title','知识点'),('grade','年级'),('subject','学科'),
                          ('source','教材原页'),('location','教材位置'),('book','版本与册次'),
                          ('section','对应条目'),('standardUrl','课标原文')]:
                assert str(row[k]) == entry[col], (row['key'],col)
            assert row['ids']==[entry['同页基础题'],entry['同页迁移题']]
            route = row['route']
            assert entry['跨科路径']==('直接' if len(route)==1 else '先复习同科')
            for label,step in [('同科',row['same']),('中间',route[0] if len(route)==2 else None),('跨科',route[-1])]:
                values = [entry[label+s] for s in ('学科','年级','编号','知识点','关联理由','基础题','迁移题')]
                if step is None:
                    assert not any(values), row['key']
                else:
                    assert values==[step['subject'],str(step['grade']),step['key'],step['title'],step['reason'],*step['ids']],row['key']
    sys.stdout.buffer.write(html)
`],{cwd,encoding:'utf8',maxBuffer:128*1024*1024});

const [head,tail]=readFileSync(path.join(cwd,'review.html.in'),'utf8').split('<!--data-->');
assert(html.startsWith(head) && html.endsWith(tail));
const raw=html.slice(head.length,-tail.length);
assert(!raw.includes('<'));
const {rows}=JSON.parse(raw);
const direct=rows.filter(r=>r.route.length===1), via=rows.filter(r=>r.route.length===2);
const shared=r=>r.route.length===2&&r.same.key===r.route[0].key;
const prep=r=>r.section.startsWith('预备级 ');
assert.equal(rows.length,9577);
assert.equal(new Set(rows.map(r=>r.key)).size,rows.length);
assert.deepEqual([direct.length,via.length,via.filter(shared).length,rows.filter(prep).length],[7809,1768,1331,82]);
for(const r of rows){
  assert.match(r.source,/^https?:\/\//);
  assert.match(r.standardUrl,/^https?:\/\//);
  assert(r.section && r.book && r.location);
  assert.equal(r.same.subject,r.subject);
  assert.notEqual(r.route.at(-1).subject,r.subject);
  if(r.route.length===2)assert.equal(r.route[0].subject,r.subject);
  assert.equal(new Set([r.key,...r.route.map(p=>p.key)]).size,1+r.route.length);
  if(shared(r))assert.deepEqual(r.same,r.route[0]);
  for(const p of [r,r.same,...r.route]){
    assert(p.title && p.key && p.grade>=1 && p.grade<=r.grade);
    assert(p===r || p.reason.trim());
    assert(p.ids.every(Boolean) && p.ids.length===2 && p.ids[0]!==p.ids[1]);
  }
}

// The JSON block is validated above. Insert its exact text without tokenizing
// tens of megabytes as HTML in jsdom.
const dom=new JSDOM(head+tail,{url:'file:///R737/teacher/全年级复习.html',runScripts:'outside-only'});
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
const size=30;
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
  const values=[r.key,r.title,r.book,r.location,r.section,...r.ids,
    ...[r.same,...r.route].flatMap(p=>[p.key,p.title,...p.ids])];
  return values.some(value=>value.toLowerCase().includes(query.toLowerCase()));
}
function checkCard(r){
  assert.deepEqual(errors,[]);
  assert.deepEqual(all('#list button[aria-current=true]').map(b=>b.dataset.key),[r.key]);
  assert.equal(get('heading').textContent,r.title);
  assert.equal(doc.querySelector('#card .book').textContent,r.book);
  assert(get('card').textContent.includes(r.location));
  assert(get('card').textContent.includes(r.section));
  assert.equal(doc.querySelector('#card > h3').textContent.includes('课堂观察'),prep(r));
  assert.match(get('card').textContent,/启动 Knowhow 服务/);
  assert.deepEqual(all('#card .source a').map(a=>a.getAttribute('href')),[r.source,r.standardUrl]);
  const peers=[r.same,...r.route.slice(shared(r)?1:0)];
  assert.deepEqual(all('#card section h3').map(n=>n.textContent),peers.map(p=>p.title));
  assert.deepEqual(all('#card .reason').map(n=>n.textContent),peers.map(p=>p.reason));
  const targets=[r,...peers];
  assert.deepEqual(all('#card code').map(n=>n.textContent),targets.flatMap(p=>p.ids));
  assert.deepEqual(all('#card .local').map(a=>{
    assert.equal(a.origin,'http://127.0.0.1:8799');
    return new URLSearchParams(a.hash.slice(1)).get('topic');
  }),targets.map(p=>p.key));
  assert.equal(get('card').textContent.includes('跨科第 1 步'),r.route.length===2);
  assert.equal(get('card').textContent.includes('跨科第 2 步'),r.route.length===2);
}

checkList(rows);
checkCard(rows[0]);
get('next').click();
checkList(rows,1);
checkCard(rows[size]);
get('prev').click();
checkList(rows);
for(const g of [1,2,3,4,5,6,7,8,9]){
  input('grade',g);
  for(const subject of ['数学','英语']){
    input('subject',subject);
    const group=rows.filter(r=>r.grade===g&&r.subject===subject);
    checkList(group);checkCard(group[0]);
    all('#list button').at(-1).click();
    checkCard(group[Math.min(size,group.length)-1]);
    if(g===5&&subject==='英语'){
      for(let i=1;i*size<group.length;i++){get('next').click();checkList(group,i)}
      checkCard(group[Math.floor((group.length-1)/size)*size]);
    }
  }
}
get('reset').click();
input('route',1);checkList(direct);checkCard(direct[0]);
input('route',2);checkList(via);checkCard(via[0]);
for(const r of [via.find(shared),via.find(r=>!shared(r))]){
  input('grade',r.grade);input('subject',r.subject);input('search',' '+r.ids[0].toUpperCase()+' ');
  const found=via.filter(z=>z.subject===r.subject&&z.grade===r.grade&&matches(z,r.ids[0]));
  checkList(found);
  all('#list button').find(b=>b.dataset.key===r.key).click();
  checkCard(r);
  input('route',1);checkList(direct.filter(z=>z.subject===r.subject&&z.grade===r.grade&&matches(z,r.ids[0])));
  input('search','not-a-real-question-id-r737');checkList([]);
  assert.match(get('card').textContent,/没有匹配/);
  assert.equal(all('#card a, #card code').length,0);
  get('reset').click();input('route',2);
}
get('reset').click();
const query='正比例';
input('search',query);
const expected=rows.filter(r=>matches(r,query));
assert(expected.length>0);checkList(expected);checkCard(expected[0]);
get('reset').click();checkList(rows);checkCard(rows[0]);
assert.deepEqual(errors,[]);
w.close();
console.log('R737 teacher review OK — 9577 records, 7809 direct, 1768 via math or English, all 18 grade folders and CSV');
