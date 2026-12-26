'use strict';
// Run with jsdom installed. Exercise the extracted document and its actual file:// script paths.
const assert = require('node:assert/strict');
const path = require('node:path');
const {mkdtempSync, rmSync} = require('node:fs');
const {tmpdir} = require('node:os');
const {execFileSync} = require('node:child_process');
const {pathToFileURL} = require('node:url');
const {JSDOM, VirtualConsole} = require('jsdom');

const dir = mkdtempSync(path.join(tmpdir(), 'knowhow-r744-'));
const zip = path.resolve(process.argv[2] || 'handoff/R744/Knowhow-R744-handoff.zip');
const offline = zip.endsWith('-offline.zip');

async function check(teacher) {
  const file = path.join(dir, teacher ? 'index.html' : 'student/练习.html');
  const errors = [], virtualConsole = new VirtualConsole();
  virtualConsole.on('jsdomError', e => errors.push(e));
  const start = teacher ? '#M1-0001/2' : '#/0';
  const dom = await JSDOM.fromFile(file, {
    resources: 'usable', runScripts: 'dangerously', virtualConsole,
    url: pathToFileURL(file).href + start,
  });
  const w = dom.window, doc = w.document;
  await new Promise(resolve => w.addEventListener('load', resolve, {once:true}));
  const $ = id => doc.getElementById(id);
  const one = s => doc.querySelector(s);
  const all = s => [...doc.querySelectorAll(s)];
  const hash = () => w.location.hash;
  const set = (id, value) => {
    $(id).value = value;
    $(id).dispatchEvent(new w.Event(id === 'query' ? 'input' : 'change'));
  };
  const mode = group => one('#groups [value='+group+']').click();
  const pick = () => one('#list [aria-current=true]').dataset.code;
  const role = n => all('.tabs button')[n].click();
  const keyboard = key => one('#list [aria-current=true]').dispatchEvent(
    new w.KeyboardEvent('keydown', {key, bubbles:true, cancelable:true}));
  assert.deepEqual(errors, []);
  assert.equal(Boolean(w.GUIDE), teacher);
  const {cards, questions} = w.PRACTICE;
  const route = (id, index) => {
    assert.equal(pick(), id);
    assert.equal(hash(), '#' + id + (index ? '/' + index : ''));
    const c = cards[id], other = c.peers && index ? cards[c.peers[index-1]] : c;
    const expected = index && c.compare ? c.compare : other.pair;
    assert.equal(Boolean(one('.activity')), Boolean(other.activity));
    if (other.activity) {
      assert.equal(one('.activity>p').textContent, other.activity);
      if (teacher) assert.equal(one('.activity details p').textContent,
        w.GUIDE.info[c.peers && index ? c.peers[index-1] : id].rubric);
    }
    const list = all('.exercise');
    assert.equal(list.length, expected.length);
    expected.forEach((ref, i) => {
      const q = questions[ref], el = list[i];
      assert.equal(el.querySelector('p').textContent, q.prompt);
      assert.equal(el.querySelectorAll('li').length, q.options?.length || 0);
      assert.equal(Boolean(el.querySelector('img')), Boolean(q.figure));
      if (q.audio) {
        const src = el.querySelector('audio').src;
        assert.equal(src, offline ? pathToFileURL(path.join(dir, 'student', q.audio)).href : w.MEDIA[q.audio]);
      }
      if (teacher) assert.equal(el.querySelector('strong').textContent, w.GUIDE.solutions[ref].answer);
      else assert.equal(one('details, #lesson a, #lesson strong'), null);
    });
  };
  route('M1-0001', teacher ? 2 : 0);
  $('next').click();
  route('M1-0021', 0);
  keyboard('ArrowUp');
  route('M1-0020', 0);
  keyboard('Home');
  route('M1-0001', 0);
  set('query', 'invalid-input');
  assert.equal(all('.exercise').length, 0);
  assert($('print').disabled);
  $('reset').click();
  const entries = Object.keys(cards).filter(k => cards[k].peers);
  for (let grade = 1; grade <= 9; grade++) {
    set('year', String(grade));
    for (const subject of ['数学','英语']) {
      set('subject',subject);
      const choices = entries.filter(id => cards[id].subject === subject && cards[id].grade === grade);
      const id = choices[0];
      assert.equal($('result').textContent, '共 ' + choices.length.toLocaleString('zh-CN') + ' 组');
      route(id,0);
      role(1); route(id,1);
      role(2); route(id,2);
      keyboard('End'); route(choices.at(-1),0);
    }
  }
  $('reset').click();
  for (const option of [...$('peer').options].slice(1)) {
    set('peer', option.value);
    assert.equal(cards[cards[pick()].peers[1]].subject, option.value);
    role(2);
    route(pick(),2);
  }
  $('reset').click();
  set('query', '追问');
  assert.equal($('result').textContent, '共 98 组');
  route(pick(), 0);
  $('reset').click();
  for (const id of ['M1-0038','E3-0003','E6-0493','E7-0058','M9-0015']) {
    set('query', id);
    route(id, 0);
    assert(one('.activity'));
  }
  for (const i of [1,2]) {
    const id = entries.find(c => cards[cards[c].peers[i-1]].activity);
    set('query', id);
    role(i);
    route(id,i);
    assert(one('.activity'));
  }
  mode('listen');
  assert.equal($('result').textContent, '共 793 题');
  for (const id of ['L0001','L0265','L0793']) {
    set('query', id.toLowerCase());
    route(id,0);
    const short = cards[id].pair[0];
    set('query', teacher ? w.GUIDE.solutions[short].id : short);
    route(id,0);
    assert.equal(all('audio').length, 1);
    if (!teacher) assert(!one('h1').textContent.match(/day|play/i));
  }
  if (teacher) {
    const target = w.GUIDE.info[pick()].target;
    one('#lesson details button').click();
    route(target,0);
  }
  mode('alt');
  assert.equal($('result').textContent, '共 21 组');
  set('query','V241');
  route('V241',0);
  if (teacher) assert(!one('#lesson').textContent.includes('二级 表16'));
  role(1); route('V241',1);
  if (teacher) assert(one('#lesson').textContent.includes('二级 表16'));
  for (const bad of ['#constructor','#M1-0001/2/extra','#V241/2','#L0794']) {
    w.location.hash = bad;
    w.dispatchEvent(new w.HashChangeEvent('hashchange'));
    assert.equal(hash(), bad === '#V241/2' ? '#V241' : '#M1-0001');
  }
  await new Promise(resolve => setTimeout(resolve,100));
  assert.deepEqual(errors, []);
  dom.window.close();
}
(async () => {
  try {
    const python = process.env.PYTHON || (process.platform === 'win32' ? 'python' : 'python3.13');
    execFileSync(python, ['-B', '-m', 'zipfile', '-e', zip, dir]);
    await check(true);
    await check(false);
    console.log('R744 UI OK · ' + (offline?'offline':'linked') + ' · 18 grade groups, 9 review subjects, audio, alternatives, keyboard and bookmarks');
  } finally {
    rmSync(dir, {recursive:true, force:true});
  }
})().catch(e=>{ console.error(e); process.exitCode = 1; });
