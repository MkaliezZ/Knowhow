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
const subjects = ['历史', '道德与法治', '思想政治'];
const unnumbered = p => /未印页码|图面上不可辨/.test(p.note || '');
const locationText = (e, p) => unnumbered(p) ? e.location.replace(/^印刷第\s*(\d+)\s*页/, '单元首页序 $1') : e.location;
const label = (e, g) => [g + ' 年级', e.band || (g < 7 ? '小学' : g < 10 ? '初中' : '高中'), e.name, e.volume].join(' · ');
function request(t, e, grade) {
  return {topic: t.id, grade, edition: e.name, volume: e.volume, unit: e.unit, chapter: e.chapter,
    reference: e.reference, diagnostic_questions: e.diagnostic_questions};
}

function expected() {
  const pages = read('textbooks/social-pages');
  const packs = ['curriculum', 'subjects/history', 'subjects/civics', 'subjects/politics'].map(read);
  const bank = new Map(packs.flatMap(p => p.questions.map(q => [q.id, q])));
  const refs = new Set(), questions = new Set(), books = new Set(), cases = new Map();
  const totals = [0, 0, 0];
  let choices = 0, four = 0, topics = 0, foreign = 0;
  for (const t of packs.flatMap(p => p.topics)) {
    if (!subjects.includes(t.subject)) continue;
    const row = {t, pages: {}, options: new Map(), excluded: [], aliases: []};
    const keep = key => { if (!cases.has(key)) cases.set(key, row); };
    for (const [i, e] of (t.editions || []).entries()) {
      const ref = e.reference || '';
      if (!ref.includes('/transcode/image/')) continue;
      if (ref.includes('/thematic_course/') || ref.includes('/845136d4-')) {
        // A civics lesson can also cite IT or mathematics. Neither is a social textbook.
        assert.ok(!pages[ref], ref);
        row.excluded.push(i);
        keep('outside:' + t.id);
        foreign++;
        continue;
      }
      const uid = ref.match(/\/assets(?:_document)?\/([a-f0-9-]{36})\.t\//)?.[1];
      const page = pages[ref];
      assert.ok(uid && page && e.unit && e.chapter, ref);
      const printed = (e.location + ' ' + e.chapter).match(/第\s*(\d+)\s*页|单元首页序(\d+)/);
      assert.equal(page.printed, Number(printed[1] || printed[2]), ref);
      assert.equal(page.pdf, Number(ref.match(/\/(\d+)\.jpg$/)[1]), ref);
      assert.equal(page.url, 'https://jks-ai.bdfz.net/pdf/' + uid + '#page=' + page.pdf);
      row.pages[i] = page;
      refs.add(ref);
      books.add(uid);
      totals[subjects.indexOf(t.subject)]++;
      keep('book:' + uid);
      if (unnumbered(page)) keep('unprinted:' + uid);
      const ids = e.diagnostic_questions;
      assert.ok([2, 4].includes(ids.length) && new Set(ids).size === ids.length, ref);
      if (ids.length === 4) { four++; keep('four:' + t.subject); }
      for (const [j, id] of ids.entries()) {
        const q = bank.get(id);
        assert.equal(q.topic, t.id, id);
        assert.ok(!q.preview && !!q.transfer === !!(j % 2), id);
        questions.add(id);
        if (q.type === 'number') keep('number');
      }
      const [first, last] = e.grade_range || [e.grade, e.grade];
      assert.ok(1 <= first && first <= last && last <= 12, ref);
      if (first !== last) keep('range:' + first);
      if (t.grade < first || t.grade > last) keep('cross:' + t.subject);
      if (e.band === '小学' && e.name.includes('五四')) keep('primary54');
      if (first === 6 && e.band === '初中') keep('junior6');
      for (let g = first; g <= last; g++) {
        const key = JSON.stringify([label(e, g), ref, [...ids].sort()]);
        if (row.options.has(key)) {
          row.aliases.push({i, g});
          keep('alias');
        } else {
          row.options.set(key, {i, g, uid});
          choices++;
        }
      }
    }
    if (row.options.size) topics++;
  }
  assert.deepEqual(refs, new Set(Object.keys(pages)));
  assert.deepEqual(totals, [1632, 1135, 39]);
  assert.deepEqual([books.size, refs.size, topics, choices, four, questions.size, foreign],
    [48, 2523, 2124, 3189, 19, 4945, 6]);
  for (const key of ['primary54','junior6','alias','number','range:6','range:7','range:8',
                     'four:历史','four:道德与法治',...subjects.map(s => 'cross:' + s)]) assert.ok(cases.has(key), key);
  assert.ok([...cases.keys()].some(k => k.startsWith('unprinted:')));
  return {rows: new Set(cases.values()), bank, books};
}

function links(node, e, page) {
  const find = url => [...node.querySelectorAll('a')].filter(a => a.getAttribute('href') === url);
  assert.equal(find(e.reference).length, 1, e.reference);
  const matches = find(page.url);
  assert.equal(matches.length, 1, page.url);
  const [a] = matches;
  assert.equal(a.target, '_blank');
  assert.equal(a.referrerPolicy, 'no-referrer');
  assert.ok(a.relList.contains('noreferrer') && a.relList.contains('noopener'));
  assert.ok(a.textContent.includes('整册 PDF 第 ' + page.pdf + ' 页'), a.textContent);
  if (page.note) assert.ok(node.textContent.includes(page.note), page.note);
  if (unnumbered(page)) assert.doesNotMatch(a.textContent, /正文印刷|印刷第/);
  else assert.ok(a.textContent.includes('第 ' + page.printed + ' 页'), a.textContent);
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
  const band = doc.querySelector('#filters [name=band]');
  const picker = () => card.querySelector('.page-picker:not(.curriculum-picker)');
  let detail, submitted, aliasChecked = false;
  const trials = new Map(), invalid = [], filters = new Map();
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
  function change(node, value) {
    node.value = value;
    assert.equal(node.value, String(value));
    node.dispatchEvent(new w.Event('change'));
  }
  function choose(t, e, g, p) {
    const box = picker();
    links(box.querySelector('.meta'), e, p);
    if (t.grade !== g) assert.ok(box.querySelector('.meta').textContent.includes('知识点主年级为 ' + t.grade + ' 年级'));
    const button = box.querySelector('button.primary');
    assert.ok(!button.disabled);
    submitted = null;
    button.click();
    assert.deepEqual(submitted, {page: request(t, e, g)}, t.id);
    assert.ok(doc.querySelector('#quiz .meta').textContent.includes(locationText(e,p)));
    w.switchView('library');
    return submitted.page;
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
    for (const {t, pages, options, aliases, excluded} of data.rows) {
      detail = null;
      await w.select(t.id);
      const active = Object.keys(pages).map(Number);
      assert.equal(detail.topic.id, t.id);
      assert.deepEqual(detail.topic.editions, t.editions, t.id);
      assert.deepEqual(detail.social_pages, active.length ? pages : undefined, t.id);
      assert.equal(detail.it_pages, undefined, t.id);
      assert.deepEqual(detail.practice_pages, active, t.id);
      assert.deepEqual(detail.practice_sections, [], t.id);
      const sources = [...card.querySelectorAll(':scope > p.source')].slice(1);
      assert.equal(sources.length, t.editions.length, t.id);
      for (const i of active) links(sources[i], t.editions[i], pages[i]);
      for (const i of excluded) {
        const e = t.editions[i];
        assert.doesNotMatch(sources[i].textContent, /整册 PDF/);
        if (e.diagnostic_questions?.length) invalid.push(request(t, e, e.grade ?? t.grade));
      }
      assert.equal(!!picker(), !!options.size, t.id);
      if (!options.size) continue;
      const [book, task] = picker().querySelectorAll('select');
      const remaining = new Map(options);
      for (const opt of book.options) {
        change(book, opt.value);
        for (const item of task.options) {
          change(task, item.value);
          if (!item.value) { assert.ok(picker().querySelector('button.primary').disabled); continue; }
          const entry = [...remaining].find(([, {i,g}]) => {
            const e = t.editions[i];
            return opt.textContent === label(e,g) && item.textContent === [e.chapter,locationText(e,pages[i])].join(' · ');
          });
          assert.ok(entry, t.id + ' / ' + item.textContent);
          const [key, {i, g, uid}] = entry;
          remaining.delete(key);
          const e = t.editions[i], page = pages[i];
          const choice = choose(t, e, g, page);
          const sample = tag => { if (!trials.has(tag)) trials.set(tag, {uid, choice, page}); };
          sample(uid);
          if (e.diagnostic_questions.length === 4) sample('four:' + t.subject);
          if (e.diagnostic_questions.some(q => data.bank.get(q).type === 'number')) sample('number');
          if (unnumbered(page)) sample('unprinted:' + uid);
          const [lo,hi] = e.grade_range || [g,g];
          if (lo !== hi) {
            sample('history:' + lo + '-' + g);
            if (!filters.has('range') && lo === 6) invalid.push({...choice, grade:lo - 1}, {...choice, grade:hi + 1});
            if (lo === 6) filters.set('range', {t,e,g});
          }
          if (e.band === '小学' && e.name.includes('五四')) filters.set('primary54', {t,e,g});
          if (t.grade < lo || t.grade > hi) {
            const tag = 'cross:' + t.subject;
            if (!filters.has(tag)) invalid.push({...choice,grade:t.grade});
            filters.set(tag, {t,e,g});
            sample(tag);
          }
        }
      }
      assert.equal(remaining.size, 0, t.id);
      if (!aliasChecked && aliases.length) {
        const [{i,g}] = aliases, e = t.editions[i];
        await w.select(t.id, true, w.practiceKey('page', e, g));
        choose(t,e,g,pages[i]);
        aliasChecked = true;
      }
    }
    assert.ok(aliasChecked && filters.has('primary54') && filters.has('range'));
    for (const [tag, {t,e,g}] of filters) {
      const [lo,hi] = e.grade_range || [g,g];
      for (const year of new Set([lo,hi,tag === 'range' ? 5 : t.grade])) {
        grade.value = String(year);
        band.value = e.band || '';
        await w.select(t.id);
        const titles = [...card.querySelectorAll('.page-picker label:first-of-type select option')].map(o => o.textContent);
        assert.ok(titles.every(s => s.startsWith(year + ' 年级 · ')), tag);
        assert.equal(titles.includes(label(e,year)), year >= lo && year <= hi, tag);
      }
    }
    assert.deepEqual(new Set([...trials.values()].map(r => r.uid)), data.books);
    const count = await submit(base, data.bank, trials, invalid);
    console.log('R807 OK:', data.books.size, 'books,',data.rows.size,'topics in UI,', count, 'answers');
  } finally { w.close(); }
}

async function submit(base, bank, trials, invalid) {
  async function post(path, body, status = 200) {
    const response = await fetch(base + path, {method:'POST', headers:{'Content-Type':'application/json'},body: JSON.stringify(body)});
    const data = await response.json();
    assert.equal(response.status, status, path + ' / ' + (data.error || body.page?.chapter));
    return data;
  }
  const learner = await post('/api/learners', {nickname:'R807 人文社科核对'});
  const path = '/api/learners/' + learner.id + '/diagnoses';
  const reject = async page => {
    const result = await post(path, {page, budget:2}, 400);
    assert.match(result.error, /未找到这一页的配套题组/);
  };
  for (const page of invalid) await reject(page);
  let count = 0;
  for (const {choice, page} of trials.values()) {
    await reject({...choice, reference:page.url});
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
  const temp = mkdtempSync(join(tmpdir(), 'r807-'));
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
