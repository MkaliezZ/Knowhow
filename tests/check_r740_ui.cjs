'use strict';
// NODE_PATH="$PWD/target/R727/main/check-ui/node_modules" node tests/check_r740_ui.cjs
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const {readFileSync} = require('node:fs');
const path = require('node:path');
const {JSDOM} = require('jsdom');

const cwd = path.resolve(__dirname,'../handoff/R740');
const teacher = 'index.html', student = 'student/练习.html';
const [head,tail] = readFileSync(path.join(cwd,'workbook.html.in'),'utf8').split('<!--data-->');
const {files,assets} = JSON.parse(execFileSync('python3.13',['-B','-c',`
import json,zipfile
with zipfile.ZipFile('Knowhow-R740-handoff.zip') as z:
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
const publicRows=rows.map(({id,subject,grade,end,edition,volume,printed,chapter,title,pair,links})=>
                          ({id,subject,grade,end,edition,volume,printed,chapter,title,pair,links}));
assert.deepEqual(payload(student),{rows:publicRows,questions});
assert.equal(rows.length,26);
assert.deepEqual(rows.map(r=>r.id),rows.map((_,i)=>'P'+String(i+1).padStart(3,'0')));
const modes=['本课题对','同科复习','跨科复习'];
const totalPairs=rows.length*modes.length;
const subjects=[...new Set(rows.map(r=>r.subject))];
const grades=Array.from({length:12},(_,i)=>i+1).filter(g=>rows.some(r=>r.grade<=g&&g<=r.end));
const used=new Set(),images=new Set(),clips=new Set();

// Check the actual lesson and its two bank IDs against the audited print page.
// One topic can appear on several pages, so the topic ID alone is insufficient.
const records=new Map();
for(const name of ['pages','topics']){
  for(const record of JSON.parse(readFileSync(path.join(cwd,name+'.json'),'utf8'))){
    const topic=record.edition?record:record.topic;
    const edition=record.edition||topic.editions[0];
    const [grade,end]=edition.grade_range||[edition.grade,edition.grade];
    const printed=String(record.printed??record.originals[0].printed);
    const key=edition.diagnostic_questions.join('|');
    assert(!records.has(key),key);
    records.set(key,{topic:record.edition?record.topic:topic.id,subject:topic.subject,title:topic.title,
      grade,end,printed,edition:edition.name,volume:edition.volume,chapter:edition.chapter,
      reference:edition.reference,location:edition.location,section:record.section,outcome:record.outcome,
      source:record.standard});
  }
}
assert.equal(records.size,rows.length);
for(const row of rows){
  for(const key of ['topic','edition','volume','printed','chapter','title','subject','section','outcome',
                    'reference','location','source','evidence','activity']){
    assert(row[key].trim(),row.id+' '+key);
  }
  assert.match(row.reference,/^https:\/\//);
  for(const g of [row.grade,row.end])assert(Number.isInteger(g)&&g>=1&&g<=12,row.id);
  assert(row.grade<=row.end,row.id);
  const key=row.pair.map(id=>solutions[id].bankId).join('|');
  const expected=records.get(key);
  assert(expected,row.id+' '+key);
  records.delete(key);
  for(const [field,value] of Object.entries(expected)){
    const actual=field==='printed'?row.printed.match(/\d+/)?.[0]:row[field];
    assert.equal(actual,value,row.id+' '+field);
  }
  for(const id of row.pair)assert(solutions[id].sections.includes(row.section),row.id+' '+id);
  assert.equal(row.links.length,2);
  assert.equal(row.paths.length,2);
  assert.equal(row.links[0].subject,row.subject);
  assert.notEqual(row.links[1].subject,row.subject);
  for(const [i,item] of [row,...row.links].entries()){
    if(i){
      assert.deepEqual(Object.keys(item).sort(),['grade','pair','subject','title']);
      assert(item.title.trim()&&item.subject.trim());
      assert(Number.isInteger(item.grade)&&item.grade>=1&&item.grade<=row.grade,row.id);
      assert(row.paths[i-1].first.trim()&&row.paths[i-1].key.trim());
    }
    assert.deepEqual(item.pair.map(id=>questions[id].mode),['基础','迁移'],row.id);
    for(const id of item.pair)used.add(id);
  }
}
assert.equal(records.size,0);
assert.deepEqual(used,new Set(Object.keys(questions)));
assert.deepEqual(used,new Set(Object.keys(solutions)));
for(const [id,q] of Object.entries(questions)){
  assert.deepEqual(Object.keys(q).sort(),['audio','caption','figure','mode','options','prompt','type','unit']);
  assert(q.prompt.trim()&&Array.isArray(q.options));
  const s=solutions[id];
  assert(s.bankId&&s.answer&&s.feedback&&Array.isArray(s.sections),id);
  for(const [asset,set] of [[q.figure,images],[q.audio,clips]]){
    if(!asset)continue;
    assert(!/(\.\.|[:\\]|^\/)/.test(asset)&&assets.includes('student/'+asset),asset);
    set.add(asset);
  }
}
assert.match(head,/@media print\s*\{[^{}]*\.controls,details,audio,#route\{display:none!important/);
assert.match(head,/@media print[^@]*\.question\{break-inside:avoid/);
assert.match(head,/@media print[^@]*\.modeLabel\{display:block/);
assert.doesNotMatch(tail,/127\.0\.0\.1|localhost|[?&]pick=/);
const years=r=>(r.grade===r.end?r.grade:r.grade+'–'+r.end)+' 年级';
const folio=r=>/^\d+$/.test(r.printed)?'印刷第'+r.printed+'页':r.printed;
function exercise(file){
  const staff=file===teacher, base='file:///R740/'+file;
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
  assert.equal(get('status'),null);
  assert.doesNotMatch(doc.querySelector('header').textContent,/待核|选题状态|课标对照题/);
  assert(get('intro').textContent.includes(rows.length+' 组'));
  assert.deepEqual(all('#subject option').map(o=>o.value),['',...subjects]);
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
    const review=mode!==0;
    const path=review?row.links[mode-1]:row;
    const pair=path.pair;
    const active=list.querySelector('[aria-current=true]');
    assert.equal(active.dataset.code,row.id);
    for(const value of [row.title,row.volume,folio(row),years(row)])assert(active.textContent.includes(value));
    assert.equal(card.querySelector('.code').textContent,row.id);
    assert.equal(card.querySelector('.folio').textContent,(review?'本课 · ':'')+folio(row));
    assert.deepEqual(all('[aria-pressed]',card).map(b=>b.textContent),modes);
    assert.equal(get('chapter').textContent,row.chapter);
    assert.equal(card.querySelector('h2').textContent,path.title);
    assert.equal(get('edition').textContent,row.edition+' · '+row.volume);
    assert(card.textContent.includes(row.subject+' · 教材 '+years(row)));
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
      assert.doesNotMatch(card.textContent,/查看答案与解析|录音原文|本课出处、课标与关联/);
      return;
    }
    const sources=get('sources');
    openDetails(sources);
    for(const text of [row.topic,row.location,row.section,row.outcome,row.source,row.evidence,row.activity,
                       ...row.paths.flatMap(p=>[p.key,p.first])].filter(Boolean)){
      assert(sources.textContent.includes(text),row.id+' '+text);
    }
    assert.equal(get('route')?.textContent,review?row.paths[mode-1].first:undefined);
    const hrefs=all('a',card).map(a=>a.getAttribute('href'));
    const url=student+'#'+row.id+'/'+mode;
    assert.deepEqual(hrefs,[row.reference,url]);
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
    checkList(rows.filter(r=>r.grade<=grade&&grade<=r.end));
  }
  reset();
  const sample=rows.find(r=>r.grade!==r.end);
  assert(sample);
  input('subject',sample.subject);input('grade',sample.end);
  const matches=rows.filter(r=>r.subject===sample.subject&&r.grade<=sample.end&&r.end>=sample.end);
  checkList(matches);
  for(const term of [sample.edition,sample.volume,sample.title,sample.links[1].title,sample.id,
                     sample.chapter,sample.printed,folio(sample)]){
    input('search','  '+term.toLowerCase()+'  ');
    const results=matches.filter(r=>[r.id,r.subject,r.edition,r.volume,r.title,r.chapter,folio(r),...r.links.map(p=>p.title)]
      .some(value=>value.toLowerCase().includes(term.toLowerCase())));
    checkList(results);
    checkCard(results[0]);
  }
  input('search','no-such-volume-r740');checkList([]);
  for(const m of [0,1,2]){
    const row=rows.at(-1);
    navigate(row.id+'/'+m);
    checkList(rows,Math.floor(rows.indexOf(row)/size));checkCard(row,m);
    for(const id of ['search','subject','grade'])assert.equal(get(id).value,'');
    all('.controls button',card).at(-1).click();
    assert.equal(prints,m+1);
  }
  navigate(rows.at(-1).id+'/3');checkCard(rows.at(-1));
  navigate('unknown/2');checkCard(rows[0]);
  reset();
  let pairsChecked=0;
  for(let i=0;i*size<rows.length;i++){
    if(i)get('next').click();
    checkList(rows,i);
    all('button',list).forEach((button,j)=>{
      const row=rows[i*size+j];
      button.click();checkCard(row);pairsChecked++;
      for(const m of [1,2]){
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
console.log('R740 offline UI OK — '+rows.length+' groups, '+subjects.length+' subjects, '+
            totalPairs+' views per role, '+
            used.size+' questions, '+images.size+' figures, '+clips.size+' audio clips, teacher and student');
