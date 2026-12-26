'use strict';
// node tests/check_r741_volumes.cjs
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const {readFileSync} = require('node:fs');
const path = require('node:path');
const {JSDOM} = require('jsdom');

const cwd=path.resolve(__dirname,'../handoff/R741');
const teacher='teacher/分册选练.html', student='student/分册选练.html';
const read=name=>JSON.parse(readFileSync(path.join(cwd,name+'.json'),'utf8'));
const [head,tail]=readFileSync(path.join(cwd,'volume.html.in'),'utf8').split('<!--data-->');
const {files,assets,previous}=JSON.parse(execFileSync('python3.13',['-B','-c',`
import csv,io,json,zipfile
with zipfile.ZipFile('../R740/Knowhow-R740-handoff.zip') as z:
    with io.TextIOWrapper(z.open('teacher/分册课标选练.csv'),encoding='utf-8-sig',newline='') as f:
        previous={r['组号']:r for r in csv.DictReader(f)}
with zipfile.ZipFile('../R739/Knowhow-R739-handoff.zip') as z:
    raw=z.read('index.html').split(b'<script id="data" type="application/json">')[1].split(b'</script>')[0]
    for row in json.loads(raw)['rows']:
        if row['id'] in previous:
            previous[row['id']]['原登记']=row['reference']
with zipfile.ZipFile('Knowhow-R741-handoff.zip') as z:
    files={f:z.read(f).decode() for f in ('teacher/分册选练.html','student/分册选练.html')}
    assets=[i.filename for i in z.infolist() if i.file_size]
print(json.dumps(dict(files=files,assets=assets,previous=previous),ensure_ascii=False))
`],{cwd,encoding:'utf8',maxBuffer:16*1024*1024}));
function payload(file){
  const html=files[file];
  assert(html.startsWith(head)&&html.endsWith(tail),file);
  const raw=html.slice(head.length,-tail.length);
  assert(!raw.includes('<'),file);
  return JSON.parse(raw);
}
const {rows,questions,solutions}=payload(teacher);
const publicRows=rows.map(({id,subject,title,grade,edition,volume,peerTitle,peerGrade,peerEdition,
                            peerVolume,printed,sameTopic,pair,other,gradeNote})=>
                           ({id,subject,title,grade,edition,volume,peerTitle,peerGrade,peerEdition,
                            peerVolume,printed,sameTopic,pair,other,gradeNote}));
assert.deepEqual(payload(student),{rows:publicRows,questions});
const codes=['V109',...Array.from({length:20},(_,i)=>'V'+(224+i))];
assert.deepEqual(rows.map(r=>r.id),codes);
const records=new Map([read('V109'),...read('english')].map(r=>[r.id,r]));
const sources=read('alternate-sources');
const used=new Set(),images=new Set(),clips=new Set();
for(const row of rows){
  const id=row.id, old=previous[id], rec=records.get(id), book=rec.book||rec.edition;
  assert.deepEqual([row.subject,row.title,row.topic,row.edition,row.volume,row.grade,row.originalReference],
                   [old.学科,old.知识点,old.知识点编号,old.版本,old.册次,6,old.原登记],id);
  assert.deepEqual([row.peer,row.peerTitle,row.peerEdition,row.peerVolume,row.reference,row.location,
                    row.printed,row.section],
                   [rec.peer||rec.topic,rec.peer_title||old.知识点,book.name,book.volume,book.reference,
                    book.location,String(rec.printed),rec.section],id);
  assert.equal(row.sameTopic,id!=='V241');
  assert.equal(row.sameTopic,row.peer===row.topic);
  assert.equal(row.peerGrade,id==='V238'?7:6);
  for(const key of ['reason','outcome','gradeNote'])assert(row[key].trim(),id+' '+key);
  assert.notEqual(row.reference,row.originalReference);
  for(const url of [row.reference,row.originalReference].filter(Boolean))assert.match(url,/^https?:\/\//);
  const source=sources[row.reference];
  assert(source.codes.includes(id));
  assert.equal(source.book,row.peerEdition+' · '+row.peerVolume);
  const pages=row.printed.split('–').map(Number);
  assert.equal(pages[0],source.printed);
  if(pages.length>1){
    const other=Object.values(sources).find(r=>r.codes.includes(id+'b'));
    assert.deepEqual([pages.length,pages[1],source.image+1,source.book],[2,other.printed,other.image,other.book]);
  }
  assert.deepEqual(row.pair.map(q=>solutions[q].bankId),[old.原基础题,old.原迁移题],id);
  assert.deepEqual(row.other.map(q=>solutions[q].bankId),book.diagnostic_questions,id);
  for(const q of row.other)assert(solutions[q].sections.includes(row.section),id+' '+q);
  for(const pair of [row.pair,row.other]){
    assert.deepEqual(pair.map(q=>questions[q].mode),['基础','迁移']);
    for(const q of pair)used.add(q);
  }
}
assert.deepEqual(used,new Set(Array.from({length:84},(_,i)=>'VQ'+String(i+1).padStart(3,'0'))));
assert.equal(new Set(Object.values(solutions).map(s=>s.bankId)).size,84);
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
assert.match(head,/@media print\s*\{[^{}]*\.controls,details,audio\{display:none!important/);
assert.match(head,/@media print[^@]*\.question\{break-inside:avoid/);
assert.match(head,/@media print[^@]*\.modeLabel\{display:block/);
assert.doesNotMatch(tail,/127\.0\.0\.1|localhost|[?&]pick=/);
const modes=['原选题','异版题'];
const folio=r=>'异版印刷第 '+r.printed+' 页';
const relation=r=>r.sameTopic?'同一知识点':'相近能力';
function exercise(file){
  const staff=file===teacher, base='file:///R741/'+file;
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
  assert.match(doc.title,/R741 · 六年级分册选练/);
  assert(get('intro').textContent.includes('21 组'));
  assert(get('intro').textContent.includes('印刷页码仅对应异版教材'));
  assert.equal(get('back').getAttribute('href'),staff?'../index.html':'练习.html');
  assert(assets.includes(staff?'index.html':'student/练习.html'));
  assert.deepEqual(all('#subject option').map(o=>o.value),['','数学','英语']);
  assert.deepEqual(all('#relation option').map(o=>o.value),['','same','skill']);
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
  function checkList(items){
    assert.deepEqual(errors,[]);
    assert.equal(get('count').textContent,items.length+' / 21 组');
    assert.deepEqual(all('button',list).map(b=>b.dataset.code),items.map(r=>r.id));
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
    const pair=mode?row.other:row.pair;
    const active=all('#list [aria-current=true]');
    assert.deepEqual(active.map(b=>b.dataset.code),[row.id]);
    for(const text of [row.title,relation(row),row.peerEdition,row.peerVolume])assert(active[0].textContent.includes(text));
    assert.equal(card.querySelector('.code').textContent,row.id);
    assert.equal(card.querySelector('h2').textContent,mode?row.peerTitle:row.title);
    assert.equal(get('edition').textContent,mode?row.peerEdition+' · '+row.peerVolume:row.edition+' · '+row.volume);
    const badge=card.querySelector('.folio');
    assert.equal(badge.classList.contains('pending'),!mode);
    if(mode)assert.equal(badge.textContent,folio(row));
    else assert.equal(badge.textContent,row.id==='V109'?'网页练习 · 无印刷页码':'项目练习 · 原版页码待核');
    assert(get('origin').textContent.includes(relation(row)));
    assert(get('origin').textContent.includes(mode?row.title:row.peerTitle));
    assert(get('guide').textContent.includes(row.gradeNote));
    assert.equal(get('guide').classList.contains('caution'),['V238','V241'].includes(row.id));
    if(row.id==='V238')assert.match(get('guide').textContent,/主年级为七年级/);
    if(row.id==='V241')assert.match(get('guide').textContent,/不同知识点/);
    assert.deepEqual(all('[aria-pressed]',card).map(b=>b.textContent),modes);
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
        assert.equal(box.querySelector(tag)?.getAttribute('src'),src?(staff?'../student/':'')+src:undefined);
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
      assert.deepEqual(all('a').map(a=>a.getAttribute('href')),['练习.html']);
      assert.equal(doc.querySelector('details,#sources'),null);
      assert.doesNotMatch(card.textContent,/查看答案与解析|录音原文|原登记资料/);
      return;
    }
    const sources=get('sources');
    openDetails(sources);
    for(const text of [row.topic,row.peer,row.location,row.section,row.outcome,row.reason,row.peerEdition,
                       row.peerVolume,row.edition,row.volume])assert(sources.textContent.includes(text),row.id+' '+text);
    assert.equal(sources.textContent.includes('原登记未附网址'),!row.originalReference);
    assert.equal(sources.textContent.includes('异版教材起始页'),row.printed.includes('–'));
    assert.deepEqual(all('a',card).map(a=>a.getAttribute('href')),
                     [row.originalReference,row.reference,'../'+student+'#'+row.id+'/'+mode].filter(Boolean));
    for(const link of all('a',card)){
      assert.equal(link.target,'_blank');
      assert(link.relList.contains('noopener')&&link.relList.contains('noreferrer'));
    }
  }
  checkList(rows);checkCard(rows[0]);
  for(const subject of ['数学','英语','']){
    input('subject',subject);
    for(const rel of ['same','skill','']){
      input('relation',rel);
      const hits=rows.filter(r=>(!subject||subject===r.subject)&&(!rel||r.sameTopic===(rel==='same')));
      checkList(hits);
      if(hits.length)checkCard(hits[0]);
    }
  }
  const sample=rows.find(r=>r.id==='V241');
  for(const term of [sample.id,sample.title,sample.peerTitle,sample.edition,sample.volume,sample.peerEdition,
                     sample.peerVolume,sample.printed,sample.pair[0],sample.other[1]]){
    input('search','  '+term.toLowerCase()+'  ');
    const hits=rows.filter(r=>[r.id,r.title,r.peerTitle,r.edition,r.volume,r.peerEdition,r.peerVolume,folio(r),
      ...r.pair,...r.other].some(x=>x.toLowerCase().includes(term.toLowerCase())));
    checkList(hits);checkCard(hits[0]);
  }
  input('search','no-such-group-r741');checkList([]);
  input('relation','skill');input('subject','数学');
  for(const row of rows){
    for(const m of [0,1]){
      navigate(row.id+'/'+m);
      checkList(rows);checkCard(row,m);
      for(const filter of ['subject','relation','search'])assert.equal(get(filter).value,'');
    }
  }
  navigate('V243/2');checkCard(rows.at(-1));
  navigate('unknown/1');checkCard(rows[0]);
  get('reset').click();checkList(rows);
  all('button',list).forEach((button,i)=>{
    button.click();checkCard(rows[i]);
    all('[aria-pressed]',card)[1].click();checkCard(rows[i],1);
    all('.controls button',card).at(-1).click();
    all('[aria-pressed]',card)[0].click();checkCard(rows[i]);
    all('.controls button',card).at(-1).click();
  });
  assert.equal(prints,42);
  assert.deepEqual(errors,[]);
  w.close();
}
exercise(teacher);
exercise(student);
console.log('R741 volume UI OK — 21 groups, 42 views per role, '+used.size+' questions, '+
            images.size+' figures, '+clips.size+' audio clips, teacher and student');
