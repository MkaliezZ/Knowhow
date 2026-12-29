// Run against a fresh jenny-knowledge server. The browser fetches only local app resources.
// Use --field to check the R814 field readings instead of the R813 open readings.
'use strict';
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const { once } = require('node:events');
const { mkdtempSync, readFileSync, rmSync } = require('node:fs');
const { createServer } = require('node:net');
const { tmpdir } = require('node:os');
const { join, resolve } = require('node:path');
const { setTimeout: delay } = require('node:timers/promises');
const { parseArgs } = require('node:util');
const { JSDOM } = require('jsdom');

const { values: {field}, positionals } = parseArgs({
  options: {field: {type: 'boolean'}}, allowPositionals: true,
});
const root = resolve(__dirname, '..');
const read = name => JSON.parse(readFileSync(join(root, 'content', name + '.json'), 'utf8'));
function request(t, e) {
  return {topic: t.id, grade: e.grade ?? t.grade, edition: e.name, volume: e.volume, unit: e.unit, chapter: e.chapter,
    reference: e.reference, diagnostic_questions: e.diagnostic_questions};
}

function expected() {
  const open = read('textbooks/open-readings');
  const index = field ? read('textbooks/field-readings') : open;
  const rows = [], bank = new Map();
  const counts = field ? {geography: [54, 23], biology: [31, 14], science: [2, 2]}
    : {geography: [52, 24], chemistry: [8, 4]};
  for (const [stem, expectedCounts] of Object.entries(counts)) {
    const pack = read('subjects/' + stem);
    const totals = [0, 0];
    for (const q of pack.questions) if (index[q.topic] && !q.preview) bank.set(q.id, q);
    for (const t of pack.topics) {
      if (!index[t.id]) continue;
      const entries = {};
      for (const [key, {previous, subject, ...span}] of Object.entries(index[t.id])) {
        assert.equal(subject, t.subject);
        assert.deepEqual(previous, t.editions[key], t.id + ':' + key);
        if (!field) assert.equal(previous.grade, 12);
        if (stem === 'science') assert.ok([5, 6].includes(previous.grade ?? t.grade));
        totals[previous.diagnostic_questions?.length ? 0 : 1]++;
        entries[key] = span;
      }
      rows.push({t, entries, siblings: field ? open[t.id] : undefined});
    }
    assert.deepEqual(totals, expectedCounts, stem);
  }
  assert.equal(rows.length, Object.keys(index).length);
  if (field) assert.equal(rows.length, 50);
  return {rows, bank};
}

function links(parent, e, span, picker = false) {
  const original = [...parent.querySelectorAll('a')].filter(a => !a.closest('.book-span'));
  for (const url of picker ? [e.reference] : [e.reference, e.reader].filter(Boolean)) {
    assert.ok(original.some(a => a.getAttribute('href') === url), url);
  }
  const row = parent.querySelector('.book-span');
  assert.ok(row, e.reference);
  if (span.book_grade) assert.ok(row.textContent.includes('原书 ' + span.book_grade + ' 年级'));
  if (span.note) assert.ok(row.textContent.includes(span.note), e.reference);
  assert.equal(parent.querySelectorAll('.book-span').length, 1);
  assert.equal(span.labels.length, span.pages.length, e.reference);
  const labels = row.querySelectorAll('strong, a');
  assert.equal(labels.length, span.pages.length);
  span.pages.forEach(([printed, pdf], j) => {
    const label = labels[j], url = span.base + '#page=' + pdf;
    const text = printed == null ? '未印页码' : '书中第 ' + printed + ' 页';
    assert.ok(span.labels[j].trim(), e.reference);
    assert.equal(label.textContent, span.labels[j] + ' · ' + text + '（PDF ' + pdf + '）', url);
    if (url === e.reference || (!picker && url === e.reader)) {
      assert.equal(label.tagName, 'STRONG');
    } else {
      assert.equal(label.getAttribute('href'), url);
      assert.equal(label.target, '_blank');
      assert.ok(label.relList.contains('noopener') && label.relList.contains('noreferrer'));
      assert.equal(label.referrerPolicy, 'no-referrer');
    }
  });
}

function bookName(t, entry) {
  return [(entry.grade ?? t.grade) + ' 年级', entry.band ?? t.band, entry.name, entry.volume].join(' · ');
}

function checkSelection(box, t, entry, span, active) {
  assert.ok(box && !box.closest('[hidden]'), t.id);
  const [book, page] = box.querySelectorAll('select');
  assert.equal(book.value, bookName(t, entry));
  // The picker groups chapter aliases by URL and question pair. A deep link
  // must retain the exact chapter requested even when the group has one row.
  const distinct = new Set(active.map(i => t.editions[i])
    .filter(e => bookName(t, e) === book.value)
    .map(e => JSON.stringify([e.reference, [...e.diagnostic_questions].sort()])));
  assert.equal([...page.options].filter(o => o.value).length, distinct.size, t.id);
  assert.notEqual(page.value, '', t.id);
  assert.equal(page.options[page.selectedIndex].textContent, entry.chapter + ' · ' + entry.location);
  links(box.querySelector('.meta'), entry, span, true);
  const start = box.querySelector('button.primary');
  assert.ok(!start.disabled && !start.hidden, t.id);
  start.click();
}

async function check(base, data) {
  const get = async path => {
    const r = await fetch(base + path);
    assert.ok(r.ok, path);
    return r.text();
  };
  const {window: w} = new JSDOM(await get('/'), {url: base, runScripts: 'outside-only'});
  const doc = w.document, card = doc.querySelector('#detail');
  const grade = doc.querySelector('#filters [name=grade]');
  let detail, posted;
  const sessions = new Set();
  let readings = 0, references = 0;
  w.HTMLCanvasElement.prototype.getContext = () => ({
    setLineDash() {}, beginPath() {}, moveTo() {}, bezierCurveTo() {}, stroke() {},
    lineTo() {}, strokeRect() {}, arc() {}, fill() {}, fillText() {},
  });
  w.fetch = async (path, options) => {
    assert.ok(path.startsWith('/api/'), path);
    const r = await fetch(base + path, options);
    assert.ok(r.ok, path);
    if (/^\/api\/topics\/[^/?]+$/.test(path)) detail = await r.clone().json();
    if (options?.method === 'POST' && path.endsWith('/diagnoses')) {
      assert.equal(posted, null, 'duplicate diagnosis POST');
      posted = {path, body: JSON.parse(options.body), session: await r.clone().json()};
    }
    return r;
  };
  try {
    const js = await get('/app.js');
    assert.equal(js, readFileSync(join(root, 'ui/app.js'), 'utf8'), 'rebuild after editing ui/app.js');
    w.eval(js);
    const deadline = Date.now() + 30000;
    while (grade.options.length < 13 && Date.now() < deadline) await delay(50);
    assert.equal(grade.options.length, 13);
    doc.querySelector('#depth').value = '1';
    for (const {t, entries, siblings} of data.rows) {
      await w.select(t.id);
      assert.equal(detail.topic.id, t.id);
      const sources = [...card.querySelectorAll(':scope > p.source')].slice(1);
      assert.equal(sources.length, t.editions.length, t.id);
      // Adding an R814 edition must preserve the R813 pages on the same topic.
      for (const [key, {previous, subject, ...span}] of Object.entries(siblings ?? {})) {
        assert.equal(subject, t.subject);
        assert.ok(!Object.hasOwn(entries, key), t.id + ':' + key);
        assert.deepEqual(detail.book_spans[key], span, t.id + ':' + key);
        links(sources[key], previous, span);
      }
      const active = [];
      for (const [key, span] of Object.entries(entries)) {
        const entry = t.editions[key], label = t.id + ':' + key;
        assert.deepEqual(detail.topic.editions[key], entry, label);
        assert.deepEqual(detail.book_spans[key], span, label);
        assert.ok(!detail.practice_sections.includes(Number(key)), label);
        links(sources[key], entry, span);
        references += span.pages.length;
        if (entry.diagnostic_questions?.length) active.push(Number(key));
      }
      assert.deepEqual(detail.practice_pages.filter(i => Object.hasOwn(entries, i)), active, t.id);
      for (const [key, span] of Object.entries(entries)) {
        const entry = t.editions[key], label = t.id + ':' + key;
        const ids = entry.diagnostic_questions || [];
        const pick = w.practiceKey('page', {...entry, diagnostic_questions: ids}, entry.grade ?? t.grade);
        await w.select(t.id, true, pick);
        const box = card.querySelector('.page-picker:not(.curriculum-picker)');
        if (!ids.length) {
          assert.equal(box, null, label);
          assert.match(card.textContent, /练习链接与当前教材记录不符/, label);
          readings++;
          continue;
        }
        checkSelection(box, t, entry, span, detail.practice_pages);
        const quiz = doc.querySelector('#quiz');
        assert.ok(quiz.querySelector('.meta').textContent.includes(entry.location), label);
        posted = null;
        quiz.querySelector('.actions button.primary').click();
        const limit = Date.now() + 15000;
        while (!quiz.querySelector('form') && Date.now() < limit) {
          assert.ok(doc.querySelector('#notice').hidden, doc.querySelector('#notice').textContent);
          await delay(10);
        }
        assert.ok(posted && quiz.querySelector('form'), label);
        const learner = w.localStorage.getItem('jenny-knowledge-learner');
        assert.ok(learner);
        assert.equal(posted.path, '/api/learners/' + encodeURIComponent(learner) + '/diagnoses');
        assert.deepEqual(posted.body, {page: request(t, entry), budget: 2}, label);
        assert.ok(!sessions.has(posted.session.id), label);
        sessions.add(posted.session.id);
        assert.equal(posted.session.next.id, ids[0], label);
        assert.equal(quiz.querySelector('.question').textContent, data.bank.get(ids[0]).prompt, label);
      }
    }
    assert.deepEqual([readings, sessions.size], field ? [39, 87] : [28, 60]);
    console.log(field ? 'R814 OK:' : 'R813 OK:', data.rows.length, 'topics,', references, 'page labels,',
      readings, 'readings,', sessions.size, 'exact page requests');
  } finally { w.close(); }
}

async function main() {
  const data = expected();
  const socket = createServer().listen(0, '127.0.0.1');
  await once(socket, 'listening');
  const port = socket.address().port;
  await new Promise(resolve => socket.close(resolve));
  const base = 'http://127.0.0.1:' + port;
  const temp = mkdtempSync(join(tmpdir(), field ? 'r814-' : 'r813-'));
  const child = spawn(resolve(positionals[0] || join(root, 'target/release/jenny-knowledge')),
    ['serve', join(temp, 'test.sqlite'), String(port)], {stdio: ['ignore', 'ignore', 'inherit']});
  const ended = new Promise(resolve => child.once('close', resolve));
  let startupError;
  child.once('error', error => { startupError = error; });
  try {
    const deadline = Date.now() + 240000;
    while (Date.now() < deadline) {
      if (startupError) throw startupError;
      assert.equal(child.exitCode, null, 'server stopped during startup');
      const response = await fetch(base).catch(() => null);
      if (response) {
        await response.text();
        return await check(base, data);
      }
      await delay(300);
    }
    throw new Error('Server startup timed out');
  } finally {
    child.kill();
    await ended;
    rmSync(temp, {force: true, recursive: true});
  }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
