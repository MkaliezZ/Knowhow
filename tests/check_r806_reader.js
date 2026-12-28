// Use the shipped reader as-is. R806_PACK may point at a preview folder or handoff ZIP.
'use strict';
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const {existsSync, readFileSync, statSync} = require('node:fs');
const {join} = require('node:path');
const {runInContext} = require('node:vm');
const {JSDOM, VirtualConsole} = require('jsdom');

const here = join(__dirname, '..', 'handoff', 'R806');
const path = process.env.R806_PACK || here;
const names = ['index.html', 'teacher.html', 'reader.css', 'reader.js', 'data.js', 'keys.js'];
function readFiles() {
  if (statSync(path).isDirectory() && existsSync(join(path, 'index.html'))) {
    return Object.fromEntries(names.map(name => [name, readFileSync(join(path, name), 'utf8')]));
  }
  const zip = statSync(path).isDirectory() ? join(path, 'Knowhow-R806-handoff.zip') : path;
  return JSON.parse(execFileSync(process.env.PYTHON || 'python3', ['-B', '-X', 'utf8', '-c', `
import json,sys,zipfile
with zipfile.ZipFile(sys.argv[1]) as z:
    print(json.dumps({k:z.read(k).decode() for k in sys.argv[2:]},ensure_ascii=False))
`,zip,...names], {encoding:'utf8', maxBuffer: 16*1024*1024}));
}
const files = readFiles();
const {books, items, tasks} = JSON.parse(files['data.js'].replace(/^const catalog=/,'').replace(/;\s*$/,''));
const keys = JSON.parse(files['keys.js'].replace(/^const answers=/,'').replace(/;\s*$/,''));
const ids = a => a.map(r => r.id);
const sequence = n => Array.from({length:n}, (_,i) => String(i+1));
const unique = entries => [...new Set(entries)];
const guide = g => books.find(b => b.grade===g);
const indexed = new Map();
for (const r of items) {
  const page = r.grade + '/' + r.image;
  if (!indexed.has(page)) indexed.set(page, []);
  indexed.get(page).push(r);
  assert.equal(guide(r.grade).printed[r.image - 1], r.printed, r.id);
  assert.ok(r.scan.endsWith('/'+r.image+'.jpg'));
}
assert.deepEqual(Object.keys(tasks).sort(), unique(items.flatMap(r => r.questions)).sort());
assert.deepEqual(Object.keys(tasks).sort(), Object.keys(keys).sort());
assert.match(files['reader.css'], /@media print\s*\{[^}]*#controls[^}]*aside[^}]*display:\s*none/);
if (!process.env.R806_PACK) {
  // Several platform hosts serve the same volume and image.
  assert.equal(unique(items.map(r=>r.scan)).length,512);
  assert.equal(indexed.size, 479);
  for (const rows of indexed.values()) {
    assert.equal(unique(rows.map(r=>new URL(r.scan).pathname)).length, 1);
  }
  assert.equal(Object.keys(tasks).length, 635);
  assert.deepEqual(ids(items), sequence(992).map(n => 'G' + n.padStart(3,'0')));
  assert.deepEqual(books.map(b => b.printed.length), [87,81,127,124,171,146,146,155,180]);
  assert.deepEqual(books.map(b => b.lessons.length), [18,20,30,30,30,34,30,30,30]);
}
function replay(teacher) {
  const name = teacher ? 'teacher.html' : 'index.html';
  const errors = [], seen = new Set();
  const logger = new VirtualConsole();
  logger.on('jsdomError', err => errors.push(err.message));
  const dom = new JSDOM(files[name], {url:'file:///R806/'+name, runScripts:'outside-only', virtualConsole:logger});
  const win = dom.window, ctx = dom.getInternalVMContext(), doc = win.document;
  const $ = id => doc.getElementById(id);
  const all = (selector, node=doc) => [...node.querySelectorAll(selector)];
  const hrefs = node => all('a', node).map(a => a.getAttribute('href'));
  const values = id => Array.from($(id).options, o=>o.value);
  let prints = 0;
  win.print = () => { prints++; };
  function set(id, value) {
    const el = $(id);
    el.value = String(value);
    assert.equal(el.value, String(value), id+' '+value);
    el.dispatchEvent(new win.Event(id==='search' ? 'input' : 'change', {bubbles:true}));
    assert.deepEqual(errors, []);
  }
  function page(p) {
    $('printed').value = String(p);
    $('jump').click();
    assert.deepEqual(errors, []);
  }
  const scripts = [...doc.scripts].map(s=>s.getAttribute('src'));
  assert.deepEqual(scripts,teacher ? ['data.js','keys.js','reader.js'] : ['data.js','reader.js']);
  assert.ok(doc.title.includes(teacher?'教师版':'学生版'));
  assert.equal(doc.querySelector('link[rel=stylesheet]').getAttribute('href'), 'reader.css');
  for (const script of scripts) runInContext(files[script], ctx, {filename:script});
  assert.equal(runInContext('typeof answers',ctx),teacher?'object':'undefined');
  assert.deepEqual(errors, []);
  function checkQuestion(box, key, i) {
    seen.add(key);
    const q = tasks[key], a = keys[key];
    assert.equal(box.querySelector('h3').textContent, q.prompt, key);
    assert.equal(q.transfer, !!i, key);
    assert.equal(box.querySelector('details p').textContent, q.hint, key);
    assert.deepEqual(hrefs(box), q.rules.flatMap(r=>r[2].map(ref=>ref[2])), key);
    for (const [,section] of q.rules) assert.ok(box.textContent.includes(section), key);
    assert.equal(box.textContent.includes('库内未登记本题的直接课标对应。'),
                 teacher && !q.rules.length, key);
    assert.equal(!!box.querySelector('svg'), !!q.figure, key);
    if (q.figure) {
      assert.equal(box.querySelector('figcaption').textContent, q.figure.caption);
      assert.equal(box.querySelector('svg').children.length, q.figure.marks.length);
      assert.doesNotMatch(box.querySelector('svg').outerHTML, /NaN|undefined/);
    }
    const letter = j=>String.fromCharCode(65+j)+'. ';
    if (q.type==='choice') {
      assert.deepEqual(all('label',box).map(l=>l.textContent.trim()),q.options.map((s,j)=>letter(j)+s), key);
      assert.deepEqual(all('input',box).map(el=>[el.name,el.value,el.checked]),
                       q.options.map((_,j)=>['q'+i, String(j), false]), key);
    } else {
      assert.equal(q.type, 'number');
      const input = box.querySelector('input[type=text]');
      assert.equal(input.value,'');
      if (q.unit) assert.ok(input.placeholder.includes(q.unit), key);
    }
    const answer = box.querySelector('.answer');
    assert.equal(!!answer,teacher,key);
    if (teacher) {
      const text = q.type==='choice' ? letter(a.correct)+q.options[a.correct] : a.value+(q.unit?' '+q.unit:'');
      assert.equal(answer.querySelector('b').textContent, '答案　'+text, key);
      assert.equal(answer.querySelector('p').textContent, a.feedback);
      assert.equal(answer.querySelector('small').textContent, key);
    } else {
      assert.ok(!box.textContent.includes(key) && !box.textContent.includes(a.feedback), key);
    }
  }

  function assertSource(b, image, r) {
    const src = $('source'), p = b.printed[image-1], k = b.grade+'/'+image;
    const lesson = r ? b.lessons[r.lesson-1] : b.lessons.find(d=>d.image===image);
    const extra = b.extra['术语'] && p>=b.extra['术语'];
    assert.equal($('grade').value, String(b.grade), k);
    assert.equal($('lesson').value, lesson ? String(lesson.number) : extra ? '0' : '', k);
    assert.equal($('image').value, String(image), k);
    assert.equal($('printed').value, String(p ?? ''), k);
    assert.equal($('prev').disabled, image===1);
    assert.equal($('next').disabled, image===b.printed.length);
    const position = '第 '+image+' 图 · '+(p===null ? '无印刷页码' : '印刷第 '+p+' 页');
    assert.equal(src.querySelector('h3').textContent, position);
    if (b.exceptions[image]) assert.ok(src.textContent.includes(b.exceptions[image]), k);
    const scan = i=>b.prefix+i+'.jpg';
    const links = [r ? r.scan : scan(image)];
    // A resource for another edition, even with matching printed pages, must not appear here.
    if (lesson) {
      if (image!==lesson.image) links.push(scan(lesson.image));
      if (lesson.ppt) {
        links.push(lesson.ppt);
        assert.ok(src.textContent.includes('课件 PPTX · '+lesson.slides+' 张'), k);
      }
      if (lesson.pdf) links.push(lesson.pdf);
      assert.ok(src.textContent.includes(lesson.heading), k);
    } else if (b.toc.includes(image)) {
      links.push(...b.toc.filter(i=>i!==image).map(scan));
    }
    assert.deepEqual(hrefs(src), links, k);
    assert.ok(all('a',src).every(a=>a.target==='_blank' && a.rel.includes('noopener')));
  }

  function inspect(r) {
    const ref = $('reference'), has = !!r.questions.length;
    assert.equal($('pick').value,r.id);
    assertSource(guide(r.grade),r.image,r);
    assert.equal(ref.querySelector('h2').textContent,r.title,r.id);
    assert.ok([r.id,r.chapter,r.location].every(s=>ref.textContent.includes(s)),r.id);
    assert.equal(ref.textContent.includes('知识点主年级为 '+r.topic_grade+' 年级'), r.topic_grade!==r.grade, r.id);
    assert.equal(ref.textContent.includes('未配题'),!has,r.id);
    assert.equal($('controls').hidden,!has,r.id);
    const boxes = all('.question',$('quiz'));
    assert.equal(boxes.length,r.questions.length,r.id);
    boxes.forEach((box,i)=>checkQuestion(box,r.questions[i],i));
  }

  function onPage(b,i) {
    const rows = indexed.get(b.grade+'/'+i) || [];
    assert.deepEqual(values('pick'), ids(rows));
    assert.equal($('list').hidden,!rows.length);
    assert.equal($('search').value,'');
    const selected = rows.find(r=>r.questions.length) || rows[0];
    assertSource(b,i,selected);
    if (!selected) {
      assert.equal($('quiz').childElementCount,0);
      assert.ok($('controls').hidden);
    } else assert.equal($('pick').value,selected.id);
  }
  function writeAndClear(r) {
    const fields = all('.question',$('quiz')).map(box=>box.querySelector('input'));
    fields.forEach((field,i)=>{
      if (field.type==='radio') field.click();
      else field.value=String(keys[r.questions[i]].value);
    });
    const before = prints;
    $('print').click();
    assert.equal(prints,before+1);
    fields.forEach((el,i)=>assert.ok(el.type==='radio' ? el.checked : el.value===String(keys[r.questions[i]].value)));
    $('clear').click();
    inspect(r);
  }

  assert.deepEqual(values('grade'), books.map(b=>String(b.grade)));
  const initial = items.find(r=>r.grade===9 && r.printed===97 && r.questions.length);
  if (initial) inspect(initial);
  for (const b of books) {
    set('grade',b.grade);
    onPage(b,b.toc[0]);
    assert.deepEqual(values('lesson'), ['',...sequence(b.lessons.length),...(b.extra['术语'] ? ['0'] : [])]);
    assert.deepEqual(values('image'),sequence(b.printed.length));
    for (const d of b.lessons) {
      set('lesson',d.number);
      onPage(b,d.image);
      const first = $('reference').querySelector('button');
      if (first) {
        first.click();
        assert.equal(Number($('lesson').value), d.number);
        assert.ok($('pick').value);
      }
    }
    if (b.extra['术语']) {
      set('lesson','0');
      onPage(b,b.printed.indexOf(b.extra['术语'])+1);
    }
    set('image',1);
    onPage(b,1);
    $('next').click();
    onPage(b,2);
    $('prev').click();
    onPage(b,1);
    set('image',b.printed.length);
    onPage(b,b.printed.length);
    $('toc').click();
    onPage(b,b.toc[0]);

    // Include unregistered pages so turning a page never leaves an old question visible.
    for (const [j,p] of b.printed.entries()) {
      const rows = indexed.get(b.grade+'/'+(j+1));
      if (!rows) {
        set('image',j+1);
        onPage(b,j+1);
        continue;
      }
      page(p);
      onPage(b,j+1);
      for (const r of rows) {
        set('pick',r.id);
        inspect(r);
        if (r.questions.some(q=>tasks[q].type==='number')) writeAndClear(r);
      }
    }
  }
  assert.deepEqual([...seen].sort(),Object.keys(tasks).sort());
  if (guide(6)) {
    set('grade',6);
    page(6);
    assert.deepEqual(all('#hits button').map(b=>b.textContent),['第 7 图','第 8 图']);
    all('#hits button')[1].click();
    onPage(guide(6),8);
    assert.equal(all('#hits button').length,2);
    page(7);
    assert.match($('hits').textContent,/未见/);
    assert.equal($('image').value,'8');
    assert.equal(all('#hits button').length,0);
    $('printed').value='8';
    $('printed').dispatchEvent(new win.KeyboardEvent('keydown',{key:'Enter',bubbles:true}));
    onPage(guide(6),9);
    assert.equal($('hits').textContent,'');
  }
  if (guide(6) && guide(9)) {
    set('search','数据');
    const results = new Set(values('pick'));
    const another = items.find(r=>results.has(r.id) && r.grade!==Number($('grade').value) && r.questions.length);
    assert.ok(another,'跨册检索需返回多个年级的可练登记');
    set('pick',another.id);
    inspect(another);
    assert.equal($('search').value,'数据');
    assert.equal(values('pick').length,results.size);
    const rows=items.filter(r=>r.grade===9 && r.lesson===20);
    for (const text of ['会思考的推理模型','会“思考”的推理模型','会”思考“的推理模型']) {
      set('search',text);
      assert.deepEqual(values('pick'),ids(rows));
      inspect(rows.find(r=>r.questions.length));
      assert.ok($('source').textContent.includes(guide(9).lessons[19].name));
    }
  }

  const practiced = items.find(r=>r.questions.length && r.grade!==Number($('grade').value));
  if (practiced) {
    set('search',practiced.id.toLowerCase()+' '+practiced.questions[1].toUpperCase());
    assert.deepEqual(values('pick'),[practiced.id]);
    inspect(practiced);
    writeAndClear(practiced);
    $('reset').click();
    onPage(guide(practiced.grade),practiced.image);
  }
  const mobile = items.filter(r=>r.topic_grade===12 && r.grade===7 && r.image===131);
  if (mobile.length) {
    set('search',mobile[0].topic);
    assert.deepEqual(values('pick'),ids(mobile));
    const practice=mobile.find(r=>r.questions.length);
    inspect(practice);
    $('quiz').querySelector('input[type=radio]').click();
    set('pick',mobile.find(r=>!r.questions.length).id);
    assert.equal($('quiz').childElementCount,0);
    set('pick',practice.id);
    inspect(practice);
  }
  set('search','G9999_NoSuchLesson');
  assert.equal($('pick').length,0);
  assert.equal($('quiz').childElementCount,0);
  assert.ok($('list').hidden && $('controls').hidden);
  assert.match($('reference').textContent,/没有匹配/);
  $('reset').click();
  assert.equal($('search').value,'');
  assert.deepEqual(errors,[]);
  console.log(name, books.length+' books, '+items.length+' entries, '+seen.size+' questions, '+prints+' print checks');
  win.close();
}
replay(false);
replay(true);
