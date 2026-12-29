// Exercise the packaged pages without loading any remote book or image.
'use strict';
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const {join} = require('node:path');
const {runInContext} = require('node:vm');
const {JSDOM, VirtualConsole} = require('jsdom');

const here = join(__dirname, '..', 'handoff', 'R808');
const files = JSON.parse(execFileSync(process.env.PYTHON || 'python3', ['-B', '-X', 'utf8', '-c', `
import json, sys, zipfile
from pathlib import Path
base = Path(sys.argv[1])
with zipfile.ZipFile(base/'Knowhow-R808-handoff.zip') as full, zipfile.ZipFile(base/'Knowhow-R808-student.zip') as student:
    public = ['index.html', 'reader.css', 'reader.js', 'data.js']
    if sorted(student.namelist()) != sorted(public) or any(student.read(k) != full.read(k) for k in public):
        raise ValueError('学生独立包的文件清单或公共内容不一致')
    print(json.dumps({k: full.read(k).decode('utf-8') for k in public + ['teacher.html', 'keys.js']}, ensure_ascii=False))
`, here], {encoding: 'utf8', maxBuffer: 32 * 1024 * 1024}));
const {items, tasks} = JSON.parse(files['data.js'].replace(/^const catalog=/, '').replace(/;\s*$/, ''));
const keys = JSON.parse(files['keys.js'].replace(/^const answers=/, '').replace(/;\s*$/, ''));
const subjects = ['科学', '化学', '生物', '信息科技'];
const ids = rows => rows.map(r => r.id);
const unique = values => [...new Set(values)];
const grade = n => n < 10 ? n + ' 年级' : ['高一','高二','高三'][n - 10];
const covers = (r,n) => r.low <= n && n <= r.high;
const pageLinks = r => r.pages.map(([,n])=>r.base+'#page='+n);
const at = (topic,index) => items.find(r=>r.topic===topic && r.index===index);
const clock = at('science.capacity-scale-calibration-shape',1);
const fish = at('science.distinguish-animal-contact-from-detection-evidence',0);
const opener = at('science.population-community-and-ecosystem-boundaries',0);
const greedy = at('it.senior-check-a-greedy-choice-against-an-optimum',1);
assert.deepEqual(clock.pages,[[107,114],[108,115]]);
assert.deepEqual(fish.pages,[[7,12],[9,14]]);
assert.deepEqual(opener.unprinted,[169]);
assert.deepEqual(opener.pages.slice(-3),[[170,177],[173,180],[174,181]]);
assert.deepEqual(greedy.pages,[[109,120],[110,121],[117,128]]);
assert.deepEqual(subjects.map(s => items.filter(r => r.subject === s).length), [1856,71,12,27]);
assert.deepEqual([items.length, unique(ids(items)).length, unique(items.map(r=>r.topic)).length], [1966,1966,703]);
assert.equal(unique(items.flatMap(pageLinks)).length,1596);
assert.equal(items.filter(r=>r.questions.length===2).length,1341);
assert.equal(items.filter(r=>!r.questions.length).length,625);
assert.equal(items.filter(r=>r.pages.length>1).length,680);
assert.equal(items.filter(r=>r.pages.some(([,n],i)=>i && n!==r.pages[i-1][1]+1)).length,13);
assert.equal(items.filter(r=>r.pages.some(([p])=>p==null)).length,3);
assert.equal(items.filter(r=>r.book_grade).length,12);
assert.deepEqual(unique(items.flatMap(r=>r.questions)).sort(), Object.keys(tasks).sort());
assert.deepEqual(Object.keys(keys).sort(), Object.keys(tasks).sort());
const bank = Object.values(tasks);
assert.deepEqual([bank.length, bank.filter(q=>q.figure).length,
  bank.filter(q=>q.type==='number').length], [1613,17,14]);
assert.equal(bank.filter(q=>q.rules.length).length,908);
for (const [id,q] of Object.entries(tasks)) {
  assert.ok(Object.keys(q).every(k=>['prompt','type','hint','transfer','rules','options','unit','figure'].includes(k)),id);
  assert.ok(keys[id].feedback && !JSON.stringify(q).includes(keys[id].feedback),id);
}
assert.match(files['reader.css'], /@media print\s*\{[^}]*#filters[^}]*#controls[^}]*display:\s*none/);

function check(teacher) {
  const name = teacher ? 'teacher.html' : 'index.html';
  const errors = [], log = new VirtualConsole();
  log.on('jsdomError', e=>errors.push(e.message));
  const dom = new JSDOM(files[name], {url:'file:///R808/'+name, runScripts:'outside-only', virtualConsole:log});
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
    if (r===clock || r.questions.some(id=>tasks[id].type==='number' || tasks[id].figure)) {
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

  inspect(clock);
  assert.match($('reference').textContent,/水钟/);
  assert.deepEqual(values('subject'),['',...subjects]);
  assert.deepEqual(values('grade'),['',...Array.from({length:12},(_,i)=>String(i+1))]);
  expect(items, Math.floor(items.indexOf(clock)/80)*80);
  set('search','水钟 PDF115 '+clock.id.toLowerCase());
  set('subject','科学');
  set('book',clock.uid);
  set('page',108);
  set('grade',6);
  expect([clock]);
  set('search','水钟 PDF11 '+clock.id);
  expect([]);
  set('search',clock.id);
  set('page',115);
  expect([]);
  set('page',107);
  set('grade',7);
  expect([]);
  $('reset').click();
  expect(items);
  set('search',fish.id);
  set('page',8);
  expect([]);
  set('page',9);
  expect([fish]);
  inspect(fish);
  assert.equal($('reference').querySelector('a.original').getAttribute('href'),fish.base+'#page=14');
  set('page','');
  set('search',opener.id);
  inspect(opener);
  assert.match($('reference').textContent,/页序 162（未印码） · PDF 169/);
  assert.match($('reference').textContent,/第 163 页 · PDF 170/);
  assert.match($('reference').textContent,/第 174 页 · PDF 181/);
  set('page',172);
  expect([]);
  set('page',174);
  inspect(opener);
  set('page','');
  set('search',greedy.id+' PDF128');
  set('page',117);
  inspect(greedy);
  set('page',111);
  expect([]);
  set('page','');
  const unnumbered = items.find(r=>r.pages[0][0]===null);
  set('search',unnumbered.id+' PDF'+unnumbered.pages[0][1]);
  inspect(unnumbered);
  set('page',unnumbered.pages[0][1]);
  expect([]);
  set('page','');
  const cross = items.find(r=>r.book_grade===8 && r.low===12);
  set('search',cross.id);
  set('grade',8);
  expect([]);
  set('grade',12);
  inspect(cross);
  assert.match($('reference').textContent,/登记年级 高三　·　教材年级 8 年级/);
  $('reset').click();
  const key = Object.keys(tasks).find(k=>tasks[k].rules.length);
  const [code,section]=tasks[key].rules[0];
  const row = items.find(r=>r.questions.includes(key));
  set('search',row.id+' '+code.toUpperCase()+' '+section);
  expect([row]);
  assert.ok($('quiz').textContent.includes(section));
  set('search',clock.questions[0].toUpperCase()+' '+clock.id);
  expect([clock]);
  const multi=items.filter(r=>r.pages.length>1);
  set('search',multi[0].id);
  set('search','');
  $('multi').click();
  expect(multi);
  $('next').click();
  expect(multi,80);
  $('prev').click();
  expect(multi);
  set('activity','practice');
  expect(multi.filter(r=>r.questions.length));
  set('activity','read');
  expect(multi.filter(r=>!r.questions.length));
  $('multi').click();
  set('search',items.find(r=>!r.questions.length).id);
  set('search','');
  expect(items.filter(r=>!r.questions.length));
  $('multi').click();
  $('reset').click();
  assert.ok(!$('multi').checked);
  for (const k of ['subject','grade','book','page','search','activity']) assert.equal($(k).value,'');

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
console.log('R808 师生版已核对 1966 处登记、1596 个原页链接、1613 道题，含 17 道图题和 14 道数值题。');
