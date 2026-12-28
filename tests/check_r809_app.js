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

// Include two books sharing one pair of questions, a four-image reading,
// non-consecutive scans, catalogue-only numbers and two junior topics.
const tide = 'science.ephemeral-tide-repeat-record';
const examples = {
  [tide]: {1: [59]},
  'geography.astronomical-tide-range-and-local-prediction': {0: [60, 61, 62], 1: [31], 2: [31], 3: [62]},
  'geography.ocean-floor-profile-shelf-slope-basin': {2: [16]},
  'geography.coastal-types-rock-sand-mud-and-biogenic-evidence': {0: [11, 12, 13, 14], 1: [11]},
  'geography.educational-tour-plan-from-inquiry-question-to-field-evidence': {0: [72, 66], 1: [72]},
  'geography.mogao-heritage-authentic-fabric-monitoring-and-interpretation': {0: [76, 27], 1: [76]},
  'geography.city-renewal-compare-infill-and-expansion-with-baseline': {0: [31, 50, 51], 1: [31]},
  'geography.rainfall-warning-threshold-validation-and-lead-time': {2: [63]},
  'geography.tourism-environment-protection-source-control-and-displacement-check': {0: [62, 78, 59], 1: [62], 2: [7]},
  'geography.compare-gis-desktop-tools-and-portable-layer-formats': {0: [62], 1: [56]},
};

function expected() {
  const scans = read('textbooks/geography-electives'), rows = [], bank = new Map(), books = new Set();
  const missing = new Set();
  for (const stem of ['geography', 'science']) {
    const pack = read('subjects/' + stem);
    for (const q of pack.questions) if (examples[q.topic] && !q.preview) bank.set(q.id, q);
    for (const t of pack.topics.filter(t => examples[t.id])) {
      const entries = {};
      assert.deepEqual(Object.keys(scans[t.id]), Object.keys(examples[t.id]));
      for (const [i, {previous, subject, ...scan}] of Object.entries(scans[t.id])) {
        assert.equal(subject, t.subject);
        assert.deepEqual(previous, t.editions[i], t.id + ':' + i);
        assert.equal(previous.grade, 12);
        assert.deepEqual(scan.pages.map(p => p.image), examples[t.id][i]);
        for (const p of scan.pages) {
          if (p.pdf === null) missing.add([scan.book, p.image, p.printed, p.contents_page].join('/'));
        }
        entries[i] = scan;
        if (previous.diagnostic_questions?.length) {
          const pair = previous.diagnostic_questions.map(q => bank.get(q));
          assert.deepEqual(pair.map(q => [q.topic, !!q.transfer]), [[t.id, false], [t.id, true]]);
          books.add(scan.book);
        }
      }
      rows.push({t, entries});
    }
  }
  assert.equal(rows.length, Object.keys(examples).length);
  assert.equal(rows.find(r => r.t.id === tide).t.grade, 6);
  assert.deepEqual(books, new Set([1, 2, 3, 4, 5, 6, 7]));
  assert.deepEqual(missing, new Set(['3/66//66', '3/76//76', '5/63/63/']));
  return {rows, bank};
}

function safeLink(a, url) {
  assert.equal(a.getAttribute('href'), url);
  assert.equal(a.target, '_blank');
  assert.ok(a.relList.contains('noopener') && a.relList.contains('noreferrer'));
  assert.equal(a.referrerPolicy, 'no-referrer');
}

function links(parent, e, scan, picker = false) {
  const original = [...parent.querySelectorAll('a')].filter(a => !a.closest('.elective-scans'));
  for (const url of picker ? [e.reference] : [e.reference, e.reader]) {
    assert.ok(original.some(a => a.getAttribute('href') === url), url);
  }
  const row = parent.querySelector('.elective-scans');
  assert.ok(row, e.reference);
  const images = row.querySelectorAll('a.scan');
  assert.equal(images.length, scan.pages.length);
  assert.equal(row.querySelectorAll('a.catalog').length, 1);
  safeLink(row.querySelector('a.catalog'), scan.catalog);
  const labels = [];
  scan.pages.forEach((p, j) => {
    safeLink(images[j], p.url);
    const label = '书影 ' + p.image;
    assert.equal(images[j].textContent, label);
    labels.push(label);
    if (p.printed !== null) labels.push('印刷第 ' + p.printed + ' 页');
    if (p.pdf !== null) labels.push('PDF ' + p.pdf);
    if (p.contents_page !== null) labels.push('目录起页 ' + p.contents_page);
  });
  assert.deepEqual(row.textContent.match(/书影 \d+|印刷第 \d+ 页|PDF \d+|目录起页 \d+/g), labels, e.reference);
  assert.doesNotMatch(row.textContent, /null|undefined/);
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
      assert.deepEqual(detail.elective_scans, entries, t.id);
      const sources = [...card.querySelectorAll(':scope > p.source')].slice(1);
      assert.equal(sources.length, t.editions.length);
      const active = [];
      for (const [i, e] of t.editions.entries()) {
        const scan = entries[i];
        assert.equal(sources[i].querySelectorAll('.elective-scans').length, scan ? 1 : 0, t.id);
        if (!scan) continue;
        assert.deepEqual(detail.topic.editions[i], e);
        links(sources[i], e, scan);
        if (e.diagnostic_questions?.length) active.push(i);
      }
      assert.deepEqual(detail.practice_pages.filter(i => Object.hasOwn(entries, i)), active, t.id);
      const picker = '.page-picker:not(.curriculum-picker)';
      for (const i of active) {
        const e = t.editions[i], scan = entries[i];
        const choice = request(t, e, e.grade);
        await w.select(t.id, true, w.practiceKey('page', e, e.grade));
        const box = card.querySelector(picker);
        assert.ok(box, t.id + ':' + i);
        assert.ok(box.querySelector('select').value.startsWith(e.grade + ' 年级 · '));
        const note = box.querySelector('.meta');
        links(note, e, scan, true);
        if (e.grade !== t.grade) assert.ok(note.textContent.includes('知识点主年级为 ' + t.grade + ' 年级'));
        submitted = null;
        box.querySelector('button.primary').click();
        assert.deepEqual(submitted, {page: choice}, t.id);
        assert.ok(doc.querySelector('#quiz .meta').textContent.includes(e.location));
        trials.set(t.id + ':' + i, choice);
        for (const reference of [scan.catalog, scan.pages[0].url, e.reader]) {
          if (reference !== e.reference) invalid.push({...choice, reference});
        }
        if (e.grade !== t.grade) {
          invalid.push({...choice, grade:t.grade});
          await w.select(t.id, true, w.practiceKey('page', e, t.grade));
          assert.equal(card.querySelector(picker), null, t.id);
          assert.match(card.textContent, /练习链接与当前教材记录不符/);
        }
      }
      if (t.id === tide) {
        // The separate grade 6 activity must still open without the grade 12 images.
        const junior = t.editions[3];
        assert.equal(junior.grade, 6);
        assert.ok(detail.practice_pages.includes(3));
        await w.select(t.id, true, w.practiceKey('page', junior, 6));
        const box = card.querySelector(picker);
        assert.ok(box.querySelector('select').value.startsWith('6 年级 · '));
        assert.equal(box.querySelector('.elective-scans'), null);
      }
    }
    assert.equal(trials.size, 12);
    const count = await submit(base, data.bank, trials, invalid);
    console.log('R809 OK:', data.rows.length, 'topics,', trials.size, 'selections,', count, 'answers');
  } finally { w.close(); }
}

async function submit(base, bank, trials, invalid) {
  async function post(path, body, status = 200) {
    const response = await fetch(base + path, {method:'POST', headers:{'Content-Type':'application/json'},body: JSON.stringify(body)});
    const data = await response.json();
    assert.equal(response.status, status, path + ' / ' + (data.error || body.page?.chapter));
    return data;
  }
  const learner = await post('/api/learners', {nickname:'R809 教材页核对'});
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
  if (process.argv[2] === '--offline') return console.log('R809 app fixtures OK:', data.rows.length, 'topics');
  const socket = createServer().listen(0, '127.0.0.1');
  await once(socket, 'listening');
  const port = socket.address().port;
  await new Promise(resolve => socket.close(resolve));
  const base = 'http://127.0.0.1:' + port;
  const temp = mkdtempSync(join(tmpdir(), 'r809-'));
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
