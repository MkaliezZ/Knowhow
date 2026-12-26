'use strict';
// Use Node.js with jsdom on NODE_PATH. Validate the two offline workbooks in the actual release ZIP.
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const {readFileSync} = require('node:fs');
const path = require('node:path');
const {JSDOM} = require('jsdom');

const cwd = path.resolve(__dirname, '../handoff/R732');
const teacher = 'index.html', student = 'student/练习.html';
const parts = readFileSync(path.join(cwd, 'workbook.html.in'), 'utf8').split('<!--data-->');
assert.equal(parts.length, 2);
const [head, tail] = parts;
const files = JSON.parse(execFileSync('python3.13', ['-B', '-c', `
import json, zipfile
with zipfile.ZipFile('Knowhow-R732-handoff.zip') as z:
    media = []
    for name in z.namelist():
        if name.startswith('student/') and name.endswith(('.wav', '.svg')):
            raw = z.read(name)
            if not (raw[:4]==b'RIFF' and raw[8:12]==b'WAVE' if name.endswith('.wav') else b'<svg' in raw):
                raise ValueError(name)
            media.append(name)
    print(json.dumps(dict(html={n:z.read(n).decode() for n in ('index.html','student/练习.html')},
                          media=media), ensure_ascii=False))
`], {cwd, encoding:'utf8', maxBuffer:24*1024*1024}));

function json(name) {
  const html = files.html[name];
  assert(html.startsWith(head) && html.endsWith(tail), name+' does not match workbook.html.in');
  const raw = html.slice(head.length,-tail.length);
  assert(!raw.includes('<'),name+' contains unescaped HTML in data');
  return JSON.parse(raw);
}
const staff=json(teacher), pupil=json(student);
const {rows, questions, solutions}=staff;
const publicFields='id pick alias grade subject title edition volume unit chapter place printed image pdf kind classroom bank'.split(' ');
const modes=['classroom','bank'];
assert.equal(rows.length,196);
assert.equal(rows.filter(r=>r.alias).length,64);
assert.equal(new Set(rows.flatMap(r=>r.bank)).size,368);
assert.equal(new Set(rows.flatMap(r=>r.classroom)).size,392);
assert.equal(new Set(rows.map(r=>r.id)).size,rows.length);
assert.deepEqual(Object.keys(pupil).sort(),['questions','rows']);
assert.deepEqual(pupil.questions,questions);
assert.deepEqual(pupil.rows,rows.map(r=>Object.fromEntries(publicFields.map(k=>[k,r[k]]))));
const used=new Set(), media=new Set();
for (const r of rows) {
  assert.equal(r.id,r.pick);
  assert.match(r.id,/^[ME][1-9]-\d{4,5}$/);
  assert.equal(r.classroom.length,2,r.id);
  assert(r.bank.length && r.place && r.focus,r.id);
  for (const field of ['printed','image','pdf']) assert.match(r[field],/^\d*$/,r.id+' '+field);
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
  function card(r,mode='classroom',sheet=false) {
    assert.deepEqual(errors,[]);
    const root=get('card');
    assert.equal(root.querySelector('.code').textContent,r.id);
    assert.equal(root.querySelector('h2').textContent,r.title);
    assert.equal(root.querySelector('.position').textContent,r.place);
    if(r.alias)assert(root.textContent.includes(r.alias),r.id);
    assert.deepEqual(all('.controls button[aria-pressed]').map(b=>b.id),modes);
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
    if(r.alias && r.original) assert(refs.some(a=>a.getAttribute('href')===r.original));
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
  if(!offline) assert.equal(w.location.hash,'#'+rows[1].id+'/classroom');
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
  for (const [field,label] of [['printed',p=>'第 '+p+' 页'],['image',p=>'图 '+p],['pdf',p=>'PDF '+p]]) {
    const values=[...new Set(rows.map(r=>r[field]).filter(Boolean))];
    assert(values.length);
    for (const value of offline?values:values.slice(0,2)) {
      change('search',label(value));
      count(rows.filter(r=>r[field]===value));
    }
  }
  // Labels copied from the source guide must not be confused with printed or inferred pages.
  const train=rows.find(r=>r.id==='M9-0327'), proposal=rows.find(r=>r.id==='M2-0085');
  assert.equal(train.printed,'');
  assert.equal(proposal.printed,'');
  change('search','M9-0327 第1页');
  count([]);
  change('search','Ｍ１１３６ 图８');
  count([train]);
  change('search','M2-0085 第62页');
  count([]);
  change('search','M2-0085 PDF 第 62 页');
  count([proposal]);
  const ratio=rows.filter(r=>r.id==='M6-0777'||r.id==='M6-0778');
  change('search','Ratio Sharing');
  count(ratio);
  assert.equal(ratio.length,2);
  for (const r of ratio) {
    assert(!r.printed && !r.image && !r.pdf);
    assert.equal(r.token[0],'section');
    assert(r.evidence.some(([purpose,,url])=>purpose==='The 3-Step Method' && url.includes('#content:~:text=')));
    assert(r.evidence.some(([purpose,,url])=>purpose==='Example: The Plaster Mix' && url.includes('#content:~:text=')));
  }
  change('search',ratio[0].bank[0]);
  count(ratio);
  card(ratio[0],'bank');
  change('search','Ratio Sharing 第25页');
  count([]);
  const alias=rows.find(r=>r.alias);
  change('search',alias.alias.toLowerCase());
  count([alias]);
  card(alias);
  jump(alias.alias+'/bank');
  card(alias,'bank');
  for(const bad of ['unknown',g.id+'/supplement',g.id+'/toString',g.id+'/bank/extra']){
    jump(bad);count([]);
  }
  const sound=rows.find(r=>r.bank.some(n=>questions[n].audio));
  assert(sound);
  jump(sound.id+'/bank');
  card(sound,'bank');
  const before=pauses, nAudio=all('.question audio').length;
  get('print').click();
  get('sheet').click();
  card(sound,'bank',true);
  assert.equal(pauses,before+nAudio);
  assert.match(get('card').textContent,/题库练习 · 答题纸/);
  get('classroom').click();
  card(sound,'classroom',true);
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
  const bank=g.bank[0],bankId=solutions[bank].bankId;
  assert(bankId);
  for(const term of [g.classroom[1],bank,bankId]){
    change('search',term);
    const matched=!staffMode && term===bankId?[]:rows.filter(r=>r.bank.includes(term)||r.classroom.includes(term)||
      (staffMode && r.bank.some(n=>solutions[n].bankId===term)));
    count(matched);
    if(matched.length)card(matched[0],term===g.classroom[1]?'classroom':'bank');
  }
  change('search',questions[g.classroom[0]].prompt);
  assert.equal(get('card').querySelector('.code').textContent,g.id);
  if (offline) {
    for(const r of rows) {
      change('search',r.id.toLowerCase());
      count([r]);
      card(r);
      get('bank').click();
      card(r,'bank');
      if(r.alias) {
        change('search',r.alias);
        count([r]);
      }
    }
  }
  assert.deepEqual(errors,[]);
  w.close();
  console.log(base+name+' · '+rows.length+' groups, selectors, URLs, controls and print rules OK');
}
for(const base of ['https://book.invalid/R732/','file:///R732/']){
  exercise(student,base);exercise(teacher,base);
}
