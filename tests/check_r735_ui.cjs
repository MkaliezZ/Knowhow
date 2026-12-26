'use strict';
// NODE_PATH="$PWD/target/R727/main/check-ui/node_modules" node tests/check_r735_ui.cjs [R736]
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const {readFileSync} = require('node:fs');
const path = require('node:path');
const {JSDOM} = require('jsdom');

const revision = process.argv[2] ?? 'R735';
assert(['R735','R736'].includes(revision), 'Expected R735 or R736');
const upper = revision==='R736';
const cwd = path.resolve(__dirname, '../handoff', revision);
const groups = upper?147:85;
const shared = upper?'A149':'H133';
const sample = upper?'A120':'H120';
const teacher = 'index.html', student = 'student/数学.html';
const files = JSON.parse(execFileSync('python3.13', ['-B', '-c', `
import json, zipfile
with zipfile.ZipFile('Knowhow-${revision}-handoff.zip') as z:
    print(json.dumps({k:z.read(k).decode() for k in ('index.html','student/数学.html')}, ensure_ascii=False))
`], {cwd, encoding:'utf8', maxBuffer:8*1024*1024}));
const lessons = JSON.parse(readFileSync(path.join(cwd,'lessons.json'),'utf8'));
const original = readFileSync(path.resolve(__dirname,'../handoff/R735/workbook.html.in'),'utf8');
const template = (upper ? original.replaceAll('六年级下册','六年级上册')
                                  .replaceAll('六下','六上').replaceAll('R735','R736')
                                  .replace('如 133、H120、转速','如 149、A054、算筹') : original).split('<!--data-->');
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
assert.equal(rows.length,groups);
assert.equal(new Set(rows.map(r=>r.page)).size,groups-1);
assert.deepEqual(rows.map(r=>r.id),lessons.map(l=>l.code));
const byId = new Map(rows.map(r=>[r.id,r]));
assert.equal(byId.size,groups);
if (upper) {
  const state = JSON.parse(readFileSync(path.join(cwd,'state.json'),'utf8'));
  assert.equal(state.revision,revision);
  assert.equal(state.groups,groups);
  assert.equal(state.pages,groups-1);
  assert.equal(state.questions,Object.keys(questions).length);
  assert.equal(state.main,new Set(rows.flatMap(r=>r.pair)).size);
  assert.equal(state.review,new Set(rows.flatMap(r=>r.links.flatMap(link=>link.pair))).size);
  assert.equal(state.paths,groups*2);
} else {
  assert.equal(Object.keys(questions).length,424);
}
for (const q of Object.values(questions)) {
  assert.deepEqual(Object.keys(q).sort(),['audio','caption','figure','mode','options','prompt','type','unit']);
}
const used = new Set();
for (const [index,r] of rows.entries()) {
  const l = lessons[index], b = l.edition;
  assert.equal(r.topic,l.topic);
  assert.equal(r.section,l.section);
  assert.equal(r.note==='选学，不作考试要求',l.optional);
  if (upper) {
    assert.equal(l.optional,false);
    assert.equal(b.volume,'六年级上册');
    assert.equal(r.page,Number(r.id.slice(1,4)));
    assert.equal(r.image,r.page+7);
    assert.equal(r.note,r.grade>6?'本册提前选练':r.grade<6?'复习前面年级的内容':'本册练习');
  }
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
if (upper) {
  assert.equal(byId.get('A001').page,1);
  assert.match(byId.get('A001').location,/无页脚章首页/);
  assert.equal(byId.get('A120').grade,7);
  assert.equal(byId.get('A120').note,'本册提前选练');
  assert.match(byId.get('A120').title,/两次取中点/);
  for (const [id,key] of [
    ['A054','math.follow-signed-calculation-loop-until-strict-cutoff'],
    ['A145','math.aggregate-meal-log-by-category-and-measured-portion']
  ]) {
    assert.equal(byId.get(id).topic,key);
    assert.deepEqual(byId.get(id).token[8],[key+'.q1',key+'.q2']);
  }
} else {
  assert.equal(byId.get('H120').note,'选学，不作考试要求');
  assert.match(byId.get('H120').unit,/三元一次方程组/);
  assert.match(byId.get('H129').title,/惰轮/);
  assert.deepEqual(byId.get('H129').token[8],['math.single-idler-rotation-and-final-speed.q1',
                                            'math.single-idler-rotation-and-final-speed.q2']);
}
assert.equal(byId.get(shared+'A').reference,byId.get(shared+'B').reference);
assert.notEqual(byId.get(shared+'A').topic,byId.get(shared+'B').topic);

function exercise(file) {
  const staff = file===teacher, base = 'file:///'+revision+'/';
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
    assert.equal(get('count').textContent,ids.length+' / '+groups+' 组');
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
  filter('search',shared.slice(1));
  count([shared+'A',shared+'B']);
  card(byId.get(shared+'A'));
  all('#list button')[1].click();
  card(byId.get(shared+'B'));
  filter('unit',byId.get(sample).unit);
  count([]);
  assert.match(get('card').textContent,/没有匹配/);
  assert.equal(all('#card .question,#card a').length,0);
  get('reset').click();
  count(ids);
  card(rows[0]);
  for (const id of upper?['A001','A054','A145']:['H129']) {
    filter('search',id.toLowerCase());
    count([id]);
    card(byId.get(id));
  }
  filter('search','120');
  count([sample]);
  card(byId.get(sample));
  dom.reconfigure({url:base+file+'#'+shared+'B/2'});
  w.dispatchEvent(new w.HashChangeEvent('hashchange'));
  count(ids);
  card(byId.get(shared+'B'),2);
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
console.log(`${revision} offline UI OK — ${groups} groups, ${groups*2} review paths, ${used.size} questions, teacher and student`);
