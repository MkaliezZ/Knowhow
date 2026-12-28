// Exercise the packaged pages without loading any remote book or image.
'use strict';
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const {join} = require('node:path');
const {runInContext} = require('node:vm');
const {JSDOM, VirtualConsole} = require('jsdom');

const here = join(__dirname, '..', 'handoff', 'R809');
const files = JSON.parse(execFileSync(process.env.PYTHON || 'python3', ['-B', '-X', 'utf8', '-c', `
import json, sys, zipfile
from pathlib import Path
base = Path(sys.argv[1])
with zipfile.ZipFile(base/'Knowhow-R809-handoff.zip') as full, zipfile.ZipFile(base/'Knowhow-R809-student.zip') as student:
    public = ['index.html', 'reader.css', 'reader.js', 'data.js']
    if sorted(student.namelist()) != sorted(public) or any(student.read(k) != full.read(k) for k in public):
        raise ValueError('学生独立包的文件清单或公共内容不一致')
    print(json.dumps({k: full.read(k).decode('utf-8') for k in public + ['teacher.html', 'keys.js']}, ensure_ascii=False))
`, here], {encoding: 'utf8', maxBuffer: 32 * 1024 * 1024}));
const {items, tasks} = JSON.parse(files['data.js'].replace(/^const catalog=/, '').replace(/;\s*$/, ''));
const keys = JSON.parse(files['keys.js'].replace(/^const answers=/, '').replace(/;\s*$/, ''));
const subjects = ['地理', '科学'];
const ids = rows => rows.map(r => r.id);
const unique = values => [...new Set(values)];
const grade = n => n < 10 ? n + ' 年级' : ['高一','高二','高三'][n - 10];
const pageLinks = r => r.pages.map(p=>p.url);
const tide = items.find(r=>r.code==='V205');
const moon = items.find(r=>r.code==='G1-59-1');
const warning = items.find(r=>r.code==='G5-63-1');
const caves = items.find(r=>r.code==='G3-76-1');
const pairs = items.filter(r=>r.questions.length);
assert.deepEqual(subjects.map(s=>items.filter(r=>r.subject===s).length), [335,1]);
assert.deepEqual([items.length, unique(ids(items)).length, unique(items.map(r=>r.topic)).length], [336,336,191]);
assert.equal(unique(items.flatMap(pageLinks)).length,258);
assert.equal(unique(items.flatMap(r=>r.pages.filter(p=>p.pdf).map(p=>p.url))).length,255);
assert.equal(pairs.length,205);
assert.equal(unique(pairs.map(r=>r.code)).length,205);
assert.equal(items.filter(r=>!r.questions.length && !r.code).length,131);
assert.equal(items.filter(r=>r.pages.length>1).length,85);
assert.ok(pairs.every(r=>r.questions.length===2 && r.code));
assert.deepEqual(tide.pages,[{image:59,url:'https://www.dljs.net/uploads/allimg/rjxx1/59.jpg',
  pdf:59,printed:59,contents_page:null}]);
assert.deepEqual(moon.pages,tide.pages);
assert.equal(tide.topic_grade,6);
assert.equal(tide.subject,'科学');
assert.equal(moon.subject,'地理');
assert.equal(warning.pages[0].pdf,null);
assert.equal(warning.pages[0].printed,63);
assert.equal(caves.pages[0].contents_page,76);
assert.equal(caves.pages[0].printed,null);
assert.equal(caves.pages[0].pdf,null);
assert.deepEqual(unique(items.flatMap(r=>r.questions)).sort(), Object.keys(tasks).sort());
assert.deepEqual(Object.keys(keys).sort(), Object.keys(tasks).sort());
const bank = Object.values(tasks);
assert.deepEqual([bank.length, bank.filter(q=>q.figure).length,
  bank.filter(q=>q.type==='number').length], [407,51,0]);
assert.equal(bank.filter(q=>q.rules.length).length,405);
assert.equal(bank.flatMap(q=>q.rules).length,421);

for (const [id,q] of Object.entries(tasks)) {
  assert.ok(Object.keys(q).every(k=>['prompt','type','hint','transfer','rules','options','unit','figure'].includes(k)),id);
  assert.ok(keys[id].feedback && !JSON.stringify(q).includes(keys[id].feedback),id);
}
assert.match(files['reader.css'], /@media print\s*\{[^}]*#filters[^}]*#controls[^}]*display:\s*none/);

function check(teacher) {
  const name = teacher ? 'teacher.html' : 'index.html';
  const errors = [], log = new VirtualConsole();
  log.on('jsdomError', e=>errors.push(e.message));
  const dom = new JSDOM(files[name], {url:'file:///R809/'+name, runScripts:'outside-only', virtualConsole:log});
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
    assert.equal($('status').textContent, rows.length+' 处登记 · '+unique(rows.flatMap(pageLinks)).length+
      ' 张书影 · '+unique(rows.flatMap(r=>r.questions)).length+' 道不同题目');
  }
  function inspect(r) {
    const ref = $('reference'), quiz = $('quiz');
    assert.equal($('pick').value, r.id);
    const selected = $('pick').options[$('pick').selectedIndex].textContent;
    assert.ok(selected.includes(r.title) && selected.includes(r.questions.length?'2 题':'只读'),r.id);
    assert.ok(selected.includes('选修 '+r.book));
    const head=[r.id,r.code,r.subject,r.name,r.volume].filter(Boolean).join(' · ');
    assert.equal(ref.querySelector('small').textContent,head);
    assert.equal(ref.querySelector('h2').textContent,r.title);
    assert.ok(ref.textContent.includes(r.unit));
    assert.equal(ref.querySelector('.meta').textContent,'用书登记 高三　·　知识点主年级 '+grade(r.topic_grade));
    assert.match(ref.textContent,/验证码/);
    const detail=ref.querySelector('details');
    assert.equal(detail.open,!r.questions.length);
    assert.equal(detail.querySelector('p').textContent,r.location);
    const links=all('a',ref), urls=pageLinks(r);
    assert.deepEqual(links.map(a=>a.getAttribute('href')),unique([...urls,r.reader,r.catalog,r.reference]));
    assert.ok(links.every(a=>a.target==='_blank' && a.rel.includes('noopener') &&
      a.referrerPolicy==='no-referrer' && a.href.startsWith('https://')));
    const rows=all('.folio',ref);
    assert.equal(rows.length,r.pages.length);
    rows.forEach((row,j)=>{
      const p=r.pages[j];
      assert.equal(row.querySelector('a').textContent,'书影 '+p.image+(r.reference===p.url?' · 原登记':''));
      const labels=[];
      if (p.printed!==null) labels.push('印刷第 '+p.printed+' 页');
      if (p.pdf!==null) labels.push('PDF 第 '+p.pdf+' 页');
      if (p.contents_page!==null) labels.push('目录起页 '+p.contents_page+' · 书影未见页码');
      if (p.pdf===null) labels.push('未核到对应 PDF 页');
      assert.deepEqual(all('span',row).map(el=>el.textContent), labels);
    });
    const pdfLink=links.find(a=>a.textContent==='原登记 · 整册 PDF');
    if (r.pages[0].pdf==null) assert.equal(pdfLink,undefined);
    else assert.equal(new URL(pdfLink.href).hash,'#page='+r.pages[0].pdf);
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
    if (r===tide || r.questions.some(id=>tasks[id].type==='number' || tasks[id].figure)) {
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

  const start=()=>{ $('reset').click(); inspect(tide); expect(items,Math.floor(items.indexOf(tide)/80)*80); };
  inspect(tide);
  assert.match($('reference').textContent,/潮位/);
  assert.deepEqual(values('subject').sort(),['',...subjects].sort());
  assert.deepEqual(values('book'),['','1','2','3','4','5','6','7']);
  assert.deepEqual(values('grade'),['','6','7','8','10','11','12']);
  set('search','潮位 选修1 PDF59 v205');
  set('subject','科学');
  set('page',59);
  set('grade',6);
  expect([tide]);
  set('grade',12);
  expect([]);
  start();
  set('search','G1-59-1 书影 59 印刷59 PDF 59');
  expect([moon]);
  inspect(moon);
  set('search','g1-59-1 PDF5');
  expect([]);
  set('search',warning.code);
  set('book',5);
  set('kind','printed');
  set('page',63);
  expect([warning]);
  inspect(warning);
  for (const kind of ['pdf','contents_page']) { set('kind',kind); expect([]); }
  start();
  set('book',3);
  set('kind','contents_page');
  set('page',76);
  const filtered=items.filter(r=>r.book===3 && r.pages.some(p=>p.contents_page===76));
  assert.equal(filtered.length,4);
  expect(filtered);
  set('search','目录76 '+caves.code);
  expect([caves]);
  inspect(caves);
  for (const kind of ['printed','pdf']) { set('kind',kind); expect([]); }
  set('kind','contents_page');
  set('search','');
  set('page',66);
  const extra=items.find(r=>r.book===3 && r.pages[1]?.contents_page===66);
  assert.equal(extra.pages[0].printed,72);
  expect([extra]);
  set('search','目录起页66 PDF74 书影72');
  inspect(extra);
  set('search','目录66 PDF66');
  expect([]);
  start();
  set('search',tide.questions[0].toUpperCase()+' '+tide.id);
  expect([tide]);
  const key = Object.keys(tasks).find(k=>tasks[k].rules.length);
  const [code,section]=tasks[key].rules[0];
  const row=items.find(r=>r.questions.includes(key));
  set('search',row.id+' '+code.toUpperCase()+' '+section);
  expect([row]);
  assert.ok($('quiz').textContent.includes(section));
  start();
  for (let n=1;n<=7;n++) {
    set('book',n);
    expect(items.filter(r=>r.book===n));
  }
  start();
  set('activity','read');
  const read=items.filter(r=>!r.questions.length);
  expect(read);
  $('next').click();
  expect(read,80);
  $('prev').click();
  expect(read);
  set('activity','practice');
  expect(pairs);
  set('subject','科学');
  expect([tide]);
  start();
  for (const k of ['subject','grade','book','page','search','activity']) assert.equal($(k).value,'');
  assert.equal($('kind').value,'image');
  for (let pos=0;pos<items.length;pos+=80) {
    if (pos) $('next').click();
    expect(items,pos);
    for (const r of items.slice(pos,pos+80)) {
      set('pick',r.id);
      inspect(r);
    }
  }
  assert.deepEqual([...seen].sort(),Object.keys(keys).sort());
  assert.deepEqual(errors,[]);
  win.close();
}
check(false);
check(true);
console.log('R809 师生版已核对 336 处登记、258 张书影、407 道题，含 51 道图题。');
