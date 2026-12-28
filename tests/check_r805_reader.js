// Replay either the final R805 archive or a local preview selected with R805_PACK.
'use strict';
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const {runInContext} = require('node:vm');
const {JSDOM, VirtualConsole} = require('jsdom');

const root = join(__dirname,'..');
const here = join(root,'handoff','R805');
const pack = process.env.R805_PACK || join(here,'Knowhow-R805-handoff.zip');
const files = JSON.parse(execFileSync(process.env.PYTHON || 'python3', ['-B','-X','utf8','-c',`
import json,sys,zipfile
with zipfile.ZipFile(sys.argv[1]) as z:
    print(json.dumps({k:z.read(k).decode() for k in
        ('index.html','teacher.html','reader.css','reader.js','data.js','keys.js')},ensure_ascii=False))
`,pack], {encoding:'utf8',maxBuffer:16*1024*1024}));
const read = file => JSON.parse(readFileSync(file,'utf8'));
const {items, tasks, comparisons} = JSON.parse(files['data.js'].replace(/^const catalog=/,'').replace(/;\s*$/,''));
const keys = JSON.parse(files['keys.js'].replace(/^const answers=/,'').replace(/;\s*$/,''));
const subjects = ['物理','地理','生物','化学','信息科技'];
const grade = n => n<10 ? n+' 年级' : ['高一','高二','高三'][n-10];
const book = r => [r.name,r.volume].filter(Boolean).join(' · ');
const uniq = a => [...new Set(a)];
const ids = rows => rows.map(r=>r.id);
const entry = 'geography.xiang8-upper-national-terrain-colours.r393-ge7-p30-basic';
const initial = items.find(r=>r.questions.includes(entry));
const full = !process.env.R805_PACK || items.length === 1146;
const figures = Object.values(tasks).filter(q=>q.figure);
const numbers = Object.keys(tasks).filter(k=>tasks[k].type === 'number');
assert.deepEqual(Object.keys(tasks).sort(),Object.keys(keys).sort());
assert.deepEqual(uniq(items.flatMap(r=>r.questions)).sort(),Object.keys(keys).sort());
assert.equal(uniq(ids(items.concat(comparisons))).length,items.length+comparisons.length);
assert.deepEqual(uniq(items.map(r=>r.subject)),subjects);
assert.deepEqual([comparisons.length,uniq(comparisons.map(r=>r.url)).length],[390,368]);
assert.ok(initial && numbers.length && figures.length && items.some(r=>r.other));
assert.ok(items.some(r=>!r.questions.length) && items.some(r=>r.questions.length===4));
if (full) {
  assert.deepEqual([items.length,Object.keys(keys).length,figures.length,numbers.length],[1146,2204,23,7]);
  assert.deepEqual(subjects.map(s=>items.filter(r=>r.subject===s).length),[425,305,341,18,57]);
  assert.deepEqual([0,2,4].map(n=>items.filter(r=>r.questions.length===n).length),[24,1118,4]);
  assert.equal(items.filter(r=>r.grade!==r.topic_grade).length,269);
}
assert.match(files['reader.css'],/@media print\s*\{[^}]*#filters[^}]*#controls[^}]*display:\s*none/);

// Read the independently published page maps, including different-edition IT addresses.
function addressMap(path) {
  const out = new Map();
  for (const [base,rows] of Object.entries(read(path))) for (const [scan,p,n] of rows) {
    assert.ok(!out.has(scan),scan);
    out.set(scan,[p,n,base+'#page='+n]);
  }
  return out;
}
const direct = addressMap(join(root,'content/textbooks/volume-links.json'));
const parallel = addressMap(join(here,'parallel-guides.json'));
for (const r of items.concat(comparisons)) {
  const isOther = !r.subject;
  assert.ok(!(isOther ? direct : parallel).has(r.scan),r.id);
  assert.deepEqual((isOther ? parallel : direct).get(r.scan),[r.printed,r.pdf,r.url],r.id);
  if (isOther) assert.ok(!('questions' in r));
}
if (full) assert.equal(uniq(items.map(r=>r.scan)).length,direct.size);
const standards = read(join(root,'content/textbooks/standard-pages.json'));
const links = new Map(Object.keys(tasks).map(id=>[id,[]]));
for (const stem of ['physics','chemistry','geography','biology','information-technology']) {
  const source = read(join(root,'content/standards',stem+'.json'));
  for (const [code,rows] of Object.entries(source)) for (const row of rows) {
    for (const id of row.questions || []) if (links.has(id)) {
      const indexed = standards[code];
      const pages = indexed ? indexed.sections[row.section] : row.printed_pages;
      const base = indexed ? indexed.url : row.reference.split('#')[0];
      const refs = pages.map(p=>[p,p+3,base+'#page='+(p+3)]);
      links.get(id).push([code,row.section,refs]);
    }
  }
}
for (const [id,q] of Object.entries(tasks)) {
  assert.ok(Object.keys(q).every(k=>['prompt','options','unit','figure','type','hint','transfer','rules'].includes(k)),id);
  assert.ok(keys[id].feedback && !q.prompt.includes(keys[id].feedback),id);
  assert.deepEqual(q.rules,links.get(id),id);
}
assert.ok([...links.values()].some(a=>a.length>1) && [...links.values()].some(a=>!a.length));
assert.ok([...links.values()].some(a=>a.some(t=>t[2].length>1)));

function diagram(box, figure) {
  const svg = box.querySelector('svg');
  assert.equal(!!svg,!!figure);
  if (!svg) return;
  assert.equal(box.querySelector('figcaption').textContent,figure.caption);
  assert.ok(!/undefined|NaN/.test(svg.outerHTML));
  const [x,y,w,h] = svg.getAttribute('viewBox').split(' ').map(Number);
  assert.ok(x<=0 && y<=0 && x+w>=figure.width && y+h>=figure.height);
  assert.equal(svg.children.length,figure.marks.length);
  figure.marks.forEach((mark,i)=>{
    const el = svg.children[i];
    const [x,y] = mark.from || mark.at;
    const [u,v] = mark.to || [];
    const spec = {
      line:['line',{x1:x,y1:y,x2:u,y2:v}], rectangle:['rect',{x,y,width:u-x,height:v-y}],
      dot:['circle',{cx:x,cy:y}],label:['text',{x,y}]
    }[mark.type];
    assert.equal(el.localName,spec[0]);
    for (const [k,value] of Object.entries(spec[1])) assert.equal(el.getAttribute(k),String(value));
    if (mark.type==='label') assert.equal(el.textContent,mark.text);
  });
}
function check(teacher) {
  const name = teacher?'teacher.html':'index.html';
  const console = new VirtualConsole();
  const errors = [];
  console.on('jsdomError',e=>errors.push(e.message));
  const dom = new JSDOM(files[name],{url:'file:///R805/'+name,runScripts:'outside-only',virtualConsole:console});
  const win = dom.window, doc = win.document, context = dom.getInternalVMContext();
  const $ = id => doc.getElementById(id);
  const all = (css,parent=doc)=>[...parent.querySelectorAll(css)];
  const article = doc.querySelector('article');
  const values = id => Array.from($(id).options,o=>o.value);
  assert.ok(doc.title.includes(teacher?'教师版':'学生版'));
  assert.equal(doc.querySelector('link[rel=stylesheet]').getAttribute('href'),'reader.css');
  const scripts = [...doc.scripts].map(s=>s.getAttribute('src'));
  assert.deepEqual(scripts,teacher?['data.js','keys.js','reader.js']:['data.js','reader.js']);
  for (const src of scripts) runInContext(files[src],context,{filename:src});
  assert.equal(runInContext('typeof answers',context),teacher?'object':'undefined');
  assert.equal($('pick').value,initial.id);
  const digits = new Set(), pictures = new Set(), seen = new Set();
  let prints = 0;
  win.print = ()=>{ prints++; };
  function set(id,value) {
    const node = $(id);
    node.value = String(value);
    assert.equal(node.value,String(value),id);
    node.dispatchEvent(new win.Event(node.tagName==='SELECT'?'change':'input',{bubbles:true}));
    assert.deepEqual(errors,[]);
  }
  function expect(rows) {
    assert.deepEqual(values('pick'),ids(rows));
    assert.equal($('layout').hidden,!rows.length);
    if (!rows.length) {
      assert.match($('status').textContent,/没有匹配项/);
      assert.ok($('controls').hidden && !$('reference').children.length && !$('quiz').children.length);
      return;
    }
    const other = $('mode').value==='other';
    const suffix = other ? '仅供对读' : uniq(rows.flatMap(r=>r.questions)).length+' 道不同题目';
    assert.equal($('status').textContent,rows.length+(other?' 个另版对读地址':' 处登记')+' · '+
      uniq(rows.map(r=>r.url)).length+' 个不同文件页 · '+suffix);
  }
  function reset(other=false) {
    $('reset').click();
    assert.equal($('mode').value,other?'other':'main');
    for (const k of ['search','subject','grade','book','page']) assert.equal($(k).value,'');
    assert.ok(!$('noted').checked && !$('only').checked);
    assert.equal($('only').disabled,other);
    expect(other?comparisons:items);
  }
  function inspect(r) {
    assert.equal($('pick').value,r.id);
    const other = !r.subject, qs = r.questions || [], ref = $('reference');
    assert.equal(ref.querySelector('small').textContent,r.id+'　'+(r.subject || '信息科技')+' · '+grade(r.grade)+' · '+book(r));
    assert.equal(ref.querySelector('h2').textContent,r.chapter || r.name);
    if (other) assert.match(ref.textContent,/另版对读.*原登记书影/);
    else {
      assert.ok(ref.textContent.includes(r.location) && ref.textContent.includes(r.basis),r.id);
      assert.equal(ref.textContent.includes('只供阅读'),!qs.length,r.id);
      assert.equal(ref.textContent.includes('知识点主年级为'+grade(r.topic_grade)),r.grade!==r.topic_grade);
    }
    if (r.note) assert.ok(all('.note',ref).some(el=>el.textContent===r.note),r.id);
    const a = all('a',ref);
    assert.deepEqual(a.map(e=>e.getAttribute('href')),[r.scan,r.other,r.url].filter(Boolean),r.id);
    assert.ok(a[0].textContent.endsWith(' '+r.printed+' 页 · 原书影'));
    if (r.other) assert.equal(a[1].textContent,'补充书影');
    assert.equal(a.at(-1).textContent,(other?'另版':'整册')+' PDF 第 '+r.pdf+' 页');
    assert.ok(all('a',article).every(n=>n.target==='_blank' && n.rel.includes('noopener')));
    assert.equal($('controls').hidden,!qs.length,r.id);
    const boxes = all('.question',$('quiz'));
    assert.equal(boxes.length,qs.length,r.id);
    boxes.forEach((box,i)=>{
      const id=qs[i], q=tasks[id], key=keys[id];
      seen.add(id);
      assert.equal(q.transfer,Boolean(i%2),id);
      assert.equal(box.querySelector('h3').textContent,q.prompt,id);
      assert.equal(box.querySelector('small').textContent,'第 '+(i+1)+' 题 · '+(q.transfer?'迁移':'基础'));
      assert.equal(box.querySelector('details p').textContent,q.hint,id);
      const rules = all('details',box)[1];
      assert.equal(!!rules,!!q.rules.length);
      if (rules) {
        assert.deepEqual(all('p',rules).map(p=>p.textContent),q.rules.map(r=>r[1]));
        assert.deepEqual(all('small',rules).map(p=>p.textContent),q.rules.map(r=>r[0]));
        assert.deepEqual(all('a',rules).map(a=>[a.textContent,a.getAttribute('href')]),
          q.rules.flatMap(r=>r[2].map(([p,n,url])=>['课标第 '+p+' 页（PDF '+n+'）',url])),id);
      } else assert.equal(box.textContent.includes('库内未登记本题的直接课标对应'),teacher);
      const letter = j=>String.fromCharCode(65+j)+'. ';
      if (q.type==='choice') {
        assert.deepEqual(all('label',box).map(l=>l.textContent.trim()),q.options.map((s,j)=>letter(j)+s),id);
        assert.deepEqual(all('input[type=radio]',box).map(n=>[n.name,n.value,n.checked]),
          q.options.map((_,j)=>['q'+i,String(j),false]));
      } else {
        digits.add(id);
        assert.equal(q.type,'number');
        assert.equal(box.querySelector('input[type=text]').placeholder,q.unit?'单位 '+q.unit:'填写数值');
      }
      const answer=box.querySelector('.answer');
      assert.equal(!!answer,teacher);
      if (teacher) {
        const s=q.type==='choice'?letter(key.correct)+q.options[key.correct]:key.value+(q.unit?' '+q.unit:'');
        assert.equal(answer.querySelector('b').textContent,'答案　'+s,id);
        assert.equal(answer.querySelector('p').textContent,key.feedback,id);
        assert.equal(answer.querySelector('small').textContent,id);
      } else assert.ok(!box.textContent.includes(id) && !box.textContent.includes(key.feedback),id);
      if (q.figure) pictures.add(id);
      diagram(box,q.figure);
    });
    // Exercise radio names, typed numbers, and print without retaining an answer across cards.
    if (qs.length===4 || qs.some(k=>tasks[k].type==='number' || tasks[k].figure)) {
      const fields=boxes.map(b=>b.querySelector('input'));
      fields.forEach((input,i)=>{
        if (input.type==='text') input.value=String(keys[qs[i]].value);
        else input.click();
      });
      const old=prints;
      $('print').click();
      assert.equal(prints,old+1);
      fields.forEach((n,i)=>assert.ok(n.type==='radio'?n.checked:n.value===String(keys[qs[i]].value)));
      $('clear').click();
      assert.equal($('pick').value,r.id);
      assert.ok(all('input',$('quiz')).every(n=>n.type==='radio'?!n.checked:!n.value));
    }
  }

  assert.deepEqual(values('subject'),['',...subjects]);
  expect(items);
  set('search','黄土高原');
  assert.ok(values('pick').length);
  set('search',entry.toUpperCase()+' '+initial.id.toLowerCase());
  set('page',initial.printed);
  expect([initial]);
  set('page',initial.printed+1);
  expect([]);
  reset();
  $('only').click();
  expect(items.filter(r=>r.questions.length));
  $('noted').click();
  expect(items.filter(r=>r.questions.length && r.note));
  $('only').click();
  expect(items.filter(r=>r.note));
  reset();
  // Filter once per subject, then walk the existing options without regenerating them.
  for (const s of subjects) {
    const subset=items.filter(r=>r.subject===s);
    set('subject',s);
    expect(subset);
    assert.deepEqual(values('grade'),['',...uniq(subset.map(r=>r.grade)).sort((x,y)=>x-y).map(String)]);
    const sample=subset.find(r=>r.topic_grade!==r.grade) || subset[0];
    set('grade',sample.grade);
    const scoped=subset.filter(r=>r.grade===sample.grade);
    expect(scoped);
    set('book',book(sample));
    expect(scoped.filter(r=>book(r)===book(sample)));
    if (s==='物理') {
      // On the same book page the topic, questions and selected answer can all change.
      const first=subset.find(r=>r.topic.endsWith('.recompute-the-incidence-angle-from-the-local-normal-on-a-turned-interface')
        && r.questions.length && subset.some(t=>t.scan===r.scan && t.topic!==r.topic && t.questions.length));
      assert.ok(first);
      set('grade',first.grade);
      set('book',book(first));
      set('page',first.printed);
      const shared=subset.filter(r=>r.grade===first.grade && book(r)===book(first) && r.printed===first.printed);
      expect(shared);
      const second=shared.find(r=>r.scan===first.scan && r.topic!==first.topic && r.questions.length);
      assert.ok(second);
      set('pick',first.id);
      $('quiz').querySelector('input[type=radio]').click();
      assert.equal(all(':checked',$('quiz')).length,1);
      set('pick',second.id);
      inspect(second);
      set('pick',first.id);
      inspect(first);
      set('page','');
    }
    set('book','');
    set('grade','');
    for (const r of subset) {
      set('pick',r.id);
      inspect(r);
    }
  }
  assert.deepEqual([...seen].sort(),Object.keys(keys).sort());
  assert.equal(pictures.size,figures.length);
  assert.equal(digits.size,numbers.length);
  $('only').click();
  set('mode','other');
  assert.ok($('only').disabled && !$('only').checked);
  assert.deepEqual(values('subject'),['','信息科技']);
  assert.deepEqual(values('grade'),['','3','4','5','6','7','8']);
  expect(comparisons);
  $('noted').click();
  expect(comparisons.filter(r=>r.note));
  set('search','C000');
  expect([]);
  reset(true);
  for (const g of [3,4,5,6,7,8]) {
    set('grade',g);
    const subset=comparisons.filter(r=>r.grade===g);
    expect(subset);
    for (const r of subset) {
      set('pick',r.id);
      inspect(r);
    }
  }
  set('mode','main');
  expect(items);
  assert.ok(!$('only').disabled);
  assert.deepEqual(errors,[]);
  win.close();
}
check(false);
check(true);
console.log('R805 '+(full?'正式包':'预览包')+' 师生版通过，'+items.length+' 处登记，'+
  Object.keys(keys).length+' 题，'+figures.length+' 图，'+numbers.length+' 道数值题，'+comparisons.length+' 个另版地址。');
