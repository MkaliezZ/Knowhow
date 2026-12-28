// Verify the released server's own API, app.js and HTML against the two independent indexes.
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
const subjects = new Map([
  ['物理', 'physics'], ['化学', 'chemistry'], ['地理', 'geography'], ['生物', 'biology'], ['信息科技', 'it'],
]);

// Derive placement numbers from the original registrations, not the API's overlay.
function expected() {
  const links = read('textbooks/volume-links');
  const refs = new Map();
  for (const [base, rows] of Object.entries(links)) {
    assert.match(base, /^https:\/\/[^#]+$/);
    assert.ok(rows.length);
    for (const [ref, printed, pdf] of rows) {
      assert.match(ref, /\/transcode\/image\/\d+\.jpg$/);
      assert.ok(!refs.has(ref) && Number.isInteger(printed) && printed > 0 && Number.isInteger(pdf) && pdf > 0, ref);
      refs.set(ref, {printed, pdf, url: base + '#page=' + pdf});
    }
  }
  const core = read('curriculum');
  const shared = read('textbooks/core-pages').physics;
  const toc = read('textbooks/it-contents');
  const covered = new Set(), bank = new Map(), cases = [];
  for (const [subject, stem] of subjects) {
    const it = stem === 'it';
    const junior = read('textbooks/' + stem + '-pages');
    const senior = it ? junior : read('textbooks/' + stem + '-senior-pages');
    const names = it ? ['information-technology', 'information-technology-senior'] : [stem];
    const packs = names.map(name => read('subjects/' + name));
    let affected = 0, control;
    for (const pack of [core, ...packs]) {
      for (const t of pack.topics) {
        if (t.subject !== subject || !t.editions?.length) continue;
        const pages = {}, extra = {}, active = [];
        for (const [i, e] of t.editions.entries()) {
          const ref = e.reference;
          const grade = e.grade ?? t.grade;
          const index = grade >= 10 ? senior : pack === core && stem === 'physics' ? shared : junior;
          const contents = it && toc[t.id]?.[i];
          if (contents) {
            const {reference, ...page} = contents;
            assert.equal(reference, ref);
            pages[i] = page;
          } else if (index[ref]) pages[i] = index[ref];
          if (pages[i]?.pdf === null && refs.has(ref)) {
            const page = refs.get(ref);
            assert.equal(page.printed, pages[i].printed, ref);
            assert.equal(pages[i].url, null, ref);
            extra[i] = page;
            covered.add(ref);
          }
          const fixed = it ? /\/transcode\/image\/\d+\.jpe?g$|#page=[1-9]\d*$/i.test(ref) : !!pages[i];
          if (fixed && e.diagnostic_questions?.length && e.unit && e.chapter) active.push(i);
        }
        const row = {t, field: stem + '_pages', pages, extra, active};
        if (Object.keys(extra).length) {
          cases.push(row);
          affected++;
        } else if (!control && Object.values(pages).some(p => p.pdf)) control = row;
      }
      for (const q of pack.questions) if (q.topic && !q.preview) bank.set(q.id, q);
    }
    assert.ok(affected && control, subject + ' needs a new volume and an unchanged control');
    cases.push(control);
  }
  assert.deepEqual(covered, new Set(refs.keys()));
  return {cases, bank, links, refs};
}

function verifyLinks(node, entry, oldPage, volume) {
  const links = [...node.querySelectorAll('a')];
  const has = ref => links.some(a => a.getAttribute('href') === ref);
  assert.ok(has(entry.reference), entry.reference);
  if (oldPage.scan) assert.ok(has(oldPage.scan), oldPage.scan);
  if (oldPage.note) assert.ok(node.textContent.includes(oldPage.note), entry.reference);
  const matches = links.filter(a => a.getAttribute('href') === volume.url);
  assert.equal(matches.length, 1, volume.url);
  const [link] = matches;
  assert.ok(link.textContent.includes('整册 PDF 第 ' + volume.pdf + ' 页'), link.textContent);
  assert.ok(node.textContent.includes('第 ' + volume.printed + ' 页'), node.textContent);
  assert.equal(link.referrerPolicy, 'no-referrer');
  assert.equal(link.target, '_blank');
  assert.ok(link.relList.contains('noreferrer') && link.relList.contains('noopener'));
}

function request(t, e, grade = e.grade ?? t.grade) {
  return {topic: t.id, grade, edition: e.name, volume: e.volume, unit: e.unit,
    chapter: e.chapter, reference: e.reference, diagnostic_questions: e.diagnostic_questions || []};
}

async function check(base, data) {
  const get = async path => {
    const response = await fetch(base + path);
    assert.ok(response.ok, path);
    return response.text();
  };
  const {window: w} = new JSDOM(await get('/'), {url: base, runScripts: 'outside-only'});
  const doc = w.document;
  const card = doc.querySelector('#detail');
  const grade = doc.querySelector('#filters [name=grade]');
  const selected = new Map(), readings = new Map(), grades = new Map();
  let detail, submitted, count = 0, choices = 0;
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
  function change(node, value) {
    node.value = value;
    assert.equal(node.value, String(value));
    node.dispatchEvent(new w.Event('change'));
  }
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
    // A civics activity can cite the same IT scan without becoming an IT exercise.
    const unrelated = JSON.parse(await get('/api/topics/civics.verify-digital-message'));
    assert.ok(!('volume_pages' in unrelated) && !('it_pages' in unrelated));
    assert.deepEqual(unrelated.practice_pages, []);
    for (const {t, field, pages, extra, active} of data.cases) {
      detail = null;
      await w.select(t.id);
      assert.equal(detail.topic.id, t.id);
      assert.deepEqual(detail.topic.editions, t.editions, t.id);
      assert.deepEqual(detail[field], pages, t.id);
      assert.deepEqual(detail.volume_pages, Object.keys(extra).length ? extra : undefined, t.id);
      assert.deepEqual(detail.practice_pages, active, t.id);
      assert.deepEqual(detail.practice_sections, [], t.id);
      const sources = [...card.querySelectorAll(':scope > p.source')].slice(1);
      assert.equal(sources.length, t.editions.length, t.id);
      for (const [i, page] of Object.entries(extra)) {
        const e = t.editions[i];
        verifyLinks(sources[i], e, pages[i], page);
        count++;
        const choice = request(t, e);
        if (!choice.diagnostic_questions.length) {
          assert.ok(!active.includes(Number(i)));
          readings.set(page.url.split('#')[0], choice);
        }
      }

      // Different chapter labels can be aliases of one selectable page and pair.
      const expected = new Map();
      for (const i of active) {
        const e = t.editions[i];
        const year = e.grade ?? t.grade;
        const [first, last] = e.grade_range || [year, year];
        for (let g = first; g <= last; ++g) {
          const key = JSON.stringify([g, e.name, e.volume, e.reference, [...e.diagnostic_questions].sort()]);
          if (!expected.has(key)) expected.set(key, {i, e, g});
        }
      }
      const picker = [...card.querySelectorAll('.page-picker')].find(p => p.querySelector('h3').textContent === '按教材页练习');
      assert.equal(!!picker, !!expected.size, t.id);
      if (!picker) continue;
      const [book, page] = picker.querySelectorAll('select');
      const button = picker.querySelector('button.primary');
      for (const option of book.options) {
        change(book, option.value);
        for (const item of page.options) {
          change(page, item.value);
          if (!item.value) { assert.ok(button.disabled); continue; }
          assert.ok(!button.disabled);
          submitted = null;
          button.click();
          await Promise.resolve();
          assert.ok(doc.querySelector('#notice').hidden);
          w.switchView('library');
          const choice = submitted.page;
          const {grade: g, edition, volume, reference, diagnostic_questions: ids} = choice;
          const key = JSON.stringify([g, edition, volume, reference, [...ids].sort()]);
          assert.ok(expected.has(key), t.id + ' / ' + key);
          const {i, e} = expected.get(key);
          expected.delete(key);
          assert.deepEqual(submitted, {page: request(t, e, g)});
          assert.ok(option.textContent.startsWith(g + ' 年级 · '));
          if (!extra[i]) continue;
          choices++;
          verifyLinks(picker.querySelector('.meta'), e, pages[i], extra[i]);
          const url = extra[i].url;
          const path = url.split('#')[0];
          if (!selected.has(path) || ids.length === 4) selected.set(path, {choice, url});
          if (g !== t.grade && !e.grade_range) grades.set(t.subject, {t, choice});
        }
      }
      assert.equal(expected.size, 0, t.id);
    }
    assert.ok(readings.size && grades.size);
    for (const {t, choice} of grades.values()) {
      for (const g of [choice.grade, t.grade]) {
        grade.value = String(g);
        await w.select(t.id);
        const books = [...card.querySelectorAll('.page-picker label:first-of-type select option')];
        assert.ok(books.every(b => b.textContent.startsWith(g + ' 年级 · ')), t.id);
        if (g === choice.grade) assert.ok(books.some(b => b.textContent.endsWith(choice.volume)), t.id);
      }
    }
    for (const path of Object.keys(data.links)) assert.ok(selected.has(path) || readings.has(path), path);
    const answers = await gradeSamples(base, data.bank, selected, readings, grades);
    console.log('R805 OK:', data.refs.size, 'scans,', count, 'placements,', choices,
      'page choices,', selected.size, 'books graded,', answers, 'correct answers,', readings.size, 'books with readings');
  } finally {
    w.close();
  }
}

// Submit one real picker choice per paired book. The volume is an extra
// reading link; it must not replace the image in an exercise request.
async function gradeSamples(base, bank, selected, readings, grades) {
  const post = async (path, data, status = 200) => {
    const response = await fetch(base + path, {method: 'POST',
      headers: {'Content-Type': 'application/json'}, body: JSON.stringify(data)});
    const body = await response.json();
    assert.equal(response.status, status, path + ' / ' + (body.error || data.page?.chapter));
    return body;
  };
  const learner = await post('/api/learners', {nickname: 'R805 书影与整册核对'});
  const path = '/api/learners/' + learner.id + '/diagnoses';
  const reject = async page => {
    const response = await post(path, {page, budget: 2}, 400);
    assert.match(response.error, /未找到这一页的配套题组/);
  };
  for (const page of readings.values()) await reject(page);
  for (const {choice, t} of grades.values()) await reject({...choice, grade: t.grade});
  let answers = 0;
  for (const {choice, url} of selected.values()) {
    await reject({...choice, reference: url});
    let session = await post(path, {page: choice, budget: 2});
    const pending = new Set(choice.diagnostic_questions);
    for (let i = 0; i < 2; ++i) {
      const q = bank.get(session.next.id);
      assert.ok(q && pending.delete(q.id), session.next.id);
      assert.equal(q.topic, choice.topic);
      assert.equal(q.prompt, session.next.prompt);
      const answer = q.type === 'number' ? String(q.value) : q.options[q.correct];
      const result = await post(path + '/' + session.id + '/answer', {question: q.id, answer, hint_used: false});
      assert.equal(result.correction.correct, true, q.id);
      answers++;
      session = result.session;
    }
    assert.equal(session.next, null);
    assert.equal(session.report.answered, 2);
  }
  return answers;
}

async function main() {
  const data = expected();
  const socket = createServer().listen(0, '127.0.0.1');
  await once(socket, 'listening');
  const port = socket.address().port;
  await new Promise(resolve => socket.close(resolve));
  const base = 'http://127.0.0.1:' + port;
  const folder = join(root, 'target/R805/app');
  mkdirSync(folder, {recursive: true});
  const temp = mkdtempSync(join(folder, 'test-'));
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
