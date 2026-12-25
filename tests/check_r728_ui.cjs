'use strict';
// NODE_PATH="$PWD/target/r728-ui/node_modules" node tests/check_r728_ui.cjs
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const {readFileSync} = require('node:fs');
const path = require('node:path');
const {JSDOM} = require('jsdom');

const batch = path.resolve(__dirname, '../handoff/R728');
const archive = path.join(batch, 'Knowhow-R728-handoff.zip');
const teacher = 'teacher/备课.html', student = 'student/练习.html';

function openPage(name, id) {
  const html = execFileSync('python3.13', ['-B', '-c',
    'import sys, zipfile\nwith zipfile.ZipFile(sys.argv[1]) as z: sys.stdout.buffer.write(z.read(sys.argv[2]))',
    archive, name], {encoding:'utf8', maxBuffer:32*1024*1024});
  const template = name === teacher ? 'teacher' : name === student ? 'student' : 'pages';
  const [head, tail] = readFileSync(path.join(batch, template+'.html.in'),'utf8').split('<!--data-->');
  assert(html.startsWith(head) && html.endsWith(tail), name+' differs from the checked-in template');
  const text = html.slice(head.length, -tail.length);
  assert(!text.includes('<'), name+' contains unescaped data');
  // Assign the verified JSON directly to avoid tokenizing a 16 MB text node in jsdom.
  const w = new JSDOM(head+tail, {
    runScripts:'outside-only', url:'file:///R728/'+name+'#'+id
  }).window;
  const get = key => w.document.getElementById(key);
  const all = selector => [...w.document.querySelectorAll(selector)];
  const input = (node, value, event='input') => {
    node.value = value;
    node.dispatchEvent(new w.Event(event));
  };
  w.HTMLElement.prototype.scrollIntoView = () => {};
  w.HTMLMediaElement.prototype.pause = () => {};
  get('data').textContent = text;
  const scripts = all('script:not([type])');
  assert.equal(scripts.length,1);
  w.eval(scripts[0].textContent);
  return {w,get,all,input};
}

function links(card) {
  return [...card.querySelectorAll('a')].map(a => decodeURI(a.href));
}

function singlePrint(w, card) {
  let count = 0;
  w.print = () => {
    ++count;
    assert.equal(w.document.querySelectorAll('body.single article.chosen').length,1);
    assert(card.classList.contains('chosen'));
    assert(!card.querySelector('details:not([open])'));
    w.dispatchEvent(new w.Event('afterprint'));
  };
  card.querySelector('.actions button').click();
  assert.equal(count,1);
  assert(!w.document.querySelector('.single,.chosen,details[open]'));
}

function checkIndex(name,id,terms,negative,badges,hasLesson) {
  const {w,get,all,input} = openPage(name,id);
  const find = () => all('article').find(c => c.querySelector('.head .topic').textContent === id);
  assert.equal(get('query').value,id);
  assert.equal(all('article').length,1);
  const card = find();
  assert(card);
  for (const badge of badges) assert(card.querySelector('.head').textContent.includes(badge),badge);
  for (const file of [teacher,student]) {
    assert.equal(links(card).includes('file:///R728/'+file+'#'+id),hasLesson,file+' / '+id);
  }
  singlePrint(w,card);
  get('clear').click();
  assert.equal(all('article').length,10);
  for (const term of terms) {
    input(get('query'),term+' '+id);
    assert.equal(all('article').length,1,term+' / '+id);
    assert(find(),term);
  }
  input(get('query'),negative+' '+id);
  assert(!get('empty').hidden && !find(),negative);
  input(get('query'),id);
  get('only').click();
  assert.equal(Boolean(find()),hasLesson);
  w.close();
}

checkIndex('math-5.html','M5-0535',['PDF 103','PDF 文件第 103 页','PDF 文件页 103','第99页','教材页 99'],'第103页',
  ['教材页 99','PDF 文件页 103'],true);
checkIndex('english-9.html','E9-10174',['第135页 A3','图136','平台图 136','印刷页 135','国家平台第 136 图','第１３５页'],
  '第136页',['印刷页 135','平台图 136'],true);
checkIndex('english-3.html','E3-3628',['页序1','图 6'],'第1页',['页序 1','平台图 6'],false);

function checkStudent() {
  const {w,get,all,input} = openPage(student,'E9-10174');
  const check = (id,n) => {
    assert.equal(all('article').length,1);
    assert.equal(all('article.selected')[0].id,id);
    assert.equal(all('article section').length,n);
  };
  check('E9-10174',2);
  get('bank').click();
  check('E9-10174',4);
  input(get('search'),'NM5-0535A');
  check('M5-0535',2);
  assert.equal(all('article h2')[0].textContent,'根据要回答的问题选择统计图');
  input(get('search'),'q0001');
  check('E1-0001',2);
  assert.equal(get('bank').getAttribute('aria-pressed'),'true');
  assert.equal(all('audio')[0].src,'file:///R728/student/audio/Q0001.wav');
  const data = JSON.parse(get('data').textContent);
  for (const q of Object.values(data.questions)) {
    for (const key of ['answer','correct','feedback']) assert(!Object.hasOwn(q,key),key);
  }
  const largest = data.rows.find(r => r.bank.length === 6);
  input(get('search'),largest.id);
  check(largest.id,6);
  get('new').click();
  get('filters').reset();
  assert.equal(all('article').length,4);
  get('next').click();
  const second = all('article')[1];
  second.querySelector('input[type=radio]').click();
  get('sheet').click();
  let prints = 0;
  w.print = () => {
    ++prints;
    assert.equal(all('#cards.sheet article.selected').length,1);
    assert.equal(all('article.selected')[0],second);
    assert(get('print').textContent.includes(second.id));
  };
  get('print').click();
  assert.equal(prints,1);
  input(get('search'),'no-such-exercise');
  assert(get('print').disabled);
  w.close();
}

function checkTeacher() {
  const {w,get,all,input} = openPage(teacher,'E1-0001');
  assert.equal(all('article').length,1);
  assert.equal(all('audio')[0].src,'file:///R728/student/audio/Q0001.wav');
  assert(links(get('E1-0001')).includes('file:///R728/student/练习.html#E1-0001'));
  assert(links(get('E1-0001')).includes('file:///R728/english-1.html#E1-0001'));
  const memo = '曾说"Me"\n需提示,重说';
  assert(get('download').disabled);
  input(all('textarea')[0],'  =2+2');
  input(all('textarea')[1],memo);
  get('reset').click();
  assert.equal(all('article').length,5);
  get('more').click();
  get('prev').click();
  assert.equal(all('textarea')[1].value,memo);
  input(get('subject'),'数学','change');
  input(get('grade'),'5','change');
  const row = JSON.parse(get('data').textContent).rows.find(r => r.id==='M5-0535');
  const card = get(row.id);
  assert.notEqual(row.anchor,row.topic);
  assert(links(card).includes('file:///R728/math-5.html#M5-0535'));
  for (const text of [row.lesson,row.topic,row.title,row.anchor,row.anchorTitle]) {
    assert(card.textContent.includes(text),text);
  }
  for (const [,url] of row.extra) assert(links(card).includes(url));
  input(card.querySelectorAll('textarea')[1],'\t@cmd');
  assert(card.querySelectorAll('.paper')[1].textContent.includes('@cmd'));
  singlePrint(w,card);

  let csv = '', name = '';
  w.Blob = class { constructor(parts) { csv = parts.join(''); } };
  w.URL.createObjectURL = () => 'blob:csv';
  w.HTMLAnchorElement.prototype.click = function() { name = this.download; };
  get('download').click();
  assert(name.endsWith('.csv'));
  assert(csv.startsWith('\uFEFF'));
  assert(csv.includes('"\'  =2+2"'));
  assert(csv.includes('"曾说""Me""\n需提示,重说"'));
  assert(csv.includes('"\'\t@cmd"'));
  assert(csv.includes('"E1-0001"') && csv.includes('"M5-0535"') && !csv.includes('"E1-0002"'));
  get('reset').click();
  input(get('query'),'#E9-10174');
  assert.equal(all('article').length,1);
  assert.equal(get('E9-10174').querySelectorAll('details section').length,4);
  w.close();
}

checkStudent();
checkTeacher();
console.log('R728 UI OK: 3 textbook indexes, student and teacher, print and CSV.');
