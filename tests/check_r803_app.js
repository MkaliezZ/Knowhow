// Exercise the release server's own HTML, application script and topic APIs.
'use strict';
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const { once } = require('node:events');
const { mkdirSync, mkdtempSync, readFileSync, rmSync } = require('node:fs');
const { createServer } = require('node:net');
const { join, resolve } = require('node:path');
const { setTimeout: delay } = require('node:timers/promises');
const { JSDOM } = require('jsdom');

const root = resolve(__dirname, '..');
const read = name => JSON.parse(readFileSync(join(root, 'content', name + '.json'), 'utf8'));
const subjects = ['physics', 'chemistry', 'science', 'information-technology'];
const books = read('textbooks/standard-pages');
const unrelated = ['geography.map-scale', 'biology.cell-nucleus-function',
  'it.senior-decode-binary-fields-with-a-shared-format'];

function examples() {
  const owner = new Map();
  const items = new Map();
  const samples = new Set();
  for (const stem of ['curriculum', ...subjects.map(s => 'subjects/' + s)]) {
    const { questions, topics } = read(stem);
    for (const q of questions) owner.set(q.id, q.topic);
    // Check coexistence with the pre-existing practice picker for science standards.
    const science = topics.find(t => t.editions?.some(e => e.name === 'Knowhow 义教科学课标补充'
      && e.diagnostic_questions?.length));
    if (science) samples.add(science.id);
  }
  let spans = 0;
  for (const stem of subjects) {
    for (const [standard, rows] of Object.entries(read('standards/' + stem))) {
      const { title, url, sections } = books[standard];
      const seen = new Set();
      let single = false, repeated = false;
      for (const row of rows) {
        const { section, outcome } = row;
        const pages = sections[section].map(printed => ({
          printed, pdf: printed + 3, url: url + '#page=' + (printed + 3),
        }));
        if (pages.length > 1) {
          spans++;
          samples.add(row.topics[0]);
        } else if (!single) {
          samples.add(row.topics[0]);
          single = true;
        }
        for (const id of row.topics) {
          const questions = row.questions.filter(q => owner.get(q) === id);
          assert.ok(questions.length, id + ' / ' + section);
          if (!repeated && questions.some(q => seen.has(q))) {
            repeated = true;
            samples.add(id);
          }
          for (const q of questions) seen.add(q);
          if (!items.has(id)) items.set(id, []);
          items.get(id).push({standard, title, section, outcome, pages, questions: questions.sort()});
        }
      }
      assert.ok(single && repeated, standard);
    }
  }
  assert.equal(spans, 64);
  assert.equal(Object.keys(books).length, 6);
  return [...samples, ...unrelated].map(id => [id, items.get(id) || []]);
}

function verify(document, id, rows, detail) {
  assert.equal(detail.topic.id, id);
  const card = document.querySelector('#detail');
  assert.equal(card.querySelector('h2').textContent, detail.topic.title);
  const panel = card.querySelector('details.standard-pages');
  if (!rows.length) {
    assert.ok(unrelated.includes(id) && !('standard_pages' in detail) && !panel, id);
    return;
  }
  assert.ok(!unrelated.includes(id) && panel && !panel.open, id);
  const clauses = detail.standard_pages;
  assert.equal(clauses.length, rows.length, id);
  const summary = panel.querySelector('summary');
  const unique = new Set(rows.flatMap(r => r.questions));
  assert.equal(summary.textContent, '查看课标原页 · ' + rows.length + ' 条要求 · 本知识点 ' + unique.size + ' 题');
  summary.click();
  assert.ok(panel.open);
  const sections = [...panel.querySelectorAll(':scope > section')];
  assert.equal(sections.length, rows.length);
  for (const [i, clause] of clauses.entries()) {
    const expected = rows.find(r => r.standard === clause.standard && r.section === clause.section);
    assert.deepEqual({...clause, questions: [...clause.questions].sort()}, expected, id + ' / ' + clause.section);
    const node = sections[i];
    assert.equal(node.querySelector('.meta').textContent, expected.title);
    const name = expected.section.split(' · ').filter(s => !/^印刷第.*页$/.test(s))
      .join(' · ').replace(/（(?:印刷)?第[^）]*页）$/, '');
    assert.equal(node.querySelector('h3').textContent, name);
    assert.equal(node.querySelector('h3 + p').textContent, expected.outcome);
    assert.equal(node.querySelector('span').textContent, '直接对应 ' + expected.questions.length + ' 题');
    const anchors = [...node.querySelectorAll('a')];
    assert.equal(anchors.length, expected.pages.length);
    for (const [j, page] of expected.pages.entries()) {
      const link = anchors[j];
      assert.equal(link.textContent, '印刷第 ' + page.printed + ' 页（PDF ' + page.pdf + '）');
      assert.equal(link.getAttribute('href'), page.url);
      assert.equal(link.target, '_blank');
      assert.ok(link.relList.contains('noopener') && link.relList.contains('noreferrer'));
    }
  }
  assert.equal(new Set(clauses.map(r => r.standard + '/' + r.section)).size, rows.length);
  // Source and edition links stay outside the standards panel, even for its own picker.
  const outside = [...card.querySelectorAll(':scope > p.source a')].map(a => a.getAttribute('href'));
  assert.ok(outside.includes(detail.source.url));
  for (const e of detail.topic.editions) {
    if (e.reference) assert.ok(outside.includes(e.reference), id + ' ' + e.reference);
  }
  const indices = detail.practice_pages || [];
  const isClause = i => detail.topic.editions[i].name === 'Knowhow 义教科学课标补充';
  if (indices.some(isClause)) assert.ok(card.querySelector('.curriculum-picker'));
  if (indices.some(i => !isClause(i))) assert.ok(card.querySelector('.page-picker:not(.curriculum-picker)'));
  summary.click();
  assert.ok(!panel.open);
}

async function check(base, cases) {
  const get = async path => {
    const response = await fetch(base + path);
    assert.ok(response.ok, path);
    return response.text();
  };
  const dom = new JSDOM(await get('/'), {url: base, runScripts: 'outside-only'});
  const w = dom.window;
  let detail;
  w.HTMLCanvasElement.prototype.getContext = () => ({
    setLineDash() {}, beginPath() {}, moveTo() {}, bezierCurveTo() {}, stroke() {},
    lineTo() {}, strokeRect() {}, arc() {}, fill() {}, fillText() {},
  });
  w.fetch = async (path, options) => {
    assert.ok(path.startsWith('/api/'), path);
    const response = await fetch(base + path, options);
    assert.ok(response.ok, path);
    if (/^\/api\/topics\/[^/?]+$/.test(path)) detail = await response.clone().json();
    return response;
  };
  try {
    const js = await get('/app.js');
    assert.equal(js, readFileSync(join(root, 'ui/app.js'), 'utf8'), 'rebuild to include the current ui/app.js');
    w.eval(js);
    const seen = new Set();
    for (const [id, rows] of cases) {
      detail = null;
      await w.select(id);
      assert.equal(w.location.hash, '#topic=' + encodeURIComponent(id));
      assert.ok(w.document.querySelector('#notice').hidden);
      verify(w.document, id, rows, detail);
      for (const row of rows) if (row.pages.length > 1) seen.add(row.standard + '/' + row.section);
    }
    assert.equal(seen.size, 64);
    console.log('R803 OK: %d topics, 6 standards, %d continuations, %d negative controls',
      cases.length, seen.size, unrelated.length);
  } finally {
    dom.window.close();
  }
}

async function main() {
  const cases = examples();
  const socket = createServer().listen(0, '127.0.0.1');
  await once(socket, 'listening');
  const port = socket.address().port;
  await new Promise(resolve => socket.close(resolve));
  const base = 'http://127.0.0.1:' + port;
  const folder = join(root, 'target/R803/app');
  mkdirSync(folder, {recursive: true});
  const tmp = mkdtempSync(join(folder, 'test-'));
  const child = spawn(resolve(process.argv[2] || join(root, 'target/release/jenny-knowledge')),
    ['serve', join(tmp, 'test.sqlite'), String(port)], {stdio: ['ignore', 'ignore', 'inherit']});
  const ended = new Promise(resolve => child.once('close', resolve));
  let error;
  child.on('error', err => { error = err; });
  try {
    const end = Date.now() + 240000;
    while (Date.now() < end) {
      if (error) throw error;
      assert.equal(child.exitCode, null, 'server exited before readiness');
      const response = await fetch(base).catch(() => null);
      if (response) {
        await response.text();
        return await check(base, cases);
      }
      await delay(300);
    }
    throw new Error('Server startup timed out');
  } finally {
    child.kill();
    await ended;
    rmSync(tmp, {force: true, recursive: true});
  }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
