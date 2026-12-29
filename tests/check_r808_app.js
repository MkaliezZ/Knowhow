// Run against a fresh jenny-knowledge server. The browser fetches only local app resources.
'use strict';
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const { once } = require('node:events');
const { mkdtempSync, readFileSync, rmSync } = require('node:fs');
const { createServer } = require('node:net');
const { tmpdir } = require('node:os');
const { join, resolve } = require('node:path');
const { setTimeout: delay } = require('node:timers/promises');
const { JSDOM } = require('jsdom');

const root = resolve(__dirname, '..');
const read = name => JSON.parse(readFileSync(join(root, 'content', name + '.json'), 'utf8'));
function request(t, e, grade) {
  return {topic: t.id, grade, edition: e.name, volume: e.volume, unit: e.unit, chapter: e.chapter,
    reference: e.reference, diagnostic_questions: e.diagnostic_questions};
}

// Image, historical URL, aliases, non-consecutive pages, unnumbered handout,
// grade range and cross-grade reading. Other editions can also have exercises.
const ids = [
  'biology.ecology-protection-baseline-reference-different-goals',
  'chemistry.design-a-school-waste-survey-that-covers-sites-periods-and-consistent-material-categories',
  'chemistry.distinguish-single-pass-conversion-and-net-fresh-feed-utilization-in-a-recycle-simulation',
  'it.senior-bound-time-and-auxiliary-space',
  'it.senior-check-a-greedy-choice-against-an-optimum',
  'it.senior-match-asynchronous-mobile-read-results-to-the-current-selection',
  'science.adolescent-varied-changes-and-care',
  'science.distinguish-animal-contact-from-detection-evidence',
  'science.population-community-and-ecosystem-boundaries',
  ...Object.keys(read('textbooks/lesson-readings')),
];

function expected() {
  const spans = {}, rows = [], bank = new Map(), books = new Set();
  for (const name of ['book-spans', 'open-readings', 'field-readings', 'lesson-readings']) {
    for (const [id, entries] of Object.entries(read('textbooks/' + name))) {
      if (!ids.includes(id)) continue;
      spans[id] ??= {};
      for (const [i, span] of Object.entries(entries)) {
        assert.ok(!Object.hasOwn(spans[id], i), id + ':' + i);
        spans[id][i] = span;
      }
    }
  }
  for (const stem of ['biology', 'chemistry', 'information-technology-senior', 'science', 'physics']) {
    const pack = read('subjects/' + stem);
    for (const q of pack.questions) if (ids.includes(q.topic)) bank.set(q.id, q);
    for (const t of pack.topics.filter(t => ids.includes(t.id))) {
      const entries = {};
      for (const [i, {previous, subject, ...span}] of Object.entries(spans[t.id])) {
        assert.equal(subject, t.subject);
        assert.deepEqual(previous, t.editions[i], t.id + ':' + i);
        entries[i] = span;
        books.add(span.base);
      }
      rows.push({t, entries});
    }
  }
  assert.deepEqual([rows.length, books.size], [14, 15]);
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
  const labels = row.querySelectorAll('strong, a');
  assert.equal(labels.length, span.pages.length);
  span.pages.forEach(([printed, pdf], j) => {
    const label = labels[j], url = span.base + '#page=' + pdf;
    const text = printed == null ? '未印页码' : '书中第 ' + printed + ' 页';
    const prefix = span.labels?.[j] ? span.labels[j] + ' · ' : '';
    assert.equal(label.textContent, prefix + text + '（PDF ' + pdf + '）');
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

async function check(base, data) {
  const get = async path => {
    const r = await fetch(base + path);
    assert.ok(r.ok, path);
    return r.text();
  };
  const {window: w} = new JSDOM(await get('/'), {url: base, runScripts: 'outside-only'});
  const doc = w.document, card = doc.querySelector('#detail');
  const grade = doc.querySelector('#filters [name=grade]');
  let detail, submitted;
  const trials = new Map(), invalid = [];
  w.HTMLCanvasElement.prototype.getContext = () => ({
    setLineDash() {}, beginPath() {}, moveTo() {}, bezierCurveTo() {}, stroke() {},
    lineTo() {}, strokeRect() {}, arc() {}, fill() {}, fillText() {},
  });
  w.fetch = async (path, options) => {
    assert.ok(path.startsWith('/api/'), path);
    const r = await fetch(base + path, options);
    assert.ok(r.ok, path);
    if (/^\/api\/topics\/[^/?]+$/.test(path)) detail = await r.clone().json();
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
    const start = w.showStart;
    w.showStart = (config, location) => {
      submitted = JSON.parse(JSON.stringify(config));
      start(config, location);
    };
    for (const {t, entries} of data.rows) {
      await w.select(t.id);
      assert.equal(detail.topic.id, t.id);
      assert.deepEqual(detail.book_spans, entries, t.id);
      const sources = [...card.querySelectorAll(':scope > p.source')].slice(1);
      assert.equal(sources.length, t.editions.length);
      const active = [];
      for (const [i, e] of t.editions.entries()) {
        const span = entries[i];
        assert.equal(sources[i].querySelectorAll('.book-span').length, span ? 1 : 0, t.id);
        if (!span) continue;
        assert.deepEqual(detail.topic.editions[i], e);
        links(sources[i], e, span);
        if (span.note?.includes('章首页未印页码')) {
          assert.match(sources[i].textContent, /书中页序第162-170页/);
          assert.doesNotMatch(sources[i].textContent, /印刷第162-170页/);
        }
        if (e.diagnostic_questions?.length) active.push(i);
      }
      assert.deepEqual(detail.practice_pages.filter(i => Object.hasOwn(entries, i)), active, t.id);
      for (const i of active) {
        const e = t.editions[i], span = entries[i];
        for (const g of new Set(e.grade_range || [e.grade ?? t.grade])) {
          await w.select(t.id, true, w.practiceKey('page', e, g));
          const box = card.querySelector('.page-picker:not(.curriculum-picker)');
          assert.ok(box, t.id + ':' + i);
          assert.ok(box.querySelector('select').value.startsWith(g + ' 年级 · '));
          links(box.querySelector('.meta'), e, span, true);
          submitted = null;
          box.querySelector('button.primary').click();
          const choice = request(t, e, g);
          assert.deepEqual(submitted, {page: choice}, t.id);
          assert.ok(doc.querySelector('#quiz .meta').textContent.includes(e.location));
          const other = span.pages.map(p => span.base + '#page=' + p[1]).find(url => url !== e.reference);
          if (other) invalid.push({...choice, reference:other});
          if (span.book_grade) invalid.push({...choice, grade:span.book_grade});
          if (e.grade_range) invalid.push({...choice, grade:e.grade_range[1] + 1});
          trials.set(t.id + ':' + i + ':' + g, choice);
        }
      }
    }
    assert.ok(invalid.length);
    const count = await submit(base, data.bank, trials, invalid);
    console.log('R808 OK:', data.rows.length, 'topics,', trials.size, 'page/grade selections,', count, 'answers');
  } finally { w.close(); }
}

async function submit(base, bank, trials, invalid) {
  async function post(path, body, status = 200) {
    const response = await fetch(base + path, {method:'POST', headers:{'Content-Type':'application/json'},body: JSON.stringify(body)});
    const data = await response.json();
    assert.equal(response.status, status, path + ' / ' + (data.error || body.page?.chapter));
    return data;
  }
  const learner = await post('/api/learners', {nickname:'R808 教材页核对'});
  const path = '/api/learners/' + learner.id + '/diagnoses';
  const reject = async page => {
    const result = await post(path, {page, budget:2}, 400);
    assert.match(result.error, /未找到这一页的配套题组/);
  };
  for (const page of invalid) await reject(page);
  let count = 0;
  for (const choice of trials.values()) {
    await reject({...choice, diagnostic_questions:[...choice.diagnostic_questions].reverse()});
    let session = await post(path, {page:choice, budget:2});
    for (const transfer of [false,true]) {
      const q = bank.get(session.next.id);
      assert.ok(q && choice.diagnostic_questions.includes(q.id), choice.topic);
      assert.equal(q.topic, choice.topic);
      assert.equal(!!q.transfer, transfer, q.id);
      assert.equal(q.prompt, session.next.prompt, q.id);
      const answer = q.type === 'number' ? String(q.value) : q.options[q.correct];
      const result = await post(path+'/'+session.id+'/answer', {question:q.id, answer, hint_used:false});
      assert.equal(result.correction.correct, true, q.id);
      session = result.session;
      count++;
    }
    assert.equal(session.next, null);
    assert.equal(session.report.answered, 2);
  }
  return count;
}
async function main() {
  const data = expected();
  const socket = createServer().listen(0, '127.0.0.1');
  await once(socket, 'listening');
  const port = socket.address().port;
  await new Promise(resolve => socket.close(resolve));
  const base = 'http://127.0.0.1:' + port;
  const temp = mkdtempSync(join(tmpdir(), 'r808-'));
  const child = spawn(resolve(process.argv[2] || join(root, 'target/release/jenny-knowledge')),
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
