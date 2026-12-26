'use strict';
// NODE_PATH="$PWD/target/R727/main/check-ui/node_modules" node tests/check_r735_ui.cjs
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const {readFileSync} = require('node:fs');
const path = require('node:path');
const {JSDOM} = require('jsdom');

const cwd = path.resolve(__dirname, '../handoff/R735');
const teacher = 'index.html', student = 'student/数学.html';
const files = JSON.parse(execFileSync('python3.13', ['-B', '-c', `
import json, zipfile
with zipfile.ZipFile('Knowhow-R735-handoff.zip') as z:
    print(json.dumps({k:z.read(k).decode() for k in ('index.html','student/数学.html')}, ensure_ascii=False))
`], {cwd, encoding:'utf8', maxBuffer:8*1024*1024}));
const lessons = JSON.parse(readFileSync(path.join(cwd,'lessons.json'),'utf8'));
const template = readFileSync(path.join(cwd,'workbook.html.in'),'utf8').split('<!--data-->');
assert.equal(template.length, 2);
function payload(file) {
  const [head,tail] = template, html = files[file];
  assert(html.startsWith(head) && html.endsWith(tail), file);
  const raw = html.slice(head.length,-tail.length);
  assert(!raw.includes('<'), file);
  return JSON.parse(raw);
}
const {rows, questions, solutions} = payload(teacher);
const publicRows = rows.map(({id,page,unit,title,note,pair,links})=>({id,page,unit,title,note,pair,links}));
assert.deepEqual(payload(student), {rows:publicRows, questions});
assert.equal(rows.length,85);
assert.equal(new Set(rows.map(r=>r.page)).size,84);
assert.deepEqual(rows.map(r=>r.id),lessons.map(l=>l.code));
const byId = new Map(rows.map(r=>[r.id,r]));
assert.equal(byId.size,85);
assert.equal(Object.keys(questions).length,424);
for (const q of Object.values(questions)) {
  assert.deepEqual(Object.keys(q).sort(),['audio','caption','figure','mode','options','prompt','type','unit']);
}
const used = new Set();
for (const [index,r] of rows.entries()) {
  const l = lessons[index], b = l.edition;
  assert.equal(r.topic,l.topic);
  assert.equal(r.section,l.section);
  assert.equal(r.note==='选学，不作考试要求',l.optional);
  assert.equal(r.unit,b.unit);
  assert.equal(r.reference,b.reference);
  assert.equal(r.location,b.location);
  assert.deepEqual(r.token,['page',6,b.name,b.volume,b.unit,b.chapter,b.reference,b.location,
                            [...b.diagnostic_questions].sort()]);
  assert.deepEqual(r.paths.map(p=>p.label),['同科','跨科']);
  assert.equal(r.links.length,2);
  assert.equal(r.links[0].subject,'数学');
  assert.notEqual(r.links[1].subject,'数学');
  for (const [m,link] of [r,...r.links].entries()) {
    const route = r.paths[m-1];
    if (route) {
      assert.deepEqual([link.title,link.grade,link.subject],[route.name,route.grade,route.subject]);
      assert(link.grade<=6);
    }
    for (const id of link.pair) used.add(id);
    assert.deepEqual(link.pair.map(id=>questions[id].mode),['基础','迁移']);
    assert.deepEqual(link.pair.map(id=>solutions[id].bankId),route?route.pair:b.diagnostic_questions);
  }
}
assert.deepEqual(used,new Set(Object.keys(questions)));
assert.deepEqual(used,new Set(Object.keys(solutions)));
assert.equal(byId.get('H120').note,'选学，不作考试要求');
assert.match(byId.get('H120').unit,/三元一次方程组/);
assert.match(byId.get('H129').title,/惰轮/);
assert.deepEqual(byId.get('H129').token[8],['math.single-idler-rotation-and-final-speed.q1',
                                        'math.single-idler-rotation-and-final-speed.q2']);
assert.equal(byId.get('H133A').reference,byId.get('H133B').reference);
assert.notEqual(byId.get('H133A').topic,byId.get('H133B').topic);

function exercise(file) {
  const staff = file===teacher, base = 'file:///R735/';
  const dom = new JSDOM(files[file],{url:base+file, runScripts:'outside-only'});
  const w = dom.window, doc = w.document, get = id=>doc.getElementById(id);
  const all = sel=>Array.from(doc.querySelectorAll(sel));
  const errors = [];
  w.addEventListener('error', e=>errors.push(e.error));
  w.HTMLMediaElement.prototype.pause = ()=>{};
  w.eval(doc.querySelector('script:not([type])').textContent);
  assert.equal(get('english').getAttribute('href'),staff?'teacher/英语阅读与评分.md':'英语阅读.md');
  function filter(id,value) {
    get(id).value=value;
    assert.equal(get(id).value,value);
    get(id).dispatchEvent(new w.Event(id==='unit'?'change':'input'));
  }
  function count(ids) {
    assert.deepEqual(errors,[]);
    assert.equal(get('count').textContent,ids.length+' / 85 组');
    assert.deepEqual(all('#list button').map(b=>b.dataset.code),ids);
  }
  function card(r,mode=0) {
    assert.deepEqual(errors,[]);
    const shown = mode?r.links[mode-1]:r;
    assert.deepEqual(all('#list [aria-current=true]').map(b=>b.dataset.code),[r.id]);
    assert.equal(doc.querySelector('#card .code').textContent,r.id+' · 第 '+r.page+' 页');
    assert.equal(doc.querySelector('#card .marker').textContent,r.note);
    assert.equal(doc.querySelector('#card h2').textContent,shown.title);
    assert.deepEqual(all('#card [aria-pressed=true]').map(b=>b.textContent),
                     [['本页练习','同科复习','跨科复习'][mode]]);
    const boxes = all('#card .question');
    assert.equal(boxes.length,2);
    boxes.forEach((box,i)=>{
      const id=shown.pair[i], q=questions[id], s=solutions[id];
      assert.equal(box.querySelector('h3').textContent,q.mode+'　'+id);
      assert.equal(box.querySelector('p').textContent,q.prompt);
      assert.deepEqual(Array.from(box.querySelectorAll('li'),n=>n.textContent),q.options);
      for (const [tag,src] of [['audio',q.audio],['img',q.figure]]) {
        assert.equal(box.querySelector(tag)?.getAttribute('src'),src?(staff?'student/':'')+src:undefined);
      }
      if (staff) {
        const d=box.querySelector('details');
        assert(!d.open);
        d.querySelector('summary').click();
        assert(d.open);
        assert.deepEqual(Array.from(d.querySelectorAll('p'),n=>n.textContent).slice(0,2),[s.answer,s.feedback]);
        assert(d.textContent.includes(s.bankId));
        if (q.audio) assert(s.transcript && d.textContent.includes(s.transcript));
      }
    });
    if (!staff) {
      assert.equal(all('#card a,#card details').length,0);
      assert.doesNotMatch(get('card').textContent,/查看答案与解析|录音原文|本机按页练习/);
      return;
    }
    const [page,section,practice,local] = all('#card > details a');
    assert.equal(page.getAttribute('href'),r.reference);
    assert.equal(section.getAttribute('href'),r.url);
    assert.equal(practice.getAttribute('href'),student+'#'+r.id+'/'+mode);
    assert.equal(local.origin,'http://127.0.0.1:8799');
    const params=new URLSearchParams(local.hash.slice(1));
    assert.equal(params.get('topic'),mode?r.paths[mode-1].key:r.topic);
    if (mode) assert(!params.has('pick'));
    else assert.deepEqual(JSON.parse(params.get('pick')),r.token);
  }
  const ids = rows.map(r=>r.id);
  count(ids);
  filter('search','133');
  count(['H133A','H133B']);
  card(byId.get('H133A'));
  all('#list button')[1].click();
  card(byId.get('H133B'));
  filter('unit',byId.get('H120').unit);
  count([]);
  assert.match(get('card').textContent,/没有匹配/);
  assert.equal(all('#card .question,#card a').length,0);
  get('reset').click();
  count(ids);
  card(rows[0]);
  filter('search','h129');
  count(['H129']);
  card(byId.get('H129'));
  filter('search','120');
  count(['H120']);
  card(byId.get('H120'));
  dom.reconfigure({url:base+file+'#H133B/2'});
  w.dispatchEvent(new w.HashChangeEvent('hashchange'));
  count(ids);
  card(byId.get('H133B'),2);
  for (const [i,button] of all('#list button').entries()) {
    button.click();
    card(rows[i]);
    for (const m of [1,2]) {
      all('#card [aria-pressed]')[m].click();
      card(rows[i],m);
    }
  }
  all('#card [aria-pressed]')[0].click();
  card(rows.at(-1));
  w.close();
}
exercise(teacher);
exercise(student);
console.log('R735 offline UI OK — 85 groups, 170 review paths, 424 questions, teacher and student');
