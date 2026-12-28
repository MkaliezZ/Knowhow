// Exercise the packaged pages without loading any remote book or image.
'use strict';
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const {runInContext} = require('node:vm');
const {JSDOM, VirtualConsole} = require('jsdom');

const here = join(__dirname, '..', 'handoff', 'R813');
const files = JSON.parse(execFileSync(process.env.PYTHON || 'python3', ['-B', '-X', 'utf8', '-c', `
import csv, json, sys, zipfile
from pathlib import Path
base = Path(sys.argv[1])
with zipfile.ZipFile(base/'Knowhow-R813.zip') as full, zipfile.ZipFile(base/'Knowhow-R813-student.zip') as student:
    public = ['index.html', 'reader.css', 'reader.js', 'data.js']
    if sorted(student.namelist()) != sorted(public) or any(student.read(k) != full.read(k) for k in public):
        raise ValueError('学生独立包的文件清单或公共内容不一致')
    data = {k: full.read(k).decode('utf-8') for k in public + ['teacher.html', 'keys.js', 'relations.js']}
    with (base/'relations.csv').open(encoding='utf-8-sig', newline='') as f:
        data['review'] = list(csv.DictReader(f))
    print(json.dumps(data, ensure_ascii=False))
`, here], {encoding: 'utf8', maxBuffer: 32 * 1024 * 1024}));
const {items, tasks} = JSON.parse(files['data.js'].replace(/^const catalog=/, '').replace(/;\s*$/, ''));
const keys = JSON.parse(files['keys.js'].replace(/^const answers=/, '').replace(/;\s*$/, ''));
const relations = JSON.parse(files['relations.js'].replace(/^const relations\s*=\s*/, '').replace(/;\s*$/, ''));
assert.doesNotMatch(files['data.js'], /"(?:answers?|correct|feedback|value|tolerance)"\s*:/);
const load = rel => JSON.parse(readFileSync(join(__dirname,'..','content',rel+'.json'),'utf8'));
const index = load('textbooks/open-readings');
const ids = rows => rows.map(r => r.id);
const unique = values => [...new Set(values)];
const grade = n => n < 10 ? n + ' 年级' : ['高一','高二','高三'][n - 10];
const pageLinks = r => r.pages.map(([,n])=>r.base+'#page='+n);
const subjects = ['geography','chemistry'];
const sources = subjects.map(s=>load('subjects/'+s));
const topics = new Map(sources.flatMap(s=>s.topics.map(t=>[t.id,t])));
const bank = new Map(sources.flatMap(s=>s.questions.filter(q=>!q.preview).map(q=>[q.id,q])));
const rules = new Map(Object.keys(tasks).map(id=>[id, []]));
for (const s of subjects) {
  for (const [code, lines] of Object.entries(load('standards/'+s))) {
    for (const line of lines) for (const id of line.questions || []) {
      const rows = rules.get(id);
      if (rows && !rows.some(([c,x])=>c===code && x===line.section)) rows.push([code,line.section]);
    }
  }
}
const placements = [];
const expected = Object.entries(index).flatMap(([topic,entries])=>Object.keys(entries).map(i=>topic+':'+i));
assert.equal(expected.length,88);
assert.deepEqual([items.length,unique(ids(items)).length,unique(items.flatMap(pageLinks)).length],[59,59,76]);
assert.equal(items.filter(r=>r.questions.length===2).length,31);
assert.equal(items.filter(r=>!r.questions.length).length,28);
for (const r of items) {
  const topic = topics.get(r.topic);
  assert.equal(r.title,topic.title);
  assert.equal(r.topic_grade,topic.grade);
  assert.equal(r.index,r.indices[0]);
  if (!r.questions.length) assert.deepEqual(r.indices,[r.index]);
  for (const i of r.indices) {
    assert.ok(Number.isInteger(i));
    const span = index[r.topic][i], entry = topic.editions[i];
    placements.push(r.topic+':'+i);
    assert.deepEqual(span.previous,entry);
    assert.deepEqual(r.questions,entry.diagnostic_questions || []);
    assert.deepEqual([r.subject,r.base,r.pages],[span.subject,span.base,span.pages]);
    assert.deepEqual([r.low,r.high,r.reference,r.location],[entry.grade,entry.grade,entry.reference,entry.location]);
    if (i===r.index) {
      assert.deepEqual([r.name,r.volume,r.chapter,r.unit],[entry.name,entry.volume,entry.chapter||'',entry.unit||'']);
      for (const label of span.labels) assert.ok(r.note.includes(label),r.id);
      if (span.note) assert.ok(r.note.includes(span.note),r.id);
    }
  }
  if (r.questions.length) {
    const [a,b] = r.questions.map(id=>rules.get(id));
    assert.ok(a.some(([c,x])=>b.some(([d,y])=>c===d && x===y)),r.id);
  }
  for (const id of r.questions) assert.equal(bank.get(id).topic,r.topic);
}
assert.deepEqual(placements.sort(),expected.sort());
assert.deepEqual(items.flatMap(r=>r.questions).sort(),Object.keys(tasks).sort());
assert.deepEqual(Object.keys(keys).sort(),Object.keys(tasks).sort());
const qs = Object.values(tasks);
assert.deepEqual([qs.length,qs.filter(q=>q.figure).length,qs.filter(q=>q.type==='number').length],[62,3,4]);
for (const [id,q] of Object.entries(tasks)) {
  const source = bank.get(id);
  const pick = fields => Object.fromEntries(fields.filter(k=>k in source).map(k=>[k,source[k]]));
  assert.deepEqual(q,{...pick(['prompt','type','options','figure','unit','hint']),
    transfer:!!source.transfer,rules:rules.get(id)},id);
  assert.deepEqual(keys[id],pick(['correct','value','tolerance','feedback']),id);
  assert.ok(keys[id].feedback && ['data.js','index.html','reader.css','reader.js']
    .every(name=>!files[name].includes(keys[id].feedback)),id);
}
assert.match(files['reader.css'], /@media print\s*\{[^}]*#filters[^}]*#controls[^}]*display:\s*none/);

// The graph fixes direction. The teacher review assesses strength for the selected exercises.
const practice = new Set(items.filter(r=>r.questions.length).map(r=>r.topic));
const edge = ({from,to}) => from+'>'+to;
const graph = new Set();
function collectEdges(source) {
  for (const {id,title,subject} of source.topics) {
    if (!topics.has(id)) topics.set(id,{title,subject});
  }
  for (const q of source.questions) {
    if (!q.preview && !bank.has(q.id)) bank.set(q.id,{topic:q.topic});
  }
  for (const {prerequisite:from,unlocks:to} of source.links) {
    if (practice.has(from) || practice.has(to)) graph.add(edge({from,to}));
  }
}
for (const source of sources) collectEdges(source);
for (const name of ['curriculum','subjects/math','subjects/physics','subjects/science','subjects/history']) {
  collectEdges(load(name));
}
assert.equal(practice.size,26);
assert.deepEqual(relations.map(edge).sort(),[...graph].sort());
assert.equal(graph.size,93);
const review = new Map(files.review.map(r=>[r['起点']+'>'+r['终点'],r]));
assert.equal(files.review.length,graph.size);
let same = 0;
for (const link of relations) {
  const from = topics.get(link.from), to = topics.get(link.to);
  const row = review.get(edge(link));
  assert.deepEqual([link.strength,link.qid,link.reason],[row['本题用途'],row['目标题号'],row['复核依据']],edge(link));
  assert.deepEqual([link.titleFrom,link.titleTo],[from.title,to.title],edge(link));
  assert.ok(['required','helpful'].includes(link.strength),edge(link));
  assert.ok(link.reason.trim(),edge(link));
  assert.equal(bank.get(link.qid)?.topic,link.to,link.qid);
  if (from.subject===to.subject) same++;
}
assert.deepEqual([same,relations.length-same],[63,30]);

function check(teacher) {
  const name = teacher ? 'teacher.html' : 'index.html';
  const errors = [], log = new VirtualConsole();
  log.on('jsdomError', e=>errors.push(e.message));
  const dom = new JSDOM(files[name], {url:'file:///R813/'+name, runScripts:'outside-only', virtualConsole:log});
  const win = dom.window, doc = win.document, vm = dom.getInternalVMContext();
  const $ = id => doc.getElementById(id);
  const all = (selector, parent=doc) => Array.from(parent.querySelectorAll(selector));
  const values = id => Array.from($(id).options, o=>o.value);
  const scripts = Array.from(doc.scripts, s=>s.getAttribute('src'));
  assert.deepEqual(scripts, teacher ? ['data.js','keys.js','relations.js','reader.js'] : ['data.js','reader.js']);
  assert.ok(doc.title.includes(teacher ? '教师版' : '学生版'));
  assert.equal(doc.querySelector('link[rel=stylesheet]').getAttribute('href'), 'reader.css');
  for (const src of scripts) runInContext(files[src], vm, {filename:src});
  assert.equal(runInContext('typeof answers', vm), teacher ? 'object' : 'undefined');
  assert.equal(runInContext('typeof relations', vm), teacher ? 'object' : 'undefined');
  const seen = new Set(), shown = new Set();
  let prints = 0;
  win.print = () => { prints++; };
  function set(id, value) {
    const el = $(id);
    el.value = String(value);
    assert.equal(el.value, String(value), id);
    el.dispatchEvent(new win.Event(el.tagName==='SELECT' ? 'change' : 'input', {bubbles:true}));
    assert.deepEqual(errors, []);
  }
  function expect(rows, offset=0) {
    assert.equal($('layout').hidden, !rows.length);
    assert.deepEqual(values('pick'), ids(rows.slice(offset, offset+80)));
    assert.equal($('prev').disabled, offset===0);
    assert.equal($('next').disabled, offset+80>=rows.length);
    if (!rows.length) {
      assert.match($('status').textContent,/没有匹配项/);
      for (const id of ['reference','quiz','range']) assert.equal($(id).textContent,'');
      return;
    }
    assert.equal($('range').textContent, (offset+1)+'–'+Math.min(offset+80, rows.length));
    assert.equal($('status').textContent, rows.length+' 处登记 · '+unique(rows.flatMap(pageLinks)).length+
      ' 个原页链接 · '+unique(rows.flatMap(r=>r.questions)).length+' 道不同题目');
  }
  function inspect(r) {
    const ref = $('reference'), quiz = $('quiz');
    assert.equal($('pick').value, r.id);
    const selected = $('pick').options[$('pick').selectedIndex].textContent;
    assert.ok(selected.includes(r.title) && selected.includes(r.questions.length?'2 题':'只读'),r.id);
    const age = grade(r.low)+(r.high!==r.low ? ' 至 '+grade(r.high) : '');
    assert.equal(ref.querySelector('small').textContent, r.id+'　'+r.subject+' · '+r.name+' · '+r.volume);
    assert.equal(ref.querySelector('h2').textContent,r.chapter || r.title);
    assert.ok(ref.textContent.includes(r.title));
    const meta = ref.querySelector('.meta').textContent;
    assert.ok(['登记年级','册次年级','知识点主年级'].includes(r.grade_source),r.id);
    assert.ok(meta.includes(r.grade_source+' '+age));
    if (r.book_grade) assert.ok(meta.includes('教材年级 '+grade(r.book_grade)));
    if (r.low!==r.high || r.low!==r.topic_grade) assert.ok(meta.includes('知识点主年级 '+grade(r.topic_grade)));
    const detail = ref.querySelector('details');
    assert.equal(detail.open,!r.questions.length);
    assert.equal(detail.querySelector('p').textContent,
      r.unprinted?.length ? r.location.replace(/^印刷第/,'书中页序第') : r.location);
    const visible = teacher && r.questions.length>0;
    assert.equal(all('details.relations').length,visible ? 1 : 0,r.id);
    if (visible) {
      const panel = ref.querySelector('details.relations');
      assert.ok(panel && panel!==detail && !panel.hidden,r.id);
      const rows = all('p',panel).map(p=>p.textContent);
      const incident = relations.filter(link=>link.from===r.topic || link.to===r.topic);
      assert.equal(rows.length,incident.length,r.id);
      for (const link of incident) {
        const i = rows.findIndex(text=>[link.titleFrom,link.titleTo,link.reason].every(s=>text.includes(s)));
        assert.notEqual(i,-1,r.id+' '+edge(link));
        rows.splice(i,1);
        shown.add(edge(link));
      }
    }
    assert.deepEqual(all('.note',ref).map(p=>p.textContent),[r.note].filter(Boolean));
    const links=all('a',ref), urls=pageLinks(r);
    assert.deepEqual(links.map(a=>a.getAttribute('href')),unique([...urls,r.reference]));
    assert.ok(links.every(a=>a.target==='_blank' && a.rel.includes('noopener') &&
      a.referrerPolicy==='no-referrer' && a.href.startsWith('https://')));
    r.pages.forEach(([p,n],j)=>{
      const a=links[j];
      const page=p==null ? '未印页码' : r.unprinted?.includes(n) ? '页序 '+p+'（未印码）' : '第 '+p+' 页';
      const original=urls[j]===r.reference;
      assert.equal(a.classList.contains('original'),original);
      assert.equal(a.textContent,page+' · PDF '+n+(original && r.pages.length>1?' · 原登记':''));
    });
    if (!urls.includes(r.reference)) assert.equal(links[urls.length].textContent,'原登记链接');
    assert.equal($('controls').hidden,!r.questions.length);
    assert.equal(ref.textContent.includes('只读 · 本条未配练习。'),!r.questions.length);
    const boxes = all('.question',quiz);
    assert.equal(boxes.length, r.questions.length);
    assert.equal(all('.answer',doc).length,teacher ? boxes.length : 0);
    boxes.forEach((box,i)=>{
      const key = r.questions[i], q = tasks[key], a = keys[key];
      seen.add(key);
      assert.equal(q.transfer, Boolean(i%2));
      assert.equal(box.querySelector('small').textContent,'第 '+(i+1)+' 题 · '+(q.transfer?'迁移':'基础'));
      assert.equal(box.querySelector('h3').textContent,q.prompt,key);
      assert.equal(box.querySelector('details p').textContent,q.hint,key);
      const rule = all('details',box)[1];
      assert.equal(!!rule, !!q.rules.length);
      if (rule) {
        assert.deepEqual(all('small',rule).map(e=>e.textContent),q.rules.map(x=>x[0]));
        assert.deepEqual(all('p',rule).map(e=>e.textContent),q.rules.map(x=>x[1]));
      } else assert.equal(box.textContent.includes('库内未登记本题的直接课标对应'),teacher);
      const svg = box.querySelector('svg');
      assert.equal(!!svg, !!q.figure);
      if (svg) {
        const f = q.figure;
        assert.equal(box.querySelector('figcaption').textContent, f.caption);
        assert.equal(svg.children.length, f.marks.length);
        assert.doesNotMatch(svg.outerHTML,/NaN|undefined/);
        assert.deepEqual(all('text',svg).map(n=>n.textContent),f.marks.filter(m=>m.type==='label').map(m=>m.text));
        const [x,y,w,h] = svg.getAttribute('viewBox').split(' ').map(Number);
        assert.ok(x<=0 && y<=0 && x+w>=f.width && y+h>=f.height);
      }
      const letter = j => String.fromCharCode(65+j)+'. ';
      if (q.type==='choice') {
        assert.deepEqual(all('label',box).map(n=>n.textContent),q.options.map((s,j)=>' '+letter(j)+s));
        assert.deepEqual(all('input[type=radio]',box).map(n=>[n.name,n.value,n.checked]),
          q.options.map((s,j)=>['q'+i,String(j),false]));
      } else {
        assert.equal(q.type,'number');
        const field=box.querySelector('input[type=text]');
        assert.equal(field.placeholder, q.unit?'单位 '+q.unit:'填写数值');
        assert.equal(field.value,'');
      }
      if (teacher) {
        const answer = box.querySelector('.answer');
        const text = q.type==='choice' ? letter(a.correct)+q.options[a.correct] : a.value+(q.unit?' '+q.unit:'');
        assert.equal(answer.querySelector('b').textContent,'答案　'+text);
        assert.equal(answer.querySelector('p').textContent,a.feedback);
        assert.equal(answer.querySelector('small').textContent,key);
      } else assert.ok(!box.textContent.includes(a.feedback) && !box.textContent.includes(key),key);
    });
    if (boxes.length) {
      const fields = boxes.map(box=>box.querySelector('input'));
      fields.forEach((el,i)=>{
        if (el.type==='text') el.value=String(keys[r.questions[i]].value);
        else el.click();
      });
      const count = prints;
      $('print').click();
      assert.equal(prints,count+1);
      fields.forEach((n,i)=>assert.ok(n.type==='radio' ? n.checked : n.value===String(keys[r.questions[i]].value)));
      $('clear').click();
      assert.ok(all('input',quiz).every(n=>n.type==='radio' ? !n.checked : !n.value));
    }
  }

  expect(items);
  for (const r of items) {
    set('pick',r.id);
    inspect(r);
  }
  set('activity','practice');
  expect(items.filter(r=>r.questions.length));
  set('activity','read');
  expect(items.filter(r=>!r.questions.length));
  $('multi').click();
  expect(items.filter(r=>!r.questions.length && r.pages.length>1));
  $('reset').click();
  assert.ok(!$('multi').checked);
  assert.deepEqual(values('grade'),['','12']);
  set('grade',12);
  for (const subject of unique(items.map(r=>r.subject))) {
    set('subject',subject);
    const subset = items.filter(r=>r.subject===subject);
    expect(subset);
    for (const uid of unique(subset.map(r=>r.uid))) {
      set('book',uid);
      expect(subset.filter(r=>r.uid===uid));
    }
    set('book','');
  }
  $('reset').click();

  // Exercise each printed and PDF number separately, including gaps and unnumbered pages.
  for (const n of unique(items.flatMap(r=>r.pages.map(([p])=>p))).filter(p=>p!==null)) {
    set('page',n);
    expect(items.filter(r=>r.pages.some(([p])=>p===n)));
  }
  set('page','');
  for (const n of unique(items.flatMap(r=>r.pages.map(([,pdf])=>pdf)))) {
    set('search','PDF'+n);
    expect(items.filter(r=>r.pages.some(([,pdf])=>pdf===n)));
  }
  const unnumbered = items.find(r=>r.pages[0][0]===null);
  set('search',unnumbered.id+' PDF'+unnumbered.pages[0][1]);
  expect([unnumbered]);
  set('page',unnumbered.pages[0][1]);
  expect([]);
  $('reset').click();
  expect(items);
  assert.deepEqual([...seen].sort(),Object.keys(keys).sort());
  assert.deepEqual([...shown].sort(),teacher ? [...graph].sort() : []);
  assert.deepEqual(errors,[]);
  win.close();
}
check(false);
check(true);
console.log('R813 师生版均已核对 88 处登记、59 项、76 个原页链接、28 项只读、62 道题，含 3 道图题和 4 道数值题。教师版另核 63 条同科、30 条跨科关联。');
