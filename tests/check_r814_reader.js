// Run the single-file teacher reader exactly as packaged. No remote assets are requested.
'use strict';
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const {join} = require('node:path');
const {runInContext} = require('node:vm');
const {JSDOM, VirtualConsole} = require('jsdom');

const zip = join(__dirname, '..', 'handoff', 'R814', 'Knowhow-R814.zip');
const html = execFileSync(process.env.PYTHON || 'python3', ['-B', '-c', `
import sys, zipfile
with zipfile.ZipFile(sys.argv[1]) as archive:
    if archive.namelist() != ['index.html']:
        raise ValueError('The teacher pack must contain only index.html')
    sys.stdout.buffer.write(archive.read('index.html'))
`, zip], {encoding: 'utf8', maxBuffer: 8 * 1024 * 1024});
const errors = [];
const log = new VirtualConsole();
log.on('jsdomError', err => errors.push(err.message));
const dom = new JSDOM(html, {url:'file:///R814/index.html', runScripts:'outside-only', virtualConsole:log});
const doc = dom.window.document;
const $ = id => doc.getElementById(id);
const all = selector => [...doc.querySelectorAll(selector)];
const values = key => Array.from($(key).options, o => o.value);
function change(id, value) {
  $(id).value = value;
  $(id).dispatchEvent(new dom.window.Event(id === 'find' ? 'input' : 'change', {bubbles:true}));
}

function detail(item) {
  assert.equal($('title').textContent, item.title);
  assert.equal($('identity').textContent, [item.id, item.subject, item.grade + ' 年级'].join(' · '));
  assert.equal($('state').textContent, item.status);
  assert.equal($('summary').textContent, item.summary);
  assert.ok($('scope').textContent.trim());
  if (item.status === '整项待核') assert.match($('heading').textContent, /待核/);
  if (item.status === '网页无固定页码') assert.match($('scope').textContent, /没有固定页码/);
  if (item.status === '按书中页序') assert.match($('scope').textContent, /相邻/);
  const pages = all('#pages li');
  assert.equal(pages.length, item.pages.length, item.id);
  assert.equal(all('a').length, pages.length);
  for (const [n, page] of item.pages.entries()) {
    const link = pages[n].querySelector('a');
    assert.equal(link.textContent, page.label, item.id);
    assert.equal(link.getAttribute('href'), page.url);
    assert.ok(['https:', 'http:'].includes(link.protocol));
    assert.equal(link.target, '_blank');
    assert.ok(link.relList.contains('noopener') && link.relList.contains('noreferrer'));
    assert.equal(pages[n].querySelector('p')?.textContent || '', page.note || '');
  }
  assert.equal($('teaching').hidden, !item.links.length);
  const examples = all('#examples details');
  assert.equal(examples.length, item.links.length);
  for (const [n, link] of item.links.entries()) {
    const row = examples[n], summary = row.querySelector('summary');
    assert.equal(row.open, false);
    assert.equal(summary.querySelector('.from').textContent, link.from);
    assert.equal(summary.querySelector('.arrow').textContent, '→');
    assert.equal(summary.querySelector('.to').textContent, link.to);
    assert.equal(summary.querySelector('.badge:not(.destination)').textContent,
      {required:'本题必需', helpful:'辅助理解'}[link.strength]);
    const label = summary.querySelector('.destination');
    assert.equal(!!label, !!link.targetGrade);
    if (label) assert.ok(label.textContent.endsWith(link.targetSubject));
    summary.click();
    assert.equal(row.open, true);
    assert.deepEqual([...row.querySelectorAll('p span')].map(n => n.textContent), [link.prompt, link.reason]);
    summary.click();
    assert.equal(row.open, false);
  }
}

function results(expected, inspect = false) {
  assert.equal($('empty').hidden, !!expected.length);
  assert.equal(doc.querySelector('.layout').hidden, !expected.length);
  assert.match($('count').textContent, new RegExp('找到 ' + expected.length + ' 项'));
  if (!expected.length) {
    assert.equal($('list').children.length, 0);
    return;
  }
  const ids = [];
  assert.ok($('prev').disabled);
  do {
    const buttons = all('#list button');
    assert.ok(buttons.length && buttons.length <= 6);
    assert.equal(buttons[0].getAttribute('aria-current'), 'true');
    for (const button of buttons) {
      const row = expected[ids.length];
      assert.equal(button.dataset.id, row.id);
      assert.equal(button.querySelector('strong').textContent, row.title);
      ids.push(row.id);
      if (inspect) {
        button.click();
        assert.deepEqual(all('#list [aria-current="true"]'), [button]);
        detail(row);
      }
    }
    if ($('next').disabled) break;
    assert.ok(ids.length < expected.length);
    $('next').click();
  } while (true);
  assert.deepEqual(ids, expected.map(r => r.id));
}

try {
  assert.match(doc.title, /教师/);
  assert.doesNotMatch(html, /@@DATA@@/);
  assert.equal(doc.scripts.length, 1);
  assert.equal(doc.querySelector('[src],link[rel=stylesheet],iframe'), null);
  const context = dom.getInternalVMContext();
  runInContext(doc.scripts[0].textContent, context);
  const items = JSON.parse(runInContext('JSON.stringify(items)', context));
  assert.equal(new Set(items.map(r => r.id)).size, 107);
  assert.deepEqual([items.length, items.filter(r => r.subject === '英语').length,
    items.filter(r => r.subject === '数学').length], [107, 20, 1]);
  const priority = items.filter(r => r.id.startsWith('V'));
  assert.equal(priority.length, 21);
  const bearing = items.find(r => r.title === '换算磁方位与真方位并用往返观测复核');
  const map = bearing.links.filter(link => link.from === '用指向标解读旋转后的地图');
  assert.equal(map.length, 1);
  assert.equal(map[0].strength, 'helpful');
  assert.match(map[0].prompt, /真方位 25 度/);
  assert.match(map[0].reason, /25° 加 180° 得 205°/);
  for (const r of priority) {
    assert.equal(r.links.length, r.id === 'V227' ? 1 : 2);
    assert.equal(r.links[0].to, r.title);
    assert.equal(r.links[0].strength, 'helpful');
    if (r.links.length === 2) {
      const [, next] = r.links;
      assert.equal(next.from, r.title);
      assert.equal(next.strength, 'helpful');
      assert.ok(next.targetGrade >= +r.grade && next.targetSubject);
    }
    assert.equal(r.status, r.id === 'V109' ? '网页无固定页码' : '整项待核');
  }
  assert.deepEqual(priority.filter(r => r.pages.some(p => p.label.includes('部分步骤'))).map(r => r.id),
    ['V226','V227','V235','V238']);
  assert.match($('title').textContent, /单摆/);
  detail(items[0]);
  results(items, true);
  $('prev').click();
  assert.equal($('next').disabled, false);
  for (const field of ['subject', 'status']) {
    assert.deepEqual(values(field), ['', ...new Set(items.map(row => row[field]))]);
  }
  for (const subject of values('subject')) {
    change('subject', subject);
    for (const status of values('status')) {
      change('status', status);
      results(items.filter(r => (!subject || r.subject === subject) && (!status || r.status === status)));
    }
  }
  const reset = () => doc.querySelector('button[type=reset]').click();
  reset();
  for (const id of ['V109', 'V224', 'K001']) {
    change('find', id.toLowerCase());
    results(items.filter(r => r.id === id), true);
  }
  for (const query of ['单摆', '图2.4-4', '48页']) {
    change('find', query);
    assert.ok(all('#list button').some(b => b.dataset.id === items[0].id), query);
  }
  change('find', '延伸至高三化学');
  results(priority.filter(r => r.id === 'V236'), true);
  assert.match($('examples').textContent, /再次受力/);
  change('find', '单摆');
  change('subject', '英语');
  results([]);
  change('find', '没有这项查证 84757931');
  results([]);
  reset();
  assert.deepEqual(['find','subject','status'].map(id => $(id).value), ['', '', '']);
  detail(items[0]);
  assert.deepEqual(errors, []);
  console.log('R814 teacher UI OK', items.length, 'tasks,', items.flatMap(i => i.pages).length,
    'references,', items.flatMap(i => i.links).length, 'example placements');
} finally {
  dom.window.close();
}
