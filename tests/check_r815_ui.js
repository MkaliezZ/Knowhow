// Run the actual application against a private temporary database.
'use strict';
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const { mkdtempSync, readFileSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join, resolve } = require('node:path');
const { createInterface } = require('node:readline');
const { setTimeout: delay } = require('node:timers/promises');
const { JSDOM } = require('jsdom');

const root = resolve(__dirname, '..');
const read = file => readFileSync(join(root, file), 'utf8');
const notes = JSON.parse(read('content/textbooks/reference-notes.json'));
const codes = ['V109', 'V111', ...Array.from({length: 20}, (_, i) => 'V' + (224 + i))];
assert.deepEqual(Object.values(notes).map(n => n.id).sort(), codes);

function checkNote(detail, expected, open) {
  const {id, title, note, links} = expected;
  const cards = detail.querySelectorAll('details.source-note');
  assert.equal(cards.length, 1, id);
  const card = cards[0], summary = card.querySelector('summary');
  assert.equal(card.dataset.code, id);
  assert.equal(card.open, open, id);
  for (const text of [id, title]) assert.ok(summary.textContent.includes(text), text);
  assert.ok(note.trim() && card.textContent.includes(note), id);
  assert.equal(card.querySelector('button, [role=button], form, input, select'), null, id);
  const anchors = [...card.querySelectorAll('a')];
  assert.ok(links.length, id);
  assert.deepEqual(anchors.map(a => [a.textContent, a.getAttribute('href')]),
    links.map(l => [l.label, l.url]), id);
  for (const a of anchors) {
    assert.match(a.getAttribute('href'), /^https:\/\//, id);
    assert.equal(a.target, '_blank', id);
    assert.ok(a.relList.contains('noopener') && a.relList.contains('noreferrer'), id);
  }
  summary.click();
  assert.equal(card.open, !open, id);
  summary.click();
  assert.equal(card.open, open, id);
}

async function check(base) {
  const get = async path => {
    const res = await fetch(base + path);
    assert.ok(res.ok, path);
    return res.text();
  };
  const {window: w} = new JSDOM(await get('/'), {url: base, runScripts: 'outside-only'});
  const doc = w.document, notice = doc.querySelector('#notice'), detail = doc.querySelector('#detail');
  let response;
  w.HTMLCanvasElement.prototype.getContext = () => ({
    setLineDash() {}, beginPath() {}, moveTo() {}, bezierCurveTo() {}, stroke() {},
  });
  w.fetch = async (path, options) => {
    assert.ok(path.startsWith('/api/'), path);
    assert.equal(options?.method ?? 'GET', 'GET', path);
    const res = await fetch(base + path, options);
    assert.ok(res.ok, path);
    if (/^\/api\/topics\/[^/?]+$/.test(path)) response = await res.clone().json();
    return res;
  };
  async function waitFor(test, label) {
    const limit = Date.now() + 30000;
    while (!test() && notice.hidden && Date.now() < limit) await delay(10);
    assert.ok(notice.hidden, notice.textContent);
    assert.ok(test(), label);
  }
  async function choose(query, tid) {
    doc.querySelector('#filters').elements.q.value = query;
    await w.search();
    const buttons = [...doc.querySelectorAll('#topics button[data-topic]')];
    const button = buttons.find(b => b.dataset.topic === tid);
    assert.ok(button, query + ' → ' + tid);
    response = undefined;
    button.click();
    await waitFor(() => !button.disabled, tid);
    assert.equal(button.getAttribute('aria-pressed'), 'true', tid);
    assert.equal(response.topic.id, tid);
    assert.equal(detail.querySelector('h2').textContent, response.topic.title, tid);
    return response;
  }
  try {
    const js = await get('/app.js');
    assert.equal(js, read('ui/app.js'), 'Rebuild after editing ui/app.js');
    w.eval(js);
    await waitFor(() => doc.querySelector('#topics button[data-topic]'), 'initial search');
    doc.querySelector('#depth').value = '1';
    const other = [...doc.querySelectorAll('#topics button[data-topic]')]
      .find(b => !Object.hasOwn(notes, b.dataset.topic));
    for (const [tid, {index, previous, ...shown}] of Object.entries(notes)) {
      const result = await choose(' ' + shown.id.toLowerCase() + ' ', tid);
      assert.deepEqual(result.topic.editions[index], previous, tid);
      assert.deepEqual(result.reference_note, shown, tid);
      checkNote(detail, shown, true);
      const byTitle = await choose(result.topic.title, tid);
      assert.deepEqual(byTitle.reference_note, shown, tid);
      checkNote(detail, shown, false);
    }
    const unrelated = await choose(other.textContent, other.dataset.topic);
    assert.equal(unrelated.reference_note, undefined);
    assert.equal(detail.querySelector('.source-note'), null);
    console.log('R815 OK:', codes.length, 'read-only notes, lowercase codes, title search, toggles and links');
  } finally { w.close(); }
}

async function main() {
  const temp = mkdtempSync(join(tmpdir(), 'r815-'));
  const exe = resolve(process.argv[2] || join(root, 'target/release/jenny-knowledge'));
  const child = spawn(exe, ['serve', join(temp, 'test.sqlite'), '0'], {stdio: ['ignore', 'pipe', 'inherit']});
  const ended = new Promise(resolve => child.once('close', resolve));
  const timer = setTimeout(() => child.kill(), 240000);
  const output = createInterface({input: child.stdout});
  try {
    const base = await new Promise((resolve, reject) => {
      child.once('error', reject);
      output.once('close', () => reject(new Error('Server stopped before reporting its port')));
      output.on('line', line => {
        const url = line.match(/http:\/\/127\.0\.0\.1:\d+/);
        if (url) resolve(url[0]);
      });
    });
    clearTimeout(timer);
    await check(base);
  } finally {
    clearTimeout(timer);
    child.kill();
    await ended;
    rmSync(temp, {recursive: true, force: true});
  }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
