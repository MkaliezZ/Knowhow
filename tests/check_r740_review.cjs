'use strict';
// From the repo root: NODE_PATH="$PWD/target/R727/main/check-ui/node_modules" node tests/check_r740_review.cjs
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const {readFileSync} = require('node:fs');
const path = require('node:path');
const {JSDOM} = require('jsdom');

const cwd = path.resolve('handoff/R740');
const review = 'teacher/全年级复习.html';
const files = JSON.parse(execFileSync('python3.13',['-B','-c',`
import json,zipfile
with zipfile.ZipFile('Knowhow-R740-handoff.zip') as z:
    assert 'teacher/全年级复习题号.csv' in z.namelist()
    files = {name:z.read(name).decode() for name in ('index.html','teacher/全年级复习.html','student/练习.html')}
print(json.dumps(files,ensure_ascii=False))
`],{cwd,encoding:'utf8',maxBuffer:128*1024*1024}));

const html=files[review];
const [head,tail]=readFileSync(path.join(cwd,'review.html.in'),'utf8').split('<!--data-->');
assert(html.startsWith(head) && html.endsWith(tail));
const raw=html.slice(head.length,-tail.length);
assert(!raw.includes('<'));
const {rows}=JSON.parse(raw);
const direct=rows.filter(r=>r.route.length===1), via=rows.filter(r=>r.route.length===2);
const shared=r=>r.route.length===2&&r.same.key===r.route[0].key;
const prep=r=>r.section.startsWith('预备级 ');
const lessons=rows.filter(r=>r.code);
const expected=JSON.parse(readFileSync(path.join(cwd,'topics.json'),'utf8')).map(r=>r.topic.id);
assert.equal(rows.length,9586);
assert.deepEqual([direct.length,via.length],[8051,1535]);
assert.equal(lessons.length,9);
assert.deepEqual(new Set(lessons.map(r=>r.key)),new Set(expected));
assert.equal(new Set(lessons.map(r=>r.code)).size,9);
const checked=new Set();
const root='file:///R740/';
const book=new JSDOM(files['index.html'],{url:root+'index.html',runScripts:'outside-only'});
const student=new JSDOM(files['student/练习.html'],{url:root+'student/练习.html',runScripts:'outside-only'});
const errors=[];
for(const {window:view} of [book,student]){
  view.addEventListener('error',e=>errors.push(e.error));
  view.HTMLMediaElement.prototype.pause=()=>{};
  view.eval(view.document.querySelector('script:not([type])').textContent);
}
const teacher=book.window.document;
assert.equal(teacher.querySelector('header a#allGrades')?.getAttribute('href'),review);
assert.equal(student.window.document.querySelector('#allGrades'),null);
student.window.close();

function checkDestination(row,link,mode){
  const target=mode===0?row:row.route[0];
  assert.equal(link.getAttribute('href'),'../index.html#'+row.code+'/'+mode);
  book.reconfigure({url:link.href});
  book.window.dispatchEvent(new book.window.HashChangeEvent('hashchange'));
  function checkPair(lesson,index){
    assert.deepEqual(errors,[]);
    assert.equal(teacher.querySelector('#card .code').textContent,row.code);
    assert.equal(teacher.querySelector('#card h2').textContent,lesson.title);
    assert.equal(teacher.querySelector('#card [aria-pressed=true]').textContent,
                 ['本课题对','同科复习','跨科复习'][index]);
    const ids=Array.from(teacher.querySelectorAll('#card .question details .meta'),n=>n.textContent.split('　')[0]);
    assert.deepEqual(ids,lesson.ids,row.key);
    if(index)assert.equal(teacher.getElementById('route').textContent,lesson.reason);
  }
  checkPair(target,mode);
  if(mode===0){
    teacher.querySelectorAll('#card [aria-pressed]')[1].click();
    checkPair(row.same,1);
  }
}

// The JSON block is validated above. Insert its exact text without tokenizing
// tens of megabytes as HTML in jsdom.
const dom=new JSDOM(head+tail,{url:root+review,runScripts:'outside-only'});
const w=dom.window, doc=w.document, get=id=>doc.getElementById(id);
const all=selector=>Array.from(doc.querySelectorAll(selector));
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
  const refs=all('#card .source a');
  assert.deepEqual(refs.slice(-2).map(a=>a.getAttribute('href')),[r.source,r.standardUrl]);
  if(r.code){
    assert.equal(r.route.length,1);
    assert.equal(refs.length,4);
    if(!checked.has(r.code)){
      checkDestination(r,refs[0],0);
      checkDestination(r,refs[1],2);
      checked.add(r.code);
    }
  }else assert.equal(refs.length,2);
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
// Walk each filtered list through the final page, including single-page groups.
for(let g=1;g<=9;g++){
  input('grade',g);
  for(const subject of ['数学','英语']){
    input('subject',subject);
    const group=rows.filter(r=>r.grade===g&&r.subject===subject);
    checkList(group);checkCard(group[0]);
    for(let i=1;i*size<group.length;i++){
      get('next').click();
      checkList(group,i);
    }
    all('#list button').at(-1).click();
    checkCard(group.at(-1));
    assert(get('next').disabled);
  }
}
get('reset').click();
input('route',1);checkList(direct);checkCard(direct[0]);
input('route',2);checkList(via);checkCard(via[0]);
for(const r of [via.find(shared),via.find(r=>!shared(r)),...lessons]){
  get('reset').click();
  input('grade',r.grade);input('subject',r.subject);input('route',r.route.length);
  for(const q of [r.ids[0],r.same.ids[0],r.route.at(-1).ids[1]]){
    input('search',' '+q.toUpperCase()+' ');
    const found=rows.filter(z=>z.subject===r.subject&&z.grade===r.grade&&
      z.route.length===r.route.length&&matches(z,q));
    checkList(found);
    const index=found.indexOf(r);
    assert(index>=0);
    for(let i=1;i*size<=index;i++)get('next').click();
    all('#list button').find(b=>b.dataset.key===r.key).click();
    checkCard(r);
  }
}
assert.deepEqual(checked,new Set(lessons.map(r=>r.code)));
input('search','unknown-question-r740');checkList([]);
assert.match(get('card').textContent,/没有匹配/);
assert.equal(all('#card a, #card code').length,0);
get('reset').click();checkList(rows);checkCard(rows[0]);
assert.deepEqual(errors,[]);
w.close();book.window.close();
console.log('R740 teacher review OK — '+rows.length+' records, 18 grade/subject filters, '+
  checked.size+' new groups, 18 workbook links and 9 same-subject pairs');
