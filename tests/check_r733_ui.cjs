'use strict';
// Use Node.js with jsdom on NODE_PATH. Validate the two offline workbooks in the actual release ZIP.
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const {readFileSync} = require('node:fs');
const path = require('node:path');
const {JSDOM} = require('jsdom');

const full = process.argv[2]==='R734';
assert(!process.argv[2] || full, 'Expected no argument or R734');
const revision=full?'R734':'R733';
const cwd = path.resolve(__dirname, '../handoff/'+revision);
const teacher = 'index.html', student = 'student/练习.html';
const parts = readFileSync(path.join(cwd, 'workbook.html.in'), 'utf8').split('<!--data-->');
assert.equal(parts.length, 2);
const [head, tail] = parts;
const files = JSON.parse(execFileSync('python3.13', ['-B', '-c', `
import json, zipfile
with zipfile.ZipFile('Knowhow-${revision}-handoff.zip') as z:
    media = []
    for name in z.namelist():
        if name.startswith('student/') and name.endswith(('.wav', '.svg')):
            raw = z.read(name)
            if not (raw[:4]==b'RIFF' and raw[8:12]==b'WAVE' if name.endswith('.wav') else b'<svg' in raw):
                raise ValueError(name)
            media.append(name)
    print(json.dumps(dict(html={n:z.read(n).decode() for n in ('index.html','student/练习.html')},
                          media=media), ensure_ascii=False))
`], {cwd, encoding:'utf8', maxBuffer:96*1024*1024}));

function json(name) {
  const html = files.html[name];
  assert(html.startsWith(head) && html.endsWith(tail), name+' does not match workbook.html.in');
  const raw = html.slice(head.length,-tail.length);
  assert(!raw.includes('<'),name+' contains unescaped HTML in data');
  return JSON.parse(raw);
}
const staff=json(teacher), pupil=json(student);
const {rows, questions, solutions}=staff;
const publicFields='id pick alias aliases grade subject title edition volume unit chapter place printed ordinal image pdf kind classroom bank'.split(' ');
const chapterOpeners=new Map([['M8-0230',['123','130']],['M8-0263',['137','144']]]);
const modes=['classroom','bank'];
const earlier=r=>r.subject==='英语'||r.grade===9;
const hasTask=r=>full||earlier(r);
const defaultMode=r=>hasTask(r)?'classroom':'bank';
assert.equal(rows.length,1154);
assert.equal(rows.filter(hasTask).length,full?1154:395);
const aliases=rows.flatMap(r=>r.aliases);
assert.equal(aliases.length,1161);
assert.equal(new Set(aliases).size,1161);
assert.equal(new Set(rows.flatMap(r=>r.classroom)).size,full?2308:790);
assert.equal(rows.filter(r=>r.bank.length>2).length,7);
assert.equal(Math.max(...rows.map(r=>r.bank.length)),49);
assert.equal(new Set(rows.map(r=>r.id)).size,rows.length);
assert.deepEqual(Object.keys(pupil).sort(),['questions','rows']);
assert.deepEqual(pupil.questions,questions);
assert.deepEqual(pupil.rows,rows.map(r=>Object.fromEntries(publicFields.map(k=>[k,r[k]]))));
const used=new Set(), media=new Set();
for (const r of rows) {
  assert.equal(r.id,r.pick);
  assert.match(r.id,/^[ME][1-9]-\d{4,5}$/);
  assert.equal(r.classroom.length,hasTask(r)?2:0,r.id);
  assert(r.bank.length>=2 && r.place && (!hasTask(r)||r.focus),r.id);
  assert.equal(r.alias,r.aliases[0],r.id);
  assert.deepEqual(r.aliases,r.origins.map(s=>s[0]),r.id);
  if(chapterOpeners.has(r.id)){
    const [ordinal,image]=chapterOpeners.get(r.id);
    assert.equal(r.ordinal,ordinal,r.id);
    assert.equal(r.printed,'',r.id);
    assert.equal(r.image,image,r.id);
    assert.equal(r.pdf,'',r.id);
    assert(r.place.includes('页序 '+ordinal) && r.place.includes('无印刷页码') && r.place.includes('图 '+image),r.place);
  }else{
    assert.equal(r.ordinal,'',r.id);
    assert.match(r.printed,/^\d+(?:–\d+)?$/,r.id);
  }
  for(const field of ['image','pdf'])assert.match(r[field],/^(?:\d+(?:–\d+)?)?$/,r.id+' '+field);
  for(const [id,,,url] of r.origins){
    assert.match(id,/^[JMP]\d{4}$/);
    assert.match(url,/^https:\/\//);
  }
  for (const n of [...r.classroom,...r.bank]) {
    assert(questions[n] && solutions[n],n);
    used.add(n);
  }
}
assert.deepEqual(used,new Set(Object.keys(questions)));
assert.deepEqual(used,new Set(Object.keys(solutions)));
for (const [n,q] of Object.entries(questions)) {
  assert.deepEqual(Object.keys(q).sort(),['audio','caption','figure','mode','options','prompt','type','unit'],n);
  for (const file of [q.audio,q.figure]) if (file) {
    assert(!file.startsWith('/') && !file.includes('..') && !file.includes(':'),file);
    media.add('student/'+file);
  }
}
assert.deepEqual(media,new Set(files.media));

function exercise(name,base) {
  const staffMode=name===teacher, offline=base.startsWith('file:');
  const dom=new JSDOM(head+tail,{url:base+name,runScripts:'outside-only'});
  const w=dom.window, doc=w.document, get=id=>doc.getElementById(id);
  const all=sel=>[...doc.querySelectorAll(sel)];
  const errors=[];
  let pauses=0,prints=0;
  w.addEventListener('error',e=>errors.push(e.error));
  w.HTMLMediaElement.prototype.pause=()=>pauses++;
  w.matchMedia=()=>({matches:true});
  w.print=()=>prints++;
  get('data').textContent=files.html[name].slice(head.length,-tail.length);
  w.eval(all('script:not([type])')[0].textContent);
  assert.equal(get('role').textContent.startsWith(staffMode?'教师版':'学生版'),true);
  assert(!get('listening') && !get('supplement'));
  function change(id,value) {
    const field=get(id);
    field.value=value;
    assert.equal(field.value,value);
    field.dispatchEvent(new w.Event(id==='search'?'input':'change'));
  }
  function jump(fragment) {
    dom.reconfigure({url:base+name+'#'+fragment});
    w.dispatchEvent(new w.HashChangeEvent('hashchange'));
  }
  function count(expected) {
    assert.deepEqual(errors,[]);
    assert.equal(get('count').textContent,expected.length+' 组');
    assert.deepEqual(all('#list small').map(s=>s.textContent.split('　')[0]),expected.slice(0,8).map(r=>r.id));
    assert.equal(!!get('no'),!expected.length);
    if (!expected.length) assert(!get('print') && get('prev').disabled && get('next').disabled);
  }
  function card(r,mode=defaultMode(r),sheet=false) {
    assert.deepEqual(errors,[]);
    const root=get('card');
    assert.equal(root.querySelector('.code').textContent,r.id);
    assert.equal(root.querySelector('h2').textContent,r.title);
    assert.equal(root.querySelector('.position').textContent,r.place);
    assert(root.textContent.includes(r.aliases.join('、')),r.id);
    assert.deepEqual(all('.controls button[aria-pressed]').map(b=>b.id),modes.filter(m=>r[m].length));
    assert.deepEqual(all('.controls button[aria-pressed=true]').map(b=>b.id),[mode]);
    assert.equal(get('sheet').checked,sheet);
    const boxes=all('#card .question');
    assert.equal(boxes.length,r[mode].length);
    boxes.forEach((box,i)=>{
      const n=r[mode][i], q=questions[n], s=solutions[n];
      assert.equal(box.querySelector('h3').textContent,[i+1,q.mode,n].join('　'));
      assert.equal(box.querySelectorAll('.line').length,q.type==='短答'?2:1);
      assert.equal(box.querySelector(':scope > p')?.textContent,sheet?undefined:q.prompt);
      assert.deepEqual([...box.querySelectorAll('li')].map(el=>el.textContent),sheet?[]:q.options);
      for (const [tag,file] of [['audio',q.audio],['img',q.figure]]) {
        const node=box.querySelector(tag);
        assert.equal(!!node,!sheet && !!file);
        if (!node) continue;
        assert.equal(decodeURI(node.src),base+'student/'+file);
        if (tag==='img') assert(node.alt);
        else assert(node.controls && node.preload==='none' && node.getAttribute('aria-label').includes(n));
      }
      const answer=box.querySelector('details');
      assert.equal(!!answer,staffMode);
      if(staffMode) {
        assert(!answer.open);
        const vals=[...answer.querySelectorAll('p')].map(el=>el.textContent);
        assert.deepEqual(vals.slice(0,2),[s.answer,s.feedback],n);
        if (s.bankId) assert(answer.textContent.includes(s.bankId));
        if (q.audio) assert(s.transcript && answer.textContent.includes(s.transcript),n);
      }
    });
    if(!staffMode) {
      assert.equal(all('#card details,#card a,#card .note,#card .advice').length,0);
      assert.doesNotMatch(root.textContent,/录音原文|参考答案与解析|观察重点/);
      return;
    }
    const [practice,service]=all('#card .hidePrint a');
    assert.equal(practice.getAttribute('href'),student+'#'+r.id+'/'+mode);
    assert.equal(service.origin,'http://127.0.0.1:8799');
    const query=new URLSearchParams(service.hash.slice(1));
    assert.equal(query.get('topic'),r.topic);
    assert.deepEqual(JSON.parse(query.get('pick')),r.token);
    const refs=all('#card > details a');
    for (const [purpose,label,url] of r.evidence) {
      assert.match(url,/^https:\/\//);
      assert(refs.some(l=>l.textContent===purpose+' · '+label && l.getAttribute('href')===url),r.id+' '+label);
    }
    assert(refs.some(a=>a.getAttribute('href')===r.standardUrl));
    const prior=all('#card .origin');
    assert.equal(prior.length,r.origins.length,r.id);
    for(const [j,[code,chapter,place,url]] of r.origins.entries()){
      const origin=prior[j];
      assert.equal(origin.textContent,'旧入口 '+[code,chapter,place].filter(Boolean).join('　')+'　查旧入口');
      assert.equal(origin.querySelector('a').getAttribute('href'),url);
    }
    if(r.reference) assert(refs.some(a=>a.getAttribute('href')===r.reference));
    for (const p of r.paths) {
      assert(refs.some(a=>a.hash==='#topic='+encodeURIComponent(p.key)),p.key);
      assert(root.textContent.includes(p.first));
    }
    assert(root.textContent.includes(r.school) && root.textContent.includes(r.outcome));
    assert.deepEqual(all('#card .note').map(el=>el.textContent),mode==='classroom'?['观察重点　'+r.focus]:[]);
    assert.deepEqual(all('#card .advice').map(el=>el.textContent),r.advice?['使用建议　'+r.advice]:[]);
  }
  count(rows);
  card(rows[0]);
  assert.equal(get('where').textContent,'1 / '+Math.ceil(rows.length/8));
  get('next').click();
  card(rows[8]);
  get('prev').click();
  card(rows[0]);
  all('#list button')[1].click();
  assert.equal(doc.activeElement,get('card'));
  card(rows[1]);
  if(!offline) assert.equal(w.location.hash,'#'+rows[1].id+'/'+defaultMode(rows[1]));
  const g=rows.find(r=>r.grade===7 && r.subject==='数学');
  change('grade','7');
  count(rows.filter(r=>r.grade===7));
  change('subject','数学');
  const subset=rows.filter(r=>r.grade===7 && r.subject==='数学');
  count(subset);
  assert.deepEqual([...get('unit').options].slice(1).map(o=>o.value),[...new Set(subset.map(r=>r.unit))]);
  change('unit',g.unit);
  count(subset.filter(r=>r.unit===g.unit));
  change('search',g.id.toLowerCase());
  count([g]);
  change('subject','英语');
  count([]);
  assert.equal(get('unit').value,'');
  get('reset').click();
  count(rows);
  const tasks=rows.filter(hasTask);
  if(full){
    change('tasks','new');
    const fresh=rows.filter(r=>!earlier(r));
    assert.equal(fresh.length,759);
    count(fresh);
    change('grade','1');count(fresh.filter(r=>r.grade===1));
    change('grade','');
    change('subject','英语');count([]);
    get('reset').click();
    if(staffMode){
      for(const [mode,filter,total] of [['early',r=>r.grade<r.main,7],['review',r=>r.grade>r.main,59],
                                      ['match',r=>r.grade===r.main,1088]]){
        change('tasks',mode);
        const matching=rows.filter(filter);
        assert.equal(matching.length,total);
        count(matching);card(matching[0]);
      }
      get('reset').click();
    }else assert.deepEqual(all('#tasks option').map(o=>o.value),['','new','prior']);
    for(const id of ['M1-0026','M2-0136','M5-0168','M8-0230']){
      const r=rows.find(x=>x.id===id);
      change('search',r.classroom[1]);count([r]);card(r);
      jump(id+'/bank');card(r,'bank');
      jump(id+'/classroom');card(r,'classroom');
    }
    change('search',g.id+' '+questions[g.bank[0]].prompt);
    count([g]);card(g,'bank');
    get('reset').click();
  }
  change('tasks',full?'prior':'classroom');
  count(rows.filter(earlier));
  change('subject','数学');
  count(rows.filter(r=>r.subject==='数学'&&r.grade===9));
  change('grade','7');
  count([]);
  change('tasks','');
  count(subset);
  card(subset[0]);
  assert.equal(!!get('classroom'),full);
  get('reset').click();
  for (const [field,label] of [['printed',p=>'第 '+p+' 页'],['ordinal',p=>'页序 '+p],['image',p=>'图 '+p],['pdf',p=>'PDF '+p]]) {
    // Exercise each distinct single-page search against the archived fields.
    const hasPage=(r,value)=>r[field].split('–').includes(value);
    const values=[...new Set(rows.flatMap(r=>r[field].split('–')).filter(Boolean))];
    assert(values.length);
    for (const value of offline?values:values.slice(0,2)) {
      change('search',label(value));
      count(rows.filter(r=>hasPage(r,value)));
    }
  }
  for(const [code,[ordinal,image]] of chapterOpeners){
    const r=rows.find(t=>t.id===code);
    assert(r,code);
    for(const term of ['页序'+ordinal,'页序 '+ordinal,code+' 图 '+image,r.alias+' 页序 '+ordinal]){
      change('search',term);
      count([r]);card(r);
    }
    for(const term of ['第'+ordinal+'页','印刷第 '+ordinal+' 页','图'+ordinal,'页序'+image]){
      change('search',code+' '+term);
      count([]);
    }
    change('search','第'+ordinal+'页');
    const printedRows=rows.filter(t=>t.printed.split('–').includes(ordinal));
    assert(!printedRows.includes(r));
    count(printedRows);
  }
  change('search','页序12');
  count([]);
  for (const [code,first] of [['E9-10195',12],['M4-0223',88]]) {
    const r=rows.find(t=>t.id===code);
    assert.equal(r.printed,first+'–'+(first+1));
    for(const p of [first,first+1]){
      change('search',r.id+' 第'+p+'页');
      count([r]);card(r);
    }
    change('search',r.alias+' 第'+(first+2)+'页');
    count([]);
  }
  change('search','Ｍ０３２２ PDF 第９３页');
  count(rows.filter(r=>r.id==='M4-0223'));
  const alias=rows.find(r=>r.aliases.length>1);
  for(const code of alias.aliases) {
    change('search',code.toLowerCase());
    count([alias]);card(alias);
    jump(code+'/bank');
    card(alias,'bank');
  }
  jump(g.id);
  card(g);
  for(const bad of ['unknown',g.id+(full?'/invalid':'/classroom'),g.id+'/supplement',g.id+'/toString',g.id+'/bank/extra']){
    jump(bad);count([]);
  }
  const sound=rows.find(r=>r.bank.some(n=>questions[n].audio))||tasks[0];
  jump(sound.id+'/bank');
  card(sound,'bank');
  const before=pauses, nAudio=all('.question audio').length;
  get('print').click();
  get('sheet').click();
  card(sound,'bank',true);
  assert.equal(pauses,before+nAudio);
  assert.match(get('card').textContent,/题库练习 · 答题纸/);
  if(hasTask(sound)){
    get('classroom').click();
    card(sound,'classroom',true);
  }
  get('print').click();
  assert.equal(prints,2);
  get('reset').click();
  assert(!get('sheet').checked);
  const css=[...doc.styleSheets[0].cssRules].find(s=>s.media?.mediaText==='print');
  const hidden=[...css.cssRules].filter(rule=>rule.style.display==='none' &&
    rule.style.getPropertyPriority('display')==='important').flatMap(rule=>rule.selectorText.split(',').map(s=>s.trim()));
  for (const selector of ['header','aside','.controls','details','.note','.hidePrint','audio']) {
    assert(hidden.includes(selector),'Visible on print: '+selector);
  }
  const sample=tasks.find(r=>r.subject==='数学');
  const bank=sample.bank[0],bankId=solutions[bank].bankId;
  assert(bankId);
  for(const term of [sample.classroom[1],bank,bankId]){
    change('search',term);
    const matched=!staffMode && term===bankId?[]:rows.filter(r=>r.bank.includes(term)||r.classroom.includes(term)||
      (staffMode && r.bank.some(n=>solutions[n].bankId===term)));
    count(matched);
    if(matched.length)card(matched[0],term===sample.classroom[1]?'classroom':'bank');
  }
  change('search',questions[sample.classroom[0]].prompt);
  assert.equal(get('card').querySelector('.code').textContent,sample.id);
  const longest=rows.find(r=>r.bank.length===49);
  change('search',longest.id+' '+longest.bank.at(-1));
  count([longest]);card(longest,'bank');
  if(offline){
    let seen=0;
    for(const r of rows){
      change('search',r.id.toLowerCase());
      count([r]);card(r);
      if(hasTask(r)){
        get('bank').click();
        card(r,'bank');
      }
      for(const code of r.aliases){
        change('search',code);
        count([r]);
        assert.equal(get('card').querySelector('.code').textContent,r.id);
        seen++;
      }
    }
    assert.equal(seen,1161);
  }
  assert.deepEqual(errors,[]);
  w.close();
  console.log(base+name+' · '+rows.length+' groups, selectors, URLs, controls and print rules OK');
}
for(const base of ['https://book.invalid/'+revision+'/','file:///'+revision+'/']){
  exercise(student,base);exercise(teacher,base);
}
