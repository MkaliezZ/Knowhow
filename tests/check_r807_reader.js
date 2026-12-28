// Exercise the packaged pages without loading any remote book or image.
'use strict';
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const {join} = require('node:path');
const {runInContext} = require('node:vm');
const {JSDOM, VirtualConsole} = require('jsdom');

const here = join(__dirname, '..', 'handoff', 'R807');
const files = JSON.parse(execFileSync(process.env.PYTHON || 'python3', ['-B', '-X', 'utf8', '-c', `
import json, sys, zipfile
from pathlib import Path
base = Path(sys.argv[1])
with zipfile.ZipFile(base/'Knowhow-R807-handoff.zip') as full, zipfile.ZipFile(base/'Knowhow-R807-student.zip') as student:
    public = ['index.html', 'reader.css', 'reader.js', 'data.js']
    if sorted(student.namelist()) != sorted(public) or any(student.read(k) != full.read(k) for k in public):
        raise ValueError('学生独立包的文件清单或公共内容不一致')
    print(json.dumps({k: full.read(k).decode('utf-8') for k in public + ['teacher.html', 'keys.js']}, ensure_ascii=False))
`, here], {encoding: 'utf8', maxBuffer: 32 * 1024 * 1024}));
const {items, tasks} = JSON.parse(files['data.js'].replace(/^const catalog=/, '').replace(/;\s*$/, ''));
const keys = JSON.parse(files['keys.js'].replace(/^const answers=/, '').replace(/;\s*$/, ''));
const subjects = ['历史', '道德与法治', '思想政治'];
const ids = rows => rows.map(r => r.id);
const unique = values => [...new Set(values)];
const grade = n => n < 10 ? n + ' 年级' : ['高一','高二','高三'][n - 10];
const covers = (r,n) => r.low <= n && n <= r.high;
const number = r => r.note ? '页序 ' + r.printed : '第 ' + r.printed + ' 页';
const bridge = items.find(r => r.topic === 'history.sui-zhaozhou-bridge-structure' && r.printed === 41);
assert.equal(bridge.id,'S0164');
assert.deepEqual([bridge.low, bridge.high, bridge.topic_grade, bridge.pdf], [6,7,7,46]);
assert.deepEqual(subjects.map(s => items.filter(r => r.subject === s).length), [1632,1135,39]);
assert.deepEqual([items.length, unique(ids(items)).length, unique(items.map(r=>r.topic)).length], [2806,2806,2124]);
assert.deepEqual(['uid','url','scan','current'].map(k=>unique(items.map(r=>r[k]).filter(Boolean)).length), [48,2522,2523,7]);
assert.equal(unique(items.filter(r=>r.note).map(r=>r.scan)).length, 88);
assert.equal(items.filter(r=>r.questions.length === 4).length, 19);
assert.deepEqual(unique(items.flatMap(r=>r.questions)).sort(), Object.keys(tasks).sort());
assert.deepEqual(Object.keys(keys).sort(), Object.keys(tasks).sort());
const bank = Object.values(tasks);
assert.deepEqual([bank.length, bank.filter(q=>q.rules.length).length, bank.filter(q=>q.figure).length,
  bank.filter(q=>q.type==='number').length], [4945,3387,66,16]);
for (const [id,q] of Object.entries(tasks)) {
  assert.ok(Object.keys(q).every(k=>['prompt','type','hint','transfer','rules','options','unit','figure'].includes(k)),id);
  assert.ok(keys[id].feedback && !JSON.stringify(q).includes(keys[id].feedback),id);
}
assert.match(files['reader.css'], /@media print\s*\{[^}]*#filters[^}]*#controls[^}]*display:\s*none/);

function check(teacher) {
  const name = teacher ? 'teacher.html' : 'index.html';
  const errors = [], log = new VirtualConsole();
  log.on('jsdomError', e=>errors.push(e.message));
  const dom = new JSDOM(files[name], {url:'file:///R807/'+name, runScripts:'outside-only', virtualConsole:log});
  const win = dom.window, doc = win.document, vm = dom.getInternalVMContext();
  const $ = id => doc.getElementById(id);
  const all = (selector, parent=doc) => Array.from(parent.querySelectorAll(selector));
  const values = id => Array.from($(id).options, o=>o.value);
  const scripts = Array.from(doc.scripts, s=>s.getAttribute('src'));
  assert.deepEqual(scripts, teacher ? ['data.js','keys.js','reader.js'] : ['data.js','reader.js']);
  assert.ok(doc.title.includes(teacher ? '教师版' : '学生版'));
  assert.equal(doc.querySelector('link[rel=stylesheet]').getAttribute('href'), 'reader.css');
  for (const src of scripts) runInContext(files[src], vm, {filename:src});
  assert.equal(runInContext('typeof answers', vm), teacher ? 'object' : 'undefined');
  const seen = new Set();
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
    assert.equal($('status').textContent, rows.length+' 处登记 · '+unique(rows.map(r=>r.url)).length+
      ' 个不同书页 · '+unique(rows.flatMap(r=>r.questions)).length+' 道不同题目');
  }
  function inspect(r) {
    const ref = $('reference'), quiz = $('quiz');
    assert.equal($('pick').value, r.id);
    assert.ok($('pick').options[$('pick').selectedIndex].textContent.includes(' · '+number(r)+' · '), r.id);
    const age = grade(r.low)+(r.high!==r.low ? ' 至 '+grade(r.high) : '');
    assert.equal(ref.querySelector('small').textContent, r.id+'　'+r.subject+' · '+age+' · '+r.name+' · '+r.volume);
    assert.equal(ref.querySelector('h2').textContent,r.chapter);
    assert.ok(ref.textContent.includes(r.title));
    const meta = ref.querySelector('.meta');
    assert.equal(!!meta, r.low!==r.high || r.low!==r.topic_grade);
    if (meta) assert.equal(meta.textContent, '用书年级为'+age+'，知识点主年级为'+grade(r.topic_grade)+'。');
    const location = ref.querySelector('details p').textContent;
    if (r.note) assert.doesNotMatch(location,/^印刷第/);
    assert.equal(location,r.note ? r.location.replace(/^印刷第\s*(\d+)\s*页/,'单元首页序 $1') : r.location);
    assert.deepEqual(all('.note',ref).map(p=>p.textContent), [r.note,r.review].filter(Boolean));
    const links = all('a',ref);
    assert.deepEqual(links.map(a=>a.getAttribute('href')), [r.scan,r.url,r.current].filter(Boolean));
    assert.ok(links.every(a => a.target==='_blank' && a.rel.includes('noopener')));
    assert.ok(r.url.endsWith(r.uid+'#page='+r.pdf));
    if (r.note) assert.match(r.note,/未印页码/);
    assert.equal(links[0].textContent,(r.note ? '按'+r.basis+'定位 · ' : '实印')+number(r)+' · 原书影');
    assert.equal(links[1].textContent,'整册 PDF 第 '+r.pdf+' 页');
    if (r.current) assert.equal(links[2].textContent,'现平台书影');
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
    if (boxes.length===4 || r.questions.some(id=>tasks[id].type==='number' || tasks[id].figure)) {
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

  inspect(bridge);
  assert.match($('reference').textContent,/赵州桥/);
  assert.deepEqual(values('subject'),['',...subjects]);
  assert.deepEqual(values('grade'),['',...Array.from({length:12},(_,i)=>String(i+1))]);
  expect(items, Math.floor(items.indexOf(bridge)/80)*80);
  set('search','赵州桥 PDF46 '+bridge.id.toLowerCase());
  set('subject','历史');
  set('book',bridge.uid);
  set('page',41);
  for (const g of [6,7]) {
    set('grade',g);
    expect([bridge]);
  }
  set('page',46);
  expect([]);
  set('page',41);
  set('grade',8);
  expect([]);
  $('reset').click();
  expect(items);
  for (const k of ['subject','grade','book','page','search']) assert.equal($(k).value,'');
  const code = 'moe-senior-politics-2025';
  set('search',code.toUpperCase());
  const selected = items.filter(r=>r.questions.some(id=>tasks[id].rules.some(([c])=>c===code)));
  assert.deepEqual(ids(selected),['S2768','S2795','S2796']);
  expect(selected);
  const rule = selected.flatMap(r=>r.questions).flatMap(id=>tasks[id].rules).find(([c])=>c===code);
  set('search',code+' '+rule[1]);
  assert.ok(values('pick').length);
  assert.ok($('quiz').textContent.includes(rule[1]));
  set('search','S0003 史前时期');
  assert.deepEqual(values('pick'),['S0003']);
  assert.match($('reference').textContent,/6 年级 至 7 年级/);
  assert.match($('quiz').textContent,/中国古代史 1\.1 · 史前时期 · 第4项/);
  assert.equal(all('#quiz .question:nth-child(2) details').length,1);
  set('search',bridge.questions[0].toUpperCase()+' '+bridge.id);
  expect([bridge]);
  set('search','');
  $('noted').click();
  const noted=items.filter(r=>r.note);
  expect(noted);
  set('search','S1670');
  assert.deepEqual(values('pick'),['S1670']);
  assert.match($('reference').textContent,/按目录定位 · 页序 17 · 原书影/);
  assert.match($('reference').textContent,/未印页码/);
  set('search','');
  assert.ok(!$('next').disabled);
  $('next').click();
  expect(noted,80);
  $('prev').click();
  expect(noted);
  $('reset').click();
  assert.ok(!$('noted').checked);

  // Keep the option list stable within each batch while checking every registration.
  for (const s of subjects) {
    set('subject',s);
    const rows = items.filter(r=>r.subject===s);
    const years = Array.from({length:12},(_,i)=>i+1).filter(n=>rows.some(r=>covers(r,n)));
    assert.deepEqual(values('grade'),['',...years.map(String)]);
    set('grade',years[0]);
    const scope = rows.filter(r=>covers(r,years[0]));
    assert.deepEqual(values('book'),['',...unique(scope.map(r=>r.uid))]);
    set('grade','');
    set('search',rows[0].id);
    set('search','');
    for (let pos=0;pos<rows.length;pos+=80) {
      if (pos) $('next').click();
      expect(rows,pos);
      for (const r of rows.slice(pos,pos+80)) {
        set('pick',r.id);
        inspect(r);
      }
    }
  }
  assert.deepEqual([...seen].sort(),Object.keys(keys).sort());
  assert.deepEqual(errors,[]);
  win.close();
}
check(false);
check(true);
console.log('R807 师生版已核对 2806 处登记、4945 道题，含 66 道图题和 16 道数值题。');
