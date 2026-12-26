'use strict';
// NODE_PATH="$PWD/target/R727/main/check-ui/node_modules" node tests/check_r739_ui.cjs
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const {readFileSync} = require('node:fs');
const path = require('node:path');
const {JSDOM} = require('jsdom');

const cwd = path.resolve(__dirname,'../handoff/R739');
const teacher = 'index.html', student = 'student/练习.html';
const [head,tail] = readFileSync(path.join(cwd,'workbook.html.in'),'utf8').split('<!--data-->');
const {files,assets} = JSON.parse(execFileSync('python3.13',['-B','-c',`
import json,zipfile
with zipfile.ZipFile('Knowhow-R739-handoff.zip') as z:
    files={k:z.read(k).decode() for k in ('index.html','student/练习.html')}
    assets=[item.filename for item in z.infolist() if item.file_size]
print(json.dumps(dict(files=files,assets=assets),ensure_ascii=False))
`],{cwd,encoding:'utf8',maxBuffer:48*1024*1024}));

function payload(file){
  const html=files[file];
  assert(html.startsWith(head)&&html.endsWith(tail),file);
  const raw=html.slice(head.length,-tail.length);
  assert(!raw.includes('<'),file);
  return JSON.parse(raw);
}
const {rows,questions,solutions}=payload(teacher);
const publicRows=rows.map(({id,subject,grade,year,end,edition,volume,title,note,caution,pair,links,aligned})=>
                          ({id,subject,grade,year,end,edition,volume,title,note,caution,pair,links,aligned}));
assert.deepEqual(payload(student),{rows:publicRows,questions});
assert.equal(rows.length,243);
assert.deepEqual(rows.map(r=>r.id),rows.map((_,i)=>'V'+String(i+1).padStart(3,'0')));
const modes=['本课题对','同科复习','跨科复习','课标对照题'];
const alternatives=rows.filter(r=>r.aligned.length);
const totalPairs=rows.length*3+alternatives.length;
const clause=row=>row.section.replace(/^同知识点对照，所选两题未共同登记 · /,'');
assert(alternatives.length>0&&alternatives.length<rows.length);
const subjects=[...new Set(rows.map(r=>r.subject))];
const statuses=[...new Set(rows.map(r=>r.note))];
const grades=Array.from({length:12},(_,i)=>i+1).filter(g=>rows.some(r=>r.year<=g&&g<=r.end));
const used=new Set(),images=new Set(),clips=new Set();
assert.equal(statuses.length,2);
for(const row of rows){
  for(const key of ['topic','edition','volume','title','subject','note','section','evidence']){
    assert(row[key].trim(),row.id+' '+key);
  }
  for(const g of [row.grade,row.year,row.end]){
    assert(Number.isInteger(g)&&g>=1&&g<=12,row.id);
  }
  assert(row.year<=row.end,row.id);
  assert.equal(typeof row.caution,'string');
  if(row.grade!==row.year)assert(row.caution.trim(),row.id);
  assert(Array.isArray(row.aligned));
  assert.equal(row.aligned.length,row.section.startsWith('同知识点对照')?2:0,row.id);
  if(row.aligned.length){
    assert.notDeepEqual(row.aligned,row.pair,row.id);
    assert.deepEqual(row.aligned.map(id=>questions[id].mode),['基础','迁移'],row.id);
    assert(!row.pair.every(id=>solutions[id].sections.includes(clause(row))),row.id);
    for(const id of row.aligned)used.add(id);
  }
  for(const id of row.aligned.length?row.aligned:row.pair){
    assert(solutions[id].sections.includes(clause(row)),row.id+' '+id);
  }
  assert.equal(row.links.length,2);
  assert.equal(row.paths.length,2);
  assert.equal(row.links[0].subject,row.subject);
  assert.notEqual(row.links[1].subject,row.subject);
  for(const [i,item] of [row,...row.links].entries()){
    if(i){
      assert.deepEqual(Object.keys(item).sort(),['grade','pair','subject','title']);
      assert(item.title.trim()&&item.subject.trim());
      assert(item.grade>=1&&item.grade<=Math.min(row.year,row.grade),row.id);
      assert(row.paths[i-1].first.trim()&&row.paths[i-1].key.trim());
    }
    assert.deepEqual(item.pair.map(id=>questions[id].mode),['基础','迁移'],row.id);
    for(const id of item.pair)used.add(id);
  }
}
assert.deepEqual(used,new Set(Object.keys(questions)));
assert.deepEqual(used,new Set(Object.keys(solutions)));
for(const [id,q] of Object.entries(questions)){
  assert.deepEqual(Object.keys(q).sort(),['audio','caption','figure','mode','options','prompt','type','unit']);
  assert(q.prompt.trim()&&Array.isArray(q.options));
  const s=solutions[id];
  assert(s.bankId&&s.answer&&s.feedback&&Array.isArray(s.sections),id);
  for(const [asset,set] of [[q.figure,images],[q.audio,clips]]){
    if(!asset)continue;
    assert(!asset.includes('..')&&assets.includes('student/'+asset),asset);
    set.add(asset);
  }
}
assert.match(head,/@media print\s*\{[^{}]*\.controls,details,audio,#route\{display:none!important/);
assert.match(head,/@media print[^@]*\.question\{break-inside:avoid/);
assert.match(head,/@media print[^@]*\.modeLabel\{display:block/);
assert.doesNotMatch(tail,/127\.0\.0\.1|localhost|[?&]pick=/);
const years=r=>(r.year===r.end?r.year:r.year+'–'+r.end)+' 年级';
function exercise(file){
  const staff=file===teacher, base='file:///R739/'+file;
  // The JSON block was checked above. Keep large embedded payloads out of
  // jsdom's HTML tokenizer, then run the script against their exact contents.
  const dom=new JSDOM(head+tail,{url:base,runScripts:'outside-only'});
  const w=dom.window, doc=w.document, get=id=>doc.getElementById(id);
  const all=(selector,root=doc)=>Array.from(root.querySelectorAll(selector));
  const card=get('card'), list=get('list'), errors=[];
  let prints=0;
  w.print=()=>prints++;
  w.HTMLMediaElement.prototype.pause=()=>{};
  w.addEventListener('error',e=>errors.push(e.error));
  get('data').textContent=files[file].slice(head.length,-tail.length);
  w.eval(doc.querySelector('script:not([type])').textContent);
  assert.equal(get('role').textContent,staff?'教师用书':'学生练习');
  assert.match(doc.querySelector('.notice').textContent,/243 处同版同页配题待核/);
  assert(get('intro').textContent.includes('另有 '+alternatives.length+' 组'));
  assert.match(get('intro').textContent,/可能没有页码/);
  for(const status of statuses)assert(get('intro').textContent.includes(status),status);
  assert.deepEqual(all('#subject option').map(o=>o.value),['',...subjects]);
  assert.deepEqual(all('#status option').map(o=>o.value),['',...statuses]);
  assert.deepEqual(all('#grade option').map(o=>o.value),['',...grades.map(String)]);
  function input(id,v){
    const field=get(id);
    field.value=String(v);
    assert.equal(field.value,String(v));
    field.dispatchEvent(new w.Event(id==='search'?'input':'change'));
  }
  function navigate(hash){
    dom.reconfigure({url:base+'#'+hash});
    w.dispatchEvent(new w.HashChangeEvent('hashchange'));
  }
  const size=20;
  function checkList(items,start=0){
    assert.deepEqual(errors,[]);
    assert.equal(get('count').textContent,items.length+' / '+rows.length+' 组');
    const pages=Math.ceil(items.length/size);
    assert.equal(get('page').textContent,(pages?start+1:0)+' / '+pages+' 页');
    assert.equal(get('prev').disabled,start===0);
    assert.equal(get('next').disabled,start+1>=pages);
    const visible=items.slice(start*size,start*size+size);
    assert.deepEqual(all('button',list).map(b=>b.dataset.code),visible.map(r=>r.id));
    if(!items.length){
      assert.match(card.textContent,/没有匹配/);
      assert.equal(card.querySelector('a,button,details,.question'),null);
    }
  }
  function openDetails(d){
    assert(!d.open);
    d.querySelector('summary').click();
    assert(d.open);
  }
  function checkCard(row,mode=0){
    assert.deepEqual(errors,[]);
    const review=mode===1||mode===2;
    const path=review?row.links[mode-1]:row;
    const pair=mode===3?row.aligned:path.pair;
    const active=list.querySelector('[aria-current=true]');
    assert.equal(active.dataset.code,row.id);
    assert(active.textContent.includes(row.note)&&active.textContent.includes(years(row)));
    assert.equal(card.querySelector('.code').textContent,row.id);
    assert.equal(card.querySelector('.marker').textContent,'同版同页配题待核');
    assert.equal(card.querySelector('.status').textContent,(mode===3?'本课选题 · ':'')+row.note);
    assert.equal(active.textContent.includes('有课标对照题'),!!row.aligned.length);
    assert.equal(get('caution')?.textContent,!review&&row.caution?row.caution:undefined);
    assert.deepEqual(all('[aria-pressed]',card).map(b=>b.textContent),
                     modes.slice(0,row.aligned.length?4:3));
    const note=card.querySelector('.pairNote');
    if(!review&&row.aligned.length){
      assert.match(note.textContent,mode===3?/同一知识点，共同登记/:/本课两题未共同登记/);
    }else assert.equal(note,null);
    assert.equal(card.querySelector('h2').textContent,path.title);
    assert.equal(get('edition').textContent,row.edition+' · '+row.volume);
    assert(card.textContent.includes('教材 '+years(row)+' · 知识点主年级 '+row.grade+' 年级'));
    if(review){
      assert(card.textContent.includes('本课　'+row.title));
      assert(card.textContent.includes(path.subject+' · 复习点 '+path.grade+' 年级'));
    }
    assert.equal(card.querySelector('.modeLabel').textContent,modes[mode]);
    assert.deepEqual(all('[aria-pressed=true]',card).map(b=>b.textContent),[modes[mode]]);
    const boxes=all('.question',card);
    assert.equal(boxes.length,2);
    boxes.forEach((box,i)=>{
      const id=pair[i],q=questions[id],s=solutions[id];
      assert.equal(box.querySelector('h3').textContent,q.mode+'　'+id);
      assert.equal(box.querySelector('p').textContent,q.prompt);
      assert.deepEqual(all('li',box).map(n=>n.textContent),q.options);
      for(const [tag,src] of [['img',q.figure],['audio',q.audio]]){
        assert.equal(box.querySelector(tag)?.getAttribute('src'),src?(staff?'student/':'')+src:undefined);
      }
      if(q.figure)assert.equal(box.querySelector('img').alt,q.caption||'配图 '+id);
      if(q.caption)assert(box.textContent.includes(q.caption));
      if(q.unit)assert(box.textContent.includes('单位　'+q.unit));
      assert(box.querySelector('.line'));
      if(staff){
        const d=box.querySelector('details');
        openDetails(d);
        assert.deepEqual(all('p',d).slice(0,2).map(p=>p.textContent),[s.answer,s.feedback]);
        if(s.transcript)assert(d.textContent.includes(s.transcript));
        assert.equal(d.querySelector('.meta').textContent,[s.bankId,...s.sections].join('　'));
      }
    });
    if(!staff){
      assert.equal(doc.querySelector('a,details,#sources,#route'),null);
      assert.doesNotMatch(card.textContent,/查看答案与解析|录音原文|选题出处、待核册次与课标/);
      return;
    }
    const sources=get('sources');
    openDetails(sources);
    for(const text of [row.topic,row.location,clause(row),row.outcome,row.source,row.evidence,...row.aligned,
                       ...row.paths.flatMap(p=>[p.key,p.first])].filter(Boolean)){
      assert(sources.textContent.includes(text),row.id+' '+text);
    }
    assert.equal(get('route')?.textContent,review?row.paths[mode-1].first:undefined);
    const hrefs=all('a',card).map(a=>a.getAttribute('href'));
    const url=student+'#'+row.id+'/'+mode;
    assert.deepEqual(hrefs,row.reference?[row.reference,url]:[url]);
  }
  const reset=()=>get('reset').click();
  checkList(rows);checkCard(rows[0]);
  get('next').click();checkList(rows,1);checkCard(rows[size]);
  get('prev').click();checkList(rows);
  for(const subject of subjects){
    input('subject',subject);
    checkList(rows.filter(r=>r.subject===subject));
  }
  reset();
  for(const grade of grades){
    input('grade',grade);
    checkList(rows.filter(r=>r.year<=grade&&grade<=r.end));
  }
  reset();
  for(const status of statuses){
    input('status',status);
    checkList(rows.filter(r=>r.note===status));
  }
  reset();
  const sample=rows.find(r=>r.year!==r.end)||rows.at(-1);
  input('subject',sample.subject);input('grade',sample.end);input('status',sample.note);
  const matches=rows.filter(r=>r.subject===sample.subject&&r.year<=sample.end&&r.end>=sample.end&&r.note===sample.note);
  checkList(matches);
  for(const term of [sample.edition,sample.volume,sample.title,sample.links[1].title,sample.id]){
    input('search','  '+term.toLowerCase()+'  ');
    const results=matches.filter(r=>[r.id,r.subject,r.edition,r.volume,r.title,...r.links.map(p=>p.title)]
      .some(value=>value.toLowerCase().includes(term.toLowerCase())));
    checkList(results);
    checkCard(results[0]);
  }
  input('search','no-such-volume-r739');checkList([]);
  for(const m of [0,1,2,3]){
    const row=m===3?alternatives.at(-1):rows.at(-1);
    navigate(row.id+'/'+m);
    checkList(rows,Math.floor(rows.indexOf(row)/size));checkCard(row,m);
    for(const id of ['search','subject','grade','status'])assert.equal(get(id).value,'');
    all('.controls button',card).at(-1).click();
    assert.equal(prints,m+1);
  }
  const regular=rows.find(r=>!r.aligned.length);
  navigate(regular.id+'/3');checkCard(regular);
  navigate(alternatives[0].id+'/4');checkCard(alternatives[0]);
  navigate('unknown/2');checkCard(rows[0]);
  reset();
  let pairsChecked=0;
  for(let i=0;i*size<rows.length;i++){
    if(i)get('next').click();
    checkList(rows,i);
    all('button',list).forEach((button,j)=>{
      const row=rows[i*size+j];
      button.click();checkCard(row);pairsChecked++;
      for(const m of (row.aligned.length?[1,2,3]:[1,2])){
        all('[aria-pressed]',card)[m].click();
        checkCard(row,m);pairsChecked++;
      }
    });
  }
  assert.equal(pairsChecked,totalPairs);
  reset();checkList(rows);checkCard(rows[0]);
  assert.deepEqual(errors,[]);
  w.close();
}
exercise(teacher);
exercise(student);
console.log('R739 offline UI OK — '+rows.length+' groups, '+subjects.length+' subjects, '+
            alternatives.length+' alternate pairs, '+totalPairs+' views per role, '+
            used.size+' questions, '+images.size+' figures, '+clips.size+' audio clips, teacher and student');
