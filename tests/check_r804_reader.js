// Replay the two entry points from the shipped archive, without loading external resources.
'use strict';
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const {join} = require('node:path');
const {runInContext} = require('node:vm');
const {JSDOM} = require('jsdom');

const pack = join(__dirname, '..', 'handoff', 'R804', 'Knowhow-R804-handoff.zip');
const files = JSON.parse(execFileSync(process.env.PYTHON || 'python3', ['-B','-X','utf8','-c', `
import json, sys, zipfile
with zipfile.ZipFile(sys.argv[1]) as z:
    print(json.dumps({p:z.read(p).decode() for p in z.namelist() if p.endswith(('.html','.js','.css'))},ensure_ascii=False))
`, pack], {encoding:'utf8', maxBuffer:4*1024*1024}));
const answers = JSON.parse(files['keys.js'].replace(/^const solutions=/, '').replace(/;\s*$/, ''));
const grade = n => n <= 9 ? n + ' 年级' : ['高一','高二','高三'][n-10];
const letter = i => String.fromCharCode(65+i) + '. ';

function check(teacher) {
  const name = teacher ? 'teacher.html' : 'index.html';
  const dom = new JSDOM(files[name], {url:'file:///R804/' + name, runScripts:'outside-only'});
  const w = dom.window, doc = w.document, context = dom.getInternalVMContext();
  const $ = id => doc.getElementById(id);
  const all = css => [...doc.querySelectorAll(css)];
  const values = id => Array.from($(id).options, o => o.value);
  const scripts = [...doc.scripts].map(s => s.getAttribute('src'));
  assert.deepEqual(scripts, teacher ? ['data.js','keys.js','reader.js'] : ['data.js','reader.js']);
  assert.ok(doc.title.includes(teacher ? '教师版' : '学生版'));
  assert.equal(doc.querySelector('link[rel=stylesheet]').getAttribute('href'), 'reader.css');
  assert.match(files['reader.css'], /@media print\s*\{[^}]*#filters[^}]*#controls[^}]*display:\s*none/);
  for (const src of scripts) runInContext(files[src], context, {filename:src});
  assert.equal(runInContext('typeof solutions', context), teacher ? 'object' : 'undefined');
  const {entries, standards, topics, tasks} = JSON.parse(runInContext('JSON.stringify(catalog)', context));
  assert.deepEqual([entries.length, entries.filter(e=>e.questions.length).length,
    standards.length, standards.filter(s=>Object.keys(s.groups).length).length], [149,116,141,51]);
  assert.deepEqual(Object.keys(tasks).sort(), Object.keys(answers).sort());
  assert.equal(Object.keys(tasks).length, 173);
  for (const [id, q] of Object.entries(tasks)) {
    assert.ok(Object.keys(q).every(k => ['prompt','type','options','transfer','unit','figure','hint'].includes(k)), id);
    assert.ok(answers[id].feedback && !files['data.js'].includes(answers[id].feedback), id);
  }
  const seen = new Set(), images = new Set(), numeric = new Set();
  const byId = Object.fromEntries([...entries,...standards].map(r => [r.id,r]));
  function set(id, value) {
    const field = $(id);
    field.value = String(value);
    assert.equal(field.value, String(value), id);
    field.dispatchEvent(new w.Event(field.tagName === 'SELECT' ? 'change' : 'input', {bubbles:true}));
  }
  function inspect() {
    const row = byId[$('pick').value], t = $('topic').value;
    const links = all('#reference a');
    const pages = row.volume ? [row.page, row.page.continuation].filter(Boolean) :
      row.refs.map((url,i) => ({url, printed:row.printed[i], pdf:row.pdf[i]}));
    assert.equal(links.length, pages.length + Number(Boolean(row.volume)), row.id);
    pages.forEach(({url, printed, pdf},i) => {
      assert.equal(links[i].getAttribute('href'), url);
      assert.equal(links[i].textContent, '印刷第 ' + printed + ' 页（PDF ' + pdf + '）');
      assert.ok(url.endsWith('#page=' + pdf));
    });
    assert.ok($('reference').textContent.startsWith(row.id));
    if (row.volume) {
      assert.equal(links.at(-1).getAttribute('href'), row.original);
      assert.equal(links.at(-1).textContent.includes('上次访问受限'), row.original.includes('#page='));
      assert.equal($('reference').querySelector('h2').textContent, row.chapter);
      assert.ok($('reference').textContent.includes(grade(row.grade) + ' · 人教版 · ' + row.volume));
      assert.ok($('reference').textContent.includes(row.location));
      if (row.page.note) assert.ok($('reference').textContent.includes(row.page.note));
    } else {
      assert.equal($('reference').querySelector('h2').textContent, row.module + ' · ' + row.title);
      const text = $('reference').textContent;
      assert.ok(text.includes(row.outcome || '查阅主题 · ' + row.reading),row.id);
      assert.equal(text.includes('暂无直接对应的题目'), !row.outcome,row.id);
    }
    const ids = row.volume ? row.questions : row.groups[t] || [];
    if (t) assert.equal($('lesson').querySelector('h3').textContent, grade(topics[t].grade) + ' · ' + topics[t].title);
    assert.equal($('controls').hidden, !ids.length);
    if (ids.length) {
      const buttons = all('#lesson .goto');
      const expected = row.volume ? standards.filter(s=>s.groups[t]?.some(q=>ids.includes(q))) :
        entries.filter(e=>e.topic===t && e.questions.some(q=>ids.includes(q)));
      assert.deepEqual(buttons.map(b=>b.textContent.split(' ')[0]), expected.map(a=>a.id), row.id);
      buttons.forEach((b,i)=>{
        const target = expected[i].questions || expected[i].groups[t];
        const numbers = ids.map((q,n)=>target.includes(q)?n+1:null).filter(Boolean);
        assert.ok(b.textContent.endsWith('对应本组第 '+numbers.join('、')+' 题'),row.id);
      });
    }
    const boxes = all('#quiz .question');
    assert.equal(boxes.length, ids.length, row.id);
    boxes.forEach((box,i) => {
      const id = ids[i], q = tasks[id], a = answers[id];
      seen.add(id);
      assert.equal(box.querySelector('h3').textContent, q.prompt);
      assert.equal(box.querySelector('details p').textContent, q.hint);
      assert.equal(box.querySelector('small').textContent, '第 ' + (i+1) + ' 题 · ' + (q.transfer ? '迁移' : '基础'));
      const key = box.querySelector('.answer');
      assert.equal(Boolean(key), teacher);
      if (teacher) {
        const correct = q.type === 'choice' ? letter(a.correct) + q.options[a.correct] : a.value + ' ' + q.unit;
        assert.equal(key.querySelector('b').textContent, '答案　' + correct);
        assert.equal(key.querySelector('p').textContent, a.feedback);
        assert.equal(key.querySelector('small').textContent, id);
      } else {
        assert.ok(!box.textContent.includes(id) && !box.textContent.includes(a.feedback), id);
      }
      if (q.type === 'choice') {
        assert.deepEqual([...box.querySelectorAll('label')].map(n=>n.textContent.trim()), q.options.map((s,j)=>letter(j)+s));
      } else {
        assert.equal(q.type, 'number');
        numeric.add(id);
        assert.equal(box.querySelector('input[type=text]').placeholder, '单位 ' + q.unit);
      }
      const svg = box.querySelector('svg');
      assert.equal(Boolean(svg), Boolean(q.figure));
      if (svg) {
        images.add(id);
        const f = q.figure;
        assert.equal(box.querySelector('figcaption').textContent, f.caption);
        assert.equal(svg.children.length, f.marks.length);
        assert.ok(!/undefined|NaN/.test(svg.outerHTML));
        const [x,y,width,height] = svg.getAttribute('viewBox').split(' ').map(Number);
        assert.ok(x<=0 && y<=0 && x+width>=f.width && y+height>=f.height);
        f.marks.forEach((mark,j) => {
          const el = svg.children[j];
          if (mark.type === 'line') {
            assert.deepEqual(['x1','y1','x2','y2'].map(k=>Number(el.getAttribute(k))), [...mark.from,...mark.to]);
          } else {
            assert.equal(el.textContent, mark.text);
            assert.deepEqual(['x','y'].map(k=>Number(el.getAttribute(k))), mark.at);
          }
        });
      }
    });
  }
  function jump(code) {
    const b = all('#lesson .goto').find(n=>n.textContent.startsWith(code+' · '));
    assert.ok(b, code);
    if (b.closest('details')) b.closest('details').open = true;
    b.click();
    assert.equal($('pick').value, code);
    assert.equal($('mode').value, code[0] === 'B' ? 'book' : 'rule');
    assert.ok(!$('only').checked && !['search','volume','page'].some(id=>$(id).value));
    inspect();
  }
  function reset() {
    const mode = $('mode').value;
    $('reset').click();
    assert.equal($('mode').value, mode);
    assert.ok(!$('only').checked && !$('layout').hidden);
    for (const id of ['search','volume','page']) assert.equal($(id).value,'');
    assert.equal(values('pick').length, mode==='book' ? 149 : 141);
  }
  function noResults() {
    assert.ok($('layout').hidden && $('status').textContent.includes('没有匹配项'));
    for (const id of ['pick','topic','reference','lesson','quiz','routes']) assert.equal($(id).childElementCount,0);
  }

  assert.equal($('pick').value,'B108');
  assert.equal(values('volume').length,6);
  set('search','b108 机器人控制策略');
  set('page',82);
  $('only').click();
  assert.deepEqual(values('pick'),['B108']);
  inspect();
  const originalTopic = $('topic').value;
  all('#quiz label')[0].click();
  assert.equal(all('#quiz :checked').length,1);
  jump('S048');
  assert.equal(all('#quiz :checked').length,0);
  assert.deepEqual(byId.S048.printed,[27,28]);
  assert.equal(values('topic').length,2);
  assert.equal($('topic').value,originalTopic);
  set('page',28);
  set('topic',values('topic')[1]);
  inspect();
  assert.ok(!all('#lesson .goto').some(n=>n.textContent.startsWith('B108')));
  set('topic',originalTopic);
  jump('B108');
  assert.equal($('topic').value,originalTopic);

  set('volume',byId.B045.volume);
  set('search','控制的方法');
  for (const p of [92,93]) {
    set('page',p);
    set('pick','B045');
    inspect();
    assert.deepEqual(all('#reference a').slice(0,2).map(a=>a.href.split('#').pop()), ['page=99','page=100']);
  }
  set('search','B102');
  noResults();
  reset();
  set('page',65);
  set('search','B102 控制器通信接口');
  assert.deepEqual(values('pick'),['B102']);
  assert.match($('reference').textContent,/图 3-13.*控制器通信接口.*64 页/);
  inspect();
  reset();
  set('pick','B013');
  inspect();
  assert.match($('lesson').textContent,/没有直接配题/);
  jump('B014');
  assert.equal(all('#quiz svg').length,2);
  const selectBoth = () => all('#quiz .question').forEach(box=>box.querySelector('label').click());
  selectBoth();
  let prints = 0;
  w.print = () => { prints++; };
  $('print').click();
  assert.equal(prints,1);
  assert.equal(all('#quiz :checked').length,2);
  $('clear').click();
  assert.equal(all('#quiz :checked').length,0);
  assert.equal($('pick').value,'B014');
  $('only').click();
  assert.deepEqual(values('pick'),entries.filter(r=>r.questions.length).map(r=>r.id));
  reset();
  for (const r of entries) {
    set('pick',r.id);
    inspect();
  }

  set('mode','rule');
  assert.equal(values('volume').length,17);
  set('pick','S050');
  inspect();
  assert.ok(!$('topic').value && !$('lesson').childElementCount);
  assert.match($('reference').textContent,/暂无直接对应的题目/);
  set('search',byId.S050.reading);
  assert.ok(values('pick').includes('S050'));
  $('only').click();
  assert.ok(!values('pick').includes('S050'));
  reset();
  $('only').click();
  assert.deepEqual(values('pick'),standards.filter(s=>Object.keys(s.groups).length).map(r=>r.id));
  set('volume',byId.S105.module);
  set('search','S105');
  set('page',51);
  assert.deepEqual(values('pick'),['S105']);
  assert.deepEqual(byId.S105.printed,[50,51]);
  assert.equal(all('#quiz .question').length,4);
  inspect();
  jump('B066');
  assert.equal(all('#quiz .question').length,2);
  assert.match($('reference').textContent,/高二/);
  assert.match($('lesson').textContent,/高三/);
  jump('S105');
  assert.equal(all('#quiz .question').length,4);
  set('search','S105');
  set('page',49);
  noResults();
  reset();
  for (const r of standards) {
    set('pick', r.id);
    assert.deepEqual(values('topic'),Object.keys(r.groups));
    if (!values('topic').length) inspect();
    for (const t of values('topic')) {
      set('topic',t);
      inspect();
    }
  }
  assert.deepEqual([seen.size,images.size,numeric.size], [173,3,2]);
  for (const id of numeric) {
    set('search',id);
    const q = all('#quiz .question').find(b=>b.querySelector('h3').textContent===tasks[id].prompt);
    const input = q.querySelector('input[type=text]');
    input.value = String(answers[id].value);
    $('print').click();
    assert.equal(input.value, String(answers[id].value));
    $('clear').click();
    assert.ok(all('#quiz input[type=text]').every(n=>!n.value));
  }
  assert.equal(prints,3);
  w.close();
}
check(false);
check(true);
console.log('R804 师生版通过，149 处教材、141 项课标（51 项配题）、173 道题、3 图、2 道数值题。');
